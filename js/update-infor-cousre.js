
const loginStatus = JSON.parse(localStorage.getItem("loginStatus"));
console.log("loginStatus", loginStatus);


const targetCourse = JSON.parse(localStorage.getItem("targetCourse"));
console.log("targetCourse", targetCourse);

if (loginStatus) {
    document.getElementById("expiredModal").style.display = "none";

    document.querySelector(".courseName").value = targetCourse.courseName
    document.querySelector(".learned-object").value = targetCourse.learnObject
    document.querySelector(".courseMajor").value = targetCourse.major
    document.querySelector(".training-organize").value = targetCourse.organization
    document.querySelector(".discription-course").value = targetCourse.courseDiscript
    document.querySelector(".courseCost").value = targetCourse.courseCost.toLocaleString().split(",").join(".");
}







document.querySelector(".cancel-update-btn").onclick = () => {
    window.history.back();
};
// else {
// //     // Giả lập hết hạn đăng nhập sau 5 giây (demo)
// //     setTimeout(() => {
// //         showExpiredModal();
// //     }, 3000);
// // }

function showExpiredModal() {
    document.getElementById("expiredModal").style.display = "flex";
}
function redirectToLogin() {
    window.location.href = "../html/Home-page.html";
}