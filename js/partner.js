// Lấy các phần tử DOM
const savePartnerButton = document.getElementById('savePartnerButton');
const tableBody = document.getElementById('partnerTableBody');
const partnerForm = document.getElementById('partnerForm');
const previewImageElement = document.getElementById('preview-image');
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
const toastDelete = new bootstrap.Toast(document.getElementById('toastDelete'));
const toastSuccess = new bootstrap.Toast(document.getElementById('toastSuccess'));


let partnerToDeleteId = null;

// Ánh xạ màu sắc cho các chuyên ngành
const specializationColors = {
    'CNTT': '#E1F5FE',
    'Marketing': '#E8F5E9',
    'Design': '#F3E5F5',
    'Automative': '#FFF3E0',
    'QTKD': '#E0F7FA',
    'Kinh tế': '#FFEBEE',
    'Ngôn ngữ': '#E8EAF6',
    'Kỹ thuật': '#E0F2F1'
};

// Hàm lấy màu sắc cho chuyên ngành
function getSpecializationColor(specialization) {
    // Tìm màu phù hợp (không phân biệt hoa thường)
    const foundKey = Object.keys(specializationColors).find(
        key => key.toLowerCase() === specialization.toLowerCase()
    );
    return foundKey ? specializationColors[foundKey] : '#ECEFF1';
}

// Hàm lưu danh sách đối tác vào Local Storage
function saveToLocalStorage() {
    const rows = Array.from(document.querySelectorAll('#partnerTableBody tr'));
    const partners = [];

    rows.forEach((row, index) => {
        const newId = `TK${String(index + 1).padStart(3, '0')}`;
        row.cells[1].textContent = newId;

        // Cập nhật onclick cho các nút
        const deleteImg = row.cells[6].querySelector('img[onclick^="deletePartner"]');
        const editImg = row.cells[6].querySelector('img[onclick^="editPartner"]');
        deleteImg.setAttribute('onclick', `deletePartner('${newId}')`);
        editImg.setAttribute('onclick', `editPartner('${newId}')`);

        const name = row.cells[2].textContent.trim();
        const specialization = row.querySelector('.specialization-cell').getAttribute('data-full-specialization');
        const address = row.cells[5].textContent.trim();

        partners.push({ id: newId, name, specialization, address });
    });

    localStorage.setItem('partners', JSON.stringify(partners));
}

// Hàm tải danh sách đối tác từ Local Storage
function loadFromLocalStorage() {
    const partners = JSON.parse(localStorage.getItem('partners')) || [];
    tableBody.innerHTML = '';

    partners.forEach((partner, index) => {
        const newId = `TK${String(index + 1).padStart(3, '0')}`;
        addPartnerRow(newId, partner.name, partner.specialization, partner.address);
    });
}

// Hàm tạo ID tiếp theo
function getNextId() {
    const rows = document.querySelectorAll('#partnerTableBody tr');
    return `TK${String(rows.length + 1).padStart(3, '0')}`;
}

// Hàm thêm một hàng đối tác vào bảng
function addPartnerRow(id, name, specialization, address) {
    const newRow = document.createElement('tr');

    // Xử lý chuyên ngành
    const specializations = specialization.split(',').map(s => s.trim());
    const maxVisibleTags = 3; // Số thẻ hiển thị tối đa

    // Tạo HTML cho các thẻ chuyên ngành
    let specializationHTML = '';
    if (specializations.length > 0) {
        const visibleTags = specializations.slice(0, maxVisibleTags);
        const hiddenCount = specializations.length - maxVisibleTags;

        visibleTags.forEach(spec => {
            const color = getSpecializationColor(spec);
            specializationHTML += `<span class="specialization-tag" style="background-color: ${color}">${spec}</span>`;
        });

        if (hiddenCount > 0) {
            const hiddenTags = specializations.slice(maxVisibleTags).join(', ');
            specializationHTML += `<span class="more-tags" title="${hiddenTags}">+${hiddenCount}</span>`;
        }
    }

    newRow.innerHTML = `
        <td><input type="checkbox" style="width: 20px; height: 20px; margin: 5px 0 0 25px;"></td>
        <td>${id}</td>
        <td>${name}</td>
        <td class="specialization-cell" data-full-specialization="${specialization}">${specializationHTML}</td>
        <td>N/A</td>
        <td>${address}</td>
        <td>
            <span><img src="../assest/icon/Delete.png" onclick="deletePartner('${id}')" alt="Delete" style="width: 40px; height: 40px; cursor: pointer;"></span>
            <span><img src="../assest/icon/Edit.png" onclick="editPartner('${id}')" alt="Edit" style="width: 40px; height: 40px; cursor: pointer;"></span>
        </td>
    `;
    tableBody.appendChild(newRow);
}

// Hàm xử lý thêm đối tác mới
savePartnerButton.addEventListener('click', (e) => {
    e.preventDefault();

    const name = document.getElementById('partner-name').value.trim();
    const address = document.getElementById('partner-address').value.trim();
    const specialization = document.getElementById('partner-specialization').value.trim();
    const email = document.getElementById('partner-email').value.trim();

    if (name && address && specialization && email) {
        const newId = getNextId();
        addPartnerRow(newId, name, specialization, address);

        // Lưu vào Local Storage
        saveToLocalStorage();

        // Reset form
        partnerForm.reset();
        previewImageElement.src = '../assest/icon/Avatar.png';

        // Đóng modal
        const modalElement = document.getElementById('exampleModal');
        const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
        modalInstance.hide();
        toastSuccess.show();
    }
});

// Hàm xử lý xóa đối tác
function deletePartner(id) {
    partnerToDeleteId = id;
    deleteModal.show();
}

// Xử lý khi xác nhận xóa
document.getElementById('confirmDeleteButton').addEventListener('click', function () {
    if (partnerToDeleteId) {
        const rows = Array.from(document.querySelectorAll('#partnerTableBody tr'));
        const indexToDelete = rows.findIndex(row => row.cells[1].textContent === partnerToDeleteId);

        if (indexToDelete !== -1) {
            tableBody.removeChild(rows[indexToDelete]);
            saveToLocalStorage();
        }
        partnerToDeleteId = null;
        deleteModal.hide();
        toastDelete.show();
    }
});

// Hàm xử lý chỉnh sửa đối tác
function editPartner(id) {
    const rows = Array.from(document.querySelectorAll('#partnerTableBody tr'));
    const rowToEdit = rows.find(row => row.cells[1].textContent === id);

    if (rowToEdit) {
        // Lấy thông tin từ hàng được chọn
        const name = rowToEdit.cells[2].textContent;
        const specialization = rowToEdit.querySelector('.specialization-cell').getAttribute('data-full-specialization');
        const address = rowToEdit.cells[5].textContent;

        // Điền thông tin vào form chỉnh sửa
        document.getElementById('partner-name').value = name;
        document.getElementById('partner-specialization').value = specialization;
        document.getElementById('partner-address').value = address;

        // Mở modal chỉnh sửa
        const editModal = new bootstrap.Modal(document.getElementById('exampleModal'));

        // Thay đổi nút "Thêm đối tác" thành "Cập nhật"
        const saveButton = document.getElementById('savePartnerButton');
        saveButton.textContent = 'Cập nhật';

        // Lưu lại hàm gốc
        const originalHandler = savePartnerButton.onclick;

        // Xử lý cập nhật
        savePartnerButton.onclick = function (e) {
            e.preventDefault();

            const newName = document.getElementById('partner-name').value.trim();
            const newSpecialization = document.getElementById('partner-specialization').value.trim();
            const newAddress = document.getElementById('partner-address').value.trim();

            if (newName && newAddress && newSpecialization) {
                // Cập nhật thông tin trong bảng
                rowToEdit.cells[2].textContent = newName;
                rowToEdit.querySelector('.specialization-cell').setAttribute('data-full-specialization', newSpecialization);
                rowToEdit.cells[5].textContent = newAddress;

                // Tạo lại các thẻ chuyên ngành
                const specializations = newSpecialization.split(',').map(s => s.trim());
                const maxVisibleTags = 3;
                let specializationHTML = '';

                if (specializations.length > 0) {
                    const visibleTags = specializations.slice(0, maxVisibleTags);
                    const hiddenCount = specializations.length - maxVisibleTags;

                    visibleTags.forEach(spec => {
                        const color = getSpecializationColor(spec);
                        specializationHTML += `<span class="specialization-tag" style="background-color: ${color}">${spec}</span>`;
                    });

                    if (hiddenCount > 0) {
                        const hiddenTags = specializations.slice(maxVisibleTags).join(', ');
                        specializationHTML += `<span class="more-tags" title="${hiddenTags}">+${hiddenCount}</span>`;
                    }
                }

                rowToEdit.querySelector('.specialization-cell').innerHTML = specializationHTML;

                // Lưu vào Local Storage
                saveToLocalStorage();

                // Đóng modal
                editModal.hide();

                // Khôi phục lại nút ban đầu
                saveButton.textContent = 'Thêm đối tác';
                savePartnerButton.onclick = originalHandler;
            } else {
                alert("Vui lòng điền đầy đủ thông tin");
            }
        };

        editModal.show();
    }
}

// Hàm xử lý tải ảnh
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            previewImageElement.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

// Hàm trigger file input
function triggerFile() {
    document.getElementById('file-input').click();
}

// Hàm xử lý import từ file
function handleFile(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                const data = JSON.parse(e.target.result);
                if (Array.isArray(data)) {
                    data.forEach(partner => {
                        const newId = getNextId();
                        addPartnerRow(newId, partner.name, partner.specialization, partner.address);
                    });
                    saveToLocalStorage();
                    alert('Import dữ liệu thành công!');
                } else {
                    alert('File không đúng định dạng!');
                }
            } catch (error) {
                alert('Lỗi khi đọc file: ' + error.message);
            }
        };
        reader.readAsText(file);
    }
}

// Tải dữ liệu khi trang được tải
document.addEventListener('DOMContentLoaded', function () {
    loadFromLocalStorage();

    // Thiết lập sự kiện cho input file ảnh
    document.getElementById('upload-input').addEventListener('change', handleImageUpload);
});