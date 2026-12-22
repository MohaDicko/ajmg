import { ArrowRight } from "lucide-react";
import { ASSOCIATION } from "../data/ajmgData";

export default function Hero() {
  return (
    <section id="accueil" className="bg-white">
      {/* Bannière photographique plein écran style PNUD */}
      <div className="relative min-h-[520px] sm:min-h-[580px] flex items-end bg-[#0B1E30] overflow-hidden">
        <img
          src="/images/gao-hero.jpg"
          alt="Jeunes volontaires à Gao mobilisés pour la salubrité et la cohésion sociale"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/25" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#D12800] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5 mb-5">
              {ASSOCIATION.country} • {ASSOCIATION.address}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.08] tracking-tight mb-5">
              Cultiver la paix et bâtir l&apos;avenir de la jeunesse à Gao
            </h1>

            <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-2xl">
              Créée le {ASSOCIATION.createdAt} conformément à la {ASSOCIATION.law},
              l&apos;association <strong>{ASSOCIATION.name} (AJMG)</strong> agit pour
              l&apos;entente intercommunautaire, l&apos;éducation, la salubrité et
              l&apos;autonomisation des jeunes et des femmes.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <a
                href="#actions"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#0468B1] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#004E8A] transition-colors w-full sm:w-auto"
              >
                <span>Découvrir nos actions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#textes"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-white text-[#111111] text-xs font-bold uppercase tracking-wider hover:bg-[#F2F2F2] transition-colors w-full sm:w-auto"
              >
                <span>Textes officiels &amp; Statuts</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau Chiffres Clés style PNUD */}
      <div className="bg-[#F7F7F7] border-b border-[#E2E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DCDFE4]">
            <div className="bg-[#F7F7F7] py-5 px-4 sm:p-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0468B1] mb-1">
                Création officielle
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                27 Fév. 2023
              </div>
              <div className="text-xs text-[#555555] mt-1">
                Assemblée Générale Constitutive à Gao
              </div>
            </div>

            <div className="bg-[#F7F7F7] py-5 px-4 sm:p-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0468B1] mb-1">
                Membres fondateurs
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                22 Signataires
              </div>
              <div className="text-xs text-[#555555] mt-1">
                Dont 17 membres au Bureau &amp; Contrôle
              </div>
            </div>

            <div className="bg-[#F7F7F7] py-5 px-4 sm:p-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0468B1] mb-1">
                Objectifs statutaires
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                7 Axes majeurs
              </div>
              <div className="text-xs text-[#555555] mt-1">
                Paix, éducation, cohésion &amp; développement
              </div>
            </div>

            <div className="bg-[#F7F7F7] py-5 px-4 sm:p-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0468B1] mb-1">
                Cotisation citoyenne
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                500 FCFA
              </div>
              <div className="text-xs text-[#555555] mt-1">
                Par mois (adhésion : 1 000 FCFA)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
