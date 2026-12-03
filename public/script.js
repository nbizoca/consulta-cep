const API_URL = "http://localhost:3000/api/cep";

const form = document.getElementById("cep-form");
const inputCep = document.getElementById("cep");
const btnConsultar = document.getElementById("btn-consultar");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const resultado = document.getElementById("resultado");

const campos = {
  cep: document.getElementById("res-cep"),
  logradouro: document.getElementById("res-logradouro"),
  complemento: document.getElementById("res-complemento"),
  bairro: document.getElementById("res-bairro"),
  localidade: document.getElementById("res-localidade"),
  uf: document.getElementById("res-uf"),
};

// Máscara simples: 00000-000
inputCep.addEventListener("input", () => {
  let valor = inputCep.value.replace(/\D/g, "").slice(0, 8);
  if (valor.length > 5) {
    valor = valor.slice(0, 5) + "-" + valor.slice(5);
  }
  inputCep.value = valor;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  consultarCep();
});

function mostrarErro(mensagem) {
  errorBox.textContent = mensagem;
  errorBox.classList.remove("hidden");
}

function limparMensagens() {
  errorBox.textContent = "";
  errorBox.classList.add("hidden");
  resultado.classList.add("hidden");
}

function exibirEndereco(dados) {
  campos.cep.textContent = dados.cep || "-";
  campos.logradouro.textContent = dados.logradouro || "-";
  campos.bairro.textContent = dados.bairro || "-";
  campos.localidade.textContent = dados.localidade || dados.cidade || "-";
  campos.uf.textContent = dados.uf || dados.estado || "-";
  resultado.classList.remove("hidden");
}

async function obterMensagemDoBackend(response) {
  try {
    const corpo = await response.json();
    return corpo.message || corpo.mensagem || corpo.erro || corpo.error || null;
  } catch {
    return null;
  }
}

async function consultarCep() {
  limparMensagens();

  const cep = inputCep.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    mostrarErro("Informe um CEP válido com 8 dígitos.");
    inputCep.focus();
    return;
  }

  loading.classList.remove("hidden");
  btnConsultar.disabled = true;

  try {
    const response = await fetch(`${API_URL}/${cep}`);

    if (!response.ok) {
      const mensagemBackend = await obterMensagemDoBackend(response);

      let mensagem;
      switch (response.status) {
        case 400:
          mensagem = mensagemBackend || "CEP inválido.";
          break;
        case 404:
          mensagem = mensagemBackend || "CEP não encontrado.";
          break;
        case 500:
          mensagem = mensagemBackend || "Erro interno no servidor. Tente novamente mais tarde.";
          break;
        default:
          mensagem = mensagemBackend || `Erro inesperado (status ${response.status}).`;
      }
      throw new Error(mensagem);
    }

    const dados = await response.json();

    if (dados.erro === true) {
      throw new Error("CEP não encontrado.");
    }

    exibirEndereco(dados);
  } catch (error) {
    if (error instanceof TypeError) {
      mostrarErro("Não foi possível conectar ao servidor. Verifique sua conexão ou se o backend está em execução.");
    } else {
      mostrarErro(error.message);
    }
  } finally {
    loading.classList.add("hidden");
    btnConsultar.disabled = false;
  }
}
