// Lấy dữ liệu đối tác từ localStorage
const selectedPartner = JSON.parse(localStorage.getItem('selectedPartner'));

// Nếu không có dữ liệu, chuyển hướng về trang danh sách đối tác
if (!selectedPartner) {
    window.location.href = '../html/partner.html';
}

// Cập nhật thông tin đối tác trên trang
document.addEventListener('DOMContentLoaded', () => {
    // Cập nhật tiêu đề đối tác (phần "FPT" bên trên)
    const partnerNameElements = document.querySelectorAll('.frame4 div:nth-child(2), .name-FPT .fpt');
    partnerNameElements.forEach(element => {
        element.textContent = selectedPartner.name;
    });

    // Cập nhật logo đối tác
    const partnerLogoElement = document.querySelector('.frame4 img');
    if (partnerLogoElement) {
        partnerLogoElement.src = selectedPartner.image || '../assest/img/FPT.png';
        partnerLogoElement.style.borderRadius = '50%';
    }

    // Cập nhật mã đối tác
    const partnerIdElement = document.querySelector('.inf-1-1-2');
    if (partnerIdElement) {
        partnerIdElement.textContent = selectedPartner.id;
    }

    // Cập nhật địa chỉ
    const addressElement = document.querySelector('.inf-1-2-2');
    if (addressElement) {
        addressElement.textContent = selectedPartner.address;
    }

    // Cập nhật hotline
    const hotlineElement = document.querySelector('.inf-2-1-2');
    if (hotlineElement) {
        hotlineElement.textContent = selectedPartner.hotline || 'Chưa có thông tin';
    }

    // Cập nhật email
    const emailElement = document.querySelector('.inf-2-2-2');
    if (emailElement) {
        emailElement.textContent = selectedPartner.email || 'Chưa có thông tin';
    }

    // Cập nhật website
    const websiteElement = document.querySelector('.inf-3-2');
    if (websiteElement) {
        websiteElement.textContent = selectedPartner.website || 'Chưa có thông tin';
    }

    // Cập nhật chuyên ngành (loại bỏ trùng lặp và áp dụng màu)
    const specializationContainer = document.querySelector('.inf-4-2');
    if (specializationContainer) {
        specializationContainer.innerHTML = ''; // Xóa nội dung cũ
        const specializations = selectedPartner.specialization.split(',').map(s => s.trim());
        const uniqueSpecializations = [...new Set(specializations)]; // Loại bỏ trùng lặp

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

        uniqueSpecializations.forEach(spec => {
            const specElement = document.createElement('div');
            specElement.className = 'inf-list';
            specElement.textContent = spec;
            specElement.style.padding = '4px 12px'; // Màu chữ

            // Áp dụng màu nền cho chuyên ngành
            const foundKey = Object.keys(specializationColors).find(
                key => key.toLowerCase() === spec.toLowerCase()
            );
            const color = foundKey ? specializationColors[foundKey] : '#ECEFF1';
            specElement.style.backgroundColor = color;

            specializationContainer.appendChild(specElement);
        });
    }
});