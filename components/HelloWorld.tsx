import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HelloWorldProps {
  onNext: () => void;
}

export const HelloWorld: React.FC<HelloWorldProps> = ({ onNext }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full flex justify-center p-4">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md w-full border border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-2xl font-bold shadow-md">
            🚀
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {t('app_title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t('success_start')}
          </p>
          
          <div className="space-y-4 text-left">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-800 flex items-center justify-center text-green-600 dark:text-green-300">
                  ✓
                </div>
                <div>
                  <h4 className="font-medium text-green-800 dark:text-green-300">{t('react_loaded')}</h4>
                  <p className="text-sm text-green-600 dark:text-green-400">{t('react_loaded_desc')}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-300">
                  ⚡
                </div>
                <div>
                  <h4 className="font-medium text-blue-800 dark:text-blue-300">{t('vite_server')}</h4>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{t('vite_server_desc')}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-800 flex items-center justify-center text-purple-600 dark:text-purple-300">
                  🎨
                </div>
                <div>
                  <h4 className="font-medium text-purple-800 dark:text-purple-300">{t('tailwind_css')}</h4>
                  <p className="text-sm text-purple-600 dark:text-purple-400">{t('tailwind_css_desc')}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              {t('next_step')}
            </p>
            <button 
              onClick={onNext}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            >
              {t('start_next')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};