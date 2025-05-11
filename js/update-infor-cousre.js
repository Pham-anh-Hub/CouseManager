
const loginStatus = JSON.parse(localStorage.getItem("loginStatus"));

const targetCourse = JSON.parse(localStorage.getItem("targetCourse"));
console.log("targetCourse", targetCourse);

if (loginStatus === true) {
    document.querySelector(".courseName").value = targetCourse.courseName
    document.querySelector(".learned-object").value = targetCourse.learnObject
    document.querySelector(".courseMajor").value = targetCourse.major
    document.querySelector(".training-organize").value = targetCourse.organization
    document.querySelector(".discription-course").value = targetCourse.courseDiscript
    document.querySelector(".courseCost").value = `${targetCourse.courseCost.toLocaleString().split(",").join(".")} vnđ`







    document.querySelector(".cancel-update-btn").onclick = () => {
        window.history.back();
    };
}