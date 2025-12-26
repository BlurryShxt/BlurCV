
import React, { useState, useCallback } from 'react';
import { CVData, ExportFormat } from './types';
import { INITIAL_CV_DATA } from './constants';
import ActionBar from './components/ActionBar';
import ResumeTemplate from './components/ResumeTemplate';
import Editor from './components/Editor';
import { exportToPDF, exportToDocx, copyAsPlainText } from './services/exportService';
import { optimizeSummary } from './services/geminiService';

const App: React.FC = () => {
  const [cvData, setCvData] = useState<CVData>(INITIAL_CV_DATA);
  const [isExporting, setIsExporting] = useState(false);
  const [isAIActive, setIsAIActive] = useState(false);

  const handleExport = useCallback(async (format: ExportFormat) => {
    setIsExporting(true);
    try {
      if (format === 'PDF') {
        await exportToPDF('cv-printable-area', `${cvData.name.replace(/\s+/g, '_')}_CV`);
      } else if (format === 'DOCX') {
        await exportToDocx(cvData);
      } else if (format === 'TEXT') {
        copyAsPlainText(cvData);
      }
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export CV. Please try again.");
    } finally {
      setIsExporting(false);
    }
  }, [cvData]);

  const handleAISuggestion = async () => {
    setIsAIActive(true);
    try {
      const betterSummary = await optimizeSummary(cvData.summary, cvData.jobTitle);
      setCvData(prev => ({ ...prev, summary: betterSummary }));
    } catch (error) {
      console.error("AI Assistant error:", error);
    } finally {
      setIsAIActive(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-100">
      {/* Dynamic Action Bar */}
      <ActionBar 
        name={cvData.name} 
        jobTitle={cvData.jobTitle} 
        onExport={handleExport}
        onAISuggestion={handleAISuggestion}
        isExporting={isExporting}
      />

      <main className="flex-grow flex flex-col lg:flex-row lg:h-[calc(100vh-64px)] overflow-hidden">
        {/* Editor Side: Stacks on mobile, fixed width on desktop */}
        <div className="w-full lg:w-[400px] lg:flex-shrink-0 h-[50vh] lg:h-full overflow-y-auto border-b lg:border-b-0 lg:border-r border-gray-200">
          <Editor data={cvData} onChange={setCvData} />
        </div>

        {/* Preview Side: Fills remaining space */}
        <div className="flex-grow bg-slate-200/50 p-4 md:p-8 lg:p-12 overflow-y-auto flex justify-center scroll-smooth relative">
          {isAIActive && (
            <div className="fixed lg:absolute top-20 lg:top-4 left-1/2 -translate-x-1/2 z-50 bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-3 text-sm font-medium animate-bounce">
              <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
              Gemini is polishing your CV...
            </div>
          )}
          
          <div className="w-full max-w-[800px] transform origin-top transition-transform duration-300 shadow-2xl">
             <ResumeTemplate data={cvData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
