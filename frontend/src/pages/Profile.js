import { useState, useEffect } from 'react';
import { getProfile, followUser } from '../api';
import { useParams, useNavigate } from 'react-router-dom';

function Profile() {
  const [profile, setProfile] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    const res = await getProfile(id);
    setProfile(res.data);
  };

  const handleFollow = async () => {
    await followUser(id);
    fetchProfile();
  };

  if (!profile) return <p style={{textAlign:'center', marginTop:'50px'}}>Loading...</p>;

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate('/')}>← Back</button>
      <div style={styles.card}>
        <div style={styles.avatar}>👤</div>
        <h2 style={styles.username}>{profile.username}</h2>
        <p style={styles.email}>{profile.email}</p>
        <p style={styles.bio}>{profile.bio || 'No bio yet'}</p>
        <div style={styles.stats}>
          <div style={styles.stat}>
            <strong>{profile.followers?.length || 0}</strong>
            <span> Followers</span>
          </div>
          <div style={styles.stat}>
            <strong>{profile.following?.length || 0}</strong>
            <span> Following</span>
          </div>
        </div>
        {user?.id !== id && (
          <button style={styles.followBtn} onClick={handleFollow}>
            {profile.followers?.some(f => f._id === user?.id) ? 'Unfollow' : 'Follow'}
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '0 auto', padding: '20px', background: '#f0f2f5', minHeight: '100vh' },
  backBtn: { background: '#1877f2', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', marginBottom: '20px' },
  card: { background: 'white', padding: '40px', borderRadius: '10px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  avatar: { fontSize: '80px', marginBottom: '10px' },
  username: { color: '#333', margin: '0 0 5px 0' },
  email: { color: '#999', margin: '0 0 10px 0' },
  bio: { color: '#555', marginBottom: '20px' },
  stats: { display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '20px' },
  stat: { textAlign: 'center' },
  followBtn: { background: '#1877f2', color: 'white', border: 'none', padding: '10px 25px', borderRadius: '6px', cursor: 'pointer', fontSize: '16px' }
};

export default Profile;