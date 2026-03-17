import React, { useState, useEffect } from 'react';
import { FaReply, FaPaperPlane, FaTrash } from 'react-icons/fa6';
import { useAuth } from '../lib/AuthContext';
import { API_URL } from '../lib/supabase';
import BlogImg05 from '@/assets/img/all-images/blog/blog-img5.png'; // Fallback avatar

interface CommentSectionProps {
  targetType: 'post' | 'project';
  targetId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ targetType, targetId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const adminEmail = "marcdan@gmail.com"; // Consolidate into a config later

  useEffect(() => {
    if (targetId) {
      fetchComments();
    }
  }, [targetId]);

  const fetchComments = async () => {
    try {
      const response = await fetch(`${API_URL}/api/comments/${targetType}/${targetId}`);
      const data = await response.json();
      if (data.comments) setComments(data.comments);
    } catch (err) {
      console.error('Error fetching comments:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to comment!');
      return;
    }
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(window as any).supabase_session?.access_token}`
        },
        body: JSON.stringify({
          content: newComment,
          target_type: targetType,
          target_id: targetId
        })
      });

      const data = await response.json();
      if (data.comment) {
        setComments(prev => [...prev, data.comment]);
        setNewComment('');
      }
    } catch (err) {
      console.error('Error posting comment:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await fetch(`${API_URL}/api/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${(window as any).supabase_session?.access_token}`
        }
      });
      setComments(prev => prev.filter(c => c.id !== commentId));
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  return (
    <div className="comment-section-wrapper mt-5">
      <h3>Comments ({comments.length})</h3>
      <div className="space32" />
      
      {/* Comment Form */}
      <div className="comment-form mb-5 p-4" style={{ background: 'var(--ztc-bg-bg2)', borderRadius: '8px', border: '1px solid var(--ztc-border-border-2)' }}>
        <h4 className="mb-3">Leave a comment</h4>
        <form onSubmit={handleSubmit}>
          <textarea
            className="form-control mb-3"
            rows={4}
            placeholder={user ? "Share your thoughts..." : "You must be logged in to comment"}
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            disabled={!user || loading}
            style={{ background: 'var(--ztc-bg-bg-1)', color: 'var(--ztc-text-text-1)', border: '1px solid var(--ztc-border-border-2)' }}
          />
          <button type="submit" className="vl-btn1" disabled={!user || loading || !newComment.trim()}>
            {loading ? 'Posting...' : 'Post Comment'} <FaPaperPlane className="ms-2" />
          </button>
        </form>
      </div>

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="text-center opacity-50">No comments yet. Be the first to share your thoughts!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comments-boxarea mb-4 p-4" style={{ borderRadius: '8px', background: 'var(--ztc-bg-bg2)', border: '1px solid var(--ztc-border-border-2)' }}>
              <div className="comments-boxes d-flex justify-content-between align-items-center">
                <div className="comments-auhtor-box d-flex align-items-center">
                  <div className="img3 me-3">
                    <img src={comment.profiles?.avatar_url || BlogImg05} alt="avatar" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                  </div>
                  <div className="content">
                    <div className="name" style={{ fontWeight: 'bold', color: 'var(--ztc-text-text-1)' }}>
                      {comment.profiles?.username || 'User'}
                    </div>
                    <div className="date" style={{ fontSize: '12px', opacity: 0.7 }}>
                      {new Date(comment.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </div>
                  </div>
                </div>
                <div className="actions d-flex align-items-center">
                    {(user && (user.id === comment.user_id || user.email === adminEmail)) && (
                        <button onClick={() => handleDelete(comment.id)} className="btn btn-link text-danger p-0 me-3" title="Delete">
                            <FaTrash />
                        </button>
                    )}
                    <button className="reply bg-transparent border-0 d-flex align-items-center" style={{ color: 'var(--ztc-bg-btn-bg1)' }}>
                        <FaReply className="me-1" /> Reply
                    </button>
                </div>
              </div>
              <div className="space16" />
              <p className="m-0" style={{ lineHeight: '1.6' }}>{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
