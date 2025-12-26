
import React, { useState } from 'react';
import { Download, Sparkles } from './Icons';
import { ExportFormat } from '../types';

interface ActionBarProps {
  name: string;
  jobTitle: string;
  onExport: (format: ExportFormat) => void;
  onAISuggestion: () => void;
  isExporting: boolean;
}

const ActionBar: React.FC<ActionBarProps> = ({ name, jobTitle, onExport, onAISuggestion, isExporting }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{name}</h1>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">{jobTitle}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onAISuggestion}
          className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-100 transition-colors border border-indigo-100"
        >
          <Sparkles />
          <span>AI Assistant</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            disabled={isExporting}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50"
          >
            {isExporting ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Download />
            )}
            <span>Export CV</span>
          </button>

          {showDropdown && (
            <div 
              className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2"
              onMouseLeave={() => setShowDropdown(false)}
            >
              <button 
                onClick={() => { onExport('PDF'); setShowDropdown(false); }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-between"
              >
                <span>Export to PDF</span>
                <span className="text-[10px] text-slate-400 font-mono">.pdf</span>
              </button>
              <button 
                onClick={() => { onExport('DOCX'); setShowDropdown(false); }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-between"
              >
                <span>Export to Word</span>
                <span className="text-[10px] text-slate-400 font-mono">.docx</span>
              </button>
              <hr className="my-1 border-gray-100" />
              <button 
                onClick={() => { onExport('TEXT'); setShowDropdown(false); }}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-between"
              >
                <span>Copy as Plain Text</span>
                <span className="text-[10px] text-slate-400 font-mono">.txt</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActionBar;
