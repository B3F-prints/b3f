
/**
 * B3F PRINTS – Creative Printing Studio
 * Complete 26-product catalogue
 * Features: Product rendering, search, details, image zoom and WhatsApp.
 */

const WHATSAPP_NUMBER = "917672080881";

const PRODUCTS = [
    {
        id: "001",
        name: "Chocolate Wrappers",
        image: "images/choclate-wrapper.jpg",
        description: "Make celebrations memorable with personalised chocolate wrappers for birthdays, anniversaries, return gifts and special occasions.",
        detailsTitle: "PERSONALIZED CHOCOLATE WRAPPERS",
        detailsDescription: "Give your favourite chocolates a personalised look with names, photographs, birthday messages and creative themes.",
        features: ["Birthday and anniversary designs", "Personalised names and photographs", "Special occasion gifting", "Different chocolate sizes and designs"],
        keywords: "chocolate wrapper birthday gift celebration five star dairy milk personalised"
    },
    {
        id: "002",
        name: "Photo Fridge Magnets",
        image: "images/fridge-magnet.jpg",
        description: "Turn your favourite photographs into attractive magnetic photo prints for your refrigerator.",
        detailsTitle: "YOUR MEMORIES, NOW MAGNETIC",
        detailsDescription: "Personalise your fridge with photographs of friends, family, celebrations and travel memories.",
        features: ["Personalised photo magnets", "Polaroid-style designs", "Memory and celebration gifts", "Multiple photo designs"],
        keywords: "photo fridge magnet refrigerator memory polaroid photo gift"
    },
    {
        id: "003",
        name: "Custom Photo Prints",
        image: "images/photo-prints.png",
        description: "Turn digital photographs into physical memories with creative photo prints in different sizes and layouts.",
        detailsTitle: "PRINT YOUR FAVOURITE MOMENTS",
        detailsDescription: "Bring your photographs to life with different print formats for albums, gifts and personal collections.",
        features: ["Polaroid-style photo prints", "Standard photo prints", "Photo strips and collages", "Different sizes and layouts"],
        keywords: "photo prints photographs polaroid glossy print memories collage"
    },
    {
        id: "004",
        name: "Custom T-Shirt Printing",
        image: "images/tshirt.jpg",
        description: "Bring your designs to life with custom T-shirt printing for gifts, groups, events and business branding.",
        detailsTitle: "YOUR DESIGN. YOUR PRINT.",
        detailsDescription: "Customise T-shirts with logos, names, artwork and creative designs. Contact us to discuss your preferred print style and quantity.",
        features: ["Personalised T-shirt printing", "Custom logos and artwork", "Group and event orders", "Bulk printing enquiries"],
        keywords: "custom tshirt t shirt printing personalised design logo event bulk"
    },
    {
        id: "005",
        name: "Personalised Multi-Surface Stickers",
        image: "images/personalised-stickers.jpg",
        description: "Turn logos, images, artwork and creative ideas into personalised stickers for branding, packaging and smooth surfaces.",
        detailsTitle: "YOUR DESIGN. YOUR STICKER. YOUR BRAND.",
        detailsDescription: "Create stickers using logos, photographs, text, illustrations or custom artwork. Personalise your products and give your brand its own identity.",
        features: ["Custom brand logos and business stickers", "Product labels and packaging stickers", "Custom images and photographs", "Laptop, notebook and surface decals", "Custom shapes and sizes"],
        keywords: "personalised stickers custom stickers brand logo vinyl decals laptop bottle jars artwork"
    },
    {
        id: "006",
        name: "Personalised Photo Calendars",
        image: "images/photo-calendar.jpg",
        description: "Relive your favourite memories all year long with custom desk and wall photo calendars.",
        detailsTitle: "MEMORIES FOR EVERY MONTH",
        detailsDescription: "Design personalised calendars featuring family photos, travel memories, birthdays and anniversaries.",
        features: ["Desk and wall calendar formats", "Custom photos for every month", "Highlight birthdays and special dates", "Gifting and business branding"],
        keywords: "photo calendar desk wall calendar year gift custom dates"
    },
    {
        id: "007",
        name: "Custom Bookmarks",
        image: "images/bookmarks.jpg",
        description: "Keep your place in style with custom printed bookmarks featuring quotes, artwork, names and brand designs.",
        detailsTitle: "CREATIVE AND PERSONALISED BOOKMARKS",
        detailsDescription: "Ideal for readers, students, book clubs, return gifts and promotional giveaways.",
        features: ["Custom quotes and illustrations", "Photo bookmarks", "Single-sided or double-sided printing", "Different card finish options"],
        keywords: "custom bookmarks printed bookmark quotes artwork reading gift stationery"
    },
    {
        id: "008",
        name: "Greeting & Invitation Cards",
        image: "images/greeting-cards.jpg",
        description: "Celebrate every milestone with beautifully printed greeting and invitation cards.",
        detailsTitle: "INVITE AND WISH WITH STYLE",
        detailsDescription: "From birthday invitations and wedding cards to festive greetings, get custom designs printed for your occasion.",
        features: ["Birthday and wedding invitations", "Personalised greeting cards", "Custom themes and colours", "Small and bulk printing"],
        keywords: "greeting invitation cards birthday wedding festive wishes"
    },
    {
        id: "009",
        name: "Business Logo & Product Labels",
        image: "images/product-labels.jpg",
        description: "Give your products a professional identity with custom logo stickers and product labels.",
        detailsTitle: "BRANDING THAT STANDS OUT",
        detailsDescription: "Perfect for home businesses, bakers, handmade brands, jars, boxes and pouches.",
        features: ["Logo and text printing", "Custom shapes and dimensions", "Labels for jars, boxes and bags", "Flexible order quantities"],
        keywords: "business logo product labels packaging stickers branding jar box"
    },
    {
        id: "010",
        name: "Thank You & Packaging Cards",
        image: "images/thank-you-cards.jpg",
        description: "Delight customers and guests with custom thank-you cards and packaging inserts.",
        detailsTitle: "MEMORABLE UNBOXING EXPERIENCE",
        detailsDescription: "Include personalised thank-you notes, care instructions and social media handles inside every parcel or gift box.",
        features: ["Custom thank-you cards", "Packaging insert cards", "Social media handles and QR codes", "Return gift note cards"],
        keywords: "thank you packaging cards inserts business unboxing notes return gift"
    },
    {
        id: "011",
        name: "Photo Collage Posters",
        image: "images/photo-collage.jpg",
        description: "Combine multiple favourite photographs into one eye-catching custom collage poster.",
        detailsTitle: "ALL YOUR FAVOURITE MOMENTS IN ONE FRAME",
        detailsDescription: "Arrange selected photos into aesthetic collage layouts with optional captions, dates and titles.",
        features: ["Multi-photo collage layouts", "Optional text, names and dates", "Birthday and anniversary designs", "Custom poster sizes"],
        keywords: "photo collage posters wall art frame gift multi photo memories"
    },
    {
        id: "012",
        name: "Business Cards & Flyers",
        image: "images/business-printing.jpg",
        description: "Promote your business with custom-printed business cards, pamphlets and promotional flyers.",
        detailsTitle: "PROFESSIONAL PRINT PROMOTIONS",
        detailsDescription: "Make a lasting first impression with visiting cards and flyers for local promotions and events.",
        features: ["Standard and custom visiting cards", "Promotional flyers", "Single and double-sided prints", "Bulk business printing"],
        keywords: "business cards flyers visiting cards pamphlets promotional printing"
    },
    {
        id: "013",
        name: "Custom Wall Posters",
        image: "images/wall-posters.jpg",
        description: "Decorate your walls with personalised posters, photographs, artwork, quotes and creative designs.",
        detailsTitle: "MAKE YOUR WALLS PERSONAL",
        detailsDescription: "Create custom wall posters for bedrooms, offices, shops, gifts and personal spaces.",
        features: ["Photo and collage posters", "Quotes and typography designs", "Custom artwork and graphics", "Different poster sizes"],
        keywords: "wall posters photo poster bedroom office decoration wall art print"
    },
    {
        id: "014",
        name: "Personalised Photo Frames",
        image: "images/photo-frames.jpg",
        description: "Turn your favourite photographs into personalised framed memories for your home or as gifts.",
        detailsTitle: "FRAME YOUR FAVOURITE MEMORIES",
        detailsDescription: "Choose photographs, names, messages and layouts for personalised photo frame creations.",
        features: ["Personalised photo layouts", "Birthday and anniversary gifts", "Custom names and messages", "Different photo sizes"],
        keywords: "photo frames personalised picture frame family birthday anniversary gift"
    },
    {
        id: "015",
        name: "Custom Photo Strips",
        image: "images/photo-strips.jpg",
        description: "Create fun photo strips featuring multiple photographs in a classic photo booth style.",
        detailsTitle: "YOUR MEMORIES IN PHOTO STRIPS",
        detailsDescription: "Combine your favourite pictures into stylish photo strips for friends, couples and special occasions.",
        features: ["Classic photo booth layouts", "Multiple photos in one strip", "Custom captions and dates", "Great for gifts and scrapbooks"],
        keywords: "photo strips photobooth photo booth couple friends memories pictures"
    },
    {
        id: "016",
        name: "Mini Photo Albums",
        image: "images/mini-photo-albums.jpg",
        description: "Keep your special moments together in compact personalised mini photo albums.",
        detailsTitle: "SMALL ALBUM. BIG MEMORIES.",
        detailsDescription: "Create mini collections of photographs for birthdays, anniversaries, trips and memorable occasions.",
        features: ["Compact photo collections", "Personalised cover designs", "Multiple photo layouts", "Memory and return gifts"],
        keywords: "mini photo album small album polaroid scrapbook pictures memory book"
    },
    {
        id: "017",
        name: "Birthday & Event Banners",
        image: "images/event-banners.jpg",
        description: "Make celebrations stand out with personalised birthday banners and event display prints.",
        detailsTitle: "MAKE YOUR CELEBRATION STAND OUT",
        detailsDescription: "Create custom banners featuring names, photographs, event messages and matching celebration themes.",
        features: ["Birthday banners", "Welcome and event banners", "Custom names and photographs", "Different sizes and layouts"],
        keywords: "birthday banner event banner welcome banner celebration party printing"
    },
    {
        id: "018",
        name: "Custom Name Plates",
        image: "images/name-plates.jpg",
        description: "Create personalised name plate designs for doors, desks, rooms and special spaces.",
        detailsTitle: "A NAME THAT MAKES IT YOURS",
        detailsDescription: "Customise name plate designs with names, numbers, typography and decorative artwork. Material options depend on the selected product.",
        features: ["Personalised names and text", "Home and office designs", "Custom colours and layouts", "Different design styles"],
        keywords: "custom name plate door nameplate house office desk personalised"
    },
    {
        id: "019",
        name: "QR Code Stickers",
        image: "images/qr-code-stickers.jpg",
        description: "Make it easy for customers to connect with your business using custom QR code stickers.",
        detailsTitle: "SCAN. CONNECT. DISCOVER.",
        detailsDescription: "Create QR code stickers linking to websites, menus, social media pages, payment information or contact details.",
        features: ["Website QR codes", "Social media QR stickers", "Menu and contact QR codes", "Custom branding and sizes"],
        keywords: "QR code stickers scan website instagram whatsapp menu business"
    },
    {
        id: "020",
        name: "Barcode & Price Labels",
        image: "images/barcode-labels.jpg",
        description: "Organise and identify products with custom barcode, price and information labels.",
        detailsTitle: "SMART LABELS FOR YOUR PRODUCTS",
        detailsDescription: "Create labels containing product names, prices, codes and other business information. Barcode generation and scanning compatibility should be confirmed before printing.",
        features: ["Product price labels", "Barcode label layouts", "Product identification stickers", "Custom sizes and designs"],
        keywords: "barcode labels price tags product stickers inventory retail labels"
    },
    {
        id: "021",
        name: "Gift Tags & Hang Tags",
        image: "images/gift-tags.jpg",
        description: "Add a special finishing touch to gifts, packaging and handmade products with custom printed tags.",
        detailsTitle: "THE LITTLE DETAILS MATTER",
        detailsDescription: "Create personalised tags with names, messages, logos and decorative artwork for gifts and products.",
        features: ["Gift tags for special occasions", "Brand hang tags", "Custom names and messages", "Different shapes and layouts"],
        keywords: "gift tags hang tags product tags branding packaging birthday"
    },
    {
        id: "022",
        name: "Custom Notebooks & Notepads",
        image: "images/notebooks.jpg",
        description: "Personalise notebooks and notepads with custom covers, names, logos and creative designs.",
        detailsTitle: "MAKE EVERY PAGE PERSONAL",
        detailsDescription: "Create personalised stationery for students, offices, businesses, events and gifts.",
        features: ["Custom notebook covers", "Personalised names and logos", "Office and student stationery", "Custom notepad designs"],
        keywords: "custom notebooks notepads stationery diary writing office school"
    },
    {
        id: "023",
        name: "Certificates & ID Cards",
        image: "images/certificates-id-cards.jpg",
        description: "Get customised certificate and ID card printing for events, organisations and institutions.",
        detailsTitle: "PROFESSIONAL DOCUMENT PRINTING",
        detailsDescription: "Create certificates, participation cards and identification card designs. ID card accessories and materials can be discussed separately.",
        features: ["Certificate printing", "Event participation certificates", "Custom ID card layouts", "Names, photos and details"],
        keywords: "certificates ID cards identity card school college event printing"
    },
    {
        id: "024",
        name: "Promotional Coupons & Discount Cards",
        image: "images/coupons-discount-cards.jpg",
        description: "Encourage repeat customers with personalised discount coupons, promotional cards and offer vouchers.",
        detailsTitle: "PROMOTE YOUR BUSINESS",
        detailsDescription: "Create branded coupons and promotional cards with offer details, expiry dates and business information.",
        features: ["Discount and offer coupons", "Customer loyalty cards", "Promotional designs", "Custom branding and details"],
        keywords: "discount coupons offer cards voucher loyalty promotional business"
    },
    {
        id: "025",
        name: "Desk Photo Stands",
        image: "images/desk-photo-stands.jpg",
        description: "Display your favourite memories on desks and tables with personalised photo stand prints.",
        detailsTitle: "MEMORIES ON YOUR DESK",
        detailsDescription: "Create attractive photo displays for work desks, study tables, gifts and personal spaces.",
        features: ["Personalised photo displays", "Custom photo layouts", "Desk and table decoration", "Gift-friendly designs"],
        keywords: "desk photo stand table photo display picture holder desk decoration"
    },
    {
        id: "026",
        name: "Custom Art Prints",
        image: "images/custom-art-prints.jpg",
        description: "Bring illustrations, digital artwork, typography and creative designs to life with custom art prints.",
        detailsTitle: "YOUR ART. BEAUTIFULLY PRINTED.",
        detailsDescription: "Print original artwork, illustrations, typography and creative designs on suitable printable paper.",
        features: ["Digital artwork printing", "Illustration and typography prints", "Custom print sizes", "Personal and decorative collections"],
        keywords: "custom art prints illustration artwork digital painting typography poster"
    }
];

/* Create WhatsApp enquiry link */
function buildWhatsAppLink(productName) {
    const message = `Hi B3F Prints, I am interested in ${productName}. Please share more details and pricing.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* Render all product cards */
function renderProducts() {
    const productList = document.getElementById("productList");
    if (!productList) return;

    const fragment = document.createDocumentFragment();

    PRODUCTS.forEach((product) => {
        const article = document.createElement("article");
        article.className = "product";

        article.dataset.search =
            `${product.name} ${product.description} ${product.keywords}`.toLowerCase();

        const featuresHtml = product.features
            .map(item => `<li>${item}</li>`)
            .join("");

        article.innerHTML = `
            <div class="product-image" role="button"
                 tabindex="0"
                 aria-label="Zoom image of ${product.name}">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.style.opacity='0.2'; this.alt='Image not available: ${product.name}';">
                <button class="zoom-btn" type="button"
                        aria-label="Zoom ${product.name} image">
                    ⤢ ZOOM
                </button>
            </div>

            <div class="product-content">
                <div class="product-number">PRODUCT / ${product.id}</div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <div class="product-actions">
                    <button class="details-btn" type="button"
                            aria-expanded="false">
                        VIEW DETAILS +
                    </button>

                    <a class="enquire-btn"
                       href="${buildWhatsAppLink(product.name)}"
                       target="_blank"
                       rel="noopener noreferrer">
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

    productList.replaceChildren(fragment);
}

/* Product search */
function initSearch() {
    const searchInput = document.getElementById("productSearch");
    const noResults = document.getElementById("noResults");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();
        const cards = document.querySelectorAll("#productList .product");
        let visibleCount = 0;

        cards.forEach(card => {
            const searchableText =
                `${card.innerText} ${card.dataset.search || ""}`.toLowerCase();

            const match = searchableText.includes(searchValue);

            card.style.display = match ? "flex" : "none";

            if (match) visibleCount++;
        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    });
}

/* Open image zoom */
function openZoom(imgElement) {
    const viewer = document.getElementById("imageZoom");
    const zoomedImage = document.getElementById("zoomedImage");

    if (!viewer || !zoomedImage || !imgElement) return;
    if (!imgElement.complete || imgElement.naturalWidth === 0) return;

    zoomedImage.src = imgElement.src;
    zoomedImage.alt = imgElement.alt || "Zoomed product image";

    viewer.classList.add("active");
}

/* Close image zoom */
function closeZoom() {
    const viewer = document.getElementById("imageZoom");

    if (viewer) {
        viewer.classList.remove("active");
    }
}

/* Product interactions */
function initInteractions() {
    const productList = document.getElementById("productList");
    const viewer = document.getElementById("imageZoom");
    const closeBtn = document.getElementById("zoomCloseBtn");

    if (productList) {
        productList.addEventListener("click", event => {

            /* View Details */
            const detailsBtn = event.target.closest(".details-btn");

            if (detailsBtn) {
                const product = detailsBtn.closest(".product");
                const details = product.querySelector(".product-details");

                const isOpen = details.classList.toggle("open");

                detailsBtn.textContent =
                    isOpen ? "HIDE DETAILS −" : "VIEW DETAILS +";

                detailsBtn.setAttribute("aria-expanded", String(isOpen));
                return;
            }

            /* Image Zoom */
            const imageBox = event.target.closest(".product-image");

            if (imageBox) {
                const img = imageBox.querySelector("img");
                openZoom(img);
            }
        });

        /* Keyboard accessibility */
        productList.addEventListener("keydown", event => {
            const imageBox = event.target.closest(".product-image");

            if (
                imageBox &&
                (event.key === "Enter" || event.key === " ")
            ) {
                event.preventDefault();
                openZoom(imageBox.querySelector("img"));
            }
        });
    }

    /* Close button */
    if (closeBtn) {
        closeBtn.addEventListener("click", closeZoom);
    }

    /* Click outside image to close */
    if (viewer) {
        viewer.addEventListener("click", event => {
            if (event.target === viewer) {
                closeZoom();
            }
        });
    }

    /* Escape key */
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeZoom();
        }
    });
}

/* Initialise website */
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    initSearch();
    initInteractions();
});
