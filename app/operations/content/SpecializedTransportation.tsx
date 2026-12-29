// app/operations/content/SpecializedTransportation.tsx
import OperationTemplate from "./OperationTemplate";

export default function SpecializedTransportationContent() {
  return (
    <OperationTemplate
      label="Heavy-Lift Haulage & Route-Engineered Logistics"
      heading="Tactical Haulage & Route-Engineered Heavy Transportation"
      intro={[
        "At Win-Toju System Enterprise Limited, we provide high-capacity, specialized land and swamp transportation solutions for the energy and heavy-industrial sectors. Moving critical oilfield assets—from massive drilling rig components and pressure vessels to heavy turbines and structural modules—demands meticulous engineering, specialized haulage assets, and strict safety protocols.",
        "Win-Toju eliminates the logistical risks associated with moving oversized, out-of-gauge (OOG), and ultra-heavy cargo across challenging terrain. By integrating route surveying, specialized heavy-haul equipment, regulatory clearance management, and experienced transport crews, we guarantee that high-value industrial cargo reaches its site safely, on schedule, and intact.",
      ]}
      servicesTitle="Core Specialized Transportation Services"
      services={[
        ["Out-of-Gauge (OOG) & Heavy-Lift Haulage", "Specialized transportation of oversized industrial equipment, rig structures, heavy transformers, storage tanks, and structural steel using low-bed, multi-axle, and modular trailers."],
        ["Oilfield Rig Moving & Equipment Mobilization", "Tactical site-to-site mobilization and demobilization of land drilling rigs, workover units, and swamp barge support equipment with zero downtime."],
        ["Hazardous Material (HazMat) Transport", "Secure, fully compliant road transportation of industrial liquids, chemical payloads, and oilfield fluids using certified tankers and trained HazMat transport personnel."],
        ["Route Surveying & Heavy-Haul Feasibility Planning", "Comprehensive civil route surveys, bridge-load assessments, traffic management planning, and escort clearance protocols to ensure zero-risk haulage along public and industrial corridors."],
      ]}
      strengths={[
        ["Pre-Haulage Audits", "Strict pre-trip safety checks, axle-load verification, and mechanical fitness certs."],
        ["Regulatory Permitting", "Complete alignment with FRSC, state transport ministries, and authorities."],
        ["Advanced Cargo Securing", "Strict adherence to international ISO/HSE cargo-securing standards."],
        ["GPS Tracking & Escorts", "Real-time telemetry monitoring and 24/7 central dispatch command."],
      ]}
      quote="Transporting ultra-heavy oilfield assets across complex infrastructure is not just a matter of movement—it is an exercise in engineering precision and risk management. At Win-Toju System Enterprise Limited, we ensure every heavy haulage mission is route-engineered for safety, reliability, and flawless execution."
      formId="transportation-form"
      form={{
        title: "Need Specialized Heavy-Lift Transportation for Your Assets?",
        description: "Partner with Win-Toju System Enterprise Limited for route-engineered heavy haulage, OOG transport solutions, and secure rig mob/demob execution.",
        topicOptions: ["Request Heavy Transport", "Consult Our Transport Team"],
        defaultTopic: "Request Heavy Transport",
        serviceCategory: "Specialized Transportation",
      }}
    />
  );
}