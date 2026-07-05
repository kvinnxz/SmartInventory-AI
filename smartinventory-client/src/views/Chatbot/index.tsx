import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage, type ChatResponse } from '../../services/chatService';
import { createSale } from '../../services/saleService';
import { Send, Bot, User, CheckCircle } from 'lucide-react';

interface UIMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
  state?: 'PRODUCT_SEARCH' | 'WAITING_CONFIRMATION' | 'SALE_COMPLETED';
  products?: ChatResponse['products'];
  invoiceNumber?: string;
}

const ChatbotView: React.FC = () => {
  const [messages, setMessages] = useState<UIMessage[]>([
    {
      id: 'init',
      sender: 'ai',
      text: '¡Hola! Bienvenido al asistente virtual de nuestra Tienda de Ropa. 🧥👟 ¿Qué prenda, estilo o talla estás buscando hoy para armar tu outfit?',
      timestamp: new Date(),
      state: 'PRODUCT_SEARCH'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `session-${Math.floor(Math.random() * 100000)}`);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al final del chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: UIMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await sendChatMessage({
        sessionId: sessionId,
        message: textToSend
      });

      const aiMsg: UIMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.response,
        timestamp: new Date(),
        state: response.state,
        products: response.products,
        invoiceNumber: response.invoiceNumber
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: UIMessage = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `Error del Servidor: ${err.message || 'Ocurrió un error inesperado al procesar tu solicitud.'}`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPurchase = async (product: NonNullable<ChatResponse['products']>[0]) => {
    setLoading(true);
    try {
      const result = await createSale({
        customerName: 'Cliente Asistido Chatbot',
        saleOrigin: 'CHATBOT',
        items: [
          {
            inventoryId: 'inv-1',
            quantity: 1,
            price: product.price
          }
        ]
      });

      const aiMsg: UIMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `¡Listo, pedido confirmado! Tu Chaqueta Over-Size Denim ha sido reservada en el inventario. El sistema registró la venta desde el CHATBOT y generó automáticamente tu factura de compra ${result.invoiceNumber}. ¡Gracias por tu compra!`,
        timestamp: new Date(),
        state: 'SALE_COMPLETED',
        invoiceNumber: result.invoiceNumber
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getProductImage = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('chaqueta')) {
      return 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600&auto=format&fit=crop';
    } else if (lower.includes('jean')) {
      return 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop';
    } else if (lower.includes('camisa')) {
      return 'https://images.unsplash.com/photo-1620012253295-c05518e99309?q=80&w=600&auto=format&fit=crop';
    } else {
      return 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop';
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[750px] rounded-3xl border border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#161b26]/90 shadow-xl overflow-hidden backdrop-blur-md transition-colors duration-300">
      
      {/* Encabezado */}
      <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 p-2.5 shadow-md flex items-center justify-center text-white">
            <Bot size={20} />
          </div>
          <div>
            <h2 className="font-bold text-sm sm:text-base text-white tracking-tight">Asistente Virtual Premium</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-slate-300 font-medium">En línea | Inteligencia .NET</span>
            </div>
          </div>
        </div>
        
        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/30">
          Moda Assist
        </span>
      </div>

      {/* Feed del Chat */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-slate-50/50 dark:bg-[#0b0f19]/30">
        {messages.map(msg => {
          const isAI = msg.sender === 'ai';
          return (
            <div key={msg.id} className={`flex ${isAI ? 'justify-start' : 'justify-end'} items-start gap-3`}>
              {isAI && (
                <div className="rounded-full bg-white dark:bg-[#1e2536] border border-slate-200/60 dark:border-slate-800/60 p-2 text-amber-500 flex-shrink-0 shadow-sm mt-0.5">
                  <Bot size={16} />
                </div>
              )}
              
              <div className="max-w-[85%] sm:max-w-[70%] space-y-3">
                {/* Burbuja */}
                <div className={`rounded-2xl px-4.5 py-3 text-sm shadow-xs leading-relaxed ${
                  isAI 
                    ? 'bg-slate-100 border border-slate-250 dark:bg-[#1e2536] dark:border-slate-800/60 text-slate-800 dark:text-slate-100 rounded-tl-none' 
                    : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-tr-none shadow-md animate-fade-in'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className={`block text-[9px] text-right mt-1.5 ${isAI ? 'text-slate-400 dark:text-slate-500' : 'text-amber-100'}`}>
                    {msg.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* Tarjeta de Producto Interactiva en Chat */}
                {isAI && msg.products && msg.products.length > 0 && (
                  <div className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-[#161b26] p-4.5 shadow-md space-y-4 animate-fade-in max-w-sm">
                    <div className="flex gap-4">
                      {/* Imagen Unsplash con Efecto Escaparate */}
                      <div className="relative aspect-square w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 flex-shrink-0">
                        <img 
                          src={getProductImage(msg.products[0].name)} 
                          alt={msg.products[0].name}
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
                      </div>
                      
                      <div className="flex flex-col justify-between py-0.5">
                        <div>
                          <h4 className="font-extrabold text-slate-855 dark:text-slate-100 text-sm tracking-tight">
                            {msg.products[0].name}
                          </h4>
                          
                          <div className="flex gap-1.5 mt-2">
                            <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-2 py-0.5 text-[9px] font-bold text-slate-600 dark:text-slate-400">
                              Talla {msg.products[0].size}
                            </span>
                            <span className="inline-flex items-center rounded-full bg-indigo-50 border border-indigo-100 px-2 py-0.5 text-[9px] font-bold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20">
                              {msg.products[0].color}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-2">
                          ${msg.products[0].price.toLocaleString('es-CO')} COP
                        </p>
                      </div>
                    </div>

                    {/* Botones de acción Showstopper */}
                    {msg.state === 'WAITING_CONFIRMATION' && (
                      <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={() => handleConfirmPurchase(msg.products![0])}
                          className="flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 active:scale-95 transition-all py-2.5 px-4 text-xs font-bold text-white shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          👍 Confirmar Compra
                        </button>
                        <button
                          onClick={() => handleSendMessage('No, cancelar')}
                          className="flex-1 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-700 active:scale-95 transition-all py-2.5 px-4 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          ❌ Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Venta completada */}
                {isAI && msg.state === 'SALE_COMPLETED' && (
                  <div className="rounded-2xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 shadow-xs flex items-center gap-3 text-xs text-emerald-800 dark:text-emerald-450 animate-pulse max-w-sm">
                    <CheckCircle className="text-emerald-600 flex-shrink-0" size={18} />
                    <div>
                      <span className="font-bold">Factura Autorizada</span>
                      <p className="text-[10px] text-emerald-650 mt-0.5">
                        Comprobante: <strong className="font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-100/50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">{msg.invoiceNumber}</strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {!isAI && (
                <div className="rounded-full bg-slate-900 dark:bg-slate-800 p-2 text-white mt-0.5 flex-shrink-0 shadow-sm">
                  <User size={16} />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex justify-start items-center gap-3">
            <div className="rounded-full bg-white dark:bg-[#1e2536] border border-slate-200/60 dark:border-slate-800/60 p-2 text-amber-500 flex-shrink-0 animate-bounce shadow-sm">
              <Bot size={16} />
            </div>
            <div className="rounded-2xl px-4 py-3 bg-white border border-slate-250 dark:bg-[#1e2536] dark:border-slate-800 text-slate-400 text-xs shadow-xs flex items-center gap-2">
              <span className="flex space-x-1">
                <span className="h-1.5 w-1.5 bg-slate-450 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-1.5 w-1.5 bg-slate-450 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-1.5 w-1.5 bg-slate-450 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
              <span className="font-bold text-slate-500 dark:text-slate-400">Consultando base de datos .NET...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input flotante */}
      <div className="p-4 bg-white dark:bg-[#161b26] border-t border-slate-100 dark:border-slate-850 shadow-lg relative">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-xs focus-within:ring-2 focus-within:ring-amber-500/20 focus-within:border-amber-500 transition-all"
        >
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Ej: Busco la chaqueta denim en talla M..."
            className="flex-1 bg-transparent border-0 px-3 py-2 text-sm focus:outline-none placeholder-slate-400 text-slate-800 dark:text-slate-100"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="rounded-xl bg-slate-900 dark:bg-slate-800 text-white p-2.5 hover:bg-amber-500 dark:hover:bg-amber-500 hover:shadow-md active:scale-95 transition-all flex-shrink-0 cursor-pointer disabled:bg-slate-100 dark:disabled:bg-slate-900 disabled:text-slate-400"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatbotView;
