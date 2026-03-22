import React from 'react';
import ProductCard from './ProductCard';

const products = [
  {
    id: 1,
    name: 'Pro Headphones X',
    price: 299,
    category: 'Audio',
    description: 'Kristaldek tiniq ovoz va premium qulaylik.',
    image: '/headphones.png'
  },
  {
    id: 2,
    name: 'Smart Watch Gen 5',
    price: 199,
    category: 'Smart Gadjets',
    description: 'Sizning sog\'ligingiz va vaqtingiz nazorati.',
    image: '/watch.png'
  },
  {
    id: 3,
    name: 'Laptop Elite Pro',
    price: 1299,
    category: 'Computers',
    description: 'Cheksiz quvvat va ultra-yuqori dizayn.',
    image: '/laptop.png'
  },
  {
    id: 4,
    name: 'Ultra Buds Pro',
    price: 150,
    category: 'Audio',
    description: 'Eng kichik hajmda eng katta ovoz.',
    image: '/headphones.png'
  }
];

const ProductList = ({ addToCart, searchTerm, selectedCategory }) => {
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Hammasi' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="products" style={{ padding: '80px 0' }}>
      <div className="container">
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 className="outfit reveal" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            {selectedCategory === 'Hammasi' ? 'Barcha Mahsulotlar' : `${selectedCategory}`}
          </h2>
          <div style={{
            width: '80px',
            height: '4px',
            background: 'hsl(var(--primary))',
            margin: '0 auto',
            borderRadius: '2px'
          }}></div>
        </div>

        {filteredProducts.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2.5rem'
          }}>
            {filteredProducts.map((product, i) => (
              <div key={product.id} className={`reveal stagger-${(i % 4) + 1}`}>
                <ProductCard product={product} addToCart={addToCart} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'hsl(var(--text-muted))' }}>
            Mahsulot topilmadi...
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductList;
