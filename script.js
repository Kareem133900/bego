// Script.js - Main JavaScript File

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded');
    
    try {
        AOS.init({
            duration: 1000,
            once: false,
            mirror: true
        });
    } catch (e) {
        console.warn('AOS not available');
    }

    console.log('Initializing navigation...');
    initializeNavigation();
    console.log('Initializing hamburger...');
    initializeHamburger();
    
    // Only load data if elements exist on this page
    if (document.getElementById('modelsGrid') || document.getElementById('modelsPreview')) {
        loadModelsData();
    }
    
    if (document.getElementById('servicesGrid')) {
        loadServicesData();
    }
    
    if (document.getElementById('contactForm')) {
        initializeForm();
    }
    
    console.log('Initialization complete');
});

// ============================================
// NAVIGATION & HAMBURGER
// ============================================

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.getElementById('hamburger');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            // Close mobile menu when link is clicked
            if (navMenu && hamburger) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

function initializeHamburger() {
    console.log('initializeHamburger() called');
    
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.getElementById('navOverlay');

    console.log('Hamburger element:', hamburger);
    console.log('Nav menu element:', navMenu);
    console.log('Nav overlay element:', navOverlay);

    if (!hamburger) {
        console.error('Hamburger button not found!');
        return;
    }
    
    if (!navMenu) {
        console.error('Nav menu not found!');
        return;
    }

    // ensure initial accessibility state
    hamburger.setAttribute('aria-expanded', 'false');
    console.log('Adding click listener to hamburger');

    hamburger.addEventListener('click', (e) => {
        console.log('Hamburger clicked');
        e.stopPropagation();
        const opened = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        if (navOverlay) navOverlay.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', opened ? 'true' : 'false');
        console.log('Menu opened:', opened);
    });

    // Close menu when clicking on overlay
    if (navOverlay) {
        navOverlay.addEventListener('click', () => {
            console.log('Overlay clicked');
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            if (navOverlay) navOverlay.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    }

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            console.log('Nav link clicked');
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            if (navOverlay) navOverlay.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu on window resize if screen is large
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            if (navOverlay) navOverlay.classList.remove('active');
        }
    });
    
    console.log('Hamburger initialization complete');
}

// ============================================
// MODELS PAGE
// ============================================

function loadModelsData() {
    const modelsGrid = document.getElementById('modelsGrid');
    const modelsPreview = document.getElementById('modelsPreview');

    if (modelsGrid) {
        renderModels(carsData, modelsGrid);
        setupFilters();
    }

    if (modelsPreview) {
        // Show first 3 models as preview
        renderModels(carsData.slice(0, 3), modelsPreview);
    }
}

function renderModels(models, container) {
    if (!container) return;
    
    container.innerHTML = models.map(car => `
        <div class="model-card" data-category="${car.category}">
            <div class="model-image" style="background: url('${car.image}') center/cover no-repeat; ${car.image ? '' : 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center;'}">
                ${car.image ? '' : '<i class="fas fa-car"></i>'}
            </div>
            <div class="model-body">
                <p class="model-category">${car.category}</p>
                <h3 class="model-name">${car.name}</h3>
                <p style="color: #666; margin-bottom: 15px;">${car.description}</p>
                <div class="model-price">${car.price} جنيه مصري</div>
                <div class="model-specs">
                    <span><i class="fas fa-fire"></i> ${car.specs.hp}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.specs.accel}</span>
                    <span><i class="fas fa-cog"></i> ${car.specs.engine}</span>
                    <span><i class="fas fa-leaf"></i> ${car.specs.fuel}</span>
                </div>
                <div class="model-footer">
                    <button class="model-footer button btn-view" onclick="showModelDetails(${car.id})">
                        <i class="fas fa-eye"></i> عرض
                    </button>
                    <button class="btn-compare" onclick="addToCompare(${car.id})">
                        <i class="fas fa-exchange-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            const modelsGrid = document.getElementById('modelsGrid');
            
            if (filter === 'all') {
                renderModels(carsData, modelsGrid);
            } else {
                const filteredModels = carsData.filter(car => car.category === filter);
                renderModels(filteredModels, modelsGrid);
            }
        });
    });
}

function showModelDetails(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    const modalBody = document.getElementById('modalBody');
    const modal = document.getElementById('modelModal');

    // معرض الصور
    const images = car.images || [car.image];
    const imagesHTML = images.map((img, idx) => `
        <div class="gallery-image" data-index="${idx}" style="display: ${idx === 0 ? 'block' : 'none'}; width: 100%;">
            <img src="${img}" alt="${car.name} - صورة ${idx + 1}" style="width: 100%; height: 350px; object-fit: cover; border-radius: 15px;">
        </div>
    `).join('');

    const thumbnailsHTML = images.length > 1 ? `
        <div style="display: flex; gap: 10px; margin-top: 15px; overflow-x: auto;">
            ${images.map((img, idx) => `
                <button class="gallery-thumb" data-index="${idx}" style="flex-shrink: 0; width: 70px; height: 70px; border: 2px solid ${idx === 0 ? 'var(--primary)' : '#ddd'}; border-radius: 8px; cursor: pointer; padding: 0; background: url('${img}') center/cover; transition: all 0.3s;">
                </button>
            `).join('')}
        </div>
    ` : '';

    modalBody.innerHTML = `
        <div class="model-details">
            <div style="position: relative; margin-bottom: 30px;">
                <div style="position: relative;">
                    ${imagesHTML}
                </div>
                ${images.length > 1 ? `
                    <button class="gallery-nav gallery-prev" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; font-size: 18px;">
                        ❯
                    </button>
                    <button class="gallery-next" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; font-size: 18px;">
                        ❮
                    </button>
                ` : ''}
            </div>
            ${thumbnailsHTML}
            
            <h2 style="color: var(--primary); margin-bottom: 15px; margin-top: 20px;">${car.name}</h2>
            <p style="color: #666; margin-bottom: 20px; font-size: 1.05rem;">${car.description}</p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 15px;">المواصفات</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div><strong>القوة:</strong> ${car.specs.hp}</div>
                    <div><strong>المحرك:</strong> ${car.specs.engine}</div>
                    <div><strong>التسارع:</strong> ${car.specs.accel}</div>
                    <div><strong>الاستهلاك:</strong> ${car.specs.fuel}</div>
                </div>
            </div>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 15px;">المميزات</h3>
                <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; list-style: none;">
                    ${car.features.map(feature => `<li><i class="fas fa-check" style="color: var(--accent); margin-left: 10px;"></i>${feature}</li>`).join('')}
                </ul>
            </div>

            <div style="display: flex; gap: 10px;">
                <button class="btn btn-primary" onclick="contactForPrice('${car.name}')" style="flex: 1;">
                    <i class="fas fa-phone"></i> اطلب العرض
                </button>
                <button class="btn btn-secondary" onclick="closeModal()" style="flex: 1;">
                    <i class="fas fa-times"></i> إغلاق
                </button>
            </div>
        </div>
    `;

    modal.classList.add('show');

    // إضافة معالجات الصور
    if (images.length > 1) {
        setTimeout(() => {
            let currentIndex = 0;

            const updateGallery = (index) => {
                document.querySelectorAll('.gallery-image').forEach(el => el.style.display = 'none');
                document.querySelectorAll('.gallery-thumb').forEach(el => el.style.borderColor = '#ddd');
                
                const imageEl = document.querySelector(`.gallery-image[data-index="${index}"]`);
                const thumbEl = document.querySelector(`.gallery-thumb[data-index="${index}"]`);
                
                if (imageEl) imageEl.style.display = 'block';
                if (thumbEl) thumbEl.style.borderColor = 'var(--primary)';
            };

            document.querySelectorAll('.gallery-thumb').forEach(thumb => {
                thumb.addEventListener('click', () => {
                    currentIndex = parseInt(thumb.dataset.index);
                    updateGallery(currentIndex);
                });
            });

            const nextBtn = document.querySelector('.gallery-next');
            const prevBtn = document.querySelector('.gallery-prev');

            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    currentIndex = (currentIndex - 1 + images.length) % images.length;
                    updateGallery(currentIndex);
                });
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    currentIndex = (currentIndex + 1) % images.length;
                    updateGallery(currentIndex);
                });
            }
        }, 0);
    }
}

function closeModal() {
    const modal = document.getElementById('modelModal');
    modal.classList.remove('show');
}

function addToCompare(carId) {
    // Read existing compare list from localStorage
    try {
        const raw = localStorage.getItem('compareList');
        const list = raw ? JSON.parse(raw) : [];

        if (list.includes(carId)) {
            alert('هذه السيارة مضافة بالفعل لقائمة المقارنة');
            return;
        }

        if (list.length >= 3) {
            alert('يمكنك مقارنة حتى 3 سيارات فقط');
            return;
        }

        list.push(carId);
        localStorage.setItem('compareList', JSON.stringify(list));

        // Redirect user to compare page to view selection
        window.location.href = 'compare.html';
    } catch (e) {
        console.error('خطأ عند حفظ قائمة المقارنة', e);
        alert('حدث خطأ أثناء إضافة السيارة للمقارنة');
    }
}

// Select a plan from services page and navigate to checkout
function selectPlanFromServices(planId) {
    try {
        const plan = plansData.find(p => p.id === planId);
        if (!plan) {
            alert('الباقة غير موجودة');
            return;
        }
        
        // Store plan in sessionStorage for checkout page to load
        sessionStorage.setItem('selectedPlanFromServices', JSON.stringify(plan));
        
        // Navigate to checkout page
        window.location.href = 'checkout.html';
    } catch (e) {
        console.error('خطأ عند اختيار الباقة', e);
        alert('حدث خطأ أثناء انتقالك لصفحة الشراء');
    }
}

function contactForPrice(carName) {
    const phone = '+966920002000';
    const message = `أريد معرفة السعر والعروض على ${carName}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// ============================================
// SERVICES PAGE
// ============================================

function loadServicesData() {
    const servicesGrid = document.getElementById('servicesGrid');
    
    if (servicesGrid) {
        servicesGrid.innerHTML = servicesData.map(service => `
            <div class="service-card" data-aos="fade-up">
                <i class="fas ${service.icon} service-icon"></i>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <p style="font-size: 0.9rem; color: #888; margin-top: 10px;">${service.details}</p>
            </div>
        `).join('');
    }
}

// ============================================
// CONTACT FORM
// ============================================

function initializeForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Validate form
            if (!name || !email || !phone || !message) {
                alert('الرجاء ملء جميع الحقول');
                return;
            }

            // Send to WhatsApp
            const whatsappMessage = `
            رسالة من: ${name}
            البريد: ${email}
            الجوال: ${phone}
            الرسالة: ${message}
            `;

            const whatsappPhone = '966920002000';
            window.open(
                `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`,
                '_blank'
            );

            // Reset form
            contactForm.reset();
            alert('تم إرسال رسالتك بنجاح!');
        });
    }
}

// ============================================
// MODAL CLOSE BUTTON
// ============================================

const modal = document.getElementById('modelModal');
if (modal) {
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getCategoryName(category) {
    const categoryNames = {
        'sedan': 'سيدان',
        'suv': 'SUV',
        'hatchback': 'هاتشباك',
        'van': 'فان',
        'sport': 'رياضي'
    };
    return categoryNames[category] || category;
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-SA', {
        style: 'currency',
        currency: 'SAR'
    }).format(amount);
}

// ============================================
// RESPONSIVE MENU (scoped to avoid redeclaration)
// ============================================

(function() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;

    if (window.innerWidth <= 768) {
        navMenu.style.display = 'none';
    }

    window.addEventListener('resize', () => {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.getElementById('hamburger');
        if (!navMenu || !hamburger) return;
        
        if (window.innerWidth > 768) {
            navMenu.style.display = 'flex';
            hamburger.classList.remove('active');
        } else {
            navMenu.style.display = 'none';
        }
    });
})();
