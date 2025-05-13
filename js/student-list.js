const listLearner = JSON.parse(localStorage.getItem("courseList")).courseStudent || [{ id: 1, learnerCode: "PK10010", learnerName: "Nguyễn Văn A", learnerEmail: "nva@gmail.com" }, { id: 2, learnerCode: "PK10011", learnerName: "Nguyễn Văn B", learnerEmail: "nvb@gmail.com" }, { id: 3, learnerCode: "PK10013", learnerName: "Nguyễn Văn C", learnerEmail: "nvc@gmail.com" }];
console.log("listLearner - ", listLearner);
const listStudentTable = document.querySelector(".tbody");


const totalPerPage = 2;
let currentPage = 1; // Mặc định trang đầu tiên là 1
let totalPages;
let start = 0; // Biến cho vị trí bắt đầu
let end = 4; // Biến cho vị trí kết thúc
const btnPrevPage = document.querySelector(".prev-btn");
const btnNextPage = document.querySelector(".next-btn");

// Hàm render danh sách học viên
function renderStudentList(array) {
    console.log(array);
    // const courseList = JSON.parse(localStorage.getItem("courseList")) || []; // Lấy danh sách khóa học từ localStorage
    const listStudentTable = document.querySelector(".tbody");
    listStudentTable.innerHTML = ""; // Xóa nội dung cũ
    start = (currentPage - 1) * totalPerPage;
    end = currentPage * totalPerPage;

    if (end >= array.length) {
        end = array.length; // Nếu vị trí kết thúc theo công thức lớn hơn tổng số dự án trong mảng thì gán lại cho end bằng listProject.length luôn
    }
    for (let i = start; i < end; i++) {
        const learnerItem = document.createElement("tr");
        learnerItem.classList.add("course-item");
        learnerItem.innerHTML = `
            <td><input class="checkbox" type="checkbox" /></td>
                <td>${array[i].learnerCode}</td>
                <td style="display: flex; align-items: center; gap: 12px">
                  <img
                    style="width: 35px; height: 35px; border-radious: 50%"
                    src="../assest/img/Avatar-learner${Math.round(Math.random() * 10)}.png"
                    alt=""
                  />
                  <span>${array[i].learnerName}</span>
                </td>
                <td style="color: #667085">${array[i].learnerEmail}</td>
                <td class="deleteIcon">
                  <img src="../assest/icon/Delete.png" />
                </td>
                <td class="editIcon"><img src="../assest/icon/Edit.png" /></td>
        `;
        listStudentTable.appendChild(learnerItem);
    }


}

renderStudentList(listLearner);
renderPage(listLearner);
changePage(listLearner)


function renderPage(array) {
    // reset lại danh sách nút trang --> không bị lặp lại

    // total record - tổng số lượng project = listProject.length
    totalPages = Math.ceil(array.length / totalPerPage);
    document.querySelector(".total-pages").textContent = totalPages
    for (let i = 1; i <= totalPages; i++) {
        console.log("Trang số: ", i)

        // Kiểm tra xem trang nào đang được chọn --> thì active cho btn trang đó

        if (currentPage === i) {
            document.querySelector(".current-pages").textContent = i;
            document.querySelector(".total-pages").textContent = totalPages;
            document.querySelector(".current-pages").style.color = "#F24E1E";
            document.querySelector(".current-pages").style.fontWeight = "600";
        }
        //     //Kiểm tra điều kiện cho nút Next và disabled
        if (currentPage === totalPages) {
            btnNextPage.setAttribute("disabled", true);
        } else {
            btnNextPage.removeAttribute("disabled");
        }

        //     // Tương tự kiểm tra điều kiện cho nút Prev và disable
        if (currentPage === 1) {
            btnPrevPage.setAttribute("disabled", true);
        } else {
            btnPrevPage.removeAttribute("disabled");
        }


        start = (currentPage - 1) * totalPerPage;
        end = currentPage * totalPerPage;
    }
}
// Thêm sự kiện cho chuyển trang
function changePage(pages) {
    btnPrevPage.onclick = function () {
        //Thêm điều kiện kiểm tra, nếu vị trí nút hiện tại phải > 1
        if (currentPage > 1) {
            currentPage--;
            console.log("currentPage: ", currentPage);
            renderPage(pages);
            renderStudentList(pages);
        }
    };
    btnNextPage.onclick = function () {
        //Thêm điều kiện kiểm tra, nếu vị trí nút hiện tại phải > 1
        if (currentPage < totalPages) {
            currentPage++;
            console.log("currentPage: ", currentPage);
            renderPage(pages);
            renderStudentList(pages);
        }
    };
}
// Hết phần phân trang



