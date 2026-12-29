// app/operations/content/OffshoreWasteManagement.tsx
import OperationTemplate from "./OperationTemplate";

export default function OffshoreWasteManagementContent() {
  return (
    <OperationTemplate
      label="Marine Environmental Protection"
      heading="High-Spec Marine Environmental Protection & Offshore Waste Containment"
      intro={[
        "In deepwater drilling, swamp operations, and offshore production environments, waste management demands absolute precision, specialized marine equipment, and zero-tolerance environmental safety. At Win-Toju System Enterprise Limited, we provide high-capacity offshore waste management services that safeguard fragile marine ecosystems while maintaining unhindered offshore rig operations.",
        "From handling oil-based mud (OBM) cuttings and slop water to deploying certified offshore waste skip containers, Win-Toju executes complex marine waste logistics under strict MARPOL 73/78 and NUPRC guidelines. Our integrated approach guarantees that all hazardous and non-hazardous offshore waste streams are contained at the rig, safely transported marine-side, and treated onshore with zero discharge into the marine environment.",
      ]}
      servicesTitle="Core Offshore Waste Services & Marine Solutions"
      services={[
        ["Drilling Cuttings Containment & Transport (OBM/SBM)", "Provision of DNV 2.7-1 certified offshore waste skips, vacuum transfer units, and specialized transport logistics for oil-based and synthetic-based mud cuttings from rig deck to shore."],
        ["Slop Water Treatment & Bilge Water Filtration", "Advanced offshore oil-water separation, filtration, and processing of contaminated rig wash-down water, bilge water, and slop fluids down to legal discharge thresholds (<15 ppm)."],
        ["Offshore Hazardous & Chemical Waste Logistics", "Safe handling, segregation, chemical neutralization, and secure marine transfer of spent drilling chemicals, laboratory reagents, batteries, and oily rags."],
        ["MARPOL Compliance & Marine Vessel Waste Systems", "Complete marine vessel waste management compliance covering Annex I (Oil), Annex IV (Sewage), and Annex V (Garbage) protocols for supply vessels, drillships, and rigs."],
      ]}
      strengths={[
        ["DNV 2.7-1 Structural Standards", "Certified offshore lifting skips, cutting boxes, and frames."],
        ["NUPRC & MARPOL Alignment", "Strict adherence to regulatory upstream environmental frameworks."],
        ["Closed-Loop Zero-Discharge", "Total containment preventing accidental spills into marine waters."],
        ["24/7 Marine Tracking", "Integration between offshore vessels and onshore treatment facilities."],
      ]}
      quote="Operating in offshore waters requires an absolute commitment to marine conservation. At Win-Toju System Enterprise Limited, our offshore waste management operations are built around zero-discharge principles—ensuring that deepwater exploration proceeds safely without compromising our ocean ecosystems."
      formId="offshore-waste-form"
      form={{
        title: "Need Certified Offshore Waste Containment for Your Rig?",
        description: "Partner with Win-Toju System Enterprise Limited for MARPOL-compliant offshore waste management, zero-discharge containment, and certified marine logistics. Select your objective below to send your details directly to our environmental team.",
        topicOptions: ["Request Offshore Waste Services", "Consult Our Environmental Team", "Skip Container Rental"],
        defaultTopic: "Request Offshore Waste Services",
        serviceCategory: "Offshore Waste Management",
      }}
    />
  );
}