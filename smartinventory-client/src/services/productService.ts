import api from './api';

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  categoryId: string;
  categoryName?: string;
  imageUrl?: string;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  size: string;
  color: string;
  price: number;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  price: number;
  categoryId: string;
}

export interface CreateVariantRequest {
  productId: string;
  size: string;
  color: string;
  sku: string;
  price: number;
}

export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<Product[]>('/products');
    return response.data;
  } catch (error) {
    console.warn("API getProducts falló. Usando Mock:", error);
    return [
      { id: "prod-1", name: "Chaqueta Over-Size Denim", description: "Chaqueta denim estilo retro de horma holgada con botones metálicos.", price: 180000, categoryId: "cat-1", categoryName: "Chaquetas" },
      { id: "prod-2", name: "Jean Slim Fit Raw", description: "Jeans semi-ajustados de mezclilla sin lavar, ideales para uso diario.", price: 150000, categoryId: "cat-2", categoryName: "Jeans" },
      { id: "prod-3", name: "Camisa Oxford Clásica", description: "Camisa manga larga de tela Oxford con cuello abotonado tradicional.", price: 120000, categoryId: "cat-3", categoryName: "Camisas" },
      { id: "prod-4", name: "Camiseta Pima Básica", description: "Camiseta cuello redondo confeccionada en algodón pima peruano ultra suave.", price: 65000, categoryId: "cat-4", categoryName: "Camisetas" }
    ];
  }
};

export const createProduct = async (data: CreateProductRequest): Promise<Product> => {
  try {
    const response = await api.post<Product>('/products', data);
    return response.data;
  } catch (error) {
    console.warn("API createProduct falló. Simulando creación en Mock:", error);
    return {
      id: `prod-${Math.floor(Math.random() * 1000)}`,
      name: data.name,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId
    };
  }
};

export const searchVariants = async (query: string): Promise<ProductVariant[]> => {
  try {
    const response = await api.get<ProductVariant[]>('/products/variants/search', { params: { query } });
    return response.data;
  } catch (error) {
    console.warn("API searchVariants falló. Usando Mock:", error);
    return [
      { id: "var-1", productId: "prod-1", sku: "CHQ-DEN-M-AZL", size: "M", color: "Azul Claro", price: 180000 },
      { id: "var-2", productId: "prod-1", sku: "CHQ-DEN-L-AZL", size: "L", color: "Azul Claro", price: 180000 }
    ];
  }
};

export const createVariant = async (data: CreateVariantRequest): Promise<ProductVariant> => {
  try {
    const response = await api.post<ProductVariant>('/products/variants', data);
    return response.data;
  } catch (error) {
    console.warn("API createVariant falló. Simulando creación en Mock:", error);
    return {
      id: `var-${Math.floor(Math.random() * 1000)}`,
      productId: data.productId,
      sku: data.sku,
      size: data.size,
      color: data.color,
      price: data.price
    };
  }
};
