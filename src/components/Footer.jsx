import React from 'react';

const Footer = () => {
  return (
    <footer className="glass" style={{
      padding: '4rem 0 2rem',
      marginTop: '4rem',
      borderTop: '1px solid var(--glass-border)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <div className="outfit" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem', background: 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent)))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              PREMIUM SHOP
            </div>
            <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Biz faqat eng yaxshi va ultra-zamonaviy texnologiyalarni taqdim etamiz. Sifat - bizning ustunligimizdir.
            </p>
          </div>
          
          <div>
            <h4 className="outfit" style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Bo'limlar</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>
              <li><a href="#">Bosh Sahifa</a></li>
              <li><a href="#products">Katalog</a></li>
              <li><a href="#">Chegirmalar</a></li>
            </ul>
          </div>

          <div>
            <h4 className="outfit" style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Bog'lanish</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>
              <li>Email: info@premium.uz</li>
              <li>Tel: +998 71 123 45 67</li>
              <li>Manzil: Toshkent sh., AMIR TEMUR ko'chasi</li>
            </ul>
          </div>
        </div>

        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--glass-border)',
          textAlign: 'center',
          color: 'hsl(var(--text-muted))',
          fontSize: '0.8rem'
        }}>
          &copy; 2026 PREMIUM SHOP. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
