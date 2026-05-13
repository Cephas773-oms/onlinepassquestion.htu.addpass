import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import { fetchQuestions } from '../services/api.js';

function Home({ user }) {
  const [filters, setFilters] = useState({ search: '', faculty: '', department: '', course: '', year: '' });
  const [questions, setQuestions] = useState([]);
  const [status, setStatus] = useState('loading');

  const loadQuestions = async () => {
    setStatus('loading');
    try {
      const response = await fetchQuestions(filters);
      setQuestions(response.data.questions);
      setStatus('loaded');
    } catch (error) {
      setStatus('error');
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const handleChange = (event) => {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  };

  const handleSearch = () => {
    loadQuestions();
  };

  return (
    <div className="flex-col" style={{ gap: 24 }}>
      <section className="card">
        <h1 className="page-title">Find past exam questions quickly</h1>
        <p style={{ color: '#4b5563', maxWidth: 680 }}>Browse questions by faculty, department, course, and year. Save your favorites or download them instantly.</p>
      </section>

      <SearchBar filters={filters} onChange={handleChange} onSearch={handleSearch} />

      <section className="flex-col" style={{ gap: 16 }}>
        <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <h2 className="section-title">Available questions</h2>
          <div style={{ color: '#6b7280' }}>{user ? `Signed in as ${user.name}` : 'Login to bookmark and comment'}</div>
        </div>

        {status === 'loading' && <div className="card">Loading questions…</div>}
        {status === 'error' && <div className="card">Unable to load questions. Try again later.</div>}
        {status === 'loaded' && questions.length === 0 && <div className="card">No matching questions found.</div>}
        {status === 'loaded' && questions.length > 0 && (
          <div className="grid-3">
            {questions.map((question) => (
              <QuestionCard question={question} key={question._id} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
