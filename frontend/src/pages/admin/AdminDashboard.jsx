import { useEffect, useState } from 'react';
import api from '../../api/client';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [providers, setProviders] = useState([]);
  const [reports, setReports] = useState([]);

  const loadData = async () => {
    const [statsRes, providersRes, reportsRes] = await Promise.all([
      api.get('/api/admin/dashboard'),
      api.get('/api/admin/providers'),
      api.get('/api/admin/reports')
    ]);
    setStats(statsRes.data);
    setProviders(providersRes.data);
    setReports(reportsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const verifyProvider = async (providerId) => {
    await api.patch(`/api/admin/providers/${providerId}/verify`);
    loadData();
  };

  const rejectProvider = async (providerId) => {
    await api.patch(`/api/admin/providers/${providerId}/reject`);
    loadData();
  };

  const resolveReport = async (reportId) => {
    await api.patch(`/api/admin/reports/${reportId}/resolve`);
    loadData();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      {stats && (
        <div className="grid gap-4 md:grid-cols-5">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="card">
              <p className="text-sm capitalize text-slate-500">{key.replaceAll('_', ' ')}</p>
              <p className="mt-2 text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>
      )}

      <section className="card overflow-x-auto">
        <h2 className="mb-4 text-xl font-bold">Manage providers</h2>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="pb-3">Name</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Barangay</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((provider) => (
              <tr key={provider.id} className="border-b border-slate-100">
                <td className="py-3">{provider.name}</td>
                <td className="py-3">{provider.category}</td>
                <td className="py-3">{provider.barangay}</td>
                <td className="py-3">{provider.is_verified ? 'Verified' : 'Pending'}</td>
                <td className="py-3">
                  <div className="flex gap-2">
                    <button className="btn-primary" onClick={() => verifyProvider(provider.id)}>Approve</button>
                    <button className="btn-secondary" onClick={() => rejectProvider(provider.id)}>Reject</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card overflow-x-auto">
        <h2 className="mb-4 text-xl font-bold">Reported listings</h2>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="pb-3">Provider</th>
              <th className="pb-3">Reason</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id} className="border-b border-slate-100">
                <td className="py-3">{report.provider_name}</td>
                <td className="py-3">{report.reason}</td>
                <td className="py-3">{report.status}</td>
                <td className="py-3">
                  <button className="btn-secondary" onClick={() => resolveReport(report.id)}>Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
