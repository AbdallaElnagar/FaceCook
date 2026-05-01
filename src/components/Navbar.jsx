import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="bg-base-100/80 backdrop-blur-lg shadow-lg border-b border-primary/20 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-bold text-2xl tracking-tight gradient-text">FaceCook</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-base-content font-medium">Hello {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-error hover:text-error/80 font-medium transition-colors p-2 rounded-md hover:bg-error/10"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="bg-gradient-to-r from-primary to-secondary text-white px-5 py-2 rounded-full font-medium hover:from-primary/90 hover:to-secondary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
