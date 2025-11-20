// Guarda y muestra el nombre; controla el tema (claro/oscuro)
const nombreInput = document.getElementById("nombreInput");
const btnGuardar = document.getElementById("btnGuardar");
const welcomeMsg = document.getElementById("welcomeMsg");
const themeToggle = document.getElementById("themeToggle");

// cargar usuario si existe
const stored = localStorage.getItem("usuario");
if(stored && welcomeMsg){
  welcomeMsg.textContent = `Bienvenido/a: ${stored}`;
  if(nombreInput) nombreInput.value = stored;
}

if(btnGuardar){
  btnGuardar.addEventListener("click", ()=>{
    const val = nombreInput.value.trim();
    if(!val){ alert("Por favor ingresa tu nombre y apellido"); return; }
    localStorage.setItem("usuario", val);
    if(welcomeMsg) welcomeMsg.textContent = `Bienvenido/a: ${val}`;
    alert("Nombre guardado");
  });
}

// Tema
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
if(savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

if(themeToggle){
  themeToggle.addEventListener("click", ()=>{
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "" : "dark";
    if(next) document.documentElement.setAttribute("data-theme","dark");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", next);
    themeToggle.textContent = next ? "☀️" : "🌙";
  });
}