import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  FileCode, 
  Folder, 
  User, 
  Cpu, 
  Globe, 
  GraduationCap, 
  Award, 
  Mail, 
  Github, 
  Linkedin, 
  ChevronRight,
  Search,
  Settings,
  Bell,
  Command,
  Hash,
  Braces,
  Database,
  Layout,
  ExternalLink,
  X
} from 'lucide-react';
import { DATA } from './constants';

const TypingText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="font-mono">
      {displayedText}
      {index < text.length && <span className="w-2 h-5 bg-primary inline-block ml-1 cursor-blink align-middle" />}
    </span>
  );
};

const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, string> = {
    help: 'Available commands: about, skills, projects, education, contact, clear',
    about: DATA.about.description,
    skills: DATA.skills.map(s => `${s.category}: ${s.items.join(', ')}`).join('\n'),
    projects: DATA.projects.map(p => `- ${p.title}: ${p.description}`).join('\n'),
    education: DATA.education.map(e => `${e.year} | ${e.title} @ ${e.institution}`).join('\n'),
    contact: `Email: ${DATA.email}\nLinkedIn: ${DATA.links.linkedin}\nGitHub: ${DATA.links.github}`,
    clear: 'CLEAR',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (cmd === 'clear') {
      setLines([]);
    } else if (commands[cmd]) {
      setLines(prev => [...prev, `> ${input}`, commands[cmd]]);
    } else if (cmd !== '') {
      setLines(prev => [...prev, `> ${input}`, `Command not found: ${cmd}. Type 'help' for options.`]);
    }
    setInput('');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div className="terminal-window h-[400px] flex flex-col font-mono text-sm">
      <div className="terminal-header">
        <div className="flex gap-1.5">
          <div className="terminal-dot bg-[#ff5f56]" />
          <div className="terminal-dot bg-[#ffbd2e]" />
          <div className="terminal-dot bg-[#27c93f]" />
        </div>
        <div className="flex-grow text-center text-xs opacity-40 font-bold tracking-widest uppercase">
          zsh — vihaan@portfolio
        </div>
      </div>
      <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-2 scrollbar-hide">
        <div className="text-primary mb-4">Welcome to Vihaan's CLI Portfolio v1.0.0</div>
        <div className="text-muted-foreground mb-4 italic">Type 'help' to see available commands.</div>
        {lines.map((line, i) => (
          <div key={i} className={line.startsWith('>') ? 'text-primary font-bold' : 'text-foreground whitespace-pre-wrap'}>
            {line}
          </div>
        ))}
        <form onSubmit={handleSubmit} className="flex gap-2 items-center">
          <span className="text-primary font-bold">❯</span>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none outline-none flex-grow text-foreground"
            autoFocus
          />
          <span className="w-2 h-5 bg-primary cursor-blink" />
        </form>
      </div>
    </div>
  );
};

const FileExplorerItem = ({ icon: Icon, name, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-2 px-4 py-1.5 text-sm transition-colors ${active ? 'bg-primary/10 text-primary border-r-2 border-primary' : 'text-muted-foreground hover:bg-white/5'}`}
  >
    <Icon size={16} className={active ? 'text-primary' : 'text-muted-foreground'} />
    <span>{name}</span>
  </button>
);

const CodeBlock = ({ title, content, language = 'json' }: { title: string, content: any, language?: string }) => {
  const jsonString = JSON.stringify(content, null, 2);
  const lines = jsonString.split('\n');

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-[#0c0c0c]">
      <div className="bg-[#1a1a1a] px-4 py-2 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
          <FileCode size={14} className="text-terminal-blue" />
          {title}.{language}
        </div>
        <div className="text-[10px] uppercase tracking-widest opacity-30">UTF-8</div>
      </div>
      <div className="py-4 font-mono text-sm overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className="code-line group">
            <span className="line-number">{i + 1}</span>
            <pre className="text-foreground whitespace-pre">
              {line.split(':').map((part, idx) => (
                <span key={idx}>
                  {idx === 0 ? (
                    <span className="text-terminal-amber">{part}</span>
                  ) : (
                    <span className="text-terminal-green">{part}</span>
                  )}
                  {idx === 0 && line.includes(':') && ':'}
                </span>
              ))}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('README.md');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const sections = [
    { id: 'README.md', name: 'README.md', icon: FileCode, title: 'Overview' },
    { id: 'skills.json', name: 'skills.json', icon: Braces, title: 'Technical Stack' },
    { id: 'projects.ts', name: 'projects.ts', icon: FileCode, title: 'Featured Work' },
    { id: 'education.db', name: 'education.db', icon: Database, title: 'Academic History' },
    { id: 'contact.sh', name: 'contact.sh', icon: TerminalIcon, title: 'Connect' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-mono">
      {/* Top Bar */}
      <header className="h-12 border-b border-border flex items-center justify-between px-4 bg-[#0c0c0c] z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Command size={18} />
            <span className="text-sm tracking-tighter">VIHAAN_CODE_v2.0</span>
          </div>
          <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-muted-foreground">
            <span className="hover:text-foreground cursor-pointer">File</span>
            <span className="hover:text-foreground cursor-pointer">Edit</span>
            <span className="hover:text-foreground cursor-pointer">Selection</span>
            <span className="hover:text-foreground cursor-pointer">View</span>
            <span className="hover:text-foreground cursor-pointer">Go</span>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-muted rounded text-[10px] font-bold text-muted-foreground">
            <Search size={12} />
            <span>Search Files (⌘P)</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Bell size={16} className="hover:text-foreground cursor-pointer" />
            <Settings size={16} className="hover:text-foreground cursor-pointer" />
          </div>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar */}
        <aside className={`border-r border-border bg-[#0c0c0c] flex flex-col transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-12'}`}>
          <div className="flex-grow overflow-y-auto py-4">
            {isSidebarOpen ? (
              <>
                <div className="px-4 mb-4 flex items-center justify-between opacity-40">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Explorer</span>
                  <button onClick={() => setIsSidebarOpen(false)}><ChevronRight size={14} className="rotate-180" /></button>
                </div>
                <div className="mb-6">
                  <div className="flex items-center gap-2 px-4 py-1 text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    <ChevronRight size={12} className="rotate-90" />
                    Portfolio_Root
                  </div>
                  <div className="space-y-0.5">
                    {sections.map(section => (
                      <FileExplorerItem 
                        key={section.id}
                        icon={section.icon}
                        name={section.name}
                        active={activeTab === section.id}
                        onClick={() => setActiveTab(section.id)}
                      />
                    ))}
                  </div>
                </div>
                <div className="px-4 py-4 border-t border-border mt-auto space-y-4">
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-40 flex items-center justify-between">
                      <span>System_Activity</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    </div>
                    <div className="space-y-1.5 font-mono text-[9px] text-muted-foreground/60">
                      <div className="flex items-center gap-2">
                        <span className="text-primary">●</span>
                        <span>Kernel initialized</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-terminal-blue">●</span>
                        <span>Network handshake: OK</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-terminal-amber">●</span>
                        <span>Indexing repositories...</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-2 border-t border-border/30">
                    <a href={DATA.links.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Github size={18} /></a>
                    <a href={DATA.links.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={18} /></a>
                    <a href={`mailto:${DATA.email}`} className="text-muted-foreground hover:text-primary transition-colors"><Mail size={18} /></a>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-6 pt-4">
                <button onClick={() => setIsSidebarOpen(true)} className="text-muted-foreground hover:text-primary"><Layout size={20} /></button>
                <button onClick={() => setActiveTab('README.md')} className={activeTab === 'README.md' ? 'text-primary' : 'text-muted-foreground'}><FileCode size={20} /></button>
                <button onClick={() => setActiveTab('skills.json')} className={activeTab === 'skills.json' ? 'text-primary' : 'text-muted-foreground'}><Braces size={20} /></button>
                <button onClick={() => setActiveTab('projects.ts')} className={activeTab === 'projects.ts' ? 'text-primary' : 'text-muted-foreground'}><FileCode size={20} /></button>
                <button onClick={() => setActiveTab('education.db')} className={activeTab === 'education.db' ? 'text-primary' : 'text-muted-foreground'}><Database size={20} /></button>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col overflow-hidden bg-background">
          {/* Tabs Bar */}
          <div className="h-9 bg-[#1a1a1a] border-b border-border flex overflow-x-auto scrollbar-hide">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`flex items-center gap-2 px-4 h-full text-xs font-medium border-r border-border transition-colors ${activeTab === section.id ? 'bg-background text-primary border-t-2 border-t-primary' : 'bg-[#1a1a1a] text-muted-foreground hover:bg-white/5'}`}
              >
                <section.icon size={14} className={activeTab === section.id ? 'text-primary' : 'text-muted-foreground'} />
                {section.name}
                {activeTab === section.id && <X size={12} className="ml-2 hover:bg-white/10 rounded" />}
              </button>
            ))}
          </div>

          {/* Editor Content */}
          <div className="flex-grow overflow-y-auto p-8 max-w-5xl mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'README.md' && (
                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="text-primary font-bold text-sm"># {DATA.name}</div>
                      <h1 className="text-4xl md:text-6xl font-black tracking-tight">{DATA.role}</h1>
                      <div className="flex items-center gap-2 text-xl text-muted-foreground leading-relaxed max-w-3xl">
                        <span className="text-primary font-bold">$</span>
                        <TypingText text={DATA.tagline} />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                          <User size={20} className="text-primary" />
                          Profile_Summary
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {DATA.about.description}
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                          <div className="px-4 py-2 bg-secondary border border-border rounded-lg">
                            <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Status</span>
                            <span className="text-sm font-bold text-terminal-green">{DATA.status}</span>
                          </div>
                          <div className="px-4 py-2 bg-secondary border border-border rounded-lg">
                            <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">Location</span>
                            <span className="text-sm font-bold">Vellore, IN</span>
                          </div>
                        </div>
                      </div>
                      <Terminal />
                    </div>
                  </div>
                )}

                {activeTab === 'skills.json' && (
                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <Cpu size={16} className="animate-pulse" />
                        <span># System_Diagnostics</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tight">Capabilities & Dependencies</h2>
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <div className="flex items-center gap-2 px-2 py-1 bg-primary/10 rounded border border-primary/20">
                          <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                          <span className="text-primary font-bold uppercase tracking-tighter">Live_Status: Operational</span>
                        </div>
                        <div className="text-muted-foreground opacity-50">|</div>
                        <div className="text-muted-foreground">Uptime: 99.99%</div>
                        <div className="text-muted-foreground opacity-50">|</div>
                        <div className="text-muted-foreground">Kernel: v5.15.0-generic</div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {DATA.skills.map((skillGroup, i) => (
                        <motion.div 
                          key={skillGroup.category}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1, duration: 0.3 }}
                          className="relative p-6 border border-border rounded-xl bg-secondary/30 group hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 overflow-hidden"
                        >
                          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
                          <div className="absolute top-3 right-3 text-[10px] font-mono opacity-20 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                            <Hash size={10} />
                            <span>MOD_0{i + 1}</span>
                          </div>
                          <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform">
                              <skillGroup.icon size={28} />
                            </div>
                            <div>
                              <h3 className="font-black text-xl tracking-tight leading-none mb-1">{skillGroup.category}</h3>
                              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">Dependency_Group</div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            {skillGroup.items.map((item, idx) => (
                              <div key={item} className="space-y-1.5">
                                <div className="flex items-center justify-between text-xs font-bold">
                                  <div className="flex items-center gap-2 text-foreground/80">
                                    <ChevronRight size={12} className="text-primary opacity-50" />
                                    {item}
                                  </div>
                                  <span className="text-[10px] text-primary/60 font-mono">{(90 - (idx * 5))}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden p-[1px]">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${90 - (idx * 5)}%` }}
                                    transition={{ duration: 1.5, delay: 0.5 + i * 0.1 + idx * 0.05, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-primary/40 to-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        <TerminalIcon size={14} className="text-primary" />
                        <span>Raw_Data_Output</span>
                      </div>
                      <CodeBlock title="skills" content={DATA.skills} />
                    </div>
                  </div>
                )}

                {activeTab === 'projects.ts' && (
                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <Layout size={16} />
                        <span># Project_Explorer</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tight">Production Repositories</h2>
                      <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Folder size={12} />
                          <span>~/projects/featured</span>
                        </div>
                        <span>|</span>
                        <div className="flex items-center gap-1">
                          <Github size={12} />
                          <span>{DATA.projects.length} Repositories</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-12">
                      {DATA.projects.map((project, i) => (
                        <motion.div 
                          key={project.title}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1, duration: 0.4 }}
                          className="group relative"
                        >
                          {/* IDE-like Window Frame */}
                          <div className="border border-border rounded-xl bg-[#0c0c0c] overflow-hidden shadow-2xl group-hover:border-primary/40 transition-all duration-500">
                            {/* Window Header */}
                            <div className="bg-[#1a1a1a] px-6 py-3 border-b border-border flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="flex gap-1.5">
                                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/40 group-hover:bg-[#ff5f56] transition-colors" />
                                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/40 group-hover:bg-[#ffbd2e] transition-colors" />
                                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/40 group-hover:bg-[#27c93f] transition-colors" />
                                </div>
                                <div className="h-4 w-[1px] bg-border mx-2" />
                                <div className="flex items-center gap-2">
                                  <FileCode size={14} className="text-terminal-blue" />
                                  <span className="text-xs font-bold font-mono tracking-tight text-foreground/90">
                                    {project.title.toLowerCase().replace(/\s+/g, '_')}.tsx
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 px-2 py-0.5 bg-terminal-green/5 text-terminal-green text-[10px] font-bold rounded border border-terminal-green/20">
                                  <div className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
                                  <span>STABLE</span>
                                </div>
                                <div className="flex gap-3 text-muted-foreground">
                                  <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><Github size={16} /></a>
                                  <a href={project.link} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><ExternalLink size={16} /></a>
                                </div>
                              </div>
                            </div>

                            <div className="grid md:grid-cols-4">
                              {/* Sidebar/Stats Area */}
                              <div className="md:col-span-1 bg-[#0f0f0f] border-r border-border p-6 space-y-8">
                                <div className="space-y-4">
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">Project_Info</div>
                                  <div className="space-y-3">
                                    <div className="flex flex-col gap-1">
                                      <span className="text-[10px] text-muted-foreground">Branch</span>
                                      <span className="text-xs font-bold text-primary flex items-center gap-1">
                                        <ChevronRight size={10} /> main
                                      </span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                      <span className="text-[10px] text-muted-foreground">License</span>
                                      <span className="text-xs font-bold">MIT</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                      <span className="text-[10px] text-muted-foreground">Version</span>
                                      <span className="text-xs font-bold">v1.0.4</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="space-y-4">
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">Metrics</div>
                                  <div className="space-y-2">
                                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                                      <div className="h-full bg-terminal-blue w-[85%] rounded-full" />
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold">
                                      <span className="opacity-50 uppercase">Performance</span>
                                      <span className="text-terminal-blue">85%</span>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                                      <div className="h-full bg-terminal-green w-[92%] rounded-full" />
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold">
                                      <span className="opacity-50 uppercase">Coverage</span>
                                      <span className="text-terminal-green">92%</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Main Project Content */}
                              <div className="md:col-span-3 p-8 space-y-8">
                                <div className="space-y-4">
                                  <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors">{project.title}</h3>
                                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                                    {project.description}
                                  </p>
                                </div>

                                <div className="space-y-4">
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">Tech_Stack_Dependencies</div>
                                  <div className="flex flex-wrap gap-3">
                                    {project.tech.map(t => (
                                      <div key={t} className="flex items-center gap-2 px-3 py-1.5 bg-secondary border border-border rounded-lg group/tag hover:border-primary/30 transition-colors">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/tag:bg-primary transition-colors" />
                                        <span className="text-xs font-bold text-foreground/80">{t}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="pt-4 flex items-center gap-6">
                                  <button className="flex items-center gap-2 text-xs font-bold text-primary hover:underline group/btn">
                                    <span>View Source Code</span>
                                    <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                  </button>
                                  <div className="h-4 w-[1px] bg-border" />
                                  <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                    <div className="w-2 h-2 rounded-full bg-terminal-amber" />
                                    <span>In_Production</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'education.db' && (
                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <Database size={16} />
                        <span># Academic_History</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tight">Git Log: Education</h2>
                      <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Hash size={12} />
                          <span>HEAD -&gt; main</span>
                        </div>
                        <span>|</span>
                        <div className="text-terminal-amber">4 Commits</div>
                      </div>
                    </div>

                    <div className="relative space-y-12 before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent">
                      {DATA.education.map((edu, i) => (
                        <motion.div 
                          key={edu.title + i}
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1, duration: 0.5 }}
                          className="relative pl-16 group"
                        >
                          {/* Git Node */}
                          <div className="absolute left-0 top-2 w-12 h-12 rounded-full bg-[#0c0c0c] border-2 border-border flex items-center justify-center z-10 group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300">
                            <div className="w-3 h-3 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                          </div>
                          
                          <div className="p-8 border border-border rounded-xl bg-secondary/30 group-hover:bg-secondary/50 group-hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            
                            <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
                              <div className="space-y-2">
                                <div className="flex items-center gap-3 font-mono">
                                  <span className="text-primary font-black text-2xl tracking-tighter">{edu.year}</span>
                                  <div className="h-4 w-[1px] bg-border" />
                                  <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                                    commit_{Math.random().toString(16).substring(2, 10)}
                                  </span>
                                </div>
                                <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors">{edu.title}</h3>
                              </div>
                              {edu.gpa && (
                                <div className="flex flex-col items-end">
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 opacity-50">Performance_Metric</div>
                                  <div className="px-4 py-2 bg-terminal-green/10 border border-terminal-green/20 rounded-lg text-terminal-green font-black text-lg shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                                    {edu.gpa.includes('%') ? edu.gpa : edu.gpa}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="space-y-6">
                              <div className="flex items-center gap-3 p-3 bg-background/50 rounded-lg border border-border/50 w-fit">
                                <div className="p-2 bg-primary/10 rounded text-primary">
                                  <GraduationCap size={20} />
                                </div>
                                <div>
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">Institution</div>
                                  <div className="font-bold text-foreground/90">{edu.institution}</div>
                                </div>
                              </div>

                              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl italic border-l-2 border-primary/20 pl-6 py-2">
                                "{edu.description}"
                              </p>

                              <div className="flex flex-wrap gap-2 pt-4">
                                {edu.tags.map(tag => (
                                  <span key={tag} className="px-2 py-1 bg-muted/30 text-[10px] font-bold text-primary/80 uppercase tracking-widest rounded border border-border hover:border-primary/30 transition-colors">
                                    --{tag.toLowerCase().replace(/\s+/g, '-')}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'contact.sh' && (
                  <div className="space-y-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <TerminalIcon size={16} />
                        <span># Initialize_Connection</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tight">Connect with System</h2>
                      <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                        <div className="flex items-center gap-2 px-2 py-1 bg-terminal-amber/10 rounded border border-terminal-amber/20">
                          <div className="w-2 h-2 rounded-full bg-terminal-amber animate-pulse" />
                          <span className="text-terminal-amber font-bold uppercase tracking-tighter">SSH_Session: Active</span>
                        </div>
                        <span>|</span>
                        <div className="text-muted-foreground">Port: 2222</div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-8">
                        {/* Environment Variables Card */}
                        <motion.div 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="p-8 border border-border rounded-xl bg-secondary/30 space-y-8 relative overflow-hidden group"
                        >
                          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Settings size={64} />
                          </div>
                          <div className="flex items-center gap-4 text-primary">
                            <div className="p-3 bg-primary/10 rounded-lg">
                              <Cpu size={24} />
                            </div>
                            <div>
                              <h3 className="text-xl font-black tracking-tight">Environment Variables</h3>
                              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">System_Config</div>
                            </div>
                          </div>
                          <div className="space-y-6 font-mono text-sm">
                            {[
                              { key: 'USER_EMAIL', value: DATA.email, href: `mailto:${DATA.email}`, color: 'text-terminal-amber' },
                              { key: 'LINKEDIN_URL', value: 'linkedin.com/in/vihaan', href: DATA.links.linkedin, color: 'text-terminal-blue' },
                              { key: 'GITHUB_URL', value: 'github.com/vihaan', href: DATA.links.github, color: 'text-terminal-green' }
                            ].map(item => (
                              <div key={item.key} className="flex flex-col gap-2 p-3 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors">
                                <div className="flex items-center justify-between">
                                  <span className={`${item.color} font-black text-xs`}>export {item.key}=</span>
                                  <div className="w-2 h-2 rounded-full bg-primary/20" />
                                </div>
                                <a href={item.href} target="_blank" rel="noreferrer" className="text-foreground/80 hover:text-primary transition-colors break-all pl-4 border-l border-border">
                                  "{item.value}"
                                </a>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                        
                        {/* System Status Card */}
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="p-8 border border-border rounded-xl bg-primary/5 border-primary/20 group"
                        >
                          <div className="flex items-center justify-between mb-8">
                            <h3 className="font-black text-lg flex items-center gap-3">
                              <div className="p-2 bg-primary/20 rounded">
                                <Settings size={18} className="text-primary" />
                              </div>
                              System Status
                            </h3>
                            <div className="text-[10px] font-bold text-primary px-2 py-1 bg-primary/10 rounded border border-primary/20">v2.4.0-stable</div>
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                            {[
                              { label: 'Uptime', value: '99.9%', color: 'text-terminal-green' },
                              { label: 'Latency', value: '< 45ms', color: 'text-terminal-blue' },
                              { label: 'Load', value: '0.12', color: 'text-terminal-amber' },
                              { label: 'Security', value: 'Encrypted', color: 'text-primary' }
                            ].map(stat => (
                              <div key={stat.label} className="space-y-1">
                                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">{stat.label}</div>
                                <div className={`text-xl font-black ${stat.color}`}>{stat.value}</div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>

                      {/* Contact Form Terminal */}
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="terminal-window flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-primary/20"
                      >
                        <div className="terminal-header">
                          <div className="flex gap-1.5">
                            <div className="terminal-dot bg-[#ff5f56]" />
                            <div className="terminal-dot bg-[#ffbd2e]" />
                            <div className="terminal-dot bg-[#27c93f]" />
                          </div>
                          <div className="flex-grow text-center">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">send_message.sh</span>
                          </div>
                        </div>
                        <div className="p-10 space-y-8">
                          <div className="text-xs font-mono text-muted-foreground leading-relaxed">
                            <span className="text-primary font-bold">#</span> Initializing secure communication channel...<br/>
                            <span className="text-primary font-bold">#</span> Encryption: AES-256-GCM enabled.<br/>
                            <span className="text-primary font-bold">#</span> Please provide credentials to proceed.
                          </div>
                          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-3 group">
                              <div className="flex items-center gap-3 text-primary font-black text-xs">
                                <span className="group-focus-within:animate-pulse">❯</span>
                                <label className="uppercase tracking-[0.2em] opacity-40 group-focus-within:opacity-100 transition-opacity">input_name</label>
                              </div>
                              <input type="text" className="w-full bg-transparent border-b border-border py-3 focus:border-primary outline-none transition-all text-lg font-bold placeholder:text-muted-foreground/20" placeholder="John Doe" />
                            </div>
                            <div className="space-y-3 group">
                              <div className="flex items-center gap-3 text-primary font-black text-xs">
                                <span className="group-focus-within:animate-pulse">❯</span>
                                <label className="uppercase tracking-[0.2em] opacity-40 group-focus-within:opacity-100 transition-opacity">input_email</label>
                              </div>
                              <input type="email" className="w-full bg-transparent border-b border-border py-3 focus:border-primary outline-none transition-all text-lg font-bold placeholder:text-muted-foreground/20" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-3 group">
                              <div className="flex items-center gap-3 text-primary font-black text-xs">
                                <span className="group-focus-within:animate-pulse">❯</span>
                                <label className="uppercase tracking-[0.2em] opacity-40 group-focus-within:opacity-100 transition-opacity">input_message</label>
                              </div>
                              <textarea rows={3} className="w-full bg-transparent border-b border-border py-3 focus:border-primary outline-none transition-all text-lg font-bold placeholder:text-muted-foreground/20 resize-none" placeholder="Type your message here..."></textarea>
                            </div>
                            <button className="w-full py-5 bg-primary text-primary-foreground font-black rounded-xl group flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(16,185,129,0.3)]">
                              <TerminalIcon size={20} />
                              <span className="tracking-widest">./execute_send.sh</span>
                              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                          </form>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Status Bar */}
          <footer className="h-6 bg-primary text-primary-foreground flex items-center justify-between px-4 text-[10px] font-bold uppercase tracking-wider">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Globe size={10} />
                <span>Main</span>
              </div>
              <div className="flex items-center gap-1">
                <Hash size={10} />
                <span>0 Errors</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>UTF-8</span>
              <span>TypeScript React</span>
              <div className="flex items-center gap-1">
                <Bell size={10} />
                <span>Online</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
