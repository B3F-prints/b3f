/**
 * B3F PRINTS – Creative Printing Studio
 * Updated Product Catalogue with local paths + optional reference image links.
 * Features: Product rendering, search, details, image zoom and WhatsApp.
 */

const WHATSAPP_NUMBER = "917672080881";

/**
 * Set USE_REFERENCE_IMAGES = true if you want to preview the catalogue immediately
 * using the online reference URLs before uploading your own local images.
 * Set to false to use your local "images/..." files.
 */
const USE_REFERENCE_IMAGES = false;

const PRODUCTS = [
    // --- PRODUCTS 001 TO 004 (UNCHANGED) ---
    {
        id: "001",
        name: "Chocolate Wrappers",
        image: "images/choclate-wrapper.jpg",
        referenceImage: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        description: "Make celebrations memorable with personalised chocolate wrappers for birthdays, anniversaries, return gifts and special occasions.",
        detailsTitle: "PERSONALIZED CHOCOLATE WRAPPERS",
        detailsDescription: "Give your favourite chocolates a personalised look with names, photographs, birthday messages and creative themes.",
        features: [
            "Birthday and anniversary designs",
            "Personalised names and photographs",
            "Special occasion gifting",
            "Different chocolate sizes and designs"
        ],
        keywords: "chocolate wrapper birthday gift celebration five star dairy milk personalised"
    },
    {
        id: "002",
        name: "Photo Fridge Magnets",
        image: "images/fridge-magnet.jpg",
        referenceImage: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
        description: "Turn your favourite photographs into attractive magnetic photo prints for your refrigerator.",
        detailsTitle: "YOUR MEMORIES, NOW MAGNETIC",
        detailsDescription: "Personalise your fridge with photographs of friends, family, celebrations and travel memories.",
        features: [
            "Personalised photo magnets",
            "Polaroid-style designs",
            "Memory and celebration gifts",
            "Multiple photo designs"
        ],
        keywords: "photo fridge magnet refrigerator memory polaroid photo gift"
    },
    {
        id: "003",
        name: "Custom Photo Prints",
        image: "images/photo-prints.png",
        referenceImage: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
        description: "Turn digital photographs into physical memories with creative photo prints in different sizes and layouts.",
        detailsTitle: "PRINT YOUR FAVOURITE MOMENTS",
        detailsDescription: "Bring your photographs to life with different print formats for albums, gifts and personal collections.",
        features: [
            "Polaroid-style photo prints",
            "Standard photo prints",
            "Photo strips and collages",
            "Different sizes and layouts"
        ],
        keywords: "photo prints photographs polaroid glossy print memories collage"
    },
    {
        id: "004",
        name: "Custom T-Shirt Printing",
        image: "images/tshirt.jpg",
        referenceImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        description: "Bring your designs to life with custom T-shirt printing for gifts, groups, events and business branding.",
        detailsTitle: "YOUR DESIGN. YOUR PRINT.",
        detailsDescription: "Customise T-shirts with logos, names, artwork and creative designs. Contact us to discuss your preferred print style and quantity.",
        features: [
            "Personalised T-shirt printing",
            "Custom logos and artwork",
            "Group and event orders",
            "Bulk printing enquiries"
        ],
        keywords: "custom tshirt t shirt printing personalised design logo event bulk"
    },

    // --- UPDATED CATALOGUE FROM 005 ONWARDS ---
    {
        id: "005",
        name: "Custom Photo Strips",
        image: "images/photo-strips.jpg",
        referenceImage: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80",
        description: "Create classic photo booth style strips featuring 3 to 4 of your favourite pictures with custom dates and captions.",
        detailsTitle: "CLASSIC PHOTO BOOTH STRIPS",
        detailsDescription: "Combine multiple snapshots into sleek vertical photo strips—ideal for scrapbooks, bookmarks, phone cases, and couple or friend gifts.",
        features: [
            "3-photo and 4-photo vertical strip layouts",
            "Custom text, dates, and coloured borders",
            "Glossy or matte photo paper finish",
            "Great for parties, gifts, and memory journals"
        ],
        keywords: "photo strips photobooth photo booth couple friends memories bookmarks polaroid"
    },
    {
        id: "006",
        name: "Photo Collage Prints",
        image: "images/photo-collage.jpg",
        referenceImage: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
        description: "Bring multiple cherished photographs together into one aesthetic collage print in standard or large frame-ready sizes.",
        detailsTitle: "MULTIPLE MEMORIES IN ONE DESIGN",
        detailsDescription: "We arrange your selected photos into clean grid, heart, number, or custom collage layouts with optional names and celebration titles.",
        features: [
            "Available in 4x6, 5x7, A4, and A3 sizes",
            "Custom grid, shape, and typography layouts",
            "Ideal for birthdays, anniversaries, and wall frames",
            "High-resolution colour printing"
        ],
        keywords: "photo collage grid print wall art frame gift multi photo memories A4"
    },
    {
        id: "007",
        name: "Standard Photo Prints (4x6, 5x7, A4)",
        image: "images/standard-photo-prints.jpg",
        referenceImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        description: "High-clarity borderless or white-bordered photo prints in classic 4x6, 5x7, and A4 sizes for albums and framing.",
        detailsTitle: "CRISP LAB-QUALITY PHOTO PRINTS",
        detailsDescription: "Preserve family portraits, travel clicks, and event photography in standard framing and album sizes with vibrant, long-lasting colours.",
        features: [
            "4x6 inch, 5x7 inch, and A4 full-size prints",
            "Choice of borderless or classic white border",
            "Glossy and matte finish options",
            "Bulk photo printing discounts available"
        ],
        keywords: "standard photo prints 4x6 5x7 A4 glossy matte pictures framing album"
    },
    {
        id: "008",
        name: "Photo Albums (Mini, 4x6, 5x7, A4)",
        image: "images/photo-albums.jpg",
        referenceImage: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        description: "Keep your special occasions neatly bound in personalised mini photo albums or full 4x6, 5x7, and A4 photo books.",
        detailsTitle: "CURATED KEEPSAKE PHOTO ALBUMS",
        detailsDescription: "Turn event photos, baby milestones, or travel memories into a dedicated album with a custom-printed cover title and photo.",
        features: [
            "Pocket mini albums & 4x6, 5x7, A4 sizes",
            "Customised front cover with name & photo",
            "Ideal for birthdays, weddings, and travel",
            "Thoughtful handmade gifting option"
        ],
        keywords: "mini photo album 4x6 5x7 A4 album scrapbook memory book wedding birthday"
    },
    {
        id: "009",
        name: "Greeting Cards",
        image: "images/greeting-cards.jpg",
        referenceImage: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80",
        description: "Send heartfelt wishes with personalised greeting cards printed with your photos, messages, and festive artwork.",
        detailsTitle: "PERSONALISED GREETING & WISH CARDS",
        detailsDescription: "Whether it is a birthday, anniversary, festival, or congratulatory note, design folded or flat cards with matching envelopes.",
        features: [
            "Folded and flat card styles",
            "Add personal photos and custom messages",
            "Thick premium cardstock printing",
            "Optional matching envelopes"
        ],
        keywords: "greeting cards birthday anniversary festive wishes folded card envelope"
    },
    {
        id: "010",
        name: "Photo Calendars",
        image: "images/photo-calendar.jpg",
        referenceImage: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
        description: "Enjoy a new memory every month with custom desk and wall photo calendars marked with your special dates.",
        detailsTitle: "CUSTOM DESK & WALL PHOTO CALENDARS",
        detailsDescription: "Feature 12 different family, couple, or brand photographs along with highlighted birthdays and anniversaries.",
        features: [
            "Spiral-bound desk and wall formats",
            "12 custom monthly photographs",
            "Mark personal birthdays & anniversaries",
            "Great for New Year gifts & corporate desks"
        ],
        keywords: "photo calendar desk calendar wall calendar yearly custom dates gift"
    },
    {
        id: "011",
        name: "Magnet Photo Calendars",
        image: "images/magnet-photo-calendar.jpg",
        referenceImage: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80",
        description: "Stick your favourite photo and yearly or monthly calendar right onto your refrigerator or magnetic board.",
        detailsTitle: "FRIDGE MAGNET PHOTO CALENDARS",
        detailsDescription: "A compact, practical keepsake combining a vibrant photo print with an easy-to-read calendar backed by a strong magnet.",
        features: [
            "Full magnetic backing for fridges & lockers",
            "Custom photo + yearly or tear-off monthly pad",
            "Ideal for return gifts and brand giveaways",
            "Durable laminated print surface"
        ],
        keywords: "magnet photo calendar fridge magnet calendar yearly monthly return gift"
    },
    {
        id: "012",
        name: "Daily Planner Books",
        image: "images/daily-planner.jpg",
        referenceImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
        description: "Stay organised every day with custom-printed daily planners featuring personalised covers, to-do lists, and goal trackers.",
        detailsTitle: "PERSONALISED DAILY & WEEKLY PLANNERS",
        detailsDescription: "Designed for students, professionals, and entrepreneurs with your name or logo printed on the front cover.",
        features: [
            "Custom cover with name, quote, or logo",
            "Structured daily schedule & priority pages",
            "Habit trackers and notes sections",
            "Spiral or soft-bound options"
        ],
        keywords: "daily planner book organizer schedule to do list journal stationery"
    },
    {
        id: "013",
        name: "Kids School Name Stickers (With Photo)",
        image: "images/kids-name-stickers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
        description: "Colourful school book & stationery labels for children with space to write Name, Class, Roll No., Address, and attach a photo.",
        detailsTitle: "CHILDREN'S SCHOOL BOOK & BELONGINGS LABELS",
        detailsDescription: "Fun cartoon, space, unicorn, and superhero themes printed with your child's photo and clean lines for school details.",
        features: [
            "Dedicated fields for Name, Class, Subject & Address",
            "Option to print child's photo directly on label",
            "Bright, kid-friendly themes and characters",
            "Strong adhesive for notebooks, textbooks & folders"
        ],
        keywords: "name sticker for children kids school book labels address photo attach cartoon"
    },
    {
        id: "014",
        name: "Invitation Cards",
        image: "images/invitation-cards.jpg",
        referenceImage: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=800&q=80",
        description: "Set the tone for your celebration with custom-printed birthday, wedding, housewarming, and baby shower invitation cards.",
        detailsTitle: "CUSTOM EVENT & CELEBRATION INVITATIONS",
        detailsDescription: "Tailored typography, floral or modern themes, and crisp cardstock printing to invite your guests in style.",
        features: [
            "Birthdays, weddings, engagements & housewarmings",
            "Custom themes, colours, and venue maps/QR",
            "Premium matte, glossy, or textured cardstock",
            "Small and bulk quantities supported"
        ],
        keywords: "invitation card birthday invite wedding card housewarming party event"
    },
    {
        id: "015",
        name: "Thank You Cards",
        image: "images/thank-you-cards.jpg",
        referenceImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
        description: "Show appreciation to customers and party guests with branded thank-you cards and order packaging inserts.",
        detailsTitle: "BRANDED THANK YOU & UNBOXING CARDS",
        detailsDescription: "Build customer loyalty by including a warm thank-you note, discount code, and social media handles inside every parcel.",
        features: [
            "Custom logo, brand colours & thank-you message",
            "Space for Instagram/WhatsApp handles & QR code",
            "Ideal for small businesses & return gifts",
            "Crisp double-sided printing available"
        ],
        keywords: "thank you card packaging insert unboxing small business customer appreciation"
    },
    {
        id: "016",
        name: "Logo Stickers",
        image: "images/logo-stickers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
        description: "Turn your brand logo into high-impact stickers for boxes, bags, mailers, laptops, and promotional giveaways.",
        detailsTitle: "CUSTOM BRAND LOGO STICKERS",
        detailsDescription: "Available in circle, square, rectangle, or die-cut shapes with sharp colour accuracy to represent your brand anywhere.",
        features: [
            "High-resolution brand logo reproduction",
            "Circle, square, and custom contour cuts",
            "Glossy, matte, and waterproof vinyl options",
            "Easy-peel sheets or individual cut stickers"
        ],
        keywords: "logo stickers brand stickers business logo vinyl round square packaging"
    },
    {
        id: "017",
        name: "Product Labels",
        image: "images/product-labels.jpg",
        referenceImage: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
        description: "Professional custom labels for jars, bottles, pouches, bakery boxes, candles, and handmade skincare products.",
        detailsTitle: "CUSTOM PACKAGING & CONTAINER LABELS",
        detailsDescription: "Display your product name, ingredients, weight, and branding clearly with durable, smudge-resistant labels.",
        features: [
            "Sized to fit jars, bottles, tins, and pouches",
            "Includes ingredients, net weight & batch fields",
            "Water-resistant and oil-resistant finishes",
            "Low minimum order quantities for growing brands"
        ],
        keywords: "product labels jar bottle pouch bakery candle cosmetics branding sticker"
    },
    {
        id: "018",
        name: "Packaging Seal Stickers",
        image: "images/packaging-seal.jpg",
        referenceImage: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
        description: "Secure boxes, envelopes, tissue wraps, and food containers with custom tamper-evident & decorative packaging seals.",
        detailsTitle: "TAMPER-EVIDENT & BOX SEAL STICKERS",
        detailsDescription: "Give customers confidence and a polished unboxing feel with long strip seals or round flap stickers featuring your brand.",
        features: [
            "Long strip box seals & round envelope seals",
            "Strong adhesive for kraft boxes & paper bags",
            "Custom 'Handcrafted With Love' or brand text",
            "Ideal for bakeries, boutiques, and gift hampers"
        ],
        keywords: "packaging seal tamper evident box seal sticker envelope flap bakery parcel"
    },
    {
        id: "019",
        name: "Personalised Name Stickers",
        image: "images/name-stickers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
        description: "Sleek, waterproof name labels for water bottles, lunch boxes, chargers, office stationery, and personal items.",
        detailsTitle: "EVERYDAY WATERPROOF NAME LABELS",
        detailsDescription: "Never lose track of your belongings with minimalist or colourful pre-printed name strips in multiple sizes.",
        features: [
            "Pre-printed with your custom name & font",
            "Waterproof & washable for bottles and tiffins",
            "Compact strips for pens, chargers & gadgets",
            "Multi-size combo sheets available"
        ],
        keywords: "name sticker waterproof bottle label lunch box stationery personal label"
    },
    {
        id: "020",
        name: "Custom Shape Stickers (Die-Cut)",
        image: "images/custom-shape-stickers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=800&q=80",
        description: "Stickers precision-cut to the exact outline of your illustration, mascot, badge, or creative artwork.",
        detailsTitle: "DIE-CUT & KISS-CUT CUSTOM SHAPES",
        detailsDescription: "Bring characters, doodles, emblems, and custom graphics to life with clean contour borders.",
        features: [
            "Cut to any custom silhouette or artwork shape",
            "Individual die-cut or easy-peel kiss-cut sheets",
            "Vibrant colours with durable protective finish",
            "Great for laptops, helmets, merch & branding"
        ],
        keywords: "custom shape sticker die cut kiss cut illustration mascot vinyl decal"
    },
    {
        id: "021",
        name: "QR Code Stickers",
        image: "images/qr-code-stickers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=800&q=80",
        description: "Let customers scan and connect instantly with custom QR stickers for payments, menus, websites, and Instagram.",
        detailsTitle: "SCAN-TO-CONNECT QR STICKERS",
        detailsDescription: "High-contrast, reliably scannable QR codes framed with your brand logo and call-to-action text.",
        features: [
            "UPI payment, digital menu, website & social QR",
            "High-contrast print for fast camera scanning",
            "Custom brand frame and 'Scan Me' callout",
            "Suitable for counters, tables, walls & packaging"
        ],
        keywords: "qrcode sticker qr code scan payment menu instagram website business"
    },
    {
        id: "022",
        name: "Business Cards",
        image: "images/business-card.jpg",
        referenceImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
        description: "Make a confident first impression with crisp, professional visiting cards printed on thick premium cardstock.",
        detailsTitle: "PREMIUM VISITING & BUSINESS CARDS",
        detailsDescription: "Showcase your contact details, services, and QR code with clean layouts and matte or glossy finishes.",
        features: [
            "Single-sided and double-sided printing",
            "Matte, glossy, and textured card options",
            "Standard or rounded corner cuts",
            "Affordable packs starting from 100 cards"
        ],
        keywords: "business card visiting card contact card corporate networking printing"
    },
    {
        id: "023",
        name: "Price Tags & Hang Tags",
        image: "images/price-tags.jpg",
        referenceImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        description: "Custom punched price tags and product hang tags for boutiques, gifts, jewellery, and handmade merchandise.",
        detailsTitle: "BRANDED PRICE & PRODUCT HANG TAGS",
        detailsDescription: "Printed on sturdy cardstock with pre-punched string holes and space for MRP, size, barcode, or brand story.",
        features: [
            "Pre-punched hole for twine, ribbon, or tag pins",
            "Space for price, size, SKU, and care info",
            "Rectangle, round, and custom tag shapes",
            "Thick matte or kraft cardstock options"
        ],
        keywords: "price tags hang tags retail label boutique clothing jewelry gift tag"
    },
    {
        id: "024",
        name: "Product Instructions & Care Cards",
        image: "images/instructions-card.jpg",
        referenceImage: "https://images.unsplash.com/photo-1586282391129-76a6df230234?auto=format&fit=crop&w=800&q=80",
        description: "Help customers get the best out of your products with clear, branded usage guides and wash/care instruction cards.",
        detailsTitle: "HOW-TO-USE & CARE GUIDE INSERTS",
        detailsDescription: "Reduce customer support queries and elevate packaging quality with step-by-step instruction cards.",
        features: [
            "Wash care, storage, or assembly instructions",
            "Clean iconography and easy-to-read typography",
            "Compact insert sizes to fit any parcel",
            "Customised with your brand colours and logo"
        ],
        keywords: "instructions card care card wash guide how to use packaging insert"
    },
    {
        id: "025",
        name: "Promotional Flyers & Pamphlets",
        image: "images/flyers.jpg",
        referenceImage: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80",
        description: "Spread the word about launches, offers, classes, and local events with vibrant, eye-catching flyers.",
        detailsTitle: "HIGH-IMPACT FLYERS & LEAFLETS",
        detailsDescription: "Available in A5, A4, and DL sizes with sharp photography and bold promotional layouts.",
        features: [
            "A5, A4, and handy leaflet dimensions",
            "Single-sided or double-sided full colour",
            "Glossy art paper or matte paper options",
            "Ideal for store launches, menus & offers"
        ],
        keywords: "flyers pamphlets leaflets promotional handout event menu marketing"
    },
    {
        id: "026",
        name: "Google Review QR Code Stickers & Stands",
        image: "images/review-qrcode.jpg",
        referenceImage: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=800&q=80",
        description: "Boost your 5-star Google ratings effortlessly with custom 'Review Us on Google' QR stickers and counter cards.",
        detailsTitle: "GROW YOUR 5-STAR CUSTOMER REVIEWS",
        detailsDescription: "Customers simply scan the QR code at checkout or on their parcel to land directly on your Google review page.",
        features: [
            "Direct link to your Google Business review form",
            "Available as counter stickers or table cards",
            "Customised with your shop name and logo",
            "Great for clinics, salons, cafes & retail stores"
        ],
        keywords: "review qrcode google review sticker 5 star rating feedback scan counter"
    },

    // --- EXTRA CREATIVE PRINTING IDEAS ---
    {
        id: "027",
        name: "Custom Bookmarks",
        image: "images/bookmarks.jpg",
        referenceImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
        description: "Personalised printed bookmarks featuring favourite quotes, photos, illustrations, or event return-gift themes.",
        detailsTitle: "PERSONALISED READER BOOKMARKS",
        detailsDescription: "Printed on thick laminated cardstock—great for students, book lovers, book clubs, and return gifts.",
        features: [
            "Custom quotes, photos, and artwork",
            "Double-sided printing with protective lamination",
            "Optional tassel hole punch",
            "Great for return gifts and school events"
        ],
        keywords: "bookmarks reading gift quotes photo bookmark stationery"
    },
    {
        id: "028",
        name: "Custom Wall Posters (A4)",
        image: "images/wall-posters.jpg",
        referenceImage: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=800&q=80",
        description: "Decorate bedrooms, study spaces, cafes, and offices with vibrant custom posters, quotes, and aesthetic art prints.",
        detailsTitle: "AESTHETIC ROOM & OFFICE WALL POSTERS",
        detailsDescription: "Print motivational quotes, anime/movie art, minimalist designs, or personal photography in crisp high resolution.",
        features: [
            "A4 and A3 poster dimensions",
            "Matte or glossy heavy poster paper",
            "Custom designs, quotes, or photo posters",
            "Ideal for room decor and gifting"
        ],
        keywords: "wall posters room decor aesthetic art print A3 A4 quotes"
    }
   /* {
        id: "029",
        name: "Certificates & Event ID Cards",
        image: "images/certificates-id-cards.jpg",
        referenceImage: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80",
        description: "Professional printed participation certificates, awards, and custom event/staff ID cards with names and photos.",
        detailsTitle: "AWARD CERTIFICATES & CUSTOM ID BADGES",
        detailsDescription: "Clean, formal printing for workshops, schools, academies, competitions, and corporate events.",
        features: [
            "Thick textured or matte certificate paper",
            "Variable name & title printing for batches",
            "Custom event passes & ID card printing",
            "Fast turnaround for bulk event orders"
        ],
        keywords: "certificates id cards event pass award participation school workshop"
    },*/
    /*{
        id: "030",
        name: "Discount Coupons & Loyalty Cards",
        image: "images/coupons-discount-cards.jpg",
        referenceImage: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80",
        description: "Bring customers back again with branded discount vouchers, referral coupons, and stamp loyalty cards.",
        detailsTitle: "REPEAT-CUSTOMER VOUCHERS & LOYALTY CARDS",
        detailsDescription: "Include a promo code or stamp card in every order to encourage repeat visits and word-of-mouth referrals.",
        features: [
            "Custom discount codes, terms & expiry fields",
            "Punch/stamp loyalty cards for cafes & salons",
            "Compact wallet-friendly sizes",
            "Full-colour double-sided printing"
        ],
        keywords: "discount coupons loyalty card gift voucher promo code referral business"
    }*/
];

/* Resolve image source (local path or reference link) */
function getProductImageSrc(product) {
    if (USE_REFERENCE_IMAGES && product.referenceImage) {
        return product.referenceImage;
    }
    return product.image;
}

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

        const imgSrc = getProductImageSrc(product);

        article.innerHTML = `
            <div class="product-image" role="button"
                 tabindex="0"
                 aria-label="Zoom image of ${product.name}">
                <img src="${imgSrc}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="if(this.src !== '${product.referenceImage}'){this.src='${product.referenceImage}';}else{this.style.opacity='0.2'; this.alt='Image not available: ${product.name}';}">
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
