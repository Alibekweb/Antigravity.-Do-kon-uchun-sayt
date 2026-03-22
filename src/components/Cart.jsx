import React from 'react';

const Cart = ({ isOpen, closeCart, cartItems, removeFromCart, updateQuantity }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(10px)',
      zIndex: 2000,
      display: isOpen ? 'block' : 'none',
      transition: 'opacity 0.3s ease'
    }} onClick={closeCart}>
      
      <div className="glass" style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 'min(100%, 450px)',
        height: '100%',
        padding: '2.5rem',
        animation: isOpen ? 'slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        borderLeft: '1px solid var(--glass-border)'
      }} onClick={(e) => e.stopPropagation()}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <h2 className="outfit" style={{ fontSize: '2rem', fontWeight: 800 }}>Savat</h2>
          <button onClick={closeCart} style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'hsl(var(--bg-dark))',
            color: 'white',
            fontSize: '1.2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>&times;</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '2rem', paddingRight: '0.5rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'hsl(var(--text-muted))', marginTop: '4rem' }}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', opacity: 0.3 }}>
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <p>Savatchangiz hozircha bo'sh</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {cartItems.map((item, index) => (
                <div key={index} className="animate-fade" style={{
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'center',
                  background: 'hsl(var(--bg-dark))',
                  padding: '1.2rem',
                  borderRadius: '24px',
                  border: '1px solid var(--glass-border)'
                }}>
                  <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <h4 className="outfit" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.name}</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'hsl(var(--primary))', fontWeight: 800, fontSize: '1.2rem' }}>${item.price}</span>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'hsl(var(--bg-card))', borderRadius: '50px', padding: '0.3rem 0.6rem' }}>
                        <button onClick={() => updateQuantity(index, -1)} style={{ width: '24px', height: '24px', color: 'white' }}>-</button>
                        <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity || 1}</span>
                        <button onClick={() => updateQuantity(index, 1)} style={{ width: '24px', height: '24px', color: 'white' }}>+</button>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(index)} style={{ color: '#ff4444', marginLeft: '0.5rem', opacity: 0.6 }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.6}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div style={{ background: 'hsl(var(--bg-card))', padding: '2rem', borderRadius: '30px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <span className="outfit" style={{ fontSize: '1.2rem', color: 'hsl(var(--text-muted))' }}>Umumiy summa:</span>
              <span className="outfit" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'hsl(var(--primary))' }}>${total}</span>
            </div>
            <button className="btn-hover" style={{
              width: '100%',
              padding: '1.2rem',
              background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
              color: 'white',
              borderRadius: '20px',
              fontSize: '1.1rem',
              fontWeight: 700,
              boxShadow: '0 10px 30px hsl(var(--primary) / 0.3)'
            }}>
              To'lovga O'tish
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
