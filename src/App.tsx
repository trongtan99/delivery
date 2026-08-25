import React, { useState, useEffect } from 'react';
import { Product, CartItem, Order, Voucher, ProductVariant } from './types';
import { PRODUCTS, INITIAL_ORDERS } from './data/products';
import { FlutterAppShell, ViewMode, ActiveTab } from './components/FlutterAppShell';
import { HomeTab } from './components/HomeTab';
import { ProductsTab } from './components/ProductsTab';
import { OrdersTab } from './components/OrdersTab';
import { AccountTab } from './components/AccountTab';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AiConsultantModal } from './components/AiConsultantModal';
import { Check, ShoppingBag } from 'lucide-react';

export default function App() {
  // Products state
  const [products] = useState<Product[]>(PRODUCTS);

  // Cart state persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('pinewoods_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders state persisted in localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('pinewoods_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Navigation and UI state
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    return window.innerWidth < 768 ? 'mobile' : 'desktop';
  });

  // Modal states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>(null);

  // Voucher
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('pinewoods_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Persist orders
  useEffect(() => {
    try {
      localStorage.setItem('pinewoods_orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Add to cart handler
  const handleAddToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity: number = 1,
    e?: React.MouseEvent
  ) => {
    if (e) {
      e.stopPropagation();
    }

    const chosenVariant = variant || product.variants?.options[0];
    const cartItemId = `${product.id}-${chosenVariant?.id || 'default'}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            product,
            selectedVariant: chosenVariant,
            quantity,
          },
        ];
      }
    });

    showToast(`Đã thêm "${product.name}" vào giỏ hàng!`);
  };

  // Direct Buy Now handler
  const handleBuyNow = (
    product: Product,
    variant?: ProductVariant,
    quantity: number = 1
  ) => {
    handleAddToCart(product, variant, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  // Cart item quantity update
  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  // Remove from cart
  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Đã xóa sản phẩm khỏi giỏ hàng');
  };

  // On order created successfully
  const handleOrderCreated = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]); // clear cart
    setAppliedVoucher(null);
    setIsCheckoutOpen(false);
    setCompletedOrder(newOrder);
  };

  // Total items in cart
  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <FlutterAppShell
      viewMode={viewMode}
      onChangeViewMode={setViewMode}
      activeTab={activeTab}
      onChangeTab={setActiveTab}
      cartItemCount={totalCartCount}
      onOpenCart={() => setIsCartOpen(true)}
      onOpenConsultant={() => setIsConsultantOpen(true)}
      onOpenSearch={() => {
        setActiveTab('products');
      }}
    >
      {/* Tab Contents */}
      {activeTab === 'home' && (
        <HomeTab
          products={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={(p, e) => handleAddToCart(p, undefined, 1, e)}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            setActiveTab('products');
          }}
          onOpenConsultant={() => setIsConsultantOpen(true)}
        />
      )}

      {activeTab === 'products' && (
        <ProductsTab
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onAddToCart={(p, e) => handleAddToCart(p, undefined, 1, e)}
        />
      )}

      {activeTab === 'orders' && (
        <OrdersTab
          orders={orders}
          activeTrackingOrderId={activeTrackingOrderId}
          onSelectProductById={(productId) => {
            const found = products.find((p) => p.id === productId);
            if (found) {
              setSelectedProduct(found);
            }
          }}
        />
      )}

      {activeTab === 'account' && (
        <AccountTab
          onOpenConsultant={() => setIsConsultantOpen(true)}
          orderCount={orders.length}
        />
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(prod, v, qty) => {
            handleAddToCart(prod, v, qty);
          }}
          onBuyNow={(prod, v, qty) => {
            handleBuyNow(prod, v, qty);
          }}
        />
      )}

      {/* Cart Drawer / Slide Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        appliedVoucher={appliedVoucher}
        onApplyVoucher={setAppliedVoucher}
        onProceedToCheckout={() => {
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        appliedVoucher={appliedVoucher}
        onOrderCreated={handleOrderCreated}
      />

      {/* Order Success & VietQR Modal */}
      {completedOrder && (
        <OrderSuccessModal
          order={completedOrder}
          onClose={() => setCompletedOrder(null)}
          onViewOrderTracking={(orderId) => {
            setActiveTrackingOrderId(orderId);
            setActiveTab('orders');
          }}
        />
      )}

      {/* Pine Woods AI Consultant Modal */}
      <AiConsultantModal
        isOpen={isConsultantOpen}
        onClose={() => setIsConsultantOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-stone-900/95 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold backdrop-blur-sm border border-stone-700 animate-slideUp">
          <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
            <Check className="w-3 h-3 stroke-[3]" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </FlutterAppShell>
  );
}
