// Update current time in milliseconds
(function () {
  const timeEl = document.getElementById('userTime');
  const setNow = () => {
    timeEl.textContent = String(Date.now());
  };
  setNow();
  setInterval(setNow, 1000);
})();

// Avatar URL + File upload logic
(function () {
  const nameEl = document.getElementById('userName');
  const img = document.getElementById('userAvatar');
  const urlInput = document.getElementById('avatarUrl');
  const applyBtn = document.getElementById('applyUrl');
  const fileInput = document.getElementById('avatarFile');
  const blobUrlField = document.getElementById('avatarBlobUrl');

  const updateAlt = () => {
    const name = (nameEl?.textContent || 'User').trim();
    img.alt = `Profile avatar of ${name}`;
  };
  updateAlt();

  applyBtn?.addEventListener('click', () => {
    const val = (urlInput?.value || '').trim();
    if (val) {
      img.src = val;
    }
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    img.src = blobUrl;
    if (blobUrlField) {
      blobUrlField.value = blobUrl;
    }
  });
})();
