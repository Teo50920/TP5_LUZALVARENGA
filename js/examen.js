// Inicializar EmailJS con tu Public Key
emailjs.init("S0xddOlIPAvVX1aBP");

document.getElementById("formExamen").addEventListener("submit", function(e){
  e.preventDefault();

  // service_srah9ow & template_04chcoq (proporcionados)
  emailjs.sendForm("service_srah9ow", "template_04chcoq", this)
    .then(() => {
      alert("Examen enviado correctamente. ¡Gracias!");
      this.reset();
    })
    .catch((err) => {
      console.error("EmailJS Examen error:", err);
      alert("Ocurrió un error al enviar el examen.");
    });
});

