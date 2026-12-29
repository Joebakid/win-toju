import React from "react";
import Image from "next/image";

// Temporary Unsplash photos. To use an AI image, put it in
// /public/win-toju-photos/values/ and set image: "/win-toju-photos/values/name.jpg"
const unsplash = (id: string) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=1200`;

const chapters = [
  {
    title: "Integrity",
    line: "The honest answer, even when it is the harder one.",
    desc: "We act honestly, transparently and responsibly.",
    image: unsplash("Fc9jeKBxlBI"),
    alt: "Two colleagues going through a document together",
  },
  {
    title: "Excellence",
    line: "Care in the details that others may never see.",
    desc: "We pursue high standards in everything we execute.",
    image: unsplash("9kYa--GkBPs"),
    alt: "Technician in safety gear working on a machine",
  },
  {
    title: "Safety",
    line: "Someone is waiting for every one of us to come home.",
    desc: "We protect people, assets and the environment.",
    image: unsplash("fBtNXtM4o3k"),
    alt: "Workers in hard hats and safety vests on site",
  },
  {
    title: "Accountability",
    line: "When we give our word, our name goes with it.",
    desc: "We take responsibility for our commitments and results.",
    image: unsplash("88UsINHRCdM"),
    alt: "Worker in a hard hat attending to a structure",
  },
  {
    title: "Collaboration",
    line: "The heaviest loads are never lifted alone.",
    desc: "We create value through strong partnerships.",
    image: unsplash("NbtIDoFKGO8"),
    alt: "Two people smiling and shaking hands",
  },
  {
    title: "Innovation",
    line: "Every challenge is a chance to find a better way.",
    desc: "We continually seek better ways to solve operational challenges.",
    image: unsplash("k9a7H43zhP4"),
    alt: "Engineer working on a project in a lab",
  },
  {
    title: "Local Value",
    line: "When Nigerians grow, the work stays and so does the skill.",
    desc: "We believe in developing Nigerian people, businesses and capabilities.",
    image: unsplash("CIQ3eUD-DP8"),
    alt: "A team working together around a table",
  },
];

export default function ValuesStory() {
  return (
    <div className="space-y-10">
      <div className="comp-anim max-w-2xl space-y-3">
        <h3 className="text-2xl md:text-4xl font-black text-corporate-navy">
          The people behind our values
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Seven promises, and what each one means on an ordinary working day.
        </p>
      </div>

      <ol className="space-y-6">
        {chapters.map((c, i) => (
          <li
            key={c.title}
            className="comp-anim grid md:grid-cols-2 overflow-hidden rounded-3xl bg-corporate-navy text-white"
          >
            <div className={`relative min-h-[260px] md:min-h-[340px] ${i % 2 ? "md:order-2" : ""}`}>
              <Image
                src={c.image}
                alt={c.alt}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
              <h4 className="text-sm font-bold text-slate-300">{c.title}</h4>
              <p className="text-2xl md:text-3xl font-black leading-snug">{c.line}</p>
              <p className="border-l-2 border-corporate-red pl-4 text-slate-300">{c.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="text-xs text-slate-500">Images are illustrative.</p>
    </div>
  );
}
