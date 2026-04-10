import { useState, useEffect } from 'react';
import { getPosts, createPost, likePost, commentPost } from '../api';
import { useNavigate, Link } from 'react-router-dom';

function Home() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [comment, setComment] = useState({});
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!user) navigate('/login');
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await getPosts();
    setPosts(res.data);
  };

  const handlePost = async () => {
    if (!title || !content) return;
    await createPost({ title, content });
    setTitle('');
    setContent('');
    fetchPosts();
  };

  const handleLike = async (id) => {
    await likePost(id);
    fetchPosts();
  };

  const handleComment = async (id) => {
    if (!comment[id]) return;
    await commentPost(id, comment[id]);
    setComment({...comment, [id]: ''});
    fetchPosts();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <h2 style={styles.logo}>📝 PostIt</h2>
        <div>
          <Link to={`/profile/${user?.id}`} style={styles.navLink}>👤 {user?.username}</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>

      {/* Create Post */}
      <div style={styles.createPost}>
        <h3>Create Post</h3>
        <input style={styles.input} placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea style={styles.textarea} placeholder="What's on your mind?" value={content} onChange={e => setContent(e.target.value)} />
        <button style={styles.button} onClick={handlePost}>Post</button>
      </div>

      {/* Posts */}
      {posts.map(post => (
        <div key={post._id} style={styles.post}>
          <div style={styles.postHeader}>
            <Link to={`/profile/${post.user?._id}`} style={styles.username}>👤 {post.user?.username}</Link>
            <span style={styles.date}>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          <h3 style={styles.postTitle}>{post.title}</h3>
          <p style={styles.postContent}>{post.content}</p>
          <div style={styles.actions}>
            <button style={styles.likeBtn} onClick={() => handleLike(post._id)}>
              ❤️ {post.likes.length}
            </button>
            <span>💬 {post.comments.length}</span>
          </div>
          {/* Comment */}
          <div style={styles.commentBox}>
            <input
              style={styles.commentInput}
              placeholder="Write a comment..."
              value={comment[post._id] || ''}
              onChange={e => setComment({...comment, [post._id]: e.target.value})}
            />
            <button style={styles.commentBtn} onClick={() => handleComment(post._id)}>Send</button>
          </div>
          {/* Show Comments */}
          {post.comments.map((c, i) => (
            <p key={i} style={styles.comment}>💬 {c.text}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '0 auto', padding: '20px', background: '#f0f2f5', minHeight: '100vh' },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '15px 20px', borderRadius: '10px', marginBottom: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  logo: { color: '#1877f2', margin: 0 },
  navLink: { marginRight: '15px', textDecoration: 'none', color: '#333' },
  logoutBtn: { background: '#ff4444', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' },
  createPost: { background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', margin: '8px 0', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', height: '80px', boxSizing: 'border-box' },
  button: { background: '#1877f2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  post: { background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  postHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
  username: { textDecoration: 'none', color: '#1877f2', fontWeight: 'bold' },
  date: { color: '#999', fontSize: '12px' },
  postTitle: { margin: '0 0 10px 0', color: '#333' },
  postContent: { color: '#555', marginBottom: '15px' },
  actions: { display: 'flex', gap: '15px', marginBottom: '10px' },
  likeBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' },
  commentBox: { display: 'flex', gap: '10px', marginBottom: '10px' },
  commentInput: { flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' },
  commentBtn: { background: '#1877f2', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' },
  comment: { background: '#f0f2f5', padding: '8px', borderRadius: '6px', margin: '5px 0', fontSize: '14px' }
};

export default Home;