import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Loader2, AlertCircle, Mail, Lock, User } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!authLoading && user) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const validateForm = () => {
    if (!isLogin && !formData.name.trim()) {
      setError('Name is required');
      return false;
    }
    
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    if (!formData.password) {
      setError('Password is required');
      return false;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.name, formData.email, formData.password);
      }
      navigate('/');
    } catch (err) {
      console.error('Auth error:', err);
      const message =
        err.response?.data?.message ||
        err.response?.data ||
        "Something went wrong";
      
      setError(typeof message === 'string' ? message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-base-100 via-base-200 to-base-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">
            {isLogin ? 'Welcome Back' : 'Join Us'}
          </h1>
          <p className="text-base-content/60">
            {isLogin ? 'Sign in to continue' : 'Create a new account to share your ideas'}
          </p>
        </div>

        <fieldset className="fieldset bg-base-100/50 backdrop-blur-xl border-primary/20 rounded-box border-2 p-8 shadow-2xl purple-glow">
          <legend className="fieldset-legend text-2xl font-bold px-4 gradient-text">
            {isLogin ? 'Sign In' : 'Create Account'}
          </legend>

          {error && (
            <div className="alert alert-error mb-6 shadow-lg">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Full Name
                  </span>
                </label>
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="input input-bordered w-full pl-10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
                </div>
              </div>
            )}
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  Email
                </span>
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
              </div>
            </div>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary" />
                  Password
                </span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input input-bordered w-full pl-10 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="btn bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 border-none text-white w-full mt-6 shadow-lg hover:shadow-xl hover:scale-[1.02]"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                isLogin ? 'Login' : 'Sign up'
              )}
            </button>
          </form>
          
          <div className="divider text-base-content/50">or</div>
          
          <div className="text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="link link-primary text-sm hover:text-secondary"
            >
              {isLogin ? 'Dont have an account? Register now' : ' Already have an account? Log in'}
            </button>
          </div>
        </fieldset>

        <div className="text-center mt-6 text-sm text-base-content/50">
          <span>By continuing, you agree to our </span>
          <a href="#" className="link link-primary hover:text-secondary">Terms & Conditions</a>
          <span> and </span>
          <a href="#" className="link link-primary hover:text-secondary">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
};

export default Auth;
