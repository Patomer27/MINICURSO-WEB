const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  //limparErros();

  const nome = document.getElementById("firstname").value.trim();
  const sobrenome = document.getElementById("lastname").value.trim();

  const email = document.getElementById("email").value;
  const celular = document.getElementById("number").value;

  const senha = document.getElementById("password").value;
  const confirmar = document.getElementById("confirmPassword").value;

  let valido = true;

  if (!validarTamanho(nome, 3)) {
    valido = false;
  }

  if (!validarTamanho(sobrenome, 3)) {
    valido = false;
  }

  if (!validarTamanho(senha, 6)) {
    valido = false;
  }

  if (!validarEmail(email)) {
    valido = false;
}

if (!validarCelular(celular)){
    valido = false;

}

if (senha !== confirmar){
    valido = false;
}


if(valido){
    alert("deu tudo certo")
    form.requestFullscreen();
}
else{
    alert("deu tudo errado");
}

});

function validarTamanho(valor, minimo) {
  return valor.length >= minimo;
}

function validarEmail(valor) {
  return valor.includes("@");
}

function validarCelular(valor){
    return valor.replace(/\D/g, "").length >= 11; //(88) 9 9906 - 4578 --> 88999064578
}



