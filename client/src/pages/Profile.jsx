import { useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';

function Profile() {
  const { user } = useSelector((state) => state.auth);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/users/profile', { name, bio });
      setMessage('Profile updated successfully');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full border rounded px-3 py-2"
        />
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Bio"
          className="w-full border rounded px-3 py-2"
          rows={3}
        />
        <button type="submit" className="bg-forest  text-white px-4 py-2 rounded-full hover:bg-forestDark">
          Save Changes
        </button>
        {message && <p className="text-sm">{message}</p>}
      </form>
    </div>
  );
}

export default Profile;