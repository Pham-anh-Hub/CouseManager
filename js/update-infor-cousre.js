
const loginStatus = JSON.parse(localStorage.getItem("loginStatus"));
console.log("loginStatus", loginStatus);


const targetCourse = JSON.parse(localStorage.getItem("targetCourse"));
console.log("targetCourse", targetCourse);
const skillValues = targetCourse.learnedSkill;

if (loginStatus) {
    document.getElementById("expiredModal").style.display = "none";

    document.querySelector(".courseName").value = targetCourse.courseName
    document.querySelector(".learned-object").value = targetCourse.learnObject
    document.querySelector(".courseMajor").value = targetCourse.major
    document.querySelector(".training-organize").value = targetCourse.organization
    document.querySelector(".discription-course").value = targetCourse.courseDiscript
    document.querySelector(".courseCost").value = targetCourse.courseCost.toLocaleString().split(",").join(".");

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
    if (skillValues.length <= 0) {
        // document.querySelector("#error-skill").style.display = "block";
        // document.querySelector(".btn-add-skill").style.display = "none";

    } else {
        document.querySelector(".skill-block").innerHTML = "";
        // console.log(document.querySelector("#error-skill"));

        // document.querySelector("#error-skill").textContent = "";
        document.querySelector(".btn-add-skill").style.display = "block";

        for (let i = 0; i < skillValues.length; i++) {
            document.querySelector(".skill-block").innerHTML += `<div id="skill${i}" class="skill-item">
            <img
            style="width: 8px; height: 16px"
            src="../assest/icon/list-skill.png"
            alt=""
            />
            <input value="${skillValues[i]}" type="text"  id="" />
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
    console.log(skillValues[index]);
    skillValues.splice(index, 1);
    renderListSkill();


}