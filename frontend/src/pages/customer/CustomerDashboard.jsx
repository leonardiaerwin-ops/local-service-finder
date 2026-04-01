import { Link } from 'react-router-dom';

export default function CustomerDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Customer Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <h2 className="font-semibold">Find providers</h2>
          <p className="mt-2 text-sm text-slate-600">Search local workers by category and barangay.</p>
          <Link to="/providers" className="btn-primary mt-4">Browse Providers</Link>
        </div>
        <div className="card">
          <h2 className="font-semibold">Saved providers</h2>
          <p className="mt-2 text-sm text-slate-600">Keep a list of workers you trust and contact often.</p>
          <Link to="/favorites" className="btn-secondary mt-4">Open Favorites</Link>
        </div>
        <div className="card">
          <h2 className="font-semibold">Leave feedback</h2>
          <p className="mt-2 text-sm text-slate-600">Rate providers to help others in the community.</p>
        </div>
      </div>
    </div>
  );
}
