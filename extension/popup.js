document.getElementById('fillAddress').addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab) {
        chrome.tabs.sendMessage(tab.id, { action: "fill_address" });
        window.close();
    }
});
