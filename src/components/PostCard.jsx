import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Edit2, Trash2, MessageCircle, Send, Heart } from 'lucide-react';
import api from '../services/api';
import { Loader2 } from 'lucide-react';

const PostCard = ({ post, onDelete }) => {
  const { user } = useContext(AuthContext);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [commentsCount, setCommentsCount] = useState(0);
  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const isAuthor = user && user.id === post.userId;

  useEffect(() => {
    loadCommentsCount();
    loadLikesCount();
  }, [post.id, user]);

  const loadLikesCount = async () => {
    try {
      const response = await api.get(`/likes?postId=${post.id}`);
      setLikesCount(response.data.length);
      if (user) {
        const userLike = response.data.find(like => like.userId === user.id);
        setIsLiked(!!userLike);
      }
    } catch (error) {
      console.error('Failed to load likes count:', error);
    }
  };

  const handleLike = async () => {
    if (!user) {
      alert('Please login to like posts');
      return;
    }
    
    if (isLiking) return;
    
    setIsLiking(true);
    try {
      if (isLiked) {
        const response = await api.get(`/likes?postId=${post.id}&userId=${user.id}`);
        if (response.data.length > 0) {
          await api.delete(`/likes/${response.data[0].id}`);
          setLikesCount(likesCount - 1);
          setIsLiked(false);
        }
      } else {
        const like = {
          postId: post.id,
          userId: user.id,
          createdAt: new Date().toISOString()
        };
        await api.post('/likes', like);
        setLikesCount(likesCount + 1);
        setIsLiked(true);
      }
    } catch (error) {
      console.error('Failed to toggle like:', error);
      alert('Failed to like post. Please try again.');
    } finally {
      setIsLiking(false);
    }
  };

  const loadCommentsCount = async () => {
    try {
      const response = await api.get(`/comments?postId=${post.id}`);
      setCommentsCount(response.data.length);
    } catch (error) {
      console.error('Failed to load comments count:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setIsDeleting(true);
      try {
        await api.delete(`/posts/${post.id}`);
        onDelete(post.id);
      } catch (error) {
        console.error('Failed to delete post:', error);
        alert('Failed to delete post. Please try again.');
        setIsDeleting(false);
      }
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setIsSubmitting(true);
    try {
      const comment = {
        postId: post.id,
        text: newComment,
        author: user.name,
        userId: user.id,
        createdAt: new Date().toISOString()
      };
      
      const response = await api.post('/comments', comment);
      setComments([...comments, response.data]);
      setCommentsCount(commentsCount + 1);
      setNewComment('');
    } catch (error) {
      console.error('Failed to add comment:', error);
      alert('Failed to add comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const loadComments = async () => {
    try {
      const response = await api.get(`/comments?postId=${post.id}`);
      setComments(response.data);
      setCommentsCount(response.data.length);
    } catch (error) {
      console.error('Failed to load comments:', error);
    }
  };

  const toggleComments = () => {
    if (!showComments) {
      loadComments();
    }
    setShowComments(!showComments);
  };

  return (
    <div className="card bg-base-100 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 border border-base-300 overflow-hidden">
      {post.image && (
        <figure className="relative h-96 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-transparent to-transparent"></div>
        </figure>
      )}
      
      <div className="card-body p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="avatar placeholder">
              <div className="bg-gradient-to-br from-primary to-secondary text-primary-content rounded-full w-12 ring ring-primary/30 ring-offset-base-100 ring-offset-2">
                <span className="text-xl font-bold">{post.author ? post.author.charAt(0).toUpperCase() : 'A'}</span>
              </div>
            </div>
            <div>
              <span className="font-bold text-lg text-base-content">{post.author}</span>
              <p className="text-xs text-base-content/60">1 hour ago</p>
            </div>
          </div>
          
          {isAuthor && (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-sm btn-circle hover:bg-base-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="w-5 h-5 stroke-current">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path>
                </svg>
              </label>
              <ul tabIndex={0} className="dropdown-content menu p-2 shadow-2xl bg-base-200 rounded-box w-52 border border-primary/20 mt-2">
                <li>
                  <Link to={`/edit/${post.id}`} className="gap-3 hover:bg-primary/20 rounded-lg">
                    <Edit2 className="w-4 h-4 text-primary" />
                    <span>Edit Post</span>
                  </Link>
                </li>
                <li>
                  <button onClick={handleDelete} disabled={isDeleting} className="gap-3 text-error hover:bg-error/20 rounded-lg">
                    {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                    <span>Delete Post</span>
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        <h2 className="card-title text-2xl mb-2 text-base-content">{post.title}</h2>
        <p className="text-base-content/80 leading-relaxed">{post.description}</p>
        
        <div className="divider my-2 before:bg-base-300 after:bg-base-300"></div>
        
        <div className="card-actions justify-between items-center">
          <button 
            onClick={handleLike}
            disabled={!user || isLiking}
            className={`btn btn-ghost btn-sm gap-2 ${isLiked ? 'text-error hover:bg-error/20' : 'hover:bg-primary/20 hover:text-primary'}`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            <span>{likesCount > 0 ? `${likesCount} Likes` : 'Like'}</span>
          </button>
          <button 
            onClick={toggleComments}
            className="btn btn-ghost btn-sm gap-2 hover:bg-primary/20 hover:text-primary"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{commentsCount > 0 ? `${commentsCount} Comments` : 'Comment'}</span>
          </button>
        </div>

        {showComments && (
          <div className="mt-6 space-y-4 animate-fadeIn">
            {comments.length > 0 && (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3 p-3 rounded-lg hover:bg-base-200/50 transition-colors">
                    <div className="avatar placeholder flex-shrink-0">
                      <div className="bg-gradient-to-br from-secondary to-accent text-secondary-content rounded-full w-10 h-10">
                        <span className="text-sm font-bold">{comment.author?.charAt(0).toUpperCase()}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-base-200 rounded-2xl p-4 shadow-lg border border-base-300">
                        <p className="font-semibold text-sm mb-1 text-primary">{comment.author}</p>
                        <p className="text-sm leading-relaxed text-base-content">{comment.text}</p>
                      </div>
                      <p className="text-xs text-base-content/50 mt-1 mr-4">Few minutes ago</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {user && (
              <form onSubmit={handleCommentSubmit} className="flex gap-2 mt-4 p-4 bg-base-200/50 rounded-2xl border border-base-300">
                <div className="avatar placeholder flex-shrink-0">
                  <div className="bg-gradient-to-br from-primary to-secondary text-primary-content rounded-full w-10 h-10">
                    <span className="text-sm font-bold">{user.name?.charAt(0).toUpperCase()}</span>
                  </div>
                </div>
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="input input-bordered flex-1 rounded-full bg-base-100 border-base-300 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                    disabled={isSubmitting}
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-circle shadow-lg hover:shadow-primary/50"
                    disabled={isSubmitting || !newComment.trim()}
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
