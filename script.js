// EduTech - Core Logic
document.addEventListener('DOMContentLoaded', () => {
    // --- Data Structures ---
    const studyPlan = {
        "Fevereiro": {
            "Semana 1": [
                { day: "Segunda", subject: "Matemática", topic: "Operações básicas", duration: "1h" },
                { day: "Segunda", subject: "Português", topic: "Leitura e compreensão de texto simples", duration: "1h" },
                { day: "Terça", subject: "Ciências", topic: "Seres vivos (diferença entre vivos e não vivos)", duration: "1h" },
                { day: "Terça", subject: "Interpretação", topic: "Ideia principal do texto", duration: "1h" },
                { day: "Quarta", subject: "Geografia", topic: "O que é espaço geográfico", duration: "1h" },
                { day: "Quarta", subject: "Matemática", topic: "Problemas simples", duration: "1h" },
                { day: "Quinta", subject: "História", topic: "O que é História e tempo histórico", duration: "1h" },
                { day: "Quinta", subject: "Português", topic: "Tipos de texto", duration: "1h" },
                { day: "Sábado", subject: "Revisão", topic: "Revisão geral + exercícios básicos", duration: "2h" }
            ],
            "Semana 2": [
                { day: "Segunda", subject: "Matemática", topic: "Frações (conceito)", duration: "1h" },
                { day: "Segunda", subject: "Português", topic: "Classes de palavras (substantivo e adjetivo)", duration: "1h" },
                { day: "Terça", subject: "Ciências", topic: "Animais (vertebrados e invertebrados)", duration: "1h" },
                { day: "Terça", subject: "Interpretação", topic: "Localizar informações explícitas", duration: "1h" },
                { day: "Quarta", subject: "Geografia", topic: "Paisagem natural x modificada", duration: "1h" },
                { day: "Quarta", subject: "Matemática", topic: "Exercícios com frações", duration: "1h" },
                { day: "Quinta", subject: "História", topic: "Fontes históricas", duration: "1h" },
                { day: "Quinta", subject: "Português", topic: "Artigo e numeral", duration: "1h" },
                { day: "Sábado", subject: "Revisão", topic: "Revisão + mini simulado", duration: "2h" }
            ],
            "Semana 3": [
                { day: "Segunda", subject: "Matemática", topic: "Porcentagem (conceito)", duration: "1h" },
                { day: "Segunda", subject: "Português", topic: "Pronomes pessoais", duration: "1h" },
                { day: "Terça", subject: "Ciências", topic: "Plantas (partes e funções)", duration: "1h" },
                { day: "Terça", subject: "Interpretação", topic: "Inferência simples", duration: "1h" },
                { day: "Quarta", subject: "Geografia", topic: "Mapas e legendas", duration: "1h" },
                { day: "Quarta", subject: "Matemática", topic: "Exercícios de porcentagem", duration: "1h" },
                { day: "Quinta", subject: "História", topic: "Povos indígenas do Brasil", duration: "1h" },
                { day: "Quinta", subject: "Português", topic: "Pontuação básica", duration: "1h" },
                { day: "Sábado", subject: "Revisão", topic: "Revisão geral + exercícios", duration: "2h" }
            ]
        },
        "Março": {
            "Semana 1": [
                { day: "Segunda", subject: "Matemática", topic: "Razão e proporção", duration: "1h" },
                { day: "Segunda", subject: "Português", topic: "Sinônimos e antônimos", duration: "1h" },
                { day: "Terça", subject: "Ciências", topic: "Alimentação e nutrientes", duration: "1h" },
                { day: "Terça", subject: "Interpretação", topic: "Sentido das palavras no texto", duration: "1h" },
                { day: "Quarta", subject: "Geografia", topic: "Regiões do Brasil", duration: "1h" },
                { day: "Quarta", subject: "Matemática", topic: "Problemas de proporção", duration: "1h" },
                { day: "Quinta", subject: "História", topic: "Brasil Colônia (introdução)", duration: "1h" },
                { day: "Quinta", subject: "Português", topic: "Verbos (tempo presente)", duration: "1h" },
                { day: "Sábado", subject: "Revisão", topic: "Revisão + exercícios", duration: "2h" }
            ]
        }
    };

    const quotes = [
        "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
        "Você é capaz de coisas incríveis. Continue estudando!",
        "Cada página lida é um passo mais perto da sua vaga na Etec.",
        "Não pare até se orgulhar de você mesma.",
        "A constância vence o talento quando o talento não tem constância."
    ];

    const quizQuestions = [
        {
            question: "O estudo diário ajuda o aluno a criar rotina e melhorar o aprendizado. A ideia principal do texto é:",
            options: ["Criticar o excesso de estudos", "Mostrar a importância da rotina de estudos", "Comparar alunos dedicados e preguiçosos", "Falar sobre professores", "Mostrar dificuldades escolares"],
            correct: 1
        },
        {
            question: "Quanto é 8 × 6?",
            options: ["36", "42", "48", "54", "56"],
            correct: 2
        },
        {
            question: "São considerados seres vivos:",
            options: ["Pedra e água", "Ar e solo", "Plantas e animais", "Luz e calor", "Ferro e plástico"],
            correct: 2
        },
        {
            question: "Uma paisagem natural é aquela:",
            options: ["Construída pelo ser humano", "Modificada com prédios", "Que não sofreu interferência humana", "Totalmente urbana", "Industrial"],
            correct: 2
        },
        {
            question: "A História é importante porque:",
            options: ["Fala apenas do passado distante", "Ajuda a entender o presente", "Serve apenas para decorar datas", "Estuda só guerras", "Não se relaciona com a sociedade"],
            correct: 1
        }
    ];

    // --- State Management ---
    let userData = JSON.parse(localStorage.getItem('edutech_user')) || {
        name: "Estudante",
        examDate: "2026-12-13",
        profilePic: null,
        streak: 0,
        lastStudyDate: null,
        completedTopics: [],
        simulados: []
    };

    // --- DOM Elements ---
    const navItems = document.querySelectorAll('.sidebar nav li');
    const sections = document.querySelectorAll('.content-section');
    const countdownEl = document.getElementById('countdown-timer');
    const greetingEl = document.getElementById('user-greeting');
    const quoteEl = document.getElementById('motivational-quote');
    const cookieBanner = document.getElementById('cookie-consent');
    const acceptCookiesBtn = document.getElementById('accept-cookies');

    // --- Initialization ---
    function init() {
        updateUI();
        setupNavigation();
        startCountdown();
        checkCookieConsent();
        loadRandomQuote();
        renderCalendar();
        setupQuiz();
    }

    let currentQuestionIndex = 0;
    let score = 0;

    function setupQuiz() {
        const simuladosContainer = document.getElementById('simulados-container');
        if (!simuladosContainer) return;

        simuladosContainer.innerHTML = `
            <div class="card simulado-card">
                <h3>Simulado 1 - Fevereiro</h3>
                <p>30 questões • Estilo Etec</p>
                <button class="btn-primary" onclick="startQuiz()">Começar Agora</button>
            </div>
        `;
    }

    window.startQuiz = function() {
        document.querySelector('.simulados-header').classList.add('hidden');
        document.getElementById('simulados-container').classList.add('hidden');
        document.getElementById('quiz-container').classList.remove('hidden');
        currentQuestionIndex = 0;
        score = 0;
        showQuestion();
    };

    function showQuestion() {
        const q = quizQuestions[currentQuestionIndex];
        document.getElementById('question-text').textContent = q.question;
        document.getElementById('question-number').textContent = `Questão ${currentQuestionIndex + 1} de ${quizQuestions.length}`;
        
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => selectOption(i);
            optionsContainer.appendChild(btn);
        });

        document.getElementById('prev-question').style.display = currentQuestionIndex === 0 ? 'none' : 'inline-block';
        if (currentQuestionIndex === quizQuestions.length - 1) {
            document.getElementById('next-question').classList.add('hidden');
            document.getElementById('finish-quiz').classList.remove('hidden');
        } else {
            document.getElementById('next-question').classList.remove('hidden');
            document.getElementById('finish-quiz').classList.add('hidden');
        }
    }

    function selectOption(index) {
        const options = document.querySelectorAll('.option-btn');
        options.forEach(opt => opt.classList.remove('selected'));
        options[index].classList.add('selected');
        quizQuestions[currentQuestionIndex].userAnswer = index;
    }

    document.getElementById('next-question').onclick = () => {
        currentQuestionIndex++;
        showQuestion();
    };

    document.getElementById('prev-question').onclick = () => {
        currentQuestionIndex--;
        showQuestion();
    };

    document.getElementById('finish-quiz').onclick = () => {
        score = quizQuestions.reduce((acc, q) => acc + (q.userAnswer === q.correct ? 1 : 0), 0);
        showResult();
    };

    function showResult() {
        document.getElementById('quiz-container').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
        document.getElementById('result-score').textContent = `${score}/${quizQuestions.length}`;
        const percent = Math.round((score / quizQuestions.length) * 100);
        document.getElementById('result-percent').textContent = `${percent}%`;
        
        userData.simulados.push({
            date: new Date().toLocaleDateString(),
            score: score,
            total: quizQuestions.length,
            percent: percent
        });
        saveData();
        updateUI();
    }

    document.getElementById('back-to-simulados').onclick = () => {
        document.getElementById('quiz-result').classList.add('hidden');
        document.querySelector('.simulados-header').classList.remove('hidden');
        document.getElementById('simulados-container').classList.remove('hidden');
    };

    function updateUI() {
        greetingEl.textContent = `Olá, ${userData.name}!`;
        document.getElementById('streak-count').textContent = userData.streak;
        document.getElementById('dashboard-streak').textContent = userData.streak;
        
        // Update profile pic if exists
        if (userData.profilePic) {
            const pics = document.querySelectorAll('.profile-pic-small, .profile-pic-large');
            pics.forEach(p => {
                p.innerHTML = `<img src="${userData.profilePic}" alt="Profile">`;
            });
        }

        // Calculate progress
        const totalTopics = 100; // Placeholder for total topics in plan
        const progress = Math.round((userData.completedTopics.length / totalTopics) * 100);
        document.getElementById('overall-progress').style.width = `${progress}%`;
        document.getElementById('progress-percent').textContent = progress;
    }

    function setupNavigation() {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const target = item.getAttribute('data-target');
                
                navItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === target) {
                        section.classList.add('active');
                    }
                });
            });
        });
    }

    function startCountdown() {
        const examDate = new Date(userData.examDate).getTime();
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = examDate - now;
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            
            if (distance < 0) {
                countdownEl.textContent = "É hoje!";
            } else {
                countdownEl.textContent = `${days} dias`;
            }
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000 * 60 * 60); // Update every hour
    }

    function loadRandomQuote() {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteEl.textContent = `"${quotes[randomIndex]}"`;
    }

    function checkCookieConsent() {
        if (localStorage.getItem('edutech_cookies_accepted')) {
            cookieBanner.style.display = 'none';
        }
    }

    acceptCookiesBtn.addEventListener('click', () => {
        localStorage.setItem('edutech_cookies_accepted', 'true');
        cookieBanner.style.display = 'none';
    });

    // --- Calendar Logic ---
    function renderCalendar() {
        const calendarGrid = document.getElementById('calendar-days');
        if (!calendarGrid) return;

        const date = new Date(2026, 1, 1); // Fevereiro 2026
        const month = date.getMonth();
        const year = date.getFullYear();

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        calendarGrid.innerHTML = '';

        // Add empty slots for days before the 1st
        for (let i = 0; i < firstDayOfMonth; i++) {
            const emptyDiv = document.createElement('div');
            calendarGrid.appendChild(emptyDiv);
        }

        // Add days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'calendar-day';
            dayDiv.innerHTML = `<span>${day}</span>`;
            
            // Check if it's a study day (Feb 2, 2026 is Monday)
            const currentDayDate = new Date(year, month, day);
            const dayOfWeek = currentDayDate.getDay(); // 0=Sun, 1=Mon...
            
            if (dayOfWeek !== 0 && dayOfWeek !== 5) { // Not Sunday or Friday
                dayDiv.classList.add('has-task');
            }

            dayDiv.addEventListener('click', () => showDayDetails(day, month, year));
            calendarGrid.appendChild(dayDiv);
        }
    }

    function showDayDetails(day, month, year) {
        const modal = document.getElementById('day-details-modal');
        const modalDate = document.getElementById('modal-date');
        const modalTasks = document.getElementById('modal-tasks');
        
        const dateStr = `${day}/${month + 1}/${year}`;
        modalDate.textContent = dateStr;
        
        // Simple task generation based on day of week
        const d = new Date(year, month, day).getDay();
        let tasks = "";
        
        if (d === 1) tasks = "Matemática: Operações básicas (1h)<br>Português: Leitura (1h)";
        else if (d === 2) tasks = "Ciências: Seres vivos (1h)<br>Interpretação: Ideia principal (1h)";
        else if (d === 3) tasks = "Geografia: Espaço geográfico (1h)<br>Matemática: Exercícios (1h)";
        else if (d === 4) tasks = "História: Tempo histórico (1h)<br>Português: Tipos de texto (1h)";
        else if (d === 6) tasks = "Sábado: Simulado + Revisão (2h)";
        else tasks = "Dia de descanso ou organização.";

        modalTasks.innerHTML = `<p>${tasks}</p><br><button class='btn-primary' onclick='markAsDone("${dateStr}")'>Marcar como Concluído</button>`;
        modal.style.display = "block";
    }

    // Close modal
    document.querySelector('.close')?.addEventListener('click', () => {
        document.getElementById('day-details-modal').style.display = "none";
    });

    window.markAsDone = function(date) {
        if (!userData.completedTopics.includes(date)) {
            userData.completedTopics.push(date);
            userData.streak++;
            saveData();
            updateUI();
            alert("Parabéns! Estudo concluído.");
        }
        document.getElementById('day-details-modal').style.display = "none";
    };

    function saveData() {
        localStorage.setItem('edutech_user', JSON.stringify(userData));
    }

    // --- Profile Form ---
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            userData.name = document.getElementById('user-name').value || userData.name;
            userData.examDate = document.getElementById('exam-date').value;
            saveData();
            updateUI();
            alert("Perfil atualizado com sucesso!");
        });
    }

    // --- Profile Picture ---
    const picInput = document.getElementById('profile-pic-input');
    const changePicBtn = document.getElementById('change-pic-btn');
    
    if (changePicBtn) {
        changePicBtn.addEventListener('click', () => picInput.click());
    }

    if (picInput) {
        picInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    userData.profilePic = e.target.result;
                    saveData();
                    updateUI();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    init();
});
