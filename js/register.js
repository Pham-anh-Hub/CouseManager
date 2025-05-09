// const accountList =





let currentIndex = 0;
const slides = document.querySelector('.slides');
const totalImages = document.querySelectorAll('.slides img').length;

setInterval(() => {
    currentIndex = (currentIndex + 1) % totalImages;
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}, 1500); // đổi ảnh mỗi 3 giây

