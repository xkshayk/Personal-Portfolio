// All site copy lives here. Edit text/images in this file; components only handle layout.
// Image paths point at /public/media (web-optimised copies of the originals in /public).

export const RESUME_URL = '/Akshay%20Kolwalkar%20Resume%20Technical.pdf'
export const EMAIL = 'akshay.kolwalkar@mail.utoronto.ca'
export const LINKEDIN = 'https://linkedin.com/in/akshay-kolwalkar'
export const GITHUB = 'https://github.com/xkshayk'

export interface Figure {
  src: string
  caption: string
  /** 'contain' for screenshots/plots that must not be cropped */
  fit?: 'cover' | 'contain'
  /** CSS object-position for cropped images */
  position?: string
}

/** The intro sentence; segments with an href render as gradient links */
export const intro: { text: string; href?: string }[] = [
  { text: 'I’m a Mechanical Engineering student at the University of Toronto. I work on autonomous race cars at ' },
  { text: 'LARRI', href: '#/work/f1tenth' },
  { text: ', satellite attitude control at ' },
  { text: 'UTAT', href: '#/work/adcs' },
  { text: ' and race-car aerodynamics at ' },
  { text: 'UTFR', href: '#experience' },
  { text: '.' },
]

export const introFacts = ['Graduating May 2028', 'Looking for US internships in aerospace, motorsport and autonomous systems']

export const about = [
  'I got into engineering through aerodynamics and competition, and I hope to combine the two in a career I love, developing fighter jets, or at an F1 team.',
  'My dream would be fighter jet test pilot. Flying beyond Mach 2 at 6 am, then sitting down for lunch with incredible engineers to discuss improvements, it wouldn’t feel like a job at all.',
]

export const contactLine = 'I’d love feedback on any of these projects, or just to talk about them.'

export interface TimelineEntry {
  when: string
  org: string
  role: string
  /** large mono figure above the label */
  stat?: string
  statLabel: string
  /** slug of the matching project page */
  project?: string
  future?: boolean
}

export const timeline: TimelineEntry[] = [
  {
    when: 'May 2025 – now',
    org: 'UTAT Space Systems',
    role: 'Attitude Determination & Control',
    stat: '0.62°',
    statLabel: 'final pointing error, 6,000 s mission',
    project: 'adcs',
  },
  {
    when: 'Jun – Aug 2025',
    org: 'GE Appliances',
    role: 'Manufacturing Production Intern',
    stat: '+6% · −16%',
    statLabel: 'units produced, defect rate (projected)',
  },
  {
    when: 'Aug 2025 – now',
    org: 'LARRI',
    role: 'Student Researcher, autonomous racing',
    stat: '−23%',
    statLabel: 'simulated lap time',
    project: 'f1tenth',
  },
  {
    when: 'Dec 2025 – now',
    org: 'UTFR',
    role: 'Aerodynamics & Vehicle Dynamics',
    statLabel: 'UT27 wing and undertray CFD, and the driver-in-the-loop simulator',
  },
  {
    when: 'May 2028',
    org: 'University of Toronto',
    role: 'BASc Mechanical Engineering + PEY Co-op',
    statLabel: 'Graduation. Minors in Robotics & Mechatronics and Engineering Business',
    future: true,
  },
]

export interface Project {
  /** URL is #/work/<slug>; the old #case-<slug> links redirect here */
  slug: string
  title: string
  /** short line on the tile */
  meta: string
  /** eyebrow on the project page */
  when: string
  subtitle: string
  tileResult: string
  tile: { src: string; position?: string; light?: boolean; big?: boolean }
  body: string
  stats: { value: string; label: string }[]
  builtWith: string
  figures: Figure[]
  /** 2 keeps the figures in two columns on wide screens; by default three or more go three across */
  figureColumns?: 2
  /** first figure large on the left, the next two stacked beside it, the rest full width */
  figureLayout?: 'feature'
  /** optional interactive block rendered above the figures */
  special?: 'adcs-replay' | 'f1tenth-results' | 'robot-arm-3d'
  note?: string
  sub?: { title: string; body: string; figures: Figure[] }
}

export const projects: Project[] = [
  {
    slug: 'f1tenth',
    title: 'F1TENTH Autonomous Racing',
    meta: 'LARRI · 2025–now',
    when: '2025 – now · Louisville',
    subtitle: 'Reinforcement learning for a 1/10-scale autonomous race car',
    tileResult: '23% faster laps and 85% fewer collisions in simulation, with reinforcement-learning driving policies',
    tile: { src: '/media/f1tenth-car.webp', position: '50% 48%', big: true },
    body:
      'F1TENTH cars are 1/10-scale race cars with a LiDAR, an IMU and an NVIDIA Jetson on board, and everything has to run autonomously inside a competition Docker container. I train Soft Actor-Critic driving policies in PyTorch, evaluate them in the AutoDRIVE simulator and watch the vehicle state in RViz over ROS 2. Most of the work is finding lap time without adding crashes.',
    stats: [
      { value: '−23%', label: 'simulated lap time' },
      { value: '−85%', label: 'simulated collisions' },
      { value: 'Jetson NX', label: 'on-board compute' },
      { value: '2027', label: 'F1TENTH competition' },
    ],
    builtWith: 'PyTorch, Gym, ROS 2, RViz, Docker and AutoDRIVE',
    special: 'f1tenth-results',
    figures: [
      { src: '/media/f1tenth-car.webp', caption: 'The research car, with a Hokuyo LiDAR and the Jetson compute stack' },
      { src: '/media/f1tenth-autodrive.webp', caption: 'Policies are trained and evaluated in the AutoDRIVE simulator', fit: 'contain' },
    ],
  },
  {
    slug: 'adcs',
    title: 'CubeSat Attitude Simulator',
    meta: 'UTAT · 2025–now',
    when: '2025 – now · Toronto',
    subtitle: 'UTAT Space Systems · FINCH mission',
    tileResult: '0.62° final pointing error',
    tile: { src: '/media/adcs-web-replay.webp', position: '58% 50%' },
    body:
      'Before anyone trusts flight software, the team needs a model of how the spacecraft turns. I built that closed loop in MATLAB/Simulink: orbit, sensors, estimator, controller, four reaction wheels and three magnetorquers, with their torque and momentum limits. The replay below is the exported 6,000-second run, and you can scrub through it to watch the pointing error fall from 96° to under 1°.',
    stats: [
      { value: '0.62°', label: 'final pointing error' },
      { value: '96.2°', label: 'starting error' },
      { value: '0.081°/s', label: 'final body rate' },
      { value: '122 RPM', label: 'peak wheel speed' },
    ],
    builtWith: 'MATLAB, Simulink, TypeScript and Three.js',
    special: 'adcs-replay',
    figures: [
      { src: '/media/adcs-web-replay.webp', caption: 'Telemetry replay in TypeScript/Three.js, playing the same export', fit: 'contain' },
      { src: '/media/adcs-wheels-control.webp', caption: 'Wheel momentum, torque and magnetorquer dipole across the mission', fit: 'contain' },
      { src: '/media/adcs-rates.webp', caption: 'Body rates through detumble and pointing', fit: 'contain' },
    ],
    note: 'star-tracker availability in this default scenario is low (0.35%), and the mode logic switches more often than it should.',
    sub: {
      title: 'Attitude planning for FINCH',
      body: 'I also wrote a Python attitude planner on NASA SPICE (SpiceyPy, DE440) that generates sun-pointing and target-tracking quaternion profiles. It switches modes based on battery state, slew rate and sensor exclusion zones, and its output loads straight into STK.',
      figures: [
        { src: '/media/finch-orbit.webp', caption: 'Generated attitude profile in STK 12', fit: 'contain' },
        { src: '/media/finch-cubesat.webp', caption: 'FINCH 3U CubeSat assembly', fit: 'contain' },
      ],
    },
  },
  {
    slug: 'neoscope',
    title: 'NASA Space Apps Hackathon Winner',
    meta: 'Oct 2025',
    when: 'Oct 2025 · Toronto',
    subtitle: 'NEOScope · Local Impact and Most Inspirational awards',
    tileResult: '2 awards, 140 participants',
    tile: { src: '/media/neoscope-awards.webp', position: '50% 40%' },
    body:
      'My teammate and I built NEOScope in two days at NASA Space Apps Toronto. You pick a near-Earth asteroid, see its orbit in 3D, simulate an impact and try deflection strategies. I processed NASA’s asteroid records with NumPy and pandas, modelled the orbits with Keplerian mechanics, and connected our React/Three.js front end to a Flask backend that pulls from NASA’s SBDB and Sentry APIs.',
    stats: [
      { value: '2', label: 'days to build' },
      { value: '40,000+', label: 'NEO records' },
      { value: '40', label: 'orbits modelled' },
      { value: '140', label: 'participants' },
    ],
    builtWith: 'Python, Flask, NumPy, pandas, React, Three.js and NASA’s SBDB and Sentry APIs',
    figureLayout: 'feature',
    figures: [
      { src: '/media/neoscope-awards.webp', caption: 'With my teammate and both awards at the Bombardier Centre hangar', position: '50% 62%' },
      { src: '/media/neoscope-orbits.webp', caption: 'The 40 modelled asteroid orbits' },
      { src: '/media/neoscope-impact.webp', caption: 'Impact simulation over Toronto' },
      { src: '/media/laser-deflection.webp', caption: 'Laser deflection pushing an asteroid onto a new path' },
    ],
  },
  {
    slug: 'pneumatic',
    title: 'Pneumatic Engine Machining',
    meta: '2026',
    when: '2026 · Machining certificate',
    subtitle: 'Main project of my machining certificate',
    tileResult: 'Lathe, mill and drill press',
    tile: { src: '/media/pneumatic-lathe.webp', position: '50% 30%' },
    body:
      'Most of my engineering happens in simulation, so this one was different. I machined a pneumatic engine on a manual lathe, a milling machine and a drill press, working from 2D part drawings with GD&T callouts and step-by-step process plans. A piston that is slightly oversized binds in its bore and one that is undersized leaks, so I checked every part against its drawing tolerances before assembly.',
    stats: [
      { value: '3', label: 'machines' },
      { value: '8', label: 'piston process steps' },
      { value: '3', label: 'flywheel process steps' },
      { value: '4', label: 'decimal places on the lathe DRO' },
    ],
    builtWith: 'a manual lathe, a milling machine and a drill press, from GD&T drawings',
    figureColumns: 2,
    figures: [
      { src: '/media/pneumatic-engine.webp', caption: 'The finished engine', fit: 'contain' },
      { src: '/media/pneumatic-engine-drawings.webp', caption: 'The engine on its part drawings', fit: 'contain' },
      { src: '/media/pneumatic-process-plan.webp', caption: 'The whiteboard process plan, with spindle speeds of 772, 488 and 200 RPM', fit: 'contain' },
      { src: '/media/pneumatic-lathe.webp', caption: 'Turning on the lathe', fit: 'contain' },
    ],
  },
  {
    slug: 'arm',
    title: 'Robotic Camera Arm',
    meta: 'Team design project',
    when: 'Team design project',
    subtitle: 'A multi-axis camera arm for solo filmmakers',
    tileResult: 'Pan-tilt end effector',
    tile: { src: '/media/arm-assembly.webp', light: true },
    body:
      'Our team designed a camera arm that matches professional specs for reach, payload, speed and precision while staying light and affordable for a solo cinematographer. I owned the two-axis pan-tilt end effector and the material and component selection for the whole arm: aluminium and carbon-fibre members to keep inertia down, and stepper motors and gearing sized against the estimated loads.',
    stats: [
      { value: '~1 kg', label: 'camera payload' },
      { value: '±0.5 mm', label: 'design accuracy' },
      { value: '2-axis', label: 'pan-tilt end effector' },
    ],
    builtWith: 'SolidWorks, with motor, gear and material sizing by hand',
    special: 'robot-arm-3d',
    figures: [
      { src: '/media/arm-exploded-bom.webp', caption: 'Exploded view with bill of materials', fit: 'contain' },
      { src: '/media/arm-project-mgmt.webp', caption: 'Schedule and task tracking', fit: 'contain' },
    ],
  },
  {
    slug: 'prosthetic',
    title: 'Variable-Stiffness Prosthetic Leg',
    meta: 'LARRI · 2025',
    when: 'Summer 2025 · LARRI',
    subtitle: 'Research with Dr. Alireza Tofangchi',
    tileResult: 'Stiffness adjustable from 0.7 to 4.4 lbf',
    tile: { src: '/media/prosthetic-prototype.webp' },
    body:
      'Most affordable prosthetic knees have one fixed stiffness, and the hydraulic ones that adapt cost tens of thousands of dollars. With Dr. Alireza Tofangchi, I worked on a passive variable-stiffness actuator that changes the spring geometry to change the stiffness the user feels. I modelled the spring force across angles in MATLAB, designed the parts in Onshape, and built and tested the prototypes.',
    stats: [
      { value: '0.7–4.4 lbf', label: 'adjustable range' },
      { value: '5', label: 'spring setups tested' },
    ],
    builtWith: 'MATLAB and Onshape',
    figures: [
      { src: '/media/prosthetic-prototype.webp', caption: 'Two prototype versions', fit: 'contain' },
      { src: '/media/prosthetic-spring-angles.webp', caption: 'Spring angles tested', fit: 'contain' },
      { src: '/media/prosthetic-force-results.webp', caption: 'Force at constant displacement for each spring setup', fit: 'contain' },
    ],
  },
]

/** Photo strip under About; size is the image's pixel size, so the strip can lay out before the images load */
export const photos: (Figure & { size: [number, number] })[] = [
  { src: '/media/photo-f117.webp', caption: 'F-117 Nighthawk', size: [1440, 1080] },
  { src: '/media/photo-space-center-houston.webp', caption: 'Saturn V, Space Center Houston', size: [1600, 1200] },
  { src: '/media/photo-aps111.webp', caption: 'APS111 design team', size: [1600, 1200] },
  { src: '/media/photo-hosa-ilc.webp', caption: 'HOSA ILC, Houston 2024', size: [1170, 1539] },
  { src: '/media/photo-vex-team.webp', caption: 'VEX Robotics team', size: [1200, 629] },
  { src: '/media/photo-cna-training.webp', caption: 'CNA training, Norton Healthcare', size: [1050, 1400] },
]

export const testimonials = [
  {
    quality: 'Work ethic',
    name: 'Dr. Alireza Tofangchi',
    role: 'Research Supervisor, LARRI',
    quote:
      'Akshay worked hard and fast on our prosthetic leg project, building and testing prototypes in quick succession without losing his attention to detail. He was very open to feedback, and he put my recommendations into practice quickly and effectively.',
  },
  {
    quality: 'Innovation',
    name: 'Hashim Zaman',
    role: 'Research Supervisor',
    quote:
      'Akshay showed strong initiative throughout his work as a research assistant studying LLMs. He led the creative direction of our development and introduced novel methods that significantly improved our progress.',
  },
  {
    quality: 'Leadership & teamwork',
    name: 'Angelina Fernandes',
    role: 'Extracurricular Project Team Member',
    quote:
      'Akshay is a great leader. He supports team members who struggle with their tasks and clarifies any confusion they have. When two members were assigned the objectives and constraints for our project report, Akshay helped the other member with his section even though he didn’t have to.',
  },
  {
    quality: 'Research & reliability',
    name: 'Course Project Team Member',
    role: 'University of Toronto',
    quote:
      'You did a great job researching and producing quality work for the team. Your work on our project requirements and measures of success showed your ability to gather relevant, well-organized information, which strengthened the team’s argument. You consistently met deadlines and set a strong example for the rest of the team.',
  },
]
