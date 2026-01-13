// Find these in your code and COPY them here:

// 1. Animation config (you don't have this yet, so just type it)
export const ANIMATION_CONFIG = {
  lenis: {
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  },
};

// 2. Copy your frame sequences data
export const FRAME_SEQUENCES = [
  {
    id: 'reactor',
    basePath: '/frames/reactor',
    totalFrames: 200,
    title: 'Arc Reactor Genesis',
    description: 'Witness the birth of clean energy technology',
  },
  {
    id: 'suite',
    basePath: '/frames/suite',
    totalFrames: 200,
    title: 'Suit Assembly Protocol',
    description: 'Advanced nano-technology deployment sequence',
  },
];

// 3. Copy your features array
export const FEATURES = [
  {
    id: 'arc-reactor',
    title: 'Arc Reactor',
    subtitle: 'RT Node',
    description: 'Self-sustaining energy core producing 3 gigajoules per second with zero emissions',
    specs: ['3GJ/s Output', '99.9% Efficiency', 'Palladium Core'],
    color: '#00d9ff',
  },
  {
    id: 'repulsor',
    title: 'Repulsor Tech',
    subtitle: 'Propulsion System',
    description: 'Multi-vector thrust system with quantum-level particle acceleration',
    specs: ['Mach 5 Capable', '360° Mobility', 'Plasma Discharge'],
    color: '#4a9eff',
  },
  {
    id: 'jarvis',
    title: 'J.A.R.V.I.S.',
    subtitle: 'AI Interface',
    description: 'Neural network with natural language processing and tactical analysis',
    specs: ['Real-time Analytics', 'Threat Detection', 'Voice Command'],
    color: '#7b61ff',
  },
];

// 4. Copy your hero stats
export const HERO_STATS = [
  { id: 'efficiency', value: '99.7%', label: 'Efficiency' },
  { id: 'power', value: '3.8GW', label: 'Power Output' },
  { id: 'model', value: 'MARK 85', label: 'Current Model' },
];