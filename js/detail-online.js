const courseList = JSON.parse(localStorage.getItem("courseList"));
const indexCourse = window.location.href.split("?course=");
console.log("khóa học cần mở - ", courseList[indexCourse[1]]);
const courseOpen = courseList[indexCourse[1]];
const learningProgram = courseList[indexCourse[1]].learningProgram;
console.log(learningProgram);

// Khai baso cacs element
const bodyListBlock = document.querySelector(".body-list-block");
console.log(bodyListBlock);
const btn_list = document.querySelector(".foot-1");
const footerCourse1 = document.querySelector(".foot-2");
const footerCourse2 = document.querySelector(".foot-inf-2");
console.log(footerCourse1);
console.log(footerCourse2);



function render() {
  bodyListBlock.innerHTML = "";
  for (let i = 0; i < learningProgram.length; i++) {
    bodyListBlock.innerHTML += `<div onclick="openLesson(${learningProgram[i].id})" class="body-list">
                  <div class="list-item-1">
                    <span style="display: flex; align-items: center; gap: 8px"
                      ><span
                        ><img
                          src="../assest/icon/play-circle.png"
                          alt=""
                          style="width: 20px; height: 20px"
                      /></span>
                      <span style="font-weight: 600; font-size: 16px"
                        >${i + 1}. ${learningProgram[i].title} </span
                      >
                    </span>
    
                    <span style="height: 24px"
                      ><img
                        src="../assest/icon/Vector.png"
                        alt=""
                        style="width: 24px; height: 24px"
                    /></span>
                  </div>
                  <div class="list-item-2">
                    <a href="${learningProgram[i].learningSrcVid[0]}" target="blank" style="height: 16px"
                      ><img
                        src="../assest/icon/Video.png"
                        alt=""
                        style="width: 25px; height: 25px; cursor:pointer"
                    /></a>
                  </div>
                </div>`

  }
  footerCourse1.querySelector(".foot-text-1").textContent = courseOpen.courseName
  footerCourse1.querySelector(".foot-text-2").textContent = courseOpen.courseDiscript
  footerCourse2.innerHTML = "";
  for (let j = 0; j < courseOpen.learnedSkill.length; j++) {
    footerCourse2.innerHTML += `<div class="foot-content-text">
                  <span
                    ><img src="../assest/icon/check.png" alt="" class="check"
                  /></span>
                  <span style="width: 359px; height: 58px; color: #667085"
                    >${courseOpen.learnedSkill[j]}</span
                  >
                </div>`
  }


}
render();

document.querySelector(".closeIcon").onclick = () => {
  bodyListBlock.innerHTML = "";
  document.querySelector(".closeIcon").style.display = "none"
  document.querySelector(".iconOpen").style.display = "block"
}
document.querySelector(".iconOpen").onclick = () => {
  render();
  document.querySelector(".closeIcon").style.display = "block"
  document.querySelector(".iconOpen").style.display = "none"
}


function openLesson(id) {
  console.log("id - ", id);
  const lessonOpen = learningProgram.find((lesson) => lesson.id === id);
  console.log(lessonOpen);

  const videoElement = document.querySelector(".srcLearningVid");

  if (!lessonOpen || !videoElement) {
    console.error("Lesson or video element not found.");
    return;
  }

  videoElement.src = toEmbedUrl(lessonOpen.learningSrcVid[0]);
}


function toEmbedUrl(youtubeUrl) {
  const videoId = new URL(youtubeUrl).searchParams.get("v");
  return `https://www.youtube.com/embed/${videoId}`;
}













function exitShowPreview() {
  window.location.href = `update-infor-course.html?course=${indexCourse[1]}`
}















