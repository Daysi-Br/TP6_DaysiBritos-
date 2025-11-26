// Script de bienvenida interactiva
document.addEventListener('DOMContentLoaded', function() {
    // Mensaje de bienvenida inicial
    const mensajeBienvenida = document.getElementById('mensaje-bienvenida');
    const nombreUsuario = document.getElementById('nombre-usuario');
    
    // Función para solicitar nombre y apellido
    function solicitarNombre() {
        let nombre = '';
        let apellido = '';
        
        // Solicitar nombre
        while (!nombre.trim()) {
            nombre = prompt('¡Bienvenido! Por favor, ingresa tu nombre:');
            if (nombre === null) {
                nombre = 'Visitante';
                break;
            }
            if (!nombre.trim()) {
                alert('Por favor, ingresa un nombre válido.');
            }
        }
        
        // Solicitar apellido
        while (!apellido.trim()) {
            apellido = prompt('Ahora ingresa tu apellido:');
            if (apellido === null) {
                apellido = '';
                break;
            }
            if (!apellido.trim()) {
                alert('Por favor, ingresa un apellido válido.');
            }
        }
        
        // Guardar en localStorage
        localStorage.setItem('nombreUsuario', nombre.trim());
        localStorage.setItem('apellidoUsuario', apellido.trim());
        
        return { nombre: nombre.trim(), apellido: apellido.trim() };
    }
    
    // Mostrar información del usuario
    function mostrarInformacionUsuario() {
        const nombreGuardado = localStorage.getItem('nombreUsuario');
        const apellidoGuardado = localStorage.getItem('apellidoUsuario');
        
        if (nombreGuardado) {
            const nombreCompleto = apellidoGuardado ? 
                `${nombreGuardado} ${apellidoGuardado}` : nombreGuardado;
            
            mensajeBienvenida.textContent = `¡Bienvenido de nuevo, ${nombreGuardado}!`;
            nombreUsuario.textContent = `Usuario: ${nombreCompleto}`;
            
            // Efecto especial
            mensajeBienvenida.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                mensajeBienvenida.style.animation = '';
            }, 1000);
        } else {
            const usuario = solicitarNombre();
            const nombreCompleto = usuario.apellido ? 
                `${usuario.nombre} ${usuario.apellido}` : usuario.nombre;
            
            mensajeBienvenida.textContent = `¡Hola, ${usuario.nombre}! Es un placer tenerte aquí.`;
            nombreUsuario.textContent = `Usuario registrado: ${nombreCompleto}`;
            
            // Animación de celebración
            celebrarBienvenida();
        }
    }
    
    // Función de celebración
    function celebrarBienvenida() {
        const container = document.querySelector('.container');
        
        // Crear confeti
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confeti = document.createElement('div');
                confeti.className = 'confeti';
                confeti.style.left = Math.random() * 100 + 'vw';
                confeti.style.animationDuration = (Math.random() * 3 + 2) + 's';
                confeti.style.backgroundColor = getRandomColor();
                document.body.appendChild(confeti);
                
                // Remover confeti después de la animación
                setTimeout(() => {
                    confeti.remove();
                }, 5000);
            }, i * 100);
        }
    }
    
    // Función para color aleatorio
    function getRandomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Inicializar
    mostrarInformacionUsuario();
    
    // Efectos hover mejorados para botones
    const botones = document.querySelectorAll('.dropdown-btn, .btn-normal');
    botones.forEach(boton => {
        boton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        boton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        boton.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Estilos adicionales para confeti
const style = document.createElement('style');
style.textContent = `
    .confeti {
        position: fixed;
        top: -10px;
        width: 10px;
        height: 10px;
        background: #ff6b6b;
        animation: fall linear forwards;
        z-index: 1000;
    }
    
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);