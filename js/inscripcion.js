// Inicializar EmailJS con tu Public Key
emailjs.init("S0xddOlIPAvVX1aBP");

document.getElementById("formInscripcion").addEventListener("submit", function(e){
  e.preventDefault();

  // service_qbe1q07 & template_ye9y1fo (proporcionados)
  emailjs.sendForm("service_qbe1q07", "template_ye9y1fo", this)
    .then(() => {
      alert("Inscripción enviada correctamente. ¡Gracias!");
      this.reset();
    })
    .catch((err) => {
      console.error("EmailJS Inscripción error:", err);
      alert("Ocurrió un error al enviar la inscripción.");
    });
});



