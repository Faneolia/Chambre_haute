// Script JavaScript pour La Chambre Haute de Prière

// Variables globales pour le système de paiement
let currentBookData = {};
let purchasedBooks = JSON.parse(localStorage.getItem('purchasedBooks') || '[]');

// Fonctions de gestion des livres
function downloadBook(url, bookName) {
    // Simulation du téléchargement d'un livre gratuit
    const link = document.createElement('a');
    link.href = url;
    link.download = bookName + '.pdf';
    link.click();
    
    // Notification de succès
    showNotification('Téléchargement commencé !', 'success');
}

function readOnline(url) {
    window.open(url, '_blank');
}

function previewBook(url) {
    window.open(url, '_blank');
}

function purchaseBook(bookId, bookName, price) {
    currentBookData = { bookId, bookName, price };
    
    // Vérifier si le livre a déjà été acheté
    if (purchasedBooks.includes(bookId)) {
        showNotification('Vous avez déjà acheté ce livre !', 'info');
        return;
    }
    
    // Remplir les détails du livre dans le modal
    document.getElementById('book-details').innerHTML = `
        <div class="bg-blue-50 p-4 rounded-lg">
            <h4 class="font-bold text-blue-900">${bookName}</h4>
            <p class="text-2xl font-bold text-blue-700">${price.toLocaleString()} CFA</p>
        </div>
    `;
    
    // Afficher le modal
    document.getElementById('payment-modal').classList.remove('hidden');
}

function closePaymentModal() {
    document.getElementById('payment-modal').classList.add('hidden');
    // Réinitialiser le formulaire
    document.getElementById('customer-name').value = '';
    document.getElementById('customer-email').value = '';
    document.getElementById('customer-phone').value = '';
}

function validateCustomerInfo() {
    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    
    if (!name || !email || !phone) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Veuillez entrer un email valide', 'error');
        return false;
    }
    
    return true;
}

function payWithMobileMoney() {
    if (!validateCustomerInfo()) return;
    
    // Simulation du paiement Mobile Money
    showNotification('Redirection vers le paiement Mobile Money...', 'info');
    
    setTimeout(() => {
        // Simulation de paiement réussi
        processSuccessfulPayment();
    }, 2000);
}

function payWithCard() {
    if (!validateCustomerInfo()) return;
    
    // Simulation du paiement par carte
    showNotification('Redirection vers le paiement sécurisé...', 'info');
    
    setTimeout(() => {
        // Simulation de paiement réussi
        processSuccessfulPayment();
    }, 2000);
}

function payWithPaypal() {
    if (!validateCustomerInfo()) return;
    
    // Simulation du paiement PayPal
    showNotification('Redirection vers PayPal...', 'info');
    
    setTimeout(() => {
        // Simulation de paiement réussi
        processSuccessfulPayment();
    }, 2000);
}

function processSuccessfulPayment() {
    // Ajouter le livre aux achats
    purchasedBooks.push(currentBookData.bookId);
    localStorage.setItem('purchasedBooks', JSON.stringify(purchasedBooks));
    
    // Fermer le modal
    closePaymentModal();
    
    // Afficher le bouton de téléchargement
    updateBookUI(currentBookData.bookId);
    
    // Notification de succès
    showNotification('Paiement réussi ! Vous pouvez maintenant télécharger votre livre.', 'success');
    
    // Envoyer l'email de confirmation (simulation)
    sendConfirmationEmail();
}

function updateBookUI(bookId) {
    const bookContainer = document.querySelector(`[data-book-id="${bookId}"]`);
    if (bookContainer) {
        const purchaseBtn = bookContainer.querySelector('.purchase-btn');
        const downloadBtn = bookContainer.querySelector('.download-btn');
        
        if (purchaseBtn && downloadBtn) {
            purchaseBtn.classList.add('hidden');
            downloadBtn.classList.remove('hidden');
        }
    }
}

function downloadPaidBook(bookId) {
    if (!purchasedBooks.includes(bookId)) {
        showNotification('Vous devez d\'abord acheter ce livre', 'error');
        return;
    }
    
    // Simulation du téléchargement
    const bookFiles = {
        'saint-esprit': 'La_Puissance_du_Saint_Esprit.pdf',
        '40-jours': '40_Jours_avec_Jesus.pdf'
    };
    
    const filename = bookFiles[bookId];
    if (filename) {
        const link = document.createElement('a');
        link.href = '#'; // En production, ce serait l'URL sécurisée du fichier
        link.download = filename;
        link.click();
        
        showNotification('Téléchargement commencé !', 'success');
    }
}

function sendConfirmationEmail() {
    // Simulation d'envoi d'email de confirmation
    console.log('Email de confirmation envoyé à:', document.getElementById('customer-email').value);
}

function showNotification(message, type = 'info') {
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    
    // Couleurs selon le type
    const colors = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        info: 'bg-blue-500 text-white',
        warning: 'bg-yellow-500 text-black'
    };
    
    notification.className += ' ' + colors[type];
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-2 text-lg">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Suppression automatique après 5 secondes
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Fonction d'initialisation des événements
function initializeEventListeners() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function () {
            const menu = document.getElementById('mobile-menu');
            if (menu) {
                menu.classList.toggle('hidden');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });

    // Fermer le modal en cliquant à l'extérieur
    const paymentModal = document.getElementById('payment-modal');
    if (paymentModal) {
        paymentModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closePaymentModal();
            }
        });
    }

    // Gestion du formulaire de newsletter
    const newsletterForm = document.querySelector('form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                showNotification('Merci pour votre abonnement ! Vous recevrez bientôt nos méditations.', 'success');
                this.reset();
            } else {
                showNotification('Veuillez entrer une adresse email valide', 'error');
            }
        });
    }
}

// Fonction d'initialisation au chargement de la page
function initializePage() {
    // Vérifier les livres déjà achetés et mettre à jour l'UI
    purchasedBooks.forEach(bookId => {
        updateBookUI(bookId);
    });
    
    // Initialiser les événements
    initializeEventListeners();
    
    // Ajouter les classes d'animation aux cartes
    const cards = document.querySelectorAll('.prayer-card, .bg-white.rounded-xl');
    cards.forEach((card, index) => {
        card.classList.add('card-hover');
        // Animation d'apparition progressive
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.6s ease';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        }, 100);
    });
}

// Fonctions utilitaires
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Gestion du scroll pour le header
function handleScroll() {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
}

// Fonction pour gérer la visibilité des éléments
function handleIntersection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}

// Initialisation de l'observateur d'intersection
function initializeIntersectionObserver() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        const animatedElements = document.querySelectorAll('.prayer-card, .bg-white.rounded-xl');
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    initializeIntersectionObserver();
});

window.addEventListener('scroll', throttle(handleScroll, 10));

// Gestion des erreurs JavaScript
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
    // Ne pas afficher d'erreur à l'utilisateur en production
});

// Fonction pour vérifier la connectivité
function checkConnectivity() {
    if (!navigator.onLine) {
        showNotification('Connexion internet requise pour certaines fonctionnalités', 'warning');
    }
}

window.addEventListener('online', () => {
    showNotification('Connexion rétablie', 'success');
});

window.addEventListener('offline', () => {
    showNotification('Connexion perdue', 'warning');
});

// Export des fonctions pour utilisation globale
window.downloadBook = downloadBook;
window.readOnline = readOnline;
window.previewBook = previewBook;
window.purchaseBook = purchaseBook;
window.closePaymentModal = closePaymentModal;
window.payWithMobileMoney = payWithMobileMoney;
window.payWithCard = payWithCard;
window.payWithPaypal = payWithPaypal;
window.downloadPaidBook = downloadPaidBook;