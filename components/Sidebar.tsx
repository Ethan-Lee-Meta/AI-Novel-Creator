import React from 'react';
import { Book, Users, Globe, Settings, Plus, FileText, ChevronRight, Home } from 'lucide-react';
import { Novel, Chapter, ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  activeNovel: Novel | null;
  chapters: Chapter[];
  activeChapterId: string | null;
  onSelectChapter: (id: string) => void;
  onCreateChapter: () => void;
  onBackToDashboard: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onChangeView,
  activeNovel,
  chapters,
  activeChapterId,
  onSelectChapter,
  onCreateChapter,
  onBackToDashboard
}) => {
  const { t } = useLanguage();

  if (!activeNovel) {
    return (
      <div className="w-64 bg-slate-900 text-white h-full flex flex-col border-r border-slate-800 shadow-xl z-10">
        <div className="p-6 border-b border-slate-800 bg-slate-950/30">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            {t('app_title')}
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">{t('app_desc')}</p>
        </div>
        <div className="p-4">
            <button className="flex items-center space-x-3 w-full p-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-all shadow-md">
                <Home size={18} />
                <span className="font-medium">{t('dashboard')}</span>
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-full flex flex-col border-r border-slate-800 flex-shrink-0 shadow-xl z-10">
      {/* Header / Back */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/30">
        <div 
            className="flex items-center space-x-3 cursor-pointer group hover:bg-slate-800/50 p-2 -mx-2 rounded-lg transition-colors" 
            onClick={onBackToDashboard}
        >
            <div className="p-1.5 rounded-md bg-slate-800 group-hover:bg-indigo-600 transition-colors">
                <Home size={16} className="text-slate-300 group-hover:text-white" />
            </div>
            <div className="overflow-hidden">
                <h2 className="text-sm font-bold text-white truncate w-36">{activeNovel.title}</h2>
                <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">{t('return_dashboard')}</span>
            </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col p-3 space-y-1 border-b border-slate-800">
        <button 
          onClick={() => onChangeView('editor')}
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${currentView === 'editor' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
        >
          <Book size={18} />
          <span>{t('editor')}</span>
        </button>
        <button 
          onClick={() => onChangeView('characters')}
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${currentView === 'characters' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
        >
          <Users size={18} />
          <span>{t('characters')}</span>
        </button>
        <button 
          onClick={() => onChangeView('world')}
          className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${currentView === 'world' ? 'bg-indigo-600 text-white shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
        >
          <Globe size={18} />
          <span>{t('world_info')}</span>
        </button>
      </div>

      {/* Chapter List */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        <div className="flex justify-between items-center px-3 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
            <span>{t('chapters')}</span>
            <button 
                onClick={onCreateChapter} 
                className="hover:text-white hover:bg-slate-800 p-1 rounded transition-colors"
                title={t('new_chapter')}
            >
                <Plus size={14} />
            </button>
        </div>
        <div className="space-y-0.5">
          {chapters.length === 0 && (
             <div className="text-xs text-slate-600 px-3 py-6 text-center italic border-2 border-dashed border-slate-800 rounded-lg mx-2">
                {t('no_chapters')}
             </div>
          )}
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              onClick={() => {
                onChangeView('editor');
                onSelectChapter(chapter.id);
              }}
              className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-md text-sm text-left transition-colors group ${activeChapterId === chapter.id && currentView === 'editor' ? 'bg-slate-800 text-indigo-400 font-medium' : 'hover:bg-slate-800/50 text-slate-400'}`}
            >
              <FileText size={14} className={activeChapterId === chapter.id && currentView === 'editor' ? 'text-indigo-400' : 'text-slate-600 group-hover:text-slate-400'} />
              <span className="truncate flex-1">{chapter.title || `Chapter ${chapter.order}`}</span>
              {activeChapterId === chapter.id && <ChevronRight size={12} className="ml-auto text-indigo-500" />}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Settings */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/30">
        <button 
            onClick={() => onChangeView('settings')}
            className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm w-full transition-colors font-medium ${currentView === 'settings' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}`}
        >
            <Settings size={18} />
            <span>{t('settings')}</span>
        </button>
      </div>
    </div>
  );
};