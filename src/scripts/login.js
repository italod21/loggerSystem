const email = document.querySelector("#user-login");
const password = document.querySelector("#user-password");
const checkbox = document.querySelector("#checkbox-password");
const loginBtn = document.querySelector(".btn");

loginBtn.addEventListener("click", (e) => {

    e.preventDefault();

    const emailValue = email.value;
    const passwordValue = password.value;

    if (emailValue === '' || passwordValue === '') {
        alert("Preencha todos os campos!");
        return;
    }

    const emailSession = sessionStorage.getItem("email");
    const passwordSession = sessionStorage.getItem("senha");

    if (emailValue !== emailSession || passwordValue !== passwordSession) {
        alert("E-mail ou senha incorretos!");
        return;
    }

    alert("Acesso permitido");

});

checkbox.addEventListener("change", () => {

    const type = password.getAttribute("type");

    if (type === "password") {
        password.setAttribute("type", "text");
        return;
    }

    password.setAttribute("type", "password");

});




