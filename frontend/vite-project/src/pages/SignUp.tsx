import type { ChangeEvent, FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User, Sparkles, X, Image as ImageIcon } from 'lucide-react';
import logo from '../assets/logo.jpg';
import './SignUp.css';

interface SignupProps {
  setToken?: (token: string) => void; // اختياري لو أردت تسجيل الدخول تلقائي بعد التسجيل
}

const Signup = ({ setToken }: SignupProps) => {
  const [formData, setFormData] = useState<{ fullName: string; email: string; password: string }>({
    fullName: '',
    email: '',
    password: '',
  });
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }
    setAvatar(file);
    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removeAvatar = () => {
    setAvatar(null);
    setAvatarPreview(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append('fullName', formData.fullName);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('password', formData.password);
    if (avatar) formDataToSend.append('avatar', avatar);

    try {
      const response = await fetch('http://localhost:5000/api/signup', {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const data = await response.json();

      alert('Account created successfully! 🎉');

      if (setToken && data.token) setToken(data.token); // لو أردت تسجيل الدخول تلقائي
      navigate('/login'); // توجه مباشرة لتسجيل الدخول
    } catch (err) {
      console.error(err);
      alert('Network error or server is down.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <Link to="/" className="back-button">
        <ArrowLeft size={18} />
        <span>Back to Home</span>
      </Link>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="logo-container">
          <img src={logo} alt="SmartDecide Logo" className="logo-img" />
        </div>

        <div className="badge">
          <Sparkles size={14} />
          <span>Join Smart Decide</span>
        </div>

        <h2>Create Your Account</h2>
        <p>Start your journey towards smarter decisions today.</p>

        {error && <div className="alert error-alert">{error}</div>}

        <div className="form-container">
          {/* Avatar */}
          <div className="avatar-section">
            {avatarPreview ? (
              <div className="avatar-preview-container">
                <img src={avatarPreview} alt="Avatar preview" className="avatar-preview" />
                <button type="button" onClick={removeAvatar} className="remove-avatar-button">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label className="upload-area">
                <input type="file" accept="image/*" onChange={handleFileChange} />
                <div className="upload-content">
                  <ImageIcon size={24} />
                  <span>Upload profile picture (PNG, JPG up to 5MB)</span>
                </div>
              </label>
            )}
          </div>

          {/* Full Name */}
          <div className="input-group">
            <label htmlFor="fullName">Full Name</label>
            <div className={`input-wrapper ${focusedField === 'fullName' ? 'focused' : ''}`}>
              <User size={20} className="input-icon" />
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                onFocus={() => setFocusedField('fullName')}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <div className={`input-wrapper ${focusedField === 'email' ? 'focused' : ''}`}>
              <Mail size={20} className="input-icon" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className={`input-wrapper ${focusedField === 'password' ? 'focused' : ''}`}>
              <Lock size={20} className="input-icon" />
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="eye-button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <small>Minimum 6 characters</small>
          </div>

          <button type="submit" disabled={isLoading} className="submit-button">
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </div>

        <div className="signup-prompt">
          <span>Already have an account? </span>
          <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
};

export default Signup;