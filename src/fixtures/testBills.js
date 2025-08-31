// Données de test pour les factures dans NewBill.js

// Factures de test pour les cas de succès
export const testBills = [
  {
    id: "test-valid-bill-1",
    status: "pending",
    amount: 100,
    email: "test@test.com",
    fileName: "test.jpg",
    fileUrl: "https://test.storage.tld/test.jpg",
    type: "Transports",
    commentary: "Test commentaire valide",
    vat: "20",
    pct: 20,
    name: "Test User",
    date: "2024-01-15"
  },
  {
    id: "test-valid-bill-2",
    status: "pending",
    amount: 250,
    email: "employee@company.fr",
    fileName: "test.png",
    fileUrl: "https://test.storage.tld/test.png",
    type: "Hôtel et logement",
    commentary: "Séminaire business",
    vat: "80",
    pct: 20,
    name: "Employee User",
    date: "2024-01-16"
  }
]

// Factures de test pour les cas d'erreur (cas extrêmes INVALIDES)
export const testErrorBills = [
  {
    id: "test-invalid-bill-1",
    status: "pending",
    amount: -50,  // Montant négatif (cas extrême INVALIDE)
    email: "invalid-email",  // Email invalide
    fileName: "test.txt",  // Extension invalide
    fileUrl: "https://test.storage.tld/test.txt",
    type: "",  // Type vide (cas extrême INVALIDE)
    commentary: "Test commentaire",
    vat: "20",
    pct: 20,
    name: "Test User",
    date: "2024-01-15"
  },
  {
    id: "test-invalid-bill-2",
    status: "pending",
    amount: 0,  // Montant à zéro (cas extrême INVALIDE)
    email: "",  // Email vide (cas extrême INVALIDE)
    fileName: "test.pdf",  // Extension invalide
    fileUrl: "https://test.storage.tld/test.pdf",
    type: "Transports",
    commentary: "",  // Commentaire vide (cas extrême INVALIDE)
    vat: "20",
    pct: 20,
    name: "Test User",
    date: "2024-01-15"
  },
  {
    id: "test-invalid-bill-3",
    status: "pending",
    amount: -999999,  // Montant très négatif (cas extrême INVALIDE)
    email: "test@test.com",
    fileName: "test.doc",  // Extension invalide
    fileUrl: "https://test.storage.tld/test.doc",
    type: "Transports",
    commentary: "Test commentaire",
    vat: "20",
    pct: 20,
    name: "Test User",
    date: "2024-01-15"
  }
]

// Factures de test pour les cas limites (cas extrêmes qui peuvent être VALIDES selon la logique métier)
export const testEdgeCaseBills = [
  {
    id: "test-edge-bill-1",
    status: "pending",
    amount: 999999,  // Montant très élevé (cas extrême VALIDE)
    email: "test+tag@test.com",  // Email avec tag (cas extrême VALIDE)
    fileName: "test.jpg",
    fileUrl: "https://test.storage.tld/test.jpg",
    type: "Services en ligne",
    commentary: "A".repeat(1000),  // Commentaire très long (cas extrême VALIDE)
    vat: "100",
    pct: 100,
    name: "Test User",
    date: "2024-01-15"
  },
  {
    id: "test-edge-bill-2",
    status: "pending",
    amount: 0.01,  // Montant très faible (cas extrême VALIDE)
    email: "test@test.com",
    fileName: "test.jpeg",
    fileUrl: "https://test.storage.tld/test.jpeg",
    type: "Transports",
    commentary: "Commentaire minimal",  // Commentaire court (cas extrême VALIDE)
    vat: "0",
    pct: 0,
    name: "Test User",
    date: "2024-01-15"
  },
  {
    id: "test-edge-bill-3",
    status: "pending",
    amount: 1000000,  // Montant très élevé (cas extrême VALIDE)
    email: "test.user@company-name.org",  // Email complexe (cas extrême VALIDE)
    fileName: "test.jpg",
    fileUrl: "https://test.storage.tld/test.jpg",
    type: "Transports",
    commentary: "Commentaire avec caractères spéciaux : éàçù€$£¥",  // Caractères spéciaux (cas extrême VALIDE)
    vat: "99",
    pct: 99,
    name: "Test User",
    date: "2024-01-15"
  }
] 