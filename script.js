import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("senha");

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const auth = window.auth;

// =========================
// CRIAR CONTA
// =========================
registerBtn.addEventListener("click", async () => {

    const email = emailInput.value;
    const senha = senhaInput.value;

    if (!email || !senha) {
        alert("Preencha email e senha.");
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
        alert("Conta criada com sucesso!");
        console.log("Usuário:", userCredential.user);
    } catch (error) {
        alert("Erro ao criar conta: " + error.message);
        console.error(error);
    }

});

// =========================
// LOGIN
// =========================
loginBtn.addEventListener("click", async () => {

    const email = emailInput.value;
    const senha = senhaInput.value;

    if (!email || !senha) {
        alert("Preencha email e senha.");
        return;
    }

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, senha);
        alert("Login realizado com sucesso!");
        console.log("Usuário logado:", userCredential.user);
    } catch (error) {
        alert("Erro no login: " + error.message);
        console.error(error);
    }

});