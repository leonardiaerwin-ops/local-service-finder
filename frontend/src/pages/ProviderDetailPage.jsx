import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';

export default function ProviderDetailPage() {
  const { providerId } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reportReason, setReportReason] = useState('');

  const loadData = async () => {
    const providerRes = await api.get(`/api/providers/${providerId}`);
    setProvider(providerRes.data);
    const reviewRes = await api.get(`/api/providers/${providerId}/reviews`);
    setReviews(reviewRes.data);
  };

  useEffect(() => {
    loadData();
  }, [providerId]);

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/api/providers/${providerId}/reviews`, { ...reviewForm, rating: Number(reviewForm.rating) });
      setReviewForm({ rating: 5, comment: '' });
      loadData();
      alert('Review submitted');
    } catch (err) {
      alert(err.response?.data?.detail || 'Could not submit review');
    }
  };

  const submitReport = async () => {
    try {
      await api.post(`/api/providers/${providerId}/reports`, { reason: reportReason });
      setReportReason('');
      alert('Report submitted');
    } catch (err) {
      alert(err.response?.data?.detail || 'Could not submit report');
    }
  };

  if (!provider) return <div>Loading...</div>;

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <div className="card space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold">{provider.business_name_or_provider_name}</h1>
              <p className="text-slate-600">{provider.category_name} • {provider.barangay}</p>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold">⭐ {provider.average_rating || 0}</div>
          </div>
          <p>{provider.description}</p>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-slate-500">Phone</p>
              <p>{provider.phone}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Availability</p>
              <p>{provider.availability_status}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Skills</p>
              <p>{provider.skills || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Coverage</p>
              <p>{provider.area_coverage || 'Not provided'}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`tel:${provider.phone}`} className="btn-primary">Call Now</a>
            <a href={`sms:${provider.phone}`} className="btn-secondary">Send SMS</a>
          </div>
        </div>

        <div className="card">
          <h2 className="mb-4 text-xl font-bold">Reviews</h2>
          <div className="space-y-3">
            {reviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{review.user_name}</p>
                  <span className="text-sm">⭐ {review.rating}</span>
                </div>
                <p className="mt-2 text-sm text-slate-700">{review.comment}</p>
              </div>
            ))}
            {reviews.length === 0 && <p className="text-sm text-slate-500">No reviews yet.</p>}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <form className="card space-y-4" onSubmit={submitReview}>
          <h2 className="text-lg font-bold">Leave a review</h2>
          <select className="input" value={reviewForm.rating} onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}>
            {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} Stars</option>)}
          </select>
          <textarea className="input min-h-28" placeholder="Write your review" value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} />
          <button className="btn-primary w-full" type="submit">Submit Review</button>
        </form>

        <div className="card space-y-4">
          <h2 className="text-lg font-bold">Report listing</h2>
          <textarea className="input min-h-24" placeholder="Reason for report" value={reportReason} onChange={(e) => setReportReason(e.target.value)} />
          <button className="btn-secondary w-full" onClick={submitReport}>Submit Report</button>
        </div>
      </div>
    </div>
  );
}
