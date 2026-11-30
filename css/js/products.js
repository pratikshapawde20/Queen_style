// HEELS QUEEN COLLECTION

const categories = [
    "stilettos",
    "sandals",
    "platform",
    "block",
    "kitten"
];

const names = [
    "The Queen Signature",
    "Golden Hour Sandal",
    "Midnight Muse",
    "Crystal Affair",
    "The Royal Step",
    "Sculpted Elegance",
    "Afterglow Heel",
    "Golden Crown",
    "Velvet Evening",
    "The Icon Sandal",
    "Modern Muse",
    "Starlight Strap"
];


// CREATE 100 DESIGNS

const products = Array.from({ length: 100 }, (_, index) => {

    const number = index + 1;

    return {

        id: number,

        name: number === 1
            ? "The Queen Signature"
            : names[(number - 1) % names.length] +
              (number > 12 ? ` No. ${number}` : ""),

        category: categories[index % categories.length],

        price: null,

        image: number === 1
            ? "images/heels/queen-signature.png"
            : "",

        tag: number === 1
            ? "SIGNATURE DESIGN"
            : number <= 8
                ? "NEW EDIT"
                : "THE COLLECTION"

    };

});


const grid = document.getElementById("productGrid");

const count = document.getElementById("resultCount");

const empty = document.getElementById("emptyState");

let activeCategory = "all";

let searchTerm = "";

let bagCount = 0;


// DISPLAY PRODUCTS

function renderProducts() {

    let filtered = products.filter(product => {

        const categoryMatch =
            activeCategory === "all" ||
            product.category === activeCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.includes(searchTerm);

        return categoryMatch && searchMatch;

    });


    const sort = document.getElementById("sortSelect").value;

    if (sort === "low") {
        filtered.sort((a, b) =>
            (a.price ?? Infinity) - (b.price ?? Infinity)
        );
    }

    if (sort === "high") {
        filtered.sort((a, b) =>
            (b.price ?? -Infinity) - (a.price ?? -Infinity)
        );
    }

    if (sort === "az") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }


    count.textContent = filtered.length;

    empty.hidden = filtered.length !== 0;

    grid.hidden = filtered.length === 0;


    grid.innerHTML = filtered.map(product => {

        const image = product.image

            ? `<img src="${product.image}"
                   alt="${product.name}"
                   loading="lazy">`

            : `
                <div class="product-placeholder">
                    <strong>Q</strong>
                    <span>YOUR DESIGN IMAGE</span>
                </div>
              `;


        const price = product.price === null

            ? "PRICE TO BE ADDED"

            : `₹${product.price.toLocaleString("en-IN")}`;


        return `

            <article class="product-card">

                <div class="product-visual">

                    ${image}

                    <span class="product-tag">
                        ${product.tag}
                    </span>

                    <button
                        class="quick-add"
                        data-add="${product.id}"
                    >
                        ADD TO BAG +
                    </button>

                </div>


                <div class="product-info">

                    <div>

                        <h3 class="product-name">
                            ${product.name}
                        </h3>

                        <p class="product-category">
                            ${product.category} heels
                        </p>

                    </div>

                    <p class="product-price">
                        ${price}
                    </p>

                </div>

            </article>

        `;

    }).join("");

}


// CATEGORY FILTER

document.querySelectorAll(".filter-chip").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filter-chip.active")
            ?.classList.remove("active");

        button.classList.add("active");

        activeCategory = button.dataset.category;

        renderProducts();

    });

});


// SORT PRODUCTS

document.getElementById("sortSelect")
    .addEventListener("change", renderProducts);


// SEARCH

document.getElementById("searchToggle")
    .addEventListener("click", () => {

        document.getElementById("searchPanel")
            .classList.toggle("open");

        document.getElementById("searchInput").focus();

    });


document.getElementById("searchClose")
    .addEventListener("click", () => {

        document.getElementById("searchPanel")
            .classList.remove("open");

    });


document.getElementById("searchInput")
    .addEventListener("input", event => {

        searchTerm = event.target.value
            .trim()
            .toLowerCase();

        renderProducts();

    });


// ADD TO BAG DEMO

grid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const product = products.find(
        p => p.id === Number(button.dataset.add)
    );

    if (product.price === null) {

        alert("Please add this design's price first.");

        return;

    }

    bagCount++;

    document.getElementById("bagCount").textContent = bagCount;

    alert(product.name + " added to your bag.");

});


// RESET FILTERS

document.getElementById("resetFilters")
    .addEventListener("click", () => {

        activeCategory = "all";

        searchTerm = "";

        document.getElementById("searchInput").value = "";

        document.querySelector(".filter-chip.active")
            ?.classList.remove("active");

        document.querySelector('[data-category="all"]')
            .classList.add("active");

        document.getElementById("sortSelect").value = "featured";

        renderProducts();

    });


// MOBILE MENU

document.getElementById("menuOpen")
    .addEventListener("click", () => {

        document.getElementById("mobileMenu")
            .classList.add("open");

    });


document.getElementById("menuClose")
    .addEventListener("click", () => {

        document.getElementById("mobileMenu")
            .classList.remove("open");

    });


document.querySelectorAll(".mobile-menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            document.getElementById("mobileMenu")
                .classList.remove("open");

        });

    });


// NEWSLETTER DEMO

document.getElementById("newsletterForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        document.getElementById("newsletterMessage")
            .textContent = "Thank you! You're on the list.";

        event.target.reset();

    });


// INITIALIZE

renderProducts();