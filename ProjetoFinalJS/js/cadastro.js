const formCadastro = document.getElementById("formCadastro");

function mostrarAlerta(mensagem) {
    if (typeof jAlertWifi === "function") {
        jAlertWifi(mensagem);
    } else if (typeof alertWifi === "function") {
        alertWifi(mensagem);
    } else {
        alert(mensagem);
    }
}

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nomeUsuario = document.getElementById("nomeUsuario").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (nomeUsuario === "" || senha === "" || confirmarSenha === "") {
        mostrarAlerta("Preencha todos os campos para realizar o cadastro.");
        return;
    }

    if (senha !== confirmarSenha) {
        mostrarAlerta("As senhas não conferem.");
        return;
    }

    const usuariosSalvos = localStorage.getItem("usuarios");
    const usuarios = usuariosSalvos ? JSON.parse(usuariosSalvos) : [];

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].usuario === nomeUsuario) {
            mostrarAlerta("Este nome de usuário já existe.");
            return;
        }
    }

    usuarios.push({
        usuario: nomeUsuario,
        senha: senha
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarAlerta("Cadastro concluído com sucesso!");
    window.location.href = "index.html";
});