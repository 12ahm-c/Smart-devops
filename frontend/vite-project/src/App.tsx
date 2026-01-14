import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/SignUp';

const App: React.FC = () => {
  const [token, setToken] = useState<string>(''); // تخزين التوكن بعد تسجيل الدخول

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/signup" element={<Signup setToken={setToken} />} />
      </Routes>
    </Router>
  );
};

export default App;