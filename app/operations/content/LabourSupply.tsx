// app/operations/content/LabourSupply.tsx
import OperationTemplate from "./OperationTemplate";

export default function LabourSupplyContent() {
  return (
    <OperationTemplate
      label="Human Capital Management"
      heading="Human Capital Built for High-Risk, Mission-Critical Energy Operations"
      intro={[
        "At Win-Toju System Enterprise Limited, we recognize that the success of any upstream, midstream, or marine campaign depends entirely on the caliber, discipline, and technical competence of the personnel on deck. We specialize in sourcing, vetting, and managing highly qualified technical manpower and specialized manpower solutions for International Oil Companies (IOCs), E&P operators, and major EPC contractors across Nigeria.",
        "From certified marine vessel captains and offshore rig crews to skilled welding technicians and safety supervisors, Win-Toju provides total human capital management. We eliminate operational bottlenecks by ensuring seamless recruitment, rigorous background verification, STCW/HSE compliance, payroll management, and tactical offshore mobilization—enabling your projects to run safely, on schedule, and without disruption.",
      ]}
      servicesTitle="Core Manpower Services: Comprehensive Personnel Capabilities"
      services={[
        ["Offshore & Marine Technical Personnel", "Supply of certified vessel captains, chief engineers, deckhands, dynamic positioning (DP) operators, and certified marine crew compliant with international STCW and NIMASA standards."],
        ["Oilfield Operations & Technical Field Personnel", "Deployment of skilled drillers, rig hands, mechanical maintenance engineers, electrical technicians, pipefitters, and high-spec structural welders for offshore and swamp rigs."],
        ["HSE & Quality Control Officers", "Qualified Health, Safety, and Environment (HSE) officers, site safety supervisors, and QA/QC inspectors trained to maintain zero-incident workplace cultures on active sites."],
        ["Local Content & Skilled Community Personnel", "Tactical sourcing and management of skilled and semi-skilled local manpower, ensuring seamless community relations, full NOGICD Act compliance, and harmonious host-community operations."],
      ]}
      strengths={[
        ["Rigorous Competency Vetting", "Comprehensive pre-deployment screening, trade testing, and background checks."],
        ["Full Regulatory Alignment", "Complete compliance with NOGICD Act and integration with NOGIC JQS portal."],
        ["Turnkey Crew Logistics", "End-to-end administration including medical clearances, BOSIET/HUET, and payroll."],
        ["Zero-Harm HSE Commitment", "Thorough training in international safety protocols and risk mitigation prior to deployment."],
      ]}
      quote="In the oilfield and marine environment, human capability is the ultimate guarantee of asset safety and operational success. At Win-Toju System Enterprise Limited, we do not merely supply labour—we deploy verified expertise, disciplined safety culture, and reliable workforce management that drives project performance."
      formId="deployment-form"
      form={{
        title: "Need Qualified Technical Personnel for Your Upcoming Project?",
        description: "Partner with Win-Toju System Enterprise Limited for certified marine and oilfield manpower, compliant workforce logistics, and flawless field execution.",
        topicOptions: ["Request Manpower Deployment", "Consult Our HR Logistics Team"],
        defaultTopic: "Request Manpower Deployment",
        serviceCategory: "Labour Supply",
      }}
    />
  );
}