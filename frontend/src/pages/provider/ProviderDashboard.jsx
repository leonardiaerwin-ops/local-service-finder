import { useEffect, useState } from 'react';
import api from '../../api/client';
import { barangays } from '../../data/barangays';

export default function ProviderDashboard() {
  const [profile, setProfile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  const loadProfile = async () => {
    try {
      const profileRes = await api.get('/api/providers/me');
      setProfile(profileRes.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Could not load provider profile');
    }
  };

  useEffect(() => {
    api.get('/api/categories').then((res) => setCategories(res.data));
    loadProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/api/providers/me', {
        ...profile,
        category_id: Number(profile.category_id),
      });
      setProfile(res.data);
      alert('Profile updated');
    } catch (err) {
      alert(err.response?.data?.detail || 'Unable to save profile');
    }
  };

  if (error) return <div className="card text-red-600">{error}</div>;
  if (!profile) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Provider Dashboard</h1>
          <p className="text-sm text-slate-600">Public listing appears only after admin approval.</p>
        </div>
        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${profile.is_verified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
          {profile.is_verified ? 'Verified' : 'Pending Approval'}
        </span>
      </div>

      <form className="card grid gap-4 md:grid-cols-2" onSubmit={handleSave}>
        <input className="input" value={profile.business_name_or_provider_name} onChange={(e) => setProfile({ ...profile, business_name_or_provider_name: e.target.value })} />
        <select className="input" value={profile.category_id} onChange={(e) => setProfile({ ...profile, category_id: e.target.value })}>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
        <select className="input" value={profile.barangay} onChange={(e) => setProfile({ ...profile, barangay: e.target.value })}>
          {barangays.map((barangay) => <option key={barangay} value={barangay}>{barangay}</option>)}
        </select>
        <select className="input" value={profile.availability_status} onChange={(e) => setProfile({ ...profile, availability_status: e.target.value })}>
          <option value="available">Available</option>
          <option value="busy">Busy</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <input className="input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        <input className="input" value={profile.address || ''} onChange={(e) => setProfile({ ...profile, address: e.target.value })} placeholder="Address" />
        <input className="input md:col-span-2" value={profile.skills || ''} onChange={(e) => setProfile({ ...profile, skills: e.target.value })} placeholder="Skills" />
        <input className="input md:col-span-2" value={profile.area_coverage || ''} onChange={(e) => setProfile({ ...profile, area_coverage: e.target.value })} placeholder="Area coverage" />
        <textarea className="input md:col-span-2 min-h-28" value={profile.description} onChange={(e) => setProfile({ ...profile, description: e.target.value })} />
        <div className="md:col-span-2 flex justify-end">
          <button className="btn-primary" type="submit">Save Changes</button>
        </div>
      </form>
    </div>
  );
}
