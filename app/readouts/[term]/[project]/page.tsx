import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Readout } from "@/components/readouts/Readout";
import {
  getProject,
  getRecipient,
  latestWeek,
  publishedWeeks,
} from "@/lib/readouts/registry";

type Props = {
  params: Promise<{ term: string; project: string }>;
  searchParams: Promise<{ w?: string; r?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term, project } = await params;
  const p = getProject(term, project);
  return { title: p ? `${p.name} · ${p.termLabel}` : "Readout" };
}

export default async function ReadoutPage({ params, searchParams }: Props) {
  const { term, project } = await params;
  const { w, r } = await searchParams;
  const p = getProject(term, project);
  if (!p) notFound();
  const viewer = getRecipient(r);
  const staff = viewer?.role === "staff";
  const weeks = publishedWeeks(p, staff);
  const week =
    (w && weeks.find((x) => x.n === Number(w))) || latestWeek(p, staff);
  if (!week) notFound();
  return (
    <Readout
      p={p}
      w={week}
      viewer={viewer}
      previewLabel={viewer ? `Sent to ${viewer.name}` : undefined}
    />
  );
}
