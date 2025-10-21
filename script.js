// --- ELEMENTOS DO HTML ---
const btnIniciar = document.getElementById('btnIniciar');
const nomeUsuario = document.getElementById('nomeUsuario');
const inicio = document.getElementById('inicio');
const quiz = document.getElementById('quiz');
const tituloPergunta = document.getElementById('tituloPergunta');
const formQuiz = document.getElementById('formQuiz');
const btnResponder = document.getElementById('btnResponder');
const resultado = document.getElementById('resultado');
const resumo = document.getElementById('resumo');
const graficoDesempenho = document.getElementById('graficoDesempenho');
const btnReiniciar = document.getElementById('btnReiniciar');

let usuario = "";
let currentQuestion = 0;
let score = 0;

// --- ARRAY DE PERGUNTAS (15 exemplos) ---
const questions = [
    {
        question: "Qual time venceu a Copa do Mundo de 2018?",
        options: ["Brasil", "França", "Alemanha", "Argentina"],
        correct: 1
    },
    {
        question: "Qual jogador é conhecido como 'CR7'?",
        options: ["Messi", "Neymar", "Cristiano Ronaldo", "Mbappé"],
        correct: 2
    },
    {
        question: "Qual país é o maior vencedor da Copa do Mundo?",
        options: ["Itália", "Alemanha", "Brasil", "Argentina"],
        correct: 2
    },
    {
        question: "Qual jogador é conhecido como 'O Fenômeno'?",
        options: ["Ronaldo Nazário", "Ronaldinho", "Pelé", "Romário"],
        correct: 0
    },
    {
        question: "Qual clube tem o apelido 'Red Devils'?",
        options: ["Liverpool", "Manchester United", "Chelsea", "Arsenal"],
        correct: 1
    },
    {
        question: "Qual país sediou a Copa do Mundo de 2014?",
        options: ["Brasil", "Rússia", "Alemanha", "África do Sul"],
        correct: 0
    },
    {
        question: "Quem ganhou a Bola de Ouro em 2021?",
        options: ["Messi", "Cristiano Ronaldo", "Lewandowski", "Neymar"],
        correct: 0
    },
    {
        question: "Qual seleção é conhecida como 'Azzurri'?",
        options: ["Itália", "França", "Inglaterra", "Espanha"],
        correct: 0
    },
    {
        question: "Qual clube tem o escudo com um dragão?",
        options: ["Porto", "Benfica", "Sporting", "Braga"],
        correct: 0
    },
    {
        question: "Quem é o maior artilheiro da história da Copa do Mundo?",
        options: ["Miroslav Klose", "Pelé", "Ronaldo Nazário", "Gerd Müller"],
        correct: 0
    },
    {
        question: "Qual clube tem a torcida chamada 'Gaviões da Fiel'?",
        options: ["Palmeiras", "Santos", "Corinthians", "São Paulo"],
        correct: 2
    },
    {
        question: "Qual país venceu a Eurocopa de 2016?",
        options: ["França", "Portugal", "Alemanha", "Espanha"],
        correct: 1
    },
    {
        question: "Qual jogador brasileiro jogou no Barcelona e PSG?",
        options: ["Neymar", "Coutinho", "Rivaldo", "Roberto Carlos"],
        correct: 0
    },
    {
        question: "Qual clube é conhecido como 'Blaugrana'?",
        options: ["Real Madrid", "Barcelona", "Atlético de Madrid", "Valencia"],
        correct: 1
    },
    {
        question: "Qual seleção é conhecida como 'Canarinho'?",
        options: ["Brasil", "Argentina", "México", "Portugal"],
        correct: 0
    }
];

// --- INICIAR QUIZ ---
btnIniciar.addEventListener('click', () => {
    usuario = nomeUsuario.value.trim();
    if(usuario === "") {
        alert("Digite seu nome para iniciar!");
        return;
    }
    inicio.classList.add('escondido');
    quiz.classList.remove('escondido');
    mostrarPergunta();
});

// --- MOSTRAR PERGUNTA ---
function mostrarPergunta() {
    const q = questions[currentQuestion];
    tituloPergunta.textContent = `Pergunta ${currentQuestion + 1}: ${q.question}`;
    
    // Limpar opções antigas
    formQuiz.innerHTML = '';
    
    q.options.forEach((opcao, index) => {
        const label = document.createElement('label');
        label.innerHTML = `<input type="radio" name="resposta" value="${index}"> <span>${opcao}</span>`;
        formQuiz.appendChild(label);
        formQuiz.appendChild(document.createElement('br'));
    });
    
    const btn = document.createElement('button');
    btn.type = 'submit';
    btn.id = 'btnResponder';
    btn.textContent = 'Responder';
    formQuiz.appendChild(btn);
}

// --- RESPONDER PERGUNTA ---
formQuiz.addEventListener('submit', (e) => {
    e.preventDefault();
    const respostaSelecionada = formQuiz.querySelector('input[name="resposta"]:checked');
    if(!respostaSelecionada) {
        alert("Selecione uma opção antes de avançar!");
        return;
    }
    const resposta = parseInt(respostaSelecionada.value);
    if(resposta === questions[currentQuestion].correct) score++;
    
    currentQuestion++;
    if(currentQuestion < questions.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
});

// --- MOSTRAR RESULTADO ---
function mostrarResultado() {
    quiz.classList.add('escondido');
    resultado.classList.remove('escondido');
    
    const erros = questions.length - score;
    const percentual = Math.round((score / questions.length) * 100);
    
    let mensagem = "";
    if(percentual >= 80) mensagem = "Excelente!";
    else if(percentual >= 50) mensagem = "Bom desempenho";
    else mensagem = "Precisa melhorar";
    
    resumo.innerHTML = `
        <strong>${usuario}</strong>, aqui está seu resultado:<br>
        Acertos: ${score}<br>
        Erros: ${erros}<br>
        Percentual: ${percentual}%<br>
        <strong>${mensagem}</strong>
    `;
    
    // Chart.js
    new Chart(graficoDesempenho, {
        type: 'pie',
        data: {
            labels: ['Acertos', 'Erros'],
            datasets: [{
                data: [score, erros],
                backgroundColor: ['#ffd700', '#ff4d4d']
            }]
        },
        options: {
            responsive: true,
        }
    });
}

// --- REINICIAR QUIZ ---
btnReiniciar.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    usuario = "";
    nomeUsuario.value = "";
    resultado.classList.add('escondido');
    inicio.classList.remove('escondido');
});
