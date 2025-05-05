const courses = [
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "FPT Software",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học

    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "Rikkei Academy",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "FPT",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "Rikkei Academy",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "FPT Software",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "Rikkei Academy",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    },
    {
        courseImg: "../assest/img/course1.png",
        courseCode: "TK002341",
        courseName: "Nhập môn lập trình C++",
        link: "../html/update-infor-course.html",
        organization: "FPT Software",
        hours: 24,
        learningDuration: 2,  // Thời gian học
        learningMethod: "E-learning", // Phương pháp học
        learnedSkill: [],
        learnObject: "Mới bắt đầu", // Đối tượng học
        major: `Công nghệ thông tin`, // Chuyên ngành
        courseDiscript: "Mô tả khóa học", // Mô tả khóa học
    }
];
const courseList = JSON.parse(localStorage.getItem("courseList")) || []; // Lấy danh sách khóa học từ localStorage
// const courseList = localStorage.setItem("courseList", JSON.stringify(courses)); // Lấy danh sách khóa học từ localStorage


const courseListContainer = document.querySelector(".tbody");
const modelAddCourse = document.querySelector(".model-add-course");
const submitBtn = document.querySelector(".submit-btn");
const importListCourse = document.querySelector(".import-list");
function exitModel() {
    modelAddCourse.style.display = "none";
    document.querySelector(".error-model").style.display = "none";

    reFreshModel();
}

// Hàm clone để mở hộp thoại tải file
function triggerFileInput() {
    document.querySelector(".import-clone").click();
}
// Xử lý file sau khi chọn
function importCourse() {
    // ?. giúp kiểm tra xem phần tử có tồn tại hay không trước khi truy cập thuộc tính files
    const file = document.querySelector(".import-clone")?.files[0];
    if (!file) return alert("Vui lòng chọn file hợp lệ.");

    const fileName = file.name.toLowerCase();
    const reader = new FileReader();

    // Kiểm tra định dạng file
    if (fileName.endsWith(".csv") || fileName.endsWith(".txt")) {
        reader.onload = e => {
            const lines = e.target.result.trim().split("\n");
            const courseList = lines.map(line => line.split(",").map(item => item.trim()));
            console.log("CSV/TXT:", courseList);
        };
        reader.readAsText(file);
        console.log(file);
    } else if (fileName.endsWith(".xlsx") || fileName.endsWith(".xls")) {
        reader.onload = e => {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: "array" });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const courseList = XLSX.utils.sheet_to_json(sheet, { header: 1 });
            console.log("Excel:", courseList);
        };
        reader.readAsArrayBuffer(file);
        console.log(file);

    } else {
        alert("Định dạng file không được hỗ trợ.");
    }


}



// Thêm khóa học
function addCourseToList() {
    modelAddCourse.style.display = "block";
    // Nếu có bất kì trường nào được nhập thì chuyển submit-btn thành submit-btn-active
    document.querySelector(".input-course-name").addEventListener("keyup", () => {
        submitBtn.classList.replace("submit-btn", "submit-btn-active");
        if (document.querySelector(".input-course-name").value === "") {
            submitBtn.classList.replace("submit-btn-active", "submit-btn");
        }
    })
    submitBtn.addEventListener("click", function () {
        const courseName = document.querySelector(".input-course-name").value;
        const studyObject = document.querySelector(".study-object").value;
        const hoursLesson = document.querySelector(".hours-learning").value;
        const majorTraining = document.querySelector(".major").value;
        const organizeTraining = document.querySelector(".organization").value;
        const courseDiscript = document.querySelector(".discription").value;
        const skillInCourse = document.querySelector(".skill-input").value;
        const courseCost = document.querySelector(".course-cost").value;
        if (!courseName || !studyObject || !hoursLesson || !majorTraining || !organizeTraining || !courseDiscript || !skillInCourse || !courseCost) {
            document.querySelector(".error-model").style.display = "block";
            document.querySelector(".error-model").textContent = `Vui lòng nhập thông tin hợp lệ`;
            const inputsAndSelects = document.querySelectorAll('.modal-body input, .modal-body select');
            console.log(inputsAndSelects);

            inputsAndSelects.forEach(element => {
                if (!element.value.trim()) {
                    element.classList.toggle('error-input'); // bạn có thể tạo class error để hiển thị viền đỏ chẳng hạn
                }
            });

        } else {
            // console.log("courseName -  ", courseName);
            // console.log("studyObject -  ", studyObject);
            // console.log("hoursLesson -  ", hoursLesson);
            // console.log("majorTraining -  ", majorTraining);
            // console.log("organizeTraining -  ", organizeTraining);
            // console.log("courseDiscript -  ", courseDiscript);
            // console.log("courseSkill -  ", skillInCourse);
            // console.log("courseCost -  ", courseCost);

            // in ra dnah sachs truowsc khi them
            console.log("courseList truoc khi them - ", courseList);
            const newCourse = {
                courseImg: "../assest/img/course1.png", // Hình ảnh khóa học
                courseCode: `TK00${Math.round(Math.random() * 1000)}`, // Mã khóa học
                courseName: courseName, // Tên khóa học
                link: "../html/update-infor-course.html", // Đường dẫn đến trang cập nhật thông tin khóa học
                hours: Math.round(Math.random() * 20), // Số giờ học
                learningDuration: hoursLesson,  // Thời gian học
                learningMethod: "E-learning", // Phương pháp học
                learnedSkill: [skillInCourse, skillInCourse], // Kỹ năng đã học
                learnObject: studyObject, // Đối tượng học
                major: majorTraining, // Chuyên ngành
                courseDiscript: courseDiscript, // Mô tả khóa học
                organization: organizeTraining,// Tổ chức đào tạo
            }
            courseList.push(newCourse); // Thêm khóa học mới vào danh sách khóa học
            // In danh sách khóa học sau khi thêm
            console.log("courseList sau khi them - ", courseList);
            renderCourseList(courseList); // Gọi hàm renderCourseList để hiển thị danh sách khóa học sau khi thêm
            // đóng model
            reFreshModel();
            modelAddCourse.style.display = "none";
        }
    });
}

// Hàm reFresh model khi đóng lại hoặc cần làm mới
function reFreshModel() {
    document.querySelector(".input-course-name").value = "";
    document.querySelector(".study-object").value = "";
    document.querySelector(".hours-learning").value = "";
    document.querySelector(".major").value = "";
    document.querySelector(".organization").value = "";
    document.querySelector(".discription").value = "";
    document.querySelector(".skill-input").value = "";
    document.querySelector(".course-cost").value = "";
}

// // Hàm render() dữ liệu khóa học
// function renderCourseList(courses) {
//     const courseListContainer = document.querySelector(".tbody");
//     courseListContainer.innerHTML = ""; // Xóa nội dung cũ

//     courseList.forEach(course => {
//         const courseItem = document.createElement("tr");
//         courseItem.classList.add("course-item");
//         courseItem.innerHTML = `
//             <td><input class="checkbox" type="checkbox" /></td>
//                 <td>${course.courseCode}</td>
//                 <td>
//                   <a
//                     style="text-decoration: none; color: #101828"
//                     href="${course.link}"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     >${course.courseName}</a
//                   >
//                 </td>
//                 <td>${course.organization}</td>
//                 <td style="color:#667085;">${course.hours}</td>
//                 <td style="color:#667085;">${course.learningDuration}</td>
//                 <td class="deleteIcon">
//                   <img src="../assest/icon/Delete.png" />
//                 </td>
//                 <td class="editIcon"><img src="../assest/icon/Edit.png" /></td>
//         `;
//         courseListContainer.appendChild(courseItem);
//     });

// }

// Hàm renderPage
const totalPerPage = 5;
let totalPages;
let start = 0; // Biến cho vị trí bắt đầu
let end = 4; // Biến cho vị trí kết thúc
// Mặc định giá trị bắt đầu vfa kết thúc cho danh sách trang đầu tiên

let currentPage = 1; // Mặc định trang đầu tiên là 1
// Hàm render danh sách dự án
function renderCourseList(courses) {
    const courseListContainer = document.querySelector(".tbody");
    courseListContainer.innerHTML = ""; // Xóa nội dung cũ
    start = (currentPage - 1) * totalPerPage;
    end = currentPage * totalPerPage;

    if (end >= courseList.length) {
        end = courseList.length; // Nếu vị trí kết thúc theo công thức lớn hơn tổng số dự án trong mảng thì gán lại cho end bằng listProject.length luôn
    }
    for (let i = start; i < end; i++) {
        const courseItem = document.createElement("tr");
        courseItem.classList.add("course-item");
        courseItem.innerHTML = `
            <td><input class="checkbox" type="checkbox" /></td>
                <td>${courseList[i].courseCode}</td>
                <td>
                  <a
                    style="text-decoration: none; color: #101828"
                    href="${courseList[i].link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    >${courseList[i].courseName}</a
                  >
                </td>
                <td>${courseList[i].organization}</td>
                <td style="color:#667085;">${courseList[i].hours}</td>
                <td style="color:#667085;">${courseList[i].learningDuration}</td>
                <td class="deleteIcon">
                  <img src="../assest/icon/Delete.png" />
                </td>
                <td class="editIcon"><img src="../assest/icon/Edit.png" /></td>
        `;
        courseListContainer.appendChild(courseItem);
    }
}
renderCourseList(courseList);  // Gọi hàm renderCourseList để hiển thị danh sách khóa học ban đầu
renderPage();

// Hàm render danh sách phân trang
function renderPage() {
    // reset lại danh sách nút trang --> không bị lặp lại
    BtnPageElement.innerHTML = "";

    // total record - tổng số lượng project = listProject.length
    totalPages = Math.ceil(filterProject.length / totalPerPage);
    for (let i = 1; i <= totalPages; i++) {
        console.log("Trang số: ", i);

        // Kiểm tra xem trang nào đang được chọn --> thì active cho btn trang đó
        if (currentPage === i) {
            btnPage.classList.add("buttonChild-Active");
        }
        //Kiểm tra điều kiện cho nút Next và disabled
        if (currentPage === totalPages) {
            btnNextPage.setAttribute("disabled", true);
        } else {
            btnNextPage.removeAttribute("disabled");
        }

        // Tương tự kiểm tra điều kiện cho nút Prev và disable
        if (currentPage === 1) {
            btnPrevPage.setAttribute("disabled", true);
        } else {
            btnPrevPage.removeAttribute("disabled");
        }

        // tạo event click cho button đại diện cho trang
        btnPage.addEventListener("click", function () {
            // Khi click vào từng button thì ==> gán lại giá trị cho currentPage  = giá trị mà nút bấm vào
            currentPage = i;
            console.log("currentPage: ", currentPage);
            renderPage(); // render lại số trang
            renderProjectList(filterProject);
        });
        BtnPageElement.appendChild(btnPage);
    }
    // start = (currentPage - 1) * totalPerPage;
    // end = currentPage * totalPerPage;
}

// Thêm sự kiện cho các nút chuyển trang
// btnPrevPage.addEventListener("click", function () {
//     //Thêm điều kiện kiểm tra, nếu vị trí nút hiện tại phải > 1
//     if (currentPage > 1) {
//         currentPage--;
//         renderPage();
//         renderProjectList(listProject);
//     }
// });
// btnNextPage.addEventListener("click", function () {
//     //Thêm điều kiện kiểm tra, nếu vị trí nút hiện tại phải > 1
//     if (currentPage < totalPages) {
//         currentPage++;
//         renderPage();
//         renderProjectList(listProject);
//     }
// });
// Hết phần phân trang
