// --- MENÚ MÓVIL INTERACTIVO ---
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
});

// Cerrar menú al hacer clic en un enlace (Móvil)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        document.getElementById('mobileToggle').querySelector('i').className = 'fa-solid fa-bars';
    });
});

// --- MOTOR DEL CHATBOT NATIVO Y ECONÓMICO ---
const chatbotTrigger = document.getElementById('chatbotTrigger');
const chatbotWindow = document.getElementById('chatbotWindow');
const closeBot = document.getElementById('closeBot');
const chatbotBody = document.getElementById('chatbotBody');

chatbotTrigger.addEventListener('click', () => chatbotWindow.classList.toggle('active'));
closeBot.addEventListener('click', () => chatbotWindow.classList.remove('active'));

// Base de Conocimiento Estática (Cero costo de API)
const botKnowledge = {
    servicios: "Ofrecemos Gestión de RRSS, Creación de Contenido, Diseño Gráfico, Branding, Pauta Digital (Ads), Producción Audiovisual y Consultorías de Negocio.",
    contacto: "Puedes escribirnos directamente por WhatsApp al +51 987 654 321 o vía correo corporativo a hola@agenciamanada.com.",
    pymes: "¡Totalmente! Desarrollamos estrategias modulares adaptadas a los presupuestos y objetivos de crecimiento de pequeñas y medianas empresas.",
    ubicacion: "Nuestra base central operativa está en Lima, Perú, pero gestionamos proyectos y marcas de forma remota para toda Latinoamérica.",
    cotizacion: "Para recibir una cotización a medida, por favor completa el formulario de contacto al final de nuestra página web o envíanos un WhatsApp detallando tus objetivos."
};

function handleBotQuery(key) {
    const questions = {
        servicios: "¿Qué servicios ofrecen?",
        contacto: "¿Cómo los contacto?",
        pymes: "¿Trabajan con pequeñas empresas?",
        ubicacion: "¿Dónde están ubicados?",
        cotizacion: "¿Cómo solicito una cotización?"
    };

    // Imprimir mensaje del usuario
    appendMessage(questions[key], 'user');
    
    // Simular latencia de respuesta (Interacción humana)
    setTimeout(() => {
        appendMessage(botKnowledge[key], 'bot');
    }, 400);
}

function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = sender === 'user' ? 'msg-user' : 'msg-bot';
    msgDiv.innerText = text;
    chatbotBody.appendChild(msgDiv);
    // Auto scroll al final de la ventana de chat
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

// --- MOTOR DE BÚSQUEDA Y FILTRADO DEL BLOG ---
const blogSearch = document.getElementById('blogSearch');
const categoryButtons = document.querySelectorAll('.category-btn');
const blogCards = document.querySelectorAll('.blog-card');

function filterArticles() {
    const searchText = blogSearch.value.toLowerCase();
    const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-cat');

    blogCards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const description = card.querySelector('p').innerText.toLowerCase();
        const category = card.getAttribute('data-category');

        const matchesSearch = title.includes(searchText) || description.includes(searchText);
        const matchesCategory = activeCategory === 'all' || category === activeCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

blogSearch.addEventListener('input', filterArticles);

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        filterArticles();
    });
});