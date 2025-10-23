// Update current time in milliseconds
(function () {
  const timeEl = document.getElementById('userTime');
  if (!timeEl) return; // Exit if element doesn't exist
  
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

  // Exit if elements don't exist (not on profile page)
  if (!img || !urlInput || !applyBtn || !fileInput) return;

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

// Contact form validation (only runs on contact.html)
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const el = (id) => document.getElementById(id);
  const nameInput = el('contactName');
  const emailInput = el('contactEmail');
  const subjectInput = el('contactSubject');
  const messageInput = el('contactMessage');

  const errName = el('err-name');
  const errEmail = el('err-email');
  const errSubject = el('err-subject');
  const errMessage = el('err-message');
  const success = el('contactSuccess');

  // Early return if any element is missing
  if (!nameInput || !emailInput || !subjectInput || !messageInput || !success) {
    console.error('Contact form elements not found');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, errEl, message) {
    if (!input || !errEl) return;
    input.setAttribute('aria-invalid', 'true');
    errEl.textContent = message;
    errEl.hidden = false;
  }

  function clearError(input, errEl) {
    if (!input || !errEl) return;
    input.removeAttribute('aria-invalid');
    errEl.textContent = '';
    errEl.hidden = true;
  }

  function validate() {
    let valid = true;
    
    // Hide success message
    if (success) success.hidden = true;

    // Name validation
    if (!nameInput.value.trim()) {
      showError(nameInput, errName, 'Full name is required.');
      valid = false;
    } else {
      clearError(nameInput, errName);
    }

    // Email validation
    const emailVal = emailInput.value.trim();
    if (!emailVal) {
      showError(emailInput, errEmail, 'Email is required.');
      valid = false;
    } else if (!emailRegex.test(emailVal)) {
      showError(emailInput, errEmail, 'Please enter a valid email (name@example.com).');
      valid = false;
    } else {
      clearError(emailInput, errEmail);
    }

    // Subject validation
    if (!subjectInput.value.trim()) {
      showError(subjectInput, errSubject, 'Subject is required.');
      valid = false;
    } else {
      clearError(subjectInput, errSubject);
    }

    // Message validation
    const msg = messageInput.value.trim();
    if (!msg) {
      showError(messageInput, errMessage, 'Message is required.');
      valid = false;
    } else if (msg.length < 10) {
      showError(messageInput, errMessage, 'Message must be at least 10 characters.');
      valid = false;
    } else {
      clearError(messageInput, errMessage);
    }

    return valid;
  }

  // Submit handler
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Form submitted, validating...');
    
    const isValid = validate();
    console.log('Validation result:', isValid);
    
    if (isValid) {
      console.log('Form is valid, showing success');
      success.hidden = false;
      success.style.display = 'block';
      
      // Reset form after short delay so user can see success
      setTimeout(() => {
        form.reset();
      }, 100);
      
      // Move focus to success for screen readers
      success.setAttribute('tabindex', '-1');
      success.focus();
      setTimeout(() => success.removeAttribute('tabindex'), 100);
    } else {
      console.log('Form is invalid, showing errors');
    }
  });

  // Live validation on blur
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    if (input) {
      input.addEventListener('blur', () => {
        validate();
      });
    }
  });

  console.log('Contact form validation initialized');
})();
