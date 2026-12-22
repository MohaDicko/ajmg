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
      <div className="bg-[#003B6F] text-white text-[10px] sm:text-[11px] py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-2 font-medium tracking-wide min-w-0">
            <Globe className="w-3.5 h-3.5 text-[#7CC4F8] shrink-0" />
            <span className="truncate">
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
        <a href="#accueil" className="flex items-center gap-3 h-full">
          <img
            src="/logo-ajmg.svg"
            alt="Logo AJMG"
            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#003B6F]">
                {ASSOCIATION.abbr}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0468B1] bg-[#F0F7FC] px-2 py-0.5">
                GAO
              </span>
            </div>
            <span className="hidden sm:block font-bold text-xs text-[#111111] max-w-[260px] mt-0.5">
              {ASSOCIATION.name}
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
