import type { Metadata } from "next";
import { ArchiveGallery } from "@/components/ArchiveGallery";

export const metadata: Metadata = {
  title: "Archive & Constellation",
  description:
    "System schematics, interactive constellation map, and complete repository index.",
};

export default function GalleryPage() {
  return <ArchiveGallery />;
}
