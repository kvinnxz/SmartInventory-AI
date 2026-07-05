import api from './api';

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Size {
  id: string;
  name: string; // S, M, L, XL
}

export interface Color {
  id: string;
  name: string; // Azul Claro, Negro, Blanco, etc.
}

export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await api.get<Category[]>('/catalogs/product-categories');
    return response.data;
  } catch (error) {
    console.warn("API getCategories falló. Usando Mock:", error);
    return [
      { id: "cat-1", name: "Chaquetas", description: "Chaquetas y abrigos para todas las temporadas" },
      { id: "cat-2", name: "Jeans", description: "Pantalones de denim de horma premium" },
      { id: "cat-3", name: "Camisas", description: "Camisas casuales y formales" },
      { id: "cat-4", name: "Camisetas", description: "Básicos de algodón premium" }
    ];
  }
};

export const getSizes = async (): Promise<Size[]> => {
  try {
    const response = await api.get<Size[]>('/catalogs/sizes');
    return response.data;
  } catch (error) {
    console.warn("API getSizes falló. Usando Mock:", error);
    return [
      { id: "sz-s", name: "S" },
      { id: "sz-m", name: "M" },
      { id: "sz-l", name: "L" },
      { id: "sz-xl", name: "XL" }
    ];
  }
};

export const getColors = async (): Promise<Color[]> => {
  try {
    const response = await api.get<Color[]>('/catalogs/colors');
    return response.data;
  } catch (error) {
    console.warn("API getColors falló. Usando Mock:", error);
    return [
      { id: "col-1", name: "Azul Claro" },
      { id: "col-2", name: "Negro" },
      { id: "col-3", name: "Blanco" },
      { id: "col-4", name: "Rojo Vino" },
      { id: "col-5", name: "Gris Jaspe" }
    ];
  }
};
