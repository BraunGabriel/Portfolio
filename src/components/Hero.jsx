import React, { useState } from 'react';
import gabeSprite from '../assets/gabe-pixel-fighter.png';

const CHARACTERS = [
  // THE DEV AND SKILLS
  { id: 'gabe', name: 'GABRIEL', color: '#ffd900', desc: 'THE DEV', sprite: gabeSprite, type: 'hero' },
  { id: 'react', name: 'HOOKS', color: '#ffd900', desc: 'UI NINJA', sprite: '/sprites/react-pixel.gif', type: 'hero' },
  { id: 'js', name: 'SCRIPT', color: '#ffd900', desc: 'LOGIC MASTER', sprite: '/sprites/js-pixel.gif', type: 'hero' },
  { id: 'css', name: 'STYLE', color: '#ffd900', desc: 'VISUAL MAGE', sprite: '/sprites/css-pixel.gif', type: 'hero' },
  { id: 'node', name: 'BACKEND', color: '#ffd900', desc: 'DATA TITAN', sprite: '/sprites/node-pixel.gif', type: 'hero' },

  // THE SOCIALS & CONTACTS
  { id: 'github', name: 'GITHUB', color: '#ffffff', desc: 'CODE_REPOSITORY', sprite: '/sprites/github-pixel.gif', type: 'social', url: 'https://github.com/yourname', cta: 'VIEW_REPOS [START]' },
  { id: 'discord', name: 'DISCORD', color: '#5865F2', desc: 'COMM_SPECIALIST', sprite: '/sprites/discord-pixel.gif', type: 'social', url: 'https://discordapp.com/users/YOUR_ID', cta: 'JOIN_SERVER [START]' },
  { id: 'linkedin', name: 'LINKED_IN', color: '#0077B5', desc: 'PROFESSIONAL_SCOUT', sprite: '/sprites/linkedin-pixel.gif', type: 'social', url: 'https://linkedin.com/in/yourname', cta: 'VIEW_PROFILE [START]' },
  { id: 'email', name: 'EMAIL', color: '#EA4335', desc: 'DIRECT_MESSENGER', sprite: '/sprites/email-pixel.gif', type: 'social', url: 'mailto:braung@mail.gvsu.edu', cta: 'SEND_MAIL [START]' },
];

export default function Hero() {
  const [hoveredChar, setHoveredChar] = useState(CHARACTERS[0]);
  const [selectedChar, setSelectedChar] = useState(null);
  const [copied, setCopied] = useState(false);

  const totalSlots = 15;
  const gridSlots = Array.from({ length: totalSlots });

  const handleCopy = (text) => {
    const cleanText = text.replace('mailto:', '');
    navigator.clipboard.writeText(cleanText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section style={{
      height: '100vh', width: '100vw', backgroundColor: '#0a0008',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      position: 'relative', overflow: 'hidden', color: '#fff', fontFamily: '"Press Start 2P", monospace'
    }}>
      
      {/* ── CABINET INTERFACE ── */}
      <div style={{
        flex: 1, width: '98%', maxWidth: '1400px', display: 'flex',
        border: '12px solid #1a1a1a', borderBottom: 'none', background: '#111',
        boxShadow: '0 -50px 100px rgba(0,0,0,0.9)', position: 'relative', zIndex: 2,
        filter: selectedChar ? 'brightness(0.3) blur(4px)' : 'none',
        transition: 'all 0.4s ease-in-out'
      }}>
        
        {/* LEFT SIDE: CHARACTER ART PREVIEW */}
        <div style={{ 
          width: '32%', background: '#0d0d0d', borderRight: '6px solid #000',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: '40px'
        }}>
          <div style={{ position: 'relative', width: '100%', height: '450px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
            <div style={{
              width: '300px', height: '380px',
              backgroundImage: `url(${hoveredChar.sprite})`,
              backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'bottom',
              imageRendering: 'pixelated',
              animation: 'float 3s ease-in-out infinite',
              zIndex: 2,
              filter: `drop-shadow(0 0 20px ${hoveredChar.color}aa)`
            }} />
            <div style={{
              position: 'absolute', bottom: '10px', width: '260px', height: '60px',
              background: `radial-gradient(ellipse, ${hoveredChar.color}66 0%, transparent 75%)`,
              borderRadius: '50%', zIndex: 1
            }} />
          </div>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <h2 style={{ color: hoveredChar.color, fontSize: '26px', textShadow: `0 0 10px ${hoveredChar.color}` }}>
              {hoveredChar.name}
            </h2>
            <p style={{ color: '#555', fontSize: '10px', marginTop: '15px', letterSpacing: '2px' }}>
              {hoveredChar.desc}
            </p>
          </div>
        </div>

        {/* CENTER: 3x5 CHARACTER GRID */}
        <div style={{ flex: 1, background: '#000', position: 'relative', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)' }} />

          <h1 style={{ fontSize: '12px', marginBottom: '20px', color: '#ffd900', textShadow: '0 0 8px #ffd900' }}>
            SELECT YOUR STACK
          </h1>

          <div style={{ 
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(5, 1fr)',
            gap: '12px', height: '90%', width: '100%', maxWidth: '450px'
          }}>
            {gridSlots.map((_, index) => {
              if (index === 7) return (
                <button
                  key="random"
                  onMouseEnter={() => setHoveredChar({ name: '???', color: '#ffd900', desc: 'RANDOM SELECT', sprite: '' })}
                  style={{
                    background: '#0a0a0a', border: '4px solid #ffd900', color: '#ffd900',
                    fontSize: '28px', cursor: 'pointer', fontFamily: '"Press Start 2P"',
                    boxShadow: hoveredChar.name === '???' ? '0 0 20px #ffd900' : 'none'
                  }}
                >?</button>
              );

              const characterLookupIndex = index > 7 ? index - 1 : index;
              const char = CHARACTERS[characterLookupIndex];
              const isOccupied = !!char;
              const isHovered = isOccupied && hoveredChar.id === char.id;

              return (
                <button
                  key={index}
                  onMouseEnter={() => isOccupied && setHoveredChar(char)}
                  onClick={() => isOccupied && setSelectedChar(char)}
                  style={{
                    background: isOccupied ? (isHovered ? '#222' : '#0a0a0a') : '#050505',
                    border: '4px solid #ffd900',
                    cursor: isOccupied ? 'pointer' : 'default',
                    position: 'relative', transition: 'all 0.1s',
                    boxShadow: isHovered 
                      ? `0 0 20px ${char.color}88, inset 0 0 10px ${char.color}44` 
                      : 'none'
                  }}
                >
                  {isOccupied && (
                    <div style={{ 
                      width: '100%', height: '100%', 
                      backgroundImage: `url(${char.sprite})`, backgroundSize: '70%',
                      backgroundRepeat: 'no-repeat', backgroundPosition: 'center', 
                      imageRendering: 'pixelated', opacity: isHovered ? 1 : 0.4
                    }} />
                  )}
                  {isHovered && (
                    <div style={{ 
                      position: 'absolute', top: '-22px', left: '50%', transform: 'translateX(-50%)', 
                      color: '#ff0000', fontSize: '9px', animation: 'bounce 0.5s infinite alternate',
                      textShadow: '0 0 8px #ff0000', zIndex: 11
                    }}>▼P1▼</div>
                  )}
                  {!isOccupied && <div style={{ color: '#1a1a1a', fontSize: '8px' }}>X</div>}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL: DECORATIVE EDGE */}
        <div style={{ width: '6%', background: 'linear-gradient(90deg, #0d0d0d 0%, #1a1a1a 100%)' }} />
      </div>

      {/* ── INFO SLIDE-OUT PANEL ── */}
      <div style={{
        position: 'absolute', top: 0, right: selectedChar ? '0' : '-100%',
        width: '450px', height: '100%', background: '#0d0d0d',
        borderLeft: `6px solid ${selectedChar?.color || '#ffd900'}`,
        transition: 'right 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
        zIndex: 100, padding: '60px 40px', boxShadow: '-20px 0 60px rgba(0,0,0,0.8)',
        display: 'flex', flexDirection: 'column'
      }}>
        {selectedChar && (
          <>
            <button onClick={() => setSelectedChar(null)} style={{ alignSelf: 'flex-start', background: 'none', border: '2px solid #fff', color: '#fff', padding: '8px', cursor: 'pointer', fontFamily: '"Press Start 2P"', fontSize: '8px', marginBottom: '40px' }}>
              BACK [X]
            </button>
            <h2 style={{ color: selectedChar.color, fontSize: '24px', textShadow: `0 0 10px ${selectedChar.color}` }}>{selectedChar.name}</h2>
            <div style={{ height: '4px', width: '60px', background: selectedChar.color, margin: '20px 0' }} />
            <p style={{ color: '#fff', fontSize: '11px', lineHeight: '2', marginBottom: '40px' }}>{selectedChar.desc}</p>
            
            {selectedChar.type === 'social' ? (
              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {selectedChar.id === 'email' && (
                  <p style={{ color: '#fff', fontSize: '10px', textAlign: 'center', borderBottom: `1px solid ${selectedChar.color}`, paddingBottom: '10px', textTransform: 'none' }}>
                    {selectedChar.url.replace('mailto:', '')}
                  </p>
                )}
                <a 
                  href={selectedChar.url} 
                  target={selectedChar.id === 'email' ? '_self' : '_blank'} 
                  rel="noopener noreferrer" 
                  onClick={() => handleCopy(selectedChar.url)}
                  style={{
                    display: 'block', textAlign: 'center', background: 'none', border: `4px solid ${selectedChar.color}`, color: selectedChar.color, padding: '20px', textDecoration: 'none', fontSize: '12px', boxShadow: `inset 0 0 10px ${selectedChar.color}`, animation: 'blink 0.6s infinite alternate'
                  }}
                >
                  {copied ? 'DATA_SAVED!' : (selectedChar.cta || 'CONNECT [START]')}
                </a>
              </div>
            ) : (
              <div style={{ color: selectedChar.color, fontSize: '9px', lineHeight: '2.5' }}>
                <p>SKILL_1: CORE_SYSTEMS</p>
                <p>SKILL_2: PIXEL_ENGINE</p>
                <p>SKILL_3: LOGIC_GATE</p>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes bounce { from { transform: translateX(-50%) translateY(0); } to { transform: translateX(-50%) translateY(-5px); } }
        @keyframes blink { from { opacity: 1; } to { opacity: 0.4; } }
      `}</style>
    </section>
  );
}