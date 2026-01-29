let flaggedHandles = {};
let isInitialized = false;
const DEBUG = true;

function log(...args) {
  if (DEBUG) console.log('[XHC]', ...args);
}

// Initialize by fetching handles from background
async function init() {
  if (isInitialized) return;

  try {
    const response = await chrome.runtime.sendMessage({ type: 'GET_HANDLES' });
    if (response && response.handles) {
      flaggedHandles = response.handles;
      isInitialized = true;
      log(`Loaded ${Object.keys(flaggedHandles).length} flagged handles`);
      scanPage();
    } else {
      log('No handles received from background');
    }
  } catch (error) {
    console.error('[XHC] Failed to load handles', error);
  }
}

// Check if a username is flagged
function checkHandle(username) {
  const normalized = username.toLowerCase().replace('@', '');
  return flaggedHandles[normalized] || null;
}

// Create warning badge element
function createBadge(info) {
  const badge = document.createElement('span');
  badge.className = 'xhc-badge';
  badge.setAttribute('data-category', info.category);
  badge.title = `${info.category}\n${info.name || ''}\n${info.description ? info.description.substring(0, 100) + '...' : ''}`;
  badge.textContent = info.category;

  const bgColors = {
    'IR-Network': '#c92a2a',
    'MEK': '#e65100',
    'White-List': '#2e7d32'
  };

  const bgColor = bgColors[info.category];

  badge.style.cssText = `
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    margin-left: 4px !important;
    padding: 1px 4px !important;
    font-size: 9px !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
    border-radius: 3px !important;
    background: ${bgColor} !important;
    color: white !important;
    cursor: help !important;
    vertical-align: middle !important;
    line-height: 1.2 !important;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  `;
  return badge;
}

// Check if this link displays the @username text (not just links to profile)
function isUsernameDisplay(link, username) {
  const text = link.textContent.trim();

  // Must contain @ symbol and the username
  if (text.includes('@') && text.toLowerCase().includes(username.toLowerCase())) {
    return true;
  }

  return false;
}

// Scan and mark handles on the page
function scanPage() {
  if (!isInitialized) return;

  const links = document.querySelectorAll('a[href^="/"]');

  links.forEach(link => {
    // Skip if already processed
    if (link.dataset.xhcProcessed === 'true') return;

    // Extract username from href
    const href = link.getAttribute('href') || '';
    const hrefMatch = href.match(/^\/([a-zA-Z0-9_]+)(?:$|\/|\?|#)/);
    if (!hrefMatch) return;

    const username = hrefMatch[1];

    // Skip common non-user paths
    const skipPaths = ['home', 'explore', 'search', 'notifications', 'messages', 'settings', 'i', 'compose', 'intent', 'tos', 'privacy', 'jobs', 'about', 'hashtag', 'lists'];
    if (skipPaths.includes(username.toLowerCase())) return;

    const info = checkHandle(username);
    if (!info) return;

    // Only add badge if this link actually displays @username
    if (!isUsernameDisplay(link, username)) {
      // Still mark as processed so we don't check again
      link.dataset.xhcProcessed = 'true';
      return;
    }

    link.dataset.xhcProcessed = 'true';

    // Check if badge already exists in parent
    const parent = link.parentElement;
    if (parent && parent.querySelector('.xhc-badge')) return;

    log(`Adding badge for @${username}`);

    // Add badge after the link
    const badge = createBadge(info);
    link.insertAdjacentElement('afterend', badge);

    // Subtle highlight on the link
    link.style.setProperty('background', 'rgba(255, 80, 80, 0.15)', 'important');
    link.style.setProperty('border-radius', '3px', 'important');
    link.style.setProperty('padding', '0 2px', 'important');
  });
}

// Observe DOM changes for dynamic content
const observer = new MutationObserver((mutations) => {
  let shouldScan = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldScan = true;
      break;
    }
  }
  if (shouldScan) {
    requestAnimationFrame(scanPage);
  }
});

// Start when DOM is ready
function start() {
  log('Starting X Handle Checker...');

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  init();

  // Re-scan periodically for any missed elements
  setInterval(scanPage, 2000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
