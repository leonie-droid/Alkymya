import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench, Terminal } from 'lucide-react';
import { SEO } from '../components/SEO';
import { geminiMetiers, GeminiMetierConfig, geminiMetiersList } from '../data/geminiMetiers';

interface GeminiMetierProps {
  slug: GeminiMetierConfig['slug'];
}

export default function GeminiMetier({ slug }: GeminiMetierProps) {
  const data = geminiMetiers[slug];
  const otherMetiers = geminiMetiersList.filter((m) => m.slug !== slug);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.h1,
    name: data.title,
    description: data.description,
    url: `https://alkymya.co${data.path}`,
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
        title={data.title}
        description={data.description}
        keywords={data.keywords}
        canonicalPath={data.path}
        ogImage="https://alkymya.co/og-image.jpg"
        type="Article"
        structuredData={structuredData}
      />

      {/* HERO */}
      <header className="bg-[#1F4F6E] text-white py-16 sm:py-22 px-6 sm:px-10">
        <div className="max-w-[1040px] mx-auto">
          <p className="text-[0.8rem] tracking-[0.16em] uppercase text-[#02ADAB] mb-4 font-medium">
            Cas d’usage métier · {data.metierLabel}
          </p>
          <h1 className="font-light text-[2.1rem] sm:text-[2.75rem] leading-[1.15] mb-5 text-white max-w-[900px] [text-wrap:balance]">
            {data.h1}
          </h1>
          <p className="text-[1.05rem] sm:text-[1.12rem] text-white/85 max-w-[760px] leading-[1.7] font-light mb-8">
            {data.lead}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to={data.proofTool.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold tracking-wide transition-colors"
            >
              <span>{data.proofTool.anchorLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/google-ai-studio/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium transition-colors"
            >
              <span>Guide complet Google AI Studio en français</span>
            </Link>
          </div>
        </div>
      </header>

      {/* PREUVE VIVANTE DU STUDIO */}
      <section className="max-w-[1100px] mx-auto pt-16 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-[#1F4F6E]/10 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#037971] font-medium mb-2">
                <Wrench className="w-4 h-4" />
                <span>Preuve vivante en ligne</span>
              </div>
              <h2 className="text-xl font-medium text-[#1F4F6E] mb-2">{data.proofTool.name}</h2>
              <p className="text-sm text-[#4a6a80] leading-relaxed mb-3">{data.proofTool.summary}</p>
              <p className="text-xs text-[#037971] font-medium">{data.proofTool.builtNote}</p>
            </div>
            <Link
              to={data.proofTool.href}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#C06721] hover:underline"
            >
              <span>{data.proofTool.anchorLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-[#1F4F6E]/10 shadow-sm flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#C06721] font-medium mb-2">
                Cas terrain associé
              </p>
              <h2 className="text-xl font-medium text-[#1F4F6E] mb-2">{data.secondaryProof.label}</h2>
              <p className="text-sm text-[#4a6a80] leading-relaxed">{data.secondaryProof.summary}</p>
            </div>
            <Link
              to={data.secondaryProof.href}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#037971] hover:text-[#C06721] transition-colors"
            >
              <span>{data.secondaryProof.anchorLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3 CAS D'USAGE CONCRETS */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E]">
            Trois tâches concrètes avec <strong className="font-medium">Gemini et Google AI Studio</strong>
          </h2>
        </div>

        <div className="space-y-5">
          {data.useCases.map((uc) => (
            <div key={uc.number} className="bg-white rounded-2xl p-6 sm:p-7 border border-[#1F4F6E]/10 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 max-w-[680px]">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#C06721]">
                    Cas d’usage {uc.number}
                  </p>
                  <h3 className="text-lg font-medium text-[#1F4F6E]">{uc.title}</h3>
                  <p className="text-sm text-[#4a6a80]">
                    <strong className="text-[#1F4F6E] font-medium">Ce que vous fournissez :</strong> {uc.input}
                  </p>
                  <p className="text-sm text-[#4a6a80]">
                    <strong className="text-[#1F4F6E] font-medium">Livrable obtenu :</strong> {uc.deliverable}
                  </p>
                </div>
                <div className="md:max-w-[300px] bg-[#f4f6f9] rounded-xl p-4 border border-[#1F4F6E]/10 text-xs text-[#4a6a80] leading-relaxed">
                  <div className="flex items-center gap-1.5 font-medium text-[#037971] mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Point de contrôle humain</span>
                  </div>
                  {uc.vigilance}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXEMPLES DE PROMPTS */}
      <section className="bg-white border-y border-[#1F4F6E]/10 py-16 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#037971] font-medium mb-2">
            <Terminal className="w-4 h-4" />
            <span>Trames prêtes à tester dans Google AI Studio</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-[#1F4F6E] mb-8">
            Deux instructions de départ <strong className="font-medium">directement utilisables</strong>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.prompts.map((p) => (
              <div key={p.title} className="p-6 rounded-2xl bg-[#f4f6f9] border border-[#1F4F6E]/10">
                <h3 className="text-base font-medium text-[#1F4F6E] mb-3">{p.title}</h3>
                <p className="text-sm text-[#4a6a80] leading-relaxed font-normal">{p.prompt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAILLAGE VERS LES AUTRES MÉTIERS & FORMATION */}
      <section className="max-w-[1100px] mx-auto py-16 px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-light text-[#1F4F6E]">
            Explorer les autres <strong className="font-medium">guides métier Gemini</strong>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {otherMetiers.map((m) => (
            <Link
              key={m.slug}
              to={m.path}
              className="bg-white rounded-2xl p-5 border border-[#1F4F6E]/10 shadow-sm hover:border-[#02ADAB]/50 transition-all flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-[#037971] font-medium">{m.metierLabel}</p>
                <h3 className="text-base font-medium text-[#1F4F6E] mt-1">{m.h1}</h3>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C06721]">
                <span>Lire le guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="bg-[#1F4F6E] text-white rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-[620px] space-y-2">
            <h2 className="text-2xl font-light text-white">
              Former votre équipe en <strong className="font-medium">une session de 2 h 30</strong>
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Passez des démonstrateurs gratuits au déploiement concret sur vos dossiers avec Cyril Garnier et le studio Alkymya.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/formation-gemini/"
              className="px-6 py-3.5 rounded-full bg-[#C06721] hover:bg-white hover:text-[#1F4F6E] text-white text-sm font-bold text-center transition-colors"
            >
              Découvrir la Formation Gemini
            </Link>
            <Link
              to="/contact/"
              className="px-6 py-3.5 rounded-full border border-white/25 hover:border-white text-white text-sm font-medium text-center transition-colors"
            >
              Contacter Alkymya
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
