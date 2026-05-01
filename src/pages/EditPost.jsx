import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Loader2, AlertCircle } from 'lucide-react';
import { FullPageLoader } from '../components/Loader';

const EditPost = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: ''
  });
  
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await api.get(`/posts/${id}`);
      const post = response.data;
      
      
      if (post.userId !== user.id) {
        navigate('/');
        return;
      }
      
      setFormData({
        title: post.title,
        description: post.description,
        image: post.image
      });
    } catch (err) {
      console.error('Error fetching post:', err);
      setError('Failed to load post data. It may have been deleted.');
    } finally {
      setInitialLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Title is required');
      return false;
    }
    if (!formData.description.trim()) {
      setError('Description is required');
      return false;
    }
    if (!formData.image.trim()) {
      setError('Image URL is required');
      return false;
    }
    
    try {
      new URL(formData.image);
    } catch (e) {
      setError('Please enter a valid image URL');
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
      await api.patch(`/posts/${id}`, formData);
      navigate('/');
    } catch (err) {
      console.error('Error updating post:', err);
      setError('Failed to update post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return <FullPageLoader />;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[calc(100vh-64px)]">
      <div className="bg-base-100/50 backdrop-blur-xl rounded-2xl shadow-2xl border-2 border-primary/20 overflow-hidden purple-glow">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-8 py-6 border-b border-primary/20">
          <h2 className="text-3xl font-bold gradient-text">Edit Post</h2>
          <p className="text-base-content/60 mt-1">Update your ideas</p>
        </div>
        
        <div className="p-8">
          {error && (
            <div className="alert alert-error mb-6 shadow-lg">
              <AlertCircle className="w-5 h-5" />
              <p>{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label" htmlFor="title">
                <span className="label-text font-semibold text-base">Post Title</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                className="input input-bordered w-full placeholder:text-black focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            
            <div className="form-control">
              <label className="label" htmlFor="image">
                <span className="label-text font-semibold text-base">Image URL</span>
              </label>
              <input
                id="image"
                name="image"
                type="text"
                value={formData.image}
                onChange={handleChange}
                className="input input-bordered w-full placeholder:text-black focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {formData.image && (
                <div className="mt-3 relative h-40 rounded-lg overflow-hidden border-2 border-primary/30">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
            
            <div className="form-control">
              <label className="label" htmlFor="description">
                <span className="label-text font-semibold text-base">Description</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows="6"
                value={formData.description}
                onChange={handleChange}
                className="textarea textarea-bordered w-full placeholder:text-black focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-y"
              ></textarea>
            </div>
            
            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn flex-1 btn-outline border-2 hover:bg-base-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 border-none text-white shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditPost;
