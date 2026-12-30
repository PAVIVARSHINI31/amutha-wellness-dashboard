import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { Copy, ArrowLeft } from 'lucide-react';

export default function DayDetail() {
  const { dayNumber } = useParams();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copyMessage, setCopyMessage] = useState('');

  useEffect(() => {
    fetchContent();
  }, [dayNumber]);

  const fetchContent = async () => {
    try {
      const response = await axios.get(`/api/content/${dayNumber}`);
      setContent(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching content:', error);
      setLoading(false);
    }
  };

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage(`${label} copied!`);
      setTimeout(() => setCopyMessage(''), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const copyAll = () => {
    const allText = `${content.heading}\n\n${content.content}\n\n${content.caption}\n\n${content.hashtags}`;
    copyToClipboard(allText, 'All content');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wellness-white">
        <div className="text-wellness-purple">Loading...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wellness-white">
        <div className="text-wellness-purple">Content not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-wellness-white">
      {/* Header */}
      <header className="bg-wellness-white border-b border-wellness-lavender">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/"
            className="inline-flex items-center text-wellness-purple hover:text-wellness-gold transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Calendar
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Copy Message */}
        {copyMessage && (
          <div className="fixed top-4 right-4 bg-wellness-sage text-wellness-charcoal px-4 py-2 rounded-lg shadow-md z-50">
            {copyMessage}
          </div>
        )}

        {/* Day Info */}
        <div className="mb-8">
          <span className="text-wellness-gold font-serif text-2xl">Day {String(content.day_number).padStart(2, '0')}</span>
          <div className="text-wellness-purple text-lg mt-1">{content.date}</div>
        </div>

        {/* Heading */}
        <div className="bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm mb-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-serif text-2xl text-wellness-purple">Heading</h3>
            <button
              onClick={() => copyToClipboard(content.heading, 'Heading')}
              className="flex items-center gap-2 text-wellness-gold hover:text-wellness-purple transition-colors text-base"
            >
              <Copy className="w-5 h-5" />
              Copy
            </button>
          </div>
          <p className="text-wellness-purple text-lg leading-relaxed whitespace-pre-wrap">
            {content.heading}
          </p>
        </div>

        {/* Content */}
        <div className="bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm mb-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-serif text-2xl text-wellness-purple">Content</h3>
            <button
              onClick={() => copyToClipboard(content.content, 'Content')}
              className="flex items-center gap-2 text-wellness-gold hover:text-wellness-purple transition-colors text-base"
            >
              <Copy className="w-5 h-5" />
              Copy
            </button>
          </div>
          <p className="text-wellness-purple text-lg leading-relaxed whitespace-pre-wrap">
            {content.content}
          </p>
        </div>

        {/* Caption */}
        <div className="bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm mb-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-serif text-2xl text-wellness-purple">Caption</h3>
            <button
              onClick={() => copyToClipboard(content.caption, 'Caption')}
              className="flex items-center gap-2 text-wellness-gold hover:text-wellness-purple transition-colors text-base"
            >
              <Copy className="w-5 h-5" />
              Copy
            </button>
          </div>
          <p className="text-wellness-purple text-lg leading-relaxed whitespace-pre-wrap">
            {content.caption}
          </p>
        </div>

        {/* Hashtags */}
        <div className="bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm mb-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-serif text-2xl text-wellness-purple">Hashtags</h3>
            <button
              onClick={() => copyToClipboard(content.hashtags, 'Hashtags')}
              className="flex items-center gap-2 text-wellness-gold hover:text-wellness-purple transition-colors text-base"
            >
              <Copy className="w-5 h-5" />
              Copy
            </button>
          </div>
          <p className="text-wellness-purple text-lg leading-relaxed whitespace-pre-wrap">
            {content.hashtags}
          </p>
        </div>

        {/* Copy All Button */}
        <button
          onClick={copyAll}
          className="w-full bg-wellness-gold text-white py-4 px-6 rounded-xl font-medium text-lg hover:bg-wellness-purple transition-colors mb-6"
        >
          Copy All
        </button>

        {/* Back Button */}
        <Link
          to="/"
          className="block w-full bg-wellness-sage text-wellness-purple py-4 px-6 rounded-xl font-medium text-center text-lg hover:bg-wellness-lavender transition-colors"
        >
          Back to Calendar
        </Link>
      </main>
    </div>
  );
}
