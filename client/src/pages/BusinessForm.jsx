import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { ArrowLeft, Plus, X } from 'lucide-react';

const categories = [
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'cafe', label: 'Café' },
  { value: 'salon', label: 'Salon' },
  { value: 'boutique', label: 'Boutique' },
  { value: 'grocery', label: 'Grocery Store' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'pharmacy', label: 'Pharmacy' },
  { value: 'gym', label: 'Gym / Fitness' },
  { value: 'tuition', label: 'Tuition / Coaching' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'laundry', label: 'Laundry' },
  { value: 'repair', label: 'Repair Services' },
  { value: 'other', label: 'Other' },
];

const revenueRanges = [
  { value: 'below_10k', label: 'Below ₹10,000' },
  { value: '10k_50k', label: '₹10,000 - ₹50,000' },
  { value: '50k_1l', label: '₹50,000 - ₹1,00,000' },
  { value: '1l_5l', label: '₹1,00,000 - ₹5,00,000' },
  { value: '5l_10l', label: '₹5,00,000 - ₹10,00,000' },
  { value: 'above_10l', label: 'Above ₹10,00,000' },
];

export default function BusinessForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'restaurant',
    description: '',
    location: { city: '', area: '', state: '' },
    products: [],
    targetCustomers: '',
    monthlyRevenue: '',
    employeeCount: 1,
    yearsInBusiness: 0,
    onlinePresence: { website: '', instagram: '', facebook: '', google_business: '' },
    challenges: [],
  });
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '' });
  const [newChallenge, setNewChallenge] = useState('');

  useEffect(() => {
    if (id) {
      fetchBusiness();
    }
  }, [id]);

  const fetchBusiness = async () => {
    try {
      const res = await api.get(`/business/${id}`);
      setForm(res.data);
    } catch (error) {
      toast.error('Failed to load business');
      navigate('/dashboard');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await api.put(`/business/${id}`, form);
        toast.success('Business updated!');
      } else {
        await api.post('/business', form);
        toast.success('Business created!');
      }
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.errors?.[0]?.msg || error.response?.data?.error || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  const addProduct = () => {
    if (newProduct.name) {
      setForm({ ...form, products: [...form.products, { ...newProduct, price: Number(newProduct.price) || 0 }] });
      setNewProduct({ name: '', price: '', description: '' });
    }
  };

  const removeProduct = (index) => {
    setForm({ ...form, products: form.products.filter((_, i) => i !== index) });
  };

  const addChallenge = () => {
    if (newChallenge.trim()) {
      setForm({ ...form, challenges: [...form.challenges, newChallenge.trim()] });
      setNewChallenge('');
    }
  };

  const removeChallenge = (index) => {
    setForm({ ...form, challenges: form.challenges.filter((_, i) => i !== index) });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {id ? 'Edit Business' : 'Add New Business'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="biz-name" className="block text-sm font-medium text-gray-700 mb-1">Business Name *</label>
              <input
                id="biz-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="biz-category" className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select
                id="biz-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              >
                {categories.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="biz-desc" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                id="biz-desc"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                rows={3}
                maxLength={1000}
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Location</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="biz-area" className="block text-sm font-medium text-gray-700 mb-1">Area *</label>
              <input
                id="biz-area"
                type="text"
                value={form.location.area}
                onChange={(e) => setForm({ ...form, location: { ...form.location, area: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="e.g. MG Road"
                required
              />
            </div>
            <div>
              <label htmlFor="biz-city" className="block text-sm font-medium text-gray-700 mb-1">City *</label>
              <input
                id="biz-city"
                type="text"
                value={form.location.city}
                onChange={(e) => setForm({ ...form, location: { ...form.location, city: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="e.g. Pune"
                required
              />
            </div>
            <div>
              <label htmlFor="biz-state" className="block text-sm font-medium text-gray-700 mb-1">State *</label>
              <input
                id="biz-state"
                type="text"
                value={form.location.state}
                onChange={(e) => setForm({ ...form, location: { ...form.location, state: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="e.g. Maharashtra"
                required
              />
            </div>
          </div>
        </section>

        {/* Business Details */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Business Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="biz-target" className="block text-sm font-medium text-gray-700 mb-1">Target Customers</label>
              <input
                id="biz-target"
                type="text"
                value={form.targetCustomers}
                onChange={(e) => setForm({ ...form, targetCustomers: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="e.g. Young professionals, families"
              />
            </div>
            <div>
              <label htmlFor="biz-revenue" className="block text-sm font-medium text-gray-700 mb-1">Monthly Revenue</label>
              <select
                id="biz-revenue"
                value={form.monthlyRevenue}
                onChange={(e) => setForm({ ...form, monthlyRevenue: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="">Select range</option>
                {revenueRanges.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="biz-employees" className="block text-sm font-medium text-gray-700 mb-1">Employee Count</label>
              <input
                id="biz-employees"
                type="number"
                min="1"
                value={form.employeeCount}
                onChange={(e) => setForm({ ...form, employeeCount: Number(e.target.value) })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
            <div>
              <label htmlFor="biz-years" className="block text-sm font-medium text-gray-700 mb-1">Years in Business</label>
              <input
                id="biz-years"
                type="number"
                min="0"
                value={form.yearsInBusiness}
                onChange={(e) => setForm({ ...form, yearsInBusiness: Number(e.target.value) })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Products / Services</h2>
          
          {form.products.length > 0 && (
            <div className="space-y-2 mb-4">
              {form.products.map((product, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div>
                    <span className="font-medium">{product.name}</span>
                    {product.price > 0 && <span className="text-gray-500 ml-2">₹{product.price}</span>}
                  </div>
                  <button type="button" onClick={() => removeProduct(index)} className="text-red-500 hover:text-red-700" aria-label={`Remove ${product.name}`}>
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Product name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              aria-label="New product name"
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              className="w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              aria-label="New product price"
            />
            <button type="button" onClick={addProduct} className="px-3 py-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-200" aria-label="Add product">
              <Plus size={20} />
            </button>
          </div>
        </section>

        {/* Online Presence */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Online Presence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="biz-website" className="block text-sm font-medium text-gray-700 mb-1">Website</label>
              <input
                id="biz-website"
                type="url"
                value={form.onlinePresence.website}
                onChange={(e) => setForm({ ...form, onlinePresence: { ...form.onlinePresence, website: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="https://..."
              />
            </div>
            <div>
              <label htmlFor="biz-insta" className="block text-sm font-medium text-gray-700 mb-1">Instagram</label>
              <input
                id="biz-insta"
                type="text"
                value={form.onlinePresence.instagram}
                onChange={(e) => setForm({ ...form, onlinePresence: { ...form.onlinePresence, instagram: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="@yourhandle"
              />
            </div>
            <div>
              <label htmlFor="biz-fb" className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
              <input
                id="biz-fb"
                type="text"
                value={form.onlinePresence.facebook}
                onChange={(e) => setForm({ ...form, onlinePresence: { ...form.onlinePresence, facebook: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="Facebook page URL"
              />
            </div>
            <div>
              <label htmlFor="biz-google" className="block text-sm font-medium text-gray-700 mb-1">Google Business</label>
              <input
                id="biz-google"
                type="text"
                value={form.onlinePresence.google_business}
                onChange={(e) => setForm({ ...form, onlinePresence: { ...form.onlinePresence, google_business: e.target.value } })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="Google Business Profile URL"
              />
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="bg-white rounded-xl p-6 shadow-sm border">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Business Challenges</h2>
          
          {form.challenges.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {form.challenges.map((challenge, index) => (
                <span key={index} className="flex items-center gap-1 bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm">
                  {challenge}
                  <button type="button" onClick={() => removeChallenge(index)} className="ml-1 hover:text-red-900" aria-label={`Remove challenge: ${challenge}`}>
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Low footfall, High competition"
              value={newChallenge}
              onChange={(e) => setNewChallenge(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addChallenge())}
              className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              aria-label="New challenge"
            />
            <button type="button" onClick={addChallenge} className="px-3 py-2 bg-primary-100 text-primary-600 rounded-lg hover:bg-primary-200" aria-label="Add challenge">
              <Plus size={20} />
            </button>
          </div>
        </section>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50"
        >
          {loading ? 'Saving...' : (id ? 'Update Business' : 'Create Business')}
        </button>
      </form>
    </div>
  );
}
