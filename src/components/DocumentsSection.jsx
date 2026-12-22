import { useState } from "react";
import { Printer, FileText } from "lucide-react";
import { OFFICIAL_DOCUMENTS } from "../data/ajmgData";

export default function DocumentsSection() {
  const [activeId, setActiveId] = useState("statuts");
  const currentDoc =
    OFFICIAL_DOCUMENTS.find((d) => d.id === activeId) || OFFICIAL_DOCUMENTS[0];

  return (
    <section id="textes" className="py-16 sm:py-20 bg-[#F7F7F7] border-b border-[#E2E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
              Publications &amp; Cadre Juridique
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-2">
              Textes officiels de référence
            </h2>
            <p className="text-[#4A4A4A]">
              Statuts, règlement intérieur, procès-verbal d&apos;assemblée constitutive et demande de
              reconnaissance officielle (27 février 2023).
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#111111] text-[#111111] text-xs font-bold uppercase tracking-wider hover:bg-[#111111] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer / PDF</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 border border-[#DCDFE4] bg-white print:border-0">
          <aside className="no-print lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#DCDFE4] bg-[#F2F4F7] divide-y divide-[#DCDFE4]">
            {OFFICIAL_DOCUMENTS.map((doc, idx) => {
              const selected = doc.id === activeId;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setActiveId(doc.id)}
                  className={`w-full text-left p-5 transition-colors cursor-pointer flex items-start gap-3 ${
                    selected
                      ? "bg-white border-l-4 border-l-[#0468B1]"
                      : "hover:bg-white/70"
                  }`}
                >
                  <FileText
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      selected ? "text-[#0468B1]" : "text-[#666666]"
                    }`}
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0468B1] block mb-1">
                      Document 0{idx + 1}
                    </span>
                    <span className="font-bold text-sm text-[#111111] block leading-snug">
                      {doc.title}
                    </span>
                    <span className="text-xs text-[#555555] block mt-1">{doc.subtitle}</span>
                  </div>
                </button>
              );
            })}
          </aside>

          <article className="lg:col-span-8 p-6 sm:p-10">
            <div className="border-b border-[#E2E4E7] pb-5 mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0468B1] mb-1">
                {currentDoc.subtitle}
              </p>
              <h3 className="text-2xl font-extrabold text-[#111111]">{currentDoc.title}</h3>
            </div>

            <div className="space-y-6">
              {currentDoc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-bold text-base text-[#111111] mb-2.5">{sec.heading}</h4>
                  <ul className="space-y-2 text-sm text-[#333333] list-disc pl-5 leading-relaxed">
                    {sec.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
