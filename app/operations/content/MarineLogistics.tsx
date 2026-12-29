// app/operations/content/MarineLogistics.tsx
import OperationTemplate from "./OperationTemplate";

export default function MarineLogisticsContent() {
  return (
    <OperationTemplate
      label="Offshore Marine Logistics & Fleet Operations"
      heading="Reliable Offshore Transportation & Maritime Execution"
      intro={[
        "At Win-Toju System Enterprise Limited, we provide the operational backbone for mission-critical offshore energy campaigns. We specialize in the end-to-end supply, chartering, and tactical execution of specialized marine logistics solutions engineered for International Oil Companies (IOCs), indigenous E&P operators, and major engineering contractors.",
        "Navigating the complexities of Nigeria's deepwater, coastal, and riverine environments requires absolute vessel availability and zero-incident execution. Win-Toju bridges the gap between field demand and operational delivery—managing vessel readiness, crew deployment, seaworthiness protocols, and offshore movement to guarantee maximum project uptime and total regulatory alignment.",
      ]}
      servicesTitle="Core Marine Asset & Logistics Capabilities"
      services={[
        ["Offshore Support Vessel (OSV) Supply & Chartering", "Provision and operational management of Platform Supply Vessels (PSVs), Anchor Handling Tug Supply (AHTS) vessels, and fast crew supply boats tailored for offshore platforms and rig operations."],
        ["Heavy-Duty Tugboat & Barge Logistics", "Deployment of high-bollard-pull tugboats alongside specialized barges (flat-top, ramp, and deck cargo barges) optimized for shallow-water, swamp, and riverine freight transport."],
        ["Marine Technical Manpower & Crew Governance", "Supply of fully certified, sea-going marine officers, vessel captains, engineers, and deckhands strictly compliant with STCW, NIMASA, and global maritime safety standards."],
        ["Offshore Bunkering & Deck Cargo Logistics", "Seamless supply chain support covering bulk liquid transportation, fresh water delivery, offshore fuel supply, and heavy equipment transfers to remote offshore facilities."],
      ]}
      strengths={[
        ["Rigorous Seaworthiness Audits", "Pre-hire class society inspections and strict preventive maintenance protocols ensure 100% operational readiness."],
        ["Full Regulatory Governance", "Complete alignment with NIMASA, IMO, NOGIC JQS, and NipeX compliance standards."],
        ["Deep Riverine Navigation Insight", "Strategic mastery of Niger Delta waterways, swamp navigation, and local interface management."],
        ["24/7 Command & Control", "Integrated marine tracking, real-time offshore communications, and back-office governance."],
      ]}
      quote="In offshore energy production, marine logistics is far more than transportation—it is the lifeline of field continuity. At Win-Toju System Enterprise Limited, we combine technical vessel management with absolute governance to ensure every charter achieves maximum efficiency, safety, and zero operational downtime."
      formId="marine-form"
      form={{
        title: "Ready to Secure Dependable Marine Support for Your Next Charter?",
        description: "Partner with Win-Toju System Enterprise Limited for certified marine vessel supply, seamless offshore logistics, and trusted field execution.",
        topicOptions: ["Request Vessel Charter", "Consult Our Logistics Team"],
        defaultTopic: "Request Vessel Charter",
        serviceCategory: "Marine Logistics",
      }}
    />
  );
}