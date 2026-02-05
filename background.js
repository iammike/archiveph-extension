chrome.action.onClicked.addListener(async (tab) => {
  // Don't archive archive.ph pages
  if (tab.url.includes('archive.ph/') || tab.url.includes('archive.is/') || tab.url.includes('archive.today/')) {
    return;
  }
  chrome.tabs.create({ url: `https://archive.ph/newest/${tab.url}` });
});
