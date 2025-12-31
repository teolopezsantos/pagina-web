// RECURSO JS 1: Intercambio de imágenes al hacer clic
// Define las imágenes alternativas para cada categoría
const imageAlternatives = {
    'images/category1.jpg': 'images/category1-alt.jpg',
    'images/category1-alt.jpg': 'images/category1.jpg',
    'images/category2.jpg': 'images/category2-alt.jpg',
    'images/category2-alt.jpg': 'images/category2.jpg'
};

function switchImage(imgElement) {
    const currentSrc = imgElement.getAttribute('src');
    const newSrc = imageAlternatives[currentSrc];
    
    if (newSrc) {
        // Añade efecto de transición
        imgElement.style.opacity = '0.5';
        
        setTimeout(() => {
            imgElement.setAttribute('src', newSrc);
            imgElement.style.opacity = '1';
        }, 200);
        
        console.log(`Imagen cambiada de ${currentSrc} a ${newSrc}`);
    }
}

// RECURSO JS 2: Campo de texto que cambia contenido de la web
function updateText() {
    const userInput = document.getElementById('userInput').value;
    const dynamicText = document.getElementById('dynamicText');
    
    if (userInput.trim() !== '') {
        // Efecto de fade out
        dynamicText.style.opacity = '0';
        
        setTimeout(() => {
            dynamicText.textContent = userInput;
            dynamicText.style.opacity = '1';
            dynamicText.style.backgroundColor = '#e3f2fd';
            dynamicText.style.borderLeftColor = '#2196f3';
        }, 300);
        
        // Limpiar el campo de entrada
        document.getElementById('userInput').value = '';
        
        console.log(`Texto actualizado a: ${userInput}`);
    } else {
        alert('Por favor, escribe un mensaje antes de actualizar.');
    }
}

// Permitir actualizar el texto presionando Enter
document.addEventListener('DOMContentLoaded', function() {
    const userInput = document.getElementById('userInput');
    
    if (userInput) {
        userInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                updateText();
            }
        });
    }
});

// RECURSO JS 3: Objeto en movimiento
// La estrella se mueve automáticamente con CSS animation
// Pero añadimos interactividad adicional con JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const movingStar = document.getElementById('movingObject');
    
    if (movingStar) {
        // Cambia el emoji de la estrella aleatoriamente cada 3 segundos
        const emojis = ['⭐', '✨', '🌟', '💫', '🌠'];
        let currentEmojiIndex = 0;
        
        setInterval(() => {
            currentEmojiIndex = (currentEmojiIndex + 1) % emojis.length;
            movingStar.textContent = emojis[currentEmojiIndex];
        }, 3000);
        
        // Añade efecto de parpadeo al pasar el ratón cerca
        document.addEventListener('mousemove', function(event) {
            const mouseX = event.clientX;
            const mouseY = event.clientY;
            const starRect = movingStar.getBoundingClientRect();
            const starX = starRect.left + starRect.width / 2;
            const starY = starRect.top + starRect.height / 2;
            
            const distance = Math.sqrt(
                Math.pow(mouseX - starX, 2) + Math.pow(mouseY - starY, 2)
            );
            
            // Si el ratón está cerca de la estrella (menos de 150px)
            if (distance < 150) {
                movingStar.style.transform = `scale(${1.5 - distance / 300})`;
            } else {
                movingStar.style.transform = 'scale(1)';
            }
        });
    }
});

// Efecto de scroll suave para los enlaces de navegación
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Animación de entrada para las tarjetas de categorías
document.addEventListener('DOMContentLoaded', function() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    categoryCards.forEach(card => {
        observer.observe(card);
    });
});

console.log('Script de Premios Innovación Digital cargado correctamente');
console.log('Funcionalidades activas:');
console.log('1. Intercambio de imágenes al hacer clic');
console.log('2. Campo de texto dinámico');
console.log('3. Objeto en movimiento (estrella flotante)');
