// GAMESA+ | Prototipo académico interactivo
// Los puntos se guardan en el navegador mediante localStorage.
// El escaneo, las promociones y los canjes son demostrativos.

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const STARTING_POINTS = 250;
let points = Number(localStorage.getItem("gamesaPlusPoints"));
if (!Number.isFinite(points) || points < 0) points = STARTING_POINTS;

function savePoints() {
  localStorage.setItem("gamesaPlusPoints", String(points));
  $("#headerPoints").textContent = points;
  $("#rewardPoints").textContent = points;
  const progress = Math.min((points % 500) / 500 * 100, 100);
  $("#pointsProgress").style.width = `${progress}%`;
  const remaining = points >= 500 ? 500 - (points % 500 || 500) : 500 - points;
  $("#progressText").textContent = remaining === 0 ? "¡Nivel completado!" : `Te faltan ${remaining} puntos para tu siguiente nivel.`;
}
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 3000);
}
function addPoints(amount, reason) {
  points += amount;
  savePoints();
  toast(`¡Bien hecho! Sumaste ${amount} puntos por ${reason}.`);
}
savePoints();

// Menú móvil
$("#menuToggle").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => {
  $("#mainNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

// Escaneo simulado
$("#scanButton").addEventListener("click", () => {
  const code = $("#productCode").value.trim().toUpperCase();
  const message = $("#scanMessage");
  if (!code) {
    message.textContent = "Escribe primero el código de demostración.";
    message.style.color = "#e53924";
    return;
  }
  const used = JSON.parse(localStorage.getItem("gamesaUsedCodes") || "[]");
  if (code !== "GAMESA123") {
    message.textContent = "Código no reconocido. Para probar usa GAMESA123.";
    message.style.color = "#e53924";
    return;
  }
  if (used.includes(code)) {
    message.textContent = "Este código de prueba ya fue registrado.";
    message.style.color = "#a56a00";
    return;
  }
  used.push(code);
  localStorage.setItem("gamesaUsedCodes", JSON.stringify(used));
  addPoints(50, "registrar tu producto");
  message.textContent = "¡Código registrado! Ya tienes 50 puntos extra.";
  message.style.color = "#4f7b48";
  $("#productCode").value = "";
});

// Juegos
const gamePanel = $("#gamePanel");
function openGame(title, html) {
  $("#gameTitle").textContent = title;
  $("#gameContent").innerHTML = html;
  gamePanel.hidden = false;
  gamePanel.scrollIntoView({behavior:"smooth", block:"center"});
}
$("#closeGame").addEventListener("click", () => gamePanel.hidden = true);

$("#triviaStart").addEventListener("click", () => {
  openGame("Trivia Gamesa", `<div class="trivia-question"><span class="mini-label">PREGUNTA DE DEMOSTRACIÓN</span><h4>¿Qué puedes hacer en GAMESA+?</h4><div class="answer-list"><button data-answer="wrong">Solo consultar noticias</button><button data-answer="right">Jugar, descubrir recetas y ganar puntos</button><button data-answer="wrong">Comprar boletos directamente</button></div><p id="triviaFeedback" class="game-result" aria-live="polite"></p></div>`);
  $$("#gameContent [data-answer]").forEach(btn => btn.addEventListener("click", () => {
    if (btn.dataset.answer === "right") {
      $("#triviaFeedback").textContent = "¡Respuesta correcta! Ganaste 30 puntos.";
      if (!localStorage.getItem("gamesaTriviaWon")) {
        localStorage.setItem("gamesaTriviaWon", "yes");
        addPoints(30, "completar la trivia");
      } else $("#triviaFeedback").textContent = "¡Correcto! Ya habías recibido los puntos de esta trivia.";
    } else {
      $("#triviaFeedback").textContent = "¡Casi! Inténtalo de nuevo.";
    }
  }));
});

$("#memoryStart").addEventListener("click", startMemory);
function startMemory() {
  const icons = ["🍪","🍫","⭐","🥛","🍪","🍫","⭐","🥛"].sort(() => Math.random() - .5);
  let first = null, lock = false, matches = 0;
  openGame("Memoria Gamesa", `<p style="text-align:center;font-size:12px;color:#6d675f">Encuentra las cuatro parejas. ¡Tienes un intento nuevo!</p><div class="memory-board">${icons.map((_,i)=>`<button type="button" data-index="${i}" aria-label="Carta ${i+1}">?</button>`).join("")}</div><p class="game-result" id="memoryStatus" aria-live="polite">Parejas encontradas: 0 de 4</p>`);
  const cards = $$("#gameContent .memory-board button");
  cards.forEach((card, index) => card.addEventListener("click", () => {
    if (lock || card.classList.contains("matched") || card.textContent !== "?") return;
    card.textContent = icons[index];
    if (first === null) { first = card; return; }
    if (icons[Number(first.dataset.index)] === icons[index]) {
      first.classList.add("matched"); card.classList.add("matched");
      first = null; matches++;
      $("#memoryStatus").textContent = `Parejas encontradas: ${matches} de 4`;
      if (matches === 4) {
        $("#memoryStatus").textContent = "¡Lo lograste! Completaste el juego.";
        if (!localStorage.getItem("gamesaMemoryWon")) {
          localStorage.setItem("gamesaMemoryWon", "yes");
          addPoints(40, "completar Memoria Gamesa");
        } else $("#memoryStatus").textContent += " Los puntos de este juego ya fueron entregados.";
      }
    } else {
      lock = true;
      const previous = first; first = null;
      setTimeout(() => { previous.textContent = "?"; card.textContent = "?"; lock = false; }, 750);
    }
  }));
}

// Recetas
const recipes = {
  brownie: {title:"Brownies con Chokis", ingredients:["1 mezcla para brownies o tu receta favorita","Galletas Chokis troceadas","Los ingredientes que indique tu mezcla"],steps:["Prepara la mezcla siguiendo las instrucciones del empaque.","Incorpora algunos trozos de Chokis.","Hornea según las indicaciones de tu receta y deja enfriar antes de cortar."]},
  pay: {title:"Pay frío de galletas", ingredients:["Galletas Gamesa de tu preferencia","1 taza de crema para batir","Queso crema y un poco de leche condensada"],steps:["Tritura una parte de las galletas para formar la base.","Mezcla el queso crema con la crema y la leche condensada hasta integrar.","Alterna capas de crema y galleta; refrigera hasta que tenga consistencia."]},
  vasito: {title:"Postre en vasito", ingredients:["Galletas Gamesa trituradas","Yogur natural o crema batida","Fruta picada de tu preferencia"],steps:["Coloca una capa de galleta triturada en el fondo del vaso.","Agrega una capa de yogur o crema y después fruta.","Repite las capas y refrigera unos minutos antes de servir."]}
};
$$(".recipe-link").forEach(btn => btn.addEventListener("click", () => {
  const recipe = recipes[btn.dataset.recipe];
  const detail = $("#recipeDetail");
  detail.innerHTML = `<h3>${recipe.title}</h3><b>Ingredientes</b><ul>${recipe.ingredients.map(x=>`<li>${x}</li>`).join("")}</ul><b>Preparación</b><ol>${recipe.steps.map(x=>`<li>${x}</li>`).join("")}</ol><small>Idea de receta para el prototipo GAMESA+. Ajusta cantidades y tiempos según los ingredientes y equipo que utilices.</small>`;
  detail.hidden = false;
  detail.scrollIntoView({behavior:"smooth",block:"center"});
}));

// Canje de recompensas demostrativo
$$(".redeem").forEach(btn => btn.addEventListener("click", () => {
  const cost = Number(btn.dataset.cost);
  if (points < cost) {
    toast(`Te faltan ${cost - points} puntos para esta recompensa.`);
    return;
  }
  points -= cost;
  savePoints();
  toast(`Canje de demostración: ${btn.dataset.name}. Se descontaron ${cost} puntos.`);
}));

// Asistente Gami: respuestas predefinidas, no es IA conectada
const chatAnswers = {
  "¿Cómo gano puntos?":"Puedes sumar puntos al registrar códigos de productos y al participar en actividades dentro de GAMESA+. En este prototipo, prueba el código GAMESA123.",
  "¿Qué recetas hay?":"Tenemos ideas como brownies con Chokis, pay frío de galletas y postre en vasito. ¡Ve a la sección Recetas para conocerlas!",
  "¿Qué puedo canjear?":"En Recompensas encontrarás ejemplos de experiencias de cine, combos de antojo y sorpresas Gamesa. Los canjes son demostrativos."
};
$$(".chat-options button").forEach(btn => btn.addEventListener("click", () => {
  const question = btn.dataset.chat;
  const messages = $("#chatMessages");
  messages.insertAdjacentHTML("beforeend", `<p class="user-message">${question}</p><p class="bot-message">${chatAnswers[question]}</p>`);
  messages.scrollTop = messages.scrollHeight;
}));


// Verificación de imágenes locales: si algún archivo falta, muestra un recurso visual de respaldo.
document.querySelectorAll("img").forEach((image) => {
  image.addEventListener("error", () => {
    if (image.dataset.gamesaImageFallback) return;
    image.dataset.gamesaImageFallback = "true";
    image.removeAttribute("srcset");
    image.src = "img/hero-galletas.svg";
    image.alt = image.alt || "GAMESA+";
  }, { once: true });
});
