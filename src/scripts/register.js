const nome = document.querySelector("#nome-register");
const email = document.querySelector("#email-register");
const password = document.querySelector("#password-register");
const password2 = document.querySelector("#password2-register");
const checkbox = document.querySelector("#show");
const btn = document.querySelector(".btn");

btn.addEventListener("click", (e) => {

    e.preventDefault();

    const nomeValue = nome.value;
    const passwordValue = password.value;
    const password2Value = password2.value;
    const emailValue = email.value;

    if (nomeValue === '' || passwordValue === '' || emailValue === ''|| password2Value === '') {
        alert("Preencha todos os campos!");
        return;
    }

    if (passwordValue !== password2Value) {
        alert("As senhas precisam ser iguais!");
        return;
    }

    sessionStorage.setItem("nome", nomeValue);
    sessionStorage.setItem("email", emailValue);
    sessionStorage.setItem("senha", passwordValue);

    alert("Cadastro realizado com sucesso!");

    window.location.href = "./login.html";

});

checkbox.addEventListener("change", () => {

    const type = password.getAttribute("type");

    if (type === "password") {
        password.setAttribute("type", "text");
        password2.setAttribute("type", "text");
        return;
    }

    password.setAttribute("type", "password");
    password2.setAttribute("type", "password");

});