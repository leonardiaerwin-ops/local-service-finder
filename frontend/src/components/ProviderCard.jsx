import { Link } from 'react-router-dom';

export default function ProviderCard({ provider, onFavorite }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{provider.business_name_or_provider_name}</h3>
          <p className="text-sm text-slate-600">{provider.category_name} • {provider.barangay}</p>
        </div>
        {provider.is_featured && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">Featured</span>}
      </div>

      <p className="text-sm text-slate-700">{provider.description}</p>

      <div className="flex flex-wrap gap-2 text-xs">
        <span className="rounded-full bg-slate-100 px-3 py-1">{provider.availability_status}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">⭐ {provider.average_rating || 0}</span>
        {provider.is_verified && <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">Verified</span>}
      </div>

      <div className="mt-auto flex flex-wrap gap-2">
        <a href={`tel:${provider.phone}`} className="btn-secondary">Call</a>
        <a href={`sms:${provider.phone}`} className="btn-secondary">Text</a>
        <button onClick={() => onFavorite?.(provider.id)} className="btn-secondary">Save</button>
        <Link to={`/providers/${provider.id}`} className="btn-primary">View</Link>
      </div>
    </div>
  );
}
