function buscarPrimos() {
  var inicio = parseInt(document.getElementById("inicio").value);
  var fin = parseInt(document.getElementById("fin").value);
  var texto = "";
  var cantidad = 0;

  for (var n = inicio; n <= fin; n++) {
    var esPrimo = true;

    if (n < 2) {
      esPrimo = false;
    }
    for (var i = 2; i < n; i++) {
      if (n % i === 0) {
        esPrimo = false;
      }
    }

    if (esPrimo) {
      texto = texto + n + " ";
      cantidad = cantidad + 1;
    }
  }

  document.getElementById("resultado").innerHTML =
    "Cantidad de primos: " + cantidad + "<br>Son: " + texto;
}