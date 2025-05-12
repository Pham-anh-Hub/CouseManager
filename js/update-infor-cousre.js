
const loginStatus = JSON.parse(localStorage.getItem("loginStatus"));
console.log("loginStatus", loginStatus);


const targetCourse = JSON.parse(localStorage.getItem("targetCourse"));
console.log("targetCourse", targetCourse);
let skillValues = targetCourse.learnedSkill;
// const setUpdateBtn = document.querySelector(".setUpdate");

if (loginStatus) {
    document.getElementById("expiredModal").style.display = "none";
    renderInforCourse();


    renderListSkill();






    document.querySelector(".cancel-update-btn").onclick = () => {
        window.history.back();
    };
} else {
    // Giả lập hết hạn đăng nhập sau 5 giây (demo)
    setTimeout(() => {
        showExpiredModal();
    }, 3000);
}

function renderInforCourse() {
    document.querySelector(".courseName").value = targetCourse.courseName
    document.querySelector(".learned-object").value = targetCourse.learnObject
    document.querySelector(".courseMajor").value = targetCourse.major
    document.querySelector(".training-organize").value = targetCourse.organization
    document.querySelector(".discription-course").value = targetCourse.courseDiscript
    document.querySelector(".courseCost").value = targetCourse.courseCost.toLocaleString().split(",").join(".");
}

function showExpiredModal() {
    document.getElementById("expiredModal").style.display = "flex";
}
function redirectToLogin() {
    window.location.href = "../html/Home-page.html";
}
function renderListSkill() {

    console.log(targetCourse.learnedSkill);
    const skillBlock = document.querySelectorAll(".skill-block input");
    console.log(skillBlock);
    if (targetCourse.learnedSkill.length <= 0) {
        // document.querySelector("#error-skill").textContent = "Danh sách kĩ năng trống";
        document.querySelector(".btn-add-skill").style.display = "none";

        console.log("KHÔNG CÓ DỮ LIỆU");
        document.querySelector(".skill-block").innerHTML = "";



    } else {
        // document.querySelector("#error-skill").textContent = "";

        document.querySelector(".skill-block").innerHTML = "";
        console.log(document.querySelector("#error-skill"));

        document.querySelector(".btn-add-skill").style.display = "block";

        for (let i = 0; i < skillValues.length; i++) {
            document.querySelector(".skill-block").innerHTML += `<div id="skill${i}" class="skill-item">
            <img
            style="width: 8px; height: 16px"
            src="../assest/icon/list-skill.png"
            alt=""
            />
            <input value="${skillValues[i]}" type="text"  id="inputSkill" />
            <img
            onclick=deleteSkill(${i})
            style="width: 17px; height: 17px"
            src="../assest/icon/delete-skill.png"
            alt=""
            />
            </div>`
        }

    }
}
function deleteSkill(index) {
    console.log(document.querySelector(`#skill${index}`));

    console.log(index);

    console.log("cần xóa: ", skillValues[index]);

    console.log(skillValues[index]);
    skillValues.splice(index, 1);
    renderListSkill();


}

const newSkillList = []; // Mảng danh sách kĩ năng sau khi cập nhật
let index = skillValues.length || 0;

function addSkill() {
    console.log("skillValues.length", skillValues.length);

    document.querySelector(".skill-block")
        .insertAdjacentHTML("beforeend", `
    <div id="skill${index}" class="skill-item">
      <img style="width: 8px; height: 16px" src="../assest/icon/list-skill.png" alt="" />
      <input type="text" class="inputSkill" />
      <img onclick="deleteSkill(${index})" style="width: 17px; height: 17px" src="../assest/icon/delete-skill.png" alt="" />
    </div>
  `);

    const inputs = document.querySelectorAll(".skill-block input");
    const newInput = inputs[inputs.length - 1]; // lấy input mới nhất vừa thêm
    newInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            skillValues = [];
            inputs.forEach((input, i) => {
                skillValues.push(input.value);
                console.log(`${i}, ${input.value}`);
            });
            console.log(skillValues);
        }
    });

    index++;
}

function setUpdate() {
    const newCourseName = document.querySelector(".courseName").value;
    const newLearnerCourse = document.querySelector(".learned-object").value;
    const newCourseMajor = document.querySelector(".courseMajor").value;
    const newTrainingCourse = document.querySelector(".training-organize").value;
    const newDiscription = document.querySelector(".discription-course").value;
    const newCourseCost = document.querySelector(".courseCost").value.split(".").join("");

    console.log("update - ", newCourseName);
    console.log("update - ", newLearnerCourse);
    console.log("update - ", newCourseMajor);
    console.log("update - ", newTrainingCourse);
    console.log("update - ", newDiscription);
    console.log("update - ", skillValues);
    console.log("update - ", newCourseCost);


    targetCourse.courseName = document.querySelector(".courseName").value
    targetCourse.learnObject = document.querySelector(".learned-object").value
    targetCourse.major = document.querySelector(".courseMajor").value
    targetCourse.organization = document.querySelector(".training-organize").value
    targetCourse.courseDiscript = document.querySelector(".discription-course").value
    targetCourse.courseCost = Number(newCourseCost).toLocaleString("vi-VN")
    renderInforCourse();
}
