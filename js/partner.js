function triggerFile() {
    document.getElementById('file-input').click();
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const previewImage = document.getElementById('preview-image');
            previewImage.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}