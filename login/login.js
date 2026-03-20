let cred = [];

const s_name = document.querySelector("#s_name");
const s_pass = document.querySelector("#s_pass");
const regBtn = document.querySelector(".register");

const l_name = document.querySelector("#l_name");
const l_pass = document.querySelector("#l_pass");
const loginBtn = document.querySelector(".signin_btn");

const signupDiv = document.querySelector(".signup");
const loginDiv = document.querySelector(".login");
const signupToggle = document.querySelector("#signup_toggle");
const signinToggle = document.querySelector("#signin_toggle");

regBtn.addEventListener("click", () => {
    let newUser = {
        name: s_name.value.trim(),
        password: s_pass.value.trim()
    };

    if (newUser.name === "" || newUser.password === "") {
        alert("Please fill in all fields");
        return;
    }

    let alreadyExists = cred.some(user => user.name === newUser.name);

    if (alreadyExists) {
        alert("This username is already taken!");
    } else {
        cred.push(newUser);
        alert("Registration Successful!");

        s_name.value = "";
        s_pass.value = "";

        signupDiv.style.display = "none";
        loginDiv.style.display = "flex";
    }
});
loginBtn.addEventListener("click", () => {
    let userMatch = cred.find(user =>
        user.name === l_name.value.trim() && user.password === l_pass.value.trim()
    );

    if (userMatch) {
        alert("Welcome back, " + userMatch.name + "!");
        window.location.href = '/main/index.html';
    } else {
        alert("Invalid username or password.");
    }
});

signupToggle.addEventListener("click", () => {
    loginDiv.style.display = "none";
    signupDiv.style.display = "flex";
    l_name.value = "";
    l_pass.value = "";
});

signinToggle.addEventListener("click", () => {
    signupDiv.style.display = "none";
    loginDiv.style.display = "flex";
});
