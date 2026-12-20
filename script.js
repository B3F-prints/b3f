/**
 * B3F PRINTS – Creative Printing Studio
 * Handles product data, dynamic 2-column rendering, search filtering,
 * expandable product details, and full-screen image zoom.
 */

const WHATSAPP_NUMBER = "917672080881";

const PRODUCTS = [
    {
        id: "001",
        name: "Chocolate Wrappers",
        image: "images/choclate-wrapper.jpg",
        description:
            "Make celebrations more memorable with personalized chocolate wrappers. Perfect for birthdays, anniversaries, return gifts, and special occasions.",
        detailsTitle: "PERSONALIZED CHOCOLATE WRAPPERS",
        detailsDescription:
            "Give your favourite chocolates a personalized look. Customized designs can include names, photographs, birthday messages, anniversary wishes, and creative themes.",
        features: [
            "Birthday and anniversary designs",
            "Personalized names and photographs",
            "Special occasion gifting",
            "Different chocolate sizes and designs"
        ],
        keywords: "chocolate wrapper customized birthday gift celebration five star dairy milk chocolates personalized"
    },
    {
        id: "002",
        name: "Photo Fridge Magnets",
        image: "images/fridge-magnet.jpg",
        description:
            "Keep your favourite memories close to you. Transform your photographs into attractive magnetic photo prints for your refrigerator.",
        detailsTitle: "YOUR MEMORIES, NOW MAGNETIC",
        detailsDescription:
            "Personalize your fridge with photographs of friends, family, celebrations, travel memories, and special moments.",
        features: [
            "Personalized photo magnets",
            "Polaroid-style photo designs",
            "Memory and celebration gifts",
            "Multiple photo designs"
        ],
        keywords: "photo fridge magnet personalized refrigerator memory polaroid photo gift picture"
    },
    {
        id: "003",
        name: "Custom Photo Prints",
        image: "images/photo-prints.png",
        description:
            "Turn digital photographs into physical memories. Choose creative photo prints for albums, gifts, personal collections, and decorations.",
        detailsTitle: "PRINT YOUR FAVOURITE MOMENTS",
        detailsDescription:
            "Bring your photographs to life with different print formats. Create collections of memories for yourself or surprise someone special.",
        features: [
            "Polaroid-style photo prints",
            "Standard photo prints",
            "Photo strips and collages",
            "Different sizes and layouts"
        ],
        keywords: "photo prints photographs polaroid pictures glossy print memories collage photo printing"
    },
    {
        id: "004",
        name: "Custom T-Shirt Printing",
        image: "images/tshirt.jpg",
        description:
            "Bring your designs to life with custom T-shirt printing. Ideal for personalized gifts, groups, events, business branding, and special occasions.",
        detailsTitle: "YOUR DESIGN. YOUR PRINT.",
        detailsDescription:
            "Customize T-shirts with logos, names, artwork, and creative designs. Contact us to discuss your preferred print style, design, and quantity.",
        features: [
            "Personalized T-shirt printing",
            "Custom logos and artwork",
            "Group and event orders",
            "Bulk printing enquiries"
        ],
        keywords: "custom tshirt printing t shirt print personalized design logo event bulk printing"
    },
    {
        id: "005",
        name: "Personalised Multi-Surface Stickers",
        image: "images/personalised-stickers.jpg",
        description:
            "Turn your logos, images, artwork, or creative ideas into personalised stickers. Perfect for branding, packaging, and decorating smooth surfaces.",
        detailsTitle: "YOUR DESIGN. YOUR STICKER. YOUR BRAND.",
        detailsDescription:
            "Create stickers using any logo, photograph, text, illustration, or custom artwork. Personalise your products and give your brand its own identity.",
        features: [
            "Custom brand logos and business stickers",
            "Product labels and packaging stickers",
            "Custom images, photographs, and artwork",
            "Wall, laptop, notebook, and surface decals",
            "Custom shapes, sizes, and designs"
        ],
        keywords: "personalised stickers custom stickers brand logo vinyl decals laptop bottle jars artwork"
    },
    {
        id: "006",
        name: "Personalised Photo Calendars",
        image: "images/photo-calendar.jpg",
        description:
            "Relive your favourite memories all year long with custom desk and wall photo calendars tailored with your photos and special dates.",
        detailsTitle: "MEMORIES FOR EVERY MONTH",
        detailsDescription:
            "Design personalised calendars featuring family photos, travel memories, birthdays, anniversaries, and custom brand themes.",
        features: [
            "Desk and wall calendar formats",
            "Custom photo for every month",
            "Highlight birthdays and special dates",
            "Great for gifting and corporate branding"
        ],
        keywords: "personalised photo calendars desk calendar wall calendar year gift custom dates printing"
    },
    {
        id: "007",
        name: "Custom Bookmarks",
        image: "images/bookmarks.jpg",
        description:
            "Keep your place in style with custom printed bookmarks featuring quotes, artwork, names, or brand designs.",
        detailsTitle: "CREATIVE & PERSONALISED BOOKMARKS",
        detailsDescription:
            "Ideal for readers, students, book clubs, return gifts, and promotional giveaways with vibrant, durable printing.",
        features: [
            "Custom quotes, illustrations, and photos",
            "Single-sided or double-sided printing",
            "Ideal for return gifts and events",
            "Durable card finish options"
        ],
        keywords: "custom bookmarks printed bookmark quotes artwork reading gift stationery"
    },
    {
        id: "008",
        name: "Greeting & Invitation Cards",
        image: "images/greeting-cards.jpg",
        description:
            "Celebrate every milestone with beautifully printed greeting and invitation cards designed around your event theme.",
        detailsTitle: "INVITE & WISH WITH STYLE",
        detailsDescription:
            "From birthday invites and wedding cards to festive greetings, get custom designs printed with crisp detail and premium finishes.",
        features: [
            "Birthday, wedding, and event invitations",
            "Personalised greeting and wish cards",
            "Custom themes, colours, and layouts",
            "Small and bulk printing options"
        ],
        keywords: "greeting invitation cards birthday wedding festive wishes custom card printing"
    },
    {
        id: "009",
        name: "Business Logo & Product Labels",
        image: "images/product-labels.jpg",
        description:
            "Give your products a professional identity with custom logo stickers and product labels crafted for packaging.",
        detailsTitle: "BRANDING THAT STANDS OUT",
        detailsDescription:
            "Perfect for home businesses, bakers, handmade brands, jars, boxes, and pouches needing crisp and attractive labels.",
        features: [
            "High-clarity logo and text printing",
            "Custom shapes and dimensions",
            "Suitable for jars, boxes, bags, and bottles",
            "Flexible order quantities"
        ],
        keywords: "business logo product labels packaging stickers branding jar box custom label printing"
    },
    {
        id: "010",
        name: "Thank You & Packaging Cards",
        image: "images/thank-you-cards.jpg",
        description:
            "Delight your customers and guests with custom thank you cards and packaging inserts that add a personal touch.",
        detailsTitle: "MEMORABLE UNBOXING EXPERIENCE",
        detailsDescription:
            "Include personalised thank you notes, care instructions, or social media handles inside every parcel or gift box.",
        features: [
            "Custom thank you and insert cards",
            "Space for social handles and QR codes",
            "Event return gift note cards",
            "Vibrant full-colour printing"
        ],
        keywords: "thank you packaging cards inserts business unboxing notes return gift cards"
    },
    {
        id: "011",
        name: "Photo Collage Posters",
        image: "images/photo-collage.jpg",
        description:
            "Combine multiple favourite photographs into one eye-catching custom collage poster for walls, gifts, and celebrations.",
        detailsTitle: "ALL YOUR FAVOURITE MOMENTS IN ONE FRAME",
        detailsDescription:
            "We arrange your selected photos into clean, aesthetic collage layouts with optional captions, dates, and titles.",
        features: [
            "Custom multi-photo collage layouts",
            "Optional text, names, and dates",
            "Ideal for birthdays, anniversaries, and decor",
            "Sharp, vibrant poster printing"
        ],
        keywords: "photo collage posters wall art frame gift multi photo print aesthetic memories"
    },
    {
        id: "012",
        name: "Business Cards & Flyers",
        image: "images/business-printing.jpg",
        description:
            "Promote your business effectively with crisp, custom-printed business cards, pamphlets, and promotional flyers.",
        detailsTitle: "PROFESSIONAL PRINT PROMOTIONS",
        detailsDescription:
            "Make a lasting first impression with well-designed visiting cards and flyers tailored for local promotions and events.",
        features: [
            "Standard and custom visiting cards",
            "Event and promotional flyers",
            "Single-sided and double-sided prints",
            "Bulk business printing enquiries"
        ],
        keywords: "business cards flyers visiting cards pamphlets promotional printing branding"
    }
];

/**
 * Generates a pre-filled WhatsApp enquiry link for a given product name.
 */
function buildWhatsAppLink(productName) {
    const message = `Hi B3F Prints, I am interested in ${productName}. Please share more details and pricing.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Renders the product cards into the #productList grid.
 */
function renderProducts() {
    const productList = document.getElementById("productList");
    if (!productList) return;

    const fragment = document.createDocumentFragment();

    PRODUCTS.forEach((product) => {
        const article = document.createElement("article");
        article.className = "product";
        article.dataset.search = `${product.name} ${product.description} ${product.keywords}`.toLowerCase();

        const featuresHtml = product.features
            .map((item) => `<li>${item}</li>`)
            .join("");

        article.innerHTML = `
            <div class="product-image" role="button" tabindex="0" aria-label="Zoom image of ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="zoom-btn" type="button" aria-label="Zoom ${product.name} image">
                    ⤢ ZOOM
                </button>
            </div>
            <div class="product-content">
                <div class="product-number">PRODUCT / ${product.id}</div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-actions">
                    <button class="details-btn" type="button" aria-expanded="false">
                        VIEW DETAILS +
                    </button>
                    <a class="enquire-btn"
                       href="${buildWhatsAppLink(product.name)}"
                       target="_blank" rel="noopener">
                        WHATSAPP ENQUIRY ↗
                    </a>
                </div>
                <div class="product-details">
                    <h4>${product.detailsTitle}</h4>
                    <p>${product.detailsDescription}</p>
                    <ul>${featuresHtml}</ul>
                </div>
            </div>
        `;

        fragment.appendChild(article);
    });

    productList.innerHTML = "";
    productList.appendChild(fragment);
}

/**
 * Filters displayed products based on search input.
 */
function initSearch() {
    const searchInput = document.getElementById("productSearch");
    const noResults = document.getElementById("noResults");
    if (!searchInput || !noResults) return;

    searchInput.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();
        const cards = document.querySelectorAll("#productList .product");
        let visibleCount = 0;

        cards.forEach((card) => {
            const searchableText = `${card.innerText} ${card.dataset.search || ""}`.toLowerCase();
            const match = searchableText.includes(searchValue);
            card.style.display = match ? "flex" : "none";
            if (match) visibleCount++;
        });

        noResults.style.display = visibleCount === 0 ? "block" : "none";
    });
}

/**
 * Opens the full-screen image zoom modal for a given image element.
 */
function openZoom(imgElement) {
    const viewer = document.getElementById("imageZoom");
    const zoomedImage = document.getElementById("zoomedImage");
    if (!viewer || !zoomedImage || !imgElement) return;

    zoomedImage.src = imgElement.src;
    zoomedImage.alt = imgElement.alt || "Zoomed product image";
    viewer.classList.add("active");
}

/**
 * Closes the full-screen image zoom modal.
 */
function closeZoom() {
    const viewer = document.getElementById("imageZoom");
    if (viewer) {
        viewer.classList.remove("active");
    }
}

/**
 * Sets up delegated click and keyboard listeners for details toggle and image zoom.
 */
function initInteractions() {
    const productList = document.getElementById("productList");
    const viewer = document.getElementById("imageZoom");
    const closeBtn = document.getElementById("zoomCloseBtn");

    if (productList) {
        productList.addEventListener("click", (event) => {
            // Handle View Details expand/collapse
            const detailsBtn = event.target.closest(".details-btn");
            if (detailsBtn) {
                const product = detailsBtn.closest(".product");
                const details = product.querySelector(".product-details");
                const isOpen = details.classList.toggle("open");
                detailsBtn.textContent = isOpen ? "HIDE DETAILS −" : "VIEW DETAILS +";
                detailsBtn.setAttribute("aria-expanded", String(isOpen));
                return;
            }

            // Handle Image Zoom (clicking either the image container or the zoom button)
            const imageBox = event.target.closest(".product-image");
            if (imageBox) {
                const img = imageBox.querySelector("img");
                openZoom(img);
            }
        });

        // Keyboard accessibility for image zoom
        productList.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                const imageBox = event.target.closest(".product-image");
                if (imageBox) {
                    event.preventDefault();
                    const img = imageBox.querySelector("img");
                    openZoom(img);
                }
            }
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", closeZoom);
    }

    if (viewer) {
        viewer.addEventListener("click", (event) => {
            if (event.target === viewer) {
                closeZoom();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeZoom();
        }
    });
}

// Initialize app once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    initSearch();
    initInteractions();
});