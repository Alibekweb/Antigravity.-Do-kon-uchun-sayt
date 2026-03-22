import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Categories from './components/Categories';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Toast from './components/Toast';
import LuckyWheel from './components/LuckyWheel';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hammasi');
  const [toast, setToast] = useState({ message: '', isVisible: false });

  // Scroll Reveal Observer
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [searchTerm, selectedCategory]); // Re-observe when list changes

  const showToast = (message) => {
    setToast({ message, isVisible: true });
    setTimeout(() => setToast({ message: '', isVisible: false }), 3000);
  };

  const addToCart = (product) => {
    const existingIndex = cartItems.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      const newItems = [...cartItems];
      newItems[existingIndex].quantity = (newItems[existingIndex].quantity || 1) + 1;
      setCartItems(newItems);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    showToast(`${product.name} savatchaga qo'shildi!`);
  };

  const removeFromCart = (index) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
  };

  const updateQuantity = (index, delta) => {
    const newItems = [...cartItems];
    const newQty = (newItems[index].quantity || 1) + delta;
    if (newQty > 0) {
      newItems[index].quantity = newQty;
      setCartItems(newItems);
    }
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  return (
    <div className="App">
      <Navbar 
        cartCount={cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)} 
        toggleCart={toggleCart} 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <main>
        <Hero />
        <Categories setSelectedCategory={setSelectedCategory} />
        <ProductList 
          addToCart={addToCart} 
          searchTerm={searchTerm} 
          selectedCategory={selectedCategory} 
        />
        <Testimonials />
        <Newsletter />
      </main>
      <Cart 
        isOpen={isCartOpen} 
        closeCart={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        removeFromCart={removeFromCart} 
        updateQuantity={updateQuantity}
      />
      <Footer />
      <LuckyWheel />
      <Toast message={toast.message} isVisible={toast.isVisible} />
    </div>
  )
}

export default App
