import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Wrench, Users, CheckCircle2, ExternalLink, Coffee, Quote } from 'lucide-react';
import { SEO } from '../components/SEO';

const bridgeMethodRules = [
  {
    num: '01',
    nom: 'Un agent par chantier, un chantier par personne.',
    detail: 'On sépare les rôles avant de chercher à se comprendre.'
  },
  {
    num: '02',
    nom: "Un outil d'audit comme boussole.",
    detail: 'On ne devine pas ce qu’il faut améliorer : on le mesure (pour nous, scan.alkymya.co).'
  },
  {
    num: '03',
    nom: 'Le réel comme contrainte, pas comme décor.',
    detail: 'Photos de terrain d’abord, esquisses ensuite, 3D en dernier — jamais l’inverse.'
  },
  {
    num: '04',
    nom: 'Validation croisée systématique.',
    detail: 'Rien n’est « fini » tant que l’autre binôme ne l’a pas relu à froid.'
  }
];

const articleTags = [
  '#SeineEtMarne',
  '#Serris',
  '#ValDEurope',
  '#IntelligenceArtificielle',
  '#Coworking',
  '#Alkymya',
  '#Gemini'
];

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
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://alkymya.co/studio/#webpage',
        name: "Studio d'expertise et de création IA — Alkymya",
        url: 'https://alkymya.co/studio/',
        inLanguage: 'fr-FR',
        description:
          "Le studio Alkymya : 4 Alchimistes et 2 Apprenties Alchimistes, 4 analyseurs construits avec Google AI Studio et Gemini, médias éditoriaux et carnet de méthode terrain à Serris (Seine-et-Marne).",
        mainEntity: {
          '@id': 'https://alkymya.co/#organization'
        }
      },
      {
        '@type': 'Article',
        '@id': 'https://alkymya.co/studio/#carnet-methode-bridge',
        headline: 'Binôme augmenté : notre méthode pour faire travailler deux agents IA sans perdre la main',
        alternativeHeadline: 'Méthode · Séance reconstituée du 2 décembre 2026 au Bridge à Serris',
        description:
          "Trois heures dans un restaurant de Serris, deux ordinateurs face à face, deux agents IA lancés sur deux chantiers distincts — et une règle d'or : rien ne sort sans avoir croisé deux regards humains.",
        articleSection: 'Carnet de méthode — intelligence artificielle appliquée',
        datePublished: '2026-12-04',
        dateModified: '2026-12-04',
        inLanguage: 'fr-FR',
        keywords: articleTags.join(', '),
        author: [
          { '@type': 'Person', name: 'Cyril Garnier', url: 'https://alkymya.co/alchimistes/cyril-garnier/' },
          { '@type': 'Person', name: 'Léonie Egesipe', url: 'https://alkymya.co/alchimistes/leonie-egesipe/' }
        ],
        publisher: {
          '@id': 'https://alkymya.co/#organization'
        },
        contentLocation: {
          '@type': 'Place',
          name: 'Restaurant Le Bridge, Serris (Val d’Europe)',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Serris',
            addressRegion: 'Seine-et-Marne',
            addressCountry: 'FR'
          }
        },
        mainEntityOfPage: {
          '@id': 'https://alkymya.co/studio/#webpage'
        }
      }
    ]
  };

  return (
    <div className="bg-[#f4f6f9] text-[#1F4F6E] min-h-screen font-['Roboto',sans-serif] selection:bg-[#C06721] selection:text-white">
      <SEO
        title="Studio d'expertise et de création IA — Alkymya"
        description="Le studio Alkymya : six praticiens (4 alchimistes, 2 apprenties), quatre analyseurs en production avec Google AI Studio et Gemini, entre Seine-et-Marne (77) et Paris."
        keywords="studio alkymya, studio expertise ia, studio création ia france, cyril garnier, léonie egesipe, google ai studio, seine-et-marne, serris, le bridge coworking"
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

      {/* SECTION 2B : CARNET DE MÉTHODE — SÉANCE AU BRIDGE (SERRIS) */}
      <section
        id="carnet-methode-le-bridge"
        aria-labelledby="titre-carnet-methode"
        className="max-w-[1100px] mx-auto pt-16 px-6"
      >
        <article className="bg-white rounded-3xl border border-[#1F4F6E]/10 shadow-sm overflow-hidden">
          <div className="p-8 sm:p-12 lg:p-14">
            {/* En-tête éditorial */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1F4F6E]/10">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C06721] font-medium">
                  <Coffee className="w-4 h-4" />
                  <span>Carnet de méthode — intelligence artificielle appliquée</span>
                </div>
                <p className="text-sm text-[#4a6a80]">
                  Méthode · Séance reconstituée du 2 décembre 2026
                </p>
              </div>
              <div className="text-sm text-[#4a6a80] sm:text-right">
                <p>
                  Par{' '}
                  <Link to="/alchimistes/cyril-garnier/" className="font-medium text-[#1F4F6E] hover:text-[#C06721] underline decoration-[#1F4F6E]/25">
                    Cyril Garnier
                  </Link>{' '}
                  &amp;{' '}
                  <Link to="/alchimistes/leonie-egesipe/" className="font-medium text-[#1F4F6E] hover:text-[#C06721] underline decoration-[#1F4F6E]/25">
                    Léonie Egesipe
                  </Link>
                </p>
                <time dateTime="2026-12-04" className="text-xs text-[#4a6a80]">
                  Publié le 4 décembre 2026
                </time>
              </div>
            </div>

            <h2
              id="titre-carnet-methode"
              className="text-2xl sm:text-3xl lg:text-[2.1rem] font-light text-[#1F4F6E] leading-[1.2] mb-5 max-w-[860px]"
            >
              <strong className="font-medium">Binôme augmenté :</strong> notre méthode pour faire travailler deux agents IA sans perdre la main
            </h2>

            <p className="text-base sm:text-lg text-[#1F4F6E]/90 leading-[1.7] font-normal bg-[#f4f6f9] border-l-4 border-[#02ADAB] rounded-r-xl p-5 sm:p-6 mb-10">
              Trois heures dans un restaurant de Serris, deux ordinateurs face à face, deux agents IA lancés sur deux chantiers distincts — et une règle d’or : rien ne sort sans avoir croisé deux regards humains. Voici comment nous procédons, et ce que cette après-midi nous a appris.
            </p>

            {/* Corps de l'article */}
            <div className="space-y-9 text-[#385468] text-[0.98rem] sm:text-base leading-[1.75] max-w-[820px]">
              <div className="space-y-3">
                <h3 className="text-xl font-medium text-[#1F4F6E]">
                  1. Le décor : un café de Serris transformé en atelier
                </h3>
                <p>
                  Tout commence par un coup de fil, le matin même. Le restaurant Le Bridge, à deux pas du Val d’Europe, propose un coworking étonnamment simple : la table est offerte tant que l’on consomme. Treize heures, deux ordinateurs ouverts, deux thés posés entre nous — l’addition finale ne dépassera pas six euros, et le wifi tiendra sans broncher jusqu’à seize heures.
                </p>
                <p>
                  Derrière ce cadre bucolique de Seine-et-Marne, l’organisation est strictement militaire : un agent IA par personne, un chantier par agent. Pas de tâtonnement collectif devant le même écran ; chacun creuse son sillon, et l’échange vient après. C’est ce découplage qui fait la vitesse — et c’est le recroisement qui protège la qualité.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-medium text-[#1F4F6E]">
                  2. Chantier numéro un : rendre alkymya.co lisible pour les machines
                </h3>
                <p>
                  Léonie avait confié son poste à un agent d’optimisation, avec un agenda précis : affiner la structure sémantique et la lisibilité du site{' '}
                  <a href="https://alkymya.co" className="text-[#037971] underline hover:text-[#C06721]">
                    alkymya.co
                  </a>{' '}
                  — construit sur une stack Gemini 4 — pour deux publics de machines à la fois : les moteurs de recherche classiques, qui indexent des pages ; et les moteurs de réponse génératifs, qui reformulent des contenus — un public plus exigeant encore, car il ne cite que ce qu’il comprend.
                </p>
                <p>
                  Sa boussole :{' '}
                  <a
                    href="https://scan.alkymya.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#037971] underline hover:text-[#C06721]"
                  >
                    scan.alkymya.co
                  </a>
                  , notre agent d’audit maison, développé sous Gemini Hydrogen. Chaque recommandation du scan devient un ticket, chaque ticket une modification, chaque modification un test. À la fin de la séance, les nouveaux contenus étaient déployés en ligne — et relus par le second binôme, comme on le verra plus bas.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-medium text-[#1F4F6E]">
                  3. Chantier numéro deux : un agent architecte qui doit respecter le réel
                </h3>
                <p>
                  De mon côté, j’ai entrepris d’apprendre un métier à un agent : architecte. La mission qui l’attend est sensible — un projet d’aménagement mené avec une commune de Seine-et-Marne (dont le nom reste confidentiel pour l’instant), avec un objectif clair : un site immersif où habitants et visiteurs peuvent se projeter dans le futur quartier.
                </p>
                <p>
                  Le piège de ce type de projet n’est pas la beauté des images ; les modèles génératifs en produisent des milliers à la seconde. Le piège, c’est la fidélité au terrain. Soumettez la photo d’une rue ou d’un bâtiment ancien à un modèle classique, et il invente volontiers une architecture fantaisiste qui gomme l’identité même du lieu que l’on prétend transformer.
                </p>
                <p>
                  D’où la discipline que j’ai cherché à imposer à l’agent, palier après palier : étape 1, partir uniquement de nos photographies de terrain, prises sur place ; étape 2, obtenir des esquisses cohérentes avec le bâti existant ; étape 3, passer aux plans schématiques ; étape 4, seulement alors, envisager des rendus 3D respectueux de l’existant.
                </p>
                <p>
                  Au bout de trois heures, l’agent tenait ses premières bases visuelles. Le palier 3D, lui, attend son tour.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-medium text-[#1F4F6E]">
                  4. Le moment décisif : quand les deux regards se croisent
                </h3>
                <p>
                  Voici le secret le moins technologique de la méthode. Quand on passe une heure à régler des consignes de cadrage ou de matériaux, l’œil s’habitue : les petits défauts d’une image générée deviennent progressivement invisibles. C’est exactement ce qui s’est produit. Léonie a levé le nez de ses audits SEO, posé un regard neuf sur mes premiers rendus — et immédiatement distingué ce qui « sonnait juste » de ce qui décrochait de la réalité du site. En échange, j’ai relu ses ajustements éditoriaux avant validation.
                </p>
                <blockquote className="my-5 bg-[#1F4F6E] text-white rounded-2xl p-6 sm:p-7 flex items-start gap-4">
                  <Quote className="w-6 h-6 text-[#02ADAB] shrink-0 mt-1" />
                  <p className="text-base sm:text-lg font-light leading-relaxed text-white">
                    Les agents IA accélèrent la production. C’est le croisement de deux regards humains qui décide si le résultat dit vrai.
                  </p>
                </blockquote>
                <p>
                  Autrement dit : l’IA ne remplace pas l’intelligence collective. Elle déplace notre valeur ajoutée vers l’esprit critique, la contextualisation et le jugement esthétique — précisément ce qu’un modèle ne peut pas s’auto-attribuer.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-medium text-[#1F4F6E]">
                  5. Et publier ces coulisses ? Une stratégie, pas une confidence
                </h3>
                <p>
                  Raconter une séance de travail plutôt que discourir sur « l’avenir de l’IA » n’est pas un caprice éditorial. Les moteurs de recherche comme les agents conversationnels privilégient désormais les contenus ancrés dans une expérience vécue, situés géographiquement et porteurs d’une méthode vérifiable. Documenter nos essais réels — entre Serris, Ozoir-la-Ferrière et nos terrains d’intervention — construit une empreinte éditoriale que ni les tribunes théoriques ni les pages commerciales ne peuvent produire. C’est du SEO, c’est du GEO, et c’est surtout de la preuve.
                </p>
              </div>
            </div>

            {/* Encadré méthode */}
            <div className="mt-12 bg-[#f4f6f9] rounded-2xl p-6 sm:p-8 border border-[#1F4F6E]/10">
              <p className="text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
                Synthèse opérationnelle
              </p>
              <h3 className="text-xl sm:text-2xl font-light text-[#1F4F6E] mb-6">
                La méthode Alkymya <strong className="font-medium">en quatre règles</strong>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bridgeMethodRules.map((rule) => (
                  <div
                    key={rule.num}
                    className="bg-white rounded-xl p-5 border border-[#1F4F6E]/10 flex items-start gap-3.5"
                  >
                    <span className="text-xs font-mono font-bold text-[#C06721] bg-[#C06721]/10 px-2 py-1 rounded shrink-0 mt-0.5">
                      {rule.num}
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-[#1F4F6E] mb-1">{rule.nom}</h4>
                      <p className="text-sm text-[#4a6a80] leading-relaxed">{rule.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs sm:text-sm text-[#4a6a80] italic">
                Testée le 2 décembre 2026 au Bridge, Serris (Seine-et-Marne) — 3 h de séance, addition inférieure à 6 €.
              </p>
            </div>

            {/* Conclusion & CTA */}
            <div className="mt-10 pt-8 border-t border-[#1F4F6E]/10 space-y-6">
              <p className="text-base text-[#1F4F6E] leading-relaxed font-normal max-w-[820px]">
                À seize heures, les tasses étaient vides, le site avait gagné en précision, l’agent architecte avait ses bases. La table, elle, attendait les clients du soir.
              </p>

              <div className="bg-[#1F4F6E]/5 rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <p className="text-sm sm:text-base text-[#1F4F6E] leading-relaxed max-w-[650px]">
                  Votre tour ? Découvrez nos accompagnements SEO &amp; GEO sur{' '}
                  <Link to="/ateliers/" className="font-medium text-[#037971] underline hover:text-[#C06721]">
                    alkymya.co
                  </Link>{' '}
                  et testez gratuitement le diagnostic de votre site sur{' '}
                  <a
                    href="https://scan.alkymya.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#037971] underline hover:text-[#C06721]"
                  >
                    scan.alkymya.co
                  </a>
                  . Et dites-nous : dans vos équipes, où passe la frontière entre ce que vous déléguez à vos agents numériques et ce que vous relisez vous-mêmes ?
                </p>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/ressources/analyseurs/analyseur-de-site-web/"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C06721] hover:bg-[#1F4F6E] text-white text-sm font-medium transition-colors"
                  >
                    <span>Lancer un audit Alkymya Scan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact/"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#1F4F6E]/25 hover:border-[#1F4F6E] text-[#1F4F6E] text-sm font-medium transition-colors"
                  >
                    <span>Échanger avec nous</span>
                  </Link>
                </div>
              </div>

              {/* Tags typographiques */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4a6a80] pt-1">
                <span className="uppercase tracking-[0.12em] font-medium text-[#1F4F6E]">Sujets :</span>
                {articleTags.map((tag) => (
                  <span key={tag} className="font-mono text-[#037971]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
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
