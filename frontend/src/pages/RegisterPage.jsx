import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import { barangays } from '../data/barangays';

const providerDefaults = {
  business_name_or_provider_name: '',
  category_id: '',
  description: '',
  skills: '',
  barangay: barangays[0],
  address: '',
  phone: '',
  availability_status: 'available',
  area_coverage: '',
  profile_photo: ''
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: 'customer'
  });
  const [providerForm, setProviderForm] = useState(providerDefaults);

  useEffect(() => {
    api.get('/api/categories').then((res) => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const registerRes = await api.post('/api/auth/register', form);
      login(registerRes.data);
      if (form.role === 'provider') {
        await api.post('/api/providers', {
          ...providerForm,
          category_id: Number(providerForm.category_id),
          phone: providerForm.phone || form.phone
        }, {
          headers: { Authorization: `Bearer ${registerRes.data.access_token}` }
        });
        navigate('/provider');
        return;
      }
      navigate('/customer');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-2xl card">
      <h1 className="mb-4 text-2xl font-bold">Create account</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Full name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>

        <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="customer">Resident / Customer</option>
          <option value="provider">Service Provider</option>
        </select>

        {form.role === 'provider' && (
          <div className="space-y-4 rounded-2xl border border-slate-200 p-4">
            <h2 className="text-lg font-semibold">Provider profile</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input" placeholder="Business or provider name" value={providerForm.business_name_or_provider_name} onChange={(e) => setProviderForm({ ...providerForm, business_name_or_provider_name: e.target.value })} />
              <select className="input" value={providerForm.category_id} onChange={(e) => setProviderForm({ ...providerForm, category_id: e.target.value })}>
                <option value="">Select category</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
              <select className="input" value={providerForm.barangay} onChange={(e) => setProviderForm({ ...providerForm, barangay: e.target.value })}>
                {barangays.map((barangay) => <option key={barangay} value={barangay}>{barangay}</option>)}
              </select>
              <select className="input" value={providerForm.availability_status} onChange={(e) => setProviderForm({ ...providerForm, availability_status: e.target.value })}>
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="unavailable">Unavailable</option>
              </select>
              <input className="input md:col-span-2" placeholder="Address" value={providerForm.address} onChange={(e) => setProviderForm({ ...providerForm, address: e.target.value })} />
              <input className="input md:col-span-2" placeholder="Skills or offered services" value={providerForm.skills} onChange={(e) => setProviderForm({ ...providerForm, skills: e.target.value })} />
              <input className="input md:col-span-2" placeholder="Area coverage" value={providerForm.area_coverage} onChange={(e) => setProviderForm({ ...providerForm, area_coverage: e.target.value })} />
              <input className="input md:col-span-2" placeholder="Profile photo URL (optional)" value={providerForm.profile_photo} onChange={(e) => setProviderForm({ ...providerForm, profile_photo: e.target.value })} />
              <textarea className="input md:col-span-2 min-h-28" placeholder="Short description" value={providerForm.description} onChange={(e) => setProviderForm({ ...providerForm, description: e.target.value })} />
            </div>
          </div>
        )}

        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn-primary w-full" type="submit">Register</button>
      </form>
    </div>
  );
}
