// Este é um exemplo conceitual de como o server.js pode ser.
// Você precisaria implementar a lógica real para gerenciar os avisos (por exemplo, a partir de um banco de dados ou de uma API).

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

// Serve arquivos estáticos (como seu Yvon Costa.html)
// Assumindo que Yvon Costa.html está no mesmo diretório que server.js
app.use(express.static(__dirname));

// Um armazenamento simples em memória para avisos (em uma aplicação real, você provavelmente usaria um banco de dados)
let avisos = [
    { id: 1, url: "avisos%201.jpeg" },
    { id: 2, url: "avisos%202.jpg" },
    { id: 3, url: "avisos%203.jpg" },
    { id: 4, url: "avisos%204.jpg" },
    { id: 5, url: "avisos%205.jpg" },
    { id: 6, url: "avisos%206.webp" }
];

io.on('connection', (socket) => {
    console.log('Um usuário conectado:', socket.id);

    // Envia os avisos atuais para o cliente recém-conectado
    socket.emit('currentAvisos', avisos);

    // Exemplo de como você pode atualizar um aviso e transmiti-lo
    // Em uma aplicação real, isso seria acionado por uma ação do administrador, um cron job, etc.
    // Para demonstração, a cada 10 segundos, atualizamos aleatoriamente um aviso (apenas para teste)
    const interval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * avisos.length);
        const updatedAviso = { ...avisos[randomIndex], url: `new_image_${Date.now()}.jpg` }; // Simula uma nova URL de imagem
        avisos[randomIndex] = updatedAviso; // Atualiza na memória do servidor
        io.emit('avisoUpdate', { imageId: updatedAviso.id, imageUrl: updatedAviso.url });
        console.log(`Atualização enviada para aviso ${updatedAviso.id}: ${updatedAviso.url}`);
    }, 10000); // Em um ambiente de produção, esta lógica seria diferente e controlada.


    socket.on('disconnect', () => {
        console.log('Usuário desconectado:', socket.id);
        clearInterval(interval); // Limpa o intervalo quando um cliente se desconecta
    });
});

server.listen(PORT, () => {
    console.log(`Servidor escutando na porta ${PORT}`);
    console.log(`Abra http://localhost:${PORT}/Yvon%20Costa.html no seu navegador`);
});