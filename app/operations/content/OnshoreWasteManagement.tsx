// app/operations/content/OnshoreWasteManagement.tsx
import OperationTemplate from "./OperationTemplate";

export default function OnshoreWasteManagementContent() {
  return (
    <OperationTemplate
      label="Sustainable Environmental Stewardship"
      heading="Sustainable Environmental Stewardship & Onshore Waste Governance"
      intro={[
        "At Win-Toju System Enterprise Limited, we deliver end-to-end onshore waste management solutions engineered to protect ecosystems, maintain regulatory compliance, and optimize waste streams for oilfield facilities, industrial complexes, and municipal sites. Managing onshore industrial waste requires absolute technical control—from initial site characterization and safe collection to advanced treatment and eco-friendly disposal.",
        "Win-Toju serves as a trusted environmental partner for energy operators, industrial manufacturing facilities, and public sector agencies. Leveraging bioremediation technology, strict containment protocols, and full alignment with state and federal environmental protection agencies, we transform complex waste challenges into seamless, ecologically sound operations.",
      ]}
      servicesTitle="Core Onshore Waste Services & Treatment Solutions"
      services={[
        ["Hydrocarbon & Crude Contaminated Soil Bioremediation", "Advanced biostimulation and bioaugmentation methodologies designed to reduce Total Petroleum Hydrocarbon (TPH) levels in oil-polluted soils, restoring land vitality post-spill or drilling campaign."],
        ["Industrial & Municipal Solid Waste Management", "Systematic collection, segregation, recycling, and sanitary landfill disposal of non-hazardous industrial refuse, operational scrap, and municipal solid waste streams."],
        ["Onshore Sludge Treatment & Oil Recovery", "Mechanical separation, thermal desorption, and chemical treatment of tank bottoms, oily sludge, and production pits—maximizing oil recovery while neutralizing hazardous residue."],
        ["Onsite Waste Containment & Environmental Monitoring", "Design and deployment of high-density polyethylene (HDPE) lined waste holding pits, continuous soil/groundwater sampling, and environmental impact audits."],
      ]}
      strengths={[
        ["NESREA & State EPB Compliance", "Full alignment with federal and state environmental regulations."],
        ["Advanced TPH Reduction Analytics", "Field-tested bioremediation backed by lab contaminant testing."],
        ["Cradle-to-Grave Tracking", "Manifest-driven tracking systems documenting waste to final disposal."],
        ["Rapid Response Spill Team", "Mobilization-ready environmental teams for emergency onshore cleanups."],
      ]}
      quote="Effective onshore waste management is not merely a legal obligation—it is a moral imperative to preserve our land and water resources for future generations. At Win-Toju System Enterprise Limited, we integrate cutting-edge biostimulants, strict containment protocols, and regulatory precision to deliver sustainable environmental solutions."
      formId="onshore-waste-form"
      form={{
        title: "Require Compliant Onshore Waste Treatment or Bioremediation?",
        description: "Partner with Win-Toju System Enterprise Limited for certified waste handling, soil remediation, and absolute environmental regulatory compliance.",
        topicOptions: ["Request Waste Management Services", "Consult Our Environmental Team"],
        defaultTopic: "Request Waste Management Services",
        serviceCategory: "Onshore Waste Management",
      }}
    />
  );
}