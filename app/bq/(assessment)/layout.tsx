import type { Metadata } from "next";
import { UploadQueueProvider } from "@/bq/lib/assessment/upload-queue";
import { MediaStreamProvider } from "@/bq/lib/assessment/media-stream-context";
import { UploadStatusBar } from "@/bq/components/assessment/UploadStatusBar";

export const metadata: Metadata = {
  title: "Assessment",
  robots: { index: false, follow: false },
};

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UploadQueueProvider>
      <MediaStreamProvider>
        <main id="main-content">
          <UploadStatusBar />
          {children}
        </main>
      </MediaStreamProvider>
    </UploadQueueProvider>
  );
}
