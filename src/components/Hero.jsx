import React from 'react';

const Hero = () => {
  return (
    <section className="animate-fade" style={{
      paddingTop: '160px',
      paddingBottom: '100px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        <h1 className="outfit" style={{
          fontSize: 'clamp(3rem, 8vw, 6rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          letterSpacing: '-0.02em'
        }}>
          Kelajakning <br />
          <span style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Sifatli Do'koni</span>
        </h1>
        
        <p style={{
          fontSize: '1.2rem',
          color: 'hsl(var(--text-muted))',
          maxWidth: '600px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6
        }}>
          Bizning do'konimizda siz faqat eng sara va yuqori texnologiyali mahsulotlarni topishingiz mumkin. Har bir buyurtma mukammal xizmat bilan kafolatlanadi.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button style={{
            padding: '1rem 2.5rem',
            background: 'hsl(var(--primary))',
            color: 'white',
            borderRadius: '50px',
            fontSize: '1rem',
            fontWeight: 600,
            boxShadow: '0 10px 30px hsl(var(--primary) / 0.3)'
          }}>
            Hozir Xarid Qilish
          </button>
          <button className="glass" style={{
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            fontSize: '1rem',
            fontWeight: 600
          }}>
            Kolleksiyani Ko'rish
          </button>
        </div>
      </div>

      {/* Decorative Blur Elements */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '20%',
        width: '400px',
        height: '400px',
        background: 'hsl(var(--primary) / 0.15)',
        filter: 'blur(100px)',
        zIndex: -1,
        borderRadius: '50%'
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '15%',
        width: '300px',
        height: '300px',
        background: 'hsl(var(--accent) / 0.15)',
        filter: 'blur(100px)',
        zIndex: -1,
        borderRadius: '50%'
      }}></div>
    </section>
  );
};

export default Hero;
