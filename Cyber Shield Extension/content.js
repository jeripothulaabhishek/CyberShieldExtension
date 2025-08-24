// Listen for messages from background.js to play an alert sound
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'playAlertSound') {
    playAlertSound();
  }
});

// Function to check if the current website is a phishing site
async function checkPhishingURL(url) {
  // You can replace this with actual API or ML logic later
  const phishingUrls = ['example-phishing.com', 'fake-bank.com'];
  const isPhishing = phishingUrls.some(phishingUrl => url.includes(phishingUrl));

  return {
    isPhishing,
    details: isPhishing ? 'This site has been flagged as a phishing site.' : ''
  };
}

// Function to handle phishing result
function handlePhishingResult(result) {
  if (result.isPhishing) {
    alert(`⚠️ Phishing site detected: ${window.location.href}\nReason: ${result.details}`);
    
    // Send a message to background.js to trigger a sound (optional)
    chrome.runtime.sendMessage({ action: 'playAlertSound' });
  } else {
    console.log('✅ Safe site:', window.location.href);
  }
}

// Run check on page load
(function checkCurrentSite() {
  const currentURL = window.location.href;
  checkPhishingURL(currentURL)
    .then(handlePhishingResult)
    .catch(error => console.error('Error checking phishing URL:', error));
})();

// Function to play an alert sound
function playAlertSound() {
  const audio = new Audio(chrome.runtime.getURL('sounds/alert-sound.mp3'));
  audio.play().catch(err => console.error("Failed to play sound:", err));
}
