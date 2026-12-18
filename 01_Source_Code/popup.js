// popup.js - Sends the manual search query to content.js

document.addEventListener('DOMContentLoaded', () => {
  const searchBtn = document.getElementById('search-btn');
  const inputEl = document.getElementById('manual-address');

  if (!searchBtn || !inputEl) return;

  searchBtn.addEventListener('click', () => {
    const query = inputEl.value.trim();
    if (!query) {
      alert("Please enter an address or GNAF ID.");
      return;
    }

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || tabs.length === 0) return;

      // Send the message and close the popup only after the callback confirms delivery
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "POPUP_MANUAL_SEARCH", query: query },
        (response) => {
          if (chrome.runtime.lastError) {
            console.warn("⚠️ Could not reach content.js:", chrome.runtime.lastError.message);
          }
          window.close(); // close the popup
        }
      );
    });
  });
});