import OperationInquiryForm from "./OperationInquiryForm";

export interface OperationTemplateProps {
  label: string;
  heading: string;
  intro: string[];
  servicesTitle: string;
  services: string[][];
  strengths: string[][];
  quote: string;
  formId: string;
  form: Omit<React.ComponentProps<typeof OperationInquiryForm>, "email" | "location">;
}

export default function OperationTemplate(p: OperationTemplateProps) {
  return (
    <div className="space-y-20">
      <section className="comp-anim max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-corporate-red">{p.label}</span>
        <h2 className="text-3xl md:text-5xl font-black text-corporate-navy leading-tight">{p.heading}</h2>
        {p.intro.map((t) => <p key={t} className="text-slate-600 md:text-lg leading-relaxed">{t}</p>)}
      </section>

      <section className="space-y-8">
        <h3 className="comp-anim text-2xl md:text-4xl font-black text-corporate-navy">{p.servicesTitle}</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {p.services.map(([title, desc], i) => (
            <div key={title} className="comp-anim rounded-2xl border border-slate-200 bg-slate-50 p-8 hover:border-corporate-red transition-colors">
              <span className="text-corporate-red font-black text-2xl">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="mt-2 text-lg font-black text-corporate-navy">{title}</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="comp-anim rounded-3xl bg-slate-900 p-8 md:p-12 text-white space-y-8">
        <h3 className="text-2xl md:text-3xl font-black">Operational & Compliance Strengths</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {p.strengths.map(([title, desc]) => (
            <div key={title} className="border-t-2 border-corporate-red pt-4">
              <h4 className="font-black">{title}</h4>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <blockquote className="comp-anim rounded-3xl bg-corporate-navy p-8 md:p-12 text-white">
        <p className="text-lg md:text-xl leading-relaxed">“{p.quote}”</p>
        <footer className="mt-4 font-bold text-slate-300">Deacon Godwin Toju Ogbaro, CEO & Founder</footer>
      </blockquote>

      <div id={p.formId} className="scroll-mt-28">
        <OperationInquiryForm {...p.form} email="info@wintoju.com" location="Delta State, Nigeria" />
      </div>
    </div>
  );
}