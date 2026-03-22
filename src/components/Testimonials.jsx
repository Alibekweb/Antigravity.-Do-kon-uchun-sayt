import React from 'react';

const Testimonials = () => {
  const reviews = [
    { name: 'Ali Valiyev', text: 'Eng yaxshi sifat va tez yetkazib berish! Juda mamnunman.', stars: '⭐⭐⭐⭐⭐' },
    { name: 'Zaynab Karimova', text: 'Dizayn va xizmat darajasi juda yuqori. Tavsiya qilaman.', stars: '⭐⭐⭐⭐⭐' },
    { name: 'Jahongir Ortiqov', text: 'Mahsulotlar aynan rasmdagidek. Premium shop - haqiqiy sifat!', stars: '⭐⭐⭐⭐' }
  ];

  return (
    <section className="glass" style={{ padding: '80px 0', margin: '4rem 0', borderRadius: '40px' }}>
      <div className="container">
        <h2 className="outfit reveal" style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>Mijozlarimiz Fikri</h2>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          justifyContent: 'center'
        }}>
          {reviews.map((rev, i) => (
            <div key={i} className="reveal" style={{
              flex: '1',
              minWidth: '280px',
              maxWidth: '350px',
              padding: '2rem',
              background: 'hsl(var(--bg-dark))',
              borderRadius: '20px',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ marginBottom: '1rem' }}>{rev.stars}</div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'hsl(var(--text-muted))' }}>"{rev.text}"</p>
              <h4 className="outfit" style={{ fontWeight: 700 }}>{rev.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
