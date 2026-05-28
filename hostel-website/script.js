// Login Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, this would be done via AJAX to backend)
            if (username === '' || password === '') {
                alert('Please fill in all fields');
                return;
            }
            
            // For demo purposes, we'll accept any non-empty credentials
            // In a real app, you would verify against a database or API
            alert('Login successful! Redirecting to dashboard...');
            
            // Simulate redirect to dashboard
            // In a real app, you would use window.location.href = 'dashboard.html';
            // But since we're in a file system, we'll just show a message
            // For this demo, we'll just pretend we're on dashboard
            // Actually redirect:
            window.location.href = 'dashboard.html';
        });
    }
    
    // Forgot Password Link (placeholder)
    const forgotLink = document.getElementById('forgotLink');
    if (forgotLink) {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Forgot password functionality would be implemented here. In a real app, this would send a reset link to your email.');
        });
    }
    
    // Dashboard Functionality
    const navLinks = document.querySelectorAll('.main-nav ul li a');
    const sections = document.querySelectorAll('.section');
    
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active class from all links and sections
                navLinks.forEach(l => l.classList.remove('active'));
                sections.forEach(section => section.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Show corresponding section
                const targetId = this.getAttribute('href');
                if (targetId && targetId !== '#') {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        targetSection.classList.add('active');
                    }
                }
            });
        });
        
        // Set first tab as active by default (if not already set)
        const firstLink = document.querySelector('.main-nav ul li a');
        if (firstLink && !firstLink.classList.contains('active')) {
            firstLink.click();
        }
    }
    
    // Leave Application Form
    const leaveForm = document.getElementById('leaveForm');
    if (leaveForm) {
        leaveForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const leaveType = document.getElementById('leaveType').value;
            const startDate = document.getElementById('startDate').value;
            const endDate = document.getElementById('endDate').value;
            const reason = document.getElementById('reason').value.trim();
            
            // Validation
            if (leaveType === '') {
                alert('Please select a leave type');
                return;
            }
            
            if (startDate === '' || endDate === '') {
                alert('Please select both start and end dates');
                return;
            }
            
            if (new Date(startDate) > new Date(endDate)) {
                alert('End date must be after start date');
                return;
            }
            
            if (reason === '') {
                alert('Please provide a reason for your leave');
                return;
            }
            
            // Simulate successful submission
            alert('Leave application submitted successfully!');
            
            // Reset form (except read-only fields)
            leaveForm.reset();
            // Re-set read-only fields
            document.getElementById('studentName').value = 'John Doe';
            document.getElementById('roomNumber').value = 'B101';
            
            // In a real app, you would add this to the history table via AJAX
        });
    }
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();
            
            // Simple validation
            if (name === '' || email === '' || subject === '' || message === '') {
                alert('Please fill in all fields');
                return;
            }
            
            // Simple email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Simulate successful submission
            alert('Your message has been sent successfully!');
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Logout Link
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                // In a real app, you would clear session/local storage
                alert('You have been logged out');
                window.location.href = 'index.html';
            }
        });
    }
    
    // Mobile menu toggle (if we had a hamburger menu, but we're using user profile dropdown)
    // We'll add a simple mobile menu for the nav if needed
    const createMobileMenu = () => {
        // Only add if screen is small and mobile menu doesn't exist
        if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
            const nav = document.querySelector('.main-nav');
            if (nav) {
                const menuToggle = document.createElement('div');
                menuToggle.className = 'mobile-menu-toggle';
                menuToggle.innerHTML = '☰';
                menuToggle.style.display = 'flex';
                menuToggle.style.alignItems = 'center';
                menuToggle.style.cursor = 'pointer';
                menuToggle.style.fontSize = '24px';
                
                // Insert before nav
                nav.parentElement.insertBefore(menuToggle, nav);
                
                // Add click event
                menuToggle.addEventListener('click', () => {
                    const ul = nav.querySelector('ul');
                    if (ul) {
                        ul.style.display = ul.style.display === 'flex' || ul.style.display === '' ? 'none' : 'flex';
                    }
                });
                
                // Hide ul initially on mobile
                const ul = nav.querySelector('ul');
                if (ul) {
                    ul.style.display = 'none';
                }
            }
        }
    };
    
    // Handle window resize
    window.addEventListener('resize', () => {
        // Remove mobile menu on large screens
        if (window.innerWidth > 768) {
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            if (mobileToggle) {
                mobileToggle.remove();
                const ul = document.querySelector('.main-nav ul');
                if (ul) {
                    ul.style.display = 'flex'; // Show menu on desktop
                }
            }
        } else {
            // Recreate mobile menu if needed
            createMobileMenu();
        }
    });
    
    // Initialize mobile menu on load
    createMobileMenu();
    
    // Smooth scroll for anchor links (if any)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Auto-hide alerts after some time (if we implemented alert elements)
    // Not implemented in this version but placeholder for future enhancement
    
    // Initialize current date for leave form (min date)
    const today = new Date().toISOString().split('T')[0];
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    if (startDateInput) {
        startDateInput.setAttribute('min', today);
    }
    if (endDateInput) {
        endDateInput.setAttribute('min', today);
    }
    
    // Update end date min when start date changes
    if (startDateInput && endDateInput) {
        startDateInput.addEventListener('change', function() {
            endDateInput.setAttribute('min', this.value);
            // If end date is before start date, reset it
            if (endDateInput.value && endDateInput.value < this.value) {
                endDateInput.value = '';
            }
        });
    }
    
    // Profile picture upload preview (if we had that feature)
    // Not implemented in current design but placeholder
    
    // Add tooltip functionality for helpful icons (if we added any)
    // Not implemented in current design
    
    // Initialize any charts or graphs (if we added statistics visualization)
    // Not implemented in current design
    
    // Add animation on scroll for elements
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card, .stat, .landmark, .emergency-item');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const viewportHeight = window.innerHeight;
            
            if (elementTop < viewportHeight * 0.8 && elementBottom > viewportHeight * 0.2) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.card, .stat, .landmark, .emergency-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Run animation on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Service worker registration for PWA capabilities (optional)
    // Not implemented in this version
    
    // Theme toggle (light/dark mode) - placeholder
    // Not implemented in current design but could be added
    
    // Language translation feature - placeholder
    // Not implemented in current design
    
    // Accessibility enhancements
    // Ensure all interactive elements have proper tabindex and aria labels
    document.querySelectorAll('button, [role="button"], input, select, textarea, a').forEach(el => {
        if (!el.hasAttribute('tabindex') && el.tabIndex === -1) {
            el.setAttribute('tabindex', '0');
        }
    });
    
    // Focus management for modals (if we added any)
    // Not implemented in current design
});

// Additional utility functions
function showNotification(message, type = 'info', duration = 3000) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.borderRadius = '8px';
    notification.style.color = '#fff';
    notification.style.fontWeight = '600';
    notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideIn 0.3s ease-out forwards';
    
    // Colors based on type
    const colors = {
        info: '#3498db',
        success: '#27ae60',
        warning: '#f39c12',
        error: '#e74c3c'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after duration
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.parentElement.removeChild(notification);
            }
        }, 300);
    }, duration);
}

// Add keyframes for notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);