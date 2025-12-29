"use client";

import React, { useState, useEffect, ChangeEvent } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  AlertTriangle, 
  BookOpen, 
  Trophy,
  Brain,
  Server,
  Layout,
  Container,
  Trash2,
  Download,
  Upload
} from 'lucide-react';

// --- TYPES ---
type Resource = {
  name: string;
  type: string;
  link: string;
};

type Task = {
  id: string;
  text: string;
};

type Phase = {
  id: string;
  title: string;
  dates: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  project: string;
  resources: Resource[];
  tasks: Task[];
};

type Gotcha = {
  title: string;
  desc: string;
};

// --- DATA: The Finalized Roadmap ---
const ROADMAP_DATA: Phase[] = [
  {
    id: 'phase1',
    title: 'Phase 1: Frontend Architect',
    dates: 'Jan - March',
    icon: <Layout className="w-6 h-6 text-blue-400" />,
    color: 'blue',
    description: 'Master the "Face" of the application. Design in Figma, build in Next.js.',
    project: 'The Student Nexus',
    resources: [
      { name: 'Figma UI/UX Essentials (BYOL)', type: 'YouTube', link: 'https://www.youtube.com/playlist?list=PLttcEXjN1UcHu4tCUSNhhuQ4riGARGeap' },
      { name: 'Meta Front-End Certificate (Courses 1, 2, 5, 6)', type: 'Coursera', link: 'https://www.coursera.org/professional-certificates/meta-front-end-developer' },
      { name: 'Next.js 14 Full Course (Codevolution)', type: 'YouTube', link: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwjOKd6gdf4QtV1uYNiQnruI' },
      { name: 'Next.js Documentation', type: 'Docs', link: 'https://nextjs.org/docs' }
    ],
    tasks: [
      { id: 'p1-t1', text: 'Watch Figma Essentials (Videos 1-15)' },
      { id: 'p1-t2', text: 'Practice: Clone WhatsApp UI in Figma' },
      { id: 'p1-t3', text: 'Meta Course 1: Intro to Front-End' },
      { id: 'p1-t4', text: 'Meta Course 2: Programming with JS' },
      { id: 'p1-t5', text: 'Meta Course 5: React Basics' },
      { id: 'p1-t6', text: 'Meta Course 6: Advanced React' },
      { id: 'p1-t7', text: 'Codevolution: Next.js App Router & Server Components' },
      { id: 'p1-t8', text: 'Build Project: The Student Nexus (Frontend Only)' },
      { id: 'p1-t9', text: 'Deploy Portfolio to Vercel' }
    ]
  },
  {
    id: 'phase2',
    title: 'Phase 2: Backend Engineer',
    dates: 'May - July',
    icon: <Server className="w-6 h-6 text-green-400" />,
    color: 'green',
    description: 'Build the "Brain". High-performance Python APIs with FastAPI and SQL.',
    project: 'Placement Analytics Suite',
    resources: [
      { name: 'Meta Back-End Certificate (Courses 2, 4 ONLY)', type: 'Coursera', link: 'https://www.coursera.org/professional-certificates/meta-back-end-developer' },
      { name: 'FastAPI Specialization (Packt)', type: 'Coursera', link: 'https://www.coursera.org/specializations/packt-ultimate-guide-to-fast-api-and-backend-development' },
      { name: 'FastAPI Documentation', type: 'Docs', link: 'https://fastapi.tiangolo.com/' }
    ],
    tasks: [
      { id: 'p2-t1', text: 'Meta Course 2: Python Syntax Refresher' },
      { id: 'p2-t2', text: 'Meta Course 4: Intro to Databases (SQL)' },
      { id: 'p2-t3', text: 'FastAPI: Hello World & Routing' },
      { id: 'p2-t4', text: 'FastAPI: Pydantic Data Validation' },
      { id: 'p2-t5', text: 'Database: Design ER Diagram for Placement App' },
      { id: 'p2-t6', text: 'Integration: Connect FastAPI to PostgreSQL (Supabase)' },
      { id: 'p2-t7', text: 'Testing: Test all APIs with Postman' },
      { id: 'p2-t8', text: 'Build Project: Placement Analytics Backend' }
    ]
  },
  {
    id: 'phase3',
    title: 'Phase 3: AI Innovator',
    dates: 'Aug - Oct',
    icon: <Brain className="w-6 h-6 text-purple-400" />,
    color: 'purple',
    description: 'Create "MockMate". Give your app a brain using RAG and Agents.',
    project: 'MockMate Capstone',
    resources: [
      { name: 'Generative AI with LLMs (AWS)', type: 'Coursera', link: 'https://www.coursera.org/learn/generative-ai-with-llms' },
      { name: 'Agentic AI with LangChain (IBM)', type: 'Coursera', link: 'https://www.coursera.org/learn/agentic-ai-with-langchain-and-langgraph' },
      { name: 'LangChain Docs', type: 'Docs', link: 'https://python.langchain.com/docs/introduction/' }
    ],
    tasks: [
      { id: 'p3-t1', text: 'Script 1: Connect to Gemini/OpenAI API' },
      { id: 'p3-t2', text: 'Script 2: Vector Embeddings (PDF to Numbers)' },
      { id: 'p3-t3', text: 'Build RAG Pipeline (Chat with Resume)' },
      { id: 'p3-t4', text: 'Design Agent Flow (Interviewer vs Grader)' },
      { id: 'p3-t5', text: 'Implement Computer Vision (Liveness Check via Frontend)' },
      { id: 'p3-t6', text: 'Build Project: MockMate Final Integration' },
      { id: 'p3-t7', text: 'Record Demo Video' }
    ]
  },
  {
    id: 'phase4',
    title: 'Phase 4: DevOps Engineer',
    dates: 'Nov - Dec',
    icon: <Container className="w-6 h-6 text-orange-400" />,
    color: 'orange',
    description: 'Deploy to Production. Dockerize everything and set up CI/CD.',
    project: 'Automated Cloud Pipeline',
    resources: [
      { name: 'IBM Full Stack Cloud (Course 10: Docker)', type: 'Coursera', link: 'https://www.coursera.org/learn/introduction-to-containers-kubernetes-and-openshift' },
      { name: 'Docker Docs', type: 'Docs', link: 'https://docs.docker.com/get-started/' }
    ],
    tasks: [
      { id: 'p4-t1', text: 'Write Dockerfile for Next.js & FastAPI' },
      { id: 'p4-t2', text: 'Create docker-compose.yml' },
      { id: 'p4-t3', text: 'Launch AWS EC2 Instance (Free Tier)' },
      { id: 'p4-t4', text: 'Setup GitHub Actions (CI/CD Pipeline)' },
      { id: 'p4-t5', text: 'Configure Nginx as Reverse Proxy' },
      { id: 'p4-t6', text: 'Final Polish: Add Health Checks' }
    ]
  }
];

const GOTCHAS: Gotcha[] = [
  {
    title: 'The Webcam Latency Bug',
    desc: 'Do NOT try to stream video to Python/OpenCV backend. It will lag. Use "face-api.js" or "MediaPipe" in the React Frontend for Liveness Detection.'
  },
  {
    title: 'Meta vs. Next.js Syntax',
    desc: 'Meta teaches standard React. Next.js uses "Server Components". If you use `useState` or `useEffect`, you MUST put "use client" at the top of the file.'
  },
  {
    title: 'The Render/Free-Tier Sleep',
    desc: 'Free backends sleep after 15 mins. Your demo will fail if it sleeps. Use a Cron Job to ping your API every 10 mins during interview season.'
  },
  {
    title: 'The April Gap',
    desc: 'There is a gap between Phase 1 and 2. Use April strictly for DSA Revision (LeetCode) and Final Exams. Do not start Phase 2 early.'
  }
];

// --- COMPONENTS ---

const ProgressBar = ({ progress, color }: { progress: number; color: string }) => (
  <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
    <div 
      className={`h-2.5 rounded-full transition-all duration-500 bg-${color}-500`} 
      style={{ width: `${progress}%` }}
    ></div>
  </div>
);

export default function Home() {
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [expandedPhase, setExpandedPhase] = useState<string | null>('phase1');
  const [showGotchas, setShowGotchas] = useState(false);

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('roadmapProgress');
    if (saved) {
      setCompletedTasks(JSON.parse(saved));
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('roadmapProgress', JSON.stringify(completedTasks));
  }, [completedTasks]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const newState = { ...prev, [taskId]: !prev[taskId] };
      return newState;
    });
  };

  const calculatePhaseProgress = (phase: Phase) => {
    const total = phase.tasks.length;
    const completed = phase.tasks.filter(t => completedTasks[t.id]).length;
    return Math.round((completed / total) * 100);
  };

  const calculateTotalProgress = () => {
    const allTasks = ROADMAP_DATA.flatMap(p => p.tasks);
    const completed = allTasks.filter(t => completedTasks[t.id]).length;
    return Math.round((completed / allTasks.length) * 100);
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setCompletedTasks({});
      localStorage.removeItem('roadmapProgress');
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(completedTasks, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'roadmap_progress.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImport = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setCompletedTasks(imported);
        alert('Progress loaded successfully!');
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-700">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Full Stack + AI Roadmap
            </h1>
            <p className="text-gray-400 mt-2">Design • Engineering • Intelligence • Operations</p>
          </div>
          <div className="mt-4 md:mt-0 w-full md:w-48 text-center">
            <div className="text-2xl font-bold text-white mb-1">{calculateTotalProgress()}%</div>
            <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">Total Completion</div>
            <ProgressBar progress={calculateTotalProgress()} color="purple" />
          </div>
        </div>

        {/* STRATEGIC INTEL BUTTON */}
        <button 
          onClick={() => setShowGotchas(!showGotchas)}
          className="w-full bg-yellow-900/30 border border-yellow-700/50 hover:bg-yellow-900/50 p-4 rounded-xl flex items-center justify-between transition-all group"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-yellow-500 w-5 h-5" />
            <span className="font-semibold text-yellow-200">Read Before Starting: Strategic Intel & Gotchas</span>
          </div>
          {showGotchas ? <ChevronUp className="text-yellow-500" /> : <ChevronDown className="text-yellow-500" />}
        </button>

        {/* GOTCHAS PANEL */}
        {showGotchas && (
          <div className="grid md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-4">
            {GOTCHAS.map((g, idx) => (
              <div key={idx} className="bg-gray-800 p-4 rounded-xl border border-yellow-900/50">
                <h3 className="font-bold text-yellow-500 mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> {g.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* PHASES LIST */}
        <div className="space-y-4">
          {ROADMAP_DATA.map((phase) => {
            const progress = calculatePhaseProgress(phase);
            const isExpanded = expandedPhase === phase.id;

            return (
              <div 
                key={phase.id} 
                className={`bg-gray-800 rounded-2xl border transition-all duration-300 ${
                  isExpanded ? `border-${phase.color}-500/50 shadow-lg shadow-${phase.color}-900/20` : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                {/* Phase Header */}
                <div 
                  className="p-6 cursor-pointer select-none"
                  onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-lg bg-${phase.color}-900/30 text-${phase.color}-400`}>
                        {phase.icon}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">{phase.title}</h2>
                        <div className="flex items-center gap-3 text-sm mt-1">
                          <span className={`px-2 py-0.5 rounded text-${phase.color}-300 bg-${phase.color}-900/50 border border-${phase.color}-700/50`}>
                            {phase.dates}
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-400">Project: {phase.project}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block text-right">
                        <div className={`text-lg font-bold text-${phase.color}-400`}>{progress}%</div>
                      </div>
                      {isExpanded ? <ChevronUp className="text-gray-500" /> : <ChevronDown className="text-gray-500" />}
                    </div>
                  </div>
                  {/* Mini Progress Bar (Always Visible) */}
                  <div className="w-full bg-gray-700 rounded-full h-1.5 mt-4">
                     <div 
                        className={`h-1.5 rounded-full bg-${phase.color}-500 transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      ></div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-700 p-6 bg-gray-800/50 rounded-b-2xl">
                    <p className="text-gray-300 mb-6 italic border-l-4 border-gray-600 pl-4">
                      {phase.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                      
                      {/* Left Col: Resources */}
                      <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <BookOpen className="w-4 h-4" /> Selected Resources
                        </h3>
                        <div className="space-y-3">
                          {phase.resources.map((res, idx) => (
                            <a 
                              key={idx}
                              href={res.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block group bg-gray-900/50 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-lg p-3 transition-all"
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-medium text-blue-300 group-hover:text-blue-200">
                                    {res.name}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">{res.type}</div>
                                </div>
                                <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-white" />
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Right Col: Tasks */}
                      <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Trophy className="w-4 h-4" /> Action Items
                        </h3>
                        <div className="space-y-2">
                          {phase.tasks.map((task) => {
                            const isCompleted = !!completedTasks[task.id];
                            return (
                              <div 
                                key={task.id}
                                onClick={() => toggleTask(task.id)}
                                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                                  isCompleted ? 'bg-green-900/20 text-gray-400' : 'bg-gray-700/30 hover:bg-gray-700 text-gray-200'
                                }`}
                              >
                                <div className={`mt-0.5 ${isCompleted ? 'text-green-500' : 'text-gray-500'}`}>
                                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                </div>
                                <span className={isCompleted ? 'line-through decoration-gray-600' : ''}>
                                  {task.text}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8 pb-12 border-t border-gray-800">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 transition-colors text-sm font-medium border border-gray-700"
          >
            <Download className="w-4 h-4" /> Export Progress
          </button>
          
          <label className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 transition-colors text-sm font-medium border border-gray-700 cursor-pointer">
            <Upload className="w-4 h-4" /> Import Progress
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>

          <button 
            onClick={resetProgress}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-red-900/30 text-gray-500 hover:text-red-400 rounded-lg transition-colors text-sm border border-transparent hover:border-red-900/50"
          >
            <Trash2 className="w-4 h-4" /> Reset All
          </button>
        </div>

      </div>
    </div>
  );
}