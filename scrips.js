const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

form?.addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;
    let tel = document.getElementById("tel").value;

    if (nombre === "" || email === "" || tel === "") {
        alert("Por favor llena todos los campos");
        return;
    }

    let li = document.createElement("li");
    li.textContent = nombre + " - " + email + " - " + tel;

    lista.appendChild(li);

    form.reset();
});
