import api from './api';

export interface SaleItemRequest {
  inventoryId: string;
  quantity: number;
  price: number;
}

export interface CreateSaleRequest {
  customerName?: string;
  customerDocument?: string;
  saleOrigin: 'CHATBOT' | 'POS';
  items: SaleItemRequest[];
}

export interface Sale {
  id: string;
  createdAt: string;
  customerName?: string;
  total: number;
  saleOrigin: 'CHATBOT' | 'POS';
  invoiceNumber?: string;
}

export const getSales = async (): Promise<Sale[]> => {
  try {
    const response = await api.get<Sale[]>('/sales');
    return response.data;
  } catch (error) {
    console.warn("API getSales falló. Usando Mock:", error);
    return [
      { id: "sale-1", createdAt: "2026-07-03T07:45:00-05:00", customerName: "Cliente Chatbot Anónimo", total: 180000, saleOrigin: "CHATBOT", invoiceNumber: "FAC-000001" },
      { id: "sale-2", createdAt: "2026-07-02T16:20:00-05:00", customerName: "Juan Pérez", total: 300000, saleOrigin: "POS", invoiceNumber: "FAC-000002" }
    ];
  }
};

export const createSale = async (data: CreateSaleRequest): Promise<Sale> => {
  try {
    const response = await api.post<Sale>('/sales', data);
    return response.data;
  } catch (error) {
    console.warn("API createSale falló. Simulando venta en Mock:", error);
    return {
      id: `sale-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      customerName: data.customerName || "Cliente Genérico",
      total: data.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      saleOrigin: data.saleOrigin,
      invoiceNumber: `FAC-00000${Math.floor(Math.random() * 100) + 3}`
    };
  }
};
