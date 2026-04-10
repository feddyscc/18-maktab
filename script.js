// Dark Mode Logic
const themeBtn = document.getElementById('theme-btn');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const body = document.body;

// Mobile Menu Toggle
if (hamburger) hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Sahifa yuklanganda tanlangan mavzuni qo'llash
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeBtn.querySelector('i')) themeBtn.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
});

if (themeBtn) themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const icon = themeBtn.querySelector('i');
    if (body.classList.contains('dark-theme')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// AI Chat Logic
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBody = document.getElementById('chat-body');
const loader = document.getElementById('ai-loader');

// Haqiqiy Google Gemini API ulanishi
const API_KEY = "AIzaSyCov4eIKYD-VyGTqR_OsMHcsXel-utfQkI"; // Bu yerga kalitni qo'ying

async function getAIResponse(prompt) {
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: `Sen 18-maktabning aqlli yordamchisisan. O'quvchilarga maktab va darslar haqida yordam berasan. Savol: ${prompt}` }] }]
            })
        });
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (e) {
        return "Hozirda AI bilan ulanishda texnik muammo bor. Iltimos, API kalitini tekshiring!";
    }
}

async function sendMessage() {
    if (!userInput) return;
    const text = userInput.value;
    if (text === "") return;

    const userDiv = document.createElement('div');
    userDiv.className = 'message user-msg';
    userDiv.textContent = text;
    chatBody.appendChild(userDiv);
    userInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    loader.style.display = 'block';
    const reply = await getAIResponse(text);
    loader.style.display = 'none';

    const aiDiv = document.createElement('div');
    aiDiv.className = 'message ai-msg';
    aiDiv.textContent = reply;
    chatBody.appendChild(aiDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

if (sendBtn) sendBtn.addEventListener('click', sendMessage);
if (userInput) userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('[data-reveal]');

const scrollReveal = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);

// Page Transition "Wow" Effect
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = () => {
        const current = +counter.innerText;
        const inc = target / 100;
        if (current < target) {
            counter.innerText = Math.ceil(current + inc);
            setTimeout(count, 30);
        } else {
            counter.innerText = target;
        }
    };
    count();
});

// Calendar Logic
const calendarBody = document.getElementById('calendar-body');
const monthYearText = document.getElementById('month-year');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const scheduleList = document.getElementById('schedule-list');

let currentDate = new Date();

const schoolSchedule = {
    1: ["Matematika", "Fizika", "Informatika", "Ona tili", "Ingliz tili"],
    2: ["Biologiya", "Kimyo", "Tarix", "Geometriya", "Jismoniy tarbiya"],
    3: ["Algebra", "Adabiyot", "Rus tili", "Geografiya", "Huquq"],
    4: ["Ingliz tili", "Fizika", "Kimyo", "Tarix", "Informatika"],
    5: ["Matematika", "Ona tili", "Biologiya", "Musiqa", "Texnologiya"],
    6: ["Mustaqil mutolaa", "To'garaklar", "Sport mashg'ulotlari"],
    0: ["Dam olish kuni", "Oila davrasida hordiq"]
};

function renderCalendar() {
    if (!calendarBody) return;
    calendarBody.innerHTML = "";
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    monthYearText.innerText = new Intl.DateTimeFormat('uz-UZ', { month: 'long', year: 'numeric' }).format(currentDate);
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    let startDay = firstDay === 0 ? 6 : firstDay - 1; // Du-Ya format
    
    for (let i = 0; i < startDay; i++) {
        calendarBody.innerHTML += `<div class="empty-cell"></div>`;
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        if (day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()) {
            dayEl.classList.add('today');
        }
        dayEl.innerText = day;
        dayEl.onclick = () => {
            document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('active'));
            dayEl.classList.add('active');
            showSchedule(new Date(year, month, day).getDay());
        };
        calendarBody.appendChild(dayEl);
    }
}

function showSchedule(dayIndex) {
    if (!scheduleList) return;
    scheduleList.innerHTML = "";
    const subjects = schoolSchedule[dayIndex] || ["Darslar mavjud emas"];
    subjects.forEach((sub, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${index + 1}-soat:</strong> ${sub}`;
        scheduleList.appendChild(li);
    });
}

if (prevMonthBtn) prevMonthBtn.onclick = () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(); };
if (nextMonthBtn) nextMonthBtn.onclick = () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(); };

renderCalendar();

// Quiz System Logic
const quizQuestions = [
    { q: "O'zbekiston poytaxti qaysi shahar?", a: ["Samarqand", "Buxoro", "Toshkent", "Xiva"], c: 2 },
    { q: "18-maktab qaysi fanlarga ixtisoslashgan?", a: ["Aniq fanlar", "Tabiiy fanlar", "Gumanitar", "Barchasi"], c: 3 },
    { q: "Algebra fanining asoschisi kim?", a: ["Beruniy", "Al-Xorazmiy", "Ibn Sino", "Ulug'bek"], c: 1 },
    { q: "Informatikada eng kichik o'lchov birligi?", a: ["Bayt", "Kilobayt", "Bit", "Megabayt"], c: 2 },
    { q: "O'zbekiston mustaqilligi qachon e'lon qilingan?", a: ["1990", "1991", "1992", "1993"], c: 1 }
];

let currentQ = 0;
let score = 0;

function initQuiz() {
    const qBox = document.getElementById('quiz-content');
    if (!qBox) return;
    loadQuestion();
}

function loadQuestion() {
    const qData = quizQuestions[currentQ];
    document.getElementById('question').innerText = qData.q;
    document.getElementById('q-counter').innerText = `Savol ${currentQ + 1}/${quizQuestions.length}`;
    document.getElementById('progress').style.width = `${((currentQ + 1) / quizQuestions.length) * 100}%`;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = "";
    
    qData.a.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(idx) {
    if (idx === quizQuestions[currentQ].c) score++;
    
    currentQ++;
    if (currentQ < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-content').style.display = 'none';
    const resScreen = document.getElementById('result-screen');
    resScreen.style.display = 'block';
    document.getElementById('score-text').innerText = `Siz ${quizQuestions.length} tadan ${score} ta to'g'ri javob berdingiz.`;
}

// Edit Profile Modal Logic
const editBtn = document.getElementById('edit-profile-btn');
const editModal = document.getElementById('edit-modal');
const closeModal = document.querySelector('.close-modal');
const editForm = document.getElementById('edit-profile-form');

if (editBtn && editModal) {
    editBtn.onclick = () => {
        const currentName = document.querySelector('.profile-sidebar h2').innerText;
        const currentClass = document.querySelector('.profile-sidebar p').innerText;
        document.getElementById('edit-name').value = currentName;
        document.getElementById('edit-class').value = currentClass;
        editModal.style.display = 'block';
    };
}

if (closeModal) {
    closeModal.onclick = () => {
        editModal.style.display = 'none';
    };
}

window.addEventListener('click', (event) => {
    if (event.target == editModal) {
        editModal.style.display = 'none';
    }
});

if (editForm) {
    editForm.onsubmit = (e) => {
        e.preventDefault();
        const nameDisplay = document.querySelector('.profile-sidebar h2');
        const classDisplay = document.querySelector('.profile-sidebar p');
        if (nameDisplay) nameDisplay.innerText = document.getElementById('edit-name').value;
        if (classDisplay) classDisplay.innerText = document.getElementById('edit-class').value;
        editModal.style.display = 'none';
    };
}