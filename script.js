let token = "";
let expiry = 60; // seconds
let countdown;

const tokenDisplay = document.getElementById("token-value");
const expiryDisplay = document.getElementById("expiry-countdown");
const refreshBtn = document.getElementById("refresh-btn");

// Generates a mock token (random 8-character uppercase string)
function generateToken() {
    return Math.random().toString(36).substr(2, 8).toUpperCase();
}

// Initializes new token and expiry
function initToken() {
    token = generateToken();
    expiry = 60;
    tokenDisplay.textContent = token;
    expiryDisplay.textContent = expiry;
    refreshBtn.disabled = false;
    if (countdown) clearInterval(countdown);
    countdown = setInterval(updateExpiry, 1000);
}

// Updates expiry countdown every second
function updateExpiry() {
    expiry--;
    expiryDisplay.textContent = expiry;
    if (expiry <= 0) {
        clearInterval(countdown);
        expiryDisplay.textContent = "Expired";
        refreshBtn.disabled = false;
        tokenDisplay.textContent = "----";
    }
}

// Refresh token when button clicked
refreshBtn.addEventListener("click", () => {
    initToken();
});

// Initialize token on page load
window.onload = () => {
    initToken();
};
