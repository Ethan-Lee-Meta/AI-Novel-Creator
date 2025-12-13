import React, { useState, useEffect, useRef } from 'react';
import { dbService } from './services/db';
import { AIService } from './services/gemini';
import { Novel, Chapter, ViewState, Character, WorldSetting } from './types';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { useLanguage } from './contexts/LanguageContext';
import { 
  Plus, Key, Moon, Sun, User, 
  Sparkles, Zap, FileText, HelpCircle, Layout, Languages
} from 'lucide-react';

export default function App() {
  const { t, language, setLanguage } = useLanguage();
  const [isInitialized, setIsInitialized] = useState(false);
  const [novels, setNovels] = useState<Novel[]>([]);
  const [activeNovel, setActiveNovel] = useState<Novel | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [worldSettings, setWorldSettings] = useState<WorldSetting[]>([]);
  
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [aiService] = useState<AIService>(() => new AIService());

  // Theme & User State
  const [isDark, setIsDark] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Initialize DB and AI
  useEffect(() => {
    const init = async () => {
      await dbService.init();
      const loadedNovels = await dbService.getAllNovels();
      setNovels(loadedNovels);
      setIsInitialized(true);
    };
    init();

    // Dark mode init
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }

    // Click outside listener for user menu
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDarkMode = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  // Load Novel Data
  const loadNovelData = async (novel: Novel) => {
    const chaps = await dbService.getChapters(novel.id);
    const chars = await dbService.getCharacters(novel.id);
    const worlds = await dbService.getWorldSettings(novel.id);
    
    setChapters(chaps);
    setCharacters(chars);
    setWorldSettings(worlds);
    setActiveNovel(novel);
    
    if (chaps.length > 0) {
        setActiveChapter(chaps[0]);
        setCurrentView('editor');
    } else {
        setActiveChapter(null);
        setCurrentView('characters'); 
    }
  };

  const createNovel = async () => {
    const newNovel: Novel = {
        id: crypto.randomUUID(),
        title: t('Untitled'),
        description: t('start_writing'),
        createdAt: Date.now(),
        updatedAt: Date.now(),
        genre: "General"
    };
    await dbService.saveNovel(newNovel);
    setNovels([newNovel, ...novels]);
    loadNovelData(newNovel);
  };

  const createChapter = async () => {
    if (!activeNovel) return;
    const newChapter: Chapter = {
        id: crypto.randomUUID(),
        novelId: activeNovel.id,
        title: `${t('new_chapter')} ${chapters.length + 1}`,
        content: "",
        order: chapters.length,
        updatedAt: Date.now()
    };
    await dbService.saveChapter(newChapter);
    const updatedChapters = [...chapters, newChapter];
    setChapters(updatedChapters);
    setActiveChapter(newChapter);
    setCurrentView('editor');
  };

  const updateChapter = async (chapter: Chapter) => {
    await dbService.saveChapter(chapter);
    setChapters(chapters.map(c => c.id === chapter.id ? chapter : c));
    setActiveChapter(chapter);
  };

  if (!isInitialized) return null; 

  return (
    <div className={`flex h-screen w-screen bg-gray-50 dark:bg-gray-900 overflow-hidden font-sans transition-colors duration-200 text-gray-900 dark:text-gray-100`}>
      <Sidebar 
        currentView={currentView}
        onChangeView={setCurrentView}
        activeNovel={activeNovel}
        chapters={chapters}
        activeChapterId={activeChapter?.id || null}
        onSelectChapter={(id) => setActiveChapter(chapters.find(c => c.id === id) || null)}
        onCreateChapter={createChapter}
        onBackToDashboard={() => {
            setActiveNovel(null);
            setCurrentView('dashboard');
        }}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* TOP HEADER */}
        <header className="flex-shrink-0 h-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 z-20">
            <div className="flex items-center">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                    {activeNovel ? activeNovel.title : t('dashboard')}
                </h2>
                {activeNovel && (
                  <span className="ml-3 text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 px-2 py-0.5 rounded-full">
                    {activeNovel.genre}
                  </span>
                )}
            </div>

            <div className="flex items-center space-x-3">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors text-sm font-medium border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                  title="Switch Language"
                >
                  <Languages size={18} className="mr-1.5" />
                  <span>{language === 'zh' ? 'EN' : '中'}</span>
                </button>

                <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>

                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                  aria-label="Toggle Theme"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-sm hover:opacity-90 transition-opacity"
                  >
                    AI
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-50 animate-fade-in">
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">Profile</a>
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">About</a>
                    </div>
                  )}
                </div>
            </div>
        </header>

        {/* DASHBOARD VIEW */}
        {currentView === 'dashboard' && !activeNovel && (
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    
                    {/* Welcome Banner */}
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                                🚀 {t('welcome_title')}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                {t('welcome_desc')}
                            </p>
                        </div>
                        <button 
                            onClick={createNovel}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center shadow-md transition-all font-medium whitespace-nowrap"
                        >
                            <Plus size={20} className="mr-2" />
                            <span>{t('create_project')}</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* My Projects Card */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col h-full">
                             <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                                    <FileText size={18} className="mr-2 text-indigo-500" />
                                    {t('my_projects')}
                                </h3>
                                <span className="px-2 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                                    {novels.length}
                                </span>
                             </div>
                             
                             <div className="space-y-3 flex-1 overflow-y-auto max-h-60 pr-1 custom-scrollbar">
                                {novels.length === 0 ? (
                                    <div className="text-center py-8 text-gray-400 text-sm">
                                        {t('no_projects')}
                                    </div>
                                ) : (
                                    novels.slice(0, 3).map(novel => (
                                        <div 
                                            key={novel.id} 
                                            onClick={() => loadNovelData(novel)}
                                            className="p-3 rounded-lg border border-gray-100 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500 bg-gray-50 dark:bg-gray-700/50 cursor-pointer transition-colors group"
                                        >
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-sm">{novel.title}</h4>
                                            </div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{novel.description || "No description"}</p>
                                            <div className="flex justify-between mt-2 text-xs text-gray-400">
                                                <span>{novel.genre}</span>
                                                <span>{new Date(novel.updatedAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                             </div>
                             {novels.length > 3 && (
                                <button className="mt-4 text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline text-center w-full">
                                    {t('view_all')}
                                </button>
                             )}
                        </div>

                        {/* AI Assistant Card */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                <Sparkles size={18} className="mr-2 text-purple-500" />
                                {t('ai_assistant')}
                            </h3>
                            <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2 text-sm">{t('smart_continue')}</h4>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                                        {t('smart_continue_desc')}
                                    </p>
                                    <button className="px-3 py-1.5 rounded border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-medium hover:bg-purple-50 dark:hover:bg-purple-900/30 bg-white dark:bg-transparent transition-colors">
                                        {t('try_editor')}
                                    </button>
                                </div>
                                <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 rounded-lg">
                                    <h4 className="font-medium text-gray-900 dark:text-white mb-2 text-sm">{t('style_mimic')}</h4>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                                        {t('style_mimic_desc')}
                                    </p>
                                    <button className="px-3 py-1.5 rounded border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 text-xs font-medium hover:bg-green-50 dark:hover:bg-green-900/30 bg-white dark:bg-transparent transition-colors">
                                        {t('configure')}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Quick Start Card */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                                <Zap size={18} className="mr-2 text-yellow-500" />
                                {t('quick_start')}
                            </h3>
                            <div className="space-y-3">
                                <button 
                                    onClick={createNovel}
                                    className="w-full p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all group"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                                            <Layout size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{t('from_outline')}</h4>
                                            <p className="text-xs text-gray-500">{t('from_outline_desc')}</p>
                                        </div>
                                    </div>
                                </button>

                                <button 
                                    onClick={() => setCurrentView('characters')}
                                    disabled={!activeNovel}
                                    className="w-full p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                                            <User size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{t('from_characters')}</h4>
                                            <p className="text-xs text-gray-500">{t('from_characters_desc')}</p>
                                        </div>
                                    </div>
                                </button>

                                <button 
                                    onClick={() => {/* Inspiration Logic */}}
                                    className="w-full p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all group"
                                >
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                                            <Sparkles size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{t('get_inspired')}</h4>
                                            <p className="text-xs text-gray-500">{t('get_inspired_desc')}</p>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Usage Tips */}
                    <div className="p-6 rounded-lg bg-gradient-to-r from-gray-100 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <HelpCircle size={20} />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">{t('usage_tips')}</h4>
                                <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-400">
                                    <li className="flex items-start space-x-2">
                                        <span className="text-indigo-500">•</span>
                                        <span>{t('tip_local')}</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="text-indigo-500">•</span>
                                        <span>{t('tip_network')}</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <span className="text-indigo-500">•</span>
                                        <span>{t('tip_save')}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* EDITOR VIEW */}
        {activeNovel && currentView === 'editor' && activeChapter && (
            <div className="flex-1 h-full overflow-hidden">
                <Editor 
                    chapter={activeChapter}
                    onUpdateChapter={updateChapter}
                    onSave={() => updateChapter(activeChapter)}
                    aiService={aiService}
                    characters={characters}
                    worldSettings={worldSettings}
                />
            </div>
        )}
        
        {/* SETTINGS VIEW */}
        {(currentView === 'settings' || (activeNovel && currentView === 'settings')) && (
            <div className="flex-1 overflow-y-auto p-8 flex items-center justify-center">
                 <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 max-w-md w-full">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center">
                        <Key className="mr-3 text-indigo-600 dark:text-indigo-400" />
                        {t('settings')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
                       {t('settings_desc')}
                    </p>
                 </div>
            </div>
        )}

        {/* PLACEHOLDERS FOR OTHER VIEWS */}
        {activeNovel && (currentView === 'characters' || currentView === 'world') && (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
                <p className="text-lg mb-2">Detailed {currentView} management coming soon.</p>
                <p className="text-sm">For now, use the AI assistant to remember context.</p>
            </div>
        )}
      </main>
    </div>
  );
}