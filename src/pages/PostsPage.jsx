import { useState, useEffect } from 'react';
import axios from 'axios';
import Loader from '../components/Loader';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(API_URL, {
          signal: controller.signal,
          timeout: 10000,
        });
        setPosts(response.data);
      } catch (err) {
        if (axios.isCancel(err)) return;
        if (err.code === 'ECONNABORTED') {
          signal: controller.signal,
          setError('The request timed out. Please check your internet connection.');
        } else if (!navigator.onLine) {
          setError('No internet connection. Please reconnect.');
        } else {
          setError('An error occurred while loading posts. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
    return () => controller.abort();
  }, [retryCount]);

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '28px 20px' }}>

      {/* Header */}
      <div style={{ marginBottom: '8px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: '800', color: '#1e293b', marginBottom: '4px' }}>
          🌐 API Posts
        </h1>
        <p style={{ color: '#64748b', fontSize: '14px' }}>
          Data from{' '}
          <a
            href="https://jsonplaceholder.typicode.com/posts"
            target="_blank"
            rel="noreferrer"
            style={{ color: '#6366f1', fontWeight: '500' }}
          >
            jsonplaceholder.typicode.com
          </a>
        </p>
      </div>

      {/* Stats */}
      {!loading && !error && (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginTop: '16px' }}>
          <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
            ✅ API Connected
          </span>
          <span style={{ background: '#e0e7ff', color: '#4f46e5', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
            {filteredPosts.length} posts
          </span>
          <span style={{ background: '#f1f5f9', color: '#475569', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
            Total: {posts.length}
          </span>
        </div>
      )}

      {/* Loading */}
      {loading && <Loader message="Posts are laod from the API" />}

      {/* Error */}
      {error && (
        <div style={{
          background: '#fee2e2',
          border: '1px solid #fecaca',
          borderRadius: '12px',
          padding: '24px',
          textAlign: 'center',
          marginTop: '20px',
        }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>❌</div>
          <p style={{ fontSize: '16px', fontWeight: '700', color: '#dc2626', marginBottom: '4px' }}>
            Error aaya!
          </p>
          <p style={{ fontSize: '14px', color: '#7f1d1d' }}>{error}</p>
          <button
            onClick={() => setRetryCount((c) => c + 1)}
            style={{
              background: '#6366f1',
              color: '#fff',
              padding: '10px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              marginTop: '12px',
            }}
          >
            🔄 Try Retry 
          </button>
        </div>
      )}

      {/* Posts List */}
      {!loading && !error && (
        <>
          {/* Search */}
          <input
            style={{
              width: '100%',
              padding: '10px 16px',
              border: '1.5px solid #e2e8f0',
              borderRadius: '10px',
              fontSize: '14px',
              background: '#ffffff',
              margin: '20px 0',
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            }}
            type="text"
            placeholder="🔍 Posts search karo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
              <p>"{search}" ke liye koi result nahi mila</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div
                key={post.id}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '18px 20px',
                  marginBottom: '12px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                }}
              >
                <span style={{
                  display: 'inline-block',
                  background: '#f1f5f9',
                  color: '#64748b',
                  fontSize: '11px',
                  fontWeight: '600',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  marginBottom: '8px',
                }}>
                  #{post.id}
                </span>
                <h3 style={{
                  fontSize: '15px',
                  fontWeight: '700',
                  color: '#1e293b',
                  marginBottom: '8px',
                  textTransform: 'capitalize',
                }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.65' }}>
                  {post.body}
                </p>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}