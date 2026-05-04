import { FormEvent, useState } from 'react';
import { ReviewCard } from '../components/ReviewCard';
import { SectionIntro } from '../components/SectionIntro';
import { reviews } from '../data/siteData';

export function Feedback() {
  const [rating, setRating] = useState(5);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', message: '' });

  function submitFeedback(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      alert('Please fill your name and review.');
      return;
    }
    setDone(true);
  }

  return (
    <div className="page active">
      <div className="compact-hero">
        <SectionIntro tag="Customer Reviews" title={<>What Our Customers <span className="grad">Say</span></>} text="Genuine reviews from verified customers across Delhi NCR." />
      </div>
      <div className="container page-bottom">
        <div className="fb-layout">
          <div className="fb-sticky">
            <h2>Share Your Experience</h2>
            {!done ? (
              <form onSubmit={submitFeedback}>
                <div className="form-row"><label>YOUR NAME</label><input className="input" type="text" placeholder="Amit Sharma" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
                <div className="form-row">
                  <label>RATING</label>
                  <div className="star-row">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} className={`star-btn ${star <= rating ? 'lit' : ''}`} onClick={() => setRating(star)} type="button">⭐</button>
                    ))}
                  </div>
                </div>
                <div className="form-row"><label>YOUR REVIEW</label><textarea className="input" rows={5} placeholder="Tell us about your experience..." value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></div>
                <button className="btn full" type="submit">📤 Submit Review</button>
              </form>
            ) : (
              <div className="fb-done">
                <div>🎉</div>
                <p>Thank you! Your review will appear after moderation.</p>
                <button onClick={() => { setDone(false); setForm({ name: '', message: '' }); setRating(5); }} type="button">Submit another →</button>
              </div>
            )}
          </div>
          <div className="rev-grid">
            {reviews.map((review) => <ReviewCard key={review.name} review={review} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
