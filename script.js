const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        
        this.style.transform = 'scale(0.95)';
        this.textContent = 'Added!';
        this.style.background = '#28a745';
        this.style.borderColor = '#28a745';
        this.style.color = 'white';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.textContent = 'Add to Cart';
            this.style.background = 'transparent';
            this.style.borderColor = '#8b4513';
            this.style.color = '#8b4513';
        }, 1500);
        
        showNotification(`${productName} added to cart!`);
    });
});

document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    if (email) {
        showNotification('Thank you for subscribing!');
        this.querySelector('input[type="email"]').value = '';
    }
});

function showNotification(message) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .section-title');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

document.querySelector('.search-icon').addEventListener('click', () => {
    const searchTerm = prompt('What are you looking for?');
    if (searchTerm) {
        showNotification(`Searching for "${searchTerm}"...`);
    }
});

document.querySelector('.cart-icon').addEventListener('click', () => {
    showNotification('Cart functionality coming soon!');
});

document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const img = this.querySelector('img');
        img.style.transform = 'scale(1.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        const img = this.querySelector('img');
        img.style.transform = 'scale(1)';
    });
});

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

class ProductCarousel {
    constructor() {
        this.track = document.querySelector('.carousel-track');
        this.cards = document.querySelectorAll('.product-card');
        this.prevBtn = document.querySelector('.carousel-prev');
        this.nextBtn = document.querySelector('.carousel-next');
        this.dots = document.querySelectorAll('.dot');
        this.currentIndex = 0;
        this.cardsToShow = 3;
        this.cardWidth = 370;
        
        this.init();
    }
    
    init() {
        this.updateCardsToShow();
        this.bindEvents();
        this.updateCarousel();
        this.startAutoPlay();
    }
    
    updateCardsToShow() {
        if (window.innerWidth <= 768) {
            this.cardsToShow = 1;
        } else if (window.innerWidth <= 1024) {
            this.cardsToShow = 2;
        } else {
            this.cardsToShow = 3;
        }
    }
    
    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        window.addEventListener('resize', () => {
            this.updateCardsToShow();
            this.updateCarousel();
        });
    }
    
    prevSlide() {
        this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.getMaxIndex();
        this.updateCarousel();
    }
    
    nextSlide() {
        this.currentIndex = this.currentIndex < this.getMaxIndex() ? this.currentIndex + 1 : 0;
        this.updateCarousel();
    }
    
    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }
    
    getMaxIndex() {
        return Math.max(0, Math.ceil(this.cards.length / this.cardsToShow) - 1);
    }
    
    updateCarousel() {
        const slideWidth = 370;
        const translateX = -this.currentIndex * slideWidth * 3;
        this.track.style.transform = `translateX(${translateX}px)`;
        
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }
    
    startAutoPlay() {
        setInterval(() => {
            this.nextSlide();
        }, 4000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    
    new ProductCarousel();
    
    setTimeout(() => {
        document.querySelector('.cta-button').addEventListener('click', () => {
            showNotification('Request a Quote form coming soon!');
        });
        document.querySelector('.cta-button.secondary').addEventListener('click', () => {
            showNotification('Portfolio section coming soon!');
        });
    }, 100);
    
    const style = document.createElement('style');
    style.textContent = `
        .hero::before {
            background-image: var(--bg-image);
        }
        .hero-title, .hero-subtitle {
            transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .hero-title.fade-out {
            opacity: 0;
            transform: translateY(-20px);
        }
        .hero-subtitle.fade-out {
            opacity: 0;
            transform: translateY(20px);
        }
        @media (max-width: 768px) {
            .nav-menu.active {
                display: flex;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(15px);
                flex-direction: column;
                padding: 1rem;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }
            .nav-menu.active a {
                color: #333 !important;
                margin-bottom: 0.5rem;
            }
            .hero-buttons {
                flex-direction: column;
                align-items: center;
            }
            .cta-button {
                width: 200px;
            }
        }
    `;
    document.head.appendChild(style);
});