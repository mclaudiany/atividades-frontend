document
  .getElementById("cadastroForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (senha !== confirmarSenha) {
      alert("As senhas não são iguais!");
      return;
    }

    alert("Dados salvos com sucesso!");
    this.reset(); 
  });

// Máscara CPF
document.getElementById("cpf").addEventListener("input", function () {
  let valor = this.value.replace(/\D/g, ""); 
  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
  valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  this.value = valor;
});

// Máscara Telefone
document.getElementById("telefone").addEventListener("input", function () {
  let valor = this.value.replace(/\D/g, ""); 
  valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2"); 
  valor = valor.replace(/(\d{5})(\d{4})$/, "$1-$2"); 
  this.value = valor;
});
