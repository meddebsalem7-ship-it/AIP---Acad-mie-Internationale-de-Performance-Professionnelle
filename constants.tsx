
import React from 'react';
import { Course, Testimonial, Stat } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Management de la Performance',
    category: 'Leadership',
    duration: '40 Heures',
    description: 'Maîtrisez les outils modernes du management et de la performance organisationnelle.',
    longDescription: 'Ce programme d\'élite est conçu pour les cadres dirigeants souhaitant transformer leur vision stratégique en résultats mesurables. Vous explorerez les méthodologies OKR (Objectives and Key Results), la mise en place de tableaux de bord prospectifs (Balanced Scorecards) et l\'alignement des équipes sur les objectifs de croissance. La formation inclut des études de cas réelles sur des entreprises tunisiennes et internationales ayant réussi leur transformation organisationnelle.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    level: 'Avancé'
  },
  {
    id: '2',
    title: 'Excellence Opérationnelle & Lean',
    category: 'Industrie',
    duration: '32 Heures',
    description: 'Optimisez vos processus et éliminez les gaspillages pour une performance maximale.',
    longDescription: 'Plongez au cœur du Lean Management et du Six Sigma. Cette formation pratique vous apprend à identifier les 8 gaspillages (Muda) au sein de vos lignes de production ou de vos processus de services. Vous maîtriserez les outils tels que le VSM (Value Stream Mapping), le 5S, le SMED et le management visuel. À l\'issue de ce cursus, vous serez capable de réduire les délais de livraison, d\'améliorer la qualité et d\'augmenter la rentabilité opérationnelle de votre structure.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200',
    level: 'Intermédiaire'
  },
  {
    id: '3',
    title: 'Soft Skills pour Leaders',
    category: 'Développement Personnel',
    duration: '24 Heures',
    description: 'Intelligence émotionnelle, communication assertive et gestion de conflits.',
    longDescription: 'Dans un monde VUCA (Volatilité, Incertitude, Complexité, Ambiguïté), les compétences comportementales sont devenues les nouvelles compétences "dures". Ce module intensif vous permet de développer votre leadership situationnel, votre capacité d\'écoute active et votre charisme naturel. Nous utilisons des techniques de théâtre et de coaching pour vous mettre en situation réelle de négociation et de prise de parole en public, garantissant une montée en compétence immédiate et durable.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200',
    level: 'Débutant'
  },
  {
    id: '4',
    title: 'Audit et Contrôle de Gestion',
    category: 'Finance',
    duration: '45 Heures',
    description: 'Devenez un expert du pilotage de la performance financière.',
    longDescription: 'Le contrôleur de gestion moderne est un véritable "Business Partner". Cette formation approfondie couvre la comptabilité analytique, le cycle budgétaire complet, l\'analyse des écarts et le reporting financier stratégique. Vous apprendrez à utiliser les outils informatiques avancés pour automatiser vos rapports et fournir à la direction des analyses prédictives fiables. Un focus particulier est mis sur la gestion de la trésorerie et l\'optimisation des coûts fixes.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    level: 'Avancé'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Ben Mahmoud',
    role: 'HR Manager @ TechTunis',
    content: 'Une formation transformatrice. L\'AIP propose une approche pratique que l\'on peut appliquer dès le lendemain.',
    avatar: 'https://picsum.photos/id/64/100/100'
  },
  {
    id: 2,
    name: 'Ahmed Fakhfakh',
    role: 'Directeur Industriel',
    content: 'Le professionnalisme des intervenants et la qualité du réseau font de l\'AIP le leader à Sfax.',
    avatar: 'https://picsum.photos/id/91/100/100'
  }
];

export const STATS: Stat[] = [
  { label: 'Formés', value: '2500+', icon: 'Users' },
  { label: 'Experts', value: '45+', icon: 'Award' },
  { label: 'Partenaires', value: '120+', icon: 'Handshake' },
  { label: 'Ans d\'Expérience', value: '15+', icon: 'Calendar' }
];

export const ACADEMY_CONTEXT = `
L'Académie Internationale de Performance Professionnelle (AIP) est située à Sfax, Tunisie.
Elle se spécialise dans la formation continue, le coaching exécutif et le conseil en entreprise.
Nos domaines clés sont : Management, Leadership, Lean Manufacturing, Finance, Soft Skills et RH.
Nous offrons des certifications internationales reconnues.
Notre mission est d'élever les compétences professionnelles en Afrique du Nord.
L'adresse est Rue de l'Aéroport, Km 0.5, Immeuble Amina, 3000 Sfax.
Directeur : Dr. Mohamed Jallouli.
`;
