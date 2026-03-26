let idioma = "es";

const textos = {
  es: {
    instrucciones: "Esta app detecta personas cercanas, puedes dar corazones, ver rankings y encontrar compatibilidad.",
    radar: "Buscando personas cerca..."
  },
  en: {
    instrucciones: "This app detects nearby people, you can give hearts, see rankings and find compatibility.",
    radar: "Searching nearby people..."
  },
  fr: {
    instrucciones: "Cette application détecte les personnes proches, vous pouvez donner des cœurs.",
    radar: "Recherche de personnes..."
  }
};

// ================= PANTALLAS =================

function setLanguage(){
  let selected = document.querySelector('input[name="lang"]:checked');
  if(!selected){
    alert("Selecciona idioma");
    return;
  }

  idioma = selected.value;

  document.getElementById("languageScreen").classList.add("hidden");
  document.getElementById("introScreen").classList.remove("hidden");

  document.getElementById("introText").innerText = textos[idioma].instrucciones;
}

function goRegister(){
  document.getElementById("introScreen").classList.add("hidden");
  document.getElementById("registerScreen").classList.remove("hidden");
}

let user = {};

function register(){
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  if(age < 14){
    alert("Debes tener mínimo 14 años");
    return;
  }

  user = {
    nombre: name,
    edad: age,
    corazones: 0
  };

  document.getElementById("registerScreen").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  startRadar();
}

// ================= DATOS =================

let personasCerca = [
  {nombre: "Ana Lopez", corazones: 1800},
  {nombre: "Carlos Ruiz", corazones: 1600},
  {nombre: "Lucia Torres", corazones: 2000},
  {nombre: "Mario Diaz", corazones: 900},
  {nombre: "Sofia Perez", corazones: 1200}
];

// ================= VIP =================

function calcularVIP(){
  let ranking = [...personasCerca].sort((a,b)=>b.corazones-a.corazones);
  let puesto30 = ranking[29];

  if(puesto30 && puesto30.corazones >= 1729){
    ranking.forEach((p,i)=>{
      if(i < 30){
        p.vip = true;

        if(i < 5){
          p.rango = "Élite";
        } else if(i < 15){
          p.rango = "Recurrente";
        } else {
          p.rango = "Básico";
        }

      } else {
        p.vip = false;
        p.rango = null;
      }
    });
  }

  return ranking;
}

// ================= ANUNCIOS =================

let adsActivo = true;

function mostrarAnuncio(){
  if(!adsActivo) return;

  alert("📢 Anuncio: elimina anuncios con Premium $9.99/mes");
}

// ================= RADAR =================

function startRadar(){
  setInterval(()=>{

    mostrarAnuncio();

    let random = personasCerca[Math.floor(Math.random()*personasCerca.length)];

    document.getElementById("radarText").innerText =
      textos[idioma].radar + " → " + random.nombre;

  },5000);
}

// ================= RANKING =================

function openRanking(){
  let ranking = calcularVIP();

  let lista = ranking.map((p,i)=>`
    <div class="card">
      <h3>#${i+1} ${p.nombre}</h3>
      <p>❤️ ${p.corazones}</p>
      ${p.vip ? `<p>👑 ${p.rango}</p>` : ""}
    </div>
  `).join("");

  showModal(`
    <h2>🏆 Top 100</h2>
    ${lista}
    <button onclick="closeModal()">Cerrar</button>
  `);
}

// ================= BUSCAR / PERFILES =================

function openSearch(){
  let lista = personasCerca.map(p=>`
    <div class="card">
      <img src="https://picsum.photos/300?random=${Math.random()}">
      <h3>${p.nombre}</h3>
      <p>❤️ ${p.corazones}</p>
      <button onclick="like('${p.nombre}')">❤️ Me gusta</button>
      <button onclick="donar('${p.nombre}')">💰 Donar</button>
    </div>
  `).join("");

  showModal(`
    <h2>🔍 Descubrir</h2>
    ${lista}
    <button onclick="closeModal()">Cerrar</button>
  `);
}

// ================= DONACIONES =================

function donar(nombre){
  let monto = parseFloat(prompt("Monto mínimo 0.25"));

  if(isNaN(monto) || monto < 0.25){
    alert("Monto inválido");
    return;
  }

  let comision = monto * 0.10;
  let recibido = monto - comision;

  alert(
    "Donaste $" + monto +
    "\nComisión app: $" + comision.toFixed(2) +
    "\nUsuario recibe: $" + recibido.toFixed(2)
  );
}

// ================= CORAZONES =================

function like(nombre){
  user.corazones++;

  alert("❤️ Diste like a " + nombre);
}

// ================= CONFIG =================

function openConfig(){
  showModal(`
    <h2>Configuración ❤️</h2>

    <p>Idioma:</p>
    <button onclick="changeLang('es')">Español</button>
    <button onclick="changeLang('en')">English</button>
    <button onclick="changeLang('fr')">Français</button>

    <br><br>

    <button onclick="comprarPremium()">💎 Quitar anuncios</button>

    <br><br>

    <button onclick="closeModal()">Cerrar</button>
  `);
}

function changeLang(lang){
  idioma = lang;
  alert("Idioma cambiado");
}

// ================= PREMIUM =================

function comprarPremium(){
  adsActivo = false;
  alert("🎉 Ahora eres Premium (sin anuncios)");
}

// ================= MATCHES =================

function openMatches(){
  showModal(`
    <h2>⚖️ Compatibilidad</h2>
    <p>Próximamente sistema de preguntas</p>
    <button onclick="closeModal()">Cerrar</button>
  `);
}

// ================= MODAL =================

function showModal(content){
  let modal = document.getElementById("modal");
  modal.innerHTML = content;
  modal.classList.remove("hidden");
}

function closeModal(){
  document.getElementById("modal").classList.add("hidden");
  }
