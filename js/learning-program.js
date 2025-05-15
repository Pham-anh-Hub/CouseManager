const courseList = JSON.parse(localStorage.getItem("courseList"));

const indexCourse = window.location.href.split("?course=");
console.log("khóa học cần mở - ", courseList[indexCourse[1]]);
const targetCourse = courseList[indexCourse[1]]; // Khóa học cần mở
const listLearner = targetCourse.courseStudent || [];
let learningProgram = targetCourse.learningProgram || [];

const quantityLearner = document.querySelector(".quatity-learner");
quantityLearner.textContent = listLearner.length;

resetShow();

function renderLearningProgram() {
    console.log(learningProgram);
}


// let learningProgram = []; // Dùng để lưu dữ liệu từng đầu mục

function addItem() {
    document.querySelector(".empty-inform").style.display = "none";
    const container = document.querySelector(".bodyLearningCourse");

    const index = learningProgram.length - 1;
    learningProgram.push({
        id: Date.now(),
        title: "",
        description: "",
        learningMethod: "",
    });

    const newBlock = document.createElement("div");
    newBlock.className = `block-infor`;

    newBlock.innerHTML = `
        <div class="block-left">
            <img src="../assest/icon/list-skill.png" alt="" />
        </div>
        <div id="block-right-${index}" class="block-right">
            <div class="input-infor">
                <label for="">Tên đầu mục</label>
                <input class="name-title" type="text" placeholder="Kiến thức chuyên ngành"
                 />
            </div>
            <div class="describe">
                <label for="">Mô tả</label>
                <div class="input-discript">
                    <textarea></textarea>
                </div>
            </div>
            <div class="form-learning">
                <label for="">Hình thức học</label>
                <select onchange="updateField(${index})">
                    <option value="">Chọn hình thức</option>
                    <option value="video">Video bài giảng</option>
                    <option value="reading">Đọc bài viết / Bài tập về nhà</option>
                    <option value="quiz">Làm bài quiz</option>
                </select>
            </div>
            <button class="btn-delete">
                <img src="../assest/icon/delete-item.png" alt="" /> Xóa đầu mục
            </button>
        </div>
    `;

    container.appendChild(newBlock);

}
// Lấy input vào cho từng mục 




function updateField(index) {
    // Thêm hình thức học 
    console.log("index", index);

    const container = document.querySelector(".bodyLearningCourse");
    console.log(container);

    const newBlock = container.querySelectorAll(".block-infor"); // Lấy tất cả các khối thông tin của đầu mục đó
    console.log(newBlock);

    // Lấy vào khối chứa thông tin các input

    const blockRightInput = newBlock[index].querySelector(`#block-right-${index}`);
    console.log(blockRightInput);
    const formLearningBlock = blockRightInput.querySelector(".form-learning");

    const inputItem = blockRightInput.querySelector("input").value;
    const discriptItem = blockRightInput.querySelector("textarea").value;
    const selectMethod = formLearningBlock.querySelector("select").value;

    console.log(selectMethod);
    console.log(inputItem);
    console.log(discriptItem);


    if (inputItem == "" || discriptItem == "" || selectMethod == "") {
        Swal.fire({
            title: "Dữ liệu không để trống",
            icon: "question"
        });
    } else {
        if (selectMethod == "video") {
            formLearningBlock.innerHTML += `<div id="form-learning-present-${index}" class="form-learning-present">
                    <img
                        class="video-thumnail"
                        src=""
                        alt=""
                    />
                    <div class="present-discript">
                        <div class="title">
                        <span>Lesson 1.</span><span> Bài học khởi đầu</span>
                        <div
                            class="time-line"
                            style="
                            margin-top: 8px;
                            font-weight: 500;
                            font-size: 12px;
                            color: #667085;
                            "
                        >
                            <span>6:20:48</span> - <span>570 MB</span>
                        </div>
                        </div>
                        <div class="btn-base">
                        <button onclick="addThumnail(${index})" 
                            style="
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            width: fit-content;
                            "
                        >
                            <img
                            style="width: 16px; height: 13px"
                            src="../assest/icon/photo-icon.png"
                            alt="photo-icon"
                            />
                            <span>Thêm ảnh bìa</span>
                        </button>
                        <button onclick="addVid(${index})"
                            style="
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            width: fit-content;
                            "
                        >
                            <img
                            style="width: 14px; height: 16px"
                            src="../assest/icon/video-icon.png"
                            alt="video-icon"
                            />
                            <span>Tải video</span>
                        </button>
                        </div>
                    </div>
                    </div>`

        }
    }


}


function addThumnail(index) {
    console.log("addThumnaillink");

    const srcThumnail = prompt(`Nhập link ảnh`);
    document.querySelector(`#form-learning-present-${index}`).querySelector("img").src = srcThumnail;

}











// indexCourse[1]
function toUpdateInfor(indexCourse) {
    window.location.href = `update-infor-course.html?course=${indexCourse[1]}`
}
function tolearningProgram(indexCourse) {
    window.location.href = `learning-program.html?course=${indexCourse[1]}`
}
function toFAQ(indexCourse) {
    window.location.href = `FAQ.html?course=${indexCourse[1]}`
}
function tostudent(indexCourse) {
    window.location.href = `student-list.html?course=${indexCourse[1]}`
}
function resetShow() {
    let listFAQ = targetCourse.courseFAQ || [];
    if (listFAQ.length <= 0) {
        // document.querySelector(".empty-question").display = "block";
        document.querySelector(".empty-question").textContent = "Danh sách câu hỏi trống";
        document.querySelector(".number-question").textContent = "0";

    } else {
        // document.querySelector(".empty-question").display = "none";
        document.querySelector(".number-question").textContent = `${listFAQ.length}`;
    }
}