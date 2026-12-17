import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Readout } from "@/components/readouts/Readout";
import { buildHeadsUp, buildWeeklyEmail } from "@/lib/readouts/email";
import {
  RECIPIENTS,
  canSeeDetail,
  getRecipient,
} from "@/lib/readouts/registry";
import { careApp } from "@/lib/readouts/terms/2026-fall/the-care-app";
import type { Recipient, Week } from "@/lib/readouts/types";
import PilotHub from "./preview/page";
import SchoolPage from "./[term]/school/[school]/page";
import ProjectPage from "./[term]/[project]/page";
import StaffPage from "./[term]/staff/page";
import EmailPreview from "./email/page";

vi.mock("@/components/readouts/client", () => ({
  Beacon: () => null,
  FeaturedCarousel: () => null,
  LiveScreen: () => null,
  ReadoutHeader: () => null,
  RevealObserver: () => null,
  SnapScroller: () => null,
}));

const parent = RECIPIENTS.find(
  (r) => r.role === "parent" && r.students.includes("mackenzie"),
)!;
const student = RECIPIENTS.find(
  (r) => r.role === "student" && r.students.includes("mackenzie"),
)!;
const staff = RECIPIENTS.find((r) => r.role === "staff")!;
const principal = RECIPIENTS.find((r) => r.role === "principal")!;
const week = careApp.weeks.find((w) => w.n === 12)!;
const render = (viewer?: Recipient, w: Week = week) =>
  renderToStaticMarkup(<Readout p={careApp} w={w} viewer={viewer} />);

describe("recipient views", () => {
  it("does not offer a directory of private links to the public or a parent", async () => {
    for (const r of [undefined, parent.token]) {
      await expect(
        PilotHub({ searchParams: Promise.resolve({ r }) }),
      ).rejects.toThrow("404");
    }
  });

  it("keeps check-ins and personal questions within each recipient's roster", () => {
    for (const viewer of [undefined, ...RECIPIENTS]) {
      const html = render(viewer);
      for (const [id, sw] of Object.entries(week.students)) {
        const allowed =
          viewer?.role === "staff" || !!viewer?.students.includes(id);
        expect(canSeeDetail(viewer, id)).toBe(allowed);
        if (sw.flag) expect(html.includes(sw.flag)).toBe(allowed);
        if (sw.questions?.length && !allowed)
          expect(html).not.toContain(sw.questions[0]);
      }
      expect(html).not.toContain(week.meetings![0].summary);
      expect(html.includes(week.sources[0].url!)).toBe(viewer === staff);
    }
    expect(render(parent).indexOf("student-mackenzie")).toBeLessThan(
      render(parent).indexOf("student-addy"),
    );
  });

  it("limits the school report to the published roster for the selected week", async () => {
    vi.stubEnv("VERCEL", undefined);
    const params = Promise.resolve({
      term: careApp.term,
      school: principal.schoolId!,
    });
    const page = await SchoolPage({
      params,
      searchParams: Promise.resolve({ r: principal.token, w: "4" }),
    });
    expect(renderToStaticMarkup(page)).not.toContain("Mackenzie Kendall");
    await expect(
      SchoolPage({
        params,
        searchParams: Promise.resolve({ r: parent.token }),
      }),
    ).rejects.toThrow("404");
  });

  it("never substitutes another week for a draft link or shows a parent a draft email", async () => {
    const searchParams = Promise.resolve({ r: parent.token, w: "13", h: "48" });
    const params = Promise.resolve({
      term: careApp.term,
      project: careApp.slug,
    });
    await expect(ProjectPage({ params, searchParams })).rejects.toThrow("404");
    await expect(EmailPreview({ searchParams })).rejects.toThrow("404");
    expect(buildHeadsUp(student, 48, 12)).toBeUndefined();
    const headsUp = buildHeadsUp(student, 48, 13)!;
    expect(headsUp.links[0].href).toContain("w=12");
    expect(headsUp.intro).toContain(careApp.weeks[12].students.mackenzie.flag);
    const email = buildWeeklyEmail(parent, 10);
    expect(email.links[0].href).toContain("w=10");
    expect(email.pixel).not.toContain(parent.token);
  });

  it("explains empty weeks without inventing absences or work", () => {
    const empty = {
      ...week,
      summary: "",
      noChange: true,
      students: {},
      meetings: [
        {
          kind: "internal" as const,
          date: week.start,
          attended: ["Founder"],
        },
      ],
    };
    const html = render(staff, empty);
    expect(html).toContain("No team update was recorded");
    expect(html).toContain("No student updates were recorded");
    expect(html).toContain("Not tracked");
    expect(html).not.toContain("Mackenzie Kendall");
  });
});

afterEach(() => vi.unstubAllEnvs());

describe("deployed readouts", () => {
  const params = Promise.resolve({
    term: careApp.term,
    project: careApp.slug,
    school: principal.schoolId!,
  });
  const fixture = "a".repeat(64);
  const digest = createHash("sha256").update(fixture).digest("hex");

  it("keeps synthetic links working locally, never on a deployment", async () => {
    vi.stubEnv("VERCEL", undefined);
    expect(getRecipient(staff.token)).toEqual(staff);
    vi.stubEnv("VERCEL", "1");
    expect(getRecipient(staff.token)).toBeUndefined();
    vi.stubEnv("VERCEL", undefined);
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("READOUTS_RECIPIENT_HASHES", undefined);
    for (const { token: r } of RECIPIENTS) {
      const searchParams = Promise.resolve({ r });
      expect(getRecipient(r)).toBeUndefined();
      await expect(ProjectPage({ params, searchParams })).rejects.toThrow(
        "404",
      );
      await expect(EmailPreview({ searchParams })).rejects.toThrow("404");
      await expect(StaffPage({ params, searchParams })).rejects.toThrow("404");
      await expect(SchoolPage({ params, searchParams })).rejects.toThrow("404");
      await expect(PilotHub({ searchParams })).rejects.toThrow("404");
    }
    expect(getRecipient(fixture)).toBeUndefined();
    await expect(
      ProjectPage({ params, searchParams: Promise.resolve({}) }),
    ).resolves.toBeDefined();
  });

  it("rejects malformed and ambiguous mappings, including a valid entry beside a bad one", () => {
    vi.stubEnv("NODE_ENV", "production");
    for (const config of [
      "{",
      "null",
      "[]",
      JSON.stringify({ [staff.email]: digest, [parent.email]: digest }),
      JSON.stringify({ [staff.email]: digest, unknown: digest }),
      JSON.stringify({ [staff.email]: digest, [student.email]: "bad" }),
    ]) {
      vi.stubEnv("READOUTS_RECIPIENT_HASHES", config);
      expect(getRecipient(fixture)).toBeUndefined();
    }
  });

  it("only uses configured matches and never serves the pilot directory, even to staff", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv(
      "READOUTS_RECIPIENT_HASHES",
      JSON.stringify({ [staff.email]: digest }),
    );
    expect(getRecipient(fixture)).toEqual({ ...staff, token: fixture });
    expect(getRecipient("b".repeat(64))).toBeUndefined();
    for (const { token } of RECIPIENTS)
      expect(getRecipient(token)).toBeUndefined();
    const searchParams = Promise.resolve({ r: fixture });
    await expect(PilotHub({ searchParams })).rejects.toThrow("404");
    const dashboard = renderToStaticMarkup(
      await StaffPage({ params, searchParams }),
    );
    expect(dashboard).not.toContain("/readouts/preview");
    expect(dashboard).not.toContain(staff.token);
  });
});
