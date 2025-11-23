// Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fill_address") {
        fillAddress();
    }
});

async function fillAddress() {
    console.log("PayPlus: Attempting to fill address...");

    // 1. Get the UPS Address from our API
    // In a real app, we'd send the user's actual address or ID.
    // Here we send a dummy address to trigger the mock logic.
    try {
        const response = await fetch('http://localhost:3000/api/locate-ups', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                street: "123 User Home St",
                city: "New York",
                state: "NY",
                zip: "10001"
            })
        });

        const data = await response.json();

        if (data.success) {
            const upsAddress = data.data;
            console.log("PayPlus: Got UPS Address", upsAddress);
            fillFormFields(upsAddress);
        } else {
            console.error("PayPlus: API Error", data.error);
            alert("PayPlus: Could not find a UPS store.");
        }

    } catch (error) {
        console.error("PayPlus: Network Error", error);
        alert("PayPlus: Connection failed. Is the web app running?");
    }
}

function fillFormFields(address) {
    // Helper to find and fill inputs by fuzzy matching ID, Name, or Placeholder
    const fill = (keywords, value) => {
        const inputs = document.querySelectorAll('input, textarea');
        for (const input of inputs) {
            const attr = (input.id + " " + input.name + " " + input.placeholder).toLowerCase();
            if (keywords.some(k => attr.includes(k))) {
                input.value = value;
                // Trigger change events for React/Angular apps
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.dispatchEvent(new Event('change', { bubbles: true }));
                console.log(`PayPlus: Filled ${input.name || input.id} with ${value}`);
            }
        }
    };

    fill(['street', 'address', 'line1'], address.street);
    fill(['city', 'town'], address.city);
    fill(['state', 'province', 'region'], address.state);
    fill(['zip', 'postal', 'code'], address.zip);
    fill(['country'], address.country);
}
