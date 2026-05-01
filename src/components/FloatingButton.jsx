import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Plus, PenSquare } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const FloatingButton = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  return (
    <Link
      to="/add-post"
      className="fixed bottom-8 right-8 btn bg-black border-2 border-white hover:bg-black/90 text-white gap-2 shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all z-40"
      aria-label="Add new post"
    >
      <PenSquare className="w-5 h-5 text-white" />
      <span className="hidden sm:inline font-semibold">Add Post</span>
      <Plus className="w-5 h-5 sm:hidden text-white" />
    </Link>
  );
};

export default FloatingButton;
