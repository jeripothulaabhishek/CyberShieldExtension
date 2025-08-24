export async function checkPhishingURL(url) {
  const mockPhishingList = [
    "http://phishingsite.com",
    "https://malicious-example.net",
    "http://dangerous-page.org"
  ];
  return mockPhishingList.some(phishURL => url.includes(phishURL));
}
