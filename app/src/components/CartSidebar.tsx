import { useLang } from '@/context/LanguageContext';
import { X, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CartSidebarProps {
  onCheckout: () => void;
}

export function CartSidebar({ onCheckout }: CartSidebarProps) {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { tr } = useLang();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-neutral-950">{tr('Your cart', 'Tu carrito')}</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-neutral-400 hover:text-neutral-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-auto p-6">
          {items.length === 0 ? (
            <div className="text-center text-neutral-500 py-12">
              <p className="text-lg">{tr('Your cart is empty', 'Tu carrito está vacío')}</p>
              <p className="text-sm mt-2">{tr('Add some products to get started', 'Agrega productos para empezar')}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Column Headers */}
              <div className="flex text-xs text-neutral-500 uppercase tracking-wider border-b pb-2">
                <span className="flex-1">{tr('Product', 'Producto')}</span>
                <span className="w-20 text-right">Total</span>
              </div>

              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  {/* Product Image */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-neutral-900">{item.product.name}</h3>
                        <p className="text-sm text-neutral-500">{item.product.category.toUpperCase()}</p>
                      </div>
                      <span className="font-medium">${item.product.price.toFixed(2)}</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-neutral-500 uppercase">{tr('Quantity', 'Cantidad')}</span>
                        <div className="flex items-center bg-neutral-950 rounded">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-3 py-1 text-white hover:bg-neutral-800 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-white font-medium min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-3 py-1 text-white hover:bg-neutral-800 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-neutral-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-neutral-600">{tr('Estimated total', 'Total estimado')}</span>
              <span className="text-xl font-bold text-neutral-950">${totalPrice.toFixed(2)} USD</span>
            </div>
            <p className="text-xs text-neutral-500">
              {tr('Taxes and discounts calculated at checkout.', 'Impuestos y descuentos se calculan al pagar.')}
            </p>
            <button
              onClick={onCheckout}
              className="w-full bg-lion-red text-white py-4 rounded-lg font-medium hover:bg-lion-red-dark transition-colors"
            >
              {tr('CHECK OUT', 'IR A PAGAR')}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
