// DOM Elements
const themeSwitch = document.getElementById('theme-switch');
const backToTopBtn = document.querySelector('.back-to-top');
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');
const filterButtons = document.querySelectorAll('.filter-btn');
const foodCards = document.querySelectorAll('.food-card');
const searchInput = document.getElementById('search-input');
const categoryCards = document.querySelectorAll('.category-card');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const viewMoreBtn = document.querySelector('.view-more-btn');
const voiceSearchBtn = document.querySelector('.voice-search');
const foodZoomButtons = document.querySelectorAll('.food-zoom');
const timerNumbers = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
};

// Theme Toggle - Fixed Version
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        themeSwitch.checked = true;
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        console.log('Dark mode loaded from localStorage');
    } else {
        themeSwitch.checked = false;
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        console.log('Light mode loaded');
    }
    
    // Add theme switch event listener
    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
            console.log('Switched to dark mode');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            console.log('Switched to light mode');
        }
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu && mobileToggle) {
                if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                    navMenu.classList.remove('active');
                    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    }
}

// Filter Food Items
function initializeFilters() {
    if (filterButtons.length > 0 && foodCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                const category = button.dataset.category;
                
                // Filter food cards
                foodCards.forEach(card => {
                    if (category === 'all' || card.dataset.category === category) {
                        card.style.display = 'block';
                        // Add animation
                        card.style.animation = 'fadeInUp 0.5s ease-out';
                        setTimeout(() => {
                            card.style.animation = '';
                        }, 500);
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Search Functionality
function initializeSearch() {
    if (searchInput && foodCards.length > 0) {
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            foodCards.forEach(card => {
                const foodName = card.querySelector('.food-name')?.textContent.toLowerCase() || '';
                const foodDesc = card.querySelector('.food-desc')?.textContent.toLowerCase() || '';
                
                if (foodName.includes(searchTerm) || foodDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.3s ease-out';
                    setTimeout(() => {
                        card.style.animation = '';
                    }, 300);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Category Card Click
function initializeCategoryCards() {
    if (categoryCards.length > 0) {
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.dataset.category;
                
                // Find and click corresponding filter button
                filterButtons.forEach(button => {
                    if (button.dataset.category === category) {
                        button.click();
                    }
                });
                
                // Scroll to menu section
                const menuSection = document.querySelector('#menu');
                if (menuSection) {
                    menuSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
                
                // Add visual feedback
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 300);
            });
        });
    }
}

// Add to Cart Animation
function initializeCartButtons() {
    if (addToCartButtons.length > 0) {
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Get food name
                const foodCard = button.closest('.food-card');
                if (!foodCard) return;
                
                const foodName = foodCard.querySelector('.food-name')?.textContent || 'Item';
                
                // Update cart count
                const cartCount = document.querySelector('.cart-count');
                if (cartCount) {
                    let count = parseInt(cartCount.textContent) || 0;
                    cartCount.textContent = count + 1;
                    
                    // Animation
                    cartCount.style.transform = 'scale(1.5)';
                    setTimeout(() => {
                        cartCount.style.transform = 'scale(1)';
                    }, 300);
                }
                
                // Show notification
                showNotification(`Added ${foodName} to cart!`);
                
                // Button feedback
                const originalHTML = button.innerHTML;
                const originalBackground = button.style.background;
                
                button.innerHTML = '<i class="fas fa-check"></i> Added';
                button.style.background = '#27ae60';
                
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.style.background = originalBackground;
                }, 2000);
            });
        });
    }
}

// View More Button
function initializeViewMore() {
    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            // Simulate loading more items
            const originalHTML = viewMoreBtn.innerHTML;
            viewMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            viewMoreBtn.disabled = true;
            
            setTimeout(() => {
                viewMoreBtn.innerHTML = originalHTML;
                viewMoreBtn.disabled = false;
                
                // Show notification
                showNotification('More items loaded!');
                
                // Add some dummy items (in real app, this would be an AJAX call)
                const foodGrid = document.querySelector('.food-grid');
                const firstCard = document.querySelector('.food-card');
                if (foodGrid && firstCard) {
                    const newItem = firstCard.cloneNode(true);
                    foodGrid.appendChild(newItem);
                    
                    // Reinitialize cart buttons for new items
                    initializeCartButtons();
                }
            }, 1500);
        });
    }
}

// Voice Search Simulation
function initializeVoiceSearch() {
    if (voiceSearchBtn && searchInput) {
        voiceSearchBtn.addEventListener('click', () => {
            // Show voice search indicator
            const originalHTML = voiceSearchBtn.innerHTML;
            const originalBackground = voiceSearchBtn.style.background;
            const originalColor = voiceSearchBtn.style.color;
            
            voiceSearchBtn.innerHTML = '<i class="fas fa-microphone-slash"></i>';
            voiceSearchBtn.style.background = '#e74c3c';
            voiceSearchBtn.style.color = 'white';
            
            // Simulate voice recognition
            setTimeout(() => {
                searchInput.value = 'Spicy Pizza';
                searchInput.dispatchEvent(new Event('input'));
                
                // Reset button
                setTimeout(() => {
                    voiceSearchBtn.innerHTML = originalHTML;
                    voiceSearchBtn.style.background = originalBackground;
                    voiceSearchBtn.style.color = originalColor;
                }, 1000);
            }, 2000);
        });
    }
}

// Food Zoom Effect
function initializeFoodZoom() {
    if (foodZoomButtons.length > 0) {
        foodZoomButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const foodCard = button.closest('.food-card');
                if (!foodCard) return;
                
                const imgElement = foodCard.querySelector('img');
                if (!imgElement) return;
                
                const imgSrc = imgElement.src;
                
                // Create modal
                const modal = document.createElement('div');
                modal.className = 'image-modal';
                modal.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.95);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease-out;
                `;
                
                modal.innerHTML = `
                    <div class="modal-content" style="position: relative;">
                        <img src="${imgSrc}" style="max-width: 90vw; max-height: 90vh; border-radius: 20px; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
                        <button class="modal-close-btn" style="position: absolute; top: 20px; right: 20px; background: #e74c3c; color: white; border: none; width: 50px; height: 50px; border-radius: 50%; font-size: 1.5rem; cursor: pointer; display: flex; align-items: center; justify-content: center;">×</button>
                    </div>
                `;
                
                document.body.appendChild(modal);
                document.body.style.overflow = 'hidden';
                
                // Close modal
                const closeBtn = modal.querySelector('.modal-close-btn');
                closeBtn.addEventListener('click', () => {
                    modal.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => {
                        modal.remove();
                        document.body.style.overflow = 'auto';
                    }, 300);
                });
                
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        modal.style.animation = 'fadeOut 0.3s ease-out';
                        setTimeout(() => {
                            modal.remove();
                            document.body.style.overflow = 'auto';
                        }, 300);
                    }
                });
                
                // Close with Escape key
                const handleEscape = (e) => {
                    if (e.key === 'Escape') {
                        modal.style.animation = 'fadeOut 0.3s ease-out';
                        setTimeout(() => {
                            modal.remove();
                            document.body.style.overflow = 'auto';
                            document.removeEventListener('keydown', handleEscape);
                        }, 300);
                    }
                };
                document.addEventListener('keydown', handleEscape);
            });
        });
    }
}

// Countdown Timer - Fixed Version
function initializeCountdownTimer() {
    // Check if timer elements exist
    if (!timerNumbers.days || !timerNumbers.hours || !timerNumbers.minutes || !timerNumbers.seconds) {
        console.log('Countdown timer elements not found');
        return;
    }
    
    function updateCountdown() {
        // Set target date to 3 days from now at 23:59:59
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 3);
        targetDate.setHours(23, 59, 59, 999);
        
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        // If timer expired
        if (distance < 0) {
            timerNumbers.days.textContent = '00';
            timerNumbers.hours.textContent = '00';
            timerNumbers.minutes.textContent = '00';
            timerNumbers.seconds.textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display
        timerNumbers.days.textContent = days.toString().padStart(2, '0');
        timerNumbers.hours.textContent = hours.toString().padStart(2, '0');
        timerNumbers.minutes.textContent = minutes.toString().padStart(2, '0');
        timerNumbers.seconds.textContent = seconds.toString().padStart(2, '0');
        
        // Add animation every second
        const timerBoxes = document.querySelectorAll('.timer-box');
        timerBoxes.forEach(box => {
            box.style.transform = 'scale(1.05)';
            setTimeout(() => {
                box.style.transform = 'scale(1)';
            }, 500);
        });
    }
    
    // Initial call
    updateCountdown();
    
    // Update every second
    setInterval(updateCountdown, 1000);
    
    console.log('Countdown timer initialized');
}

// Back to Top Button
function initializeBackToTop() {
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Button animation
            backToTopBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                backToTopBtn.style.transform = 'scale(1)';
            }, 300);
        });
    }
}

// **FIXED: Parallax Effect - Offer Section Excluded**
function initializeParallax() {
    // Only apply parallax to hero section, NOT offer section
    const parallaxSections = document.querySelectorAll('.parallax-section:not(.offer-section)');
    
    if (parallaxSections.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxSections.forEach(element => {
                // Skip offer section
                if (element.classList.contains('offer-section')) {
                    element.style.transform = 'translateY(0)';
                    return;
                }
                
                const speed = element.dataset.speed || 0.3;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification-toast');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    
    // Set icon based on type
    let icon = 'check-circle';
    let background = 'linear-gradient(135deg, var(--primary-spicy), var(--secondary-spicy))';
    
    if (type === 'error') {
        icon = 'exclamation-circle';
        background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    } else if (type === 'warning') {
        icon = 'exclamation-triangle';
        background = 'linear-gradient(135deg, #f39c12, #e67e22)';
    } else if (type === 'info') {
        icon = 'info-circle';
        background = 'linear-gradient(135deg, #3498db, #2980b9)';
    }
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${background};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 1001;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        max-width: 350px;
        animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-out 2.7s;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);
}

// Initialize animations CSS
function initializeAnimations() {
    // Check if animation styles already exist
    if (!document.querySelector('#animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes float {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-20px);
                }
            }
            
            @keyframes pulse {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.05);
                }
            }
            
            @keyframes progressLine {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
            
            .image-modal {
                animation: fadeIn 0.3s ease-out !important;
            }
            
            .notification-toast {
                animation: slideInRight 0.3s ease-out, fadeOut 0.3s ease-out 2.7s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Add hover effects to category cards
function initializeCategoryHover() {
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'rotate(15deg) scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
}

// Keyboard shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + F to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
        
        // Escape to clear search
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            if (searchInput) {
                searchInput.dispatchEvent(new Event('input'));
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            const modal = document.querySelector('.image-modal');
            if (modal) {
                modal.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    modal.remove();
                    document.body.style.overflow = 'auto';
                }, 300);
            }
            
            const notification = document.querySelector('.notification-toast');
            if (notification) {
                notification.remove();
            }
        }
    });
}

// Focus states for accessibility
function initializeFocusStates() {
    document.addEventListener('focusin', (e) => {
        if (e.target.matches('button, a, input, textarea, select')) {
            e.target.style.outline = '2px solid var(--primary-spicy)';
            e.target.style.outlineOffset = '2px';
        }
    });

    document.addEventListener('focusout', (e) => {
        if (e.target.matches('button, a, input, textarea, select')) {
            e.target.style.outline = '';
        }
    });
}

// **FIXED: Ensure Offer Section stays in place**
function fixOfferSectionPosition() {
    const offerSection = document.querySelector('.offer-section');
    if (offerSection) {
        // Prevent any transform from parallax
        offerSection.style.transform = 'translateY(0) !important';
        offerSection.style.position = 'relative';
        offerSection.style.top = '0';
        offerSection.style.zIndex = '1';
        
        // Remove parallax class if it exists
        offerSection.classList.remove('parallax-section');
        
        console.log('Offer section position fixed');
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing scripts...');
    
    // First, fix offer section position
    fixOfferSectionPosition();
    
    // Then initialize all other components
    initializeTheme();
    initializeMobileMenu();
    initializeFilters();
    initializeSearch();
    initializeCategoryCards();
    initializeCartButtons();
    initializeViewMore();
    initializeVoiceSearch();
    initializeFoodZoom();
    initializeCountdownTimer();
    initializeBackToTop();
    initializeParallax(); // This now excludes offer section
    initializeAnimations();
    initializeCategoryHover();
    initializeKeyboardShortcuts();
    initializeFocusStates();
    
    // Trigger filter to show all items
    const allFilterBtn = document.querySelector('.filter-btn[data-category="all"]');
    if (allFilterBtn) {
        allFilterBtn.click();
    }
    
    // Add floating animation to hero image
    const floatingFood = document.querySelector('.floating-food');
    if (floatingFood) {
        floatingFood.style.animation = 'float 6s ease-in-out infinite';
    }
    
    console.log('All scripts initialized successfully!');
});

// For backward compatibility with older browsers
if (window.addEventListener) {
    window.addEventListener('load', function() {
        // Double check offer section position after everything loads
        setTimeout(() => {
            const offerSection = document.querySelector('.offer-section');
            if (offerSection) {
                offerSection.style.transform = 'translateY(0)';
                offerSection.style.position = 'relative';
                offerSection.style.top = '0';
            }
        }, 100);
    });
}