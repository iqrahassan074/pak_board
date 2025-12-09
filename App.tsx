import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useParams } from 'react-router-dom';
import Layout from './components/Layout';
import { User, Board, Subject } from './types';
import { BOARDS, GRADES, SUBJECTS, getMockVideos, getMockPastPapers } from './constants';
import { Search, ChevronRight, PlayCircle, FileText, BookOpen, CheckCircle, AlertCircle, ArrowRight, MessageCircle, Youtube, UserCheck, MapPin } from 'lucide-react';

// --- Internal Page Components ---

// 1. Authentication Pages
const Login: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin({ id: '1', name: 'Student', email });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h1>
          <p className="text-gray-500 dark:text-gray-400">Login to continue your prep journey</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
             <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-pak-500 outline-none transition text-gray-900 dark:text-white" placeholder="student@example.com" />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
             <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-pak-500 outline-none transition text-gray-900 dark:text-white" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-pak-600 hover:bg-pak-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-pak-500/30 flex justify-center items-center">
             {loading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div> : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
           Don't have an account? <Link to="/register" className="text-pak-600 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

const Register: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin({ id: '1', name, email });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h1>
          <p className="text-gray-500 dark:text-gray-400">Join thousands of Pakistani students</p>
        </div>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
             <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-pak-500 outline-none transition text-gray-900 dark:text-white" placeholder="Ali Khan" />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
             <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-pak-500 outline-none transition text-gray-900 dark:text-white" placeholder="student@example.com" />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
             <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-pak-500 outline-none transition text-gray-900 dark:text-white" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-pak-600 hover:bg-pak-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-pak-500/30 flex justify-center items-center">
             {loading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div> : 'Sign Up'}
          </button>
        </form>
         <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
           Already have an account? <Link to="/login" className="text-pak-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
};

// 2. Dashboard / Board Selection
const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredBoards = BOARDS.filter(board => 
    board.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    board.province.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-gradient-to-r from-pak-900 to-pak-700 rounded-3xl p-6 md:p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 font-display">Ace Your Exams</h1>
          <p className="text-pak-100 text-lg max-w-xl mb-8 leading-relaxed">
            Your one-stop destination for study materials, video lectures, and AI-powered tutoring for all Pakistani boards.
          </p>
          <div className="relative max-w-lg">
            <input 
              type="text" 
              placeholder="Search your board (e.g., Lahore, Federal)..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-white placeholder-pak-200 focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition shadow-inner"
            />
            <Search className="absolute left-4 top-4 text-pak-200" size={20} />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
          <BookOpen className="text-pak-600" /> Available Boards
        </h2>
        {/* Adjusted Grid for Laptops: 2 columns on small screens, 3 on laptop (lg), 4 on large screens (xl) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBoards.map(board => (
            <Link to={`/board/${board.id}`} key={board.id} className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-pak-900/5 border border-gray-100 dark:border-gray-700 transition-all hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden shrink-0 border-2 border-transparent group-hover:border-pak-200 transition">
                  <img src={board.logo} alt={board.name} className="w-full h-full object-cover" />
                </div>
                <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight group-hover:text-pak-600 transition">{board.name}</h3>
                   <span className="text-xs bg-pak-50 dark:bg-pak-900/40 text-pak-700 dark:text-pak-300 px-2 py-0.5 rounded-full mt-1 inline-flex items-center gap-1">
                     <MapPin size={10} /> {board.province}
                   </span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50 dark:border-gray-700/50">
                <span className="text-sm font-medium text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition">Select Board</span>
                <div className="bg-pak-50 dark:bg-gray-700/50 p-2 rounded-full text-pak-600 dark:text-pak-400 group-hover:bg-pak-600 group-hover:text-white transition shadow-sm">
                  <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

// 3. Class Selection Page
const ClassSelection: React.FC = () => {
  const { boardId } = useParams();
  const board = BOARDS.find(b => b.id === boardId);

  if (!board) return <div className="text-center p-10">Board not found</div>;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-pak-600">Home</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 dark:text-white font-medium">{board.name}</span>
      </div>

      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Select Your Class</h1>
        <p className="text-gray-500 dark:text-gray-400">Content tailored for {board.name} students</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {GRADES.map((grade, index) => (
          <Link 
            key={index} 
            to={`/board/${boardId}/class/${index + 9}`} 
            className="flex items-center justify-between p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:border-pak-500 hover:ring-1 hover:ring-pak-500 transition-all group"
          >
            <div className="flex items-center gap-5">
              <div className="bg-gradient-to-br from-pak-100 to-pak-200 dark:from-pak-900 dark:to-pak-800 text-pak-700 dark:text-pak-200 w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl group-hover:from-pak-600 group-hover:to-pak-700 group-hover:text-white transition-all shadow-sm">
                {index + 9}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{grade}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                   <BookOpen size={14} /> Complete Syllabus
                </p>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 p-2 rounded-full text-gray-400 group-hover:bg-pak-50 dark:group-hover:bg-pak-900 group-hover:text-pak-600 transition">
               <ArrowRight size={20} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

// 4. Subject List Page
const SubjectList: React.FC = () => {
  const { boardId, classId } = useParams();
  const board = BOARDS.find(b => b.id === boardId);

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-pak-600">Boards</Link>
        <ChevronRight size={14} />
        <Link to={`/board/${boardId}`} className="hover:text-pak-600">{board?.name}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 dark:text-white font-medium">Class {classId}</span>
      </div>

      <div className="bg-pak-600 rounded-3xl p-8 text-white flex justify-between items-center relative overflow-hidden shadow-lg">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Class {classId} Subjects</h1>
          <p className="text-pak-100">Select a subject to access curated notes, videos, and past papers.</p>
        </div>
        <div className="hidden md:block relative z-10 opacity-20">
           <BookOpen size={100} />
        </div>
        <div className="absolute -right-10 -bottom-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {SUBJECTS.map((subject) => (
          <Link 
            key={subject.id} 
            to={`/board/${boardId}/class/${classId}/subject/${subject.id}`}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-pak-300 transition-all flex flex-col items-center text-center gap-4 group h-full"
          >
            <div className="w-16 h-16 rounded-full bg-pak-50 dark:bg-pak-900/20 flex items-center justify-center text-pak-600 dark:text-pak-400 group-hover:scale-110 group-hover:bg-pak-100 dark:group-hover:bg-pak-900/40 transition-all duration-300">
              <subject.icon size={32} />
            </div>
            <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-pak-600 transition text-lg">{subject.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
};

// 5. Subject Content Page (Tabs for Video, Notes, Past Papers)
const SubjectContent: React.FC = () => {
  const { boardId, classId, subjectId } = useParams();
  const [activeTab, setActiveTab] = useState<'videos' | 'pastpapers' | 'notes'>('videos');
  
  const subject = SUBJECTS.find(s => s.id === subjectId);
  const videos = getMockVideos(subjectId || '');
  const pastPapers = getMockPastPapers(subjectId || '', boardId || '');

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to={`/board/${boardId}/class/${classId}`} className="hover:text-pak-600">Back to Subjects</Link>
        <ChevronRight size={14} />
        <span className="text-gray-900 dark:text-white font-medium">{subject?.name} - Class {classId}</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          {subject && <div className="bg-pak-100 dark:bg-pak-900 p-2 rounded-lg text-pak-600"><subject.icon /></div>}
          {subject?.name}
        </h1>
        
        <div className="flex bg-white dark:bg-gray-800 p-1 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 self-start md:self-auto">
          {[
            { id: 'videos', label: 'Lectures', icon: PlayCircle },
            { id: 'pastpapers', label: 'Past Papers', icon: FileText },
            { id: 'notes', label: 'Notes', icon: BookOpen },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-pak-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon size={16} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 min-h-[500px]">
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map(video => (
              <a 
                key={video.id} 
                href={video.videoUrl} 
                target="_blank" 
                rel="noreferrer"
                className="block group bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all"
              >
                <div className="relative overflow-hidden aspect-video">
                   <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                      <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white scale-75 group-hover:scale-100 transition">
                        <PlayCircle size={40} fill="white" className="text-transparent" />
                      </div>
                   </div>
                   <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                     YouTube
                   </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-pak-600 transition line-clamp-2 mb-2">{video.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">
                       {video.channelName[0]}
                    </div>
                    {video.channelName}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {activeTab === 'pastpapers' && (
          <div className="space-y-3">
            {pastPapers.map(paper => (
              <div key={paper.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-pak-300 hover:shadow-md transition group">
                <div className="flex items-center gap-4">
                  <div className="bg-red-50 dark:bg-red-900/20 text-red-500 p-3 rounded-lg group-hover:bg-red-100 dark:group-hover:bg-red-900/40 transition">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-pak-600 transition">{paper.title}</h4>
                    <p className="text-xs text-gray-500">{paper.board} Board • {paper.year}</p>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-pak-600 hover:text-white hover:border-pak-600 font-medium transition">
                  Download
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="flex flex-col items-center justify-center h-[400px] text-center">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-6 rounded-full text-yellow-500 mb-6 animate-pulse">
              <BookOpen size={48} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Notes Coming Soon!</h3>
            <p className="text-gray-500 max-w-md">We are currently working with top professors to bring you high-quality revision notes for {subject?.name}.</p>
            <button onClick={() => setActiveTab('videos')} className="mt-6 text-pak-600 font-medium hover:underline">
              Watch video lectures instead
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 6. How To Use Page (Guide)
const Guide: React.FC = () => {
  const steps = [
    {
      title: "Select Your Board",
      description: "Choose from BISE Lahore, Karachi, Federal, and other major Pakistani boards.",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Choose Your Class",
      description: "Select your grade (9th, 10th, 1st Year, or 2nd Year) to see relevant content.",
      icon: UserCheck,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Access Resources",
      description: "Watch curated YouTube lectures, download past papers, and read notes.",
      icon: Youtube,
      color: "bg-red-100 text-red-600"
    },
    {
      title: "Ask AI Tutor",
      description: "Stuck on a question? Use the Chatbot at the bottom right to ask anything.",
      icon: MessageCircle,
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="text-center max-w-2xl mx-auto py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">How to Use PakStudy Portal</h1>
        <p className="text-gray-500 text-lg">Your complete guide to acing exams in 4 simple steps.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden group hover:-translate-y-1 transition duration-300">
            <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm`}>
              <step.icon size={28} />
            </div>
            <div className="absolute top-6 right-8 text-7xl font-bold text-gray-50 dark:text-gray-700/50 select-none transition-transform group-hover:scale-110">
              0{index + 1}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 relative z-10">{step.title}</h3>
            <p className="text-gray-500 leading-relaxed relative z-10">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-pak-600 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden mt-12 shadow-2xl">
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="mb-8 text-pak-100 max-w-xl mx-auto">Join thousands of students achieving their academic goals with PakStudy Portal.</p>
          <Link to="/" className="inline-block bg-white text-pak-700 font-bold py-3.5 px-8 rounded-full shadow-lg hover:bg-gray-50 hover:scale-105 transition">
            Go to Dashboard
          </Link>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
           {/* Decorative pattern could go here */}
           <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-2xl"></div>
           <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  // Check for local session
  useEffect(() => {
    const savedUser = localStorage.getItem('pakStudyUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('pakStudyUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('pakStudyUser');
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register onLogin={handleLogin} />} />
        
        {/* Protected Routes */}
        <Route path="/" element={
          <Layout user={user} onLogout={handleLogout}>
             <Dashboard />
          </Layout>
        } />

        <Route path="/boards" element={<Navigate to="/" />} />
        
        <Route path="/guide" element={
          <Layout user={user} onLogout={handleLogout}>
             <Guide />
          </Layout>
        } />

        <Route path="/board/:boardId" element={
          <Layout user={user} onLogout={handleLogout}>
            <ClassSelection />
          </Layout>
        } />

        <Route path="/board/:boardId/class/:classId" element={
          <Layout user={user} onLogout={handleLogout}>
             <SubjectList />
          </Layout>
        } />

        <Route path="/board/:boardId/class/:classId/subject/:subjectId" element={
          <Layout user={user} onLogout={handleLogout}>
             <SubjectContent />
          </Layout>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;