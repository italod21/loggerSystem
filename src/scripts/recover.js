const email = document.querySelector("#email-recover");
const senha = document.querySelector("#password-recover");
const senha2 = document.querySelector("#password2-recover");
const checkbox = document.querySelector("#show");
const btn = document.querySelector(".btn");

btn.addEventListener("click", (e) => {

    e.preventDefault();

    const emailValue = email.value;
    const senhaValue = senha.value;
    const senha2Value = senha2.value; 

    if (emailValue === '' || senhaValue === '' || senha2Value === '') {
        alert("Preencha todos os campos!");
        return;        
    }

    const usuario = sessionStorage.getItem("email");

    if (usuario !== emailValue) {
        alert("Nome de usuário incorreto!");
        return;
    }

    if (senhaValue !== senha2Value) {
        alert("As senhas precisam ser iguais!");
        return;
    }

    sessionStorage.setItem("senha", senhaValue);

    alert("Senha atualizada com sucesso!");

    window.location.href = "./login.html";

});

checkbox.addEventListener("change", (e) => {
    e.preventDefault();

    const type = senha.getAttribute("type");

    if (type === "password") {
        senha.setAttribute("type", "text");
        senha2.setAttribute("type", "text");
        return;
    }

    senha.setAttribute("type", "password");
    senha2.setAttribute("type", "password");
})




