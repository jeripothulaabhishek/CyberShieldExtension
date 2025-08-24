import { checkPhishingURL } from './utils.js';

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    const isPhishing = await checkPhishingURL(tab.url);
    if (isPhishing) {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: '⚠️ Phishing Alert!',
        message: 'Warning: This site might be a phishing attempt!',
        priority: 2
      });
    }
  }
});
