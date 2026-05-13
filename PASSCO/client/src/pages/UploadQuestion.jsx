import { useState } from 'react';
import { uploadQuestion } from '../services/api.js';

function UploadQuestion() {
  const [form, setForm] = useState({ title: '', description: '', faculty: '', department: '', course: '', year: '', format: 'PDF' });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    if (!file) {
      return setMessage('Choose a question file to upload.');
    }

    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    data.append('file', file);

    try {
      await uploadQuestion(data);
      setMessage('Question uploaded successfully.');
      setForm({ title: '', description: '', faculty: '', department: '', course: '', year: '', format: 'PDF' });
      setFile(null);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Upload failed.');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 720, margin: '0 auto' }}>
      <h1 className="page-title">Upload Past Question</h1>
      <form className="flex-col" style={{ gap: 18 }} onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows="4" />
        </div>
        <div className="flex-row" style={{ gap: 16, flexWrap: 'wrap' }}>
          <input name="faculty" value={form.faculty} onChange={handleChange} placeholder="Faculty" required />
          <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
          <input name="course" value={form.course} onChange={handleChange} placeholder="Course" required />
          <input name="year" value={form.year} onChange={handleChange} placeholder="Year" required />
        </div>
        <div className="flex-row" style={{ gap: 16, flexWrap: 'wrap' }}>
          <select name="format" value={form.format} onChange={handleChange}>
            <option value="PDF">PDF</option>
            <option value="DOC">DOC</option>
            <option value="TEXT">TEXT</option>
          </select>
          <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(e) => setFile(e.target.files[0])} required />
        </div>
        <button className="primary" type="submit">Upload</button>
        {message && <div style={{ color: '#2563eb' }}>{message}</div>}
      </form>
    </div>
  );
}

export default UploadQuestion;
