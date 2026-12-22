import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ASSOCIATION } from "../data/ajmgData";

export default function AdhesionSection() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    type: "Adhésion (Personne physique)",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`[AJMG] ${form.type} — ${form.fullName}`);
    const body = encodeURIComponent(
      `Bonjour le Bureau Exécutif de l'AJMG,\n\nNom complet : ${form.fullName}\nTéléphone : ${form.phone}\nObjet : ${form.type}\n\nMessage :\n${
        form.message || "(Aucun message complémentaire)"
      }\n`
    );
    window.location.href = `mailto:${ASSOCIATION.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="adhesion" className="py-16 sm:py-20 bg-white border-b border-[#E2E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0468B1] mb-2">
            Adhésion &amp; Partenariats
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight mb-4">
            Rejoindre ou appuyer l&apos;AJMG
          </h2>
          <p className="text-[#4A4A4A] mb-8 leading-relaxed">
            Conformément à l&apos;Article 5 des statuts, l&apos;association est ouverte aux personnes
            physiques et morales. Les ressources proviennent des cotisations des membres, des
            contributions des partenaires, ainsi que des dons et legs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#DCDFE4] bg-[#F7F7F7] divide-y sm:divide-y-0 sm:divide-x divide-[#DCDFE4] mb-8">
            <div className="p-5 sm:p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#555555] block">
                Frais d&apos;adhésion
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0468B1] mt-1 block">
                {ASSOCIATION.fees.adhesion}
              </span>
              <span className="text-xs text-[#555555]">Versement unique à l&apos;entrée</span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#555555] block">
                Cotisation mensuelle
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0468B1] mt-1 block">
                {ASSOCIATION.fees.monthly}
              </span>
              <span className="text-xs text-[#555555]">Par membre et par mois</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 border-t border-[#E2E4E7] pt-6">
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider text-[#111111] mb-3">
                Droits des membres
              </h3>
              <ul className="space-y-2 text-sm text-[#4A4A4A] list-disc pl-4">
                <li>Recevoir les services offerts par l&apos;association</li>
                <li>Accéder aux informations relatives à la vie de l&apos;AJMG</li>
                <li>Participer aux Assemblées Générales mensuelles</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider text-[#111111] mb-3">
                Obligations
              </h3>
              <ul className="space-y-2 text-sm text-[#4A4A4A] list-disc pl-4">
                <li>Participer aux activités de terrain</li>
                <li>S&apos;acquitter régulièrement des cotisations</li>
                <li>Respecter les statuts et le règlement intérieur</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="lg:col-span-6 bg-[#F7F7F7] p-6 sm:p-8 border-t-4 border-[#0468B1] no-print">
          <h3 className="text-xl font-extrabold text-[#111111] mb-1">
            Demande d&apos;adhésion ou de partenariat
          </h3>
          <p className="text-xs sm:text-sm text-[#555555] mb-6">
            Message adressé au bureau exécutif ({ASSOCIATION.email}).
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5">
                Nom complet *
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Ex : Ibrahim Maïga"
                className="w-full px-3.5 py-2.5 border border-[#D4D7DC] bg-white text-sm focus:outline-none focus:border-[#0468B1]"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5">
                Téléphone *
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Ex : 76 00 00 00"
                className="w-full px-3.5 py-2.5 border border-[#D4D7DC] bg-white text-sm focus:outline-none focus:border-[#0468B1]"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5">
                Objet de la démarche
              </label>
              <select
                id="type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-[#D4D7DC] bg-white text-sm focus:outline-none focus:border-[#0468B1]"
              >
                <option>Adhésion (Personne physique)</option>
                <option>Adhésion (Personne morale / Organisation)</option>
                <option>Partenariat institutionnel / Don ou legs</option>
                <option>Participation à une action de terrain</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Précisez votre demande ou proposition..."
                className="w-full px-3.5 py-2.5 border border-[#D4D7DC] bg-white text-sm focus:outline-none focus:border-[#0468B1]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#0468B1] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#004E8A] transition-colors cursor-pointer"
              >
                <span>Envoyer par courriel</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`https://wa.me/22376600578?text=${encodeURIComponent(
                  `Bonjour l'AJMG, je souhaite déposer une demande (${form.type}). Nom : ${form.fullName || "..."} | Tél : ${form.phone || "..."}. ${form.message || ""}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#128C7E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0E7367] transition-colors"
              >
                <span>WhatsApp</span>
              </a>
            </div>

            {sent && (
              <p className="text-xs font-semibold text-[#0468B1] bg-white p-3 border border-[#0468B1]/30">
                Votre client de messagerie va s&apos;ouvrir pour transmettre votre message à{" "}
                <strong>{ASSOCIATION.email}</strong>.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
