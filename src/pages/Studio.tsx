import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Wrench, Users, CheckCircle2, ExternalLink } from 'lucide-react';
import { SEO } from '../components/SEO';

const practitioners = [
  {
    name: 'Cyril Garnier',
    role: 'Directeur Associé & Fondateur — Alchimiste',
    focus: 'Agents IA, stratégie SEO/GEO, enseignement (HETIC, IÉSEG, Euridis, ISCOM) et pilotage de projets dirigeants.',
    href: '/alchimistes/cyril-garnier/'
  },
  {
    name: 'Léonie Egesipe',
    role: 'Co-Fondatrice & Directrice Artistique IA — Alchimiste',
    focus: 'Direction artistique photo/vidéo IA, identité éditoriale et co-animation du programme New Business MVP.',
    href: '/alchimistes/leonie-egesipe/'
  },
  {
    name: 'Olivier Dion',
    role: 'Expert Data & Espaces de Données — Alchimiste',
    focus: 'Fondateur de Onecub, gouvernance RGPD et architectures Data Spaces souveraines.',
    href: '/alchimistes/olivier-dion/'
  },
  {
    name: 'Kendra Martine',
    role: 'Partenaire Alternance & Formatrice — Alchimiste',
    focus: 'Fondatrice d’Objectif Alternance, coaching emploi et double boucle IA + accompagnement humain.',
    href: '/alchimistes/kendra-martine/'
  },
  {
    name: 'Véronique Landereau',
    role: 'Santé, Prévention & Innovation — Apprentie Alchimiste',
    focus: 'Méthodologies d’accompagnement santé, prévention et structuration d’usages terrain.',
    href: '/alchimistes/veronique-landereau/'
  },
  {
    name: 'Mariana Didier Laurent',
    role: 'Services à la personne & Autonomie — Apprentie Alchimiste',
    focus: 'Déploiement d’outils pratiques pour les métiers de l’accompagnement et des services à la personne.',
    href: '/alchimistes/mariana-didier-laurent/'
  }
];

const builtTools = [
  {
    title: 'Analyseur de photo IA',
    desc: 'Diagnostic instantané de composition, cadrage, lumière et attributs alt éditoriaux, construit avec Gemini via Google AI Studio.',
    href: '/ressources/analyseurs/analyseur-de-photo/',
    cta: 'Ouvrir l’Analyseur de photo'
  },
  {
    title: 'Analyseur de CV IA',
    desc: 'Lecture croisée CV et offre d’emploi cible pour préparer les entretiens sans stocker les profils, relié à Objectif Alternance.',
    href: '/ressources/analyseurs/analyseur-de-cv/',
    cta: 'Ouvrir l’Analyseur de CV'
  },
  {
    title: 'Analyseur de mémoire IA',
    desc: 'Relecteur méthodologique pour étudiants et formateurs : question de recherche, cohérence du plan et limites scientifiques.',
    href: '/ressources/analyseurs/analyseur-de-memoire/',
    cta: 'Ouvrir l’Analyseur de mémoire'
  },
  {
    title: 'Alkymya Scan (Analyseur de site web)',
    desc: 'Audit 360° UX, SEO/GEO, signaux E-E-A-T, sécurité HTTP et conformité RGPD accessible gratuitement en ligne.',
    href: '/ressources/analyseurs/analyseur-de-site-web/',
    cta: 'Ouvrir Alkymya Scan'
  }
];

const stackTools = [
  {
    name: 'Google AI Studio & Gemini',
    role: 'Moteur de prototypage rapide (Chat, Create, Build) et socle de nos 4 analyseurs gratuits en production.',
    href: '/google-ai-studio/',
    cta: 'Lire le guide Google AI Studio en français'
  },
  {
    name: 'Genspark AI (Super Agent)',
    role: 'Orchestration de recherche profonde et production de livrables multi-sources (utilisé pour l’agent SODA à l’IÉSEG).',
    href: '/formation-genspark/',
    cta: 'Découvrir l’atelier Genspark AI'
  },
  {
    name: 'AWACLOUD & Onecub',
    role: 'Briques souveraines recommandées pour le RAG documentaire local hors ligne (< 1 s) et les Data Spaces conformes RGPD.',
    href: '/partenaires/outils/',
    cta: 'Explorer nos partenaires technologiques souverains'
  },
  {
    name: 'Claude & Perplexity',
    role: 'Compléments quotidiens pour la rédaction structurée, le code de harnais d’agents et la veille sourcée.',
    href: '/faq/',
    cta: 'Consulter la liste complète dans la FAQ'
  }
];

export default function Studio() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: "Studio d'expertise et de création IA — Alkymya",
    url: 'https://alkymya.co/studio/',
    inLanguage: 'fr-FR',
    description:
      "Le studio Alkymya : 4 Alchimistes et 2 Apprenties Alchimistes, 4 analyseurs construits avec Google AI Studio et Gemini, médias éditoriaux et ancrage Seine-et-Marne / Paris.",
    mainEntity: {
      '@id': 'https://alkymya.co/#organization'
    }
  };

  return (
    <div className="bg-[#f4f6f9] text-[#1F4F6E] min-h-screen font-['Roboto',sans-serif] selection:bg-[#C06721] selection:text-white">
      <SEO
        title="Studio d'expertise et de création IA — Alkymya"
        description="Le studio Alkymya : six praticiens (4 alchimistes, 2 apprenties), quatre analyseurs en production avec Google AI Studio et Gemini, entre Seine-et-Marne (77) et Paris."
        keywords="studio alkymya, studio expertise ia, studio création ia france, cyril garnier, léonie egesipe, google ai studio, seine-et-marne"
        canonicalPath="/studio/"
        ogImage="https://alkymya.co/og-image.jpg"
        type="AboutPage"
        structuredData={structuredData}
      />

      {/* HERO */}
      <header className="bg-[#1F4F6E] text-white py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[0.8rem] tracking-[0.16em] uppercase text-[#02ADAB] mb-4 font-medium">
            Identité &amp; Atelier de Production · Ozoir-la-Ferrière (77) &amp; Paris
          </p>
          <h1 className="font-light text-[2.1rem] sm:text-[2.85rem] leading-[1.15] mb-6 text-white max-w-[920px] [text-wrap:balance]">
            Le studio Alkymya :{' '}
            <strong className="font-medium text-white">six praticiens, quatre outils, un territoire</strong>
          </h1>
          <p className="text-[1.05rem] sm:text-[1.12rem] text-white/85 max-w-[760px] leading-[1.7] font-light mb-8">
            Alkymya est un studio d’expertise et de création en intelligence artificielle fondé par Cyril Garnier avec Léonie Egesipe. Nous ne vendons pas des discours théoriques sur l’IA : nous construisons des analyseurs gratuits, des médias éditoriaux mesurés dans Google et des agents métiers que nous utilisons ensuite en atelier avec vos équipes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/google-ai-studio/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold tracking-wide transition-colors"
            >
              <span>Lire notre guide Google AI Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/ateliers/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
            >
              <span>Voir nos ateliers pratiques en entreprise</span>
            </Link>
          </div>
        </div>
      </header>

      {/* SECTION 1 : CE QUE LE STUDIO CONSTRUIT */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            Preuves vivantes en production
          </p>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Ce que le studio construit : <strong className="font-medium">quatre analyseurs, trois médias, des agents</strong>
          </h2>
          <p className="text-[#4a6a80] mt-3 max-w-[720px] leading-relaxed">
            Chaque outil présenté en formation repose sur des réalisations publiques vérifiables. Nos quatre analyseurs gratuits tournent sans inscription pour prouver ce qu’un prototype construit avec Gemini et Google AI Studio sait exécuter proprement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {builtTools.map((tool) => (
            <div
              key={tool.title}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/10 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="text-xl font-medium text-[#1F4F6E] mb-2">{tool.title}</h3>
                <p className="text-sm text-[#4a6a80] leading-relaxed">{tool.desc}</p>
              </div>
              <Link
                to={tool.href}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#037971] hover:text-[#C06721] transition-colors"
              >
                <span>{tool.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#1F4F6E]/10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">Trois médias éditoriaux SEO &amp; GEO</h3>
            <p className="text-sm text-[#4a6a80] leading-relaxed mb-3">
              De la création éditoriale à l’indexation Google AI Overviews, mesurée en production sur{' '}
              <Link to="/oeuvres/" className="text-[#037971] underline hover:text-[#C06721]">
                thelittle77 (346 URL, 12 063 impressions), thelittle75 et thelittle83
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">Générateur d’Idées &amp; Business Game</h3>
            <p className="text-sm text-[#4a6a80] leading-relaxed mb-3">
              Quatre démonstrateurs sur{' '}
              <Link to="/ia/" className="text-[#037971] underline hover:text-[#C06721]">
                le Générateur d’Idées IA
              </Link>{' '}
              et la simulation{' '}
              <Link to="/ressources/business-game/" className="text-[#037971] underline hover:text-[#C06721]">
                Business Game NoNo BanaBa
              </Link>{' '}
              jouée en grandes écoles.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">Étude Génération IA (1 082 étudiants)</h3>
            <p className="text-sm text-[#4a6a80] leading-relaxed mb-3">
              Trois vagues d’enquête empirique de 2024 à 2026 documentant usages réels et fatigue attentionnelle dans{' '}
              <Link to="/ressources/etudes/generation-ia-2026/" className="text-[#037971] underline hover:text-[#C06721]">
                Génération IA 2024 → 2026
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 : LES OUTILS DU STUDIO */}
      <section className="bg-white border-y border-[#1F4F6E]/10 py-16 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C06721] font-medium mb-2">
            <Wrench className="w-4 h-4" />
            <span>Environnement technique</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E] mb-8">
            Avec quels outils travaille le studio <strong className="font-medium">chaque semaine</strong>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stackTools.map((tool) => (
              <div
                key={tool.name}
                className="p-6 rounded-2xl bg-[#f4f6f9] border border-[#1F4F6E]/10 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">{tool.name}</h3>
                  <p className="text-sm text-[#4a6a80] leading-relaxed">{tool.role}</p>
                </div>
                <Link
                  to={tool.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1F4F6E] hover:text-[#C06721] transition-colors"
                >
                  <span>{tool.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 : LES SIX PRATICIENS */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
              <Users className="w-4 h-4" />
              <span>Collectif terrain</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
              Six praticiens : <strong className="font-medium">quatre Alchimistes et deux Apprenties</strong>
            </h2>
          </div>
          <Link
            to="/alchimistes/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#037971] hover:text-[#C06721] transition-colors"
          >
            <span>Voir les fiches complètes des Alchimistes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practitioners.map((p) => (
            <Link
              key={p.name}
              to={p.href}
              className="group bg-white rounded-2xl p-6 border border-[#1F4F6E]/10 shadow-sm hover:border-[#02ADAB]/50 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="text-lg font-medium text-[#1F4F6E] group-hover:text-[#C06721] transition-colors">
                  {p.name}
                </h3>
                <p className="text-xs text-[#037971] font-medium mt-1 mb-3">{p.role}</p>
                <p className="text-sm text-[#4a6a80] leading-relaxed">{p.focus}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F4F6E] group-hover:text-[#C06721]">
                <span>Consulter le parcours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4 : TERRITOIRE & INTERVENTIONS */}
      <section className="max-w-[1100px] mx-auto pb-20 px-6">
        <div className="bg-[#1F4F6E] text-white rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#02ADAB] font-medium">
              <MapPin className="w-4 h-4" />
              <span>Ancrage territorial</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              De la Seine-et-Marne (77) à Paris : <strong className="font-medium">un studio ancré sur le terrain</strong>
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Basé au 2 rue Sacha Guitry à Ozoir-la-Ferrière (77330), Alkymya intervient dans tout le département de Seine-et-Marne (CPME 77, CMI Systèmes, Torcy / Marne-la-Vallée), dans six lieux partenaires en Île-de-France dont Morning Paris 17e et Paris 8e, et au sein de sept grandes écoles (HETIC, IÉSEG, Euridis, ISCOM, PEM, Ynov, CFA Itis).
            </p>
            <ul className="space-y-2 text-sm text-white/85 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#02ADAB] shrink-0 mt-0.5" />
                <span>Note moyenne vérifiée de 5,0 / 5 sur 11 avis clients Google</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#02ADAB] shrink-0 mt-0.5" />
                <span>Portage Qualiopi via nos partenaires (INATEC, NDA 11771056077) pour vos dossiers OPCO</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <Link
              to="/formation-gemini/"
              className="w-full py-3.5 px-6 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold text-center transition-colors"
            >
              Découvrir la Formation Gemini (2 h 30)
            </Link>
            <Link
              to="/partenaires/lieux/"
              className="w-full py-3.5 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium text-center transition-colors"
            >
              Voir nos six lieux d’ateliers en Île-de-France
            </Link>
            <Link
              to="/contact/"
              className="w-full py-3.5 px-6 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium text-center transition-colors"
            >
              Contacter Cyril Garnier &amp; le studio
            </Link>
            <a
              href="https://www.google.com/maps?cid=10471291206194913670"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs text-white/75 hover:text-[#02ADAB] pt-1 transition-colors"
            >
              <span>Voir la fiche Google Maps Alkymya (Ozoir-la-Ferrière)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
