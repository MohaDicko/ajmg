import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GOVERNANCE_ORGANS, MEMBERS } from "../data/ajmgData";

const GROUP_FILTERS = [
  { id: "all", label: "Tous les membres (22)" },
  { id: "bureau", label: "Bureau & Contrôle (17)" },
  { id: "fondateur", label: "Membres fondateurs (5)" },
];

export default function GovernanceSection() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEMBERS.filter((m) => {
      const matchGroup =
        filter === "all" ||
        (filter === "bureau" && m.isBureau) ||
        (filter === "fondateur" && !m.isBureau);
      const matchQuery =
        !q || m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [filter, query]);

  return (
    <section id="gouvernance" className="py-16 sm:py-20 bg-white border-b border-[#E2E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
            Chapitre III des Statuts — Gouvernance
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-3">
            Organes dirigeants &amp; Registre officiel
          </h2>
          <p className="text-[#4A4A4A]">
            L&apos;AJMG repose sur une gouvernance transparente élue en Assemblée Générale
            Constitutive le 27 février 2023 à Gao.
          </p>
        </div>

        {/* 3 Organes avec barre supérieure bleue PNUD */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {GOVERNANCE_ORGANS.map((organ) => (
            <div
              key={organ.title}
              className="bg-[#F7F7F7] border-t-4 border-[#0468B1] p-6"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0468B1] mb-2">
                {organ.frequency}
              </div>
              <h3 className="text-lg font-bold text-[#111111] mb-2">{organ.title}</h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">{organ.summary}</p>
            </div>
          ))}
        </div>

        {/* Barre de filtres */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap gap-2">
            {GROUP_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#0468B1] text-white border-[#0468B1]"
                    : "bg-white text-[#1D1D1D] border-[#D4D7DC] hover:bg-[#F7F7F7]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#666666] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un nom ou un poste..."
              className="w-full pl-9 pr-3 py-2 border border-[#D4D7DC] bg-[#F7F7F7] text-sm focus:outline-none focus:border-[#0468B1]"
            />
          </div>
        </div>

        {/* Registre officiel */}
        <div className="border border-[#E2E4E7] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#003B6F] text-white text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold w-16">N°</th>
                <th className="py-3.5 px-4 font-bold">Prénom &amp; Nom</th>
                <th className="py-3.5 px-4 font-bold">Fonction / Poste</th>
                <th className="py-3.5 px-4 font-bold hidden sm:table-cell">Organe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E4E7]">
              {filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 px-4 text-center text-[#555555]">
                    Aucun membre trouvé pour « {query} ».
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-[#F4F8FC] transition-colors">
                    <td className="py-3 px-4 font-mono text-xs text-[#666666]">
                      {String(member.id).padStart(2, "0")}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#111111]">{member.name}</td>
                    <td className="py-3 px-4 text-[#333333]">{member.role}</td>
                    <td className="py-3 px-4 hidden sm:table-cell">
                      <span
                        className={`text-xs font-semibold ${
                          member.isBureau ? "text-[#0468B1]" : "text-[#666666]"
                        }`}
                      >
                        {member.isBureau ? "Bureau Exécutif / Contrôle" : "Membre fondateur"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
