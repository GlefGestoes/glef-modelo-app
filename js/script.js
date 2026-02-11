/* ==============================
   LÓGICA DO APP
   ============================== */

document.body.classList.add('mode-login');
const screens = document.querySelectorAll('.screen');
const nav = document.getElementById('mainNav');

/* LOGIN */
document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();

    document.body.classList.remove('mode-login');
    document.body.classList.add('mode-app');

    // Ao logar, vai para o dashboard e inicia animações
    showScreen('dashboard-screen', document.querySelector('.nav-item.active'));
    document.getElementById('mainNav').classList.remove('hidden');
});

/* NAVEGAÇÃO */
function showScreen(id, el) {
    // Esconde todas as telas
    screens.forEach(s => s.classList.remove('active'));
    
    // Mostra a tela alvo
    const target = document.getElementById(id);
    target.classList.add('active');

    // Atualiza ícone da navbar
    if(el) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        el.classList.add('active');
    }

    // Se for o dashboard, dispara animação dos gráficos
    if (id === 'dashboard-screen') {
        setTimeout(animateGraficos, 100);
    }
}

/* SOCIAL LOGIN */
function socialLogin(provider) {
    alert(`Login ${provider} – integrar OAuth`);
}

function handleForgotPassword() { alert('Fluxo de recuperação de senha'); }
function handleSignUp() { alert('Fluxo de cadastro'); }

/* CHAT */
const chatInput = document.querySelector('.chat-input input');
const chatBtn = document.querySelector('.chat-input button');
const messages = document.querySelector('.messages');

if(chatBtn) {
    chatBtn.onclick = sendMessage;
}

function sendMessage() {
    if (!chatInput.value.trim()) return;

    appendMessage(chatInput.value, 'sent');
    chatInput.value = '';

    setTimeout(() => {
        appendMessage('Recebido. O suporte técnico analisará os dados.', 'received');
    }, 1000);
}

function appendMessage(text, type) {
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

/* ==============================
   LÓGICA DOS GRÁFICOS (DASHBOARD)
   ============================== */

function animateGraficos() {
    // 1. Barras de Progresso
    const progressFills = document.querySelectorAll('.graficos-progress-fill');
    progressFills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0'; // Reseta
        // Força reflow
        void fill.offsetWidth; 
        fill.style.width = width; // Anima
    });

    // 2. Gauges Circulares
    const gaugeFills = document.querySelectorAll('.graficos-gauge .graficos-fill');
    gaugeFills.forEach(fill => {
        const originalOffset = fill.style.strokeDashoffset;
        fill.style.strokeDashoffset = '283'; // Circunferência total (vazio)
        
        setTimeout(() => {
            fill.style.strokeDashoffset = originalOffset;
        }, 100);
    });
    
    // 3. Gráfico de Barras (Altura)
    const chartFills = document.querySelectorAll('.graficos-chart-fill');
    chartFills.forEach(bar => {
        // Pega altura do pai ou estilo inline
        const parentHeight = bar.parentElement.style.height; 
        bar.parentElement.style.height = '0%';
        setTimeout(() => {
            bar.parentElement.style.height = parentHeight;
        }, 100);
    });

    // 4. Gráfico de Pizza
    const pieSlices = document.querySelectorAll('.graficos-pie-slice');
    pieSlices.forEach(slice => {
        const dasharray = slice.style.strokeDasharray;
        const [visible, total] = dasharray.split(' ');
        
        // Estado inicial (zerado)
        slice.style.strokeDasharray = `0 ${total}`;
        
        setTimeout(() => {
            slice.style.strokeDasharray = dasharray;
        }, 100);
    });
}

/* ==============================
   Tela do Chat
   ============================== */

// Adicionar ao arquivo script.js, na função showScreen
function showScreen(id, el) {
    // Esconde todas as telas
    screens.forEach(s => s.classList.remove('active'));
    
    // Mostra a tela alvo
    const target = document.getElementById(id);
    target.classList.add('active');

    // Atualiza ícone da navbar
    if(el) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        el.classList.add('active');
    }

    // Se for o dashboard, dispara animação dos gráficos
    if (id === 'dashboard-screen') {
        setTimeout(animateGraficos, 100);
    }
    
    // Se for a tela de chat, adicionar overlay extra para melhor contraste
    if (id === 'chat-screen') {
        // Remover overlay anterior se existir
        const existingOverlay = document.querySelector('.overlay-chat-override');
        if (existingOverlay) existingOverlay.remove();
        
        // Adicionar novo overlay
        const chatOverlay = document.createElement('div');
        chatOverlay.className = 'overlay-chat-override';
        document.getElementById('chat-screen').appendChild(chatOverlay);
    } else {
        // Remover overlay do chat se estiver em outra tela
        const chatOverlay = document.querySelector('.overlay-chat-override');
        if (chatOverlay) chatOverlay.remove();
    }
}

