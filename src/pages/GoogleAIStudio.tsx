import { Link } from 'react-router-dom';
import { ArrowRight, KeyRound, Layers, ShieldAlert, CheckCircle2, BookOpen } from 'lucide-react';
import { SEO } from '../components/SEO';
import { geminiMetiersList } from '../data/geminiMetiers';

const modes = [
  {
    name: 'Mode Chat',
    subtitle: 'Prototyper un raisonnement métier et des instructions système',
    desc: 'Permet de tester un prompt système, charger de longs documents (PDF, audio, vidéo, code), ajuster la température ou les outils de recherche avant de figer votre processus.',
    usage: 'Idéal pour valider l’analyse d’un contrat, d’un CV ou d’une transcription d’entretien.'
  },
  {
    name: 'Mode Create',
    subtitle: 'Produire et itérer des contenus multimodaux',
    desc: 'Conçu pour générer et affiner rapidement des visuels, voix de synthèse ou séquences structurées directement dans l’interface sans outil tiers dispersé.',
    usage: 'Utile pour des tests créatifs rapides avant reprise en direction artistique.'
  },
  {
    name: 'Mode Build',
    subtitle: 'Générer une interface web ou un mini-outil fonctionnel',
    desc: 'Transforme une consigne métier en application web interactive testable immédiatement dans le navigateur et exportable vers un dépôt de code.',
    usage: 'C’est ainsi que nous avons prototypé les premières versions de nos démonstrateurs.'
  }
];

const proofs = [
  {
    name: 'Analyseur de photo IA',
    href: '/ressources/analyseurs/analyseur-de-photo/',
    desc: 'Preuve vivante de l’analyse multimodale sur vos visuels éditoriaux.'
  },
  {
    name: 'Analyseur de CV IA',
    href: '/ressources/analyseurs/analyseur-de-cv/',
    desc: 'Comparaison structurée entre un CV et une offre cible sans conservation des profils.'
  },
  {
    name: 'Analyseur de mémoire IA',
    href: '/ressources/analyseurs/analyseur-de-memoire/',
    desc: 'Relecture critique méthodologique pour étudiants de Master et formateurs.'
  },
  {
    name: 'Alkymya Scan',
    href: '/ressources/analyseurs/analyseur-de-site-web/',
    desc: 'Audit 360° UX, SEO/GEO, E-E-A-T, sécurité et RGPD de tout site public.'
  },
  {
    name: 'Business Game NoNo BanaBa',
    href: '/ressources/business-game/',
    desc: 'Simulation web-marketing, data et arbitrages IA jouée en grandes écoles.'
  }
];

const enterpriseCases = [
  {
    title: '1. Audit documentaire et conformité interne',
    desc: 'Chargement de plusieurs dizaines de pages de procédures ou cahiers des charges en une seule fenêtre contextuelle pour repérer les contradictions et préparer une synthèse actionnable.'
  },
  {
    title: '2. Outil interne métier sans développement lourd',
    desc: 'Passage rapide du prompt validé en mode Chat à une mini-interface sécurisée côté serveur, à l’image de nos quatre analyseurs gratuits en production.'
  },
  {
    title: '3. Préparation de corpus éditoriaux et SEO/GEO',
    desc: 'Structuration de fiches locales et de réponses sourcées avant validation humaine, déployée sur nos médias thelittle77, thelittle75 et thelittle83.'
  }
];

export default function GoogleAIStudio() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: "Google AI Studio en français : modes, limites et cas d'usage",
    name: 'Google AI Studio en français : le guide complet — Alkymya',
    description:
      "Comment utiliser Google AI Studio en français en entreprise : modes Chat, Create et Build, tier gratuit vs clé API, limites et preuves en production chez Alkymya.",
    url: 'https://alkymya.co/google-ai-studio/',
    inLanguage: 'fr-FR',
    author: {
      '@id': 'https://alkymya.co/#cyril-garnier'
    },
    publisher: {
      '@id': 'https://alkymya.co/#organization'
    }
  };

  return (
    <div className="bg-[#f4f6f9] text-[#1F4F6E] min-h-screen font-['Roboto',sans-serif] selection:bg-[#C06721] selection:text-white">
      <SEO
        title="Google AI Studio en français : le guide complet — Alkymya"
        description="Comment utiliser Google AI Studio en français : modes Chat, Create et Build, ce qui est gratuit, création de clé API et trois cas d'usage PME testés par Alkymya."
        keywords="comment utiliser google ai studio en français, google ai studio guide français, modes chat create build, clé api gemini, formation google ai studio"
        canonicalPath="/google-ai-studio/"
        ogImage="https://alkymya.co/og-image.jpg"
        type="Article"
        structuredData={structuredData}
      />

      {/* HERO */}
      <header className="bg-[#1F4F6E] text-white py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[0.8rem] tracking-[0.16em] uppercase text-[#02ADAB] mb-4 font-medium">
            Guide Pilier Pratique · Écosystème Gemini
          </p>
          <h1 className="font-light text-[2.1rem] sm:text-[2.85rem] leading-[1.15] mb-6 text-white max-w-[920px] [text-wrap:balance]">
            Google AI Studio en français :{' '}
            <strong className="font-medium text-white">modes, limites et cas d’usage</strong>
          </h1>
          <p className="text-[1.05rem] sm:text-[1.12rem] text-white/85 max-w-[760px] leading-[1.7] font-light mb-8">
            Google AI Studio est l’atelier technique qui permet de piloter les modèles Gemini avec précision, loin des interfaces grand public figées. Ce guide rassemble exactement ce que nous enseignons en entreprise et en grandes écoles : les trois modes (Chat, Create, Build), ce qui reste gratuit, la gestion de la clé API et nos outils réels construits dessus.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/formation-gemini/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold tracking-wide transition-colors"
            >
              <span>Former vos équipes en 2 h 30 (Formation Gemini)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ressources/etudes/interview-gemini-4/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
            >
              <span>Retour terrain Gemini 4 et benchmarks Google AI Studio (V9)</span>
            </Link>
          </div>
        </div>
      </header>

      {/* SECTION 1 : LES 3 MODES */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            Comprendre l’interface
          </p>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Les trois modes de Google AI Studio : <strong className="font-medium">Chat, Create, Build</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modes.map((mode) => (
            <div
              key={mode.name}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/10 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C06721] font-medium mb-2">
                  <Layers className="w-4 h-4" />
                  <span>{mode.name}</span>
                </div>
                <h3 className="text-lg font-medium text-[#1F4F6E] mb-3">{mode.subtitle}</h3>
                <p className="text-sm text-[#4a6a80] leading-relaxed mb-3">{mode.desc}</p>
              </div>
              <p className="text-xs text-[#037971] font-medium pt-3 border-t border-[#1F4F6E]/10">
                {mode.usage}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2 : GRATUIT VS PAYANT & CLÉ API */}
      <section className="bg-white border-y border-[#1F4F6E]/10 py-16 px-6">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-7 rounded-2xl bg-[#f4f6f9] border border-[#1F4F6E]/10 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#037971] font-medium">
              <ShieldAlert className="w-4 h-4" />
              <span>Quotas &amp; confidentialité</span>
            </div>
            <h2 className="text-2xl font-light text-[#1F4F6E]">
              Ce qui est gratuit, et <strong className="font-medium">où s’arrêtent les limites</strong>
            </h2>
            <p className="text-sm text-[#4a6a80] leading-relaxed">
              Google AI Studio offre un accès gratuit généreux pour expérimenter les modèles Gemini (notamment les variantes Flash et Pro sous plafonds de requêtes par minute et par jour). Ce palier suffit largement pour former une équipe et valider un prototype.
            </p>
            <ul className="space-y-2.5 text-sm text-[#1F4F6E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
                <span>
                  <strong>Tier gratuit (expérimentation)</strong> : adapté aux tests non confidentiels ; les échanges peuvent être examinés selon les conditions standards du tier gratuit.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
                <span>
                  <strong>Tier facturé Cloud (production entreprise)</strong> : indispensable dès qu’il s’agit de données clients ou métiers réelles (pas de réutilisation pour entraîner les modèles).
                </span>
              </li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-[#f4f6f9] border border-[#1F4F6E]/10 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#C06721] font-medium">
              <KeyRound className="w-4 h-4" />
              <span>Architecture sécurisée</span>
            </div>
            <h2 className="text-2xl font-light text-[#1F4F6E]">
              La clé API Gemini : <strong className="font-medium">quatre règles non négociables</strong>
            </h2>
            <p className="text-sm text-[#4a6a80] leading-relaxed">
              En un clic depuis Google AI Studio, le studio génère une clé API rattachée à votre projet Google Cloud. Mais une clé mal placée devient vite une faille budgétaire et de sécurité :
            </p>
            <ul className="space-y-2.5 text-sm text-[#1F4F6E]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C06721] shrink-0 mt-0.5" />
                <span>Ne jamais exposer la clé dans le code navigateur : passer par une route serveur dédiée.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C06721] shrink-0 mt-0.5" />
                <span>Restreindre la clé par domaine ou serveur et plafonner les dépenses mensuelles dans Cloud Billing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#C06721] shrink-0 mt-0.5" />
                <span>Coupler au besoin avec du RAG local souverain (<Link to="/partenaires/outils/awa-cloud/" className="text-[#037971] underline">AWACLOUD</Link>) pour vos documents sensibles.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3 : TROIS CAS D'ENTREPRISE & PREUVES VIVANTES */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            De la théorie à la mise en production
          </p>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Trois cas d’entreprise — et <strong className="font-medium">nos preuves construites avec Google AI Studio</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {enterpriseCases.map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-6 border border-[#1F4F6E]/10 shadow-sm">
              <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4a6a80] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-7 border border-[#1F4F6E]/10 shadow-sm">
          <h3 className="text-lg font-medium text-[#1F4F6E] mb-4">
            Outils construits avec Gemini via Google AI Studio par Alkymya :
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {proofs.map((proof) => (
              <Link
                key={proof.name}
                to={proof.href}
                className="group p-4 rounded-xl bg-[#f4f6f9] hover:bg-[#1F4F6E] transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-medium text-[#1F4F6E] group-hover:text-white transition-colors">
                    {proof.name}
                  </div>
                  <p className="text-xs text-[#4a6a80] group-hover:text-white/80 mt-1 leading-relaxed transition-colors">
                    {proof.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#037971] group-hover:text-[#02ADAB]">
                  <span>Tester l’outil</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 : SATELLITES MÉTIER */}
      <section className="max-w-[1100px] mx-auto pb-16 px-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C06721] font-medium mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Guides par fonction</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Utiliser Gemini selon <strong className="font-medium">votre métier</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {geminiMetiersList.map((m) => (
            <Link
              key={m.slug}
              to={m.path}
              className="group bg-white rounded-2xl p-6 border border-[#1F4F6E]/10 shadow-sm hover:border-[#02ADAB]/50 transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-[#037971] font-medium mb-1">
                  {m.metierLabel}
                </p>
                <h3 className="text-lg font-medium text-[#1F4F6E] group-hover:text-[#C06721] transition-colors mb-2">
                  {m.h1}
                </h3>
                <p className="text-sm text-[#4a6a80] leading-relaxed">{m.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F4F6E] group-hover:text-[#C06721]">
                <span>Lire le guide métier et voir la preuve associée</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-[1100px] mx-auto pb-20 px-6">
        <div className="bg-[#1F4F6E] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[650px] space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Passez du guide à <strong className="font-medium">un atelier pratique avec vos équipes</strong>
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              En 2 h 30 en présentiel (Île-de-France) ou en distanciel, repartez avec des prompts métier éprouvés, une règle de gouvernance claire et votre premier prototype ou agent documenté.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/formation-gemini/"
              className="px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold text-center transition-colors"
            >
              Voir la Formation Gemini (2 h 30)
            </Link>
            <Link
              to="/studio/"
              className="px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium text-center transition-colors"
            >
              Découvrir le studio Alkymya
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
