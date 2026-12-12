import DubaiSummitContent from "@/components/dubai/DubaiSummitContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "United Economic Summit 2027, Dubai | 2 January 2027 to 30 January 2027",
  description:
    "Join 2,000 policymakers, business leaders and entrepreneurs at the United Economic Summit 2027 in Dubai. Delegate package includes return airfare, 2N/3D 4 or 5 star stay, Dubai tour, desert safari and summit entry.",
  openGraph: {
    title: "United Economic Summit 2027, Dubai",
    description:
      "Igniting Global Possibilities into Opportunities. 2 January 2027 to 30 January 2027, Dubai. Organised by United Gate One.",
    type: "website",
    siteName: "United World Summit",
  },
};

export default function DubaiSummitPage() {
  return <DubaiSummitContent />;
}
