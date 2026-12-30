import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/login', { username, password });
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', response.data.username);
      navigate('/admin/dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-wellness-white flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-wellness-white rounded-2xl p-8 border border-wellness-lavender shadow-lg">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-wellness-purple flex items-center justify-center mr-3">
              <span className="text-white font-serif text-2xl font-bold">A</span>
            </div>
            <h1 className="font-serif text-3xl text-wellness-purple text-center">
              AMUTHA WELLNESS
            </h1>
          </div>
          <h2 className="font-serif text-xl text-wellness-gold text-center mb-8">
            ADMIN LOGIN
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-wellness-purple text-base font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-wellness-purple text-base font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-wellness-lavender bg-wellness-white text-wellness-purple focus:outline-none focus:border-wellness-gold transition-colors text-base"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-wellness-gold text-white py-3 px-6 rounded-lg font-medium text-base hover:bg-wellness-purple transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
