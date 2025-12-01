// Data de Início do Relacionamento (Exemplo: 15 de Dezembro de 2023, 10:00:00)
// Modifique esta data para a data real do casal
const START_DATE = new Date('2025-06-07T20:00:00').getTime();

/**
 * Função para alternar a exibição da mensagem oculta.
 */
/**
 * Função para alternar a exibição da mensagem oculta E iniciar/pausar a música.
 */
/**
 * Função para alternar a exibição da mensagem oculta (SEM CONTROLE DE MÚSICA).
 */
function toggleMessage() {
    const hiddenText = document.querySelector('.hidden-text');
    const fullText = document.querySelector('.full-text');
    const button = document.querySelector('.show-message-btn');
    // const audio = document.getElementById('background-music'); // Linha removida

    if (fullText.style.display === 'none' || fullText.style.display === '') {
        // Revela a mensagem completa
        hiddenText.style.display = 'none';
        fullText.style.display = 'block';
        button.textContent = 'Ocultar Mensagem';

        // Lógica de áudio removida daqui.
        
    } else {
        // Oculta a mensagem completa e volta para o texto inicial
        hiddenText.style.display = 'block';
        fullText.style.display = 'none';
        button.textContent = 'Mostrar Mensagem';

        // Lógica de áudio removida daqui.
    }
}

/**
 * Função para calcular e atualizar o contador de tempo de relacionamento.
 */
function updateCountdown() {
    const now = new Date().getTime();
    const distance = now - START_DATE; // Diferença em milissegundos

    // Cálculos de tempo (adaptado para o formato do contador)
    const msInSecond = 1000;
    const msInMinute = msInSecond * 60;
    const msInHour = msInMinute * 60;
    const msInDay = msInHour * 24;

    // Aproximações (como no layout do contador)
    let years = Math.floor(distance / (msInDay * 365.25));
    let remainder = distance % (msInDay * 365.25);
    
    let months = Math.floor(remainder / (msInDay * (365.25 / 12)));
    remainder = remainder % (msInDay * (365.25 / 12));
    
    let days = Math.floor(remainder / msInDay);
    remainder = remainder % msInDay;
    
    let hours = Math.floor(remainder / msInHour);
    remainder = remainder % msInHour;
    
    let minutes = Math.floor(remainder / msInMinute);
    let seconds = Math.floor((remainder % msInMinute) / msInSecond);


    // Atualiza o HTML
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Inicializa a função e configura o intervalo para atualizar a cada segundo
updateCountdown();
setInterval(updateCountdown, 1000);

// Lógica de Player (exemplo simples de Play/Pause)
// Lógica de Player (Play/Pause e Controle de Áudio)
document.getElementById('play-pause-btn').addEventListener('click', function() {
    const audio = document.getElementById('background-music'); // 1. Captura o áudio

    if (this.classList.contains('fa-pause')) {
        // Se o ícone atual é PAUSE (música TOCANDO)

        // Lógica Visual: Muda para ícone PLAY
        this.classList.remove('fa-pause');
        this.classList.add('fa-play');
        
        // Lógica de Áudio: PAUSA a música
        if (audio) {
            audio.pause();
        }

    } else {
        // Se o ícone atual é PLAY (música PAUSADA)

        // Lógica Visual: Muda para ícone PAUSE
        this.classList.remove('fa-play');
        this.classList.add('fa-pause');

        // Lógica de Áudio: INICIA a música
        if (audio) {
            audio.play().catch(error => {
                console.log("Erro ao tentar iniciar o áudio:", error);
            });
        }
    }
});
	
