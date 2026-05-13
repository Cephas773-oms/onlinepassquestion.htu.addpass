import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import NavBar from './components/NavBar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import QuestionDetail from './pages/QuestionDetail.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import BookmarkPage from './pages/BookmarkPage.jsx';
import UploadQuestion from './pages/UploadQuestion.jsx';

const storedUser = JSON.parse(localStorage.getItem('htu-user') || 'null');

function App() {
  const [user, setUser] = useState(storedUser);

  useEffect(() => {
    localStorage.setItem('htu-user', JSON.stringify(user));
  }, [user]);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('htu-token');
    localStorage.removeItem('htu-user');
  };

  return (
    <div className="app-shell">
      <NavBar user={user} onLogout={logout} />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register onRegister={setUser} />} />
          <Route path="/questions/:id" element={<QuestionDetail user={user} />} />
          <Route path="/bookmarks" element={user ? <BookmarkPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
          <Route path="/admin/upload" element={user?.role === 'admin' ? <UploadQuestion /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
