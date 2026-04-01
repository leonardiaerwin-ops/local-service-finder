import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api/client';
import ProviderCard from '../components/ProviderCard';
import { barangays } from '../data/barangays';

export default function ProvidersPage() {
  const location = useLocation();
  const query = useMemo(() => new URLSearchParams(location.search), [location.search]);

  const [categories, setCategories] = useState([]);
  const [providers, setProviders] = useState([]);
  const [filters, setFilters] = useState({
    search: query.get('search') || '',
    category_id: query.get('category_id') || '',
    barangay: query.get('barangay') || ''
  });

  const fetchProviders = async (currentFilters = filters) => {
    const params = new URLSearchParams();
    if (currentFilters.search) params.append('search', currentFilters.search);
    if (currentFilters.category_id) params.append('category_id', currentFilters.category_id);
    if (currentFilters.barangay) params.append('barangay', currentFilters.barangay);
    const res = await api.get(`/api/providers?${params.toString()}`);
    setProviders(res.data);
  };

  useEffect(() => {
    api.get('/api/categories').then((res) => setCategories(res.data));
    fetchProviders(filters);
  }, []);

  const handleFavorite = async (providerId) => {
    try {
      await api.post(`/api/favorites/${providerId}`);
      alert('Saved to favorites');
    } catch (err) {
      alert(err.response?.data?.detail || 'Please login first');
    }
  };

  return (
    <div className="space-y-6">
      <div className="card grid gap-4 md:grid-cols-4">
        <input className="input" placeholder="Search" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
        <select className="input" value={filters.category_id} onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}>
          <option value="">All categories</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
        <select className="input" value={filters.barangay} onChange={(e) => setFilters({ ...filters, barangay: e.target.value })}>
          <option value="">All barangays</option>
          {barangays.map((barangay) => <option key={barangay} value={barangay}>{barangay}</option>)}
        </select>
        <button className="btn-primary" onClick={() => fetchProviders(filters)}>Apply Filters</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {providers.map((provider) => <ProviderCard key={provider.id} provider={provider} onFavorite={handleFavorite} />)}
      </div>

      {providers.length === 0 && <div className="card text-center text-slate-500">No providers found for the selected filters.</div>}
    </div>
  );
}
