// ==========================================
// QUEEN NOVA STYLE - SUPABASE CONNECTION
// ==========================================

window.supabaseClient = null;

const MY_SUPABASE_URL = "https://mtpzqfbbwsiasoxonwqt.supabase.co";
const MY_SUPABASE_KEY = "sb_publishable_9MGhq0OwsLnBGVYiabySCg_MWd-nuwT";

try {

    if (!window.supabase) {
        throw new Error("Supabase library failed to load.");
    }

    window.supabaseClient = window.supabase.createClient(
        MY_SUPABASE_URL,
        MY_SUPABASE_KEY
    );

    console.log("QUEEN NOVA STYLE: Supabase initialized successfully 👑");

} catch (error) {

    console.error("Supabase connection error:", error);

}


















// QUEEN NOVA STYLE - HEADER ICONS 👑

// function addQueenIcons() {

//     const header = document.querySelector("header");

//     if (!header) return;

//     // Avoid adding icons twice
//     if (document.querySelector(".queen-header-icons")) return;

//     const icons = document.createElement("div");

//     icons.className = "queen-header-icons";

//     icons.innerHTML = `
//         <a href="wishlist.html" class="queen-icon" title="Wishlist">
//             ♡ 
//         </a>

//         <a href="cart.html" class="queen-icon queen-cart-icon" title="Shopping Bag">
//             🛍️
//             <span id="queen-cart-count">0</span>
//         </a>

//         <a href="account.html" class="queen-icon" title="My Account">
//             ♙
//         </a>
//     `;

//     header.appendChild(icons);

//     updateQueenCartCount();
// }


// CART COUNT

function updateQueenCartCount() {

    const cartCount = document.getElementById("queen-cart-count");

    if (!cartCount) return;

    let cart = JSON.parse(localStorage.getItem("queen_nova_cart")) || [];

    let total = cart.reduce((sum, item) => {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    cartCount.textContent = total;
}


// LOAD ICONS

document.addEventListener("DOMContentLoaded", function() {

    addQueenIcons();

    updateQueenCartCount();

});