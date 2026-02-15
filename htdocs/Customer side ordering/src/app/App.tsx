import { useState } from 'react';
import { QRScanner } from './components/QRScanner';
import { VendorSelection } from './components/VendorSelection';
import { MenuDisplay } from './components/MenuDisplay';
import { ShoppingCart } from './components/ShoppingCart';
import { OrderConfirmation } from './components/OrderConfirmation';
import { OrderTracking } from './components/OrderTracking';
import { AISearchResults } from './components/AISearchResults';
import { vendors } from './data/vendors';
import { Vendor, MenuItem, CartItem, Order } from './types';

type Screen =
  | 'qr-scanner'
  | 'vendor-selection'
  | 'menu'
  | 'cart'
  | 'ai-search'
  | 'checkout'
  | 'tracking';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('qr-scanner');
  const [tableNumber, setTableNumber] = useState<string>('');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ item: MenuItem; vendor: Vendor }>>([]);
  const [menu, setMenu] = useState<MenuItem[]>([]);

  // QR Scanner handlers
  const handleTableSet = (table: string) => {
    setTableNumber(table);
    setCurrentScreen('vendor-selection');
  };

  // Vendor selection handlers
  const handleSelectVendor = async (vendor: Vendor) => {
    setSelectedVendor(vendor);
    try {
      const response = await fetch(`http://localhost/api/get_menu.php?stall_id=${vendor.id}`);
      const menuData = await response.json();
      if (menuData.error) {
        console.error('API Error:', menuData.error);
        setMenu([]);
      } else if (Array.isArray(menuData)) {
        // Transform the data to match MenuItem interface
        const transformedMenu = menuData.map((item: any) => ({
          id: item.id.toString(),
          name: item.name,
          price: parseFloat(item.price),
          description: '', // API doesn't provide description
          tags: [] // API doesn't provide tags
        }));
        setMenu(transformedMenu);
      } else {
        console.error('Invalid menu data:', menuData);
        setMenu([]);
      }
    } catch (error) {
      console.error('Failed to fetch menu:', error);
      setMenu([]);
    }
    setCurrentScreen('menu');
  };

  const handleAISearch = async (query: string) => {
    setSearchQuery(query);
    const results = await performAISearch(query);
    setSearchResults(results);
    setCurrentScreen('ai-search');
  };

  // AI Search logic
  const performAISearch = async (query: string): Promise<Array<{ item: MenuItem; vendor: Vendor }>> => {
    const searchTerms = query.toLowerCase().split(' ');
    const results: Array<{ item: MenuItem; vendor: Vendor }> = [];

    // Load menus for all vendors
    for (const vendor of vendors) {
      try {
        const response = await fetch(`http://localhost/api/get_menu.php?stall_id=${vendor.id}`);
        const menuData = await response.json();

        if (Array.isArray(menuData)) {
          const transformedMenu = menuData.map((item: any) => ({
            id: item.id.toString(),
            name: item.name,
            price: parseFloat(item.price),
            description: '',
            tags: []
          }));

          // Search through the loaded menu
          transformedMenu.forEach((item) => {
            const itemText = `${item.name} ${item.description || ''} ${item.tags?.join(' ') || ''}`.toLowerCase();

            const matches = searchTerms.some((term) => itemText.includes(term));

            if (matches) {
              results.push({ item, vendor });
            }
          });
        }
      } catch (error) {
        console.error(`Failed to load menu for vendor ${vendor.id}:`, error);
      }
    }

    return results;
  };

  // Cart handlers
  const handleAddToCart = (item: MenuItem, vendor: Vendor) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.menuItem.id === item.id && cartItem.vendor.id === vendor.id
      );

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.menuItem.id === item.id && cartItem.vendor.id === vendor.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...prevCart, { menuItem: item, vendor, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, vendorId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((cartItem) =>
          cartItem.menuItem.id === itemId && cartItem.vendor.id === vendorId
            ? { ...cartItem, quantity: cartItem.quantity + delta }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0);
    });
  };

  const handleRemoveItem = (itemId: string, vendorId: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (cartItem) => !(cartItem.menuItem.id === itemId && cartItem.vendor.id === vendorId)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Navigation handlers
  const handleBackToVendors = () => {
    setSelectedVendor(null);
    setCurrentScreen('vendor-selection');
  };

  const handleViewCart = () => {
    setCurrentScreen('cart');
  };

  const handleBackFromCart = () => {
    if (selectedVendor) {
      setCurrentScreen('menu');
    } else {
      setCurrentScreen('vendor-selection');
    }
  };

  const handleCheckout = () => {
    setCurrentScreen('checkout');
  };

  const handleBackToCart = () => {
    setCurrentScreen('cart');
  };

  // Order confirmation
  const handleConfirmOrder = async (instructions: string) => {
    if (!selectedVendor) return;

    const items = cart.map(item => ({
      product_id: item.menuItem.id,
      quantity: item.quantity
    }));

    try {
      const response = await fetch('http://localhost/api/place_order.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stall_id: selectedVendor.id,
          table_number: tableNumber,
          items
        })
      });
      const result = await response.json();
      if (result.success) {
        const queueNumber = result.queue_number || `Q-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
        const total = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

        const order: Order = {
          id: result.order_id,
          queueNumber,
          tableNumber,
          items: cart,
          total,
          status: 'received',
          timestamp: new Date(),
          specialInstructions: instructions,
          estimatedTime: 15,
        };

        setCurrentOrder(order);
        setCart([]);
        setCurrentScreen('tracking');
      } else {
        alert('Failed to place order: ' + result.error);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Error placing order');
    }
  };

  // New order
  const handleNewOrder = () => {
    setCurrentOrder(null);
    setSelectedVendor(null);
    setCart([]);
    setCurrentScreen('vendor-selection');
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen">
      {currentScreen === 'qr-scanner' && <QRScanner onTableSet={handleTableSet} />}

      {currentScreen === 'vendor-selection' && (
        <VendorSelection
          vendors={vendors}
          tableNumber={tableNumber}
          onSelectVendor={handleSelectVendor}
          onAISearch={handleAISearch}
        />
      )}

      {currentScreen === 'menu' && selectedVendor && (
        <MenuDisplay
          vendor={selectedVendor}
          menu={menu}
          onAddToCart={handleAddToCart}
          onBack={handleBackToVendors}
          cartItemCount={cartItemCount}
          onViewCart={handleViewCart}
        />
      )}

      {currentScreen === 'ai-search' && (
        <AISearchResults
          query={searchQuery}
          results={searchResults}
          onAddToCart={handleAddToCart}
          onBack={handleBackToVendors}
        />
      )}

      {currentScreen === 'cart' && (
        <ShoppingCart
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onBack={handleBackFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {currentScreen === 'checkout' && (
        <OrderConfirmation
          items={cart}
          tableNumber={tableNumber}
          onBack={handleBackToCart}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      {currentScreen === 'tracking' && currentOrder && (
        <OrderTracking order={currentOrder} onNewOrder={handleNewOrder} />
      )}
    </div>
  );
}
