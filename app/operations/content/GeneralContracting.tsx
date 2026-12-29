// app/operations/content/GeneralContracting.tsx
import OperationTemplate from "./OperationTemplate";

export default function GeneralContractingContent() {
  return (
    <OperationTemplate
      label="Integrated General Contracting & EPC Procurement"
      heading="Multi-Disciplinary Execution & Strategic Asset Procurement"
      intro={[
        "At Win-Toju System Enterprise Limited, we combine civil engineering expertise, mechanical integrity, and global supply chain sourcing to deliver turnkey general contracting services. As a trusted partner to International Oil Companies (IOCs), government agencies, and major industrial developers, we execute complex projects with an unyielding commitment to structural quality, budget control, and schedule adherence.",
        "From constructing specialized civil works and managing onshore facility maintenance to executing high-spec oilfield procurement, Win-Toju provides the structural backbone for industrial expansion. We simplify project execution by serving as a single-point contractor—managing engineering design, material sourcing, site safety, and workforce logistics under one integrated governance framework.",
      ]}
      servicesTitle="Comprehensive Engineering & Project Capabilities"
      services={[
        ["Civil & Structural Engineering Works", "Design, construction, and structural maintenance of industrial site foundations, concrete paving, drainage channels, site clearing, and access road networks for swamp and onshore oilfields."],
        ["Oilfield Procurement & Strategic Supply", "Global sourcing and fast-track delivery of high-spec line pipes, valves, structural steel, electrical instrumentation, and heavy-duty industrial hardware compliant with API and ISO standards."],
        ["Facility Maintenance & Modifications", "Preventive and corrective maintenance of oilfield facilities, office complexes, structural fabrication, blasting/painting, and cathodic protection systems."],
        ["Project Management & Site Support", "End-to-end EPC project management, sub-contractor supervision, site security fencing, and turnkey temporary site office setup."],
      ]}
      strengths={[
        ["Single-Point Accountability", "Reduces client administrative overhead and eliminates vendor friction."],
        ["Rigorous QA/QC Testing", "Non-destructive testing (NDT), load tests, and material trace audits."],
        ["Local Content Synergy", "Seamless host-community engagement and full NOGICD Act compliance."],
        ["Uncompromising HSE", "Standardized site safety protocols and daily toolbox meetings."],
      ]}
      quote="Engineering excellence in general contracting requires more than technical capacity—it demands accountability, precise supply chain control, and absolute safety. At Win-Toju System Enterprise Limited, we build infrastructure and supply resources that stand the test of time and drive sustainable industrial growth."
      formId="contracting-form"
      form={{
        title: "Planning a Civil, Maintenance, or Procurement Campaign?",
        description: "Partner with Win-Toju System Enterprise Limited for turnkey general contracting, API-spec procurement, and reliable project execution. Select your objective below to send your details directly to our project management team.",
        topicOptions: ["Submit Project Tender", "Consult Our Project Team", "Procurement Inquiry", "Civil Engineering Services"],
        defaultTopic: "Submit Project Tender",
        serviceCategory: "General Contracting",
      }}
    />
  );
}