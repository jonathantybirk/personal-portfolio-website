import { useEffect, useRef, type ReactNode } from 'react';
import Interests from './components/extras/Interests';
import './App.css';

type Link = { label: string; href: string };

type Project = {
  id: string;
  title: string;
  tools: string;
  period: string;
  start: string;
  end: string;
  summary: string;
  image?: string;
  imageCredit?: string;
  description: string[];
  links?: Link[];
  // Hidden projects stay reachable by direct URL but are left off the Projects list.
  hidden?: boolean;
};

type Experience = {
  organisation: string;
  role: string;
  start: string;
  end: string;
  description: string;
};

// Paths that render standalone pages without the site chrome, so they open in a new tab.
export const orbiterPath = '/projects/university-application-projects/demo';
const standalonePaths = [orbiterPath];
// Old Orbiter URLs, kept working by redirecting to the current one.
const legacyOrbiterPaths = ['/projects/orbiter', '/projects/orbiter/demo'];
const sections = [
  { label: 'Home', path: '/home' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
] as const;

function isExternal(href: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href) || standalonePaths.includes(href);
}

function OutboundAware({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const external = isExternal(href);
  return <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    {children}{external ? ' ↗' : ''}
  </a>;
}

// '2026-08' beats '2026-04' beats a bare '2026', so a generic period sorts below a specific one.
function dateKey(value: string) {
  if (value === 'present') return Number.MAX_SAFE_INTEGER;
  const [year, month] = value.split('-');
  return Number(year) * 100 + (month ? Number(month) : 0);
}

type Dated = { start: string; end: string };

function byStartThenEnd(a: Dated, b: Dated) {
  return dateKey(b.start) - dateKey(a.start) || dateKey(b.end) - dateKey(a.end);
}

const projects: Project[] = [
  {
    id: 'nla-interpretability',
    title: 'Adversarial Steering through Natural Language Autoencoders',
    tools: 'Natural language autoencoders, activation steering, HPC',
    period: 'October 2026',
    start: '2026-10',
    end: '2026-10',
    summary: 'Red-teaming language models through adversarial edits to natural-language explanations of their activations.',
    image: '/assets/nla-interpretability.webp',
    description: [
      'Independent research on whether edits to the text layer of a natural language autoencoder can bypass refusal behaviour in open-weight models. I built a benchmark for eliciting refusals and instruction violations in Qwen2.5-7B.',
      'Preliminary finding: refusals can be edited away, but the model then deflects instead.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/LucasLista/nla-adversarial-steering' }],
  },
  {
    id: 'reins',
    hidden: true,
    title: 'Reins',
    tools: 'Vision-language models, MuJoCo, Snap Spectacles, Unitree R1',
    period: 'September 2026',
    start: '2026-09',
    end: '2026-09',
    summary: 'A model-agnostic harness for robot control, built at a hackathon in Warsaw, with human review of planned movements.',
    image: '/assets/reins.webp',
    imageCredit: 'Planned hand paths for the Unitree R1, rendered in MuJoCo for the AR preview.',
    description: [
      'At the Alien Bazaar hackathon in Warsaw, we tested whether frontier vision-language models can control a Unitree R1 humanoid without robot-specific fine-tuning. The model plans each move, and a human previews and approves it in MuJoCo or AR before the robot acts.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/arturaah/reins' }],
  },
  {
    id: 'doubleshot',
    hidden: true,
    title: 'Doubleshot',
    tools: 'C, macOS, launchd, Homebrew',
    period: 'September 2026',
    start: '2026-09',
    end: '2026-09',
    summary: 'A command-line tool that keeps a Mac awake with the lid closed while a terminal session or command runs.',
    image: '/assets/doubleshot.webp',
    description: [
      'Running dshot keeps the Mac awake with the lid closed until the terminal closes, the command finishes or a timer runs out. Then normal sleep returns, so there is nothing to remember to turn back on.',
      'It is written in C and installs through Homebrew. Several sessions can run at once, and a launchd service restores sleep if a client crashes.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/jonathantybirk/doubleshot' }],
  },
  {
    id: 'minecraft-rl',
    title: 'Autonomous Minecraft Speedrunner',
    tools: 'Reasoning LLMs, behavior cloning, deep reinforcement learning',
    period: 'August 2026 – present',
    start: '2026-08',
    end: 'present',
    summary: 'Racing to build the first agent to autonomously beat Minecraft.',
    image: '/assets/minecraft-rl.webp',
    description: [
      'My BSc thesis at the Technical University of Denmark. I am developing a System 1 control harness for a reasoning LLM, so that it can play Minecraft from start to finish on its own.',
      'I fine-tuned a reasoning-conditioned decision model for safe navigation, using teacher-guided behaviour cloning followed by deep reinforcement learning.',
    ],
  },
  {
    id: 'flow-matching',
    title: 'World Action Model for 3D View Prediction',
    tools: 'PyTorch, flow matching, LiDAR',
    period: 'June – August 2026',
    start: '2026-06',
    end: '2026-08',
    summary: 'A generative world model that predicts what a scene looks like from a viewpoint it has not seen.',
    image: '/assets/flow-matching.webp',
    description: [
      'Summer research at the Hong Kong University of Science and Technology.',
      'I trained a flow matching model on vehicle LiDAR scans to predict how a partially observed scene appears from a novel angle. Conditioned on the current scan and the movement, the model generates the point cloud seen from the new viewpoint.',
      'The project covered the simulated multi-view data pipeline, model training and rollout evaluation.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/jonathantybirk/lidar-flow-matching' }],
  },
  {
    id: 'electricity-forecasting',
    title: 'Electricity Forecasting and Trading',
    tools: 'Chronos-2, gradient-boosted trees, electricity markets',
    period: 'March 2026',
    start: '2026-03',
    end: '2026-03',
    summary: 'Forecasting electricity spot prices and bidding on cross-border transmission capacity for the InCommodities Case Crunch.',
    image: '/assets/electricity-forecasting.webp',
    imageCredit: 'Cumulative P&L reconstructed from the Case Crunch 2026 round results.',
    description: [
      'I competed in the InCommodities Case Crunch final in Aarhus, a live market simulation using virtual capital.',
      'We forecast hourly UK and French electricity spot prices and bid on physical cross-border transmission capacity. Our feature-engineered ensemble combined a LoRA-fine-tuned Chronos-2 model with gradient-boosted trees and achieved the competition\'s lowest held-out RMSE.',
    ],
    links: [{ label: 'Source code and analysis', href: 'https://github.com/jonathantybirk/case-crunch-2026' }],
  },
  {
    id: 'audio-explorers',
    title: 'Audio Explorers 2026',
    tools: 'Python, source separation, signal processing',
    period: 'April 2026',
    start: '2026-04',
    end: '2026-04',
    summary: 'My winning solution to Demant’s software challenge, separating seven speakers talking over each other.',
    image: '/assets/audio-explorers.webp',
    description: [
      'The case involved a mixture of seven speakers recorded through four hearing-aid microphones.',
      'I separated and identified the speakers, estimated their directions of arrival, selected the talker of interest and produced an enhanced output. The solution won the software case and a place in the Audio Explorers programme in Toronto.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/jonathantybirk/Audio-Explorers-2026' }],
  },
  {
    id: 'mario-rl',
    title: 'MarI/O vs. Modern Reinforcement Learning',
    tools: 'PyTorch, PPO, NEAT, BizHawk',
    period: 'March 2026 – present',
    start: '2026-03',
    end: 'present',
    summary: 'Putting SethBling’s old MarI/O against modern reinforcement learning in Super Mario World.',
    image: '/assets/mario-rl.webp',
    description: [
      'I watched SethBling’s MarI/O video at 15. It uses NEAT, a neuroevolution algorithm from 2002, to learn the first level of Super Mario World, and five years later it was part of why I applied to study AI and data science. For a YouTube video, I am recreating it and pitting it against PPO, a modern deep reinforcement learning algorithm.',
      'To keep the comparison fair, both agents see the same 13×13 grid of tiles around Mario and press the same eight SNES buttons, deciding every five frames. The game runs in the BizHawk emulator on one laptop, which streams observations over a socket to a Stable-Baselines3 PPO agent on another.',
      'My best PPO run first completed the level after about 7,000 episodes. Video coming soon.',
    ],
  },
  {
    id: 'healthcare-ai',
    title: 'Danish National Student Championship in AI',
    tools: 'Ollama, information retrieval, HPC',
    period: 'August 2025',
    start: '2025-08',
    end: '2025-08',
    summary: 'Winning team Powered by SmartFridge, earning the win in the medical information retrieval subchallenge.',
    image: '/assets/healthcare-rag.webp',
    description: [
      'My team, Powered by SmartFridge, won the 2025 Danish National Student Championship in Artificial Intelligence.',
      'I built our medical information retrieval solution, which evaluates medical statements under strict runtime, memory and offline-inference limits. It took first place in its subchallenge.',
    ],
    links: [
      { label: 'Announcement', href: 'https://www.linkedin.com/posts/jonathantybirk_we-are-the-2025-danish-national-student-champions-activity-7367586906336907264-uOr7/' },
      { label: 'Source code', href: 'https://github.com/bforbanks/dm-i-ai-2025' },
    ],
  },
  {
    id: 'equivariant-lidar',
    title: 'Equivariance in LiDAR Point Clouds',
    tools: 'PyTorch, e3nn, trimesh',
    period: 'February – June 2025',
    start: '2025-02',
    end: '2025-06',
    summary: 'Comparing architectural equivariance with data augmentation on LiDAR scans of furniture.',
    image: '/assets/equivariant-graph-neural-network.webp',
    description: [
      'We built graph neural networks to predict an object’s centre of mass from sparse LiDAR scans of furniture meshes.',
      'The project compared an SE(3)-equivariant model with a conventional model trained with and without rotational data augmentation.',
    ],
    links: [{ label: 'Source code', href: 'https://github.com/jonathantybirk/equivariant-mesh-centroid-estimation' }],
  },
  {
    id: 'llm-bias',
    title: 'Prompt-Induced Bias in GPT-4o Moral Evaluations',
    tools: 'GPT-4o, SciPy, statistical analysis',
    period: 'June 2024',
    start: '2024-06',
    end: '2024-06',
    summary: 'Testing how sentiment and first-person framing affected GPT-4o\'s moral judgments.',
    image: '/assets/llm-bias-analysis.webp',
    description: [
      'For a group project in statistical evaluation, we collected 99 recent interpersonal-conflict posts and evaluated each using six controlled prompt variants, producing 594 GPT-4o responses.',
      'We varied the stated sentiment and whether the conflict was presented in the first or third person. The results showed systematic framing effects: negative sentiment lowered the model\'s scores, while first-person framing produced harsher judgments in some conditions.',
    ],
    links: [{ label: 'Report', href: 'https://github.com/jonathantybirk/Individual-Assignment-02445-course-DTU/blob/main/Group-Assignment.pdf' }],
  },
  {
    id: 'multi-agent-pong',
    title: 'Multi-Agent Deep Q-Learning in Pong',
    tools: 'PyTorch, NumPy, Pygame',
    period: 'January 2024',
    start: '2024-01',
    end: '2024-01',
    summary: 'Investigating how information and reward asymmetry affect two cooperating reinforcement learning Pong agents.',
    image: '/assets/multi-agent-pong-project.webp',
    description: [
      'For a first-year group project, we trained pairs of Deep Q-learning agents to control one paddle each in a cooperative Pong game.',
      'We compared four setups that varied whether agents could observe the other paddle and whether they received a small reward when the other agent returned the ball.',
    ],
    links: [{ label: 'Source code and report', href: 'https://github.com/jonathantybirk/multi-agent-DQL-pong' }],
  },
  {
    id: 'university-application-projects',
    title: 'University Application Projects',
    tools: 'Python, JavaScript, Pygame, scikit-learn',
    period: 'December 2022',
    start: '2022-12',
    end: '2022-12',
    summary: 'A red-wine quality classifier, a spaceflight game and a physics simulation.',
    image: '/assets/orbiter.webp',
    description: [
      'I made these three projects for my university application: a decision-tree classifier for wine quality, a browser-based spaceflight game with orbital mechanics, and a Pygame simulation of elastic collisions.',
      'They were the first programming projects I presented publicly.',
    ],
    links: [
      { label: 'Presentation', href: 'https://youtu.be/2n58APJq_Ik' },
      { label: 'Source code', href: 'https://github.com/jonathantybirk/DTU-application-projects' },
      { label: 'Play Orbiter', href: orbiterPath },
    ],
  },
].sort(byStartThenEnd);

const experience: Experience[] = [
  {
    organisation: 'Qualia',
    role: 'Robotics & ML Research Intern',
    start: '2026-09',
    end: 'present',
    description: 'Conducting robot-learning research, with a focus on evaluating vision-language-action models in simulation.',
  },
  {
    organisation: 'HIVE Robots',
    role: 'Robotics Machine Learning Engineer',
    start: '2026-01',
    end: '2026-09',
    description: 'Trained humanoid robots to perform manipulation tasks autonomously using vision-language-action models.',
  },
  {
    organisation: 'DTU RAVEN',
    role: 'Autonomous Systems Software Engineer',
    start: '2025-12',
    end: '2026-09',
    description: 'Developed autonomous area-coverage and target-localisation missions for unmanned aircraft. We won the 2026 California Unmanned Aerial Systems Competition.',
  },
  {
    organisation: 'Technical University of Denmark',
    role: 'Teaching Assistant',
    start: '2024-01',
    end: '2026-05',
    description: 'Taught programming, statistics, machine learning and symbolic artificial intelligence, and supervised student projects.',
  },
  {
    organisation: 'Danish Student Association for Rocketry',
    role: 'Software Team Member; Treasurer and Board Member',
    start: '2024-09',
    end: '2026-04',
    description: 'Developed mission-control software and served as treasurer and a member of the board.',
  },
  {
    organisation: 'Netcompany',
    role: 'Software Engineer',
    start: '2025-05',
    end: '2026-02',
    description: 'Worked across backend services, system interfaces and frontend pages on the modernisation of Denmark’s national payment-account system.',
  },
  {
    organisation: 'Danish Armed Forces',
    role: 'Army Enlistee',
    start: '2022-08',
    end: '2022-11',
    description: 'Completed army basic training in Rønne.',
  },
].sort(byStartThenEnd);

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function label(value: string) {
  if (value === 'present') return 'present';
  const [year, month] = value.split('-');
  return month ? `${months[Number(month) - 1]} ${year}` : year;
}

function experiencePeriod({ start, end }: Experience) {
  if (start === end) return label(start);
  const sameYear = end !== 'present' && start.split('-')[0] === end.split('-')[0];
  return `${sameYear ? months[Number(start.split('-')[1]) - 1] : label(start)} – ${label(end)}`;
}

function Header() {
  return <header className="site-header">
    <nav aria-label="Main navigation">
      {sections.map(({ label, path }) =>
        <a href={path} key={path}>{label}</a>
      )}
    </nav>
  </header>;
}

function Home() {
  return <main className="home">
    <div className="home-top">
      <img src="/assets/profile-photo.webp" alt="Photo of Jonathan Tybirk" decoding="async" fetchPriority="high" />
      <div className="contact">
        <p><strong>Email:</strong><br /><a href="mailto:contact@jonathantybirk.com">contact@jonathantybirk.com</a></p>
        <p><strong>LinkedIn:</strong><br /><a href="https://www.linkedin.com/in/jonathantybirk/" target="_blank" rel="noopener noreferrer">linkedin.com/in/jonathantybirk/</a></p>
        <p><strong>GitHub:</strong><br /><a href="https://github.com/jonathantybirk/" target="_blank" rel="noopener noreferrer">github.com/jonathantybirk/</a></p>
      </div>
    </div>
    <p className="home-description">I am a BSc Artificial Intelligence and Data student at the Technical University of Denmark. This site is where I showcase (and host) some of my personal projects.</p>
  </main>;
}

function thumb(image: string) {
  return image.replace(/\.webp$/, '-thumb.webp');
}

function Projects() {
  return <main className="projects">
    {projects.filter(project => !project.hidden).map(project => <article className={`project-row${project.image ? '' : ' project-row-text'}`} key={project.id}>
      {project.image && <a className="project-image" href={`/projects/${project.id}`} aria-label={project.title}>
        <img src={thumb(project.image)} alt="" title={project.imageCredit} loading="lazy" decoding="async" />
      </a>}
      <div className="project-summary">
        <h2><a href={`/projects/${project.id}`}>{project.title}</a></h2>
        <p className="tools">{project.tools}</p>
        {project.summary && <p>{project.summary}</p>}
        <p className="period">{project.period}</p>
      </div>
    </article>)}
  </main>;
}

function ProjectPage({ project }: { project: Project }) {
  return <main className="project-page">
    {project.image && <div className="project-figure"><img src={project.image} alt="" title={project.imageCredit} decoding="async" fetchPriority="high" /></div>}
    <p className="project-meta">{project.tools}<span className="separator"> · </span>{project.period}</p>
    <div className="project-content">
      <h1>{project.title}</h1>
      {project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {project.links && <div className="project-links">
        {project.links.map(link => <OutboundAware key={link.href} href={link.href}>{link.label}</OutboundAware>)}
      </div>}
    </div>
  </main>;
}

function ExperiencePage() {
  return <main className="experience">
    {experience.map(item => <article className="experience-row" key={item.organisation}>
      <p className="experience-period">{experiencePeriod(item)}</p>
      <div>
        <h2>{item.organisation}</h2>
        <p className="experience-role">{item.role}</p>
        <p>{item.description}</p>
      </div>
    </article>)}
  </main>;
}

export type Page = { path: string; title: string; description: string };

const siteDescription = "Jonathan Tybirk's personal project website.";
const experienceDescription = "Jonathan Tybirk's work experience in robotics, machine learning and software engineering.";

// Every page of the site. The build writes one HTML file per entry (scripts/prerender.mjs).
// /work, /interests, the Orbiter demo and hidden projects are unlinked or standalone.
export const pages: Page[] = [
  { path: '/home', title: 'Home | Jonathan Tybirk', description: siteDescription },
  { path: '/projects', title: 'Projects | Jonathan Tybirk', description: 'Projects by Jonathan Tybirk in machine learning, robotics and software.' },
  { path: '/experience', title: 'Experience | Jonathan Tybirk', description: experienceDescription },
  { path: '/work', title: 'Experience | Jonathan Tybirk', description: experienceDescription },
  { path: '/interests', title: 'Interests', description: 'Media and YouTube channels Jonathan Tybirk likes.' },
  { path: orbiterPath, title: 'Orbiter', description: 'A browser-based spaceflight game with orbital mechanics.' },
  ...projects.map(project => ({
    path: `/projects/${project.id}`,
    title: `${project.title} | Jonathan Tybirk`,
    description: project.summary || siteDescription,
  })),
];

// The resume is a plain PDF. vercel.json serves it at /resume; keep the path the same in both places.
export const resumePath = '/resume';
export const resumeFile = '/website-components/jonathan-tybirk-cv.pdf';

const knownPaths = new Set([resumePath, ...pages.map(({ path }) => path)]);

// Unknown URLs get a 404 status with 404.html, an empty copy of the app, so this still runs.
// An unknown URL falls back to its nearest known ancestor, so /projects/nonsense lands on
// /projects and /projects/university-application-projects/demo/nonsense lands on the demo. Stripping everything leaves home.
export function resolve(path: string) {
  if (legacyOrbiterPaths.some(old => path === old || path.startsWith(`${old}/`))) return orbiterPath;
  let candidate = path;
  while (candidate) {
    if (knownPaths.has(candidate)) return candidate;
    candidate = candidate.slice(0, candidate.lastIndexOf('/'));
  }
  return '/home';
}

type OrbiterWindow = Window & { keyPressed?: (event: KeyboardEvent) => void; keyReleased?: (event: KeyboardEvent) => void };

// The game listens for keys inside the iframe, which only gets them once it has focus.
// Focus it on load, and hand over any key pressed while the outer page still has focus.
function OrbiterFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const game = () => frame.current?.contentWindow as OrbiterWindow | null | undefined;
    const forward = (handler: 'keyPressed' | 'keyReleased') => (event: KeyboardEvent) => {
      const target = game();
      if (!target?.[handler]) return;
      event.preventDefault();
      target.focus();
      target[handler](event);
    };
    const down = forward('keyPressed');
    const up = forward('keyReleased');
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);
  return <iframe ref={frame} title="Orbiter" src="/website-components/orbiter-demo/index.html" className="fullscreen-frame"
    onLoad={event => event.currentTarget.contentWindow?.focus()} />;
}

// Renders one of `pages`. Runs both in the browser and at build time, so it must not touch window or document.
export default function App({ path }: { path: string }) {
  if (path === orbiterPath) return <OrbiterFrame />;
  if (path === '/interests') return <Interests />;
  if (path === '/home') return <><Header /><Home /></>;
  if (path === '/projects') return <><Header /><Projects /></>;
  if (path === '/experience' || path === '/work') return <><Header /><ExperiencePage /></>;
  const project = projects.find(item => path === `/projects/${item.id}`);
  return <><Header />{project && <ProjectPage project={project} />}</>;
}
