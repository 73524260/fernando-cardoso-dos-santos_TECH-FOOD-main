const form = document.getElementById("formCadastro");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", cadastrarProduto);


const imagemInput = document.getElementById("imagem");
const preview = document.getElementById("preview-imagem");
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

imagemInput.addEventListener("change", function () {
    const file = imagemInput.files[0];
    if (!file) {
        preview.src = "";
        preview.style.display = "none";
        return;
    }

    
    if (!file.type.startsWith("image/")) {
        mensagem.textContent = "Selecione um arquivo de imagem válido.";
        mensagem.style.color = "red";
        imagemInput.value = "";
        preview.src = "";
        preview.style.display = "none";
        return;
    }

  
    if (file.size > MAX_SIZE) {
        mensagem.textContent = "Imagem muito grande (máx 5MB).";
        mensagem.style.color = "red";
        imagemInput.value = "";
        preview.src = "";
        preview.style.display = "none";
        return;
    }

   
    const url = URL.createObjectURL(file);
    preview.src = url;
    preview.style.display = "block";
});

async function cadastrarProduto(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const preco = document.getElementById("preco").value;
    const categoria = document.getElementById("categoria").value.trim();
    const imagemInput = document.getElementById("imagem");
    const arquivo = imagemInput.files[0];

    if (!nome || !descricao || !preco || !categoria || !arquivo) {
        mensagem.textContent = "Preencha todos os campos e selecione uma imagem!";
        mensagem.style.color = "red";
        return;
    }

    if (Number(preco) <= 0) {
        mensagem.textContent = "O preço deve ser maior que zero!";
        mensagem.style.color = "red";
        return;
    }

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("descricao", descricao);
    formData.append("preco", preco);
    formData.append("categoria", categoria);
    formData.append("imagem", arquivo);

    try {
        const resposta = await fetch(BASE_URL + "/produto", {
            method: "POST",
            body: formData
        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar");
        }

        mensagem.textContent = "Produto cadastrado com sucesso!";
        mensagem.style.color = "green";

        form.reset();
       
        preview.src = "";
        preview.style.display = "none";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);

    } catch (erro) {
        mensagem.textContent = "Erro ao cadastrar produto.";
        mensagem.style.color = "red";
        console.error(erro);
    }
}