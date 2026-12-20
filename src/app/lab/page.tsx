import type { Metadata } from "next";
import { EngineeringLab } from "@/components/EngineeringLab";

export const metadata: Metadata = {
  title: "Engineering Lab",
  description:
    "Interactive lifecycle explorer, CardScope deterministic rewards math, and Bharat Job Alert verification pipeline.",
};

export default function LabPage() {
  return <EngineeringLab />;
}
