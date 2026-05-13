import { Link } from 'react-router-dom';

function QuestionCard({ question }) {
  return (
    <article className="card" style={{ minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: '0.95rem', color: '#2563eb', fontWeight: 700 }}>{question.faculty} • {question.department}</div>
        <h3 style={{ margin: '12px 0', fontSize: '1.15rem' }}>{question.title}</h3>
        <p style={{ color: '#4b5563', margin: 0 }}>{question.description || 'No description available.'}</p>
      </div>

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ color: '#6b7280', fontSize: '0.95rem' }}>{question.year} • {question.format}</span>
        <Link to={`/questions/${question._id}`} className="outline small">View details</Link>
      </div>
    </article>
  );
}

export default QuestionCard;
