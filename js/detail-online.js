const courseList = JSON.parse(localStorage.getItem("courseList"));
const indexCourse = window.location.href.split("?course=");
console.log("khóa học cần mở - ", courseList[indexCourse[1]]);
const courseOpen = courseList[indexCourse[1]];
const learningProgram = courseList[indexCourse[1]].learningProgram;
const FAQList = courseOpen.courseFAQ;
console.log(FAQList);

console.log(learningProgram);

// Khai baso cacs element
const bodyListBlock = document.querySelector(".body-list-block");
console.log(bodyListBlock);
const btn_list = document.querySelector(".foot-1");
const footerCourse1 = document.querySelector(".foot-2");
const footerCourse2 = document.querySelector(".foot-inf-2");
const overView = document.querySelector(".btn-1")
const toFAQlist = document.querySelector(".btn-2")
console.log(footerCourse1);
console.log(footerCourse2);



function render() {
  document.querySelector(".FAQ-list").style.display = "none"
  bodyListBlock.innerHTML = "";
  for (let i = 0; i < learningProgram.length; i++) {
    bodyListBlock.innerHTML += `<div class="body-list">
                  <div class="list-item-1">
                    <span onclick="openLesson(${learningProgram[i].id})" style="display: flex; align-items: center; gap: 8px"
                      ><span
                        ><img
                          src="../assest/icon/play-circle.png"
                          alt=""
                          style="width: 26px; height: 26px"
                      /></span>
                      <span style="font-weight: 600; font-size: 22px"
                        >${i + 1}. ${learningProgram[i].title} </span
                      >
                    </span>
                    <span class="list-item-2">
                      <a href="${learningProgram[i].learningSrcVid[0]}" target="blank" style="height: 16px"
                        ><img
                          src="../assest/icon/Video.png"
                          alt=""
                          style="width: 25px; height: 25px; cursor:pointer"
                      /></a>
                    </span>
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

function renderFAQ() {
  document.querySelector(".FAQ-list").innerHTML = "";
  for (let i = 0; i < FAQList.length; i++) {
    document.querySelector(".FAQ-list").innerHTML += `<div class="FAQ-item">
                <span
                  >Câu hỏi ${i + 1}:
                  <div class="question-content">🤔 ${FAQList[i].question}?</div></span
                >
                <div class="answer-content">👉 ${FAQList[i].answer}</div>
              </div>`;
  }
}

toFAQlist.onclick = () => {
  document.querySelector(".FAQ-list").style.display = "block"
  toFAQlist.style = "padding: 10px;background-color: rgb(255, 227, 194);color: #932f08;"
  overView.style = "padding: 10px; color: #667085; background-color: white"
  renderFAQ();
  document.querySelector(".foot-2").style.display = "none";
  document.querySelector(".foot-3").style.display = "none";
}


overView.onclick = () => {
  document.querySelector(".FAQ-list").style.display = "none"
  overView.style = "padding: 10px;background-color: rgb(255, 227, 194);color: #932f08;"
  toFAQlist.style = "padding: 10px; color: #667085; background-color: white"
  render();
  document.querySelector(".foot-2").style.display = "flex";
  document.querySelector(".foot-3").style.display = "block";
}










