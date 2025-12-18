const form = document.getElementById("contactForm");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "" || email === "" || mensaje === "") {
        resultado.textContent = "❌ Complete todos los campos";
        resultado.style.color = "red";
        return;
    }

    resultado.textContent = "✅ Mensaje enviado correctamente";
    resultado.style.color = "#38bdf8";

    form.reset();
});
