import api from './api';

export interface InvoiceItem {
  id: string;
  productName: string;
  sku: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // FAC-000001
  createdAt: string;
  subTotal: number;
  tax: number; // IVA
  total: number;
  customerName?: string;
  customerDocument?: string;
  saleOrigin: string; // "CHATBOT", "POS"
  items: InvoiceItem[];
}

export const getInvoices = async (): Promise<Invoice[]> => {
  try {
    const response = await api.get<Invoice[]>('/invoices');
    return response.data;
  } catch (error) {
    console.warn("API getInvoices falló. Usando Mock:", error);
    return [
      {
        id: "fac-1",
        invoiceNumber: "FAC-000001",
        createdAt: "2026-07-03T07:45:00-05:00",
        subTotal: 151260,
        tax: 28740, // 19% IVA
        total: 180000,
        customerName: "Cliente Chatbot Anónimo",
        saleOrigin: "CHATBOT",
        items: [
          { id: "item-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-M-AZL", size: "M", color: "Azul Claro", quantity: 1, unitPrice: 180000, total: 180000 }
        ]
      },
      {
        id: "fac-2",
        invoiceNumber: "FAC-000002",
        createdAt: "2026-07-02T16:20:00-05:00",
        subTotal: 252100,
        tax: 47900,
        total: 300000,
        customerName: "Juan Pérez",
        customerDocument: "10203040",
        saleOrigin: "POS",
        items: [
          { id: "item-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-M-NG", size: "M", color: "Negro", quantity: 2, unitPrice: 150000, total: 300000 }
        ]
      }
    ];
  }
};

export const getInvoiceByNumber = async (invoiceNumber: string): Promise<Invoice | null> => {
  try {
    const response = await api.get<Invoice>(`/invoices/number/${invoiceNumber}`);
    return response.data;
  } catch (error) {
    console.warn(`API getInvoiceByNumber (${invoiceNumber}) falló. Buscando en Mock local:`, error);
    const mockInvoices = [
      {
        id: "fac-1",
        invoiceNumber: "FAC-000001",
        createdAt: "2026-07-03T07:45:00-05:00",
        subTotal: 151260,
        tax: 28740,
        total: 180000,
        customerName: "Cliente Chatbot Anónimo",
        saleOrigin: "CHATBOT",
        items: [
          { id: "item-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-M-AZL", size: "M", color: "Azul Claro", quantity: 1, unitPrice: 180000, total: 180000 }
        ]
      },
      {
        id: "fac-2",
        invoiceNumber: "FAC-000002",
        createdAt: "2026-07-02T16:20:00-05:00",
        subTotal: 252100,
        tax: 47900,
        total: 300000,
        customerName: "Juan Pérez",
        customerDocument: "10203040",
        saleOrigin: "POS",
        items: [
          { id: "item-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-M-NG", size: "M", color: "Negro", quantity: 2, unitPrice: 150000, total: 300000 }
        ]
      }
    ];
    return mockInvoices.find(fac => fac.invoiceNumber === invoiceNumber) || null;
  }
};
