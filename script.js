document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    const backgroundAudio = document.getElementById('background-audio');

    // CONEXÃO AO SERVIDOR WEBSOCKET
    // Certifique-se de que a porta (3000) corresponde à porta do seu server.js
    const socket = io('http://localhost:3000'); // Connect to your Node.js server

    // Listener para quando se conecta ao servidor WebSocket
    socket.on('connect', () => {
        console.log('Conectado ao servidor WebSocket!', socket.id);
    });

    // Listener para receber todos os avisos atuais ao conectar
    socket.on('currentAvisos', (avisos) => {
        console.log('Recebidos avisos iniciais:', avisos);
        avisos.forEach(aviso => {
            const imgElement = document.getElementById(`aviso-img-${aviso.id}`);
            if (imgElement) {
                imgElement.src = aviso.url;
                imgElement.style.display = 'block';
            }
        });
    });

    // Listener para receber atualizações de aviso em tempo real
    socket.on('avisoUpdate', (updatedAviso) => {
        console.log('Aviso atualizado recebido:', updatedAviso);
        const imgElement = document.getElementById(`aviso-img-${updatedAviso.imageId}`);
        if (imgElement) {
            imgElement.src = updatedAviso.imageUrl;
            imgElement.style.display = 'block';
        }
    });

    socket.on('disconnect', () => {
        console.log('Desconectado do servidor WebSocket.');
    });

    socket.on('connect_error', (err) => {
        console.error('Erro de conexão com o WebSocket:', err.message);
    });

    // Funcionalidade do menu hambúrguer
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
        });

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
            });
        });
    }

    // Scroll suave para os links do menu
    document.querySelectorAll('.nav ul li a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Iniciar o áudio quando o usuário rolar
    if (backgroundAudio) {
        const playAudioOnScroll = () => {
            if (backgroundAudio.paused) {
                backgroundAudio.play().catch(error => {
                    console.warn('Autoplay prevented or failed:', error);
                });
                window.removeEventListener('scroll', playAudioOnScroll);
            }
        };

        window.addEventListener('scroll', playAudioOnScroll);

        // Attempt to play on load, but gracefully handle if autoplay is prevented
        backgroundAudio.play().catch(error => {
            console.warn('Autoplay on load prevented or failed:', error);
        });
    }
});