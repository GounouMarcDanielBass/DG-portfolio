import React, { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import { useAuth } from '../lib/AuthContext';
import { API_URL } from '../lib/supabase';

interface LikeButtonProps {
  targetType: 'post' | 'project';
  targetId: string;
  initialCount: number;
}

const LikeButton: React.FC<LikeButtonProps> = ({ targetType, targetId, initialCount }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(initialCount);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && targetId) {
      checkLikeStatus();
    }
  }, [user, targetId]);

  const checkLikeStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/api/likes/${targetType}/${targetId}`, {
        headers: {
          'Authorization': `Bearer ${(window as any).supabase_session?.access_token}`
        }
      });
      const data = await response.json();
      setLiked(data.liked);
    } catch (err) {
      console.error('Error checking like status:', err);
    }
  };

  const handleToggleLike = async () => {
    if (!user) {
      alert('Please login to like this post!');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/likes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(window as any).supabase_session?.access_token}`
        },
        body: JSON.stringify({ target_type: targetType, target_id: targetId })
      });
      
      const data = await response.json();
      setLiked(data.liked);
      setCount(prev => data.liked ? prev + 1 : Math.max(0, prev - 1));
    } catch (err) {
      console.error('Error toggling like:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="like-button-container d-flex align-items-center" style={{ cursor: 'pointer', padding: '8px 16px', borderRadius: '20px', background: 'rgba(255,174,0,0.1)', border: '1px solid rgba(255,174,0,0.2)' }} onClick={handleToggleLike}>
      {liked ? (
        <FaHeart style={{ color: '#FFAE00', fontSize: '20px', transition: 'transform 0.2s' }} />
      ) : (
        <FaRegHeart style={{ color: '#FFAE00', fontSize: '20px' }} />
      )}
      <span className="ms-2" style={{ color: 'var(--ztc-text-text-1)', fontWeight: 'bold' }}>{count}</span>
    </div>
  );
};

export default LikeButton;
