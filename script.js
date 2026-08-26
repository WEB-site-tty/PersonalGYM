// ==========================================================================
// BloomFit Personal Gym - Interactive Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Countdown Timer Implementation
  initCountdownTimer();

  // 2. Scroll Reveal Animations (Intersection Observer)
  initScrollReveal();

  // 3. Calorie & Goal Simulator Widget
  initSimulator();

  // 4. Before/After Interactive Tabs
  initBeforeAfterTabs();

  // 5. FAQ Accordion
  initFAQAccordion();

  // 6. Reservation Modal Dialog
  initModal();
});

// --- 1. Countdown Timer ---
function initCountdownTimer() {
  const timerElement = document.getElementById('countdown-timer-display');
  if (!timerElement) return;

  // Set target end time (e.g. end of current month)
  const now = new Date();
  let targetDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

  function updateTimer() {
    const currentTime = new Date().getTime();
    const distance = targetDate.getTime() - currentTime;

    if (distance < 0) {
      timerElement.innerText = "本日受付終了間近！";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    timerElement.innerText = `残り ${days}日 ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// --- 2. Scroll Reveal Observer ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(el => observer.observe(el));
}

// --- 3. Calorie & Goal Simulator ---
function initSimulator() {
  const form = document.getElementById('simulator-form');
  if (!form) return;

  const currentWeightInput = document.getElementById('sim-current-weight');
  const targetWeightInput = document.getElementById('sim-target-weight');
  const durationSelect = document.getElementById('sim-duration');

  const resLoss = document.getElementById('res-loss-kg');
  const resCalorie = document.getElementById('res-daily-calorie');
  const resSuccessRate = document.getElementById('res-success-rate');

  function calculate() {
    const cur = parseFloat(currentWeightInput.value) || 60;
    const tgt = parseFloat(targetWeightInput.value) || 52;
    const months = parseInt(durationSelect.value) || 2;

    const loss = Math.max(1, (cur - tgt).toFixed(1));
    // Fat 1kg approx 7200 kcal
    const totalDeficitNeeded = loss * 7200;
    const days = months * 30;
    const dailyDeficit = Math.round(totalDeficitNeeded / days);

    // Baseline calculation based on healthy standard
    const targetDailyCalorie = Math.max(1200, Math.round(cur * 24 - dailyDeficit));

    resLoss.innerText = `-${loss} kg`;
    resCalorie.innerText = `約 ${targetDailyCalorie} kcal/日`;
    resSuccessRate.innerText = `98.4% (高確率達成)`;
  }

  currentWeightInput.addEventListener('input', calculate);
  targetWeightInput.addEventListener('input', calculate);
  durationSelect.addEventListener('change', calculate);

  calculate();
}

// --- 4. Before/After Tabs ---
function initBeforeAfterTabs() {
  const buttons = document.querySelectorAll('.ba-tab-btn');
  const titleEl = document.getElementById('ba-detail-title');
  const descEl = document.getElementById('ba-detail-desc');
  const weightChangeEl = document.getElementById('ba-metric-weight');
  const fatChangeEl = document.getElementById('ba-metric-fat');
  const periodEl = document.getElementById('ba-metric-period');

  const data = {
    woman30: {
      title: "30代女性 A様「自己流の糖質制限でリバウンドを繰り返していた私が…」",
      desc: "過去に何度も極端な食事制限で体重を落としてはリバウンドしていました。BloomFitで3食しっかりお米も食べながら骨格に合わせたトレーニングを継続。ウエストがキュッと引き締まり、着たかった洋服が自信を持って着られるようになりました！",
      weight: "-8.4 kg",
      fat: "-7.2 %",
      period: "2ヶ月"
    },
    man40: {
      title: "40代男性 B様「ぽっこりお腹がスッキリ！健康診断の数値も大改善」",
      desc: "デスクワークと運動不足で年々体重が増加。週2回のトレーニングと丁寧なアドバイスのおかげで無駄な体脂肪だけが落ち、体幹がしっかり鍛えられました。同僚からも『若返ったね』と驚かれます！",
      weight: "-11.2 kg",
      fat: "-9.5 %",
      period: "3ヶ月"
    },
    woman50: {
      title: "50代女性 C様「年齢のせいと諦めていた背中とお尻のたるみが劇的変化！」",
      desc: "年齢とともに代謝が落ち、何をしても痩せなくなっていました。トレーナーさんの『無理のない優しい指導』で姿勢が劇的に良くなり、腰痛まで改善！姿勢がキレイになると見た目年齢が10歳若返った気分です。",
      weight: "-6.8 kg",
      fat: "-6.0 %",
      period: "2.5ヶ月"
    }
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-target');
      if (data[target]) {
        titleEl.innerText = data[target].title;
        descEl.innerText = data[target].desc;
        weightChangeEl.innerText = data[target].weight;
        fatChangeEl.innerText = data[target].fat;
        periodEl.innerText = data[target].period;
      }
    });
  });
}

// --- 5. FAQ Accordion ---
function initFAQAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// --- 6. Reservation Modal ---
function initModal() {
  const modalBackdrop = document.getElementById('reservation-modal');
  const openBtns = document.querySelectorAll('.js-open-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalForm = document.getElementById('modal-reservation-form');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modalBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('🎉 無料カウンセリングのご予約ありがとうございます！\n入力いただいたメールアドレス・お電話番号宛てに1営業日以内に担当トレーナーよりご連絡いたします。');
      closeModal();
      modalForm.reset();
    });
  }
}
