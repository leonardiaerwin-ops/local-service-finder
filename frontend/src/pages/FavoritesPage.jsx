import { useEffect, useState } from 'react';
import api from '../api/client';
import ProviderCard from '../components/ProviderCard';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    try {
      const res = await api.get('/api/providers/favorites/me');
      setFavorites(res.data);
    } catch {
      setFavorites([]);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const removeFavorite = async (providerId) => {
    try {
      await api.delete(`/api/favorites/${providerId}`);
      loadFavorites();
    } catch (err) {
      alert(err.response?.data?.detail || 'Unable to remove favorite');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Saved Providers</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {favorites.map((provider) => <ProviderCard key={provider.id} provider={provider} onFavorite={removeFavorite} />)}
      </div>
      {favorites.length === 0 && <div className="card text-slate-500">No saved providers yet.</div>}
    </div>
  );
}
