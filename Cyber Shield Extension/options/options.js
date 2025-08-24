// Options page script for CyberShield
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
  
    // Set up event listeners
    document.getElementById('enable-notifications').addEventListener('change', saveSettings);
    document.getElementById('enable-sound').addEventListener('change', saveSettings);
    document.getElementById('dark-mode').addEventListener('change', () => {
      toggleDarkMode();
      saveSettings();
    });
    document.getElementById('reset-btn').addEventListener('click', resetSettings);
  });
  
  // Load settings from chrome.storage
  async function loadSettings() {
    try {
      const {
        enableNotifications = true,
        enableSound = true,
        darkMode = false
      } = await chrome.storage.sync.get([
        'enableNotifications',
        'enableSound',
        'darkMode'
      ]);
  
      document.getElementById('enable-notifications').checked = enableNotifications;
      document.getElementById('enable-sound').checked = enableSound;
      document.getElementById('dark-mode').checked = darkMode;
  
      applyDarkMode(darkMode);
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  }
  
  // Save settings to chrome.storage
  function saveSettings() {
    const settings = {
      enableNotifications: document.getElementById('enable-notifications').checked,
      enableSound: document.getElementById('enable-sound').checked,
      darkMode: document.getElementById('dark-mode').checked
    };
  
    chrome.storage.sync.set(settings, () => {
      console.log('Settings saved:', settings);
    });
  }
  
  // Apply or remove dark mode
  function applyDarkMode(enabled) {
    document.body.classList.toggle('dark-mode', enabled);
  }
  
  // Toggle dark mode directly from checkbox
  function toggleDarkMode() {
    const isEnabled = document.getElementById('dark-mode').checked;
    applyDarkMode(isEnabled);
  }
  
  // Reset settings to defaults
  function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to defaults?')) {
      chrome.storage.sync.clear(() => {
        loadSettings(); // reapply default values
        window.location.reload(); // refresh the page to apply changes
      });
    }
  }
  