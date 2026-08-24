import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Edit, Trash2, MessageSquare, TrendingUp, Target, Megaphone, Users, Loader2, Plus, X } from 'lucide-react';

export default function BusinessDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [aiLoading, setAiLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [swot, setSwot] = useState(null);
  const [competitorAnalysis, setCompetitorAnalysis] = useState(null);
  const [marketing, setMarketing] = useState(null);
  const [language, setLanguage] = useState('english');

  // Competitor form
  const [showCompForm, setShowCompForm] = useState(false);
  const [compForm, setCompForm] = useState({ name: '', category: '', pricing: '', products: [], strengths: [], weaknesses: [], notes: '' });
  const [compProduct, setCompProduct] = useState('');
  const [compStrength, setCompStrength] = useState('');
  const [compWeakness, setCompWeakness] = useState('');

  useEffect(() => {
    fetchBusiness();
  }, [id]);

  const fetchBusiness = async () => {
    try {
      const res = await api.get(`/business/${id}`);
      setBusiness(res.data);
    } catch (error) {
      toast.error('Business not found');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const deleteBusiness = async () => {
    if (window.confirm('Are you sure you want to delete this business?')) {
      try {
        await api.delete(`/business/${id}`);
        toast.success('Business deleted');
        navigate('/dashboard');
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const getAnalysis = async () => {
    setAiLoading(true);
    try {
      const res = await api.post(`/ai/analysis/${id}`, { language });
      setAnalysis(res.data);
    } catch (error) {
      toast.error('Failed to generate analysis');
    } finally {
      setAiLoading(false);
    }
  };

  const getSWOT = async () => {
    setAiLoading(true);
    try {
      const res = await api.post(`/ai/swot/${id}`, { language });
      setSwot(res.data);
    } catch (error) {
      toast.error('Failed to generate SWOT');
    } finally {
      setAiLoading(false);
    }
  };

  const getCompetitorAnalysis = async () => {
    setAiLoading(true);
    try {
      const res = await api.post(`/ai/competitors/${id}`, { language });
      setCompetitorAnalysis(res.data);
    } catch (error) {
      toast.error('Failed to generate competitor analysis');
    } finally {
      setAiLoading(false);
    }
  };

  const getMarketing = async () => {
    setAiLoading(true);
    try {
      const res = await api.post(`/ai/marketing/${id}`, { language });
      setMarketing(res.data);
    } catch (error) {
      toast.error('Failed to generate marketing ideas');
    } finally {
      setAiLoading(false);
    }
  };

  const addCompetitor = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/business/${id}/competitors`, compForm);
      setBusiness(res.data);
      setShowCompForm(false);
      setCompForm({ name: '', category: '', pricing: '', products: [], strengths: [], weaknesses: [], notes: '' });
      toast.success('Competitor added');
    } catch (error) {
      toast.error('Failed to add competitor');
    }
  };

  const removeCompetitor = async (competitorId) => {
    try {
      const res = await api.delete(`/business/${id}/competitors/${competitorId}`);
      setBusiness(res.data);
      toast.success('Competitor removed');
    } catch (error) {
      toast.error('Failed to remove competitor');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!business) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'analysis', label: 'AI Analysis', icon: Target },
    { id: 'swot', label: 'SWOT', icon: Target },
    { id: 'competitors', label: 'Competitors', icon: Users },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/dashboard')} className="text-gray-600 hover:text-gray-800">
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{business.name}</h1>
          <p className="text-gray-500 capitalize">{business.category} • {business.location.area}, {business.location.city}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`/business/${id}/chat`} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            <MessageSquare size={18} />
            <span className="hidden sm:inline">AI Chat</span>
          </Link>
          <Link to={`/business/${id}/edit`} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">
            <Edit size={18} />
            <span className="hidden sm:inline">Edit</span>
          </Link>
          <button onClick={deleteBusiness} className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Language selector */}
      <div className="mb-4 flex items-center gap-2">
        <label className="text-sm text-gray-600">AI Language:</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="px-3 py-1 border rounded-lg text-sm focus:ring-2 focus:ring-primary-500 outline-none"
          aria-label="Select AI response language"
        >
          <option value="english">English</option>
          <option value="hindi">हिंदी (Hindi)</option>
          <option value="marathi">मराठी (Marathi)</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto pb-2" role="tablist">
        {tabs.map(tab => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Business Info</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Description:</span> {business.description || 'Not provided'}</p>
                  <p><span className="text-gray-500">Target Customers:</span> {business.targetCustomers || 'Not specified'}</p>
                  <p><span className="text-gray-500">Monthly Revenue:</span> {business.monthlyRevenue || 'Not provided'}</p>
                  <p><span className="text-gray-500">Employees:</span> {business.employeeCount}</p>
                  <p><span className="text-gray-500">Years in Business:</span> {business.yearsInBusiness}</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Online Presence</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-gray-500">Website:</span> {business.onlinePresence?.website || 'None'}</p>
                  <p><span className="text-gray-500">Instagram:</span> {business.onlinePresence?.instagram || 'None'}</p>
                  <p><span className="text-gray-500">Facebook:</span> {business.onlinePresence?.facebook || 'None'}</p>
                  <p><span className="text-gray-500">Google Business:</span> {business.onlinePresence?.google_business || 'None'}</p>
                </div>
              </div>
            </div>

            {business.products?.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Products/Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {business.products.map((p, i) => (
                    <div key={i} className="bg-gray-50 p-3 rounded-lg text-sm">
                      <span className="font-medium">{p.name}</span>
                      {p.price > 0 && <span className="text-gray-500 ml-2">₹{p.price}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {business.challenges?.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Challenges</h3>
                <div className="flex flex-wrap gap-2">
                  {business.challenges.map((c, i) => (
                    <span key={i} className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm">{c}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* AI Analysis Tab */}
        {activeTab === 'analysis' && (
          <div>
            {!analysis ? (
              <div className="text-center py-8">
                <Target className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-700 mb-2">AI Business Analysis</h3>
                <p className="text-gray-500 mb-4">Get AI-powered insights about your business performance and growth opportunities.</p>
                <button
                  onClick={getAnalysis}
                  disabled={aiLoading}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2 mx-auto"
                >
                  {aiLoading && <Loader2 className="animate-spin" size={18} />}
                  Generate Analysis
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Business Analysis</h3>
                  <button onClick={getAnalysis} disabled={aiLoading} className="text-sm text-primary-600 hover:underline flex items-center gap-1">
                    {aiLoading && <Loader2 className="animate-spin" size={14} />}
                    Regenerate
                  </button>
                </div>

                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-primary-800">{analysis.overview}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">Growth Score:</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-primary-600 h-3 rounded-full transition-all"
                      style={{ width: `${(analysis.growthScore || 5) * 10}%` }}
                    ></div>
                  </div>
                  <span className="font-bold text-primary-600">{analysis.growthScore}/10</span>
                </div>

                {analysis.strengths && (
                  <div>
                    <h4 className="font-medium text-green-700 mb-2">Strengths</h4>
                    <ul className="space-y-1">
                      {analysis.strengths.map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-green-500 mt-1">✓</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysis.opportunities && (
                  <div>
                    <h4 className="font-medium text-blue-700 mb-2">Opportunities</h4>
                    <ul className="space-y-1">
                      {analysis.opportunities.map((o, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-blue-500 mt-1">→</span> {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {analysis.recommendations && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Recommendations</h4>
                    <div className="space-y-3">
                      {analysis.recommendations.map((r, i) => (
                        <div key={i} className="border-l-4 border-primary-400 pl-4 py-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{r.title}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${
                              r.priority === 'high' ? 'bg-red-100 text-red-700' :
                              r.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            }`}>{r.priority}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{r.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.marketingTips && (
                  <div>
                    <h4 className="font-medium text-purple-700 mb-2">Quick Marketing Tips</h4>
                    <ul className="space-y-1">
                      {analysis.marketingTips.map((t, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-purple-500 mt-1">💡</span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* SWOT Tab */}
        {activeTab === 'swot' && (
          <div>
            {!swot ? (
              <div className="text-center py-8">
                <Target className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-700 mb-2">SWOT Analysis</h3>
                <p className="text-gray-500 mb-4">Generate a SWOT analysis identifying Strengths, Weaknesses, Opportunities, and Threats.</p>
                <button
                  onClick={getSWOT}
                  disabled={aiLoading}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2 mx-auto"
                >
                  {aiLoading && <Loader2 className="animate-spin" size={18} />}
                  Generate SWOT
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">SWOT Analysis</h3>
                  <button onClick={getSWOT} disabled={aiLoading} className="text-sm text-primary-600 hover:underline flex items-center gap-1">
                    {aiLoading && <Loader2 className="animate-spin" size={14} />}
                    Regenerate
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-3">💪 Strengths</h4>
                    <ul className="space-y-2">
                      {swot.strengths?.map((s, i) => (
                        <li key={i} className="text-sm text-green-700 flex items-start gap-2">
                          <span className="mt-0.5">•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h4 className="font-semibold text-red-800 mb-3">⚠️ Weaknesses</h4>
                    <ul className="space-y-2">
                      {swot.weaknesses?.map((w, i) => (
                        <li key={i} className="text-sm text-red-700 flex items-start gap-2">
                          <span className="mt-0.5">•</span> {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-3">🚀 Opportunities</h4>
                    <ul className="space-y-2">
                      {swot.opportunities?.map((o, i) => (
                        <li key={i} className="text-sm text-blue-700 flex items-start gap-2">
                          <span className="mt-0.5">•</span> {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-3">⚡ Threats</h4>
                    <ul className="space-y-2">
                      {swot.threats?.map((t, i) => (
                        <li key={i} className="text-sm text-yellow-700 flex items-start gap-2">
                          <span className="mt-0.5">•</span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {swot.summary && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium text-gray-700 mb-2">Summary</h4>
                    <p className="text-sm text-gray-600">{swot.summary}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Competitors Tab */}
        {activeTab === 'competitors' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Competitors</h3>
              <button
                onClick={() => setShowCompForm(!showCompForm)}
                className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                <Plus size={18} />
                Add Competitor
              </button>
            </div>

            {/* Add competitor form */}
            {showCompForm && (
              <form onSubmit={addCompetitor} className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Competitor name *"
                    value={compForm.name}
                    onChange={(e) => setCompForm({ ...compForm, name: e.target.value })}
                    className="px-3 py-2 border rounded-lg"
                    required
                    aria-label="Competitor name"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={compForm.category}
                    onChange={(e) => setCompForm({ ...compForm, category: e.target.value })}
                    className="px-3 py-2 border rounded-lg"
                    aria-label="Competitor category"
                  />
                  <input
                    type="text"
                    placeholder="Pricing (e.g., Budget, Premium)"
                    value={compForm.pricing}
                    onChange={(e) => setCompForm({ ...compForm, pricing: e.target.value })}
                    className="px-3 py-2 border rounded-lg"
                    aria-label="Competitor pricing"
                  />
                  <input
                    type="text"
                    placeholder="Notes"
                    value={compForm.notes}
                    onChange={(e) => setCompForm({ ...compForm, notes: e.target.value })}
                    className="px-3 py-2 border rounded-lg"
                    aria-label="Notes about competitor"
                  />
                </div>

                {/* Products */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add product/service"
                    value={compProduct}
                    onChange={(e) => setCompProduct(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-lg"
                    aria-label="Competitor product"
                  />
                  <button type="button" onClick={() => { if(compProduct) { setCompForm({...compForm, products: [...compForm.products, compProduct]}); setCompProduct(''); }}} className="px-3 py-2 bg-primary-100 text-primary-600 rounded-lg">
                    <Plus size={18} />
                  </button>
                </div>
                {compForm.products.length > 0 && (
                  <div className="flex flex-wrap gap-1">{compForm.products.map((p,i) => <span key={i} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{p}</span>)}</div>
                )}

                {/* Strengths */}
                <div className="flex gap-2">
                  <input type="text" placeholder="Add strength" value={compStrength} onChange={(e) => setCompStrength(e.target.value)} className="flex-1 px-3 py-2 border rounded-lg" aria-label="Competitor strength" />
                  <button type="button" onClick={() => { if(compStrength) { setCompForm({...compForm, strengths: [...compForm.strengths, compStrength]}); setCompStrength(''); }}} className="px-3 py-2 bg-green-100 text-green-600 rounded-lg">
                    <Plus size={18} />
                  </button>
                </div>
                {compForm.strengths.length > 0 && (
                  <div className="flex flex-wrap gap-1">{compForm.strengths.map((s,i) => <span key={i} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">{s}</span>)}</div>
                )}

                {/* Weaknesses */}
                <div className="flex gap-2">
                  <input type="text" placeholder="Add weakness" value={compWeakness} onChange={(e) => setCompWeakness(e.target.value)} className="flex-1 px-3 py-2 border rounded-lg" aria-label="Competitor weakness" />
                  <button type="button" onClick={() => { if(compWeakness) { setCompForm({...compForm, weaknesses: [...compForm.weaknesses, compWeakness]}); setCompWeakness(''); }}} className="px-3 py-2 bg-red-100 text-red-600 rounded-lg">
                    <Plus size={18} />
                  </button>
                </div>
                {compForm.weaknesses.length > 0 && (
                  <div className="flex flex-wrap gap-1">{compForm.weaknesses.map((w,i) => <span key={i} className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">{w}</span>)}</div>
                )}

                <div className="flex gap-2">
                  <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">Save Competitor</button>
                  <button type="button" onClick={() => setShowCompForm(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-100">Cancel</button>
                </div>
              </form>
            )}

            {/* Competitor list */}
            {business.competitors?.length > 0 ? (
              <div className="space-y-4">
                {business.competitors.map((comp) => (
                  <div key={comp._id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-800">{comp.name}</h4>
                      <button onClick={() => removeCompetitor(comp._id)} className="text-red-500 hover:text-red-700" aria-label={`Remove competitor ${comp.name}`}>
                        <X size={18} />
                      </button>
                    </div>
                    {comp.pricing && <p className="text-sm text-gray-600">Pricing: {comp.pricing}</p>}
                    {comp.products?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {comp.products.map((p, i) => <span key={i} className="bg-gray-100 text-xs px-2 py-1 rounded-full">{p}</span>)}
                      </div>
                    )}
                    {comp.strengths?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {comp.strengths.map((s, i) => <span key={i} className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full">✓ {s}</span>)}
                      </div>
                    )}
                    {comp.weaknesses?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {comp.weaknesses.map((w, i) => <span key={i} className="bg-red-50 text-red-700 text-xs px-2 py-1 rounded-full">✗ {w}</span>)}
                      </div>
                    )}
                  </div>
                ))}

                {/* AI Competitor Analysis */}
                <div className="border-t pt-4">
                  <button
                    onClick={getCompetitorAnalysis}
                    disabled={aiLoading}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2"
                  >
                    {aiLoading && <Loader2 className="animate-spin" size={18} />}
                    Get AI Competitor Analysis
                  </button>
                </div>

                {competitorAnalysis && !competitorAnalysis.message && (
                  <div className="space-y-4 mt-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-blue-800">{competitorAnalysis.competitivePosition}</p>
                    </div>
                    {competitorAnalysis.advantages && (
                      <div>
                        <h5 className="font-medium text-green-700 mb-1">Your Advantages</h5>
                        <ul className="text-sm space-y-1">{competitorAnalysis.advantages.map((a,i) => <li key={i}>✓ {a}</li>)}</ul>
                      </div>
                    )}
                    {competitorAnalysis.strategies && (
                      <div>
                        <h5 className="font-medium text-gray-700 mb-1">Strategies</h5>
                        {competitorAnalysis.strategies.map((s,i) => (
                          <div key={i} className="text-sm mb-2">
                            <span className="font-medium">vs {s.competitor}:</span> {s.strategy}
                          </div>
                        ))}
                      </div>
                    )}
                    {competitorAnalysis.pricingInsights && (
                      <div className="bg-yellow-50 p-3 rounded-lg">
                        <h5 className="font-medium text-yellow-800 mb-1">Pricing Insights</h5>
                        <p className="text-sm text-yellow-700">{competitorAnalysis.pricingInsights}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="mx-auto mb-3 text-gray-400" size={40} />
                <p>No competitors added yet. Add competitors to get AI-powered competitive analysis.</p>
              </div>
            )}
          </div>
        )}

        {/* Marketing Tab */}
        {activeTab === 'marketing' && (
          <div>
            {!marketing ? (
              <div className="text-center py-8">
                <Megaphone className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-700 mb-2">AI Marketing Assistant</h3>
                <p className="text-gray-500 mb-4">Get AI-generated social media ideas, promotional offers, and marketing strategies.</p>
                <button
                  onClick={getMarketing}
                  disabled={aiLoading}
                  className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 disabled:opacity-50 flex items-center gap-2 mx-auto"
                >
                  {aiLoading && <Loader2 className="animate-spin" size={18} />}
                  Generate Marketing Ideas
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Marketing Ideas</h3>
                  <button onClick={getMarketing} disabled={aiLoading} className="text-sm text-primary-600 hover:underline flex items-center gap-1">
                    {aiLoading && <Loader2 className="animate-spin" size={14} />}
                    Regenerate
                  </button>
                </div>

                {marketing.socialMediaPosts && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">📱 Social Media Posts</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {marketing.socialMediaPosts.map((post, i) => (
                        <div key={i} className="bg-purple-50 p-3 rounded-lg">
                          <span className="text-xs text-purple-600 font-medium">{post.platform}</span>
                          <p className="text-sm font-medium mt-1">{post.idea}</p>
                          {post.caption && <p className="text-xs text-gray-600 mt-1 italic">"{post.caption}"</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {marketing.promotionalOffers && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">🎯 Promotional Offers</h4>
                    <div className="space-y-2">
                      {marketing.promotionalOffers.map((offer, i) => (
                        <div key={i} className="border-l-4 border-orange-400 pl-3 py-2">
                          <p className="font-medium text-sm">{offer.title}</p>
                          <p className="text-xs text-gray-600">{offer.description}</p>
                          {offer.duration && <p className="text-xs text-orange-600 mt-1">Duration: {offer.duration}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {marketing.festivalCampaigns && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">🎉 Festival Campaigns</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {marketing.festivalCampaigns.map((campaign, i) => (
                        <div key={i} className="bg-yellow-50 p-3 rounded-lg">
                          <span className="text-xs font-medium text-yellow-700">{campaign.festival}</span>
                          <p className="text-sm mt-1">{campaign.idea}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {marketing.customerEngagement && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">🤝 Customer Engagement</h4>
                    <ul className="space-y-1">
                      {marketing.customerEngagement.map((idea, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="text-primary-500 mt-1">→</span> {idea}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {marketing.contentCalendar && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-3">📅 Content Calendar</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {marketing.contentCalendar.map((item, i) => (
                        <div key={i} className="bg-gray-50 p-2 rounded-lg text-sm">
                          <span className="font-medium text-primary-600">{item.day}:</span> {item.content}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
