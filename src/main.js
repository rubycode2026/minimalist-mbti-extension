import './style.css'
import { questions } from './data/questions.js'
import { personalities } from './data/personalities.js'

let currentQuestionIndex = 0;
let answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

const app = document.getElementById('app');

function renderWelcome() {
  app.innerHTML = `
    <div class="screen welcome-screen">
      <div class="glass-card welcome-screen-inner">
        <h1>MBTI 极简测试</h1>
        <p>抛弃繁琐的百题问卷。<br>只需 16 题，3 分钟，<br>获取直击核心的人生行动指南。</p>
        <button class="btn-primary" id="start-btn">开始测试</button>
      </div>
    </div>
  `;
  
  // 确保存储了进度条容器，但在欢迎页不显示或隐藏
  const startBtn = document.getElementById('start-btn');
  startBtn.addEventListener('click', () => {
    transitionTo(renderQuestion);
  });
}

function renderQuestion() {
  const q = questions[currentQuestionIndex];
  const progress = (currentQuestionIndex / questions.length) * 100;
  
  app.innerHTML = `
    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${progress}%"></div>
    </div>
    <div class="screen">
      <div class="question-number">Question ${currentQuestionIndex + 1} / ${questions.length}</div>
      <div class="question-text">${q.text}</div>
      <div class="options">
        ${q.options.map((opt) => `
          <button class="option-btn" data-val="${opt.value}">${opt.text}</button>
        `).join('')}
      </div>
    </div>
  `;

  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // 禁用所有按钮，防止重复点击
      document.querySelectorAll('.option-btn').forEach(b => b.style.pointerEvents = 'none');
      
      const val = e.target.dataset.val;
      answers[val]++;
      currentQuestionIndex++;
      
      if (currentQuestionIndex < questions.length) {
        transitionTo(renderQuestion);
      } else {
        transitionTo(renderResult);
      }
    });
  });
}

function calculateResult() {
  const type = [
    answers.E >= answers.I ? 'E' : 'I',
    answers.S >= answers.N ? 'S' : 'N',
    answers.T >= answers.F ? 'T' : 'F',
    answers.J >= answers.P ? 'J' : 'P'
  ].join('');
  return type;
}

function renderResult() {
  const type = calculateResult();
  const profile = personalities[type];
  
  // 设置主题色
  document.documentElement.style.setProperty('--accent', profile.color);
  const colorRgb = hexToRgb(profile.color);
  document.querySelector('.bg-gradient').style.background = `radial-gradient(circle at 50% 50%, rgba(${colorRgb}, 0.25), transparent 65%)`;

  app.innerHTML = `
    <div class="progress-bar-container">
      <div class="progress-bar" style="width: 100%; box-shadow: 0 0 15px ${profile.color};"></div>
    </div>
    <div class="screen result-screen">
      <div class="result-header">
        <h1 class="result-type" style="color: ${profile.color}">${profile.type}</h1>
        <div class="result-title">${profile.title} - ${profile.subtitle}</div>
      </div>
      
      <div class="glass-card result-section" style="padding: 16px 20px;">
        <p style="font-size: 13px; font-style: italic; color: var(--text-secondary); margin: 0; text-align: center;">"${profile.description}"</p>
      </div>

      <div class="glass-card result-section">
        <h3 style="color: ${profile.color}">💼 工作指南</h3>
        <div class="result-tags">
          ${profile.work.best.map(t => `<span class="tag">✓ ${t}</span>`).join('')}
        </div>
        <p><strong style="color:#fff;">避雷区：</strong>${profile.work.avoid.join('、')}</p>
        <p><strong style="color:#fff;">谏言：</strong>${profile.work.advice}</p>
      </div>

      <div class="glass-card result-section">
        <h3 style="color: ${profile.color}">📚 学习指南</h3>
        <p><strong style="color:#fff;">舒适区：</strong>${profile.study.comfort}</p>
        <p><strong style="color:#fff;">突破：</strong>${profile.study.advice}</p>
      </div>

      <div class="glass-card result-section" style="margin-bottom: 24px;">
        <h3 style="color: ${profile.color}">🌱 生活与社交</h3>
        <p><strong style="color:#fff;">回血方式：</strong>${profile.life.relax}</p>
        <div class="result-tags" style="margin-top: 10px;">
          <span style="font-size: 12px; align-self: center; color: var(--text-secondary);">高契合：</span>
          ${profile.life.match.map(t => `<span class="tag" style="background: rgba(255,255,255,0.15);">${t}</span>`).join('')}
        </div>
        <p style="margin-top: 10px;"><strong style="color:#fff;">箴言：</strong>${profile.life.advice}</p>
      </div>
      
      <button class="btn-primary" id="restart-btn">重新测试</button>
    </div>
  `;

  document.getElementById('restart-btn').addEventListener('click', () => {
    currentQuestionIndex = 0;
    answers = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    // 重置主题色
    document.documentElement.style.setProperty('--accent', '#6366f1');
    document.querySelector('.bg-gradient').style.background = `radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 60%)`;
    transitionTo(renderWelcome);
  });
}

// 辅助函数：将十六进制颜色转为 rgb
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
    '99, 102, 241';
}

// 页面切换动画过渡
function transitionTo(renderFunc) {
  const screen = app.querySelector('.screen');
  if (screen) {
    screen.classList.add('exit');
    setTimeout(() => {
      renderFunc();
    }, 300); // 必须与 CSS 中的动画时间对应
  } else {
    renderFunc();
  }
}

// 初始化
renderWelcome();
