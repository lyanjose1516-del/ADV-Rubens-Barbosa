import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

interface LegalPageProps {
  title: string;
  content: React.ReactNode;
  onNavigate: (page: string) => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ title, content, onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <div className="flex-grow bg-gray-50 pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold text-brand-black mb-8">{title}</h1>
          <div className="prose prose-lg max-w-none bg-white p-8 rounded-2xl shadow-sm text-gray-600">
            {content}
          </div>
        </div>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default LegalPage;