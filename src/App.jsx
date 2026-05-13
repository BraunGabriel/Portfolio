import React, { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Bootscreen from './components/Bootscreen'

function App() {
  const [booted, setBooted] = useState(false)
  const [zooming, setZooming] = useState(false)

  // This function is triggered by Bootscreen when the loading sequence ends
  function handleComplete() {
    // Start the CSS transition inside Bootscreen
    setZooming(true)
    
    // Wait for the zoom animation (700ms) to finish before swapping components
    setTimeout(() => {
      setBooted(true)
    }, 700)
  }

  return (
    <main style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      {!booted ? (
        /* The Bootscreen handles the "Insert Coin" and loading sequence */
        <Bootscreen onComplete={handleComplete} zooming={zooming} />
      ) : (
        /* The main portfolio content fades in after booting is done */
        <div style={{ 
          animation: 'fadeIn 0.6s ease-out forwards',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center' 
        }}>
          <Hero />
          
          {/* Note: Since your Hero has minHeight: '100vh', 
              these sections will appear as the user scrolls down 
          */}
          <About />
          <Projects />
          <Contact />
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Ensuring smooth scrolling for the arcade experience */
        html {
          scroll-behavior: smooth;
          background-color: #000;
        }

        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
      `}</style>
    </main>
  )
}

export default App

// import Hero from './components/Hero'
// import About from './components/About'
// import Projects from './components/Projects'
// import Contact from './components/Contact'
// import { useState } from 'react'
// import Bootscreen from './components/Bootscreen'

// function App() {
//   const [booted, setBooted] = useState(false)
//   const [zooming, setZooming] = useState(false)

//   function handleComplete() {
//     setZooming(true)
//     setTimeout(() => setBooted(true), 700)
//   }

//   if (!booted) {
//     return <Bootscreen onComplete={handleComplete} zooming={zooming} />
//   }

//   return (
//     <div style={{ animation: 'fadeIn 0.4s ease-out forwards' }}>
//       <Hero />
//       <About />
//       <Projects />
//       <Contact />
//     </div>
//   )
// }

// export default App