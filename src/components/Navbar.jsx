import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { ASSOCIATION } from "../data/ajmgData";

const NAV_LINKS = [
  { href: "#mandat", label: "QUI SOMMES-NOUS" },
  { href: "#actions", label: "NOTRE ACTION" },
  { href: "#objectifs", label: "OBJECTIFS" },
  { href: "#gouvernance", label: "GOUVERNANCE" },
  { href: "#textes", label: "PUBLICATIONS" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 no-print bg-white border-b border-[#E2E4E7] shadow-2xs">
      {/* Barre utilitaire supérieure façon PNUD */}
      <div className="bg-[#003B6F] text-white text-[11px] py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <Globe className="w-3.5 h-3.5 text-[#7CC4F8]" />
            <span>
              {ASSOCIATION.country} • {ASSOCIATION.commune}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${ASSOCIATION.email}`} className="hover:underline">
              {ASSOCIATION.email}
            </a>
            <span className="hidden sm:inline opacity-40">|</span>
            <a href={ASSOCIATION.phones[0].href} className="hidden sm:inline hover:underline">
              Tél : {ASSOCIATION.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      {/* Barre principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">
        <a href="#accueil" className="flex items-center gap-3.5 h-full">
          {/* Bloc emblème vertical bleu signature PNUD */}
          <div className="bg-[#0468B1] text-white h-full px-3.5 flex flex-col justify-center items-center min-w-[68px]">
            <span className="font-extrabold text-lg tracking-wider leading-none">
              {ASSOCIATION.abbr}
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] mt-1 opacity-90">
              GAO
            </span>
          </div>
          <div className="hidden sm:block leading-tight">
            <span className="font-bold text-sm text-[#111111] block max-w-[240px]">
              {ASSOCIATION.name}
            </span>
            <span className="text-[11px] text-[#555555] block mt-0.5">
              Association apolitique • {ASSOCIATION.law}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-[12px] font-bold tracking-wider text-[#1D1D1D]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0468B1] transition-colors py-2 border-b-2 border-transparent hover:border-[#0468B1]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#adhesion"
            className="px-5 py-3 bg-[#0468B1] text-white text-[12px] font-bold tracking-wider hover:bg-[#004E8A] transition-colors"
          >
            NOUS REJOINDRE
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 border border-[#D4D7DC] text-[#111111]"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <div className="lg:hidden border-t border-[#E2E4E7] bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-xs font-bold tracking-wider text-[#1D1D1D] border-b border-[#F2F2F2]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#adhesion"
            onClick={() => setOpen(false)}
            className="block text-center py-3 bg-[#0468B1] text-white text-xs font-bold tracking-wider mt-3"
          >
            NOUS REJOINDRE
          </a>
        </div>
      )}
    </header>
  );
}
