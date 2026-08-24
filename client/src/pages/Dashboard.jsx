import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Store, Plus, TrendingUp, Users, Target, MessageSquare } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      const res = await api.get('/business');
      setBusinesses(res.data);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-600 mt-1">
          See your local market. Understand your competition. Grow smarter with AI.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Store className="text-primary-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">{businesses.length}</p>
              <p className="text-sm text-gray-600">Businesses</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {businesses.reduce((sum, b) => sum + (b.competitors?.length || 0), 0)}
              </p>
              <p className="text-sm text-gray-600">Competitors Tracked</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">AI Ready</p>
              <p className="text-sm text-gray-600">Analysis Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Businesses */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Your Businesses</h2>
        <Link
          to="/business/new"
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
        >
          <Plus size={20} />
          <span>Add Business</span>
        </Link>
      </div>

      {businesses.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border">
          <Store className="mx-auto text-gray-400 mb-4" size={48} />
          <h3 className="text-xl font-medium text-gray-700 mb-2">No businesses yet</h3>
          <p className="text-gray-500 mb-6">Add your first business to get AI-powered insights and recommendations.</p>
          <Link
            to="/business/new"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            <Plus size={20} />
            <span>Add Your Business</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((business) => (
            <Link
              key={business._id}
              to={`/business/${business._id}`}
              className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition">
                  <Store className="text-primary-600" size={24} />
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
                  {business.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{business.name}</h3>
              <p className="text-sm text-gray-500 mb-3">
                {business.location.area}, {business.location.city}
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {business.competitors?.length || 0} competitors
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={14} />
                  AI Chat
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
