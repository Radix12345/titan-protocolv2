const fs = require('fs');
const path = require('path');

// --- 1. UTILITY FUNCTIONS ---
const log = (msg) => console.log(`[TITAN PROTOCOL] ${msg}`);

const createFile = (filePath, content) => {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content.trim());
  log(`Created: ${filePath}`);
};

// --- 2. FILE CONTENTS ---

const packageJson = `
{
  "name": "titan-protocol",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^0.294.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.53.0",
    "eslint-plugin-react": "^7.33.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.4",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^5.0.0"
  }
}
`;

const viteConfig = `
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})
`;

const tailwindConfig = `
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
`;

const postcssConfig = `
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`;

const indexHtml = `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>The Titan Protocol</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;

const mainJsx = `
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`;

const indexCss = `
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
  background-color: #020617; /* Slate 950 */
}
`;

const gitIgnore = `
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# node_modules
node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
`;

// --- THE APP CODE (V4.0 - DARK MODE EDITION) ---
const appJsx = `
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Sunrise, 
  Target, 
  Clock, 
  Heart, 
  Shield, 
  Zap, 
  ChevronRight, 
  CheckCircle2, 
  Play,
  Award,
  Book,
  Menu,
  X,
  Feather,
  Dumbbell,
  Brain,
  Coffee,
  Briefcase,
  Flame,
  Droplets,
  Leaf,
  Moon,
  Scroll,
  Users,
  Compass,
  Shuffle,
  Map,
  Key
} from 'lucide-react';

// --- DATA: THE COMPLETE SHARMA ARCHIVE ---

const personalVirtues = [
  {
    id: 1,
    symbol: "The Garden",
    title: "Master Your Mind",
    principle: "The quality of your life is determined by the quality of your thoughts.",
    icon: <Feather className="w-6 h-6 text-emerald-400" />,
    color: "bg-emerald-900/30 text-emerald-200 border border-emerald-800/50",
    summary: "Your mind is a garden. If you care for it, it blooms. If you neglect it, weeds (negativity) take over. Toxic thinking is a luxury you cannot afford.",
    action: "Practice 'Opposite Thinking'. When a negative thought enters, immediately replace it with a positive one."
  },
  {
    id: 2,
    symbol: "The Lighthouse",
    title: "Follow Your Purpose",
    principle: "The purpose of life is a life of purpose.",
    icon: <Target className="w-6 h-6 text-red-400" />,
    color: "bg-red-900/30 text-red-200 border border-red-800/50",
    summary: "A lighthouse guides ships to safety. Your Dharma (purpose) guides you. You cannot hit a target you cannot see. Clarity precedes mastery.",
    action: "Write down your 'Personal Mission Statement' today. Defined goals act as a magnet."
  },
  {
    id: 3,
    symbol: "The Sumo Wrestler",
    title: "Kaizen",
    principle: "Continuous, never-ending improvement.",
    icon: <Zap className="w-6 h-6 text-amber-400" />,
    color: "bg-amber-900/30 text-amber-200 border border-amber-800/50",
    summary: "Kaizen is the Japanese art of constant improvement. Mastery is not an event, it is a process. Do the things you fear. Fear is a growth signal.",
    action: "Identify one fear and confront it today. Growth happens outside the comfort zone."
  },
  {
    id: 4,
    symbol: "The Pink Wire Cable",
    title: "Live with Discipline",
    principle: "Willpower is the essential virtue of a fully actualized life.",
    icon: <Shield className="w-6 h-6 text-pink-400" />,
    color: "bg-pink-900/30 text-pink-200 border border-pink-800/50",
    summary: "The cable is made of many thin wires. Alone, they are weak; together, they are unbreakable. Discipline is built by small acts performed daily.",
    action: "Take a 'Vow of Silence' for 15 minutes today to train your willpower muscle."
  },
  {
    id: 5,
    symbol: "The Stopwatch",
    title: "Respect Your Time",
    principle: "Time is your most precious commodity.",
    icon: <Clock className="w-6 h-6 text-blue-400" />,
    color: "bg-blue-900/30 text-blue-200 border border-blue-800/50",
    summary: "You can't stop the clock, but you can manage it. Live as if this is your last day. The poor invest in money; the rich invest in time.",
    action: "Apply the 'Deathbed Test'. Ask: 'Will this matter on my last day?' If no, don't do it."
  },
  {
    id: 6,
    symbol: "The Fragrant Roses",
    title: "Selfless Service",
    principle: "The hand that gives the rose always retains a little fragrance.",
    icon: <Heart className="w-6 h-6 text-rose-400" />,
    color: "bg-rose-900/30 text-rose-200 border border-rose-800/50",
    summary: "The quality of your life comes down to the quality of your contribution. Shift from 'getting' to 'giving'. Significance beats success.",
    action: "Perform one random act of kindness today without expecting anything in return."
  },
  {
    id: 7,
    symbol: "The Diamonds",
    title: "Embrace the Now",
    principle: "The journey is the reward.",
    icon: <Sunrise className="w-6 h-6 text-yellow-400" />,
    color: "bg-yellow-900/30 text-yellow-200 border border-yellow-800/50",
    summary: "Don't sacrifice your happiness for achievement. Walk the path of diamonds—enjoy the small moments right now. Happiness is a choice, not a result.",
    action: "Spend 10 minutes in gratitude for the simple things around you right now."
  }
];

const leadershipRituals = [
  {
    id: 1,
    title: "Link Paycheck to Purpose",
    principle: "Visionary leaders help people see the 'Why' behind their work.",
    summary: "Never let your team forget that their work matters. Connect daily tasks to a larger cause. People don't work for money; they work for meaning.",
    icon: <Briefcase className="w-6 h-6 text-indigo-400" />,
    color: "bg-indigo-900/30 text-indigo-200 border border-indigo-800/50"
  },
  {
    id: 2,
    title: "Manage by Mind, Lead by Heart",
    principle: "People will not follow you if they do not trust you.",
    summary: "The head looks for results; the heart looks for connection. Treat people with courtesy, respect, and love. Be a 'human' leader.",
    icon: <Heart className="w-6 h-6 text-pink-400" />,
    color: "bg-pink-900/30 text-pink-200 border border-pink-800/50"
  },
  {
    id: 3,
    title: "Reward Routinely, Recognize Relentlessly",
    principle: "What gets rewarded gets repeated.",
    summary: "Praise is free but priceless. Catch people doing things right. Be a 'Notice-er' of good work.",
    icon: <Award className="w-6 h-6 text-amber-400" />,
    color: "bg-amber-900/30 text-amber-200 border border-amber-800/50"
  },
  {
    id: 4,
    title: "Surrender to Change",
    principle: "Change is the oxygen of growth.",
    summary: "Don't fear change; drive it. The best leaders are the best learners. Adapt or die.",
    icon: <Flame className="w-6 h-6 text-orange-400" />,
    color: "bg-orange-900/30 text-orange-200 border border-orange-800/50"
  }
];

const tactics = [
  {
    id: "90901",
    title: "The 90/90/1 Rule",
    desc: "For the next 90 days, spend the first 90 minutes of your workday on your single #1 opportunity.",
    icon: <Target className="w-5 h-5 text-red-400" />,
    steps: ["Block 90 mins daily", "Turn off phone/wifi", "Focus on ONE project"]
  },
  {
    id: "202020",
    title: "The 20/20/20 Formula",
    desc: "The perfect morning hour: 20 min Move, 20 min Reflect, 20 min Grow.",
    icon: <Sunrise className="w-5 h-5 text-amber-400" />,
    steps: ["05:00-05:20: Sweat (BDNF Release)", "05:20-05:40: Journal/Pray", "05:40-06:00: Read/Study"]
  },
  {
    id: "traffic",
    title: "The Traffic Light Rule",
    desc: "A simple audit tool to streamline your performance and cut out the noise.",
    icon: <Compass className="w-5 h-5 text-green-400" />,
    steps: ["Green: What should I START doing?", "Yellow: What should I CONTINUE doing?", "Red: What should I STOP doing?"]
  },
  {
    id: "daily5",
    title: "The Daily 5",
    desc: "Success is a numbers game. 5 little wins a day = 1825 wins a year.",
    icon: <CheckCircle2 className="w-5 h-5 text-blue-400" />,
    steps: ["List 5 micro-goals every morning", "Execute them", "Review them at night"]
  }
];

// --- STORY VAULT & LIBRARY DATA ---

const fables = [
  {
    id: "f1",
    title: "The Collapse of Julian Mantle",
    book: "The Monk Who Sold His Ferrari",
    story: "Julian Mantle was a superstar lawyer, driven by greed and status. He worked 18-hour days, wore $3000 suits, and defined success by his bank account. One day, right in the middle of a courtroom argument, he collapsed from a massive heart attack. It was his wake-up call. He realized his 'success' was empty. He sold his Ferrari, his mansion, and traveled to India to find the Sages of Sivana.",
    lesson: "A crisis is often a blessing in disguise. Don't wait for a heart attack to examine your priorities."
  },
  {
    id: "f2",
    title: "The Golden Buddha",
    book: "Discover Your Destiny",
    story: "Monks in Thailand had a solid gold Buddha. To protect it from invaders, they covered it in layers of mud and clay. Years passed, and people forgot it was gold. One day, a young monk noticed a crack in the clay and saw a glimmer. He chipped away the mud to reveal the pure gold underneath.",
    lesson: "You are the Golden Buddha. You have covered your gold (genius) with the mud of fear and social conditioning. Your job is to chip away the mud."
  },
  {
    id: "f3",
    title: "The Empty Teacup",
    book: "The Monk Who Sold His Ferrari",
    story: "A philosopher visited a Zen master. The philosopher talked and talked about how much he knew. The master poured tea into the visitor's cup and kept pouring even after it overflowed. 'Stop!' cried the philosopher. 'The cup is full!' The master smiled: 'Like this cup, you are full of your own opinions. How can I teach you unless you first empty your cup?'",
    lesson: "Shoshin (Beginner's Mind). You cannot learn if you think you already know. Stay humble."
  },
  {
    id: "f4",
    title: "The Peter Principle",
    book: "Family Wisdom",
    story: "A father learns that the best way to inspire his children is not to preach to them, but to work on himself. He realizes his children are watching his example far more than they are listening to his words.",
    lesson: "The best way to lead your family is to become a better person yourself. Leadership begins at home."
  }
];

const talismans = [
  { stage: 1, title: "The Globe", meaning: "The First Stage: Ignorance. We are asleep at the wheel, living by accident rather than design." },
  { stage: 2, title: "The Pyramid", meaning: "The Second Stage: The Call. Life sends us a wake-up call (crisis) to shift us." },
  { stage: 3, title: "The Sun", meaning: "The Third Stage: The Search. We begin to seek answers, read books, and find mentors." },
  { stage: 4, title: "The Moon", meaning: "The Fourth Stage: The Choice. We must choose to leave the crowd and walk the path of mastery." }
];

const insights101 = [
  "Sleep Less. This is one of the best investments you can make to make your life more productive.",
  "Carry a Goal Card. Write your top 3 goals on a card and carry it in your wallet.",
  "Burn Your Boats. Retreat is easy when you have the option. When you have no choice, you succeed.",
  "Practice Tough Love. Discipline is loving enough to demand your best.",
  "Go on a News Fast. Stop poisoning your mind with the negativity of the daily news.",
  "Master Your Mornings. The way you begin your day determines the way you will live your day.",
  "Speak Like a Superstar. Use 'challenge' instead of 'problem'. Words shape reality.",
  "Plant a Tree. It is a symbol of giving back to the earth and leaving a legacy.",
  "Take a Sabbatical. Step away from your routine to gain perspective.",
  "Join the 5 AM Club. Your victory hour is the golden hour.",
  "Drink Fresh Fruit Juice. Vitality is the fuel for your rocket ship.",
  "Write a Thank You Note Daily. Gratitude is the antidote to fear.",
  "See Your Troubles as Blessings. Pain is a teacher. Embrace the lesson.",
  "Learn to Say No. If it's not a 'Hell Yes', it's a 'No'.",
  "Honor Your Past. It brought you here. But don't live in it.",
  "Take a Daily Walk. Motion creates emotion. Walking clears the mind.",
  "Be a Great Listener. Listening is the ultimate act of respect.",
  "Find a Mentor. Don't reinvent the wheel. Stand on the shoulders of giants.",
  "Create a 'Stop Doing' List. Identifying what drags you down is as important as what lifts you up.",
  "Take Risks. Life favors the bold. The biggest risk is taking no risk at all."
];

const familyWisdoms = [
  { title: "The 5 Masteries", desc: "1. Leadership 2. Teaching 3. Loving 4. Managing 5. Living" },
  { title: "The Family Culture", desc: "Create a 'Family Mission Statement' together. What does your family stand for?" },
  { title: "The Trust Account", desc: "Every kindness deposits trust. Every broken promise withdraws it. Keep the balance high." },
  { title: "The Ritual of Unity", desc: "Have one meal together every day. No phones. Just connection." }
];

const quotes = [
  "Small daily improvements over time lead to stunning results.",
  "Be so good they can't ignore you.",
  "Your days are your life in miniature.",
  "To double your income, triple your investment in self-development.",
  "Victims recite problems; leaders provide solutions.",
  "The hand that gives is the hand that gathers.",
  "Ordinary people love entertainment. Extraordinary people adore education."
];

// --- COMPONENTS ---

const Modal = ({ isOpen, onClose, title, children, colorClass = "bg-slate-900" }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className={\`\${colorClass} w-full max-w-lg rounded-2xl shadow-2xl border border-slate-800 overflow-hidden relative max-h-[90vh] flex flex-col animate-scale-up\`}>
        <div className="flex justify-between items-center p-6 border-b border-slate-800 shrink-0">
          <h2 className="text-xl font-bold text-white font-serif">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto text-slate-300">
          {children}
        </div>
      </div>
    </div>
  );
};

const Nav = ({ activeTab, setActiveTab, mobileMenuOpen, setMobileMenuOpen }) => (
  <nav className="bg-slate-950/80 backdrop-blur-xl text-white p-4 sticky top-0 z-50 shadow-xl border-b border-slate-900">
    <div className="max-w-4xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2 font-serif cursor-pointer" onClick={() => setActiveTab('DASHBOARD')}>
        <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-slate-900 font-bold text-lg shadow-[0_0_15px_rgba(245,158,11,0.5)]">T</div>
        <span className="text-xl font-bold tracking-wide">TITAN<span className="font-light text-amber-500">PROTOCOL</span></span>
      </div>
      
      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6 text-xs font-bold tracking-widest uppercase">
        {['DASHBOARD', 'WISDOM', 'LIBRARY', 'TACTICS', 'JOURNAL'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={\`\${activeTab === tab ? 'text-amber-500' : 'text-slate-400 hover:text-white'} transition-all duration-300\`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>
    </div>

    {/* Mobile Menu */}
    {mobileMenuOpen && (
      <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900 p-4 flex flex-col gap-4 border-b border-slate-800 shadow-2xl z-50 animate-fade-in-down">
        {['DASHBOARD', 'WISDOM', 'LIBRARY', 'TACTICS', 'JOURNAL'].map((tab) => (
          <button 
            key={tab}
            onClick={() => { setActiveTab(tab); setMobileMenuOpen(false); }}
            className={\`text-left p-3 rounded-lg font-bold tracking-wider \${activeTab === tab ? 'bg-slate-800 text-amber-500 border-l-4 border-amber-500' : 'text-slate-300 hover:bg-slate-800'}\`}
          >
            {tab}
          </button>
        ))}
      </div>
    )}
  </nav>
);

const DailyQuote = () => {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  return (
    <div className="bg-gradient-to-r from-amber-600 to-orange-700 text-white p-8 rounded-2xl shadow-xl mb-8 relative overflow-hidden group border border-amber-500/20">
      <div className="absolute top-0 right-0 opacity-10 transform translate-x-8 -translate-y-8 transition-transform duration-700 group-hover:scale-110">
        <Feather className="w-40 h-40" />
      </div>
      <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4 opacity-70 flex items-center gap-2">
        <Zap className="w-3 h-3" /> Daily Insight
      </p>
      <p className="text-xl md:text-3xl font-serif italic leading-relaxed text-shadow-sm text-white">"{quote}"</p>
      <div className="mt-6 flex items-center gap-3 opacity-90">
        <div className="h-0.5 w-12 bg-white/50"></div>
        <span className="text-sm font-bold tracking-wide">Robin Sharma</span>
      </div>
    </div>
  );
};

const RitualTracker = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Rise at 5 AM", completed: false, category: "Willpower", sub: "The Victory Hour" },
    { id: 2, text: "20 Mins Move", completed: false, category: "Health", sub: "Sweat releases BDNF" },
    { id: 3, text: "20 Mins Reflect", completed: false, category: "Soul", sub: "Journal & Plan" },
    { id: 4, text: "20 Mins Grow", completed: false, category: "Mind", sub: "Study Greatness" },
    { id: 5, text: "90/90/1 Session", completed: false, category: "Focus", sub: "Deep Work Block" }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const progress = Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

  return (
    <div className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-6 mb-8 relative overflow-hidden">
      {progress === 100 && (
         <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center z-10 pointer-events-none animate-pulse">
            <Award className="w-48 h-48 text-emerald-500/20" />
         </div>
      )}

      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sunrise className="text-amber-500" /> 
            Protocol Tracker
          </h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Win the morning, Win the day</p>
        </div>
        <div className="text-right">
           <span className="text-3xl font-bold text-white">{progress}%</span>
        </div>
      </div>

      <div className="w-full bg-slate-800 h-3 rounded-full mb-8 overflow-hidden">
        <div 
          className={\`h-full transition-all duration-700 ease-out \${progress === 100 ? 'bg-emerald-500' : 'bg-amber-500'}\`}
          style={{ width: \`\${progress}%\` }}
        ></div>
      </div>

      <div className="space-y-3 relative z-20">
        {tasks.map(task => (
          <button 
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={\`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 group \${
              task.completed 
                ? 'bg-emerald-900/20 border-emerald-800/50' 
                : 'bg-slate-800/50 border-slate-800 hover:border-amber-500/50 hover:bg-slate-800'
            }\`}
          >
            <div className="flex items-center gap-4 text-left">
              <div className={\`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all \${
                task.completed ? 'bg-emerald-500 border-emerald-500 scale-110' : 'border-slate-600 group-hover:border-amber-500'
              }\`}>
                {task.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
              </div>
              <div>
                <span className={\`font-bold block \${task.completed ? 'text-emerald-400 line-through decoration-emerald-500/50' : 'text-slate-200'}\`}>
                  {task.text}
                </span>
                <span className="text-xs text-slate-500 font-medium">{task.sub}</span>
              </div>
            </div>
            <span className={\`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border \${
               task.completed 
               ? 'bg-emerald-900/30 text-emerald-400 border-emerald-800' 
               : 'bg-slate-900 text-slate-500 border-slate-700'
            }\`}>
              {task.category}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

const WisdomCard = ({ virtue }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:border-amber-500/30">
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-5">
            <div className={\`p-4 rounded-2xl \${virtue.color} group-hover:scale-110 transition-transform duration-300 shadow-sm\`}>
              {virtue.icon}
            </div>
            <div>
              {virtue.symbol && <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1">{virtue.symbol}</p>}
              <h3 className="text-lg font-bold text-white">{virtue.title}</h3>
              <p className="text-slate-400 text-sm mt-1 line-clamp-1 group-hover:line-clamp-none transition-all">{virtue.principle}</p>
            </div>
          </div>
          <button className={\`text-slate-600 hover:text-amber-500 transition-colors p-2 \${expanded ? 'bg-slate-800 rounded-full' : ''}\`}>
            <ChevronRight className={\`transform transition-transform duration-300 \${expanded ? 'rotate-90 text-amber-500' : ''}\`} />
          </button>
        </div>
      </div>
      
      {expanded && (
        <div className="px-6 pb-6 pt-2 bg-slate-900 animate-fade-in">
          <div className="h-px w-full bg-slate-800 mb-6"></div>
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold text-white mb-2 uppercase tracking-wide flex items-center gap-2">
                 <BookOpen className="w-4 h-4 text-slate-500" /> Deep Dive
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-amber-900 pl-4">{virtue.summary}</p>
            </div>
            
            {virtue.action && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 rounded-xl border border-slate-700">
                <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Play className="w-3 h-3" /> Titan Action Step
                </h4>
                <p className="text-slate-200 font-bold text-sm">{virtue.action}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const TacticCard = ({ tactic }) => (
  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/50 transition-all hover:shadow-lg flex flex-col h-full group">
    <div className="flex items-center gap-3 mb-4">
      <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-amber-900/20 transition-colors">
        {tactic.icon}
      </div>
      <h3 className="font-bold text-white">{tactic.title}</h3>
    </div>
    <p className="text-sm text-slate-400 mb-6 flex-grow">{tactic.desc}</p>
    <div className="bg-slate-950 rounded-xl p-4 border border-slate-800">
      <h4 className="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-3">Protocol Steps:</h4>
      <ul className="space-y-2">
        {tactic.steps.map((step, i) => (
          <li key={i} className="text-xs font-medium text-slate-300 flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
            {step}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const JournalEntry = () => (
  <div className="max-w-2xl mx-auto">
    <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-800 text-center mb-8">
      <BookOpen className="w-12 h-12 text-amber-500 mx-auto mb-4" />
      <h2 className="text-2xl font-serif font-bold text-white mb-2">The Legacy Journal</h2>
      <p className="text-slate-400 mb-8">"Who will cry when you die?" Reflect on your contribution today.</p>
      
      <div className="text-left space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">The "Daily 5" Wins</label>
          <p className="text-xs text-slate-500 mb-2">Write 5 small goals you achieved today.</p>
          <textarea className="w-full p-4 rounded-xl border border-slate-700 bg-slate-950 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none h-32 resize-none placeholder-slate-600" placeholder="1. ..."></textarea>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">The Gratitude Audit</label>
          <textarea className="w-full p-4 rounded-xl border border-slate-700 bg-slate-950 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none h-24 resize-none placeholder-slate-600" placeholder="I am grateful for..."></textarea>
        </div>
        <button className="w-full bg-amber-500 text-slate-900 font-bold py-4 rounded-xl hover:bg-amber-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transform active:scale-95 duration-200">
          <Award className="w-5 h-5" /> Save Daily Reflection
        </button>
      </div>
    </div>
  </div>
);

// --- LIBRARY TAB ---

const LibraryTab = () => {
  const [subTab, setSubTab] = useState('FABLES'); // FABLES | 101 | FAMILY | DESTINY
  const [randomInsight, setRandomInsight] = useState(null);

  const spinOracle = () => {
    const randomIndex = Math.floor(Math.random() * insights101.length);
    setRandomInsight(insights101[randomIndex]);
  };

  return (
    <div className="animate-fade-in">
       <header className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-white">The Story Vault</h1>
          <p className="text-slate-400 mt-2">Parables, excerpts, and lessons from the complete archives.</p>
       </header>
       
       <div className="flex gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
         {['FABLES', '101 INSIGHTS', 'FAMILY WISDOM', 'DESTINY'].map(t => (
           <button 
             key={t}
             onClick={() => setSubTab(t)}
             className={\`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all \${subTab === t ? 'bg-amber-500 text-slate-900 shadow-md' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700 hover:text-white'}\`}
           >
             {t}
           </button>
         ))}
       </div>

       <div className="space-y-6">
         {subTab === 'FABLES' && (
           <div className="grid gap-6">
             {fables.map(fable => (
               <div key={fable.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/30 transition-all group">
                 <div className="flex items-center gap-2 mb-3">
                   <Scroll className="w-5 h-5 text-amber-500" />
                   <span className="text-xs font-bold uppercase text-slate-500">{fable.book}</span>
                 </div>
                 <h3 className="text-xl font-bold text-white mb-4">{fable.title}</h3>
                 <div className="bg-slate-950 p-4 rounded-xl mb-4 italic text-slate-400 font-serif leading-relaxed border-l-4 border-amber-600">
                   "{fable.story}"
                 </div>
                 <div className="flex items-start gap-2 text-sm text-slate-300 bg-amber-900/10 p-3 rounded-lg border border-amber-900/30">
                   <Zap className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                   <p><span className="font-bold text-amber-500">The Lesson:</span> {fable.lesson}</p>
                 </div>
               </div>
             ))}
           </div>
         )}

         {subTab === '101 INSIGHTS' && (
           <div className="space-y-6">
             {/* The Oracle Box */}
             <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden text-center">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Compass className="w-32 h-32 text-amber-500" />
                </div>
                
                <h3 className="text-xl font-serif font-bold mb-2 relative z-10 text-amber-500">Consult The Oracle</h3>
                <p className="text-slate-400 text-sm mb-6 relative z-10">Tap to receive a random lesson from "Who Will Cry When You Die?"</p>
                
                {randomInsight && (
                  <div className="bg-slate-950/50 backdrop-blur-md p-6 rounded-xl mb-6 border border-amber-500/20 animate-scale-up">
                    <p className="text-lg font-medium text-amber-200">"{randomInsight}"</p>
                  </div>
                )}
                
                <button 
                  onClick={spinOracle}
                  className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center gap-2 mx-auto relative z-10 shadow-lg shadow-amber-900/20 active:scale-95"
                >
                  <Shuffle className="w-5 h-5" /> {randomInsight ? "Spin Again" : "Reveal Insight"}
                </button>
             </div>

             <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
               <div className="p-4 bg-slate-950 border-b border-slate-800">
                  <h4 className="font-bold text-slate-300 flex items-center gap-2">
                    <Book className="w-4 h-4 text-slate-500" /> Full List
                  </h4>
               </div>
               <div className="divide-y divide-slate-800 max-h-[400px] overflow-y-auto">
                  {insights101.map((insight, i) => (
                    <div key={i} className="p-4 hover:bg-slate-800 transition-colors flex gap-4 text-sm">
                      <span className="font-bold text-amber-600 font-mono text-xs mt-0.5">{i+1}</span>
                      <p className="text-slate-400">{insight}</p>
                    </div>
                  ))}
               </div>
             </div>
           </div>
         )}

         {subTab === 'FAMILY WISDOM' && (
           <div className="grid gap-4">
             {familyWisdoms.map((item, i) => (
               <div key={i} className="bg-indigo-900/20 border border-indigo-800/50 p-6 rounded-2xl hover:bg-indigo-900/30 transition-colors">
                 <div className="flex items-center gap-3 mb-3">
                   <Users className="w-6 h-6 text-indigo-400" />
                   <h3 className="font-bold text-indigo-200 text-lg">{item.title}</h3>
                 </div>
                 <p className="text-indigo-300 leading-relaxed">{item.desc}</p>
               </div>
             ))}
           </div>
         )}

         {subTab === 'DESTINY' && (
           <div className="space-y-6">
              <div className="bg-gradient-to-br from-indigo-950 to-slate-900 p-8 rounded-2xl text-white relative overflow-hidden border border-indigo-900/50">
                 <div className="absolute top-0 right-0 opacity-10"><Map className="w-48 h-48"/></div>
                 <h2 className="text-2xl font-serif font-bold mb-2 text-indigo-300">The Secret Letters</h2>
                 <p className="text-slate-400 mb-6">The 7 Stages of Self-Awakening & The Talismans.</p>
                 <div className="grid gap-4 relative z-10">
                   {talismans.map((t, i) => (
                     <div key={i} className="bg-slate-950/50 backdrop-blur-sm p-4 rounded-xl border border-indigo-500/20 hover:border-indigo-500/40 transition-colors">
                        <div className="flex items-center gap-3 mb-2 text-amber-500 font-bold uppercase tracking-wider text-xs">
                          <Key className="w-3 h-3" /> Stage {t.stage}
                        </div>
                        <h3 className="font-bold text-lg mb-1 text-white">{t.title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">{t.meaning}</p>
                     </div>
                   ))}
                 </div>
              </div>
           </div>
         )}
       </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [wisdomMode, setWisdomMode] = useState('personal'); 
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState('none'); 

  // Mission State
  const [big5Goals, setBig5Goals] = useState(["", "", "", "", ""]);
  
  // Health State
  const [healthTasks, setHealthTasks] = useState([
    { id: 1, text: "Drink 1L Water (Morning)", iconId: 'droplet', done: false },
    { id: 2, text: "Eat Living Foods (Greens)", iconId: 'leaf', done: false },
    { id: 3, text: "10,000 Steps / Sweat", iconId: 'dumbbell', done: false },
    { id: 4, text: "Tech Detox (1hr before bed)", iconId: 'moon', done: false }
  ]);

  const toggleHealth = (id) => {
    setHealthTasks(healthTasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const updateBig5 = (index, value) => {
    const newGoals = [...big5Goals];
    newGoals[index] = value;
    setBig5Goals(newGoals);
  };

  const getHealthIcon = (id) => {
    switch(id) {
      case 'droplet': return <Droplets className="w-4 h-4 text-blue-400"/>;
      case 'leaf': return <Leaf className="w-4 h-4 text-emerald-400"/>;
      case 'dumbbell': return <Dumbbell className="w-4 h-4 text-orange-400"/>;
      case 'moon': return <Moon className="w-4 h-4 text-indigo-400"/>;
      default: return <Heart className="w-4 h-4 text-red-400"/>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 pb-12 selection:bg-amber-500/30">
      <Nav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />

      {/* --- MODALS --- */}
      
      {/* Mission Modal */}
      <Modal 
        isOpen={activeModal === 'mission'} 
        onClose={() => setActiveModal('none')}
        title="Mission Control: The Big 5"
        colorClass="bg-slate-900"
      >
        <p className="text-sm text-slate-400 mb-6">
          "The tragedy of life is not death, but what we let die inside of us while we live." 
          <br/><strong>Define the 5 absolute best things that must happen this year.</strong>
        </p>
        <div className="space-y-4">
          {big5Goals.map((goal, i) => (
            <div key={i} className="flex gap-4 items-center">
              <span className="font-bold text-red-400 text-2xl w-8">0{i+1}</span>
              <input 
                type="text" 
                value={goal}
                onChange={(e) => updateBig5(i, e.target.value)}
                placeholder={\`Big Goal #\${i+1}...\`}
                className="w-full p-3 rounded-xl border border-red-900/50 focus:outline-none focus:ring-2 focus:ring-red-500 bg-slate-950 text-white shadow-sm placeholder-slate-600"
              />
            </div>
          ))}
        </div>
        <button 
          onClick={() => setActiveModal('none')}
          className="mt-6 w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl transition-colors"
        >
          Lock In Targets
        </button>
      </Modal>

      {/* Health Modal */}
      <Modal 
        isOpen={activeModal === 'health'} 
        onClose={() => setActiveModal('none')}
        title="MegaLiving Vitality Tracker"
        colorClass="bg-slate-900"
      >
        <div className="text-center mb-6">
           <Heart className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
           <p className="text-sm text-slate-400">"Health is the crown on the well person's head that only the ill person can see."</p>
        </div>

        <div className="space-y-3">
          {healthTasks.map(task => (
             <button 
             key={task.id}
             onClick={() => toggleHealth(task.id)}
             className={\`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 \${
               task.done 
                 ? 'bg-emerald-900/30 border-emerald-800 shadow-inner' 
                 : 'bg-slate-950 border-slate-800 hover:border-emerald-500/50 hover:shadow-md'
             }\`}
           >
             <div className="flex items-center gap-4 text-left">
               <div className={\`p-2 rounded-full \${task.done ? 'bg-emerald-600 text-white' : 'bg-emerald-900/50'}\`}>
                 {getHealthIcon(task.iconId)}
               </div>
               <span className={\`font-bold \${task.done ? 'text-emerald-400 line-through decoration-emerald-500/50' : 'text-slate-300'}\`}>
                 {task.text}
               </span>
             </div>
             {task.done && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
           </button>
          ))}
        </div>
      </Modal>


      <main className="max-w-4xl mx-auto px-4 pt-8">
        
        {activeTab === 'DASHBOARD' && (
          <div className="animate-fade-in space-y-8">
            <header className="flex justify-between items-end">
              <div>
                <h1 className="text-3xl font-serif font-bold text-white">Welcome back, Titan.</h1>
                <p className="text-slate-400 mt-2 font-medium">Own your morning. Elevate your life.</p>
              </div>
              <div className="hidden md:block text-right">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Current Focus</div>
                <div className="inline-block bg-amber-900/30 border border-amber-700/50 text-amber-400 px-3 py-1 rounded-full text-xs font-bold">90/90/1 Rule</div>
              </div>
            </header>
            
            <DailyQuote />
            <RitualTracker />

            <div className="grid md:grid-cols-3 gap-6">
               <div 
                 onClick={() => { setActiveTab('WISDOM'); setWisdomMode('personal'); }}
                 className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col justify-between h-48 relative overflow-hidden group cursor-pointer hover:-translate-y-1 transition-transform duration-300 border border-slate-800 hover:border-amber-500/30"
                >
                 <div className="absolute right-0 top-0 w-32 h-32 bg-amber-500 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                 <div className="relative z-10">
                   <div className="bg-slate-800 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                      <Brain className="w-5 h-5 text-amber-500" />
                   </div>
                   <h3 className="text-lg font-bold mb-1">Learning Lab</h3>
                   <p className="text-slate-400 text-xs">Resume: The Greatness Guide</p>
                 </div>
                 <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                   <div className="bg-amber-600 w-2/3 h-full"></div>
                 </div>
               </div>
               
               <div 
                 onClick={() => setActiveModal('mission')}
                 className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-48 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 duration-300 group hover:border-red-500/30"
               >
                 <div className="bg-red-900/20 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-900/40 transition-colors">
                    <Target className="w-5 h-5 text-red-500" />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold mb-1 text-white">Mission Control</h3>
                   <p className="text-slate-400 text-xs">Set Your "Big 5" Goals</p>
                 </div>
               </div>

               <div 
                 onClick={() => setActiveModal('health')}
                 className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-48 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 duration-300 group hover:border-emerald-500/30"
               >
                 <div className="bg-emerald-900/20 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-900/40 transition-colors">
                    <Heart className="w-5 h-5 text-emerald-500" />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold mb-1 text-white">Health & Vitality</h3>
                   <p className="text-slate-400 text-xs">MegaLiving Checklist</p>
                 </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'WISDOM' && (
          <div className="animate-fade-in">
             <header className="mb-8 text-center">
              <h1 className="text-3xl font-serif font-bold text-white">The Knowledge Vault</h1>
              <p className="text-slate-400 mt-2">Timeless principles for Personal and Professional Mastery.</p>
            </header>
            
            <div className="flex justify-center gap-4 mb-8">
              <button 
                onClick={() => setWisdomMode('personal')}
                className={\`px-6 py-2 rounded-full text-sm font-bold transition-all \${wisdomMode === 'personal' ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/20' : 'bg-slate-900 text-slate-400 border border-slate-700 hover:bg-slate-800'}\`}
              >
                Personal Mastery
              </button>
              <button 
                onClick={() => setWisdomMode('leadership')}
                className={\`px-6 py-2 rounded-full text-sm font-bold transition-all \${wisdomMode === 'leadership' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 border border-slate-700 hover:bg-slate-800'}\`}
              >
                Leadership Wisdom
              </button>
            </div>

            <div className="space-y-4">
              {wisdomMode === 'personal' ? (
                personalVirtues.map(virtue => (
                  <WisdomCard key={virtue.id} virtue={virtue} />
                ))
              ) : (
                leadershipRituals.map(virtue => (
                  <WisdomCard key={virtue.id} virtue={virtue} />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'LIBRARY' && <LibraryTab />}

        {activeTab === 'TACTICS' && (
          <div className="animate-fade-in">
             <header className="mb-8">
              <h1 className="text-3xl font-serif font-bold text-white">Execution Tactics</h1>
              <p className="text-slate-400 mt-2">The "How-To" of Greatness. Ideas without execution are delusions.</p>
            </header>
            <div className="grid md:grid-cols-2 gap-4">
              {tactics.map(tactic => (
                <TacticCard key={tactic.id} tactic={tactic} />
              ))}
            </div>
            
            <div className="mt-8 bg-slate-900 rounded-2xl p-8 text-center text-white relative overflow-hidden border border-slate-800">
               <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
               <h3 className="text-2xl font-serif font-bold mb-4 relative z-10 text-amber-500">"The 1% Rule"</h3>
               <p className="text-slate-300 max-w-lg mx-auto mb-6 relative z-10">
                 Don't try to change your life in a day. Improve by 1% every single day. In 70 days, you will be twice as good.
               </p>
               <button className="bg-amber-600 text-white font-bold px-8 py-3 rounded-full hover:bg-amber-500 transition-colors relative z-10 shadow-lg shadow-amber-900/20">
                 Start My 1% Today
               </button>
            </div>
          </div>
        )}

        {activeTab === 'JOURNAL' && (
          <div className="animate-fade-in">
            <JournalEntry />
          </div>
        )}

      </main>
    </div>
  );
}
`;

// --- 3. EXECUTION ---
log('Starting setup...');

// Root files
createFile('package.json', packageJson);
createFile('vite.config.js', viteConfig);
createFile('tailwind.config.js', tailwindConfig);
createFile('postcss.config.js', postcssConfig);
createFile('index.html', indexHtml);
createFile('.gitignore', gitIgnore);

// Src files
createFile('src/main.jsx', mainJsx);
createFile('src/index.css', indexCss);
createFile('src/App.jsx', appJsx);

log('Setup complete! 🚀');
log('Next steps:');
log('1. Run: npm install');
log('2. Run: npm run dev');