import { useState } from 'react';
import { useAuth } from '@/Hooks/useAuth';
import { addDoctorReview } from '@/Service/doctorService';
import { getErrorMessage } from '@/Service/api';
import './DoctorsProfileFeedback.css'

function timeAgo(dateStr){
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days < 1) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`;
  const years = Math.floor(months / 12);
  return `${years} year${years > 1 ? 's' : ''} ago`;
}

function DoctorsProfileFeedback({ doctor, onReviewAdded }){
  const { isAuthenticated } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const reviews = doctor.reviews || [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const updatedDoctor = await addDoctorReview(doctor._id, { rating, comment });
      onReviewAdded?.(updatedDoctor);
      setComment('');
      setRating(5);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (

        <div className="split-feedback-layout" id="reviews">

            <section className="reviews-block">
                <h3>Patient Reviews</h3>

                {reviews.length === 0 && <p>No reviews yet. Be the first to leave one.</p>}

                {reviews.map((review) => (
                  <div className="review-item" key={review._id}>
                      <div className="review-meta">
                          <span className="stars">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
                          <span className="time-stamp">{timeAgo(review.createdAt)}</span>
                      </div>
                      <p>{review.comment}</p>
                  </div>
                ))}

                {isAuthenticated ? (
                  <form className="review-form" onSubmit={handleSubmit}>
                    {error && <p className="form-error">{error}</p>}
                    <label htmlFor="rating">Your rating</label>
                    <select id="rating" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                      {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>)}
                    </select>
                    <textarea
                      placeholder="Share your experience with this doctor..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-primary-green" disabled={submitting}>
                      {submitting ? 'Posting...' : 'Post Review'}
                    </button>
                  </form>
                ) : (
                  <p className="review-login-hint">Please log in to leave a review.</p>
                )}
            </section>

            <aside className="contact-sidebar-card">
                <h3>CONTACT</h3>
                <div className="contact-line">
                    <span className="icon"><i className="ri-mail-line"></i></span>
                    <span>{doctor.email || 'contact@nuvica.med'}</span>
                </div>
                <div className="contact-line">
                    <span className="icon"><i className="ri-phone-line"></i></span>
                    <span>{doctor.phone || 'Not provided'}</span>
                </div>
                <div className="contact-line">
                    <span className="icon"><i className="ri-map-pin-line"></i></span>
                    <span>{doctor.address || doctor.location || 'Nuvica Healthcare Platform'}</span>
                </div>
            </aside>
        </div>
  );
}

export default DoctorsProfileFeedback;
