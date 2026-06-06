
import React, { useState } from 'react';
import type { AnalysisResult } from '../types';
import { AnalysisIcon, TranscriptIcon, OriginalIcon } from './icons';

interface ResultDisplayProps {
  result: AnalysisResult;
}

type Tab = 'analysis' | 'viral' | 'original';

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<Tab>('analysis');

  const tabs: { id: Tab; label: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
    { id: 'analysis', label: 'Viral Analysis', icon: AnalysisIcon },
    { id: 'viral', label: 'Viral Transcript', icon: TranscriptIcon },
    { id: 'original', label: 'Original Transcript', icon: OriginalIcon },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'analysis':
        return <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-purple-300 prose-strong:text-white" dangerouslySetInnerHTML={{ __html: result.viralAnalysis.replace(/\n/g, '<br />') }} />;
      case 'viral':
        return <p className="whitespace-pre-wrap text-gray-300">{result.viralTranscript}</p>;
      case 'original':
        return <p className="whitespace-pre-wrap text-gray-300">{result.originalTranscript}</p>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="border-b border-gray-700">
        <nav className="-mb-px flex space-x-4 sm:space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-purple-400 text-purple-400'
                  : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
              } flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm sm:text-base transition-colors`}
            >
              <tab.icon className="h-5 w-5"/>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="py-6 min-h-[300px]">
        {renderContent()}
      </div>
    </div>
  );
};

export default ResultDisplay;
