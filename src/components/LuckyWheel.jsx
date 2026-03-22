import React, { useState, useEffect } from 'react';

const LuckyWheel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [result, setResult] = useState(null);

  // Balanced for MAXIMUM Profitability (10/14 = 71% Loss rate)
  const prizes = [
    { text: 'MAXSUS SOVRIN 👑', color: '#ff4b2b', win: true },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#111', win: false },
    { text: '20% CHEGIRMA 🎫', color: '#ffafbd', win: true },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#111', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false },
    { text: '10% CHEGIRMA 🎫', color: '#2193b0', win: true },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#111', win: false },
    { text: '20% CHEGIRMA 🎫', color: '#ffafbd', win: true },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#111', win: false },
    { text: 'OMAD KELUR! ☘️', color: '#1a1a1a', win: false }
  ];

  useEffect(() => {
    const lastPlayed = localStorage.getItem('lastPlayedDate');
    const today = new Date().toDateString();
    if (lastPlayed === today) {
      setHasPlayed(true);
    }
  }, []);

  const spinWheel = () => {
    if (hasPlayed || isSpinning) return;

    setIsSpinning(true);
    const randomExtraDegrees = Math.floor(Math.random() * 360) + 2160; // 6+ full turns
    const newRotation = rotation + randomExtraDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setHasPlayed(true);
      localStorage.setItem('lastPlayedDate', new Date().toDateString());
      
      const segmentAngle = 360 / prizes.length;
      const normalizedAngle = (newRotation % 360);
      const winningIndex = Math.floor((360 - (normalizedAngle)) / segmentAngle) % prizes.length;
      setResult(prizes[winningIndex].text);
    }, 5000);
  };

  return (
    <>
      <div className="floating-game-btn" onClick={() => setIsOpen(true)}>
        <span style={{ fontSize: '1.8rem' }}>🎁</span>
      </div>

      {isOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(15px)',
          zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setIsOpen(false)}>
          
          <div className="glass" style={{
            padding: '3rem', borderRadius: '40px', textAlign: 'center',
            maxWidth: '550px', width: '95%', position: 'relative',
            border: '1px solid hsl(var(--primary) / 0.4)',
            boxShadow: '0 0 100px rgba(0,0,0,0.8)'
          }} onClick={(e) => e.stopPropagation()}>
            
            <button onClick={() => setIsOpen(false)} style={{
              position: 'absolute', top: '25px', right: '30px', fontSize: '2rem', color: 'white', opacity: 0.6
            }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.6}>&times;</button>

            <h2 className="outfit" style={{ marginBottom: '0.5rem', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px' }}>
              OMAD <span style={{ color: 'hsl(var(--primary))' }}>G'ILDIRAGI</span>
            </h2>
            <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '2.5rem', fontSize: '1rem' }}>
              Har kuni 1 imkoniyat! Bugun sizning kuningizmi?
            </p>

            <div style={{ position: 'relative', margin: '0 auto', width: '340px', height: '340px' }}>
              <div 
                className="wheel-container" 
                style={{ transform: `rotate(${rotation}deg)`, width: '100%', height: '100%' }}
              >
                {prizes.map((prize, idx) => {
                  const angle = 360 / prizes.length;
                  return (
                    <div key={idx} style={{
                      position: 'absolute',
                      top: 0, left: 0, width: '100%', height: '100%',
                      transform: `rotate(${idx * angle}angle)`, // This is a trick, using template strings below
                      clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos((idx * angle - 90) * Math.PI / 180)}% ${50 + 50 * Math.sin((idx * angle - 90) * Math.PI / 180)}%, ${50 + 50 * Math.cos(((idx + 1) * angle - 90) * Math.PI / 180)}% ${50 + 50 * Math.sin(((idx + 1) * angle - 90) * Math.PI / 180)}%)`,
                      backgroundColor: prize.color,
                      transform: `rotate(${idx * angle}deg)`
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: '50%', left: '50%',
                        transform: `translate(-50%, -50%) rotate(${angle / 2}deg) translateY(-110px)`,
                        textAlign: 'center',
                        width: '100px',
                        fontSize: '0.6rem',
                        fontWeight: 900,
                        color: prize.win ? 'white' : 'rgba(255,255,255,0.2)',
                        textTransform: 'uppercase'
                      }}>
                        {prize.text}
                      </div>
                    </div>
                  );
                })}
                <div className="wheel-center-dot"></div>
              </div>
              
              {/* Pointer */}
              <div style={{
                position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)',
                width: '0', height: '0', borderLeft: '15px solid transparent',
                borderRight: '15px solid transparent', borderTop: '30px solid hsl(var(--primary))',
                zIndex: 20, filter: 'drop-shadow(0 0 10px hsl(var(--primary)))'
              }}></div>
            </div>

            <button 
              className="btn-hover"
              onClick={spinWheel}
              disabled={hasPlayed || isSpinning}
              style={{
                marginTop: '3rem', padding: '1.2rem 4rem',
                background: hasPlayed ? '#333' : 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
                color: 'white', borderRadius: '50px', fontWeight: 900,
                fontSize: '1.3rem', cursor: hasPlayed ? 'default' : 'pointer',
                boxShadow: hasPlayed ? 'none' : '0 10px 40px hsl(var(--primary) / 0.4)'
              }}
            >
              {isSpinning ? 'AYLANMOQDA...' : hasPlayed ? 'BUGUN O\'YNADINGIZ' : 'HOZIR O\'YNASH!'}
            </button>

            {result && (
              <div className="animate-fade" style={{ marginTop: '2.5rem' }}>
                <h3 className="outfit" style={{ 
                  color: !prizes.find(p => p.text === result).win ? '#666' : 'hsl(var(--primary))', 
                  fontSize: '1.8rem', fontWeight: 900 
                }}>
                  {!prizes.find(p => p.text === result).win ? 'Omad kelmadi! ☘️' : 'TABRIKLAYMIZ! 🎉'}
                </h3>
                <p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{result}</p>
                {prizes.find(p => p.text === result).win && 
                  <p style={{ fontSize: '0.9rem', opacity: 0.6, marginTop: '0.5rem' }}>
                    Sizning maxsus kodingiz: <strong>LUCKY2026</strong>
                  </p>
                }
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default LuckyWheel;
