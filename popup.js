document.addEventListener('DOMContentLoaded', async () => {
  const totalCountEl = document.getElementById('totalCount');
  const lastUpdatedEl = document.getElementById('lastUpdated');
  const refreshBtn = document.getElementById('refreshBtn');
  const statusEl = document.getElementById('status');

  // Load stats
  async function loadStats() {
    try {
      const response = await chrome.runtime.sendMessage({ type: 'GET_STATS' });
      if (response) {
        totalCountEl.textContent = response.totalCount?.toLocaleString() || '-';
        if (response.lastUpdated) {
          const date = new Date(response.lastUpdated);
          lastUpdatedEl.textContent = date.toLocaleString();
        }
        statusEl.textContent = 'Active';
        statusEl.style.color = '#00ba7c';
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
      statusEl.textContent = 'Error';
      statusEl.style.color = '#ff6b6b';
    }
  }

  // Refresh data
  refreshBtn.addEventListener('click', async () => {
    refreshBtn.disabled = true;
    refreshBtn.textContent = 'Refreshing...';

    try {
      await chrome.runtime.sendMessage({ type: 'REFRESH_HANDLES' });
      await loadStats();
      refreshBtn.textContent = 'Done!';
      setTimeout(() => {
        refreshBtn.textContent = 'Refresh Data';
        refreshBtn.disabled = false;
      }, 1500);
    } catch (error) {
      console.error('Failed to refresh:', error);
      refreshBtn.textContent = 'Error - Try Again';
      refreshBtn.disabled = false;
    }
  });

  // Initial load
  loadStats();
});
