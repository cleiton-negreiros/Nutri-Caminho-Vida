// Enhanced Modern JavaScript with Advanced Effects

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const leadForm = document.getElementById('leadForm');
const loadingModal = document.getElementById('loadingModal');
const successModal = document.getElementById('successModal');
const errorModal = document.getElementById('errorModal');
const errorMessage = document.getElementById('errorMessage');

// Mobile Navigation with modern animation
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    hamburger.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
});

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Enhanced smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            // Add scroll animation class
            document.body.classList.add('scrolling');
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            setTimeout(() => document.body.classList.remove('scrolling'), 1000);
        }
    });
});

// Enhanced header scroll effect with backdrop blur
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        header.classList.add('scrolled');
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
        header.style.boxShadow = 'none';
        header.classList.remove('scrolled');
    }
    
// Update scroll progress
    updateScrollProgress();
});

// Modern Functions and Features

// Scroll Progress Indicator
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);
    }
    
    progressBar.style.width = scrollPercent + '%';
}

// Modern notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => hideNotification(notification), 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        hideNotification(notification);
    });
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Floating Action Card
function showFloatingCard() {
    if (document.querySelector('.floating-card')) return;
    
    const floatingCard = document.createElement('div');
    floatingCard.className = 'floating-card';
    floatingCard.innerHTML = `
        <h4>💝 Oferta Especial!</h4>
        <p>Não perca a oportunidade de transformar sua vida com nossa consultoria personalizada.</p>
        <a href="https://go.hotmart.com/Y95708139K?dp=1" class="btn">
            <i class="fas fa-gift"></i> Quero Aproveitar
        </a>
    `;
    
    document.body.appendChild(floatingCard);
    
    setTimeout(() => floatingCard.classList.add('show'), 500);
    
    // Auto hide after 10 seconds
    setTimeout(() => {
        floatingCard.classList.remove('show');
        setTimeout(() => {
            if (floatingCard.parentNode) {
                floatingCard.parentNode.removeChild(floatingCard);
            }
        }, 500);
    }, 10000);
}

// Scroll to Top Button
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.setAttribute('aria-label', 'Voltar ao topo');
    document.body.appendChild(scrollBtn);
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
}

// Particle System
function createParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    document.body.appendChild(particleContainer);
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particleContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 20000);
    }
    
    // Create particles periodically
    setInterval(createParticle, 3000);
}

// Initialize all modern features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌟 Carregando recursos modernos...');
    
    // Initialize modern features
    createScrollToTopButton();
    createParticleSystem();
    
    // Observe all elements with animation classes
    document.querySelectorAll('.fade-in-up, .fade-in-scale, .slide-in-left, .slide-in-right, .card, .btn').forEach(el => {
        observer.observe(el);
    });
    
    // Show floating card after 30 seconds
    setTimeout(showFloatingCard, 30000);
    
    // Typewriter effect for hero title
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => typeWriter(heroTitle, originalText, 30), 1000);
    }
    
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Performance monitoring
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            // Preload critical resources
            const criticalImages = [
                '/images/perfil nutri.jpg',
                '/images/caminho vida.jpg'
            ];
            
            criticalImages.forEach(src => {
                const img = new Image();
                img.src = src;
            });
        });
    }
    
    console.log('✨ Website moderno carregado com sucesso! ✨');
});

// Typewriter effect for hero title
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Phone number formatting
const phoneInput = document.getElementById('telefone');
phoneInput?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        if (value.length < 14) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
    }
    
    e.target.value = value;
});

// Form validation
function validateForm(formData) {
    const errors = [];
    
    if (!formData.get('nome') || formData.get('nome').trim().length < 2) {
        errors.push('Nome deve ter pelo menos 2 caracteres');
    }
    
    const email = formData.get('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('E-mail inválido');
    }
    
    const telefone = formData.get('telefone');
    const phoneRegex = /\(\d{2}\)\s\d{4,5}-\d{4}/;
    if (!telefone || !phoneRegex.test(telefone)) {
        errors.push('Telefone inválido. Use o formato (11) 99999-9999');
    }
    
    return errors;
}

// Enhanced Form submission with modern notifications
leadForm?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return;
    }
    
    // Add loading state to submit button
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('/submit-lead', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('Cadastro realizado com sucesso! 🎉 Você será redirecionada em breve.', 'success');
            
            // Clear form
            this.reset();
            
            // Redirect after 3 seconds
            setTimeout(() => {
                window.location.href = 'https://go.hotmart.com/Y95708139K?dp=1';
            }, 3000);
        } else {
            showNotification('Erro ao enviar cadastro. Tente novamente. 😔', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showNotification('Erro de conexão. Verifique sua internet e tente novamente. 🌐', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});
    
    try {
        const response = await fetch('/api/leads', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: formData.get('nome'),
                email: formData.get('email'),
                telefone: formData.get('telefone'),
                interesse: formData.get('interesse') || 'Não informado'
            })
        });
        
        const result = await response.json();
        
        closeModal('loadingModal');
        
        if (response.ok) {
            showModal('successModal');
            leadForm.reset();
            
            // Track conversion (Google Analytics, Facebook Pixel, etc.)
            trackConversion('lead_form_submit');
            
            // Redirecionar para Hotmart após 3 segundos
            setTimeout(() => {
                window.open('https://go.hotmart.com/Y95708139K?dp=1', '_blank');
                closeModal('successModal');
            }, 3000);
        } else {
            showError(result.message || 'Erro ao enviar formulário');
        }
    } catch (error) {
        console.error('Erro:', error);
        closeModal('loadingModal');
        showError('Erro de conexão. Verifique sua internet e tente novamente.');
    }
});

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    showModal('errorModal');
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.pilar, .depoimento, .contato-item').forEach(el => {
    observer.observe(el);
});

// WhatsApp floating button (optional)
function createWhatsAppButton() {
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = 'https://wa.me/5511999999999?text=Olá! Vi o site Caminho Vida e gostaria de saber mais sobre o método.';
    whatsappBtn.target = '_blank';
    whatsappBtn.className = 'whatsapp-float';
    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    
    const style = document.createElement('style');
    style.textContent = `
        .whatsapp-float {
            position: fixed;
            width: 60px;
            height: 60px;
            bottom: 20px;
            right: 20px;
            background-color: #25D366;
            color: white;
            border-radius: 50%;
            text-align: center;
            font-size: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
        }
        
        .whatsapp-float:hover {
            transform: scale(1.1);
            background-color: #128C7E;
            color: white;
            text-decoration: none;
        }
        
        .whatsapp-float i {
            margin: 0;
        }
        
        @media (max-width: 768px) {
            .whatsapp-float {
                width: 50px;
                height: 50px;
                font-size: 24px;
                bottom: 15px;
                right: 15px;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(whatsappBtn);
}

// Initialize WhatsApp button
createWhatsAppButton();

// Conversion tracking function
function trackConversion(eventName, data = {}) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
            event_category: 'Lead Generation',
            event_label: 'Form Submit',
            ...data
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', data);
    }
    
    // Google Ads Conversion
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL'
        });
    }
    
    console.log('Conversion tracked:', eventName, data);
}

// SEO and Performance optimizations
document.addEventListener('DOMContentLoaded', function() {
    // Lazy load images
    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Preload critical resources
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.as = 'style';
    preloadLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(preloadLink);
});

// Error handling for images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuJmFncmF2ZTtvIGVuY29udHJhZGE8L3RleHQ+Cjwvc3ZnPg==';
        this.alt = 'Imagem não encontrada';
    });
});

// Page load performance
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`Página carregada em ${Math.round(loadTime)}ms`);
    
    // Track page load time
    if (typeof gtag !== 'undefined') {
        gtag('event', 'timing_complete', {
            name: 'load',
            value: Math.round(loadTime)
        });
    }
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // ESC key closes modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal[style*="block"]');
        if (openModal) {
            openModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Add loading states to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.type === 'submit') {
            this.style.opacity = '0.7';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.pointerEvents = 'auto';
            }, 2000);
        }
    });
});
