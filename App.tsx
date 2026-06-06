
import React, { useState, useCallback } from 'react';
import { analyzeVideoAndAudio } from './services/geminiService';
import type { AnalysisResult } from './types';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { FilmIcon, SparklesIcon } from './components/icons';

const App: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!videoFile) {
      setError('Please select a video file to analyze.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeVideoAndAudio(videoFile, audioFile);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
      setError('Failed to analyze the video. Please check the console for details and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [videoFile, audioFile]);
  
  const resetState = () => {
    setVideoFile(null);
    setAudioFile(null);
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };


  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-2">
            <FilmIcon className="h-10 w-10 text-purple-400" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              Viral Video Analyzer
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Unlock the secrets to viral success with AI-powered analysis.
          </p>
        </header>

        <main className="bg-gray-800/50 rounded-2xl shadow-2xl shadow-purple-500/10 backdrop-blur-sm border border-gray-700/50">
          {!analysisResult && !isLoading && (
             <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <FileUpload
                  label="Upload Video"
                  onFileSelect={setVideoFile}
                  acceptedTypes="video/*"
                  file={videoFile}
                />
                <FileUpload
                  label="Upload Audio (Optional)"
                  onFileSelect={setAudioFile}
                  acceptedTypes="audio/*"
                  file={audioFile}
                />
              </div>
              <button
                onClick={handleAnalyze}
                disabled={!videoFile || isLoading}
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100"
              >
                <SparklesIcon className="h-6 w-6"/>
                <span>Analyze Now</span>
              </button>
            </div>
          )}
          
          {isLoading && (
            <div className="flex flex-col items-center justify-center p-12">
              <Loader />
              <p className="mt-4 text-lg text-purple-300 animate-pulse">Analyzing content... this may take a moment.</p>
            </div>
          )}

          {error && (
            <div className="p-8 text-center">
              <p className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>
                 <button
                    onClick={resetState}
                    className="mt-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                  >
                    Try Again
                  </button>
            </div>
          )}

          {analysisResult && !isLoading && (
            <div>
              <ResultDisplay result={analysisResult} />
               <div className="p-6 pt-0 text-center">
                  <button
                    onClick={resetState}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                  >
                    Analyze Another Video
                  </button>
                </div>
            </div>
          )}
        </main>
         <footer className="text-center mt-8 text-gray-500 text-sm">
            <p>Powered by Gemini API. For educational and creative purposes only.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
