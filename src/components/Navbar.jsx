import React, { useState } from 'react';

const Navbar = ({ cartCount, toggleCart, searchTerm, setSearchTerm }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Bosh Sahifa', icon: '🏠', link: '#' },
    { name: 'Katalog', icon: '🛍️', link: '#products' },
    { name: 'Kategoriyalar', icon: '📂', link: '#categories' },
    { name: 'Mijozlar Fikri', icon: '⭐', link: '#testimonials' },
    { name: 'Biz haqimizda', icon: 'ℹ️', link: '#' }
  ];

  const handleMobileLinkClick = (link) => {
    setIsMobileMenuOpen(false);
    if (link.startsWith('#')) {
      const el = document.querySelector(link);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="navbar-solid" style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        padding: '0.8rem 0'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div className="logo outfit" style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            background: 'linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent)))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            minWidth: '200px'
          }}>
            PREMIUM <span style={{ fontWeight: 400 }}>SHOP</span>
          </div>

          {/* Desktop Search */}
          <div className="desktop-search" style={{
            flex: 1,
            maxWidth: '450px',
            margin: '0 2rem',
            position: 'relative'
          }}>
            <input 
              type="text" 
              placeholder="Qidiruv..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1rem 0.7rem 2.8rem',
                borderRadius: '50px',
                background: '#1a1a1a',
                border: '1px solid hsl(var(--primary) / 0.2)',
                color: 'white',
                outline: 'none'
              }}
            />
            <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }}>🔍</span>
          </div>

          {/* Desktop Links */}
          <div className="desktop-links" style={{
            display: 'flex',
            gap: '1.5rem'
          }}>
            {menuItems.map((item, idx) => (
              <a key={idx} href={item.link} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'hsl(var(--text-muted))',
                transition: '0.3s'
              }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                 onMouseLeave={(e) => e.currentTarget.style.color = 'hsl(var(--text-muted))'}>
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, marginTop: '2px' }}>{item.name}</span>
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginLeft: '2rem' }}>
            <div onClick={toggleCart} style={{
              position: 'relative',
              cursor: 'pointer',
              padding: '0.6rem',
              background: 'hsl(var(--primary) / 0.1)',
              borderRadius: '12px'
            }}>
              <span style={{ fontSize: '1.4rem' }}>🛒</span>
              {cartCount > 0 && <span style={{
                position: 'absolute', top: '-5px', right: '-5px',
                background: 'hsl(var(--accent))', color: 'white',
                width: '18px', height: '18px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.7rem', fontWeight: 800
              }}>{cartCount}</span>}
            </div>

            <div 
              className="hamburger" 
              onClick={() => setIsMobileMenuOpen(true)}
              style={{ display: 'none', cursor: 'pointer', fontSize: '1.5rem' }}
            >
              ☰
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-overlay animate-fade">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ position: 'absolute', top: '30px', right: '30px', fontSize: '2.5rem', color: 'white' }}
          >
            &times;
          </button>
          
          <div className="logo outfit" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
             PREMIUM SHOP
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
            {menuItems.map((item, idx) => (
              <a 
                key={idx} 
                href={item.link} 
                className="mobile-nav-link"
                onClick={() => handleMobileLinkClick(item.link)}
              >
                <span>{item.icon}</span>
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .desktop-links, .desktop-search { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
