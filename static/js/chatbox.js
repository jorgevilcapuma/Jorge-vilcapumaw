let isLoading = false;
let hasWelcomed = false;

const toggle = document.getElementById('chat-toggle');
const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const quickReplies = document.getElementById('quick-replies');
const input = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

function openState(isOpen) {
  chatWindow.classList.toggle('open', isOpen);
  chatWindow.setAttribute('aria-hidden', String(!isOpen));
  toggle.querySelector('.icon-chat').style.display = isOpen ? 'none' : 'block';
  toggle.querySelector('.icon-close').style.display = isOpen ? 'block' : 'none';
}

toggle.addEventListener('click', () => {
  const isOpen = !chatWindow.classList.contains('open');
  openState(isOpen);
  if (isOpen && !hasWelcomed && chatMessages.children.length === 0) {
    showWelcome();
    hasWelcomed = true;
  }
});

function showWelcome() {
  addMessage('bot', '¡Hola! 🌺 Soy el asistente de **Tuta Wayta**.\n¿En qué puedo ayudarte hoy? Puedo contarte sobre nuestros productos, quiénes somos, beneficios de la pitahaya o cómo contactarnos.');
}

function addMessage(role, text) {
  const msg = document.createElement('div');
  msg.classList.add('msg', role);

  const bubble = document.createElement('div');
  bubble.classList.add('msg-bubble');
  bubble.innerHTML = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');

  const time = document.createElement('div');
  time.classList.add('msg-time');
  time.textContent = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

  msg.appendChild(bubble);
  msg.appendChild(time);
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.classList.add('msg', 'bot');
  div.id = 'typing';
  div.innerHTML = '<div class="msg-bubble" style="padding:8px 14px"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typing = document.getElementById('typing');
  if (typing) typing.remove();
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getSimulatedReply(userText) {
  const text = normalizeText(userText);

  if (/\b(hola|buenas|buenos dias|buenas tardes|buenas noches)\b/.test(text)) {
    return pickRandom([
      'Hola, que gusto saludarte. Soy el asistente de **Tuta Wayta** y puedo ayudarte con horarios, productos, envios, ubicacion y contacto.',
      'Hola, bienvenido a **Tuta Wayta**. Si quieres, te doy datos rapidos sobre pedidos, horarios o productos.',
      'Hola, estoy para ayudarte. Preguntame por horarios, ubicacion, contacto o los productos que ofrecemos.'
    ]);
  }

  if (/\b(pedido|comprar|compra|quiero un pedido|hacer un pedido)\b/.test(text)) {
    return pickRandom([
      'Claro, te ayudo con eso. Puedes escribirnos por el formulario o al **+51 987 654 321** y coordinamos tu pedido.',
      'Perfecto. Si deseas hacer un pedido, dejanos tu nombre, distrito y producto de interes para orientarte mejor.',
      'Con gusto. Escribenos por el chat o al **contacto@tutawayta.org** y te guiamos paso a paso.'
    ]);
  }

  if (/\b(hora|horario|abren|atienden|atencion)\b/.test(text)) {
    return pickRandom([
      'Atendemos de **lunes a sabado, de 8:00 a.m. a 6:00 p.m.**.',
      'Nuestro horario es de **lunes a sabado, 8:00 a.m. a 6:00 p.m.**. Si escribes fuera de ese horario, igual te respondemos luego.',
      'Estamos disponibles de **8:00 a.m. a 6:00 p.m., de lunes a sabado**.'
    ]);
  }

  if (/\b(producto|productos|precio|precios|catalogo|catologo)\b/.test(text)) {
    return pickRandom([
      'Estos son nuestros productos principales:\n- **Pitahaya Fresca** (1 kg): S/ 25.00\n- **Pitahaya Deshidratada** (100 g): S/ 18.00\n- **Pulpa Congelada** (400 g): S/ 20.00\n- **Pack Degustacion**: S/ 35.00',
      'Manejamos pitahaya fresca, deshidratada, pulpa congelada y pack degustacion. Si quieres, te cuento uno por uno.',
      'Tenemos varias presentaciones de pitahaya. Si te interesa, te paso la opcion mas conveniente segun lo que buscas.'
    ]);
  }

  if (/\b(envio|envios|delivery|entrega|reparto)\b/.test(text)) {
    return pickRandom([
      'Sí, realizamos envios. En **Lima** el tiempo estimado es de **24 horas** y en **provincias** de **48 a 72 horas**.',
      'Hacemos envios segun destino y disponibilidad. Si me dices tu distrito o ciudad, te orientamos mejor.',
      'Claro, trabajamos con entregas en Lima y provincias. Indicanos tu ubicacion y vemos la mejor opcion.'
    ]);
  }

  if (/\b(contacto|correo|email|telefono|whatsapp|numero|llamar)\b/.test(text)) {
    return pickRandom([
      'Puedes escribirnos a **contacto@tutawayta.org** o llamarnos al **+51 987 654 321**.',
      'Claro, nuestro contacto es **contacto@tutawayta.org** y el telefono **+51 987 654 321**.',
      'Si prefieres hablar directo, estamos en **contacto@tutawayta.org** y **+51 987 654 321**.'
    ]);
  }

  if (/\b(donde|ubicacion|direccion|canete|cañete|lima|ica)\b/.test(text)) {
    return pickRandom([
      'Estamos en **Valle de Cañete, Lima**. Tambien puedes ver la ubicacion exacta en el mapa de esta pagina.',
      'Nuestra base esta en **Valle de Cañete, Lima**. Si quieres, te orientamos con referencia o ruta.',
      'Nos ubicamos en **Valle de Cañete, Lima**. El mapa de esta pagina te muestra el punto exacto.'
    ]);
  }

  if (/\b(beneficio|beneficios|pitahaya|salud|nutricion)\b/.test(text)) {
    return pickRandom([
      'La pitahaya aporta antioxidantes, fibra y vitamina C. Tambien puede ayudar a la digestion y a la hidratacion.',
      'Es una fruta ligera y nutritiva, rica en fibra, antioxidantes y vitamina C.',
      'La pitahaya es una excelente opcion por su aporte de fibra, antioxidantes y frescura natural.'
    ]);
  }

  return pickRandom([
    'Gracias por tu mensaje. Si quieres, puedo ayudarte con **horarios**, **productos**, **envios**, **ubicacion** o **contacto**.',
    'No estoy seguro de esa consulta, pero si me preguntas por horarios, pedidos o contacto, te respondo al instante.',
    'Si deseas, te doy informacion rapida sobre pedidos, productos o como contactarnos.'
  ]);
}

async function sendMessage(userText) {
  if (!userText.trim() || isLoading) return;

  isLoading = true;
  quickReplies.style.display = 'none';
  addMessage('user', userText);
  input.value = '';
  input.style.height = 'auto';
  sendBtn.disabled = true;
  showTyping();

  setTimeout(() => {
    removeTyping();
    addMessage('bot', getSimulatedReply(userText));
    isLoading = false;
    sendBtn.disabled = false;
    input.focus();
  }, 500);
}

function sendQuick(text) {
  sendMessage(text);
}

input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 100) + 'px';
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage(input.value);
  }
});

sendBtn.addEventListener('click', () => sendMessage(input.value));
