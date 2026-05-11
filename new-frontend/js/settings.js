const Settings = {
  async init() {
    if (!window.sbClient) return;
    const { data } = await sbClient.auth.getSession();
    const session = data?.session;
    if (!session) {
      window.location.href = 'index.html';
      return;
    }

    const userId = session.user.id;
    document.getElementById('settings-email').textContent = session.user.email;

    this.loadProfile(userId);

    document.getElementById('btn-update-profile')?.addEventListener('click', () => this.saveProfile(userId));
    document.getElementById('btn-update-password')?.addEventListener('click', () => this.updatePassword());
    document.getElementById('avatar-input')?.addEventListener('change', (e) => this.handleAvatarUpload(e, userId));
  },

  async loadProfile(userId) {
    try {
      const profile = await ProfilesAPI.getById(userId);
      const nameInput = document.getElementById('profile-name');
      const avatar = document.getElementById('profile-avatar');
      if (nameInput) nameInput.value = profile.full_name || '';
      if (avatar && profile.avatar_url) avatar.src = profile.avatar_url;
    } catch (e) {
      console.error('Failed to load profile:', e);
    }
  },

  async saveProfile(userId) {
    try {
      const name = document.getElementById('profile-name').value;
      await ProfilesAPI.update(userId, { full_name: name });
      alert('Profile updated successfully!');
    } catch (e) {
      alert('Failed to update profile: ' + e.message);
    }
  },

  async handleAvatarUpload(e, userId) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const res = await UploadAPI.image(file);
      await ProfilesAPI.update(userId, { avatar_url: res.imageUrl });
      document.getElementById('profile-avatar').src = res.imageUrl;
      alert('Avatar updated!');
    } catch (err) {
      alert('Failed to upload avatar: ' + err.message);
    }
  },

  async updatePassword() {
    const password = document.getElementById('new-password').value;
    if (!password || password.length < 6) {
      alert('Password must be at least 6 characters.');
      return;
    }
    try {
      const { error } = await sbClient.auth.updateUser({ password });
      if (error) throw error;
      document.getElementById('new-password').value = '';
      alert('Password updated!');
    } catch (e) {
      alert('Failed to update password: ' + e.message);
    }
  }
};

window.Settings = Settings;
