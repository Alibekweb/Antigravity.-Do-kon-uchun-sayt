import React from 'react';

const Newsletter = () => {
  return (
    <section style={{ padding: '100px 0' }}>
      <div className="container">
        <div className="glass reveal" style={{
          padding: '4rem 2rem',
          borderRadius: '40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <h2 className="outfit" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Yangiliklardan xabardor bo'ling</h2>
          <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '2.5rem', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
            Yangi mahsulotlar va chegirmalar haqida birinchilardan bo'lib biling.
          </p>
          
          <div style={{
            display: 'flex',
            maxWidth: '500px',
            margin: '0 auto',
            gap: '0.5rem',
            background: 'hsl(var(--bg-dark))',
            padding: '0.5rem',
            borderRadius: '50px',
            border: '1px solid var(--glass-border)'
          }}>
            <input 
              type="email" 
              placeholder="Emailingizni kiriting" 
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                padding: '0 1.5rem',
                color: 'white',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
            <button style={{
              background: 'hsl(var(--primary))',
              color: 'white',
              padding: '0.8rem 2rem',
              borderRadius: '50px',
              fontWeight: 600,
              boxShadow: '0 5px 15px hsl(var(--primary) / 0.3)'
            }}>
              Obuna bo'lish
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
