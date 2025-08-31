// Données de test pour la validation des fichiers dans NewBill.js

// Fichiers valides (extensions autorisées)
export const validFiles = [
  new File(['test content'], 'test.jpg', { type: 'image/jpeg' }),
  new File(['test content'], 'test.jpeg', { type: 'image/jpeg' }),
  new File(['test content'], 'test.png', { type: 'image/png' })
]

// Fichiers invalides (extensions non autorisées)
export const invalidFiles = [
  new File(['test content'], 'test.txt', { type: 'text/plain' }),
  new File(['test content'], 'test.pdf', { type: 'application/pdf' }),
  new File(['test content'], 'test.doc', { type: 'application/msword' }),
  new File(['test content'], 'test.xls', { type: 'application/vnd.ms-excel' }),
  new File(['test content'], 'test.zip', { type: 'application/zip' })
]

// Fichiers avec noms spéciaux pour tester les cas limites
export const edgeCaseFiles = [
  new File(['test content'], 'test file with spaces.jpg', { type: 'image/jpeg' }),
  new File(['test content'], 'test-file-with-dashes.png', { type: 'image/png' }),
  new File(['test content'], 'test_file_with_underscores.jpeg', { type: 'image/jpeg' }),
  new File(['test content'], 'TEST_UPPERCASE.JPG', { type: 'image/jpeg' }),
  new File(['test content'], 'test123.jpg', { type: 'image/jpeg' })
] 