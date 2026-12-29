// app/operations/page.tsx
import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import PageLayout from "../components/layout/PageLayout-aboutus";
import { operationsData } from "../lib/operationsData";

export const metadata = {
  title: "Our Operations | Win-Toju System Enterprise Limited",
  description: "Explore Win-Toju's integrated industrial capabilities including marine logistics, specialized transportation, contracting, waste management, and labour supply.",
};

export default function OperationsPage() {
  return (
    <PageLayout
      hero={{
        prefix: "OUR OPERATIONS",
        slides: [
          { image: "/win-toju-photos/mooring1.jpeg", headline: "Integrated Capabilities.", sub: "For Demanding Operations." },
          { image: "/win-toju-photos/technical man power.JPG", headline: "Indigenous Capability.", sub: "Professional Execution." },
        ],
        description: "From marine logistics and specialized transportation to waste management, contracting and indigenous workforce solutions, Win-Toju is positioned to support organizations operating in demanding industrial environments.",
        breadcrumbs: [{ label: "Home", href: "/" }, { label: "Our Operations" }],
        buttons: [
          { label: "Explore Our Capabilities", href: "#capabilities", variant: "primary" },
          { label: "Request a Consultation", href: "/contact", variant: "secondary" },
        ],
      }}
      cta={{
        prefix: "Built for the Demands of Industry.",
        headline: "Let's Build the Next Operation Together.",
        paragraphs: [
          "We bring together indigenous knowledge, professional expertise, regulatory awareness and a commitment to disciplined execution, helping our clients move people, materials, projects and operations forward.",
        ],
        signature: { company: "Win-Toju System Enterprise Limited.", tag: "Indigenous capability. Professional execution. Industrial confidence." },
        buttons: [
          { label: "Request a Consultation", href: "/contact", variant: "primary" },
          { label: "Who We Are", href: "/about/who-we-are", variant: "secondary" },
        ],
      }}
    >
      <section id="capabilities" className="space-y-12 pb-20">
        <div className="comp-anim max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-corporate-red">WHAT WE DO</span>
          <h2 className="text-3xl md:text-5xl font-black text-corporate-navy">
            Comprehensive Capabilities for Demanding Operations
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Choose a service to see how we deliver it.
          </p>
        </div>

        <div className="space-y-8">
          {operationsData.map((operation, idx) => (
            <Link
              key={operation.slug}
              id={operation.slug}
              href={`/operations/${operation.slug}`}
              className="comp-anim scroll-mt-28 group relative flex min-h-[400px] md:min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl border border-slate-200 p-8 md:p-12 shadow-lg"
            >
              <Image
                src={operation.heroImage}
                alt={operation.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-corporate-navy via-corporate-navy/80 to-transparent" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8 space-y-4 text-white">
                  <span className="text-corporate-red font-black text-3xl">{String(idx + 1).padStart(2, "0")}</span>
                  <h3 className="text-3xl md:text-4xl font-black leading-tight">{operation.title}</h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">{operation.subtitle}</p>
                </div>

                <div className="lg:col-span-4 lg:justify-self-end">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-corporate-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white">
                    View Details <FaArrowRight />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}