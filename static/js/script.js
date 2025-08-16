// ===== ADVANCED DUPLICATE MANAGER PRO - INTERACTIVE FEATURES =====

class DuplicateManagerPro {
    constructor() {
        this.init();
        this.initParticles();
        this.initLoadingScreen();
        this.initScrollEffects();
        this.initAnimations();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
            this.initNavbar();
            this.initDuplicateGroups();
            this.initCategoryFilters();
            this.initFormValidation();
            this.initTooltips();
            this.updateStatistics();
        });
    }

    // ===== PARTICLE SYSTEM =====
    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 50,
                        density: {
                            enable: true,
                            value_area: 800
                        }
                    },
                    color: {
                        value: ['#667eea', '#764ba2', '#f093fb']
                    },
                    shape: {
                        type: 'circle',
                        stroke: {
                            width: 0,
                            color: '#000000'
                        }
                    },
                    opacity: {
                        value: 0.3,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 1,
                            opacity_min: 0.1,
                            sync: false
                        }
                    },
                    size: {
                        value: 3,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 2,
                            size_min: 0.1,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: '#667eea',
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: 'none',
                        random: false,
                        straight: false,
                        out_mode: 'out',
                        bounce: false,
                        attract: {
                            enable: false,
                            rotateX: 600,
                            rotateY: 1200
                        }
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: {
                            enable: true,
                            mode: 'grab'
                        },
                        onclick: {
                            enable: true,
                            mode: 'push'
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: 140,
                            line_linked: {
                                opacity: 0.5
                            }
                        },
                        push: {
                            particles_nb: 4
                        }
                    }
                },
                retina_detect: true
            });
        }
    }

    // ===== LOADING SCREEN =====
    initLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadingScreen = document.getElementById('loadingScreen');
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 500);
                }
            }, 1000);
        });
    }

    // ===== NAVBAR EFFECTS =====
    initNavbar() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
        });
    }

    // ===== SCROLL EFFECTS =====
    initScrollEffects() {
        // Scroll to top button
        const scrollTopBtn = document.getElementById('scrollTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Intersection Observer for animations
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

        // Observe animated elements
        document.querySelectorAll('.glass-card, .category-card, .duplicate-group').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // ===== ANIMATIONS =====
    initAnimations() {
        // Stagger animations for elements
        this.staggerElements('.file-item', 100);
        this.staggerElements('.app-item', 50);
        this.staggerElements('.category-card', 150);
    }

    staggerElements(selector, delay) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.style.animationDelay = `${index * delay}ms`;
        });
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Form submission with loading state
        const scanForm = document.querySelector('.scan-form');
        if (scanForm) {
            scanForm.addEventListener('submit', (e) => {
                this.handleScanSubmit(e);
            });
        }

        // Duplicate form submission
        const duplicateForm = document.querySelector('.duplicates-form');
        if (duplicateForm) {
            duplicateForm.addEventListener('submit', (e) => {
                this.handleDuplicateSubmit(e);
            });
        }

        // File path copy functionality
        this.initFilePathCopy();



        // Keyboard shortcuts
        this.initKeyboardShortcuts();
    }

    // ===== DUPLICATE GROUPS =====
    initDuplicateGroups() {
        const groups = document.querySelectorAll('.duplicate-group');
        
        groups.forEach((group, index) => {
            const header = group.querySelector('.group-header');
            const content = group.querySelector('.group-content');
            const checkboxes = group.querySelectorAll('input[type="checkbox"]');
            const selectedCountEl = group.querySelector('.selected-count');

            // Add group controls
            this.addGroupControls(group);

            // Toggle group
            header.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    this.toggleGroup(group);
                }
            });

            // Update selection count
            checkboxes.forEach(checkbox => {
                checkbox.addEventListener('change', () => {
                    this.updateGroupSelection(group);
                    this.updateFormStats();
                });
            });

            // Auto-expand first group
            if (index === 0) {
                setTimeout(() => this.toggleGroup(group), 500);
            }
        });
    }

    addGroupControls(group) {
        const header = group.querySelector('.group-header');
        const controls = header.querySelector('.group-controls');
        
        if (!controls.querySelector('.group-buttons')) {
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'group-buttons';
            buttonContainer.innerHTML = `
                <button type="button" class="btn btn-sm btn-outline select-all-group" title="Select All">
                    <i class="fas fa-check-double"></i>
                </button>
                <button type="button" class="btn btn-sm btn-outline select-none-group" title="Select None">
                    <i class="fas fa-times"></i>
                </button>

            `;
            
            // Add event listeners
            const selectAllBtn = buttonContainer.querySelector('.select-all-group');
            const selectNoneBtn = buttonContainer.querySelector('.select-none-group');
            
            selectAllBtn.addEventListener('click', () => this.selectAllInGroup(group));
            selectNoneBtn.addEventListener('click', () => this.selectNoneInGroup(group));
            
            controls.appendChild(buttonContainer);
        }
    }

    toggleGroup(group) {
        const content = group.querySelector('.group-content');
        const isExpanded = group.classList.contains('expanded');
        
        if (isExpanded) {
            group.classList.remove('expanded');
            content.style.maxHeight = '0';
        } else {
            group.classList.add('expanded');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
        
        // Add ripple effect
        this.createRipple(group.querySelector('.group-header'));
    }

    selectAllInGroup(group) {
        const checkboxes = group.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = true;
            this.animateCheckbox(checkbox);
        });
        this.updateGroupSelection(group);
        this.updateFormStats();
    }

    selectNoneInGroup(group) {
        const checkboxes = group.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        this.updateGroupSelection(group);
        this.updateFormStats();
    }



    updateGroupSelection(group) {
        const checkboxes = group.querySelectorAll('input[type="checkbox"]');
        const selectedCount = group.querySelectorAll('input[type="checkbox"]:checked').length;
        const selectedCountEl = group.querySelector('.selected-count');
        
        if (selectedCountEl) {
            selectedCountEl.textContent = selectedCount;
            selectedCountEl.style.transform = 'scale(1.2)';
            setTimeout(() => {
                selectedCountEl.style.transform = 'scale(1)';
            }, 200);
        }
    }

    animateCheckbox(checkbox) {
        const checkmark = checkbox.parentElement.querySelector('.checkmark');
        checkmark.style.transform = 'scale(0.8)';
        setTimeout(() => {
            checkmark.style.transform = 'scale(1)';
        }, 100);
    }

    // ===== CATEGORY FILTERS =====
    initCategoryFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const categoryCards = document.querySelectorAll('.category-card');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter categories
                categoryCards.forEach(card => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                this.createRipple(btn);
            });
        });

        // Category card toggle
        categoryCards.forEach(card => {
            const header = card.querySelector('.category-header');
            const content = card.querySelector('.category-content');
            
            header.addEventListener('click', () => {
                card.classList.toggle('expanded');
                if (card.classList.contains('expanded')) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                } else {
                    content.style.maxHeight = '0';
                }
            });
        });
    }

    // ===== FORM HANDLING =====
    handleScanSubmit(e) {
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const progressContainer = document.getElementById('scanProgress');
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Show progress bar
        if (progressContainer) {
            progressContainer.style.display = 'block';
            this.simulateProgress();
        }
        
        // Update stats
        this.animateStatUpdate('scannedCount', Math.floor(Math.random() * 1000) + 500);
    }

    handleDuplicateSubmit(e) {
        const selectedFiles = document.querySelectorAll('input[name="files"]:checked');
        
        if (selectedFiles.length === 0) {
            e.preventDefault();
            this.showNotification('Please select at least one file to remove.', 'warning');
            return;
        }
        
        const confirmed = this.showConfirmModal(
            'Confirm Deletion',
            `Are you sure you want to remove ${selectedFiles.length} selected file(s)? This action cannot be undone.`
        );
        
        if (!confirmed) {
            e.preventDefault();
            return;
        }
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    simulateProgress() {
        const progressFill = document.querySelector('.progress-fill');
        const progressPercent = document.getElementById('progressPercent');
        const progressStatus = document.getElementById('progressStatus');
        
        const statuses = [
            'Scanning directories...',
            'Analyzing file contents...',
            'Computing hash values...',
            'Identifying duplicates...',
            'Categorizing applications...',
            'Finalizing results...'
        ];
        
        let progress = 0;
        let statusIndex = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressFill.style.width = progress + '%';
            progressPercent.textContent = Math.round(progress) + '%';
            
            if (statusIndex < statuses.length - 1 && progress > (statusIndex + 1) * 16.6) {
                statusIndex++;
                progressStatus.textContent = statuses[statusIndex];
            }
            
            if (progress >= 100) {
                clearInterval(interval);
                progressStatus.textContent = 'Scan complete!';
            }
        }, 200);
    }

    updateFormStats() {
        const selectedFiles = document.querySelectorAll('input[name="files"]:checked');
        const selectedCountEl = document.getElementById('selectedFilesCount');
        const spaceToFreeEl = document.getElementById('spaceToFree');
        const removeBtn = document.querySelector('.remove-btn');
        
        if (selectedCountEl) {
            this.animateNumber(selectedCountEl, selectedFiles.length);
        }
        
        if (spaceToFreeEl) {
            const spaceToFree = selectedFiles.length * 1.2; // Simulated
            this.animateNumber(spaceToFreeEl, spaceToFree, 'MB');
        }
        
        if (removeBtn) {
            removeBtn.disabled = selectedFiles.length === 0;
        }
    }

    // ===== FILE PATH COPY =====
    initFilePathCopy() {
        const filePaths = document.querySelectorAll('.file-path, .app-path');
        
        filePaths.forEach(pathElement => {
            pathElement.addEventListener('click', async () => {
                const text = pathElement.textContent.trim();
                
                try {
                    await navigator.clipboard.writeText(text);
                    this.showTooltip(pathElement, 'Copied!');
                    this.createRipple(pathElement);
                } catch (err) {
                    // Fallback for older browsers
                    this.fallbackCopy(text);
                    this.showTooltip(pathElement, 'Copied!');
                }
            });
        });
    }

    fallbackCopy(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }



    // ===== KEYBOARD SHORTCUTS =====
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+F: Focus search input
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                const searchInput = document.getElementById('directory');
                if (searchInput) searchInput.focus();
            }
            
            // Escape: Close modals/menus
            if (e.key === 'Escape') {
                // Handle escape key for future modals
            }
            
            // Ctrl+A: Select all duplicates
            if (e.ctrlKey && e.key === 'a' && document.activeElement.tagName !== 'INPUT') {
                e.preventDefault();
                document.querySelectorAll('.select-all-group').forEach(btn => btn.click());
            }
        });
    }

    // ===== TOOLTIPS =====
    initTooltips() {
        const tooltipElements = document.querySelectorAll('[title]');
        
        tooltipElements.forEach(el => {
            el.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.title);
                e.target.removeAttribute('title');
            });
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        
        setTimeout(() => {
            tooltip.style.opacity = '1';
            tooltip.style.transform = 'translateY(0)';
        }, 10);
        
        setTimeout(() => {
            tooltip.style.opacity = '0';
            tooltip.style.transform = 'translateY(-10px)';
            setTimeout(() => tooltip.remove(), 300);
        }, 2000);
    }

    // ===== NOTIFICATIONS =====
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Show animation
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Auto remove
        setTimeout(() => this.removeNotification(notification), 5000);
        
        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        return icons[type] || icons.info;
    }

    // ===== MODALS =====
    showConfirmModal(title, message) {
        return confirm(`${title}\n\n${message}`);
    }

    // ===== UTILITIES =====
    animateNumber(element, targetValue, suffix = '') {
        const startValue = parseInt(element.textContent) || 0;
        const duration = 500;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.round(startValue + (targetValue - startValue) * progress);
            
            element.textContent = current + (suffix ? ' ' + suffix : '');
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    animateStatUpdate(elementId, newValue) {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.animateNumber(element, newValue);
                element.style.transform = 'scale(1)';
            }, 200);
        }
    }

    createRipple(element) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    updateStatistics() {
        // Update navbar statistics
        const duplicateCount = document.querySelectorAll('.duplicate-group').length;
        const scannedCount = document.querySelectorAll('.file-item, .app-item').length;
        
        this.animateStatUpdate('duplicateCount', duplicateCount);
        this.animateStatUpdate('scannedCount', scannedCount);
    }

    // ===== FORM VALIDATION =====
    initFormValidation() {
        const directoryInput = document.getElementById('directory');
        
        if (directoryInput) {
            directoryInput.addEventListener('input', (e) => {
                this.validateDirectory(e.target);
            });
            
            directoryInput.addEventListener('blur', (e) => {
                this.validateDirectory(e.target);
            });
        }
    }

    validateDirectory(input) {
        const value = input.value.trim();
        const isValid = value.length > 0 && (
            value.match(/^[A-Za-z]:\\/) || // Windows path
            value.match(/^\//) || // Unix path
            value.match(/^\./) // Relative path
        );
        
        if (isValid) {
            input.classList.remove('invalid');
            input.classList.add('valid');
        } else if (value.length > 0) {
            input.classList.remove('valid');
            input.classList.add('invalid');
        } else {
            input.classList.remove('valid', 'invalid');
        }
    }
}

// ===== GLOBAL FUNCTIONS =====
function toggleGroup(header) {
    window.dupManager.toggleGroup(header.closest('.duplicate-group'));
}



// ===== CSS ADDITIONS FOR JAVASCRIPT FEATURES =====
const additionalStyles = `
.tooltip {
    position: absolute;
    z-index: 10000;
    background: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 0.8rem;
    opacity: 0;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    pointer-events: none;
    white-space: nowrap;
}

.notification {
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 10000;
    min-width: 300px;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    transform: translateX(400px);
    transition: transform 0.3s ease;
    backdrop-filter: blur(20px);
}

.notification.show {
    transform: translateX(0);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    color: white;
}

.notification.success {
    background: linear-gradient(135deg, rgba(40, 167, 69, 0.9) 0%, rgba(40, 167, 69, 0.7) 100%);
}

.notification.error {
    background: linear-gradient(135deg, rgba(220, 53, 69, 0.9) 0%, rgba(220, 53, 69, 0.7) 100%);
}

.notification.warning {
    background: linear-gradient(135deg, rgba(255, 193, 7, 0.9) 0%, rgba(255, 193, 7, 0.7) 100%);
}

.notification.info {
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.7) 100%);
}

.notification-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    opacity: 0.7;
    padding: 4px;
    margin-left: auto;
}

.notification-close:hover {
    opacity: 1;
}

.ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s linear;
    background-color: rgba(255, 255, 255, 0.3);
    pointer-events: none;
}

@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

.scan-input.valid {
    border-color: #28a745;
    box-shadow: 0 0 0 4px rgba(40, 167, 69, 0.1);
}

.scan-input.invalid {
    border-color: #dc3545;
    box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.1);
}



.group-buttons {
    display: flex;
    gap: 8px;
}

.group-buttons .btn {
    min-width: 36px;
    height: 36px;
    padding: 0;
    border-radius: 8px;
}
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize the application
window.dupManager = new DuplicateManagerPro();