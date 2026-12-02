import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { SEO } from '../components/SEO';
import { GoogleReviewsShowcase } from '../components/GoogleReviewsShowcase';

const gensparkModules = [
  {
    title: '01. Passer du prompt unique au Super Agent',
    desc: 'Comprendre quand utiliser un modèle conversationnel classique (Gemini) et quand déléguer une recherche multi-étapes à Genspark AI pour recouper plusieurs sources.'
  },
  {
    title: '02. Produire des livrables structurés',
    desc: 'Transformation directe d’un brief en support de présentation, tableau comparatif sourcé ou note de synthèse vérifiable ligne par ligne.'
  },
  {
    title: '03. Retour d’expérience SODA (IÉSEG)',
    desc: 'Démonstration détaillée de SODA, l’agent de recherche et de veille documentaire conçu par Alkymya avec Genspark et déployé auprès d’étudiants et de chercheurs.'
  },
  {
    title: '04. Contrôle des sources & limites',
    desc: 'Méthode de vérification des citations, gestion des données confidentielles et articulation avec Google AI Studio et vos outils internes.'
  }
];

export default function FormationGenspark() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Formation Genspark AI : de la demande au livrable, en une session',
    description:
      'Atelier pratique Genspark AI et Super Agent pour équipes marketing, conseil et veille : de la recherche multi-sources au livrable prêt à relire.',
    url: 'https://alkymya.co/formation-genspark/',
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
      description: 'Atelier équipe 2 h 30 intra-entreprise (présentiel Île-de-France ou distanciel).'
    }
  };

  return (
    <div className="bg-[#f4f6f9] text-[#1F4F6E] min-h-screen font-['Roboto',sans-serif] selection:bg-[#C06721] selection:text-white">
      <SEO
        title="Formation Genspark AI : super agent et livrables — Alkymya"
        description="Formation Genspark AI en français : maîtriser le Super Agent, structurer des livrables sourcés et déployer un workflow type SODA en une session pratique."
        keywords="formation genspark ai, genspark super agent, formation ia veille livrables, agent soda ieseg, alkymya"
        canonicalPath="/formation-genspark/"
        ogImage="https://alkymya.co/og-ateliers.jpg"
        type="Course"
        structuredData={structuredData}
      />

      {/* HERO */}
      <header className="bg-[#1F4F6E] text-white py-16 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[0.8rem] tracking-[0.16em] uppercase text-[#02ADAB] mb-4 font-medium">
            Atelier Super Agent &amp; Veille Sourcée · 2 h 30
          </p>
          <h1 className="font-light text-[2.1rem] sm:text-[2.85rem] leading-[1.15] mb-6 text-white max-w-[920px] [text-wrap:balance]">
            Formation Genspark AI :{' '}
            <strong className="font-medium text-white">de la demande au livrable, en une session</strong>
          </h1>
          <p className="text-[1.05rem] sm:text-[1.12rem] text-white/85 max-w-[760px] leading-[1.7] font-light mb-8">
            Genspark AI complète Google AI Studio dès qu’il s’agit d’orchestrer une recherche documentaire croisée et de livrer un support structuré (note, présentation, tableau) en un seul flux. Nous vous formons sur la méthode exacte éprouvée avec notre agent de recherche SODA.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold tracking-wide transition-colors"
            >
              <span>Organiser cet atelier pour vos équipes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/formation-gemini/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
            >
              <span>Voir aussi : Formation Gemini (2 h 30)</span>
            </Link>
          </div>
        </div>
      </header>

      {/* MODULES */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Programme opérationnel</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Ce que couvre la <strong className="font-medium">session Genspark AI</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gensparkModules.map((mod) => (
            <div key={mod.title} className="bg-white rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/10 shadow-sm">
              <h3 className="text-lg font-medium text-[#1F4F6E] mb-2">{mod.title}</h3>
              <p className="text-sm text-[#4a6a80] leading-relaxed">{mod.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ARTICULATION AVEC L'ÉCOSYSTÈME ALKYMYA */}
      <section className="bg-white border-y border-[#1F4F6E]/10 py-16 px-6">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C06721] font-medium">
              <Layers className="w-4 h-4" />
              <span>Preuve terrain</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
              Pourquoi combiner <strong className="font-medium">Genspark AI et Google AI Studio</strong>
            </h2>
            <p className="text-sm text-[#4a6a80] leading-relaxed">
              Chez Alkymya, chaque outil garde un rôle précis : Google AI Studio et Gemini excellent pour la construction d’analyseurs, l’analyse multimodale fine et les prototypes d’outils ; Genspark brille sur l’orchestration de recherche ouverte et la mise en forme de livrables prêts à relire, comme dans nos travaux menés à l’IÉSEG.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-[#1F4F6E] bg-[#f4f6f9] p-6 rounded-2xl border border-[#1F4F6E]/10">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Découvrir le contexte académique :{' '}
                <Link to="/partenaires/ecoles/ieseg/" className="text-[#037971] underline">
                  Partenariat IÉSEG &amp; agent de recherche SODA
                </Link>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Approfondir la brique Google :{' '}
                <Link to="/google-ai-studio/" className="text-[#037971] underline">
                  Guide Google AI Studio en français
                </Link>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#037971] shrink-0 mt-0.5" />
              <span>
                Voir l’ensemble du dispositif :{' '}
                <Link to="/studio/" className="text-[#037971] underline">
                  Le studio Alkymya
                </Link>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <GoogleReviewsShowcase />

      {/* CTA FINAL */}
      <section className="max-w-[1100px] mx-auto pb-20 px-6">
        <div className="bg-[#1F4F6E] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[640px] space-y-2">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Planifier votre atelier <strong className="font-medium">Formation Genspark AI</strong>
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Session sur mesure en présentiel Île-de-France ou en distanciel France entière, basée sur vos sujets de veille et de livrables réels.
            </p>
          </div>
          <Link
            to="/contact/"
            className="px-7 py-4 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold text-center transition-colors shrink-0"
          >
            Demander un programme sur mesure
          </Link>
        </div>
      </section>
    </div>
  );
}
