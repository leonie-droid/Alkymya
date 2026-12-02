export interface GeminiMetierConfig {
  slug: 'marketing' | 'rh' | 'dirigeant' | 'formateur';
  path: string;
  metierLabel: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  subtitle: string;
  lead: string;
  proofTool: {
    name: string;
    href: string;
    anchorLabel: string;
    summary: string;
    builtNote: string;
  };
  secondaryProof: {
    label: string;
    href: string;
    anchorLabel: string;
    summary: string;
  };
  useCases: Array<{
    number: string;
    title: string;
    input: string;
    deliverable: string;
    vigilance: string;
  }>;
  prompts: Array<{
    title: string;
    prompt: string;
  }>;
}

export const geminiMetiers: Record<GeminiMetierConfig['slug'], GeminiMetierConfig> = {
  marketing: {
    slug: 'marketing',
    path: '/utiliser-gemini-marketing/',
    metierLabel: 'Marketing & Contenu',
    title: 'Utiliser Gemini en marketing : guide & preuve — Alkymya',
    description:
      "Utiliser Gemini et Google AI Studio pour le marketing : audit visuel, briefs SEO/GEO et production éditoriale. Preuve vivante avec l'Analyseur de photo et thelittle77.",
    keywords:
      'utiliser gemini pour marketing, google ai studio marketing, analyseur de photo gemini, seo geo gemini',
    h1: 'Utiliser Gemini pour le marketing : visuels, SEO et cas d’usage',
    subtitle: 'Du brief éditorial à l’analyse d’image et à la visibilité Google AI',
    lead: "En marketing, Gemini se distingue par son traitement natif du texte long, des images et des captures d'écran dans un même espace de travail. Au studio Alkymya, nous l'utilisons au quotidien pour structurer des lignes éditoriales locales, qualifier des visuels et contrôler l'indexation de nos propres médias.",
    proofTool: {
      name: 'Analyseur de photo IA',
      href: '/ressources/analyseurs/analyseur-de-photo/',
      anchorLabel: 'Tester l’Analyseur de photo construit avec Gemini',
      summary:
        "Notre démonstrateur gratuit analyse instantanément la composition, le cadrage, la lumière, les usages éditoriaux et le potentiel alt-text d'un visuel grâce à Gemini via Google AI Studio.",
      builtNote: 'Construit avec Gemini via Google AI Studio — preuve vivante du studio Alkymya.'
    },
    secondaryProof: {
      label: 'Médias éditoriaux & SEO/GEO',
      href: '/oeuvres/',
      anchorLabel: 'thelittle77 (346 URL, 12 063 impressions), thelittle75 et thelittle83',
      summary:
        'Nos trois médias locaux en production démontrent comment structurer un corpus éditorial durablement cité par Google Search et Google AI Overviews.'
    },
    useCases: [
      {
        number: '01',
        title: 'Qualifier et légender une photothèque produit ou terrain',
        input: 'Lot de photos terrain ou fiches produits + charte éditoriale de la marque',
        deliverable: 'Textes alternatifs (alt) accessibles, légendes contextualisées et tri par usage web/réseaux',
        vigilance: 'Toujours relire les noms de lieux, modèles exacts et droits d’utilisation avant publication.'
      },
      {
        number: '02',
        title: 'Structurer un corpus SEO & GEO orienté intention réelle',
        input: 'Questions clients brutes, relevés Search Console et pages existantes',
        deliverable: 'Plan de maillage interne, titres courts (< 60 car.), H1/H2 structurés et FAQ sourcées',
        vigilance: 'Proscrire les chiffres non vérifiés et conserver une relecture humaine de la voix de marque.'
      },
      {
        number: '03',
        title: 'Transformer un entretien métier en fiche ou cas d’usage client',
        input: 'Transcription d’un échange commercial ou retour terrain (30 à 45 minutes)',
        deliverable: 'Étude de cas structurée, verbatim sélectionnés et déclinaison LinkedIn prête à relire',
        vigilance: 'Valider systématiquement les chiffres cités et obtenir l’accord explicite du client.'
      }
    ],
    prompts: [
      {
        title: 'Audit d’une page service (SEO & clarté)',
        prompt:
          "Agis en éditeur B2B exigeant. Voici le texte de ma page [coller]. Identifie : 1) la promesse réelle formulée dès la première phrase, 2) les formulations vagues sans preuve, 3) une proposition de Title (<= 60 car.) et de H1 distinct sans point final."
      },
      {
        title: 'Préparation de légendes et attributs alt',
        prompt:
          "À partir de cette image, rédige un attribut alt factuel de moins de 125 caractères décrivant strictement ce qui est visible, suivi d'une légende éditoriale sobre adaptée à une étude de cas."
      }
    ]
  },
  rh: {
    slug: 'rh',
    path: '/utiliser-gemini-rh/',
    metierLabel: 'Ressources Humaines & Insertion',
    title: 'Utiliser Gemini en RH : tri de CV et bilans — Alkymya',
    description:
      'Utiliser Gemini et Google AI Studio pour les RH : lecture croisée CV/offre, grilles d’entretien et onboarding. Démonstrateur gratuit : Analyseur de CV Alkymya.',
    keywords:
      'utiliser gemini pour rh, google ai studio rh, analyseur de cv gemini, grille entretien ia',
    h1: 'Utiliser Gemini pour les RH : analyse de CV et entretiens',
    subtitle: 'Accélérer la préparation des recrutements sans déléguer la décision humaine',
    lead: "En ressources humaines, l'enjeu n'est pas de laisser un algorithme trier des candidats en boîte noire, mais de structurer rapidement l'adéquation entre un besoin métier, une fiche de poste et un parcours. Gemini permet de construire des grilles d'entretien factuelles tout en gardant l'humain décisionnaire.",
    proofTool: {
      name: 'Analyseur de CV IA',
      href: '/ressources/analyseurs/analyseur-de-cv/',
      anchorLabel: 'Essayer l’Analyseur de CV construit avec Gemini',
      summary:
        "Confrontez un CV à une fiche de poste cible : l'outil identifie les compétences transférables, les écarts concrets et les points à clarifier en entretien, sans stocker vos données.",
      builtNote: 'Construit avec Gemini via Google AI Studio et relié à Objectif Alternance.'
    },
    secondaryProof: {
      label: 'Double boucle IA + coaching humain',
      href: '/partenaires/insertion/objectif-alternance/',
      anchorLabel: 'Partenariat Objectif Alternance : IA pratique et coaching emploi',
      summary:
        "En partenariat avec Kendra Martine, nos outils préparent la lecture technique afin que le temps humain soit consacré à l'accompagnement réel du candidat."
    },
    useCases: [
      {
        number: '01',
        title: 'Rédiger des offres de poste claires à partir du besoin réel',
        input: 'Notes de cadrage du manager et tâches des 90 premiers jours',
        deliverable: 'Annonce sans jargon interne précisant missions, critères observables et conditions',
        vigilance: 'Supprimer tout critère discriminant ou exigence disproportionnée (IA Act : usage RH sensible).'
      },
      {
        number: '02',
        title: 'Préparer une grille d’entretien structurée par compétences',
        input: 'Fiche de poste + CV anonymisé du candidat',
        deliverable: '6 à 8 questions situationnelles ciblées et critères de réponse attendus',
        vigilance: 'Ne jamais envoyer de CV nominatifs sur des interfaces grand public non encadrées (RGPD).'
      },
      {
        number: '03',
        title: 'Créer un parcours d’intégration (onboarding) de 30 jours',
        input: 'Documentation interne, outils de l’équipe et jalons d’autonomie',
        deliverable: 'Carnet de bord semaine par semaine pour le tuteur et la personne recrutée',
        vigilance: 'Vérifier la mise à jour des accès et procédures internes avant remise.'
      }
    ],
    prompts: [
      {
        title: 'Grille d’entretien structurée',
        prompt:
          "Voici les 5 compétences clés du poste [lister] et le résumé anonymisé du parcours [coller]. Propose 5 questions comportementales précises permettant de vérifier l'expérience réelle en situation, sans note chiffrée ni jugement sur la personne."
      },
      {
        title: 'Reformulation d’offre d’alternance',
        prompt:
          "Transforme ces notes brutes de manager en une offre d'alternance lisible : 1) ce que l'alternant fera concrètement dès le premier mois, 2) ce qu'il apprendra, 3) les compétences d'entrée réellement indispensables."
      }
    ]
  },
  dirigeant: {
    slug: 'dirigeant',
    path: '/utiliser-gemini-dirigeant/',
    metierLabel: 'Direction de PME & Décision',
    title: 'Utiliser Gemini en dirigeant : audit & décision — Alkymya',
    description:
      'Utiliser Gemini et Google AI Studio pour diriger une PME : lecture de devis, audit de présence numérique (Alkymya Scan) et gouvernance du shadow IA.',
    keywords:
      'utiliser gemini dirigeant pme, google ai studio entreprise, alkymya scan, audit site web gemini',
    h1: 'Utiliser Gemini quand on dirige une PME : cadrage et contrôle',
    subtitle: 'Comparer, auditer et cadrer les usages IA avant d’engager du budget',
    lead: "Un dirigeant n'a pas besoin de maîtriser des dizaines de prompts techniques : il doit savoir quand déléguer à l'IA, comment contrôler ce qui sort de l'entreprise et sur quels livrables l'équipe gagne réellement du temps. Gemini et Google AI Studio offrent un banc d'essai immédiat et auditable.",
    proofTool: {
      name: 'Alkymya Scan (Analyseur de site web)',
      href: '/ressources/analyseurs/analyseur-de-site-web/',
      anchorLabel: 'Lancer Alkymya Scan construit avec Gemini',
      summary:
        "Auditez gratuitement la clarté éditoriale, la structure SEO/GEO, les signaux E-E-A-T, la sécurité et la conformité RGPD de votre site web en quelques instants.",
      builtNote: 'Construit avec Gemini via Google AI Studio — audit 360° développé par Alkymya.'
    },
    secondaryProof: {
      label: 'Accompagnement dirigeants & MVP',
      href: '/newbusiness/',
      anchorLabel: 'Programme New Business MVP : valider son offre en 6 mois',
      summary:
        "En complément des matinées IA & cybersécurité avec la CPME 77 et CMI Systèmes, nous accompagnons les dirigeants pour transformer une intuition en offre vendable."
    },
    useCases: [
      {
        number: '01',
        title: 'Analyser et comparer des devis ou cahiers des charges longs',
        input: '2 ou 3 propositions PDF de prestataires + critères de décision internes',
        deliverable: 'Tableau comparatif des écarts de périmètre, angles morts et questions à poser avant signature',
        vigilance: 'Masquer les données contractuelles strictement confidentielles si l’espace n’est pas dédié entreprise.'
      },
      {
        number: '02',
        title: 'Poser une charte IA simple contre le shadow IA',
        input: 'Inventaire des outils utilisés en autonomie par les collaborateurs',
        deliverable: 'Note d’une page en trois zones : données interdites, outils autorisés, relecture obligatoire',
        vigilance: 'Aligner la règle avec votre prestataire informatique et cyber (comme CMI Systèmes).'
      },
      {
        number: '03',
        title: 'Auditer la lisibilité commerciale de votre site et de votre offre',
        input: 'URL du site + profil de vos 3 meilleurs clients actuels',
        deliverable: 'Liste des blocages de compréhension dès les 10 premières secondes de lecture',
        vigilance: 'Tester les résultats face aux retours directs de prospects plutôt qu’à des scores théoriques.'
      }
    ],
    prompts: [
      {
        title: 'Comparaison critique de deux propositions',
        prompt:
          "Compare ces deux devis prestataires pour un dirigeant de PME. Liste uniquement : 1) les livrables inclus dans A et absents de B, 2) les clauses ou dépendances techniques floues, 3) 4 questions fermées à poser au fournisseur."
      },
      {
        title: 'Note interne de cadrage IA (1 page)',
        prompt:
          "Rédige une note interne claire de 250 mots pour une PME de 15 personnes expliquant ce qu'on ne colle jamais dans une IA grand public et la règle de vérification humaine avant tout envoi client."
      }
    ]
  },
  formateur: {
    slug: 'formateur',
    path: '/utiliser-gemini-formateur/',
    metierLabel: 'Formateurs & Enseignants',
    title: 'Utiliser Gemini en formation : pédagogie & jury — Alkymya',
    description:
      "Utiliser Gemini et Google AI Studio pour former : scénarios pédagogiques, relecture méthodologique (Analyseur de mémoire) et simulation NoNo BanaBa.",
    keywords:
      'utiliser gemini formateur enseignant, google ai studio pedagogie, analyseur de memoire, business game nono banaba',
    h1: 'Utiliser Gemini pour former : cas pratiques et évaluation',
    subtitle: 'Concevoir des mises en situation exigeantes à l’ère des assistants génératifs',
    lead: "Face à 1 082 étudiants observés entre 2024 et 2026 dans notre enquête Génération IA, interdire l'IA ne fonctionne plus : il faut déplacer l'évaluation vers la rigueur méthodologique, l'esprit critique et la capacité à diriger l'outil. Voici comment nous outillons formateurs et jurys.",
    proofTool: {
      name: 'Analyseur de mémoire IA',
      href: '/ressources/analyseurs/analyseur-de-memoire/',
      anchorLabel: 'Utiliser l’Analyseur de mémoire construit avec Gemini',
      summary:
        "Un relecteur méthodologique qui examine problématique, cohérence du plan et robustesse des sources — sans jamais rédiger le document à la place de l'apprenant.",
      builtNote: 'Construit avec Gemini via Google AI Studio — utilisé en mentorat grandes écoles.'
    },
    secondaryProof: {
      label: 'Simulation & enquête longitudinale',
      href: '/ressources/business-game/',
      anchorLabel: 'Business Game NoNo BanaBa : apprendre web-marketing, data et IA par la simulation',
      summary:
        'Expérimenté dans 7 grandes écoles et CFA (HETIC, IÉSEG, Euridis, ISCOM, Ynov...), NoNo BanaBa met les apprenants face à des arbitrages réels assistés par Gemini.'
    },
    useCases: [
      {
        number: '01',
        title: 'Transformer un cours magistral en sprint pratique de 2 h 30',
        input: 'Support de cours existant + objectifs pédagogiques de la séance',
        deliverable: 'Déroulé minuté, jeu de données imparfait pour forcer l’esprit critique et grille d’observation',
        vigilance: 'Introduire volontairement des pièges ou données manquantes pour empêcher le copier-coller passif.'
      },
      {
        number: '02',
        title: 'Préparer une soutenance avec un relecteur contradictoire',
        input: 'Plan détaillé, question de recherche et bibliographie du mémoire',
        deliverable: 'Questions de jury difficiles, angles morts logiques et vérification de l’alignement méthodologique',
        vigilance: 'Ne jamais déléguer la notation finale à un modèle ; utiliser le diagnostic comme support de dialogue.'
      },
      {
        number: '03',
        title: 'Créer un simulateur ou outil pédagogique ciblé sans équipe dev',
        input: 'Consigne métier + critères de décision dans Google AI Studio (mode Build)',
        deliverable: 'Mini-application web interactive testable en salle avec les apprenants',
        vigilance: 'Vérifier les limites de quota et prévoir un support papier/PDF de secours en salle.'
      }
    ],
    prompts: [
      {
        title: 'Agent jury de soutenance bienveillant mais exigeant',
        prompt:
          "Agis en président de jury de Master. À partir de cette problématique et de ce plan [coller], pose 5 questions précises sur les faiblesses méthodologiques, la représentativité de l'échantillon et les limites assumées, sans rédiger de correction."
      },
      {
        title: 'Conception d’un cas pratique résistant à l’IA automatique',
        prompt:
          "Transforme ce sujet de cours [coller] en un atelier de 90 minutes où l'étudiant doit utiliser Gemini pour produire une première base, puis documenter 3 erreurs factuelles ou biais qu'il a corrigés manuellement."
      }
    ]
  }
};

export const geminiMetiersList: GeminiMetierConfig[] = [
  geminiMetiers.marketing,
  geminiMetiers.rh,
  geminiMetiers.dirigeant,
  geminiMetiers.formateur
];
