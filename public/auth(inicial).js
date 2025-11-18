const API_URL = "http://localhost:3000/api";

async function cadastrarUsuario(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    try {
        const response = await fetch(`${API_URL}/cadastro`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, cpf, email, senha })
        });

        const data = await response.json();

        if (data.success) {
            alert(data.message);
            window.location.href = "login.html";
        } else {
            alert("Erro: " + data.message);
        }
    } catch (error) {
        console.error("Erro:", error);
        alert("Erro ao conectar ao servidor.");
    }
}

async function loginUsuario(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, senha })
        });

        const data = await response.json();

        if (data.success) {
            // Salvamos na sessão apenas para manter o usuário logado no front-end
            sessionStorage.setItem("usuarioLogado", JSON.stringify(data.usuario));
            alert("Login realizado com sucesso!");
            window.location.href = "destaques.html";
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error("Erro:", error);
        alert("Erro ao tentar fazer login.");
    }
}