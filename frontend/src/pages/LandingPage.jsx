import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import ProviderCard from '../components/ProviderCard';
import { barangays } from '../data/barangays';

export default function LandingPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [filters, setFilters] = useState({ search: '', category_id: '', barangay: '' });

  useEffect(() => {
    api.get('/api/categories').then((res) => setCategories(res.data));
    api.get('/api/providers?featured_only=true').then((res) => setProviders(res.data));
  }, []);

  const onSearch = () => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category_id) params.append('category_id', filters.category_id);
    if (filters.barangay) params.append('barangay', filters.barangay);
    navigate(`/providers?${params.toString()}`);
  };

  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Maramag, Bukidnon</p>
          <h1 className="text-3xl font-bold md:text-5xl">Find trusted local workers near you.</h1>
          <p className="text-slate-600">Search plumbers, electricians, mechanics, tutors, repair technicians, and other local services in your barangay.</p>
        </div>

        <div className="card space-y-4">
          <input className="input" placeholder="Search service or provider" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <select className="input" value={filters.category_id} onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <select className="input" value={filters.barangay} onChange={(e) => setFilters({ ...filters, barangay: e.target.value })}>
            <option value="">All barangays</option>
            {barangays.map((barangay) => <option key={barangay} value={barangay}>{barangay}</option>)}
          </select>
          <button className="btn-primary w-full" onClick={onSearch}>Search Providers</button>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured providers</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {providers.map((provider) => <ProviderCard key={provider.id} provider={provider} />)}
        </div>
      </section>
    </div>
  );
}
