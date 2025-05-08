const accounts = [
    {
        id: 1,
        username: "Nguyen Van A",
        userEmail: "nva@gmail.com",
        password: "123456789",
    },
    {
        id: 2,
        username: "Nguyen Van B",
        userEmail: "nvc@gmail.com",
        password: "123456789",
    },
    {
        id: 3,
        username: "Nguyen Van C",
        userEmail: "nvc@gmail.com",
        password: "123456789",
    },
    {
        id: 4,
        username: "Nguyen Van D",
        userEmail: "nvd@gmail.com",
        password: "123456789",
    }
]

const loginButton = document.querySelector("#btn-login");
console.log(loginButton);

loginButton.onclick = function () {
    const inputEmail = document.querySelector("#user-email-input").value;
    const inputPassword = document.querySelector("#password-input").value;
    console.log("inputEmail", inputEmail);
    console.log("inputPassword", inputPassword);
    const findACcount = accounts.find((account) => account.userEmail === inputEmail);
    console.log("findACcount", findACcount);

    if (findACcount) {
        document.querySelector("#user-email-input").classList.remove("error");
        document.querySelector("#password-input").classList.remove("error");
        if (findACcount.password === inputPassword) {
            alert("Đăng nhập thành công");
            // window.location.href = "index.html";
        } else {
            alert("Mật khẩu không đúng");
        }
    } else {
        document.querySelector("#user-email-input").classList.add("error");
        document.querySelector("#password-input").classList.add("error");
    }



    // document.querySelector("#user-email-input").value = "";
    // document.querySelector("#password-input").value = "";
}

// 

document.querySelector("#user-email-input").onkeyup = function () {
    const inputEmail = document.querySelector("#user-email-input").value;
    const inputPassword = document.querySelector("#password-input").value;
    if (inputEmail === "" || inputPassword === "") {
        document.querySelector("#user-email-input").classList.remove("error");
        document.querySelector("#password-input").classList.remove("error");

    }
}