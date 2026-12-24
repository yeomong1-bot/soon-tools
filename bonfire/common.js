// 진행 화면(host)과 휴대폰(play)이 함께 쓰는 코드
const W = {};

W.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
W.player = (S, id) => S.players.find(p => p.id === id);
W.name = (S, id) => (W.player(S, id) || {}).name || '?';
W.revealed = S => !(S.phase === 'lobby' || (S.phase === 'q' && S.day === 1)); // 반전 뒤인가
W.offset = 0;
W.left = endsAt => Math.max(0, Math.ceil((endsAt - (Date.now() + W.offset)) / 1000));
// 밤 협상이 멈춰 있으면 남은 시간을 고정해서 보여 준다
W.talkLeft = S => S.pay.paused ? Math.ceil(S.pay.pausedLeft / 1000) : W.left(S.pay.endsAt);
W.mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// 인터넷판: 진행 화면은 게임을 직접 돌리고, 휴대폰은 방송을 받는다 (net.js)
W.connect = (role, onState) => {
  const take = st => { W.offset = st.now - Date.now(); onState(st); };
  if (role === 'host') HOST.start(take); else PLAYER.onState = take;
};
W.setConn = ok => {
  let el = document.getElementById('conn');
  if (!el) { el = document.createElement('div'); el.id = 'conn'; document.body.appendChild(el); }
  el.textContent = ok ? '' : '연결이 끊겼어요. 다시 잇는 중…';
  el.className = ok ? '' : 'show';
};
W.toast = msg => {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(W._tt); W._tt = setTimeout(() => el.classList.remove('show'), 2800);
};
// 불씨 3개
W.embersHTML = S => Array.from({ length: S.maxEmbers }, (_, i) => `<span class="ember${i < S.embers ? '' : ' out'}" title="불씨">${i < S.embers ? '🔥' : '💨'}</span>`).join('');

// 밤 진행표: 지난 밤은 성공/실패, 지금 밤은 강조
W.nightsHTML = S => Array.from({ length: S.days }, (_, i) => {
  const d = i + 1, h = S.history.find(x => x.day === d);
  const cls = h ? (h.success ? 'ok' : 'bad') : d === S.day ? 'now' : '';
  return `<span class="nchip ${cls}"><b>${d}</b><small>${h ? (h.success ? '생존' : '꺼짐') : d === S.day ? '오늘' : '밤'}</small></span>`;
}).join('');

W.dayLabel = S => {
  if (S.phase === 'lobby') return '대기실';
  if (S.phase === 'q') return S.day === 1 ? `퀴즈 ${S.qIndex + 1} / ${S.qCount}` : `${S.day}일째 낮 · ${S.qIndex + 1} / ${S.qCount}`;
  if (S.phase === 'twist') return '';
  if (S.phase === 'pay') return `${S.day}일째 밤`;
  if (S.phase === 'end') return '결과';
  return '';
};

// 효과음 (진행 화면에서만)
W.sound = {
  on: true, ctx: null,
  tone(freq, dur = 0.12, type = 'sine', vol = 0.15, when = 0) {
    if (!this.on) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  },
  tick() { this.tone(880, 0.06, 'square', 0.05); },
  good() { [523, 659, 784].forEach((f, i) => this.tone(f, 0.25, 'triangle', 0.15, i * 0.1)); },
  bad() { [330, 247, 196].forEach((f, i) => this.tone(f, 0.35, 'sawtooth', 0.08, i * 0.16)); },
  boom() { this.tone(110, 0.8, 'sawtooth', 0.12); this.tone(55, 1, 'sine', 0.2, 0.05); },
};
