import React from 'react';

const Categories = ({ setSelectedCategory }) => {
  const categories = [
    { name: 'Hammasi', icon: '✨', count: 'Barchasi' },
    { name: 'Audio', icon: '🎧', count: '12 ta mahsulot' },
    { name: 'Smart Gadjets', icon: '⌚', count: '45 ta mahsulot' },
    { name: 'Computers', icon: '💻', count: '8 ta mahsulot' }
  ];

  return (
    <section style={{ padding: '80px 0' }}>
      <div className="container">
        <h2 className="outfit reveal" style={{ fontSize: '2rem', marginBottom: '2.5rem', textAlign: 'center' }}>
          Kategoriyalar
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          {categories.map((cat, i) => (
            <div key={i} className={`glass reveal stagger-${(i % 4) + 1}`} style={{
              padding: '2rem',
              borderRadius: '24px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            onClick={() => {
              setSelectedCategory(cat.name);
              document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.background = 'hsl(var(--primary) / 0.15)';
              e.currentTarget.style.borderColor = 'hsl(var(--primary) / 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.background = 'var(--glass)';
              e.currentTarget.style.borderColor = 'var(--glass-border)';
            }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{cat.icon}</div>
              <h3 className="outfit" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{cat.name}</h3>
              <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.8rem' }}>{cat.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
