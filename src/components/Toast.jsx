import React from 'react';

const Toast = ({ message, isVisible }) => {
  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: `translateX(-50%) translateY(${isVisible ? '0' : '100px'})`,
      opacity: isVisible ? 1 : 0,
      background: 'hsl(var(--bg-card))',
      padding: '1rem 2rem',
      borderRadius: '50px',
      border: '1px solid var(--glass-border)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      zIndex: 3000,
      transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    }}>
      <div style={{
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: 'hsl(var(--primary))',
        boxShadow: '0 0 10px hsl(var(--primary))'
      }}></div>
      <span className="outfit" style={{ fontWeight: 600 }}>{message}</span>
    </div>
  );
};

export default Toast;
