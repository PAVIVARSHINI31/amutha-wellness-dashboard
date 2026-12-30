import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Copy, Edit, Save, X, LogOut } from 'lucide-react';

export default function AdminDashboard() {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingDay, setEditingDay] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchContent();
  }, [navigate]);

  const fetchContent = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/admin/content', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching content:', error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/admin');
      }
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/admin');
  };

  const startEdit = (item) => {
    setEditingDay(item.day_number);
    setEditForm({
      heading: item.heading,
      content: item.content,
      caption: item.caption,
      hashtags: item.hashtags,
      poster_prompt: item.poster_prompt
    });
  };

  const cancelEdit = () => {
    setEditingDay(null);
    setEditForm({});
  };

  const handleSave = async (dayNumber) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/admin/content/${dayNumber}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage('Changes saved successfully!');
      setTimeout(() => setMessage(''), 3000);
      setEditingDay(null);
      fetchContent();
    } catch (error) {
      console.error('Error saving content:', error);
      setMessage('Failed to save changes');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(`${label} copied!`);
      setTimeout(() => setMessage(''), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const copyAll = (item) => {
    const allText = `${item.heading}\n\n${item.content}\n\n${item.caption}\n\n${item.hashtags}\n\nPoster Prompt: ${item.poster_prompt}`;
    copyToClipboard(allText, 'All content');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wellness-white">
        <div className="text-wellness-purple">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-wellness-white">
      {/* Header */}
      <header className="bg-wellness-white border-b border-wellness-lavender">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-wellness-purple flex items-center justify-center mr-3">
              <span className="text-white font-serif text-xl font-bold">A</span>
            </div>
            <div>
              <h1 className="font-serif text-2xl text-wellness-purple">
                AMUTHA WELLNESS – ADMIN DASHBOARD
              </h1>
              <p className="text-wellness-purple text-base mt-1">
                Welcome, {localStorage.getItem('username')}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-wellness-purple hover:text-wellness-gold transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      {/* Message */}
      {message && (
        <div className="fixed top-4 right-4 bg-wellness-sage text-wellness-purple px-4 py-2 rounded-lg shadow-md z-50">
          {message}
        </div>
      )}

      {/* Content Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {content.map((item) => (
            <div
              key={item.id}
              className="bg-wellness-white rounded-2xl p-6 border border-wellness-lavender shadow-sm"
            >
              {/* Day Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-wellness-gold font-serif text-xl">
                    Day {String(item.day_number).padStart(2, '0')}
                  </span>
                  <div className="text-wellness-purple text-base">{item.date}</div>
                </div>
                <div className="flex gap-2">
                  {editingDay === item.day_number ? (
                    <>
                      <button
                        onClick={() => handleSave(item.day_number)}
                        className="flex items-center gap-1 text-wellness-gold hover:text-wellness-charcoal transition-colors text-sm"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="flex items-center gap-1 text-wellness-purple hover:text-red-500 transition-colors text-base"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(item)}
                        className="flex items-center gap-1 text-wellness-gold hover:text-wellness-charcoal transition-colors text-sm"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => copyAll(item)}
                        className="flex items-center gap-1 text-wellness-purple hover:text-wellness-gold transition-colors text-base"
                      >
                        <Copy className="w-4 h-4" />
                        Copy All
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Editable Fields */}
              {editingDay === item.day_number ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-wellness-purple text-base font-medium mb-2">
                      Heading
                    </label>
                    <textarea
                      value={editForm.heading}
                      onChange={(e) => setEditForm({ ...editForm, heading: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base resize-none"
                      rows={2}
                    />
                  </div>

                  <div>
                    <label className="block text-wellness-purple text-base font-medium mb-2">
                      Content
                    </label>
                    <textarea
                      value={editForm.content}
                      onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base resize-none"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-wellness-purple text-base font-medium mb-2">
                      Caption
                    </label>
                    <textarea
                      value={editForm.caption}
                      onChange={(e) => setEditForm({ ...editForm, caption: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base resize-none"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-wellness-purple text-base font-medium mb-2">
                      Hashtags
                    </label>
                    <textarea
                      value={editForm.hashtags}
                      onChange={(e) => setEditForm({ ...editForm, hashtags: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base resize-none"
                      rows={2}
                    />
                  </div>

                  <div>
                    <label className="block text-wellness-purple text-base font-medium mb-2">
                      Poster Design Prompt
                    </label>
                    <textarea
                      value={editForm.poster_prompt}
                      onChange={(e) => setEditForm({ ...editForm, poster_prompt: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base resize-none"
                      rows={4}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-wellness-purple text-base font-medium">Heading</span>
                      <button
                        onClick={() => copyToClipboard(item.heading, 'Heading')}
                        className="text-wellness-gold hover:text-wellness-purple transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-wellness-purple text-base whitespace-pre-wrap">{item.heading}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-wellness-purple text-base font-medium">Content</span>
                      <button
                        onClick={() => copyToClipboard(item.content, 'Content')}
                        className="text-wellness-gold hover:text-wellness-purple transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-wellness-purple text-base whitespace-pre-wrap">{item.content}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-wellness-purple text-base font-medium">Caption</span>
                      <button
                        onClick={() => copyToClipboard(item.caption, 'Caption')}
                        className="text-wellness-gold hover:text-wellness-purple transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-wellness-purple text-base whitespace-pre-wrap">{item.caption}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-wellness-purple text-base font-medium">Hashtags</span>
                      <button
                        onClick={() => copyToClipboard(item.hashtags, 'Hashtags')}
                        className="text-wellness-gold hover:text-wellness-purple transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-wellness-purple text-base whitespace-pre-wrap">{item.hashtags}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-wellness-purple text-base font-medium">Poster Design Prompt</span>
                      <button
                        onClick={() => copyToClipboard(item.poster_prompt, 'Poster Prompt')}
                        className="text-wellness-gold hover:text-wellness-purple transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-wellness-purple text-base whitespace-pre-wrap">{item.poster_prompt}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
