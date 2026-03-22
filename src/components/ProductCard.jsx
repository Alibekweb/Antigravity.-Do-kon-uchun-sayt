import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="glass animate-fade" style={{
      borderRadius: '24px',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem',
      transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        width: '100%',
        height: '240px',
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'hsl(var(--bg-dark))'
      }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
      </div>

      <div>
        <h3 className="outfit" style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.4rem' }}>{product.name}</h3>
        <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem', marginBottom: '1rem' }}>{product.description}</p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span className="outfit" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'hsl(var(--primary))' }}>
            ${product.price}
          </span>
          <button 
            onClick={() => addToCart(product)}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              background: 'hsl(var(--primary))',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 20px hsl(var(--primary) / 0.3)'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
