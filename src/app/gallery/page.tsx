import type { Metadata } from "next";
import { Suspense } from "react";
import GalleryContent from "@/components/GalleryContent";

export const metadata: Metadata = {
  title: "Field Gallery | Syed Inzimam Ali Shah - Wildlife Photography Chitral",
  description:
    "Field photography gallery from Chitral and the Hindu Kush-Himalaya: images documenting biodiversity, wildlife, and conservation work by Syed Inzimam Ali Shah.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <Suspense>
      <GalleryContent />
    </Suspense>
  );
}
