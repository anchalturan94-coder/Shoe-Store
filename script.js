// Product Data
const products = [
    {
        id: 1,
        name: "Nike Air Zoom Pegasus 39",
        category: "Running",
        price: 130.00,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
        description: "The Nike Air Zoom Pegasus 39 is designed to help you reach new heights with its comfortable, intuitive design. A supportive sensation keeps your foot contained, while underfoot cushioning combines with double Zoom Air units.",
        tag: "Bestseller"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        category: "Sneakers",
        price: 190.00,
        image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1000&auto=format&fit=crop",
        description: "Serve up your best run ever. These shoes have a tailored fit for maximum comfort and an energy-returning BOOST midsole. The linear Energy Push system enhances midfoot and forefoot stiffness.",
        tag: "New"
    },
    {
        id: 3,
        name: "Classic Oxford Leather",
        category: "Formal",
        price: 155.00,
        image: "https://images.unsplash.com/photo-1614252232525-a14c3f71c4c9?q=80&w=1000&auto=format&fit=crop",
        description: "Step into sophistication with our Classic Oxford Leather shoes. Crafted from premium full-grain leather, featuring a sleek profile and a cushioned insole for all-day comfort at the office or formal events.",
        tag: "Premium"
    },
    {
        id: 4,
        name: "Timberland Premium Boot",
        category: "Boots",
        price: 210.00,
        image: "https://images.unsplash.com/photo-1608256246200-53e65329e3ed?q=80&w=1000&auto=format&fit=crop",
        description: "Our original waterproof boot was designed more than 40 years ago and remains a best-seller today, with tireless waterproof performance and instantly recognizable work-boot styling.",
        tag: "Classic"
    },
    {
        id: 5,
        name: "Puma RS-X3 Puzzle",
        category: "Sneakers",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop",
        description: "X marks extreme. Exaggerated. Remixed. RS-X takes things to a new level. The puzzle pack features a mix of bold colors and material mixes on a chunky silhouette.",
        tag: "Trending"
    },
    {
        id: 6,
        name: "New Balance Fresh Foam",
        category: "Running",
        price: 145.00,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1000&auto=format&fit=crop",
        description: "Experience plush comfort in the Fresh Foam X 1080v12. A signature Fresh Foam X midsole delivers ultra-cushioned, lightweight protection.",
        tag: ""
    }
];

// State
let cartCount = 0;

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartCountEl = document.querySelector('.cart-count');
const toast = document.getElementById('toast');
const navbar = document.getElementById('navbar');

// Render Products
function renderProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
            <div class="product-img-container" onclick="openModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title" title="${product.name}">${product.name}</h3>
                <div class="product-price-row">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="btn-buy" onclick="addToCart(event)" aria-label="Add to cart">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Add to Cart Logic
function addToCart(event) {
    if (event) {
        event.stopPropagation(); // Prevent modal from opening if clicked on card
    }
    
    // Update count
    cartCount++;
    cartCountEl.textContent = cartCount;
    
    // Animate cart icon
    const cartIcon = document.getElementById('cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);

    // Show toast
    showToast("Item added to cart!");
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Modal Logic
const modal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <div class="modal-img-col">
            <img src="${product.image}" alt="${product.name}" class="modal-img">
        </div>
        <div class="modal-info-col">
            <p class="product-category">${product.category}</p>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-price">$${product.price.toFixed(2)}</div>
            <p class="modal-desc">${product.description}</p>
            
            <div class="modal-sizes">
                <span class="size-title">Select Size (US)</span>
                <div class="size-options">
                    <button class="size-btn">8</button>
                    <button class="size-btn">9</button>
                    <button class="size-btn active">10</button>
                    <button class="size-btn">11</button>
                    <button class="size-btn">12</button>
                </div>
            </div>
            
            <button class="btn btn-primary" style="width: 100%" onclick="addToCartAndClose()">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Size selection logic in modal
    const sizeBtns = modalBody.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function addToCartAndClose() {
    addToCart();
    closeModalFunc();
}

function closeModalFunc() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeModal.addEventListener('click', closeModalFunc);

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunc();
    }
});

// Scroll Effects
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Contact Form Submit
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Message sent successfully!");
    e.target.reset();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
