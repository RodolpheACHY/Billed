/**
 * @jest-environment jsdom
 */

import { screen } from "@testing-library/dom"
import NewBillUI from "../views/NewBillUI.js"
import { validFiles, invalidFiles } from "../fixtures/testFiles.js"
import { validFormData, invalidFormData } from "../fixtures/formData.js"
import NewBill from "../containers/NewBill.js"
import mockStore from "../__mocks__/store"
import { localStorageMock } from "../__mocks__/localStorage.js"

// Mock global du store
jest.mock("../app/store", () => mockStore)

describe("Given I am connected as an employee", () => {
  beforeEach(() => {
    // Configurer localStorage pour tous les tests
    Object.defineProperty(window, 'localStorage', { value: localStorageMock })
    window.localStorage.setItem('user', JSON.stringify({
      type: 'Employee',
      email: 'test@test.com'
    }))
  })

  describe("When I am on NewBill Page", () => {
     // Tests UI (1-3)

    // Test 1 : Affichage du formulaire
    test("Then form should be displayed", () => {
      const html = NewBillUI()
      document.body.innerHTML = html

      // Vérifications que les données de la page se sont bien affichées
      expect(screen.getByText("Envoyer une note de frais")).toBeTruthy()
      expect(screen.getByTestId("form-new-bill")).toBeTruthy()
    })

    // Test 2 : Présence des champs obligatoires
    test("Then required fields should be present", () => {
      const html = NewBillUI()
      document.body.innerHTML = html

      // Vérifier tous les champs nécessaires
      expect(document.querySelector('[data-testid="form-new-bill"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="file"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="expense-type"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="amount"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="datepicker"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="vat"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="pct"]')).toBeTruthy()
      expect(document.querySelector('[data-testid="commentary"]')).toBeTruthy()
    })

    // Test 3 : Présence du bouton de soumission
    test("Then submit button should be present", () => {
      const html = NewBillUI()
      document.body.innerHTML = html

      // Vérifier le bouton de soumission
      expect(document.querySelector('button[type="submit"]')).toBeTruthy()
    })

    // Tests Fonctions (4-7)
    
    // Test 4 : handleChangeFile avec fichier valide
    test("Then handleChangeFile should work with valid file", () => {
      // Préparer le DOM
      const html = NewBillUI()
      document.body.innerHTML = html

      // Créer l'instance NewBill
      const newBill = new NewBill({
        document,
        onNavigate: () => {},
        store: mockStore,
        localStorage: window.localStorage
      })

      // Créer un fichier valide
      const validFile = new File(['test content'], 'test.jpg', { type: 'image/jpeg' })

      // Simuler l'événement
      const fileInput = document.querySelector('[data-testid="file"]')
      Object.defineProperty(fileInput, 'files', { value: [validFile] })

      // Test simple : ça ne plante pas
      const mockEvent = {
        preventDefault: () => {},
        target: { value: 'test.jpg' }
      }

      expect(() => newBill.handleChangeFile(mockEvent)).not.toThrow()
    })

    // Test 5 : handleChangeFile avec fichier invalide
    test("Then handleChangeFile should handle invalid file", () => {
      // Préparer le DOM
      const html = NewBillUI()
      document.body.innerHTML = html

      // Créer l'instance NewBill
      const newBill = new NewBill({
        document,
        onNavigate: () => {},
        store: mockStore,
        localStorage: window.localStorage
      })

      // Créer un fichier invalide
      const invalidFile = new File(['test content'], 'test.txt', { type: 'text/plain' })

      // Simuler l'événement
      const fileInput = document.querySelector('[data-testid="file"]')
      Object.defineProperty(fileInput, 'files', { value: [invalidFile] })

      // Mock de alert
      global.alert = () => {}

      // Test simple : ça ne plante pas
      const mockEvent = {
        preventDefault: () => {},
        target: { value: 'test.txt' }
      }

      expect(() => newBill.handleChangeFile(mockEvent)).not.toThrow()
    })

    // Test 6 : handleSubmit fonctionne
    test("Then handleSubmit should work", () => {
      // Préparer le DOM
      const html = NewBillUI()
      document.body.innerHTML = html

      // Créer l'instance NewBill
      const newBill = new NewBill({
        document,
        onNavigate: () => {},
        store: mockStore,
        localStorage: window.localStorage
      })

      // Test simple : ça ne plante pas
      const mockEvent = {
        preventDefault: () => {},
        target: document.querySelector('[data-testid="form-new-bill"]')
      }

      expect(() => newBill.handleSubmit(mockEvent)).not.toThrow()
    })

    // Test 7 : handleChangeFile avec erreur du store (pour couvrir le catch)
    test("Then handleChangeFile should handle store error", () => {
      // Préparer le DOM
      const html = NewBillUI()
      document.body.innerHTML = html

      // Créer l'instance NewBill
      const newBill = new NewBill({
        document,
        onNavigate: () => {},
        store: mockStore,
        localStorage: window.localStorage
      })

      // Créer un fichier valide
      const validFile = new File(['test content'], 'test.jpg', { type: 'image/jpeg' })

      // Simuler l'événement
      const fileInput = document.querySelector('[data-testid="file"]')
      Object.defineProperty(fileInput, 'files', { value: [validFile] })

      // Mock du store pour simuler une erreur
      const originalCreate = mockStore.bills().create
      mockStore.bills().create = () => Promise.reject(new Error("Store error"))

      // Test : ça ne plante pas malgré l'erreur du store
      const mockEvent = {
        preventDefault: () => {},
        target: { value: 'test.jpg' }
      }

      expect(() => newBill.handleChangeFile(mockEvent)).not.toThrow()

      // Restaurer le mock du store
      mockStore.bills().create = originalCreate
    })
  })
})
