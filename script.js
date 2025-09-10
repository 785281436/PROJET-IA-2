// Gestion du thème
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = document.querySelector('.theme-icon');
        this.body = document.body;
        
        this.init();
    }

    init() {
        this.applyTheme();
        this.setupEventListeners();
    }

    applyTheme() {
        this.body.setAttribute('data-theme', this.currentTheme);
        this.updateThemeIcon();
        this.addTransitionClass();
    }

    updateThemeIcon() {
        this.themeIcon.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
    }

    addTransitionClass() {
        this.body.classList.add('theme-transition');
        setTimeout(() => {
            this.body.classList.remove('theme-transition');
        }, 500);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.currentTheme);
        this.applyTheme();
    }

    setupEventListeners() {
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
}

// Gestion des animations
class AnimationManager {
    constructor() {
        this.productCards = document.querySelectorAll('.product-card');
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupHoverAnimations();
        this.setupButtonAnimations();
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, this.observerOptions);

        this.productCards.forEach(card => {
            card.style.animationPlayState = 'paused';
            observer.observe(card);
        });
    }

    setupHoverAnimations() {
        this.productCards.forEach(card => {
            const image = card.querySelector('.product-image img');
            const overlay = card.querySelector('.product-overlay');
            const viewDetailsBtn = card.querySelector('.view-details');
            const addToCartBtn = card.querySelector('.add-to-cart');

            // Animation d'entrée au survol
            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card, image, overlay, viewDetailsBtn, addToCartBtn);
            });

            // Animation de sortie
            card.addEventListener('mouseleave', () => {
                this.animateCardLeave(card, image, overlay, viewDetailsBtn, addToCartBtn);
            });
        });
    }

    animateCardHover(card, image, overlay, viewDetailsBtn, addToCartBtn) {
        // Animation de la carte
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';

        // Animation de l'image
        image.style.transform = 'scale(1.1)';

        // Animation de l'overlay
        overlay.style.opacity = '1';

        // Animation du bouton "Voir détails"
        viewDetailsBtn.style.transform = 'translateY(0)';
        viewDetailsBtn.style.opacity = '1';

        // Animation du bouton "Ajouter au panier"
        addToCartBtn.style.transform = 'translateY(-2px)';
    }

    animateCardLeave(card, image, overlay, viewDetailsBtn, addToCartBtn) {
        // Reset des animations
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';

        image.style.transform = 'scale(1)';

        overlay.style.opacity = '0';

        viewDetailsBtn.style.transform = 'translateY(20px)';
        viewDetailsBtn.style.opacity = '0';

        addToCartBtn.style.transform = 'translateY(0)';
    }

    setupButtonAnimations() {
        // Animation des boutons "Ajouter au panier"
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.animateButtonClick(e.target);
                this.showAddToCartMessage();
            });
        });

        // Animation des boutons "Voir détails"
        const viewDetailsButtons = document.querySelectorAll('.view-details');
        
        viewDetailsButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                this.animateButtonClick(e.target);
                this.showProductDetails(e.target);
            });
        });
    }

    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        button.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }

    showAddToCartMessage() {
        // Créer une notification temporaire
        const notification = document.createElement('div');
        notification.textContent = 'Produit ajouté au panier !';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: var(--shadow-hover);
            z-index: 1000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animation d'entrée
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 10);

        // Suppression après 3 secondes
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    showProductDetails(button) {
        const card = button.closest('.product-card');
        const productTitle = card.querySelector('.product-title').textContent;
        
        // Créer une modal simple
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: var(--surface-color);
            padding: 2rem;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            transform: scale(0.8);
            transition: transform 0.3s ease;
        `;

        modalContent.innerHTML = `
            <h2 style="margin-bottom: 1rem; color: var(--text-color);">${productTitle}</h2>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">
                Détails du produit en cours de chargement...
            </p>
            <button id="closeModal" style="
                background: var(--primary-color);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
            ">Fermer</button>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Animation d'entrée
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);

        // Fermeture de la modal
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.8)';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };

        modalContent.querySelector('#closeModal').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
}

// Gestion des effets de particules
class ParticleEffect {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.init();
    }

    init() {
        this.createCanvas();
        this.setupEventListeners();
        this.animate();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        `;
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // Créer des particules au clic
        document.addEventListener('click', (e) => {
            this.createParticles(e.clientX, e.clientY);
        });
    }

    createParticles(x, y) {
        for (let i = 0; i < 10; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                life: 1,
                decay: Math.random() * 0.02 + 0.01,
                size: Math.random() * 3 + 1,
                color: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
                return;
            }
            
            this.ctx.save();
            this.ctx.globalAlpha = particle.life;
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser les gestionnaires
    new ThemeManager();
    new AnimationManager();
    new ParticleEffect();
    
    // Animation d'entrée de la page
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Gestion des erreurs
window.addEventListener('error', (e) => {
    console.error('Erreur dans l\'application:', e.error);
});

// Gestion du redimensionnement
window.addEventListener('resize', () => {
    // Recalculer les animations si nécessaire
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.style.animationPlayState = 'running';
    });
});
