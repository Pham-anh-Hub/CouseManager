const savePartnerButton = document.getElementById('savePartnerButton');
const tableBody = document.getElementById('partnerTableBody');
const partnerForm = document.getElementById('partnerForm');
const previewImageElement = document.getElementById('preview-image');
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
const toastDelete = new bootstrap.Toast(document.getElementById('toastDelete'));
const toastSuccess = new bootstrap.Toast(document.getElementById('toastSuccess'));
const prevPageButton = document.getElementById('prevPageButton');
const nextPageButton = document.getElementById('nextPageButton');
const searchInput = document.getElementById('searchInput');

let partnerToDeleteId = null;
let currentPage = 1;
const itemsPerPage = 5;

// Dữ liệu ban đầu đã bao gồm email và ảnh mặc định
let listPartner = [
    { id: 'TK001', name: 'FPT', specialization: 'CNTT, Marketing', address: 'Hà Nội', courseCount: 10, hotline: '0123456789', website: 'https://fpt.com', email: 'fpt@gmail.com', image: '../assest/icon/Avatar.png' },
    { id: 'TK002', name: 'Rikkei', specialization: 'CNTT, Automative, Design', address: 'Hà Nội', courseCount: 3, hotline: '0987654321', website: 'https://rikkei.com', email: 'rikkei@gmail.com', image: '../assest/icon/Avatar.png' },
];

const specializationColors = {
    'CNTT': '#E1F5FE',
    'Marketing': '#E8F5E9',
    'Design': '#F3E5F5',
    'Automative': '#FFF3E0',
    'QTKD': '#E0F7FA',
    'Kinh tế': '#FFEBEE',
    'Ngôn ngữ': '#E8EAF6',
    'Kỹ thuật': '#E0F2F1',
};

function getSpecializationColor(specialization) {
    const foundKey = Object.keys(specializationColors).find(
        (key) => key.toLowerCase() === specialization.toLowerCase()
    );
    return foundKey ? specializationColors[foundKey] : '#ECEFF1';
}

function updatePagination(totalItems) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const paginationInfo = document.getElementById('paginationInfo');
    if (paginationInfo) {
        paginationInfo.textContent = `Trang ${currentPage} trong ${totalPages}`;
    }
    if (prevPageButton) {
        prevPageButton.disabled = currentPage === 1;
    }
    if (nextPageButton) {
        nextPageButton.disabled = currentPage === totalPages || totalPages === 0;
    }
}

function renderTable(partners) {
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const partnersToDisplay = partners.slice(startIndex, endIndex);

    partnersToDisplay.forEach((partner) => {
        tableBody.appendChild(
            addPartnerRow(partner.id, partner.name, partner.specialization, partner.address, partner.courseCount)
        );
    });

    updatePagination(partners.length);
}

function saveToLocalStorage() {
    const rows = Array.from(document.querySelectorAll('#partnerTableBody tr'));
    const partners = rows.map((row) => {
        const partner = {
            id: row.cells[1].textContent.trim(),
            name: row.cells[2].textContent.trim(),
            specialization: row.cells[3].getAttribute('data-full-specialization'),
            courseCount: parseInt(row.cells[4].textContent.trim()),
            address: row.cells[5].textContent.trim(),
        };
        // Lấy hotline, website, email, và image từ localStorage để giữ nguyên giá trị
        const storedPartners = JSON.parse(localStorage.getItem('partners')) || listPartner;
        const storedPartner = storedPartners.find(p => p.id === partner.id);
        if (storedPartner) {
            partner.hotline = storedPartner.hotline;
            partner.website = storedPartner.website;
            partner.email = storedPartner.email;
            partner.image = storedPartner.image;
        }
        return partner;
    });

    localStorage.setItem('partners', JSON.stringify(partners));
    renderTable(partners);
}

function loadFromLocalStorage() {
    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
    renderTable(partners);
}

function getNextId() {
    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
    let maxId = 0;

    partners.forEach((partner) => {
        const idText = partner.id;
        if (idText?.startsWith('TK')) {
            const idNum = parseInt(idText.substring(2));
            if (idNum > maxId) {
                maxId = idNum;
            }
        }
    });

    return `TK${String(maxId + 1).padStart(3, '0')}`;
}

function addPartnerRow(id, name, specialization, address, courseCount) {
    const newRow = document.createElement('tr');
    const specializations = specialization.split(',').map((s) => s.trim());
    const maxVisibleTags = 3;

    // Loại bỏ các chuyên ngành trùng lặp
    const uniqueSpecializations = [...new Set(specializations)];

    // Nếu courseCount chưa tồn tại, tạo số ngẫu nhiên và lưu vào partner
    let finalCourseCount = courseCount;
    if (!finalCourseCount) {
        finalCourseCount = Math.floor(Math.random() * 20) + 1;
        const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
        const partnerIndex = partners.findIndex(p => p.id === id);
        if (partnerIndex !== -1) {
            partners[partnerIndex].courseCount = finalCourseCount;
            localStorage.setItem('partners', JSON.stringify(partners));
        }
    }

    let specializationHTML = '';
    if (uniqueSpecializations.length > 0) {
        const visibleTags = uniqueSpecializations.slice(0, maxVisibleTags);
        const hiddenCount = uniqueSpecializations.length - maxVisibleTags;

        visibleTags.forEach((spec) => {
            const color = getSpecializationColor(spec);
            specializationHTML += `<span class="specialization-tag" style="background-color: ${color}">${spec}</span>`;
        });

        if (hiddenCount > 0) {
            const hiddenTags = uniqueSpecializations.slice(maxVisibleTags).join(', ');
            specializationHTML += `<span class="more-tags" title="${hiddenTags}">+${hiddenCount}</span>`;
        }
    }

    newRow.innerHTML = `
        <td><input type="checkbox" style="width: 20px; height: 20px; margin: 5px 0 0 25px;"></td>
        <td>${id}</td>
        <td>${name}</td>
        <td class="specialization-cell" data-full-specialization="${uniqueSpecializations.join(', ')}">${specializationHTML}</td>
        <td>${finalCourseCount}</td>
        <td>${address}</td>
        <td>
            <span><img src="../assest/icon/Delete.png" onclick="deletePartner('${id}')" alt="Delete" style="width: 20px; height: 20px; cursor: pointer;"></span>
            <span><img src="../assest/icon/Edit.png" onclick="editPartner('${id}')" alt="Edit" style="width: 20px; height: 20px; cursor: pointer;"></span>
        </td>
    `;

    newRow.style.cursor = 'pointer';
    newRow.style.transition = 'background-color 0.3s ease';
    newRow.addEventListener('mouseover', () => {
        newRow.style.backgroundColor = '#f0f0f0';
    });
    newRow.addEventListener('mouseout', () => {
        newRow.style.backgroundColor = '';
    });
    newRow.addEventListener('click', (e) => {
        if (e.target.tagName !== 'IMG' && e.target.tagName !== 'INPUT') {
            const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
            const selected = partners.find(p => p.id === id) || { id, name, specialization, address, courseCount, hotline: '', website: '', email: '', image: '../assest/icon/Avatar.png' };
            const partner = {
                id: selected.id,
                name: selected.name,
                specialization: selected.specialization,
                address: selected.address,
                courseCount: selected.courseCount,
                hotline: selected.hotline || '',
                website: selected.website || '',
                email: selected.email || '',
                image: selected.image || '../assest/icon/Avatar.png'
            };
            localStorage.setItem('selectedPartner', JSON.stringify(partner));
            window.location.href = '../html/details-partner.html';
        }
    });

    return newRow;
}

function validateForm() {
    let isValid = true;

    const fields = [
        { id: 'partner-name', message: 'Vui lòng nhập tên đối tác' },
        { id: 'partner-address', message: 'Vui lòng nhập địa chỉ đối tác' },
        { id: 'partner-website', message: 'Vui lòng nhập website đối tác' },
        { id: 'partner-email', message: 'Vui lòng nhập email đối tác' },
        { id: 'partner-hotline', message: 'Vui lòng nhập số điện thoại đối tác' },
        { id: 'partner-specialization', message: 'Vui lòng nhập chuyên ngành đối tác' },
    ];

    document.querySelectorAll('.error-message').forEach((el) => el.remove());

    fields.forEach(({ id, message }) => {
        const input = document.getElementById(id);
        if (!input) return;

        input.style.border = '';

        if (!input.value.trim()) {
            showError(input, message);
            isValid = false;
        } else if (id === 'partner-email') {
            const emailValue = input.value.trim();
            if (!emailValue.includes('@') || !emailValue.endsWith('.com')) {
                showError(input, 'Email không hợp lệ. Vui lòng nhập dạng example@domain.com.');
                isValid = false;
            }
        } else if (id === 'partner-hotline') {
            const phoneValue = input.value.trim();
            if (phoneValue.length !== 10 || !/^\d{10}$/.test(phoneValue)) {
                showError(input, 'Số điện thoại phải là 10 chữ số.');
                isValid = false;
            }
        } else if (id === 'partner-website') {
            const websiteValue = input.value.trim();
            if (!websiteValue.match(/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-]*)*\/?$/)) {
                showError(input, 'Website không hợp lệ. Vui lòng nhập dạng https://example.com.');
                isValid = false;
            }
        }
    });

    const specializationInput = document.getElementById('partner-specialization');
    const specializationValue = specializationInput.value.trim();
    // Chuẩn hóa: loại bỏ khoảng trắng thừa và chuyển về chữ thường
    const specializations = specializationValue.split(',')
        .map(s => s.trim().toLowerCase())
        .filter(s => s !== ''); // Loại bỏ các phần tử rỗng

    // Kiểm tra trùng lặp nội bộ trong danh sách chuyên ngành
    const specializationCount = {};
    specializations.forEach(spec => {
        specializationCount[spec] = (specializationCount[spec] || 0) + 1;
    });

    // Báo lỗi nếu bất kỳ chuyên ngành nào xuất hiện 2 lần trở lên
    const duplicateSpecialization = Object.keys(specializationCount).find(spec => specializationCount[spec] >= 2);
    if (duplicateSpecialization) {
        showError(specializationInput, `Chuyên ngành "${duplicateSpecialization}" không được nhập trùng lặp.`);
        isValid = false;
    }

    // Kiểm tra trùng lặp chuyên ngành với các đối tác khác
    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
    const isDuplicateSpecializationWithOthers = partners.some((partner) =>
        partner.specialization.toLowerCase() === specializationValue.toLowerCase()
    );

    if (isDuplicateSpecializationWithOthers) {
        showError(specializationInput, 'Chuyên ngành đã tồn tại. Vui lòng nhập chuyên ngành khác.');
        isValid = false;
    }

    return isValid;
}

function showError(inputElement, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = 'red';
    errorElement.style.fontSize = '12px';
    errorElement.style.marginTop = '4px';
    errorElement.innerHTML = `
        <span style="display: flex; align-items: center; gap: 4px;">
            <img src="../assest/icon/icon-fail.png" alt="Error" style="width: 16px; height: 16px;"> ${message}
        </span>
    `;

    const existingError = inputElement.nextElementSibling;
    if (existingError?.classList.contains('error-message')) {
        existingError.remove();
    }

    inputElement.style.border = '1px solid red';
    inputElement.insertAdjacentElement('afterend', errorElement);

    inputElement.addEventListener(
        'input',
        () => {
            inputElement.style.border = '';
            errorElement.remove();
        },
        { once: true }
    );
}

function handleSavePartner(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const name = document.getElementById('partner-name').value.trim();
    const address = document.getElementById('partner-address').value.trim();
    const website = document.getElementById('partner-website').value.trim();
    const hotline = document.getElementById('partner-hotline').value.trim();
    const email = document.getElementById('partner-email').value.trim();
    const specialization = document.getElementById('partner-specialization').value.trim();
    const image = previewImageElement.src || '../assest/icon/Avatar.png';

    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
    const newId = getNextId();
    const newCourseCount = Math.floor(Math.random() * 20) + 1;

    partners.push({ id: newId, name, specialization, address, courseCount: newCourseCount, hotline, website, email, image });
    localStorage.setItem('partners', JSON.stringify(partners));

    partnerForm.reset();
    previewImageElement.src = '../assest/icon/Avatar.png';

    const modalElement = document.getElementById('exampleModal');
    const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modalInstance.hide();

    renderTable(partners);
    toastSuccess.show();
}

function deletePartner(id) {
    partnerToDeleteId = id;
    deleteModal.show();
}

document.getElementById('confirmDeleteButton')?.addEventListener('click', () => {
    if (partnerToDeleteId) {
        let partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
        partners = partners.filter((partner) => partner.id !== partnerToDeleteId);
        localStorage.setItem('partners', JSON.stringify(partners));

        partnerToDeleteId = null;
        deleteModal.hide();

        renderTable(partners);
        toastDelete.show();
    }
});

function editPartner(id) {
    const rows = Array.from(document.querySelectorAll('#partnerTableBody tr'));
    const rowToEdit = rows.find((row) => row.cells[1].textContent === id);

    if (!rowToEdit) return;

    const name = rowToEdit.cells[2].textContent;
    const specialization = rowToEdit.querySelector('.specialization-cell').getAttribute('data-full-specialization');
    const address = rowToEdit.cells[5].textContent;

    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
    const partner = partners.find(p => p.id === id);
    const courseCount = partner.courseCount;
    const hotline = partner.hotline;
    const website = partner.website;
    const email = partner.email;
    const image = partner.image;

    document.getElementById('partner-name').value = name;
    document.getElementById('partner-specialization').value = specialization;
    document.getElementById('partner-address').value = address;
    document.getElementById('partner-hotline').value = hotline;
    document.getElementById('partner-website').value = website;
    document.getElementById('partner-email').value = email;
    previewImageElement.src = image || '../assest/icon/Avatar.png';

    const saveButton = document.getElementById('savePartnerButton');
    saveButton.textContent = 'Cập nhật';

    saveButton.removeEventListener('click', handleSavePartner);
    saveButton.addEventListener('click', function updateHandler(e) {
        e.preventDefault();

        if (!validateForm()) return;

        const newName = document.getElementById('partner-name').value.trim();
        const newSpecialization = document.getElementById('partner-specialization').value.trim();
        const newAddress = document.getElementById('partner-address').value.trim();
        const newHotline = document.getElementById('partner-hotline').value.trim();
        const newWebsite = document.getElementById('partner-website').value.trim();
        const newEmail = document.getElementById('partner-email').value.trim();
        const newImage = previewImageElement.src || '../assest/icon/Avatar.png';

        rowToEdit.cells[2].textContent = newName;
        rowToEdit.querySelector('.specialization-cell').setAttribute('data-full-specialization', newSpecialization);
        rowToEdit.cells[5].textContent = newAddress;

        const specializations = newSpecialization.split(',').map((s) => s.trim());
        const uniqueSpecializations = [...new Set(specializations)];
        const maxVisibleTags = 3;
        let specializationHTML = '';

        if (uniqueSpecializations.length > 0) {
            const visibleTags = uniqueSpecializations.slice(0, maxVisibleTags);
            const hiddenCount = uniqueSpecializations.length - maxVisibleTags;

            visibleTags.forEach((spec) => {
                const color = getSpecializationColor(spec);
                specializationHTML += `<span class="specialization-tag" style="background-color: ${color}">${spec}</span>`;
            });

            if (hiddenCount > 0) {
                const hiddenTags = uniqueSpecializations.slice(maxVisibleTags).join(', ');
                specializationHTML += `<span class="more-tags" title="${hiddenTags}">+${hiddenCount}</span>`;
            }
        }

        rowToEdit.querySelector('.specialization-cell').innerHTML = specializationHTML;

        const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
        const partnerIndex = partners.findIndex(p => p.id === id);
        if (partnerIndex !== -1) {
            partners[partnerIndex] = {
                id,
                name: newName,
                specialization: uniqueSpecializations.join(', '),
                address: newAddress,
                courseCount: courseCount,
                hotline: newHotline,
                website: newWebsite,
                email: newEmail,
                image: newImage
            };
            localStorage.setItem('partners', JSON.stringify(partners));
        }

        const modalElement = document.getElementById('exampleModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
        modalInstance.hide();

        saveButton.textContent = 'Thêm đối tác';
        saveButton.removeEventListener('click', updateHandler);
        saveButton.addEventListener('click', handleSavePartner);

        toastSuccess.show();
    });

    const editModal = new bootstrap.Modal(document.getElementById('exampleModal'));
    editModal.show();
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImageElement.src = e.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Vui lòng chọn file hình ảnh hợp lệ.');
    }
}

function triggerFile() {
    const fileInput = document.getElementById('file-input');
    if (fileInput) fileInput.click();
}

function searchPartners() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;

    const filteredPartners = partners.filter(partner =>
        partner.id.toLowerCase().includes(searchTerm) ||
        partner.name.toLowerCase().includes(searchTerm) ||
        partner.specialization.toLowerCase().includes(searchTerm) ||
        partner.address.toLowerCase().includes(searchTerm) ||
        (partner.hotline && partner.hotline.toLowerCase().includes(searchTerm)) ||
        (partner.website && partner.website.toLowerCase().includes(searchTerm)) ||
        (partner.email && partner.email.toLowerCase().includes(searchTerm))
    );

    currentPage = 1;
    renderTable(filteredPartners);
}

document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    const uploadInput = document.getElementById('upload-input');
    if (uploadInput) {
        uploadInput.addEventListener('change', handleImageUpload);
    }
    if (savePartnerButton) {
        savePartnerButton.addEventListener('click', handleSavePartner);
    }
    if (prevPageButton) {
        prevPageButton.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderTable(JSON.parse(localStorage.getItem('partners')) || listPartner);
            }
        });
    }
    if (nextPageButton) {
        nextPageButton.addEventListener('click', () => {
            const partners = JSON.parse(localStorage.getItem('partners')) || listPartner;
            const totalPages = Math.ceil(partners.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderTable(partners);
            }
        });
    }
    if (searchInput) {
        searchInput.addEventListener('input', searchPartners);
    }
});

const logingAccount = JSON.parse(localStorage.getItem('logingAccount'));
console.log(logingAccount);
if (logingAccount) {
    const nameLog = document.querySelector('.name-1');
    if (nameLog) {
        nameLog.textContent = logingAccount.username;
    }
    const emailLog = document.querySelector('.email');
    if (emailLog) {
        emailLog.textContent = logingAccount.userEmail;
        emailLog.style.color = '#667085';
        emailLog.style.fontSize = '14px';
    }
}

function logOut() {
    Swal.fire({
        title: "Đăng xuất?",
        text: "Bạn muốn đăng xuất?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Đăng xuất"
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = "Home-page.html";
            localStorage.setItem("loginStatus", JSON.stringify(false));
        }
    });
}

function resetForm() {
    const form = document.getElementById('exampleModal');

    // 1. Xoá các thông báo lỗi
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());

    // 2. Xoá viền đỏ ở các input
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.style.border = '';
    });

    // 3. Reset giá trị của các input (trừ input type="button")
    form.reset();

    //  Reset avatar nếu có upload ảnh
    const avatarImg = document.getElementById('preview-image');
    if (avatarImg) {
        avatarImg.src = '../assest/icon/Avatar.png'; // Đặt lại ảnh mặc định
    }
}