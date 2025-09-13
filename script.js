// PM Internship AI Connect - JavaScript Functionality
// Author: AI Assistant
// Description: Handles all interactive functionality for the landing page

// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const studentCard = document.getElementById('student-card');
const companyCard = document.getElementById('company-card');

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize all application functionality
 */
function initializeApp() {
    setupMobileMenu();
    setupUserSelectionCards();
    setupSmoothScrolling();
    setupScrollEffects();
    setupAnimations();
    setupAccessibility();
}

/**
 * Setup mobile menu functionality
 */
function setupMobileMenu() {
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        
        // Close mobile menu when clicking on a link
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                closeMobileMenu();
            }
        });
    }
}

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('show');
        
        // Update button icon
        const icon = mobileMenuBtn.querySelector('svg');
        if (mobileMenu.classList.contains('hidden')) {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
        } else {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
        }
    }
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('show');
        
        // Reset button icon
        const icon = mobileMenuBtn.querySelector('svg');
        icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>';
    }
}

/**
 * Setup user selection card interactions
 */
function setupUserSelectionCards() {
    if (studentCard) {
        studentCard.addEventListener('click', handleStudentCardClick);
        studentCard.addEventListener('mouseenter', () => addCardHoverEffect(studentCard, 'primary-blue'));
        studentCard.addEventListener('mouseleave', () => removeCardHoverEffect(studentCard));
    }
    
    if (companyCard) {
        companyCard.addEventListener('click', handleCompanyCardClick);
        companyCard.addEventListener('mouseenter', () => addCardHoverEffect(companyCard, 'primary-green'));
        companyCard.addEventListener('mouseleave', () => removeCardHoverEffect(companyCard));
    }
}

/**
 * Handle student card click
 */
function handleStudentCardClick() {
    // Add visual feedback
    addCardClickEffect(studentCard, 'primary-blue');
    
    // Simulate loading state
    showLoadingState(studentCard, 'Finding internships...');
    
    // Here you would typically redirect to student registration/login
    setTimeout(() => {
        hideLoadingState(studentCard);
        showNotification('Student registration/login would open here', 'info');
    }, 1500);
}

/**
 * Handle company card click
 */
function handleCompanyCardClick() {
    // Add visual feedback
    addCardClickEffect(companyCard, 'primary-green');
    
    // Simulate loading state
    showLoadingState(companyCard, 'Loading opportunities...');
    
    // Here you would typically redirect to company registration/login
    setTimeout(() => {
        hideLoadingState(companyCard);
        showNotification('Company registration/login would open here', 'info');
    }, 1500);
}

/**
 * Add hover effect to card
 */
function addCardHoverEffect(card, colorClass) {
    card.classList.add(`hover:border-${colorClass}`);
}

/**
 * Remove hover effect from card
 */
function removeCardHoverEffect(card) {
    card.classList.remove('hover:border-primary-blue', 'hover:border-primary-green');
}

/**
 * Add click effect to card
 */
function addCardClickEffect(card, colorClass) {
    card.classList.add('ring-4', `ring-${colorClass}`, 'ring-opacity-50');
    setTimeout(() => {
        card.classList.remove('ring-4', `ring-${colorClass}`, 'ring-opacity-50');
    }, 300);
}

/**
 * Show loading state on card
 */
function showLoadingState(card, message) {
    const button = card.querySelector('button');
    const originalText = button.textContent;
    button.textContent = message;
    button.disabled = true;
    button.classList.add('loading');
    
    // Store original text for restoration
    button.dataset.originalText = originalText;
}

/**
 * Hide loading state on card
 */
function hideLoadingState(card) {
    const button = card.querySelector('button');
    button.textContent = button.dataset.originalText || 'Get Started';
    button.disabled = false;
    button.classList.remove('loading');
}

/**
 * Setup smooth scrolling for navigation links
 */
function setupSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

/**
 * Scroll to a specific section smoothly
 * @param {string} sectionId - ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = 80; // Account for fixed header
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

/**
 * Setup scroll-based effects
 */
function setupScrollEffects() {
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const nav = document.querySelector('nav');
        
        // Add background to navigation on scroll
        if (scrollTop > 100) {
            nav.classList.add('bg-white', 'bg-opacity-10', 'backdrop-blur-sm');
        } else {
            nav.classList.remove('bg-white', 'bg-opacity-10', 'backdrop-blur-sm');
        }
        
        // Hide/show navigation on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scrolling down
            nav.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

/**
 * Setup intersection observer for animations
 */
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.card-hover, .text-center, .grid > div');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

/**
 * Setup accessibility features
 */
function setupAccessibility() {
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    // Add focus management for mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMobileMenu();
            }
        });
    }
    
    // Add ARIA labels and roles
    if (mobileMenu) {
        mobileMenu.setAttribute('role', 'navigation');
        mobileMenu.setAttribute('aria-label', 'Mobile navigation menu');
    }
    
    // Add focus indicators
    const focusableElements = document.querySelectorAll('button, a, input, select, textarea');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.classList.add('ring-2', 'ring-accent-green', 'ring-opacity-50');
        });
        
        element.addEventListener('blur', function() {
            this.classList.remove('ring-2', 'ring-accent-green', 'ring-opacity-50');
        });
    });
}

/**
 * Show notification to user
 * @param {string} message - Notification message
 * @param {string} type - Notification type (info, success, warning, error)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm ${
        type === 'info' ? 'bg-blue-500 text-white' :
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-black' :
        'bg-red-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

/**
 * Utility function to debounce function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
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

/**
 * Utility function to throttle function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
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
    };
}

/**
 * Check if element is in viewport
 * @param {Element} element - Element to check
 * @returns {boolean} True if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Get scroll position
 * @returns {number} Current scroll position
 */
function getScrollPosition() {
    return window.pageYOffset || document.documentElement.scrollTop;
}

/**
 * Get window height
 * @returns {number} Window height
 */
function getWindowHeight() {
    return window.innerHeight || document.documentElement.clientHeight;
}

/**
 * Get window width
 * @returns {number} Window width
 */
function getWindowWidth() {
    return window.innerWidth || document.documentElement.clientWidth;
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.showNotification = showNotification;

// Features Page Specific Functions
/**
 * Initialize features page functionality
 */
function initializeFeaturesPage() {
    if (document.querySelector('.feature-card')) {
        setupFeatureCards();
        setupFeatureAnimations();
        setupFeatureFilters();
    }
}

/**
 * Setup feature card interactions
 */
function setupFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        // Add click effect
        card.addEventListener('click', function() {
            addCardClickEffect(this);
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.classList.add('animate');
        });
        
        // Add accessibility support
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Feature: ${this.querySelector('.feature-title').textContent}`);
        
        // Keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

/**
 * Add click effect to feature card
 */
function addCardClickEffect(card) {
    card.classList.add('ring-4', 'ring-primary-blue', 'ring-opacity-50');
    setTimeout(() => {
        card.classList.remove('ring-4', 'ring-primary-blue', 'ring-opacity-50');
    }, 300);
}

/**
 * Setup feature animations with intersection observer
 */
function setupFeatureAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add staggered animation for multiple cards
                const cards = entry.target.parentElement.querySelectorAll('.feature-card');
                cards.forEach((card, index) => {
                    if (card === entry.target) {
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 100);
                    }
                });
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        observer.observe(card);
    });
}

/**
 * Setup feature filtering functionality
 */
function setupFeatureFilters() {
    // Add filter buttons if they exist
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            filterFeatures(filter);
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

/**
 * Filter features based on category
 * @param {string} filter - Filter category
 */
function filterFeatures(filter) {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        if (filter === 'all' || card.classList.contains(filter)) {
            card.style.display = 'block';
            card.classList.add('animate');
        } else {
            card.style.display = 'none';
            card.classList.remove('animate');
        }
    });
}

/**
 * Setup section navigation
 */
function setupSectionNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active navigation
            updateActiveNavigation(this);
        });
    });
}

/**
 * Update active navigation state
 * @param {Element} activeLink - Currently active navigation link
 */
function updateActiveNavigation(activeLink) {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

/**
 * Setup mobile menu for features page
 */
function setupFeaturesMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            toggleFeaturesMobileMenu();
        });
        
        // Close menu when clicking on links
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', closeFeaturesMobileMenu);
        });
    }
}

/**
 * Toggle features mobile menu
 */
function toggleFeaturesMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('show');
        
        // Update button icon
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.className = 'fas fa-bars text-xl';
        } else {
            icon.className = 'fas fa-times text-xl';
        }
    }
}

/**
 * Close features mobile menu
 */
function closeFeaturesMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('show');
        
        // Reset button icon
        const icon = mobileMenuBtn.querySelector('i');
        icon.className = 'fas fa-bars text-xl';
    }
}

/**
 * Setup feature search functionality
 */
function setupFeatureSearch() {
    const searchInput = document.getElementById('feature-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const searchTerm = this.value.toLowerCase();
            searchFeatures(searchTerm);
        }, 300));
    }
}

/**
 * Search features based on search term
 * @param {string} searchTerm - Search term
 */
function searchFeatures(searchTerm) {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        const title = card.querySelector('.feature-title').textContent.toLowerCase();
        const description = card.querySelector('.feature-description').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
            card.classList.add('animate');
        } else {
            card.style.display = 'none';
            card.classList.remove('animate');
        }
    });
}

/**
 * Setup feature tooltips
 */
function setupFeatureTooltips() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        const title = card.querySelector('.feature-title').textContent;
        const description = card.querySelector('.feature-description').textContent;
        
        // Add tooltip attribute
        card.setAttribute('title', `${title}: ${description}`);
        
        // Add hover effect for tooltip
        card.addEventListener('mouseenter', function() {
            showTooltip(this, title, description);
        });
        
        card.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
}

/**
 * Show tooltip for feature card
 * @param {Element} element - Element to show tooltip for
 * @param {string} title - Tooltip title
 * @param {string} description - Tooltip description
 */
function showTooltip(element, title, description) {
    const tooltip = document.createElement('div');
    tooltip.className = 'feature-tooltip';
    tooltip.innerHTML = `
        <div class="bg-gray-800 text-white p-3 rounded-lg shadow-lg max-w-xs">
            <h4 class="font-semibold mb-1">${title}</h4>
            <p class="text-sm">${description}</p>
        </div>
    `;
    
    tooltip.style.cssText = `
        position: absolute;
        z-index: 1000;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    // Position tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    // Show tooltip
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
}

/**
 * Hide tooltip
 */
function hideTooltip() {
    const tooltip = document.querySelector('.feature-tooltip');
    if (tooltip) {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            tooltip.remove();
        }, 300);
    }
}

/**
 * Setup feature statistics
 */
function setupFeatureStatistics() {
    const stats = {
        studentFeatures: document.querySelectorAll('#student-features .feature-card').length,
        companyFeatures: document.querySelectorAll('#company-features .feature-card').length,
        futureFeatures: document.querySelectorAll('#future-features .feature-card').length
    };
    
    // Update statistics if elements exist
    const studentCount = document.getElementById('student-features-count');
    const companyCount = document.getElementById('company-features-count');
    const futureCount = document.getElementById('future-features-count');
    
    if (studentCount) studentCount.textContent = stats.studentFeatures;
    if (companyCount) companyCount.textContent = stats.companyFeatures;
    if (futureCount) futureCount.textContent = stats.futureFeatures;
}

// Enhanced initialization for features page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize base app functionality
    initializeApp();
    
    // Initialize features page specific functionality
    initializeFeaturesPage();
    setupSectionNavigation();
    setupFeaturesMobileMenu();
    setupFeatureSearch();
    setupFeatureTooltips();
    setupFeatureStatistics();
});

// Console log for debugging
console.log('PM Internship AI Connect - JavaScript loaded successfully');





let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        // At the top of the page
        navbar.classList.remove('hidden-nav');
        navbar.style.backgroundColor = 'white'; // solid background at top
        return;
    }

    if (currentScroll > lastScroll && !navbar.classList.contains('hidden-nav')) {
        // Scrolling down
        navbar.classList.add('hidden-nav');
        navbar.style.backgroundColor = 'transparent'; // hide background when scrolling down
    } else if (currentScroll < lastScroll && navbar.classList.contains('hidden-nav')) {
        // Scrolling up
        navbar.classList.remove('hidden-nav');
        navbar.style.backgroundColor = 'rgba(255,255,255,0.9)'; // slightly transparent background when scrolling up
    }

    lastScroll = currentScroll;
});

