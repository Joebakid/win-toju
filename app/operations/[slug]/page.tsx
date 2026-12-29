"use client";

// app/operations/[slug]/page.tsx
import { use } from "react";
import { notFound } from "next/navigation";
import PageLayout from "../../components/layout/PageLayout-aboutus";
import { operationsData } from "../../lib/operationsData";

// Short names keep the breadcrumb bar small on phones
const shortNames: Record<string, string> = {
  "labour-supply": "Manpower",
  "marine-logistics": "Marine",
  "specialized-transportation": "Heavy-Lift",
  "general-contracting": "Contracting",
  "onshore-waste-management": "Onshore Waste",
  "offshore-waste-management": "Offshore Waste",
};

interface OperationProps {
  params: Promise<{ slug: string }>;
}

export default function OperationPage({ params }: OperationProps) {
  const { slug } = use(params);
  const operation = operationsData.find((op) => op.slug === slug);

  if (!operation) {
    notFound();
  }

  return (
    <PageLayout
      key={operation.slug}
      hero={{
        prefix: "OUR OPERATIONS",
        slides: [{ image: operation.heroImage, headline: operation.title, sub: "" }],
        description: operation.subtitle,
        breadcrumbs: [
          { label: "Home", href: "/" },
          { label: "Operations", href: "/operations" },
          { label: shortNames[operation.slug] ?? operation.title },
        ],
        buttons: [
          { label: "All Operations", href: "/operations", variant: "primary" },
          { label: "Contact Us", href: "/contact", variant: "secondary" },
        ],
      }}
      cta={{
        prefix: "Built for the Demands of Industry.",
        headline: "Let's Build the Next Operation Together.",
        paragraphs: ["Indigenous knowledge, professional expertise and disciplined execution for your next project."],
        signature: { company: "Win-Toju System Enterprise Limited.", tag: "Indigenous capability. Professional execution. Industrial confidence." },
        buttons: [
          { label: "Explore Our Services", href: "/operations", variant: "primary" },
          { label: "Request a Consultation", href: "/contact", variant: "secondary" },
        ],
      }}
    >
      {operation.content}
    </PageLayout>
  );
}