import React from 'react';
import { useSmoothScroll } from './hooks';
import { 
  Hero, 
  FrameSequence, 
  ParallaxText, 
  FeatureGrid, 
  Footer 
} from './components/index';
import { FRAME_SEQUENCES } from './constants/config';
import './styles/global.css';

const App = () => {
  useSmoothScroll();

  return (
    <div className="app">
      <Hero />
      
      <FrameSequence
        basePath={FRAME_SEQUENCES[0].basePath}
        totalFrames={FRAME_SEQUENCES[0].totalFrames}
        title={FRAME_SEQUENCES[0].title}
        description={FRAME_SEQUENCES[0].description}
      />
                  <Footer />


      
      <FrameSequence
        basePath={FRAME_SEQUENCES[1].basePath}
        totalFrames={FRAME_SEQUENCES[1].totalFrames}
        title={FRAME_SEQUENCES[1].title}
        description={FRAME_SEQUENCES[1].description}
      />
      
      <FeatureGrid />

            <ParallaxText />

    </div>
  );
};

export default App;


// **Why?** Clean, readable, professional! Look at that beautiful code! 🎉

// ---

// ## PHASE 8: FINAL CLEANUP

// ### Step 25: Delete Old Styles from App.jsx

// Your old App.jsx had a huge <style> tag at the bottom. **DELETE IT ALL** - it's now in separate CSS files!

// ---

// ## PHASE 9: VERIFY

// ### Step 26: Check Your Final Structure

// Your src folder should now look like:
// ```
// // src/
// // ├── components/
// // │   ├── ui/
// // │   │   ├── Card.jsx
// // │   │   ├── Card.css
// // │   │   ├── LoadingSpinner.jsx
// // │   │   ├── LoadingSpinner.css
// // │   │   └── index.js
// // │   ├── Hero.jsx
// // │   ├── Hero.css
// // │   ├── FrameSequence.jsx
// // │   ├── FrameSequence.css
// // │   ├── ParallaxText.jsx
// // │   ├── ParallaxText.css
// // │   ├── FeatureGrid.jsx
// // │   ├── FeatureGrid.css
// // │   ├── Footer.jsx
// // │   ├── Footer.css
// // │   └── index.js
// // ├── hooks/
// // │   ├── useFrameSequence.js
// // │   ├── useSmoothScroll.js
// // │   ├── useScrollAnimation.js
// // │   └── index.js
// // ├── constants/
// // │   └── config.js
// // ├── styles/
// // │   └── global.css
// // ├── App.jsx (new clean version)
// // └── index.js