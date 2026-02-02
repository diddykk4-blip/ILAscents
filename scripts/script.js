// --- Scroll Reveal Animation ---
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
// Trigger once on load
reveal();

// --- Navbar Transparency on Scroll ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Cart Logic (Simple) ---
let cartCount = 0;
const cartCountElement = document.getElementById('cart-count');

function addToCart(productName) {
    cartCount++;
    cartCountElement.innerText = cartCount;
    alert(`${productName} has been added to your cart.`);

    // Optional border pulse or effect on cart icon
    const cartLink = document.querySelector('.cart-link');
    cartLink.style.color = '#C5A059';
    setTimeout(() => {
        cartLink.style.color = 'inherit';
    }, 300);
}

// --- Parallax Effect for Royal Section ---
const royalSection = document.querySelector('.royal-section');
const massiveText = document.querySelector('.massive-text');

if (royalSection && massiveText) {
    window.addEventListener('scroll', () => {
        const sectionTop = royalSection.getBoundingClientRect().top;
        const scrollPosition = window.innerHeight - sectionTop;

        if (sectionTop < window.innerHeight && sectionTop > -window.innerHeight) {
            // Move text slightly slower than scroll
            massiveText.style.transform = `translateX(${-scrollPosition * 0.1}px) translate(-50%, -50%)`;
        }
    });
}

// --- Hero Animation ---
function initHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const frameCount = 40;
    const images = [];
    // Adjusted path relative to index.html (which runs this script)
    const imagePath = 'assets/ezgif/ezgif-frame-';

    // Load images
    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        // Pad number with leading zeros (e.g., 001, 010)
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `${imagePath}${frameNumber}.jpg`;
        img.onload = () => {
            loadedCount++;
        };
        images.push(img);
    }

    // Canvas sizing matches window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Animation Loop
    let currentFrameIndex = 0;
    // Control speed - 30fps is standard, or slower for "cinematic" feel. 
    // The source frames dictate the natural speed. Let's try to target ~24fps.
    let lastTime = 0;
    const fps = 18; // Smooth but slow-ish
    const interval = 1000 / fps;

    function render(time) {
        requestAnimationFrame(render);

        const delta = time - lastTime;
        if (delta < interval) return;

        lastTime = time - (delta % interval);

        const img = images[currentFrameIndex];

        // Draw only if image is loaded
        if (img && img.complete) {
            // "Cover" fit logic
            const w = canvas.width;
            const h = canvas.height;
            const imgW = img.width;
            const imgH = img.height;

            // Calculate scale to cover
            const scale = Math.max(w / imgW, h / imgH);
            const x = (w - imgW * scale) / 2;
            const y = (h - imgH * scale) / 2;

            // Optional: Apply the brightness filter here since we removed it from CSS
            // ctx.filter = 'brightness(0.4)'; // Handled by CSS now for performance

            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, x, y, imgW * scale, imgH * scale);

            // ctx.filter = 'none'; // Reset filter
        }

        // Advance frame
        currentFrameIndex = (currentFrameIndex + 1) % frameCount;
    }

    requestAnimationFrame(render);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initHeroAnimation);
