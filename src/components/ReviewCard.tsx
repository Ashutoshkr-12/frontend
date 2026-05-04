import type { Review } from '../types';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rev-card">
      <div className="rev-top">
        <div className="rev-quote">❝</div>
        <div className="rev-stars">{'⭐'.repeat(review.rating)}</div>
      </div>
      <p className="rev-msg">"{review.message}"</p>
      <div className="rev-auth">
        <div className="avatar">{review.initials}</div>
        <div>
          <div className="auth-name">{review.name}</div>
          <div className="auth-date">{review.date}</div>
        </div>
      </div>
    </div>
  );
}
