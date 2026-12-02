import { Link } from 'react-router-dom';
import { ArrowRight, Clock, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { SEO } from '../components/SEO';
import { GoogleReviewsShowcase } from '../components/GoogleReviewsShowcase';
import { geminiMetiersList } from '../data/geminiMetiers';

const sessionAgenda = [
  {
    step: '01 · 30 min',
    title: 'Cadrage & hygiène de confidentialité',
    desc: 'Ce qu’on délègue à Gemini, ce qu’on ne colle jamais dans un outil grand public, et la différence entre compte grand public, Google Workspace et Google AI Studio.'
  },
  {
    step: '02 · 60 min',
    title: 'Ateliers sur vos propres cas métier',
    desc: 'Vos collaborateurs amènent leurs documents réels (appels d’offres, comptes-rendus, fiches produits, tableaux) et construisent leurs instructions système structurées.'
  },
  {
    step: '03 · 45 min',
    title: 'De la requête au livrable vérifié',
    desc: 'Création d’un Gem ou d’un prototype Google AI Studio réutilisable, avec grille de contrôle qualité humaine avant tout envoi client.'
  },
  {
    step: '04 · 15 min',
    title: 'Feuille de route équipe à 30 jours',
    desc: 'Définition des trois gains de temps prioritaires par service et remise de la trame d’usage interne.'
  }
];

export default function FormationGemini() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Formation Gemini : de la demande au livrable, en une session',
    description:
      "Session intensive de 2 h 30 pour former vos équipes à Gemini et Google AI Studio : de la demande métier au livrable vérifié. Animée par Cyril Garnier et le studio Alkymya.",
    url: 'https://alkymya.co/formation-gemini/',
    inLanguage: 'fr-FR',
    provider: {
      '@id': 'https://alkymya.co/#organization'
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['onsite', 'online'],
      duration: 'PT2H30M',
      instructor: {
        '@id': 'https://alkymya.co/#cyril-garnier'
      }
    },
    offers: {
      '@type': 'Offer',
      price: '1500',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url: 'https://alkymya.co/contact/',
      description: 'Session intra-entreprise de 2 h 30 (présentiel Île-de-France ou distanciel France) — finançable OPCO sur formats 14 h via INATEC (Qualiopi).'
    }
  };

  return (
    <div className="bg-[#f4f6f9] text-[#1F4F6E] min-h-screen font-['Roboto',sans-serif] selection:bg-[#C06721] selection:text-white">
      <SEO
        title="Formation Gemini : 2 h 30 pour vos équipes — Alkymya"
        description="Formation Gemini en entreprise (2 h 30) : passez de la demande au livrable vérifié avec Google AI Studio. 1 082 apprenants observés, note Google 5,0/5 (11 avis)."
        keywords="formation gemini entreprise, formation google ai studio, atelier gemini 2h30, formation ia seine-et-marne paris, alkymya"
        canonicalPath="/formation-gemini/"
        ogImage="https://alkymya.co/og-ateliers.jpg"
        type="Course"
        structuredData={structuredData}
      />

      {/* HERO */}
      <header className="bg-[#1F4F6E] text-white py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[0.8rem] tracking-[0.16em] uppercase text-[#02ADAB] mb-4 font-medium">
            Atelier Intra-Entreprise · 2 h 30 · Présentiel IDF ou Distanciel
          </p>
          <h1 className="font-light text-[2.1rem] sm:text-[2.85rem] leading-[1.15] mb-6 text-white max-w-[920px] [text-wrap:balance]">
            Formation Gemini :{' '}
            <strong className="font-medium text-white">de la demande au livrable, en une session</strong>
          </h1>
          <p className="text-[1.05rem] sm:text-[1.12rem] text-white/85 max-w-[760px] leading-[1.7] font-light mb-8">
            En 2 h 30, vos équipes apprennent à piloter Gemini et Google AI Studio sur leurs propres dossiers métier — et repartent avec des livrables vérifiés plutôt qu’avec une liste de prompts abstraits.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="/contact/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold tracking-wide transition-colors"
            >
              <span>Demander un devis pour votre équipe</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/google-ai-studio/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
            >
              <span>Lire le guide Google AI Studio en français</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-light text-white tabular-nums">1 082</div>
              <div className="text-xs text-white/75 uppercase tracking-wider mt-0.5">
                Étudiants &amp; apprenants observés (2024–2026)
              </div>
            </div>
            <div>
              <div className="text-2xl font-light text-[#02ADAB] tabular-nums">5,0 / 5</div>
              <div className="text-xs text-white/75 uppercase tracking-wider mt-0.5">
                Note vérifiée sur 11 avis clients Google
              </div>
            </div>
            <div>
              <div className="text-2xl font-light text-white tabular-nums">2 h 30</div>
              <div className="text-xs text-white/75 uppercase tracking-wider mt-0.5">
                Format opérationnel immédiat (1 500 € HT / groupe)
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PROGRAMME MINUTE */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            <Clock className="w-4 h-4" />
            <span>Déroulé de la session</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Ce que vos équipes maîtrisent en <strong className="font-medium">2 h 30 chronométrées</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sessionAgenda.map((item) => (
            <div key={item.step} className="bg-white rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/10 shadow-sm">
              <p className="text-xs uppercase tracking-wider text-[#C06721] font-medium mb-2">{item.step}</p>
              <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4a6a80] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POUR QUI : SATELLITES MÉTIER */}
      <section className="bg-white border-y border-[#1F4F6E]/10 py-16 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            <Users className="w-4 h-4" />
            <span>Adaptation par pôle</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E] mb-8">
            Cas d’usage dédiés et <strong className="font-medium">outils construits en preuve</strong>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {geminiMetiersList.map((m) => (
              <div
                key={m.slug}
                className="p-6 rounded-2xl bg-[#f4f6f9] border border-[#1F4F6E]/10 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#037971] font-medium mb-1">
                    {m.metierLabel}
                  </p>
                  <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">{m.h1}</h3>
                  <p className="text-sm text-[#4a6a80] leading-relaxed">{m.proofTool.summary}</p>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-medium pt-2">
                  <Link to={m.path} className="text-[#C06721] hover:underline inline-flex items-center gap-1">
                    <span>Guide {m.metierLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to={m.proofTool.href} className="text-[#037971] hover:underline">
                    {m.proofTool.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCEMENT OPCO & GARANTIES */}
      <section className="max-w-[1100px] mx-auto pt-16 px-6">
        <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#1F4F6E]/10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#037971] font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Modalités &amp; financement</span>
            </div>
            <h2 className="text-2xl font-light text-[#1F4F6E]">
              Format court de 2 h 30 ou <strong className="font-medium">parcours OPCO 14 h</strong>
            </h2>
            <p className="text-sm text-[#4a6a80] leading-relaxed">
              La session de 2 h 30 s’organise rapidement en direct dans vos locaux (Seine-et-Marne, Paris, Île-de-France) ou en visioconférence pour 1 à 12 participants. Pour les entreprises souhaitant mobiliser leur budget OPCO, la formation s’intègre dans un parcours de 14 h porté par nos partenaires certifiés Qualiopi.
            </p>
          </div>
          <ul className="space-y-2.5 text-sm text-[#1F4F6E]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Portage administratif Qualiopi assuré par <Link to="/partenaires/formations-certifiees/inatec/" className="text-[#037971] underline">INATEC (NDA 11771056077)</Link>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Complément possible sur les agents autonomes via l’<Link to="/formation-genspark/" className="text-[#037971] underline">atelier Formation Genspark AI</Link>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Voir aussi tous nos formats sur <Link to="/ateliers/" className="text-[#037971] underline">Ateliers IA pratiques &amp; Audit Capital IA</Link>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* AVIS CLIENTS GOOGLE */}
      <GoogleReviewsShowcase />

      {/* CTA FINAL */}
      <section className="max-w-[1100px] mx-auto pb-20 px-6">
        <div className="bg-[#1F4F6E] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[640px] space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Planifier votre session <strong className="font-medium">Formation Gemini</strong>
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Réponse sous 24 heures ouvrées par Cyril Garnier pour caler les cas métier de votre équipe et les modalités logistiques.
            </p>
          </div>
          <Link
            to="/contact/"
            className="px-7 py-4 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold text-center transition-colors shrink-0"
          >
            Réserver un créneau ou demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
}
