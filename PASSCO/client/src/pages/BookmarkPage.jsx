import { useEffect, useState } from 'react';
import QuestionCard from '../components/QuestionCard.jsx';
import { getBookmarks } from '../services/api.js';

function BookmarkPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadBookmarks = async () => {
    setStatus('loading');
    try {
      const { data } = await getBookmarks();
      setBookmarks(data.bookmarks);
      setStatus('loaded');
    } catch (error) {
      setStatus('error');
    }
  };

  useEffect(() => {
    loadBookmarks();
  }, []);

  return (
    <div className="flex-col" style={{ gap: 24 }}>
      <section className="card">
        <h1 className="page-title">Saved Questions</h1>
        <p style={{ color: '#4b5563' }}>Your bookmarked past questions are stored for fast access anytime.</p>
      </section>

      {status === 'loading' && <div className="card">Loading your bookmarks…</div>}
      {status === 'error' && <div className="card">Unable to load bookmarks.</div>}
      {status === 'loaded' && bookmarks.length === 0 && <div className="card">No saved questions yet.</div>}
      {status === 'loaded' && bookmarks.length > 0 && (
        <div className="grid-3">
          {bookmarks.map((question) => <QuestionCard key={question._id} question={question} />)}
        </div>
      )}
    </div>
  );
}

export default BookmarkPage;
