/**
 * @jest-environment jsdom
 */

import {screen, waitFor} from "@testing-library/dom"
import BillsUI from "../views/BillsUI.js"
import { bills as billsData } from "../fixtures/bills.js"
import { ROUTES_PATH} from "../constants/routes.js";
import {localStorageMock} from "../__mocks__/localStorage.js";
import mockStore from "../__mocks__/store";

import Bills from "../containers/Bills.js";

import router from "../app/Router.js";

// MÊME MOCK GLOBAL QUE DASHBOARD
jest.mock("../app/store", () => mockStore)

describe("Given I am connected as an employee", () => {
  describe("When I am on Bills Page", () => {
    let originalJQuery
    
    beforeEach(() => {
      // Sauvegarder l'état initial de jQuery
      originalJQuery = global.$
    })
    
    afterEach(() => {
      // Restaurer l'état initial de jQuery
      global.$ = originalJQuery
    })
    test("Then bill icon in vertical layout should be highlighted", async () => {

      Object.defineProperty(window, 'localStorage', { value: localStorageMock })
      window.localStorage.setItem('user', JSON.stringify({
        type: 'Employee'
      }))
      const root = document.createElement("div")
      root.setAttribute("id", "root")
      document.body.append(root)
      router()
      window.onNavigate(ROUTES_PATH.Bills)
      await waitFor(() => screen.getByTestId('icon-window'))
      const windowIcon = screen.getByTestId('icon-window')
      expect(windowIcon.classList.contains('active-icon')).toBe(true)
    })
    test("Then bills should be ordered from earliest to latest", () => {
      document.body.innerHTML = BillsUI({ data: billsData })
      const dates = screen.getAllByText(/^(19|20)\d\d[- /.](0[1-9]|1[012])[- /.](0[1-9]|[12][0-9]|3[01])$/i).map(a => a.innerHTML)
      const antiChrono = (a, b) => ((a < b) ? 1 : -1)
      const datesSorted = [...dates].sort(antiChrono)
      expect(dates).toEqual(datesSorted)
    })
    test("Then handleClickIconEye should execute with valid icon", () => {
      // Mock jQuery
      global.$ = jest.fn(() => ({
        width: jest.fn(),
        find: jest.fn(() => ({ html: jest.fn() })),
        modal: jest.fn(),
        click: jest.fn(),
        on: jest.fn(),
        off: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn()
      }))

      const bills = new Bills({
        document,
        onNavigate: jest.fn(),
        store: mockStore,
        localStorage: window.localStorage
      })
      const mockIcon = document.createElement('div')
      mockIcon.setAttribute('data-bill-url', 'test.jpg')
      
      // On teste que ça ne plante pas
      expect(() => bills.handleClickIconEye(mockIcon)).not.toThrow()
    })
  })

  describe("When onNavigate is undefined", () => {
    test("Then handleClickNewBill should throw error", () => {
      const bills = new Bills({
        document,
        onNavigate: undefined,
        store: mockStore,
        localStorage: window.localStorage
      })
    
      expect(() => bills.handleClickNewBill()).toThrow()
    })
  })

  describe("When iconEye is undefined", () => {
    test("Then handleClickIconEye should throw error", () => {
      const bills = new Bills({
        document,
        onNavigate: jest.fn(),
        store: mockStore,
        localStorage: window.localStorage
      })
      
      expect(() => bills.handleClickIconEye(undefined)).toThrow()
    })
  })

})

// test d'intégration GET Bills
describe("Given I am a user connected as Employee", () => {
  describe("When I navigate to Bills", () => {
    test("Then Bills page should load completely with bills table populated", async () => {
      localStorage.setItem("user", JSON.stringify({ type: "Employee", email: "e@e" }));
      const root = document.createElement("div")
      root.setAttribute("id", "root")
      document.body.append(root)
      router()
      // Navigation vers Bills
      window.onNavigate(ROUTES_PATH.Bills)
      
      // Attente que la page se charge
      await waitFor(() => screen.getByText("Mes notes de frais"))
      
      // Vérifications que les données de la page se sont bien affichées
      expect(screen.getByText("Mes notes de frais")).toBeTruthy()
      expect(screen.getByTestId("btn-new-bill")).toBeTruthy()
      expect(screen.getByTestId("tbody")).toBeTruthy()
      
      // Vérifier qu'il y a des factures (lignes de données seulement)
      const tbody = screen.getByTestId('tbody')
      const dataRows = tbody.querySelectorAll('tr')
      expect(dataRows.length).toBeGreaterThan(0)  // Au moins 1 facture
  })
  describe("When an error occurs on API", () => {
    beforeEach(() => {
      jest.spyOn(mockStore, "bills")
      Object.defineProperty(
          window,
          'localStorage',
          { value: localStorageMock }
      )
      window.localStorage.setItem('user', JSON.stringify({
        type: 'employee',
        email: "e@e"
      }))
      const root = document.createElement("div")
      root.setAttribute("id", "root")
      document.body.appendChild(root)
      router()
    })

    test("Then error 404 message should be displayed to user", async () => {
      mockStore.bills.mockImplementationOnce(() => {
        return {
          list : () =>  {
            return Promise.reject(new Error("Erreur 404"))
          }
        }})
      window.onNavigate(ROUTES_PATH.Bills)
      await new Promise(process.nextTick);
      const message = await screen.getByText(/Erreur 404/)
      expect(message).toBeTruthy()
    })

    test("Then error 500 message should be displayed to user", async () => {
      mockStore.bills.mockImplementationOnce(() => {
        return {
          list : () =>  {
            console.log("4. Mock list appelé")
            return Promise.reject(new Error("Erreur 500"))
          }
        }}) 
      window.onNavigate(ROUTES_PATH.Bills)
      await new Promise(process.nextTick);
      const message = await screen.getByText(/Erreur 500/)
      expect(message).toBeTruthy()
    })
  })

  })
})
