import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Save, Sparkles, Wand2, RefreshCw, Send } from 'lucide-react';
import { Chapter, Novel, Character, WorldSetting } from '../types';
import { AIService } from '../services/gemini';
import { useLanguage } from '../contexts/LanguageContext';

interface EditorProps {
  chapter: Chapter;
  onUpdateChapter: (chapter: Chapter) => void;
  onSave: () => void;
  aiService: AIService | null;
  characters: Character[];
  worldSettings: WorldSetting[];
}

export const Editor: React.FC<EditorProps> = ({
  chapter,
  onUpdateChapter,
  onSave,
  aiService,
  characters,
  worldSettings
}) => {
  const { t } = useLanguage();
  const [content, setContent] = useState(chapter.content);
  const [title, setTitle] = useState(chapter.title);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Debounce save for content updates
  useEffect(() => {
    const timer = setTimeout(() => {
        if (content !== chapter.content || title !== chapter.title) {
            onUpdateChapter({ ...chapter, content, title, updatedAt: Date.now() });
        }
    }, 1000);
    return () => clearTimeout(timer);
  }, [content, title, chapter, onUpdateChapter]);

  // Sync state if chapter prop changes (switching chapters)
  useEffect(() => {
    setContent(chapter.content);
    setTitle(chapter.title);
  }, [chapter.id]);

  const handleAiAction = async (type: 'continue' | 'custom') => {
    if (!aiService) {
        setAiResponse("AI Service not initialized.");
        return;
    }

    setIsGenerating(true);
    setAiResponse('');
    
    try {
        let text = '';
        if (type === 'continue') {
            text = await aiService.continueStory(content, characters, worldSettings);
        } else {
            text = await aiService.continueStory(content, characters, worldSettings, aiPrompt);
        }
        setAiResponse(text);
    } catch (e: any) {
        setAiResponse(`Error: ${e.message || "Failed to generate"}`);
    } finally {
        setIsGenerating(false);
    }
  };

  const acceptAiResponse = () => {
    if (!aiResponse) return;
    const newContent = content + (content.endsWith(' ') || content.endsWith('\n') ? '' : ' ') + aiResponse;
    setContent(newContent);
    onUpdateChapter({ ...chapter, content: newContent, updatedAt: Date.now() });
    setAiResponse('');
    setAiPrompt('');
  };

  return (
    <div className="flex h-full bg-gray-50 overflow-hidden">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col h-full relative">
        <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8 shadow-sm z-10">
            <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-bold text-gray-800 bg-transparent border-none focus:outline-none focus:ring-0 w-full placeholder-gray-300"
                placeholder={t('chapter_title_placeholder')}
            />
            <div className="flex items-center space-x-3">
                <button 
                    onClick={onSave}
                    className="flex items-center space-x-2 text-gray-500 hover:text-indigo-600 transition-colors px-3 py-1 rounded-md text-sm"
                >
                    <Save size={18} />
                    <span>{t('save')}</span>
                </button>
                <button 
                    onClick={() => setIsAiPanelOpen(!isAiPanelOpen)}
                    className={`flex items-center space-x-2 transition-colors px-4 py-2 rounded-full text-sm font-medium ${isAiPanelOpen ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}
                >
                    <Sparkles size={16} />
                    <span>{t('ai_assistant')}</span>
                </button>
            </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8 lg:px-24 bg-gray-50">
            <div className="max-w-4xl mx-auto bg-white min-h-[calc(100vh-12rem)] shadow-sm rounded-lg p-12">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full h-full min-h-[60vh] resize-none border-none focus:outline-none text-gray-800 text-lg leading-relaxed font-serif placeholder-gray-200"
                    placeholder={t('start_writing')}
                    spellCheck={false}
                />
            </div>
            <div className="h-24"></div> 
        </div>
      </div>

      {/* AI Side Panel */}
      {isAiPanelOpen && (
        <div className="w-96 border-l border-gray-200 bg-white flex flex-col shadow-xl z-20">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                    <Sparkles size={16} className="text-indigo-500" />
                    {t('ai_copilot')}
                </h3>
                <button onClick={() => setIsAiPanelOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* AI Tools */}
                <div className="grid grid-cols-2 gap-2">
                    <button 
                        onClick={() => handleAiAction('continue')}
                        disabled={isGenerating}
                        className="flex flex-col items-center justify-center p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-indigo-700 border border-indigo-100 transition-colors"
                    >
                        <Wand2 size={24} className="mb-2" />
                        <span className="text-xs font-medium">{t('continue_story')}</span>
                    </button>
                    <button 
                         onClick={() => handleAiAction('custom')}
                         disabled={isGenerating}
                        className="flex flex-col items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-purple-700 border border-purple-100 transition-colors"
                    >
                        <RefreshCw size={24} className="mb-2" />
                        <span className="text-xs font-medium">{t('rephrase')}</span>
                    </button>
                </div>

                {/* Custom Prompt */}
                <div className="relative">
                    <textarea 
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder={t('ai_prompt_placeholder')}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent min-h-[100px]"
                    />
                    <button 
                        onClick={() => handleAiAction('custom')}
                        disabled={!aiPrompt.trim() || isGenerating}
                        className="absolute bottom-2 right-2 p-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                    >
                        <Send size={14} />
                    </button>
                </div>

                {/* Response Area */}
                {isGenerating && (
                     <div className="flex items-center justify-center py-8 text-gray-400 space-x-2">
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0s'}}></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s'}}></div>
                     </div>
                )}

                {aiResponse && !isGenerating && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">{t('ai_suggestion')}</div>
                        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{aiResponse}</p>
                        <div className="mt-3 flex space-x-2">
                            <button 
                                onClick={acceptAiResponse}
                                className="flex-1 py-1.5 bg-indigo-600 text-white rounded text-xs font-medium hover:bg-indigo-700"
                            >
                                {t('insert')}
                            </button>
                            <button 
                                onClick={() => setAiResponse('')}
                                className="flex-1 py-1.5 bg-white border border-gray-300 text-gray-600 rounded text-xs font-medium hover:bg-gray-50"
                            >
                                {t('discard')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};