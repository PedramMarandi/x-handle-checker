const DATA_SOURCES = [
  {
    url: 'https://raw.githubusercontent.com/goldenowlosint/Islamic-Republic-Influence-Networks/refs/heads/main/Data/IR-X-Network.json',
    category: 'IR-Network'
  },
  {
    url: 'https://raw.githubusercontent.com/goldenowlosint/Islamic-Republic-Influence-Networks/refs/heads/main/Data/MEK.json',
    category: 'MEK'
  },
  {
    url: 'https://raw.githubusercontent.com/goldenowlosint/Islamic-Republic-Influence-Networks/refs/heads/main/Data/White-Internet.json',
    category: 'White-List'
  }
];

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

async function fetchHandles() {
  const handles = new Map();

  for (const source of DATA_SOURCES) {
    try {
      const response = await fetch(source.url);
      if (!response.ok) continue;

      const data = await response.json();

      for (const user of data) {
        if (user.username) {
          const username = user.username.toLowerCase().replace('@', '');
          handles.set(username, {
            category: source.category,
            name: user.name || '',
            description: user.description || '',
            followerCount: user.follower_count || 0,
            tweetCount: user.number_of_tweets || 0,
            isVerified: user.is_blue_verified || false
          });
        }
      }
    } catch (error) {
      console.error(`Failed to fetch ${source.category}:`, error);
    }
  }

  return handles;
}

async function updateCache() {
  console.log('Updating flagged handles cache...');
  const handles = await fetchHandles();
  const handlesObj = Object.fromEntries(handles);

  await chrome.storage.local.set({
    flaggedHandles: handlesObj,
    lastUpdated: Date.now(),
    totalCount: handles.size
  });

  console.log(`Cached ${handles.size} flagged handles`);
  return handlesObj;
}

async function getHandles() {
  const data = await chrome.storage.local.get(['flaggedHandles', 'lastUpdated']);

  // Refresh if no data or cache expired
  if (!data.flaggedHandles || !data.lastUpdated ||
      Date.now() - data.lastUpdated > CACHE_DURATION) {
    return await updateCache();
  }

  return data.flaggedHandles;
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_HANDLES') {
    getHandles().then(handles => sendResponse({ handles }));
    return true;
  }

  if (message.type === 'REFRESH_HANDLES') {
    updateCache().then(handles => sendResponse({ handles }));
    return true;
  }

  if (message.type === 'GET_STATS') {
    chrome.storage.local.get(['lastUpdated', 'totalCount']).then(data => {
      sendResponse(data);
    });
    return true;
  }
});
