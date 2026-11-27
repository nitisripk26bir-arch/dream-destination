
const destinations = [
    {
        id: 1,
        name: "Paris",
        country: "France",
        description: "Explore the Eiffel Tower and beautiful streets.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    },
    {
        id: 2,
        name: "Bali",
        country: "Indonesia",
        description: "Enjoy tropical beaches and beautiful nature.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4"
    },
    {
        id: 3,
        name: "Switzerland",
        country: "Europe",
        description: "Discover mountains and beautiful landscapes.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7"
    },
    {
        id: 4,
        name: "Maldives",
        country: "Maldives",
        description: "Experience crystal-clear water and beaches.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8"
    },
    {
        id: 5,
        name: "Tokyo",
        country: "Japan",
        description: "Explore modern cities and Japanese culture.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf"
    },
    {
        id: 6,
        name: "Ooty",
        country: "India",
        description: "Enjoy green hills and beautiful tea gardens.",
        image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e"
    }
];

// Wishlist storage
let wishlist = JSON.parse(
    localStorage.getItem("dreamWishlist")
) || [];

// Display destinations
function displayDestinations(items, containerId) {

    const container = document.getElementById(containerId);

    if (items.length === 0) {
        container.innerHTML = "<p>No destinations found.</p>";
        return;
    }

    container.innerHTML = items.map(place => `

        <div class="destination-card">

            <img src="${place.image}" alt="${place.name}">

            <div class="card-content">

                <h3>${place.name}</h3>

                <p>${place.country}</p>

                <p>${place.description}</p>

                <div class="card-actions">

                    <button onclick="toggleWishlist(${place.id})">
                        ${
                            wishlist.some(item => item.id === place.id)
                            ? "❤️ Saved"
                            : "♡ Add to Wishlist"
                        }
                    </button>

                </div>

            </div>

        </div>

    `).join("");
}

// Add or remove wishlist
function toggleWishlist(id) {

    const existing = wishlist.find(item => item.id === id);

    if (existing) {

        wishlist = wishlist.filter(item => item.id !== id);

    } else {

        const place = destinations.find(item => item.id === id);

        wishlist.push(place);
    }

    localStorage.setItem(
        "dreamWishlist",
        JSON.stringify(wishlist)
    );

    displayDestinations(
        destinations,
        "destinationContainer"
    );

    displayDestinations(
        wishlist,
        "wishlistContainer"
    );
}

// Search destination
document.getElementById("searchInput").addEventListener(
    "input",
    function () {

        const value = this.value.toLowerCase();

        const filtered = destinations.filter(place =>
            place.name.toLowerCase().includes(value) ||
            place.country.toLowerCase().includes(value)
        );

        displayDestinations(
            filtered,
            "destinationContainer"
        );
    }
);

// Initial loading
displayDestinations(
    destinations,
    "destinationContainer"
);

displayDestinations(
    wishlist,
    "wishlistContainer"
);
