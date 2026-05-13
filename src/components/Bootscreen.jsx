import { useState, useEffect } from 'react'

export default function Bootscreen({ onComplete, zooming }) {
  const [stage, setStage] = useState('idle') // idle -> booting -> text
  const [flicker, setFlicker] = useState(false)
  const [displayedText, setDisplayedText] = useState('')

  // 1. Random CRT Power Flicker (Attract Mode)
  useEffect(() => {
    if (stage !== 'idle') return
    const interval = setInterval(() => {
      if (Math.random() > 0.85) {
        setFlicker(true)
        setTimeout(() => setFlicker(false), 50)
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [stage])

  // 2. Booting Logic
  useEffect(() => {
    if (stage === 'booting') {
      const t = setTimeout(() => setStage('text'), 1200)
      return () => clearTimeout(t)
    }
    
    if (stage === 'text' && !zooming) {
      const fullText = 'PORTFOLIO_V3.0 INITIALIZING...'
      let i = 0
      // Clear any existing text just in case
      setDisplayedText('') 
      
      const interval = setInterval(() => {
        setDisplayedText(fullText.slice(0, i + 1))
        i++
        if (i >= fullText.length) {
          clearInterval(interval)
          setTimeout(() => onComplete(), 1000)
        }
      }, 60)
      
      return () => clearInterval(interval) // <--- THIS PREVENTS EXTRA WORDS
    }
  }, [stage, onComplete])

  const handleStart = () => {
    if (stage !== 'idle') return
    setFlicker(true)
    setTimeout(() => {
      setFlicker(false)
      setStage('booting')
    }, 150)
  }

  return (
    <div 
      onClick={handleStart}
      style={{
        minHeight: '100vh',
        background: '#0a0008',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '"Press Start 2P", monospace',
        cursor: stage === 'idle' ? 'pointer' : 'default',
        filter: flicker ? 'brightness(2) contrast(1.2)' : 'brightness(1)',
        transition: 'all 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
        transform: zooming ? 'scale(6) rotate(1deg)' : 'scale(1)',
        opacity: zooming ? 0 : 1,
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* ── ARCADE CARPET BACKGROUND ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.5 }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="boot-carpet" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <rect width="120" height="120" fill="#08000f" />
              {[
                [10,15],[25,8],[40,20],[55,5],[70,18],[85,10],[100,22],[112,7],
                [5,35],[20,42],[38,30],[52,45],[65,38],[80,50],[95,35],[110,48]
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="1" fill={['#fff','#ffd700','#ff69b4','#00ffff','#7fff00'][i % 5]} opacity="0.4" />
              ))}
              <path d="M0 30 Q15 10 30 30 Q45 50 60 30 Q75 10 90 30" stroke="#e0001b" strokeWidth="2" fill="none" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#boot-carpet)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, transparent 20%, rgba(0,0,0,0.9) 100%)' }} />
      </div>

      {/* ── CABINET UNIT ── */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', width: '90%', maxWidth: '850px', boxShadow: '0 0 100px rgba(0,0,0,1)' }}>
        
        {/* Left Side Art */}
        <div style={{ width: '50px', background: 'linear-gradient(180deg, #111, #0d0d0d, #111)', border: '3px solid #1a1a1a', borderRight: 'none', position: 'relative' }}>
          <div style={{ position:'absolute', top:0, bottom:0, left:'5px', width:'4px', background:'linear-gradient(180deg, #ff0000, #ffd900, #ff0000)', opacity: 0.4 }} />
        </div>

        {/* Bezel & Screen */}
        <div style={{ flex: 1, background: '#0d0d0d', border: '3px solid #1a1a1a', padding: '15px' }}>
          <div style={{
            aspectRatio: '4/3', border: '4px solid #111', background: '#000',
            position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {/* Scanlines */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)' }} />

            <div style={{ position: 'relative', zIndex: 5, textAlign: 'center' }}>
              {stage === 'idle' && (
                <div style={{ animation: 'blink 2s ease-in-out infinite' }}>
                  <p style={{ color: '#ffd900', fontSize: '14px', textShadow: '0 0 10px #ffd900' }}>INSERT COIN</p>
                  <p style={{ color: '#ffd900', fontSize: '8px', marginTop: '20px' }}>( CLICK SCREEN )</p>
                </div>
              )}

              {stage === 'booting' && (
                <p style={{ 
                  color: '#ffd900', 
                  fontSize: '12px', 
                  textShadow: '0 0 10px #ffd900, 0 0 20px rgba(255, 217, 0, 0.6)',
                  letterSpacing: '2px',
                  animation: 'textPulse 0.1s infinite'
                }}>
                  INITIALIZING...
                </p>
              )}

              {stage === 'text' && (
                <p style={{ color: '#ffd900', fontSize: '10px', lineHeight: '1.8', padding: '0 20px' }}>
                  {displayedText}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Side Art */}
        <div style={{ width: '50px', background: 'linear-gradient(180deg, #111, #0d0d0d, #111)', border: '3px solid #1a1a1a', borderLeft: 'none', position: 'relative' }}>
          <div style={{ position:'absolute', top:0, bottom:0, right:'5px', width:'4px', background:'linear-gradient(180deg, #ff0000, #ffd900, #ff0000)', opacity: 0.4 }} />
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes textPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.85; } }
      `}</style>
    </div>
  )
}

// import { useState, useEffect } from 'react'

// export default function Bootscreen({ onComplete, zooming }) {
//   const [stage, setStage] = useState('idle')
//   const [flicker, setFlicker] = useState(false)
//   const [displayedText, setDisplayedText] = useState('')

//   // 1. CRT Flicker Logic
//   useEffect(() => {
//     if (stage !== 'idle') return
//     const interval = setInterval(() => {
//       if (Math.random() > 0.85) {
//         setFlicker(true)
//         setTimeout(() => setFlicker(false), 50)
//       }
//     }, 2000)
//     return () => clearInterval(interval)
//   }, [stage])

//   // 2. Booting Sequence
//   useEffect(() => {
//     if (stage === 'booting') {
//       const t = setTimeout(() => setStage('text'), 800)
//       return () => clearTimeout(t)
//     }
//     if (stage === 'text') {
//       const fullText = 'PORTFOLIO_V2.0 INITIALIZING...'
//       let i = 0
//       const interval = setInterval(() => {
//         setDisplayedText(fullText.slice(0, i + 1))
//         i++
//         if (i >= fullText.length) {
//           clearInterval(interval)
//           setTimeout(() => onComplete(), 1000)
//         }
//       }, 60)
//       return () => clearInterval(interval)
//     }
//   }, [stage, onComplete])

//   const handleStart = () => {
//     if (stage !== 'idle') return
//     setFlicker(true)
//     setTimeout(() => {
//       setFlicker(false)
//       setStage('booting')
//     }, 150)
//   }

//   return (
//     <div 
//       onClick={handleStart}
//       style={{
//         minHeight: '100vh',
//         background: '#0a0008', 
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         fontFamily: '"Press Start 2P", monospace',
//         cursor: stage === 'idle' ? 'pointer' : 'default',
//         filter: flicker ? 'brightness(2) contrast(1.2)' : 'brightness(1)',
//         transition: 'all 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
//         transform: zooming ? 'scale(6)' : 'scale(1)', // Zoom factor increased for more "impact"
//         opacity: zooming ? 0 : 1,
//         overflow: 'hidden',
//         position: 'relative'
//       }}
//     >
//       {/* ── ARCADE CARPET BACKGROUND ── */}
//       <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.6 }}>
//         <svg width="100%" height="100%">
//           <defs>
//             <pattern id="boot-carpet" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
//               <rect width="120" height="120" fill="#08000f" />
//               {[
//                 [10,15],[25,8],[40,20],[55,5],[70,18],[85,10],[100,22],[112,7],
//                 [5,35],[20,42],[38,30],[52,45],[65,38],[80,50],[95,35],[110,48]
//               ].map(([x, y], i) => (
//                 <circle key={i} cx={x} cy={y} r="1" fill={['#fff','#ffd700','#ff69b4','#00ffff','#7fff00'][i % 5]} opacity="0.5" />
//               ))}
//               <path d="M0 30 Q15 10 30 30 Q45 50 60 30 Q75 10 90 30 Q105 50 120 30" stroke="#e0001b" strokeWidth="2" fill="none" opacity="0.4"/>
//               <ellipse cx="20" cy="50" rx="14" ry="14" stroke="#00ffff" strokeWidth="2" fill="none" opacity="0.3"/>
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#boot-carpet)" />
//         </svg>
//         {/* Vignette to keep focus on the cabinet */}
//         <div style={{
//           position: 'absolute', inset: 0,
//           background: 'radial-gradient(ellipse 70% 80% at 50% 50%, transparent 20%, rgba(0,0,0,0.9) 100%)',
//         }} />
//       </div>

//       {/* ── CABINET WRAPPER ── */}
//       <div style={{
//         position: 'relative', zIndex: 1,
//         display: 'flex', width: '100%', maxWidth: '850px',
//         boxShadow: '0 0 100px rgba(0,0,0,1)'
//       }}>
        
//         {/* Left Side Art */}
//         <div style={{
//           width: '50px',
//           background: 'linear-gradient(180deg, #111, #0d0d0d, #111)',
//           border: '3px solid #1a1a1a',
//           borderRight: 'none',
//           position: 'relative'
//         }}>
//           <div style={{ position:'absolute', top:0, bottom:0, left:'5px', width:'4px', background:'linear-gradient(180deg, #ff0000, #ffd900, #ff0000)', opacity: 0.5 }} />
//         </div>

//         {/* Center Screen / Bezel */}
//         <div style={{
//           flex: 1, background: '#0d0d0d', border: '3px solid #1a1a1a', padding: '15px'
//         }}>
//           <div style={{
//             aspectRatio: '4/3', border: '4px solid #111', background: '#000',
//             position: 'relative', overflow: 'hidden',
//             boxShadow: 'inset 0 0 60px rgba(0,0,0,1), 0 0 20px rgba(0,255,247,0.1)'
//           }}>
//             {/* Scanlines */}
//             <div style={{
//               position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none',
//               background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
//             }} />

//             {/* Screen Content */}
//             <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
//               {stage === 'idle' && (
//                 <div style={{ textAlign: 'center', animation: 'blink 2.0s ease-in-out infinite' }}>
//                   <p style={{ color: '#ffd900', fontSize: '14px', textShadow: '0 0 12px #ffd900' }}>INSERT COIN</p>
//                   <p style={{ color: '#ffd900', fontSize: '8px', marginTop: '20px' }}>( CLICK TO START )</p>
//                 </div>
//               )}
//               {stage === 'booting' && <p style={{ color: '#fff', fontSize: '10px' }}>INITIALIZING...</p>}
//               {stage === 'text' && (
//                 <p style={{ color: '#00fff7', fontSize: '10px', maxWidth: '80%', lineHeight: '1.8', textAlign: 'center' }}>
//                   {displayedText}
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Right Side Art */}
//         <div style={{
//           width: '50px',
//           background: 'linear-gradient(180deg, #111, #0d0d0d, #111)',
//           border: '3px solid #1a1a1a',
//           borderLeft: 'none',
//           position: 'relative'
//         }}>
//           <div style={{ position:'absolute', top:0, bottom:0, right:'5px', width:'4px', background:'linear-gradient(180deg, #ff0000, #ffd900, #ff0000)', opacity: 0.5 }} />
//         </div>
//       </div>

//       <style>{`
//         @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
//       `}</style>
//     </div>
//   )
// }