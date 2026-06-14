import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import { LoadingSpinner, ErrorState } from '../components/StatusDisplay';

const Profile = () => {
  const { updateUser } = useAuth();

  const [profileData, setProfileData] = useState({ username: '', email: '', phone: '', avatar: '' });
  const [pageStatus, setPageStatus] = useState('loading');

  const [profileErrors, setProfileErrors] = useState({});
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

  const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

  const fetchProfile = async () => {
    setPageStatus('loading');
    try {
      const res = await api.get('/users/profile');
      setProfileData({
        username: res.data.username,
        email: res.data.email,
        phone: res.data.phone || '',
        avatar: res.data.avatar || '',
      });
      setPageStatus('success');
    } catch (err) {
      setPageStatus('error');
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // --- Profile info form ---
  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
    setProfileErrors({ ...profileErrors, [e.target.name]: '' });
  };

  const validateProfile = () => {
    const newErrors = {};
    if (!profileData.username.trim()) newErrors.username = 'Username is required';
    setProfileErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage({ type: '', text: '' });

    if (!validateProfile()) return;

    setProfileSaving(true);
    try {
      const res = await api.put('/users/profile', {
        username: profileData.username,
        phone: profileData.phone,
        avatar: profileData.avatar,
      });
      updateUser(res.data);
      setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setProfileSaving(false);
    }
  };

  // --- Password form ---
  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    setPasswordErrors({ ...passwordErrors, [e.target.name]: '' });
  };

  const validatePassword = () => {
    const newErrors = {};
    if (!passwordData.oldPassword) newErrors.oldPassword = 'Current password is required';
    if (!passwordData.newPassword) newErrors.newPassword = 'New password is required';
    else if (passwordData.newPassword.length < 6) newErrors.newPassword = 'Must be at least 6 characters';
    if (passwordData.newPassword !== passwordData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    setPasswordErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage({ type: '', text: '' });

    if (!validatePassword()) return;

    setPasswordSaving(true);
    try {
      await api.put('/users/change-password', {
        oldPassword: passwordData.oldPassword,
        newPassword: passwordData.newPassword,
      });
      setPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setPasswordMessage({ type: 'error', text: err.response?.data?.message || 'Failed to change password.' });
    } finally {
      setPasswordSaving(false);
    }
  };

  if (pageStatus === 'loading') return <LoadingSpinner message="Loading your profile..." />;
  if (pageStatus === 'error') return <ErrorState message="Failed to load profile." onRetry={fetchProfile} />;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 flex flex-col items-center gap-6">
      {/* Profile Info Card */}
      <div className="bg-white rounded-lg shadow-md w-full max-w-2xl p-8">
        <h2 className="text-2xl font-bold text-green-800 mb-6">Account Settings</h2>

        {profileMessage.text && (
          <div
            className={`text-sm p-3 rounded-md mb-4 ${
              profileMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}
          >
            {profileMessage.text}
          </div>
        )}

        <form onSubmit={handleProfileSubmit}>
          <InputField
            label="Username"
            name="username"
            value={profileData.username}
            onChange={handleProfileChange}
            required
            error={profileErrors.username}
          />
          <InputField label="Email" name="email" value={profileData.email} disabled />
          <InputField
            label="Phone Number"
            name="phone"
            value={profileData.phone}
            onChange={handleProfileChange}
            placeholder="+237 6XX XXX XXX"
          />
          <InputField
            label="Avatar URL"
            name="avatar"
            value={profileData.avatar}
            onChange={handleProfileChange}
            placeholder="https://example.com/avatar.jpg"
          />

          <button
            type="submit"
            disabled={profileSaving}
            className="bg-green-800 text-white px-6 py-2.5 rounded-md font-semibold hover:bg-green-900 transition disabled:opacity-50"
          >
            {profileSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Change Password Card */}
      <div className="bg-white rounded-lg shadow-md w-full max-w-2xl p-8">
        <h2 className="text-xl font-bold text-green-800 mb-6">Change Password</h2>

        {passwordMessage.text && (
          <div
            className={`text-sm p-3 rounded-md mb-4 ${
              passwordMessage.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}
          >
            {passwordMessage.text}
          </div>
        )}

        <form onSubmit={handlePasswordSubmit}>
          <InputField
            label="Current Password"
            type="password"
            name="oldPassword"
            value={passwordData.oldPassword}
            onChange={handlePasswordChange}
            required
            error={passwordErrors.oldPassword}
          />
          <InputField
            label="New Password"
            type="password"
            name="newPassword"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            required
            error={passwordErrors.newPassword}
          />
          <InputField
            label="Confirm New Password"
            type="password"
            name="confirmPassword"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            required
            error={passwordErrors.confirmPassword}
          />

          <button
            type="submit"
            disabled={passwordSaving}
            className="bg-green-800 text-white px-6 py-2.5 rounded-md font-semibold hover:bg-green-900 transition disabled:opacity-50"
          >
            {passwordSaving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;