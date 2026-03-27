const professionalSkills = [
    { name: '前端網頁開發(html/css/js)', percent: 95 },
    { name: '後端網頁(laravel)', percent: 82 },
    { name: '平面設計', percent: 78 },
    { name: '插畫', percent: 70 },
    { name: '品牌視覺規劃(CIS)', percent: 88 },
    { name: '介面/網頁設計(UI/UX)', percent: 91 },
    { name: 'AutoCAD製圖/程式開發(Lisp)', percent: 74 },
    { name: '3D建模彩現', percent: 65 },
    { name: '設計企劃/專案管理', percent: 80 }
];

const programSkills = [
    { name: 'C++', score: 92 },
    { name: 'VB.net', score: 80 },
    { name: 'AutoLisp', score: 74 },
    { name: 'Verilog', score: 76 },
    { name: 'Python', score: 86 },
    { name: 'Html/Css/Js', score: 97 },
    { name: 'Pug/Sass', score: 84 }
];

function renderProfessionalSkills() {
    const grid = document.getElementById('skillGrid');
    if (!grid) return;

    professionalSkills.forEach(skill => {
        const item = document.createElement('div');
        item.className = 'skill-item';

        const circle = document.createElement('div');
        circle.className = 'skill-circle';
        const degree = (skill.percent / 100) * 360;
        circle.style.background = `conic-gradient(#4f87c5 0deg ${degree}deg, #e5e9ef ${degree}deg 360deg)`;

        const text = document.createElement('span');
        text.className = 'skill-percentage';
        text.textContent = `${skill.percent}%`;

        const name = document.createElement('div');
        name.className = 'skill-name';
        name.textContent = skill.name;

        circle.appendChild(text);
        item.appendChild(circle);
        item.appendChild(name);
        grid.appendChild(item);
    });
}

function renderProgramSkills() {
    const program = document.getElementById('programList');
    if (!program) return;

    programSkills.forEach(skill => {
        const li = document.createElement('li');
        li.className = 'program-item';

        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = skill.name;

        const progress = document.createElement('div');
        progress.className = 'program-progress';

        const inner = document.createElement('div');
        inner.className = 'program-progress-inner';
        inner.style.width = '0%';
        inner.dataset.target = skill.score;

        const label = document.createElement('span');
        label.textContent = `${skill.score}%`;

        progress.appendChild(inner);
        li.appendChild(name);
        li.appendChild(progress);
        li.appendChild(label);
        program.appendChild(li);
    });
}

function animateProgramBars() {
    document.querySelectorAll('.program-progress-inner').forEach(el => {
        const target = Number(el.dataset.target) || 0;
        setTimeout(() => { el.style.width = `${target}%`; }, 80);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    renderProfessionalSkills();
    renderProgramSkills();
    animateProgramBars();
});