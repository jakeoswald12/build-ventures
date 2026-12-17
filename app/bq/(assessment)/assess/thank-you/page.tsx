import { redirect } from "next/navigation";
import { readSessionCookie } from "@/bq/lib/assessment/session-cookie";
import { ThankYouContent } from "./thank-you-content";

export const metadata = {
  title: "Results requested",
};

type Props = {
  searchParams: Promise<{ path?: string }>;
};

export default async function ThankYouPage({ searchParams }: Props) {
  const sessionId = await readSessionCookie();
  if (!sessionId) {
    redirect("/bq");
  }

  const { path } = await searchParams;
  const variant =
    path === "student"
      ? "student"
      : path === "general"
        ? "general"
        : "default";

  return <ThankYouContent variant={variant} sessionId={sessionId} />;
}
