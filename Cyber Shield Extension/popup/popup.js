document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  setupEventListeners();
});

async function loadSettings() {
  const {
    enableNotifications = true,
    enableSound = true,
    enableLocalCheck = true,
    darkMode = false
  } = await chrome.storage.sync.get([
    'enableNotifications',
    'enableSound',
    'enableLocalCheck',
    'darkMode'
  ]);

  document.getElementById('enable-notifications').checked = enableNotifications;
  document.getElementById('enable-sound').checked = enableSound;
  document.getElementById('enable-local-check').checked = enableLocalCheck;
  document.getElementById('dark-mode').checked = darkMode;

  applyDarkMode(darkMode);
}

function setupEventListeners() {
  document.getElementById('enable-notifications').addEventListener('change', saveSettings);
  document.getElementById('enable-sound').addEventListener('change', saveSettings);
  document.getElementById('enable-local-check').addEventListener('change', saveSettings);
  document.getElementById('dark-mode').addEventListener('change', (e) => {
    const enabled = e.target.checked;
    chrome.storage.sync.set({ darkMode: enabled });
    applyDarkMode(enabled);
  });

  const resetBtn = document.getElementById('reset-settings');
  if (resetBtn) {
    resetBtn.addEventListener('click', async () => {
      await chrome.storage.sync.clear();
      await loadSettings();
      alert('Settings have been reset.');
    });
  }
}

async function saveSettings() {
  const settings = {
    enableNotifications: document.getElementById('enable-notifications').checked,
    enableSound: document.getElementById('enable-sound').checked,
    enableLocalCheck: document.getElementById('enable-local-check').checked
  };
  await chrome.storage.sync.set(settings);
}

function applyDarkMode(enabled) {
  if (enabled) {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
}
