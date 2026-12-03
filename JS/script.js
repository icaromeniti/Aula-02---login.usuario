// #USAR ESTE CABEÇALHO EM TODOS ARQUIVOS CSS E HTML
//Descricao: Situação de Aprendizagem 02 - Introdução básica ao HTML e CSS
//nome_arquivo: script.js
//nome_exercicio: Situação de Aprendizagem 02 - Introdução básica ao HTML e CSS
//nome_aluno: Icaro Henrique Meniti Caron
//email_aluno: menitiicaro@gmail.com
//turma: WEBI-ISWO28-A 


// ========== LOGIN ==========

let formulario = document.getElementById("formLogin");

if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        let email = document.getElementById("email").value;
        let senha = document.getElementById("senha").value;

        if (email.trim() !== "" && senha.trim() !== "") {
            window.location.href = "perfil.html";
        } else {
            document.getElementById("erro").textContent =
                "Preencha o e-mail e a senha!";
        }
    });
}


// ========== PESQUISA DA TABELA ==========

// busca o campo de pesquisa pelo id
let campo = document.getElementById("pesquisa");

// só executa se o campo existir nesta página
if (campo) {

    // a cada tecla digitada...
    campo.addEventListener("keyup", function () {
        let texto = campo.value.toLowerCase();   // texto digitado, em minúsculo

        // pega todas as linhas da tabela
        let linhas = document.querySelectorAll("#tabela tr");

        // repete para cada linha (começa em 1 para não esconder o título)
        for (let i = 1; i < linhas.length; i++) {
            let conteudo = linhas[i].textContent.toLowerCase();  // texto da linha, em minúsculo

            // se a linha tem o texto digitado, mostra; se não, esconde
            linhas[i].style.display = conteudo.includes(texto) ? "" : "none";
        }
    });
}