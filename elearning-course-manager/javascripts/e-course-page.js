function openAddCourse() {
    document.querySelector(".model-add-course").style.display = "block";

    document.querySelector(".exit-model").onclick = () => {
        document.querySelector(".model-add-course").style.display = "none";
    }
    document.querySelector(".cancel-btn").onclick = () => {
        document.querySelector(".model-add-course").style.display = "none";
    }


}
