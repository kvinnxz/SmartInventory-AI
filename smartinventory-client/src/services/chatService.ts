import api from './api';
import axios from 'axios';

// Contrato de lo que el Frontend le envía a .NET
export interface ChatMessageRequest {
  sessionId: string;
  message: string;
}

// Contrato de lo que .NET le responde al Frontend
export interface ChatResponse {
  response: string;
  state: 'PRODUCT_SEARCH' | 'WAITING_CONFIRMATION' | 'SALE_COMPLETED';
  invoiceNumber?: string;
  saleOrigin?: string;
  products?: Array<{
    id: string;
    name: string;
    price: number;
    size: string;
    color: string;
    imagePlaceholder: string;
  }>;
}

export const sendChatMessage = async (data: ChatMessageRequest): Promise<ChatResponse> => {
  try {
    const response = await api.post<ChatResponse>('/chat/message', data);
    return response.data;
  } catch (error: any) {
    // Si el backend responde con un error de Axios
    if (axios.isAxiosError(error) && error.response) {
      const errorData = error.response.data;
      // Capturar la excepción BadRequest { message: exception.Message }
      if (errorData && typeof errorData.message === 'string') {
        throw new Error(errorData.message);
      }
    }
    
    // Si es un error de conexión u otro, y queremos permitir pruebas locales sin backend,
    // caemos en el Mock Conversacional para desarrollo en paralelo
    console.warn("API Chat falló o no está disponible. Usando Mock Conversacional:", error);
    
    await new Promise(resolve => setTimeout(resolve, 800)); // Delay simulado

    const msg = data.message.toLowerCase();

    // 1. Simulación del estado: Venta Completada (SALE_COMPLETED)
    if (msg.includes('sí') || msg.includes('confirma') || msg.includes('comprar') || msg.includes('pagar')) {
      return {
        response: "¡Listo, pedido confirmado! Tus prendas han sido reservadas en el inventario. El sistema registró la venta desde el CHATBOT y generó automáticamente tu factura de compra FAC-000001. ¡Gracias por tu compra!",
        state: "SALE_COMPLETED",
        invoiceNumber: "FAC-000001",
        saleOrigin: "CHATBOT"
      };
    }

    // 2. Simulación del estado: Esperando Confirmación (WAITING_CONFIRMATION)
    if (msg.includes('chaqueta') || msg.includes('jean') || msg.includes('camisa') || msg.includes('precio') || msg.includes('talla')) {
      return {
        response: "Encontré la 'Chaqueta Over-Size Denim' en nuestro catálogo. Tenemos disponibilidad en Talla M, color Azul Claro (quedan 5 unidades en stock). El precio total con el IVA incluido es de $180.000 COP. ¿Deseas confirmar la compra e iniciar el despacho?",
        state: "WAITING_CONFIRMATION",
        products: [
          {
            id: "prod-001",
            name: "Chaqueta Over-Size Denim",
            price: 180000,
            size: "M",
            color: "Azul Claro",
            imagePlaceholder: "🧥"
          }
        ]
      };
    }

    // 3. Simulación del estado por defecto: Buscando Producto (PRODUCT_SEARCH)
    return {
      response: "¡Hola! Bienvenido al asistente virtual de nuestra Tienda de Ropa. 🧥👟 ¿Qué prenda, estilo o talla estás buscando hoy para armar tu outfit?",
      state: "PRODUCT_SEARCH"
    };
  }
};