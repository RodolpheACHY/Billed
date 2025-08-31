// Données de test pour la validation du formulaire dans NewBill.js

// Données de formulaire valides
export const validFormData = [
  {
    email: 'test@test.com',
    amount: 100,
    type: 'Transports',
    commentary: 'Test commentaire valide',
    vat: '20',
    pct: 20
  },
  {
    email: 'employee@company.fr',
    amount: 250,
    type: 'Hôtel et logement',
    commentary: 'Séminaire business',
    vat: '80',
    pct: 20
  },
  {
    email: 'user@domain.org',
    amount: 75,
    type: 'Restaurants et bars',
    commentary: 'Repas client',
    vat: '40',
    pct: 20
  }
]

// Données de formulaire invalides (pour tester les erreurs)
export const invalidFormData = [
  {
    email: 'invalid-email',  // Email invalide
    amount: 100,
    type: 'Transports',
    commentary: 'Test commentaire'
  },
  {
    email: 'test@test.com',
    amount: -50,  // Montant négatif (cas extrême INVALIDE)
    type: 'Transports',
    commentary: 'Test commentaire'
  },
  {
    email: 'test@test.com',
    amount: 0,  // Montant à zéro (cas extrême INVALIDE)
    type: 'Transports',
    commentary: 'Test commentaire'
  },
  {
    email: 'test@test.com',
    amount: 100,
    type: '',  // Type vide (cas extrême INVALIDE)
    commentary: 'Test commentaire'
  },
  {
    email: '',  // Email vide (cas extrême INVALIDE)
    amount: 100,
    type: 'Transports',
    commentary: 'Test commentaire'
  },
  {
    email: 'test@test.com',
    amount: -999999,  // Montant très négatif (cas extrême INVALIDE)
    type: 'Transports',
    commentary: 'Test commentaire'
  },
  {
    email: 'test@test.com',
    amount: 100,
    type: 'Transports',
    commentary: '',  // Commentaire vide (cas extrême INVALIDE)
    vat: '20',
    pct: 20
  }
]

// Données de formulaire avec cas limites (qui peuvent être valides selon la logique métier)
export const edgeCaseFormData = [
  {
    email: 'test+tag@test.com',  // Email avec tag (cas extrême VALIDE)
    amount: 999999,  // Montant très élevé (cas extrême VALIDE)
    type: 'Services en ligne',
    commentary: 'A'.repeat(1000),  // Commentaire très long (cas extrême VALIDE)
    vat: '100',
    pct: 100
  },
  {
    email: 'test@test.com',
    amount: 0.01,  // Montant très faible (cas extrême VALIDE)
    type: 'Transports',
    commentary: 'Commentaire minimal',  // Commentaire court (cas extrême VALIDE)
    vat: '0',
    pct: 0
  },
  {
    email: 'test.user@company-name.org',  // Email complexe (cas extrême VALIDE)
    amount: 1000000,  // Montant très élevé (cas extrême VALIDE)
    type: 'Transports',
    commentary: 'Commentaire avec caractères spéciaux : éàçù€$£¥',  // Caractères spéciaux (cas extrême VALIDE)
    vat: '99',
    pct: 99
  }
] 