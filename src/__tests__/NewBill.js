/**
 * @jest-environment jsdom
 */

import { screen } from "@testing-library/dom"
import NewBillUI from "../views/NewBillUI.js"
import NewBill from "../containers/NewBill.js"
import mockStore from "../__mocks__/store"
import { localStorageMock } from "../__mocks__/localStorage.js"
import { ROUTES_PATH } from "../constants/routes.js"

// Mock global du store
jest.mock("../app/store", () => mockStore)

describe("Given I am connected as an employee", () => {
  beforeEach(() => {
    Object.defineProperty(window, "localStorage", { value: localStorageMock })
    window.localStorage.setItem(
      "user",
      JSON.stringify({ type: "Employee", email: "test@test.com" })
    )
    
    // Mock de window.alert
    global.alert = jest.fn()
  })

  describe("When I am on NewBill Page", () => {
    test("Then form should be displayed", () => {
      document.body.innerHTML = NewBillUI()
      expect(screen.getByText("Envoyer une note de frais")).toBeTruthy()
      expect(screen.getByTestId("form-new-bill")).toBeTruthy()
    })

    test("Then required fields should be present", () => {
      document.body.innerHTML = NewBillUI()
      expect(screen.getByTestId("form-new-bill")).toBeTruthy()
      expect(screen.getByTestId("file")).toBeTruthy()
      expect(screen.getByTestId("expense-type")).toBeTruthy()
      expect(screen.getByTestId("amount")).toBeTruthy()
      expect(screen.getByTestId("datepicker")).toBeTruthy()
      expect(screen.getByTestId("vat")).toBeTruthy()
      expect(screen.getByTestId("pct")).toBeTruthy()
      expect(screen.getByTestId("commentary")).toBeTruthy()
    })

    test("Then submit button should be present", () => {
      document.body.innerHTML = NewBillUI()
      expect(document.querySelector('button[type="submit"]')).toBeTruthy()
    })
  })

  describe("When I submit a new bill successfully", () => {
    let newBill, onNavigateMock

    beforeEach(() => {
      document.body.innerHTML = `
        <form data-testid="form-new-bill">
          <input type="file" data-testid="file" />
          <select data-testid="expense-type"><option value="Transports">Transports</option></select>
          <input data-testid="expense-name" value="Taxi" />
          <input data-testid="amount" value="100" />
          <input data-testid="datepicker" value="2021-10-10" />
          <input data-testid="vat" value="20" />
          <input data-testid="pct" value="10" />
          <textarea data-testid="commentary">Taxi autoroute</textarea>
        </form>
      `
      onNavigateMock = jest.fn()
      newBill = new NewBill({
        document,
        onNavigate: onNavigateMock,
        store: mockStore,
        localStorage: window.localStorage,
      })
    })

    test("Then store.create and updateBill are called, then navigation to Bills", async () => {
      // Créer des mocks séparés pour chaque méthode
      const mockCreate = jest.fn(() => Promise.resolve({fileUrl: 'https://test.com/file.jpg', key: 'bill123'}))
      const mockUpdate = jest.fn(() => Promise.resolve({}))
      
      // Remplacer les méthodes du mock
      mockStore.bills = jest.fn(() => ({
        create: mockCreate,
        update: mockUpdate
      }))

      const file = new File(["dummy content"], "receipt.jpg", { type: "image/jpeg" })
      const fileInput = screen.getByTestId("file")
      Object.defineProperty(fileInput, "files", { value: [file] })

      // Attendre que handleChangeFile se termine
      await newBill.handleChangeFile({ preventDefault: jest.fn(), target: fileInput })
      expect(mockCreate).toHaveBeenCalled()

      const form = screen.getByTestId("form-new-bill")
      const submitEvent = { preventDefault: jest.fn(), target: form }
      newBill.handleSubmit(submitEvent)

      expect(mockUpdate).toHaveBeenCalled()
      expect(submitEvent.preventDefault).toHaveBeenCalled()
      expect(onNavigateMock).toHaveBeenCalledWith(ROUTES_PATH.Bills)
    })
  })

  describe("When an error occurs on API during POST new bill", () => {
    beforeEach(() => {
      document.body.innerHTML = `
        <form data-testid="form-new-bill">
          <input type="file" data-testid="file" />
          <select data-testid="expense-type"><option value="Transports">Transports</option></select>
          <input data-testid="expense-name" value="Taxi" />
          <input data-testid="amount" value="100" />
          <input data-testid="datepicker" value="2021-10-10" />
          <input data-testid="vat" value="20" />
          <input data-testid="pct" value="10" />
          <textarea data-testid="commentary">Taxi autoroute</textarea>
        </form>
      `
    })

    test("Then error 404 should be handled", async () => {
      const onNavigate = jest.fn()
      const newBill = new NewBill({
        document,
        onNavigate,
        store: mockStore,
        localStorage: window.localStorage,
      })

      // Mock avec erreur 404
      const mockCreate = jest.fn(() => Promise.reject(new Error("Erreur 404")))
      const mockUpdate = jest.fn(() => Promise.resolve({}))
      
      mockStore.bills = jest.fn(() => ({
        create: mockCreate,
        update: mockUpdate
      }))

      const file = new File(["dummy"], "receipt.jpg", { type: "image/jpeg" })
      const fileInput = screen.getByTestId("file")
      Object.defineProperty(fileInput, "files", { value: [file] })

      await newBill.handleChangeFile({ preventDefault: jest.fn(), target: fileInput })

      expect(mockCreate).toHaveBeenCalled()
    })

    test("Then error 500 should be handled", async () => {
      const onNavigate = jest.fn()
      const newBill = new NewBill({
        document,
        onNavigate,
        store: mockStore,
        localStorage: window.localStorage,
      })

      // Mock avec erreur 500
      const mockCreate = jest.fn(() => Promise.reject(new Error("Erreur 500")))
      const mockUpdate = jest.fn(() => Promise.resolve({}))
      
      mockStore.bills = jest.fn(() => ({
        create: mockCreate,
        update: mockUpdate
      }))

      const file = new File(["dummy"], "receipt.jpg", { type: "image/jpeg" })
      const fileInput = screen.getByTestId("file")
      Object.defineProperty(fileInput, "files", { value: [file] })

      await newBill.handleChangeFile({ preventDefault: jest.fn(), target: fileInput })

      expect(mockCreate).toHaveBeenCalled()
    })
  })
})

