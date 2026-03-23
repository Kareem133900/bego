// compare-script.js - مقارنة السيارات
// هذا الملف يدير منطق صفحة المقارنة بين السيارات المختلفة

let selectedCars = [null, null, null]; // مصفوفة لتخزين السيارات المختارة

document.addEventListener('DOMContentLoaded', () => {
    // تهيئة التنقل والقائمة الجانبية تتم في script.js
    populateSelects();
    // حاول تحميل أي سيارات محفوظة سابقاً من localStorage
    loadCompareFromStorage();
});

// Model picker state
let currentPickerPosition = null;

// Open the model picker modal for a specific position (1..3)
function openModelPicker(position) {
    currentPickerPosition = position;
    const modal = document.getElementById('modelPickerModal');
    const body = document.getElementById('modelPickerBody');
    if (!modal || !body) return;

    // Render model cards inside the picker
    body.innerHTML = carsData.map(car => `
        <div class="model-card picker-card" data-id="${car.id}" style="display:flex; gap:12px; align-items:center; padding:12px; border-bottom:1px solid #eee; cursor:pointer;">
            <div style="width:60px; height:60px; background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); display:flex; align-items:center; justify-content:center; border-radius:8px; color:white;">
                <i class="fas fa-car" style="font-size:1.4rem;"></i>
            </div>
            <div style="flex:1;">
                <div style="font-weight:700;">${car.name}</div>
                <div style="color:#666; font-size:0.95rem;">${car.description}</div>
            </div>
            <div style="text-align:right; min-width:110px;">
                <div style="font-weight:700;">${car.price} جنيه</div>
                <div style="color:#888; font-size:0.9rem;">${getCategoryName(car.category)}</div>
            </div>
        </div>
    `).join('');

    // Attach click handlers to each card
    body.querySelectorAll('.picker-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.getAttribute('data-id'));
            // set the corresponding select and add the car
            const select = document.getElementById('car' + currentPickerPosition);
            if (select) {
                select.value = id;
            }
            addCar(currentPickerPosition);
            closeModelPicker();
        });
    });

    modal.classList.add('show');

    // close button
    const closeBtn = document.getElementById('modelPickerClose');
    if (closeBtn) closeBtn.onclick = closeModelPicker;
    // close when clicking outside
    window.addEventListener('click', modelPickerWindowClick);
}

function closeModelPicker() {
    const modal = document.getElementById('modelPickerModal');
    if (modal) modal.classList.remove('show');
    window.removeEventListener('click', modelPickerWindowClick);
    currentPickerPosition = null;
}

function modelPickerWindowClick(event) {
    const modal = document.getElementById('modelPickerModal');
    if (event.target === modal) closeModelPicker();
}

// ملء القوائم المنسدلة ببيانات السيارات من قاعدة البيانات
function populateSelects() {
    const selects = ['car1', 'car2', 'car3'];
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        carsData.forEach(car => {
            const option = document.createElement('option');
            option.value = car.id;
            // عرض اسم السيارة والسعر في القائمة (car.price نص حالياً)
            option.textContent = car.name + ' - ' + car.price + ' جنيه';
            select.appendChild(option);
        });
    });
}

// Load compare list from localStorage and populate selects/table
function loadCompareFromStorage() {
    try {
        const raw = localStorage.getItem('compareList');
        const list = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(list) || list.length === 0) return;

        // For each saved id, set the corresponding select and add to selectedCars
        list.slice(0, 3).forEach((id, idx) => {
            const pos = idx + 1;
            const select = document.getElementById('car' + pos);
            if (select) {
                select.value = id;
                // Use addCar to ensure selectedCars and UI update
                addCar(pos);
            }
        });
    } catch (e) {
        console.error('خطأ عند تحميل قائمة المقارنة من التخزين', e);
    }
}

// إضافة سيارة للمقارنة
function addCar(position) {
    const selectId = 'car' + position;
    const select = document.getElementById(selectId);
    const carId = parseInt(select.value);

    // التحقق من اختيار سيارة
    if (!carId) {
        alert('الرجاء اختيار سيارة من القائمة');
        return;
    }

    // تخزين السيارة المختارة في المصفوفة
    selectedCars[position - 1] = carsData.find(c => c.id === carId);
    // تحديث جدول المقارنة
    updateComparisonTable();
    // حفظ التغييرات في التخزين المحلي
    try {
        const ids = selectedCars.map(c => c ? c.id : null).filter(Boolean);
        localStorage.setItem('compareList', JSON.stringify(ids));
    } catch (e) {
        console.error('خطأ عند حفظ قائمة المقارنة', e);
    }
}

// إزالة سيارة من المقارنة
function removeCar(position) {
    selectedCars[position - 1] = null;
    // Reset the corresponding select value
    const select = document.getElementById('car' + position);
    if (select) select.value = '';
    // تحديث جدول المقارنة
    updateComparisonTable();
    // Update localStorage
    try {
        const ids = selectedCars.map(c => c ? c.id : null).filter(Boolean);
        localStorage.setItem('compareList', JSON.stringify(ids));
    } catch (e) {
        console.error('خطأ عند تحديث قائمة المقارنة بعد الإزالة', e);
    }
}

// Clear all compare selections
function clearCompare() {
    selectedCars = [null, null, null];
    ['car1','car2','car3'].forEach(id => {
        const s = document.getElementById(id);
        if (s) s.value = '';
    });
    updateComparisonTable();
    try { localStorage.removeItem('compareList'); } catch (e) { /* ignore */ }
}

// Update comparison table
function updateComparisonTable() {
    const container = document.getElementById('comparisonTable');
    const activeCars = selectedCars.filter(car => car !== null);

    if (activeCars.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #888;">
                <i class="fas fa-info-circle" style="font-size: 2rem; margin-bottom: 15px;"></i>
                <p>اختر سيارة واحدة على الأقل للبدء بالمقارنة</p>
            </div>
        `;
        return;
    }

    let tableHTML = `
        <div class="comparison-table">
            <table>
                <thead>
                    <tr>
                        <th style="width: 200px;">المواصفة</th>
    `;

    activeCars.forEach((car, index) => {
        tableHTML += `<th class="car-column">${car.name}</th>`;
    });

    tableHTML += `
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="spec-name">الصورة</td>
    `;

    activeCars.forEach(car => {
        const imageHTML = car.image ? 
            `<img src="${car.image}" alt="${car.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 10px;">` :
            `<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 150px; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                <i class="fas fa-car" style="font-size: 3rem; color: white;"></i>
            </div>`;
        tableHTML += `
            <td class="car-column">
                ${imageHTML}
            </td>
        `;
    });

    tableHTML += `</tr>`;

    // Comparison rows
    const specs = [
        { label: 'السعر', key: 'price' },
        { label: 'السنة', key: 'year' },
        { label: 'الفئة', key: 'category' },
        { label: 'الوصف', key: 'description' },
        { label: 'القوة', path: 'specs.hp' },
        { label: 'المحرك', path: 'specs.engine' },
        { label: 'التسارع', path: 'specs.accel' },
        { label: 'الاستهلاك', path: 'specs.fuel' }
    ];

    specs.forEach(spec => {
        tableHTML += `<tr><td class="spec-name">${spec.label}</td>`;
        activeCars.forEach(car => {
            let value;
            if (spec.key) {
                if (spec.key === 'category') {
                    value = getCategoryName(car[spec.key]);
                } else {
                    value = car[spec.key];
                }
            } else {
                value = spec.path.split('.').reduce((obj, key) => obj[key], car);
            }
            tableHTML += `<td class="car-column">${value}</td>`;
        });
        tableHTML += `</tr>`;
    });

    // Features
    tableHTML += `<tr class="features-row"><td class="spec-name">المميزات</td>`;
    activeCars.forEach(car => {
        tableHTML += `
            <td class="car-column">
                <ul style="list-style: none; padding: 0;">
                    ${car.features.map(f => `<li><i class="fas fa-check" style="color: var(--accent); margin-left: 8px;"></i>${f}</li>`).join('')}
                </ul>
            </td>
        `;
    });
    tableHTML += `</tr>`;

    // Action buttons
    tableHTML += `<tr class="action-row"><td class="spec-name">الإجراءات</td>`;
    activeCars.forEach((car, index) => {
        const position = selectedCars.indexOf(car) + 1;
        tableHTML += `
            <td class="car-column">
                <button class="btn btn-primary" onclick="contactForCar(${car.id})" style="width: 100%; margin-bottom: 10px;">
                    <i class="fas fa-phone"></i> اتصل بنا
                </button>
                <button class="btn btn-secondary" onclick="removeCar(${position})" style="width: 100%;">
                    <i class="fas fa-trash"></i> إزالة
                </button>
            </td>
        `;
    });
    tableHTML += `</tr>`;

    tableHTML += `
                </tbody>
            </table>
        </div>
    `;

    container.innerHTML = tableHTML;
}

// Contact for car
function contactForCar(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    const phone = '966920002000';
    const message = `أريد معلومات إضافية عن ${car.name}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// Get category name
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

