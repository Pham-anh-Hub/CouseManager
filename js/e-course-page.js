// const courses = [
//     {
//         courseImg: "../assest/img/course1.png",
//         courseCode: "TK002341",
//         courseName: "Nhập môn lập trình C++",
//         link: "../html/update-infor-course.html",
//         organization: "FPT Software",
//         hours: 24,
//         level: 2
//     },
//     {
//         courseImg: "../assest/img/course1.png",
//         courseCode: "TK002341",
//         courseName: "Nhập môn lập trình Python",
//         link: "../html/update-infor-course.html",
//         organization: "Rikkei Academy",
//         hours: 32,
//         level: 2
//     },
//     {
//         courseImg: "../assest/img/course1.png",
//         courseCode: "TK002341",
//         courseName: "Nhập môn lập trình Python",
//         link: "../html/update-infor-course.html",
//         organization: "FPT",
//         hours: 16,
//         level: 3
//     },
//     {
//         courseImg: "../assest/img/course1.png",
//         courseCode: "TK002341",
//         courseName: "Nhập môn lập trình C++",
//         link: "../html/update-infor-course.html",
//         organization: "FPT Software",
//         hours: 24,
//         level: 2
//     },
//     {
//         courseImg: "../assest/img/course1.png",
//         courseCode: "TK002341",
//         courseName: "Nhập môn lập trình C++",
//         link: "../html/update-infor-course.html",
//         organization: "FPT Software",
//         hours: 24,
//         level: 2
//     }
// ];
const courseList = JSON.parse(localStorage.getItem("courseList")) || [];


const courseListContainer = document.querySelector(".tbody");
const modelAddCourse = document.querySelector(".model-add-course");
const submitBtn = document.querySelector(".submit-btn");
const importListCourse = document.querySelector(".import-list");
function exitModel() {
    modelAddCourse.style.display = "none";
    window.location.reload();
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

// Hàm render() dữ liệu khóa học
function renderCourseList(courses) {
    const courseListContainer = document.querySelector(".tbody");
    courseListContainer.innerHTML = ""; // Xóa nội dung cũ

    courseList.forEach(course => {
        const courseItem = document.createElement("tr");
        courseItem.classList.add("course-item");
        courseItem.innerHTML = `
            <td><input class="checkbox" type="checkbox" /></td>
                <td>TK002341</td>
                <td>
                  <a
                    style="text-decoration: none; color: #101828"
                    href="${course.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    >${course.courseName}</a
                  >
                </td>
                <td>${course.organization}</td>
                <td style="color:#667085;">${course.hours}</td>
                <td style="color:#667085;">${course.level}</td>
                <td class="deleteIcon">
                  <img src="../assest/icon/Delete.png" />
                </td>
                <td class="editIcon"><img src="../assest/icon/Edit.png" /></td>
        `;
        courseListContainer.appendChild(courseItem);
    });

}
renderCourseList(courseList);  // Gọi hàm renderCourseList để hiển thị danh sách khóa học ban đầu

// Thêm khóa học
function addCourseToList() {
    modelAddCourse.style.display = "block";
    document.querySelector(".input-course-name").addEventListener("keyup", () => {
        submitBtn.classList.replace("submit-btn", "submit-btn-active");
        if (document.querySelector(".input-course-name").value === "") {
            submitBtn.classList.replace("submit-btn-active", "submit-btn");
        }
    })
    // Nếu có bất kì trường nào được nhập thì chuyển submit-btn thành submit-btn-active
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
            // console.log("courseKkill -  ", skillInCourse);
            // console.log("courseCost -  ", courseCost);

        }









    });

}
