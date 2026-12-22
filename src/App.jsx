import { ArrowRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GovernanceSection from "./components/GovernanceSection";
import DocumentsSection from "./components/DocumentsSection";
import AdhesionSection from "./components/AdhesionSection";
import { ACTIONS, ASSOCIATION, OBJECTIVES } from "./data/ajmgData";

const SDG_COLORS = [
  "#0468B1",
  "#19486A",
  "#4C9F38",
  "#C5192D",
  "#DD1367",
  "#FD6925",
  "#A21942",
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1D1D1D]">
      <Navbar />

      <main className="flex-1">
        <div className="no-print">
          <Hero />
        </div>

        {/* Qui sommes-nous / Mandat — style éditorial PNUD */}
        <section id="mandat" className="no-print py-16 sm:py-20 bg-white border-b border-[#E2E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
                Notre Mandat — Chapitre I &amp; II
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-5">
                Mobiliser les forces vives pour un développement harmonieux à Gao
              </h2>
              <p className="text-[#4A4A4A] leading-relaxed mb-5">
                {ASSOCIATION.preamble}
              </p>
              <p className="text-[#111111] font-semibold leading-relaxed border-l-4 border-[#0468B1] pl-4 mb-6">
                Vision (Article 6) : {ASSOCIATION.vision}
              </p>
              <a
                href="#objectifs"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0468B1] hover:underline"
              >
                <span>Voir les 7 objectifs statutaires</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6">
              <figure className="bg-[#F7F7F7] border border-[#E2E4E7]">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/gao-community.jpg"
                    alt="Concertation des jeunes et des femmes à Gao"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3 text-xs text-[#555555] flex items-center justify-between">
                  <span>Concertation communautaire — Commune Urbaine de Gao</span>
                  <span className="font-bold text-[#0468B1]">AJMG</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Domaines d'action — Grille PNUD "Notre Action" */}
        <section id="actions" className="no-print py-16 sm:py-20 bg-[#F7F7F7] border-b border-[#E2E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
                  Priorités sur le terrain
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                  Notre action dans la commune de Gao
                </h2>
              </div>
              <a
                href="#adhesion"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0468B1] hover:underline"
              >
                <span>Soutenir un programme</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ACTIONS.map((action) => (
                <article
                  key={action.id}
                  className="bg-white border border-[#E2E4E7] flex flex-col justify-between hover:border-[#0468B1] transition-colors group overflow-hidden"
                >
                  <div>
                    {action.image && (
                      <div className="aspect-[16/10] bg-[#EFEFEF] overflow-hidden border-b border-[#E2E4E7]">
                        <img
                          src={action.image}
                          alt={action.imageAlt || action.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-7 pb-0">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#D12800] mb-3">
                        {action.tag}
                      </span>
                      <h3 className="text-xl font-bold text-[#111111] mb-3 group-hover:text-[#0468B1] transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-[#4A4A4A] leading-relaxed mb-6">
                        {action.desc}
                      </p>
                    </div>
                  </div>
                  <div className="px-7 pb-7 pt-4 border-t border-[#F0F0F0]">
                    <a
                      href="#adhesion"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0468B1] group-hover:gap-2.5 transition-all"
                    >
                      <span>Participer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Objectifs — Tuiles inspirées des ODD (SDG) du PNUD */}
        <section id="objectifs" className="no-print py-16 sm:py-20 bg-white border-b border-[#E2E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
                Article 7 des Statuts
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-3">
                7 Objectifs pour la paix et le développement
              </h2>
              <p className="text-[#4A4A4A]">
                Chaque objectif statutaire oriente les programmes mensuels arrêtés par
                l&apos;Assemblée Générale et exécutés par le Comité de Gestion.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {OBJECTIVES.map((obj, idx) => (
                <div
                  key={obj.num}
                  style={{ backgroundColor: SDG_COLORS[idx % SDG_COLORS.length] }}
                  className={`text-white p-6 flex flex-col justify-between min-h-[210px] ${
                    idx === 6 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <span className="text-3xl font-extrabold opacity-90 block mb-2">
                      {obj.num}
                    </span>
                    <h3 className="text-lg font-bold leading-snug mb-2">{obj.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    {obj.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="no-print">
          <GovernanceSection />
        </div>
        <DocumentsSection />
        <div className="no-print">
          <AdhesionSection />
        </div>
      </main>

      {/* Footer institutionnel bleu profond style PNUD */}
      <footer id="contact" className="no-print bg-[#003B6F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo-ajmg.svg"
                alt="Logo AJMG"
                className="w-12 h-12 shrink-0 bg-white/10 p-1 rounded"
              />
              <div>
                <div className="font-extrabold text-xl tracking-wider leading-none">
                  {ASSOCIATION.abbr}
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#7CC4F8] mt-1">
                  Gao • Mali
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold mb-2">{ASSOCIATION.name}</p>
            <p className="text-xs text-white/75 leading-relaxed">
              {ASSOCIATION.nature} régie par la {ASSOCIATION.law}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CC4F8] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-white/85">
              <li><a href="#mandat" className="hover:underline">Qui sommes-nous</a></li>
              <li><a href="#actions" className="hover:underline">Notre action</a></li>
              <li><a href="#objectifs" className="hover:underline">Objectifs statutaires</a></li>
              <li><a href="#gouvernance" className="hover:underline">Gouvernance &amp; Membres</a></li>
              <li><a href="#textes" className="hover:underline">Publications officielles</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CC4F8] mb-4">
              Siège Social
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              {ASSOCIATION.address}
              <br />
              {ASSOCIATION.commune}
              <br />
              {ASSOCIATION.country}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7CC4F8] mb-4">
              Contacts Officiels
            </h3>
            <div className="space-y-1.5 text-sm text-white/85">
              {ASSOCIATION.phones.map((p) => (
                <a key={p.display} href={p.href} className="block hover:underline">
                  Tél : +223 {p.display}
                </a>
              ))}
              <a
                href={`mailto:${ASSOCIATION.email}`}
                className="block pt-2 font-semibold text-white hover:underline break-all"
              >
                {ASSOCIATION.email}
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#00284D] py-4 text-xs text-white/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <span>
              © 2023–2026 {ASSOCIATION.name} ({ASSOCIATION.abbr}) — {ASSOCIATION.motto}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span>Créée le {ASSOCIATION.createdAt} à Gao</span>
              <span className="hidden sm:inline opacity-40">•</span>
              <span>
                Conçu par{" "}
                <a
                  href="https://sahelmultiservices.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#7CC4F8] underline underline-offset-2 transition-colors"
                >
                  SAHEL MULTISERVICES
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
