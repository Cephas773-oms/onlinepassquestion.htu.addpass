import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchQuestion, postComment, bookmarkQuestion, recordDownload } from '../services/api.js';

function QuestionDetail({ user }) {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('loading');
  const [feedback, setFeedback] = useState('');

  const loadQuestion = async () => {
    setStatus('loading');
    try {
      const { data } = await fetchQuestion(id);
      setQuestion(data);
      setStatus('loaded');
    } catch (error) {
      setStatus('error');
    }
  };

  useEffect(() => {
    loadQuestion();
  }, [id]);

  const handleComment = async (event) => {
    event.preventDefault();
    setFeedback('');
    try {
      await postComment(id, { message });
      setMessage('');
      loadQuestion();
      setFeedback('Comment added');
    } catch (error) {
      setFeedback(error.response?.data?.message || 'Comment failed');
    }
  };

  const handleBookmark = async () => {
    setFeedback('');
    try {
      await bookmarkQuestion(id);
      setFeedback('Saved to bookmarks');
    } catch (error) {
      setFeedback('Please log in to bookmark');
    }
  };

  const handleDownload = async () => {
    try {
      const { data } = await recordDownload(id);
      window.open(data.fileUrl, '_blank');
    } catch (error) {
      setFeedback('Unable to download file');
    }
  };

  if (status === 'loading') {
    return <div className="card">Loading question…</div>;
  }
  if (status === 'error' || !question) {
    return <div className="card">Question not found.</div>;
  }

  return (
    <div className="card flex-col" style={{ gap: 24 }}>
      <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">{question.title}</h1>
          <div style={{ color: '#6b7280' }}>{question.faculty} • {question.department} • {question.course} • {question.year}</div>
        </div>
        <div className="flex-row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <button className="outline" onClick={handleBookmark}>Bookmark</button>
          <button className="primary" onClick={handleDownload}>Download</button>
        </div>
      </div>

      <section>
        <p style={{ color: '#374151' }}>{question.description || 'This past question is ready for viewing and download.'}</p>
      </section>

      <section className="card" style={{ background: '#f8fafc' }}>
        <div className="flex-row" style={{ justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ color: '#374151' }}>Views: {question.views} | Downloads: {question.downloads}</div>
          <div style={{ color: '#2563eb' }}>{question.format}</div>
        </div>
      </section>

      <section className="card flex-col" style={{ gap: 16 }}>
        <h2 className="section-title">Discussion</h2>
        {question.comments.length === 0 && <p style={{ color: '#6b7280' }}>No comments yet. Be the first to ask a question.</p>}
        {question.comments.map((comment) => (
          <div key={comment._id} style={{ borderTop: '1px solid #e5e7eb', paddingTop: 14 }}>
            <div style={{ fontWeight: 700 }}>{comment.author?.name || 'Anonymous'}</div>
            <p style={{ margin: '8px 0 0', color: '#374151' }}>{comment.message}</p>
          </div>
        ))}
        <form className="flex-col" style={{ gap: 12 }} onSubmit={handleComment}>
          <textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)} rows="4" placeholder="Add your comment or question" />
          <button className="primary" type="submit">Post comment</button>
          {feedback && <div style={{ color: '#2563eb' }}>{feedback}</div>}
        </form>
      </section>
    </div>
  );
}

export default QuestionDetail;
