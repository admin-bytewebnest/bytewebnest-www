// Переключатель темы
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
        document.body.classList.toggle('bwn-light', themeToggle.checked);
    });
}

// Анимация BYTE → WEB → NEST (стиль C: “дыхание + энергия по цепочке”)
const pills = {
    byte: document.querySelector('.bwn-pill[data-stage="byte"]'),
    web: document.querySelector('.bwn-pill[data-stage="web"]'),
    nest: document.querySelector('.bwn-pill[data-stage="nest"]')
};

const lines = {
    line1: document.querySelector('.bwn-flow-line[data-stage="line-1"]'),
    line2: document.querySelector('.bwn-flow-line[data-stage="line-2"]')
};

function resetFlow() {
    Object.values(pills).forEach(pill => {
        pill && pill.classList.remove('bwn-pill--active', 'bwn-pill--dim');
        if (pill) pill.classList.add('bwn-pill--dim');
    });

    Object.values(lines).forEach(line => {
        if (!line) return;
        line.classList.remove('bwn-flow-line--pulse', 'bwn-flow-line--glow');
        void line.offsetWidth; // сброс анимации
    });
}

let stage = 0;

function runFlowStage() {
    resetFlow();

    switch (stage) {
        case 0:
            // BYTE "просыпается"
            pills.byte && pills.byte.classList.remove('bwn-pill--dim');
            pills.byte && pills.byte.classList.add('bwn-pill--active');
            break;
        case 1:
            // Импульс от BYTE к WEB
            pills.byte && pills.byte.classList.add('bwn-pill--active');
            lines.line1 && lines.line1.classList.add('bwn-flow-line--glow','bwn-flow-line--pulse');
            break;
        case 2:
            // WEB активен
            pills.web && pills.web.classList.remove('bwn-pill--dim');
            pills.web && pills.web.classList.add('bwn-pill--active');
            pills.byte && pills.byte.classList.add('bwn-pill--dim');
            break;
        case 3:
            // Импульс от WEB к NEST
            pills.web && pills.web.classList.add('bwn-pill--active');
            lines.line2 && lines.line2.classList.add('bwn-flow-line--glow','bwn-flow-line--pulse');
            break;
        case 4:
            // NEST финальный, “дыхание” бренда
            pills.nest && pills.nest.classList.remove('bwn-pill--dim');
            pills.nest && pills.nest.classList.add('bwn-pill--active');
            pills.web && pills.web.classList.add('bwn-pill--dim');
            break;
    }

    stage = (stage + 1) % 5;
}

document.addEventListener('DOMContentLoaded', () => {
    // стартуем плавно
    resetFlow();
    runFlowStage();
    setInterval(runFlowStage, 1600);
});
// Динамичный цвет для "Уровень срочности"
const urgencyInput = document.querySelector('input[type="range"]');

function updateUrgencyColor(val) {
    const root = document.documentElement;

    if (val < 30) {
        root.style.setProperty('--urgency-color', '#00ffff'); // нежный бирюзовый
    } else if (val < 70) {
        root.style.setProperty('--urgency-color', '#4ea0ff'); // голубой премиум
    } else {
        root.style.setProperty('--urgency-color', '#ff6b4a'); // красно-оранжевый, "горит"
    }
}

if (urgencyInput) {
    updateUrgencyColor(urgencyInput.value);

    urgencyInput.addEventListener('input', e => {
        updateUrgencyColor(e.target.value);
    });
}

