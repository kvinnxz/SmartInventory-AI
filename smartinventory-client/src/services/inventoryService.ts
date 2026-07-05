import api from './api';

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  size: string;
  color: string;
  stock: number;
  minStock: number;
  location?: string;
  price: number;
}

export interface AdjustStockRequest {
  inventoryId: string;
  quantity: number; // Nueva cantidad o diferencia
  reason: string;   // "Entrada de Compra", "Ajuste por Pérdida", etc.
}

export const getInventory = async (): Promise<InventoryItem[]> => {
  try {
    const response = await api.get<InventoryItem[]>('/inventory');
    return response.data;
  } catch (error) {
    console.warn("API getInventory falló. Usando Mock:", error);
    return [
      { id: "inv-1", productId: "prod-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-M-AZL", size: "M", color: "Azul Claro", stock: 5, minStock: 10, price: 180000 },
      { id: "inv-2", productId: "prod-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-L-AZL", size: "L", color: "Azul Claro", stock: 0, minStock: 5, price: 180000 },
      { id: "inv-3", productId: "prod-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-S-NG", size: "S", color: "Negro", stock: 15, minStock: 8, price: 150000 },
      { id: "inv-4", productId: "prod-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-M-NG", size: "M", color: "Negro", stock: 2, minStock: 8, price: 150000 },
      { id: "inv-5", productId: "prod-3", productName: "Camisa Oxford Clásica", sku: "CMS-OXF-L-BLN", size: "L", color: "Blanco", stock: 22, minStock: 6, price: 120000 },
      { id: "inv-6", productId: "prod-4", productName: "Camiseta Pima Básica", sku: "CMT-PIM-M-GRS", size: "M", color: "Gris Jaspe", stock: 0, minStock: 15, price: 65000 }
    ];
  }
};

export const getLowStock = async (): Promise<InventoryItem[]> => {
  try {
    const response = await api.get<InventoryItem[]>('/inventory/low-stock');
    return response.data;
  } catch (error) {
    console.warn("API getLowStock falló. Filtrando desde Mock local:", error);
    const mockInventory = [
      { id: "inv-1", productId: "prod-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-M-AZL", size: "M", color: "Azul Claro", stock: 5, minStock: 10, price: 180000 },
      { id: "inv-2", productId: "prod-1", productName: "Chaqueta Over-Size Denim", sku: "CHQ-DEN-L-AZL", size: "L", color: "Azul Claro", stock: 0, minStock: 5, price: 180000 },
      { id: "inv-3", productId: "prod-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-S-NG", size: "S", color: "Negro", stock: 15, minStock: 8, price: 150000 },
      { id: "inv-4", productId: "prod-2", productName: "Jean Slim Fit Raw", sku: "JN-RAW-M-NG", size: "M", color: "Negro", stock: 2, minStock: 8, price: 150000 },
      { id: "inv-5", productId: "prod-3", productName: "Camisa Oxford Clásica", sku: "CMS-OXF-L-BLN", size: "L", color: "Blanco", stock: 22, minStock: 6, price: 120000 },
      { id: "inv-6", productId: "prod-4", productName: "Camiseta Pima Básica", sku: "CMT-PIM-M-GRS", size: "M", color: "Gris Jaspe", stock: 0, minStock: 15, price: 65000 }
    ];
    return mockInventory.filter(item => item.stock <= item.minStock);
  }
};

export const adjustStock = async (data: AdjustStockRequest): Promise<InventoryItem> => {
  try {
    const response = await api.post<InventoryItem>('/inventory/adjust', data);
    return response.data;
  } catch (error) {
    console.warn("API adjustStock falló. Simulando ajuste en Mock:", error);
    // Simular retorno
    return {
      id: data.inventoryId,
      productId: "prod-1",
      productName: "Ajuste manual de Prenda",
      sku: "SKU-AJUSTADO",
      size: "Única",
      color: "Predeterminado",
      stock: data.quantity,
      minStock: 5,
      price: 0
    };
  }
};
