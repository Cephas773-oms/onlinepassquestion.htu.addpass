import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAdminQuestions, getAnalytics, deleteQuestion } from '../services/api.js';

function AdminDashboard() {
  const [questions, setQuestions] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [status, setStatus] = useState('loading');

  const loadData = async () => {
    setStatus('loading');
    try {
      const [questionsRes, analyticsRes] = await Promise.all([getAdminQuestions(), getAnalytics()]);
      setQuestions(questionsRes.data.questions);
      setAnalytics(analyticsRes.data);
      setStatus('loaded');
    } catch (error) {
      setStatus('error');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    await deleteQuestion(id);
    loadData();
  };

  return (
    <div className="flex-col" style={{ gap: 24 }}>
      <section className="card">
        <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <h1 className="page-title">Admin Dashboard</h1>
            <p style={{ color: '#4b5563' }}>Manage past questions, upload new materials, and monitor usage metrics.</p>
          </div>
          <Link to="/admin/upload" className="primary small">Upload Question</Link>
        </div>
      </section>

      {status === 'loading' && <div className="card">Loading dashboard…</div>}
      {status === 'error' && <div className="card">Unable to load admin data.</div>}

      {status === 'loaded' && analytics && (
        <section className="grid-3">
          <div className="card">
            <h2 className="section-title">Total Questions</h2>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>{analytics.totalQuestions}</div>
          </div>
          <div className="card">
            <h2 className="section-title">Top Viewed</h2>
            {analytics.topViewed.map((question) => (
              <div key={question._id} style={{ marginBottom: 12 }}>
                <strong>{question.title}</strong>
                <div style={{ color: '#6b7280' }}>Views: {question.views}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <h2 className="section-title">Top Downloads</h2>
            {analytics.topDownloaded.map((question) => (
              <div key={question._id} style={{ marginBottom: 12 }}>
                <strong>{question.title}</strong>
                <div style={{ color: '#6b7280' }}>Downloads: {question.downloads}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {status === 'loaded' && (
        <section className="card flex-col" style={{ gap: 16 }}>
          <h2 className="section-title">All uploaded questions</h2>
          {questions.map((question) => (
            <div key={question._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{question.title}</div>
                <div style={{ color: '#6b7280' }}>{question.faculty} • {question.department} • {question.course} • {question.year}</div>
              </div>
              <button className="outline" onClick={() => handleDelete(question._id)}>Delete</button>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default AdminDashboard;
