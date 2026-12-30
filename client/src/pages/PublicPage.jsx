import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllContent, staticMode } from '../api';

export default function PublicPage() {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setContent(await fetchAllContent());
      setLoading(false);
    } catch (error) {
      console.error('Error fetching content:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wellness-white">
        <div className="text-wellness-charcoal">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-wellness-white">
      {/* Header */}
      <header className="bg-wellness-white border-b border-wellness-lavender">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center justify-center flex-1">
              <div className="w-20 h-20 rounded-full bg-wellness-purple flex items-center justify-center mr-4">
                <span className="text-white font-serif text-3xl font-bold">A</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl text-wellness-purple text-center">
                AMUTHA WELLNESS SANCTUARY
              </h1>
            </div>
            {!staticMode && (
              <Link
                to="/admin"
                className="text-wellness-purple hover:text-wellness-gold transition-colors font-medium text-base"
              >
                Admin Login
              </Link>
            )}
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-wellness-gold text-center mb-4">
            January 2027 – Monthly Content Calendar
          </h2>
          <p className="text-wellness-purple text-center max-w-2xl mx-auto text-base md:text-lg">
            Explore our daily wellness topics, awareness content and wellness practices.
          </p>
        </div>
      </header>

      {/* Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {content.map((item) => (
            <Link
              key={item.id}
              to={`/day/${item.day_number}`}
              className="group bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm hover:shadow-md transition-all duration-300 hover:border-wellness-gold"
            >
              <div className="mb-4">
                <span className="text-wellness-gold font-serif text-xl">Day {String(item.day_number).padStart(2, '0')}</span>
              </div>
              <div className="text-wellness-purple text-base mb-3">
                {item.date}
              </div>
              <h3 className="font-serif text-xl text-wellness-purple mb-4 line-clamp-2 group-hover:text-wellness-gold transition-colors">
                {item.heading}
              </h3>
              <button className="w-full bg-wellness-sage text-wellness-purple py-3 px-4 rounded-lg font-medium text-base hover:bg-wellness-lavender transition-colors">
                View Content
              </button>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-wellness-lavender border-t border-wellness-lavender mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-wellness-purple text-base">
            © 2027 Amutha Wellness Sanctuary. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
