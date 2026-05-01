import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';
import FloatingButton from '../components/FloatingButton';
import { Loader } from '../components/Loader';
import { AlertCircle } from 'lucide-react';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts?_sort=id&_order=desc');
      setPosts(response.data);
      setError('');
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handlePostDelete = (deletedPostId) => {
    setPosts(posts.filter(post => post.id !== deletedPostId));
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center">
        <Loader />
        <p className="mt-4 text-base-content/60 font-medium">جاري تحميل المنشورات...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative min-h-[calc(100vh-64px)]">
      {error && (
        <div className="alert alert-error mb-8">
          <AlertCircle className="w-5 h-5" />
          <p>{error}</p>
        </div>
      )}

      {!error && posts.length === 0 ? (
        <div className="card bg-base-100/50 backdrop-blur-xl shadow-2xl border-2 border-primary/20 purple-glow">
          <div className="card-body items-center text-center">
            <div className="bg-gradient-to-br from-primary to-secondary w-20 h-20 rounded-full flex items-center justify-center mb-4 purple-glow">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5L18.5 7H20" />
              </svg>
            </div>
            <h2 className="card-title text-3xl gradient-text">لا توجد منشورات بعد</h2>
            <p className="text-base-content/60">كن أول من يشارك أفكاره! انقر على زر الإضافة لإنشاء منشور جديد.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map(post => (
            <PostCard key={post.id} post={post} onDelete={handlePostDelete} />
          ))}
        </div>
      )}

      <FloatingButton />
    </div>
  );
};

export default Home;
