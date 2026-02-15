// ===============================
// Inicialização do EmailJS
// ===============================
emailjs.init("JmPtTNFkWcB1Dbtol");
// ===============================
// Seleção de elementos do DOM
// ===============================JmPtTNFkWcB1Dbtol
const form = document.getElementById("form-contato");
const nome = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");
const btnEnviar = document.getElementById("btn-enviar");

// Segurança: verifica se o formulário existe
if (!form) {
  console.error("Formulário não encontrado!");
}

// ===============================
// Configuração do EmailJS
// ===============================
const serviceID = "service_gla7b8l";
const templateID = "template_y1a324a";

// ===============================
// Validação de Email (REGEX)
// ===============================
const isEmailValid = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

// ===============================
// Funções de Erro
// ===============================
const setError = (input, msg) => {
  const error = document.getElementById(`erro-${input.id}`);
  if (!error) return; // evita erro caso não exista
  error.textContent = msg;
  input.classList.add("input-erro");
};

const clearError = (input) => {
  const error = document.getElementById(`erro-${input.id}`);
  if (!error) return;
  error.textContent = "";
  input.classList.remove("input-erro");
};

// ===============================
// Validação do Formulário
// ===============================
const validarFormulario = () => {
  let valido = true;

  [nome, email, message].forEach(clearError);

  if (!nome.value.trim()) {
    setError(nome, "Digite seu nome");
    valido = false;
  }

  if (!email.value.trim()) {
    setError(email, "Digite seu e-mail");
    valido = false;
  } else if (!isEmailValid(email.value)) {
    setError(email, "E-mail inválido");
    valido = false;
  }

  if (!message.value.trim()) {
    setError(message, "Digite uma mensagem");
    valido = false;
  }

  return valido;
};

// ===============================
// Controle de Loading
// ===============================
const toggleLoading = (estado) => {
  btnEnviar.disabled = estado;

  const texto = btnEnviar.querySelector(".texto-btn");
  const loading = btnEnviar.querySelector(".loading");

  if (texto && loading) {
    texto.style.display = estado ? "none" : "inline";
    loading.style.display = estado ? "inline" : "none";
  }
};

// ===============================
// Envio de Email (Async/Await)
// ===============================
const enviarEmail = async () => {
  return emailjs.send(serviceID, templateID, {
    name: nome.value.trim(),
    email: email.value.trim(),
    message: message.value.trim(),
  });
};

// ===============================
// Evento Submit
// ===============================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validarFormulario()) return;

  try {
    toggleLoading(true);

    await enviarEmail();

    Toastify({
      text: "Mensagem enviada com sucesso!",
      duration: 3000,
      style: {
        background: "#28a745",
      },
    }).showToast();
    form.reset();
  } catch (error) {
    Toastify({
      text: "Erro ao enviar. Tente novamente.",
      duration: 3000,
      gravity: "top",
      position: "right",
      style: {
        background: "#dc3545",
      },
    }).showToast();

    console.error("Erro:", error);
  } finally {
    toggleLoading(false);
  }
});
