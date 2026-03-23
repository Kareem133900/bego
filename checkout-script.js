// checkout-script.js - عملية الشراء والدفع
// هذا الملف يدير منطق عملية شراء باقات الصيانة والدفع

let selectedPlan = null; // الباقة المختارة حالياً

document.addEventListener('DOMContentLoaded', () => {
    // تهيئة التنقل والقائمة الجانبية تتم في script.js
    populatePlanSelection();
    populateCarModels();
    populateYears();
    setupPaymentMethodChange();
    setupFormSubmit();
    
    // Load pre-selected plan from services page if available
    loadPreselectedPlan();
});

// Populate plan selection
function populatePlanSelection() {
    const container = document.getElementById('planSelection');
    container.innerHTML = plansData.map(plan => `
        <label class="plan-radio">
            <input type="radio" name="plan" value="${plan.id}" onchange="selectPlan(${plan.id})">
            <span class="plan-label">
                <div class="plan-header">
                    <strong>${plan.name}</strong>
                    <span class="plan-price">${plan.price.toLocaleString('ar-EG')} جنيه</span>
                </div>
                <small>${plan.features.slice(0, 2).join(' • ')}</small>
            </span>
        </label>
    `).join('');
}

// Load pre-selected plan from services page
function loadPreselectedPlan() {
    try {
        const preselected = sessionStorage.getItem('selectedPlanFromServices');
        if (preselected) {
            const plan = JSON.parse(preselected);
            const radio = document.querySelector(`input[name="plan"][value="${plan.id}"]`);
            if (radio) {
                radio.checked = true;
                selectPlan(plan.id);
            }
            // Clear sessionStorage after loading
            sessionStorage.removeItem('selectedPlanFromServices');
        }
    } catch (e) {
        console.error('خطأ عند تحميل الباقة المحددة مسبقاً', e);
    }
}

// Select plan
function selectPlan(planId) {
    selectedPlan = plansData.find(p => p.id === planId);
    
    if (selectedPlan) {
        // Update left side summary
        document.getElementById('planName').textContent = selectedPlan.name;
        document.getElementById('planPrice').textContent = selectedPlan.price.toLocaleString('ar-EG') + ' جنيه';
        document.getElementById('totalPrice').textContent = selectedPlan.price.toLocaleString('ar-EG') + ' جنيه ';
        
        // Update features list
        const featuresList = document.getElementById('planFeatures');
        featuresList.innerHTML = selectedPlan.features.map(feature => 
            `<li><i class="fas fa-check" style="color: var(--accent); margin-left: 10px;"></i>${feature}</li>`
        ).join('');
        
        // Animate
        document.querySelector('.order-summary').style.transform = 'scale(1.02)';
        setTimeout(() => {
            document.querySelector('.order-summary').style.transform = 'scale(1)';
        }, 200);
    }
}

// Populate car models
function populateCarModels() {
    const select = document.getElementById('carModel');
    carsData.forEach(car => {
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = car.name;
        select.appendChild(option);
    });
}

// Populate years
function populateYears() {
    const select = document.getElementById('carYear');
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= 2010; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        select.appendChild(option);
    }
}

// Payment method change
function setupPaymentMethodChange() {
    const paymentOptions = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('cardDetails');

    paymentOptions.forEach(option => {
        option.addEventListener('change', () => {
            if (option.value === 'credit-card') {
                cardDetails.style.display = 'block';
            } else {
                cardDetails.style.display = 'none';
            }
        });
    });
}

// Format card number
document.addEventListener('input', (e) => {
    if (e.target.id === 'cardNumber') {
        let value = e.target.value.replace(/\s/g, '');
        let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formatted;
    }

    if (e.target.id === 'expiryDate') {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    }

    if (e.target.id === 'cvv') {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
    }
});

// Form validation and submission
function setupFormSubmit() {
    const form = document.getElementById('checkoutForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate plan selection
        if (!selectedPlan) {
            alert('الرجاء اختيار باقة');
            return;
        }

        // Validate required fields
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const carModel = document.getElementById('carModel').value;
        const licensePlate = document.getElementById('licensePlate').value.trim();
        const carYear = document.getElementById('carYear').value;
        const terms = document.getElementById('terms').checked;

        if (!fullName || !email || !phone || !carModel || !licensePlate || !carYear) {
            alert('الرجاء ملء جميع الحقول المطلوبة');
            return;
        }

        if (!terms) {
            alert('الرجاء الموافقة على شروط وأحكام الخدمة');
            return;
        }

        // Validate payment method
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        
        if (paymentMethod === 'credit-card') {
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const expiryDate = document.getElementById('expiryDate').value;
            const cvv = document.getElementById('cvv').value;
            const cardHolder = document.getElementById('cardHolder').value.trim();

            if (!cardNumber || !expiryDate || !cvv || !cardHolder) {
                alert('الرجاء ملء جميع بيانات البطاقة');
                return;
            }

            if (cardNumber.length !== 16) {
                alert('رقم البطاقة غير صحيح');
                return;
            }

            if (cvv.length !== 3) {
                alert('رقم CVV غير صحيح');
                return;
            }
        }

        // Prepare order data
        const orderData = {
            plan: selectedPlan.name,
            planPrice: selectedPlan.price,
            customer: {
                fullName,
                email,
                phone
            },
            car: {
                model: document.getElementById('carModel').options[document.getElementById('carModel').selectedIndex].text,
                licensePlate,
                year: carYear
            },
            paymentMethod,
            timestamp: new Date().toLocaleString('ar-SA')
        };

        // Log order (في التطبيق الحقيقي سيتم إرساله للخادم)
        console.log('Order Data:', orderData);

        // Show success message
        showSuccessModal(orderData);
    });
}

// Show success modal
function showSuccessModal(orderData) {
    const modal = document.createElement('div');
    modal.className = 'success-modal-overlay';
    modal.innerHTML = `
        <div class="success-modal">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>تم تأكيد الطلب بنجاح!</h2>
            <p>شكراً لك على اختيارك باقة ${orderData.plan}</p>
            
            <div class="order-confirmation">
                <h3>تفاصيل الطلب</h3>
                <div class="confirmation-item">
                    <span>الاسم:</span>
                    <strong>${orderData.customer.fullName}</strong>
                </div>
                <div class="confirmation-item">
                    <span>البريد:</span>
                    <strong>${orderData.customer.email}</strong>
                </div>
                <div class="confirmation-item">
                    <span>الجوال:</span>
                    <strong>${orderData.customer.phone}</strong>
                </div>
                <div class="confirmation-item">
                    <span>الموديل:</span>
                    <strong>${orderData.car.model}</strong>
                </div>
                <div class="confirmation-item">
                    <span>الباقة:</span>
                    <strong>${orderData.plan}</strong>
                </div>
                <div class="confirmation-item">
                    <span>السعر:</span>
                    <strong style="color: var(--accent);">${orderData.planPrice.toLocaleString('ar-SA')} جنيه</strong>
                </div>
            </div>
            
            <p style="color: #888; margin-top: 20px; font-size: 0.9rem;">
                سيتم التواصل معك خلال 24 ساعة لتأكيد البيانات
            </p>
            
            <div style="display: flex; gap: 10px;">
                <button onclick="location.href='services.html'" class="btn btn-primary" style="flex: 1;">
                    <i class="fas fa-home"></i> العودة للخدمات
                </button>
                <button onclick="downloadReceipt('${JSON.stringify(orderData).replace(/'/g, "\\'")}')" class="btn btn-secondary" style="flex: 1;">
                    <i class="fas fa-download"></i> تحميل الإيصال
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

// Download receipt
function downloadReceipt(orderDataStr) {
    const orderData = JSON.parse(orderDataStr.replace(/\\'/g, "'"));
    
    let content = `
    تأكيد الطلب - بيجو
    ═════════════════════════════════════
    
    تاريخ الطلب: ${orderData.timestamp}
    
    بيانات العميل:
    ─────────────
    الاسم: ${orderData.customer.fullName}
    البريد: ${orderData.customer.email}
    الجوال: ${orderData.customer.phone}
    
    بيانات السيارة:
    ──────────────
    الموديل: ${orderData.car.model}
    لوحة الأرقام: ${orderData.car.licensePlate}
    السنة: ${orderData.car.year}
    
    تفاصيل الباقة:
    ───────────────
    الباقة: ${orderData.plan}
    السعر: ${orderData.planPrice.toLocaleString('ar-SA')} جنيه
    طريقة الدفع: ${orderData.paymentMethod === 'credit-card' ? 'بطاقة ائتمان' : orderData.paymentMethod === 'bank-transfer' ? 'تحويل بنكي' : 'تقسيط'}
    
    ═════════════════════════════════════
    شكراً لاختيارك خدماتنا!
    للدعم: +966 9 2000 2000
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', 'order_receipt.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}


