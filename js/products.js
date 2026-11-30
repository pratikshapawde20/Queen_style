// ========================================
// QUEEN LUXURY FOOTWEAR PRODUCT DATABASE
// ========================================

const products = [];

const luxuryNames = [
    "THE EMPRESS",
    "ROYAL GRACE",
    "GOLDEN MUSE",
    "AFTER HOURS",
    "THE QUEEN",
    "ROYAL ELEGANCE",
    "MIDNIGHT LUXE",
    "THE REGAL",
    "GOLDEN ROSE",
    "ICONIC",
    "ROYAL DREAM",
    "THE CROWN",
    "LUXE BEAUTY",
    "QUEEN SIGNATURE",
    "GRAND ELEGANCE",
    "THE ROYAL EDIT",
    "VELVET LUXE",
    "GOLDEN ERA",
    "THE SOPHISTICATE",
    "QUEEN CLASSIC"
];

const colors = [
    "Black",
    "Burgundy",
    "Gold",
    "Ivory",
    "Pink",
    "Blue",
    "Purple",
    "Green",
    "Rose Gold",
    "Champagne"
];

// Create products for original numbered images 1–106
for (let i = 1; i <= 106; i++) {

    const product = {
        id: i,
        name: "QUEEN " + luxuryNames[(i - 1) % luxuryNames.length],
        collection: "Luxury Collection",
        price: 25000, // TEMPORARY SAMPLE PRICE
        category: "Luxury Heels",
        color: colors[(i - 1) % colors.length],
        description:
            "Discover the QUEEN luxury footwear collection. " +
            "Designed for elegance, confidence and unforgettable moments.",
        image: `assets/${i}.png`,
        sizes: [3,4,5,6,7,8,9,10],
        stock: 10,
        featured: i <= 10
    };

    products.push(product);
}

// ========================================
// PRODUCT FUNCTIONS
// ========================================

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}

function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);
}

// Make functions available to other scripts
window.products = products;
window.getProductById = getProductById;
window.getFeaturedProducts = getFeaturedProducts;
window.formatPrice = formatPrice;