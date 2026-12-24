// 자동 생성 파일 — 고치지 말고 bonfire-game/online/build.js 를 다시 돌릴 것
window.BF = (function () {
  const __rnd = n => Array.from(globalThis.crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('');
  const __cards = (function () { const module = { exports: {} };
// 마지막 장작 — 문제 카드
// 새 문제를 넣고 싶으면 QUIZ / QUIZ_TEXT / MINORITY 목록에 한 줄씩 더하면 돼요.

// 객관식 퀴즈: q 문제, c 보기 4개, a 정답 번호(0부터)
const QUIZ = [
  { q: '태양계에서 가장 큰 행성은?', c: ['토성', '목성', '해왕성', '천왕성'], a: 1 },
  { q: '한글(훈민정음)을 만든 왕은?', c: ['태종', '세종', '세조', '정조'], a: 1 },
  { q: '축구 경기에서 한 팀이 경기장에 내보내는 선수는 몇 명?', c: ['9명', '10명', '11명', '12명'], a: 2 },
  { q: '올림픽 오륜기의 고리는 몇 개?', c: ['4개', '5개', '6개', '7개'], a: 1 },
  { q: '세계에서 가장 넓은 바다는?', c: ['대서양', '인도양', '태평양', '북극해'], a: 2 },
  { q: '문어의 다리는 몇 개?', c: ['6개', '8개', '10개', '12개'], a: 1 },
  { q: '보통 피아노의 건반은 몇 개?', c: ['76개', '82개', '88개', '96개'], a: 2 },
  { q: '「모나리자」를 그린 화가는?', c: ['미켈란젤로', '라파엘로', '레오나르도 다빈치', '렘브란트'], a: 2 },
  { q: '5만 원권 지폐에 그려진 인물은?', c: ['이황', '이이', '신사임당', '세종대왕'], a: 2 },
  { q: '1년 중 낮이 가장 긴 절기는?', c: ['동지', '춘분', '하지', '추분'], a: 2 },
  { q: '빛의 삼원색이 아닌 것은?', c: ['빨강', '초록', '파랑', '노랑'], a: 3 },
  { q: '세계에서 가장 높은 산은?', c: ['K2', '에베레스트', '킬리만자로', '몽블랑'], a: 1 },
  { q: '하계 올림픽은 몇 년마다 열릴까?', c: ['2년', '3년', '4년', '5년'], a: 2 },
  { q: '우리나라 나라꽃은?', c: ['진달래', '무궁화', '개나리', '벚꽃'], a: 1 },
  { q: '바둑판의 가로줄은 몇 줄?', c: ['17줄', '19줄', '21줄', '23줄'], a: 1 },
  { q: '이순신 장군이 한산도 대첩에서 쓴 진법은?', c: ['학익진', '어린진', '장사진', '방원진'], a: 0 },
  { q: '남한에서 가장 긴 강은?', c: ['한강', '낙동강', '금강', '영산강'], a: 1 },
  { q: '물은 1기압에서 섭씨 몇 도에 끓을까?', c: ['90도', '100도', '110도', '120도'], a: 1 },
];

// 주관식 퀴즈: q 문제, answers 정답으로 인정할 말 (맨 앞이 화면에 보이는 정답, 뒤는 호·별칭)
// 정답 표기가 하나로 딱 떨어지는 문제만 넣어요. 띄어쓰기와 끝의 '년'은 무시하고 비교해요.
const QUIZ_TEXT = [
  { q: '「목민심서」를 쓴 조선 후기 실학자는?', answers: ['정약용', '다산'] },
  { q: '「동의보감」을 쓴 조선의 의관은?', answers: ['허준'] },
  { q: '「대동여지도」를 만든 사람은?', answers: ['김정호'] },
  { q: '「홍길동전」을 쓴 사람은?', answers: ['허균'] },
  { q: '「님의 침묵」을 쓴 시인은?', answers: ['한용운', '만해'] },
  { q: '천 원권 지폐 앞면에 그려진 인물은?', answers: ['이황', '퇴계'] },
  { q: '한국인 최초의 노벨상 수상자는?', answers: ['김대중'] },
  { q: '한국 최초의 우주인은?', answers: ['이소연'] },
  { q: '원소 기호 Fe는 어떤 원소일까?', answers: ['철'] },
  { q: '24절기 중 첫 번째 절기는?', answers: ['입춘'] },
  { q: '3·1 운동이 일어난 해는?', answers: ['1919년'] },
];

// 소수결 주제: 적게 고른 쪽이 이겨요
const MINORITY = [
  ['짜장면', '짬뽕'], ['부먹', '찍먹'], ['여름', '겨울'], ['산', '바다'],
  ['강아지', '고양이'], ['아침형', '저녁형'], ['민트초코 좋아', '민트초코 싫어'], ['카톡 바로 답장', '나중에 몰아서'],
];

// 낮마다 2장: 한 장은 '모으기', 한 장은 '흔들기'
const GATHER = ['unique', 'coop', 'bet', 'minority', 'quiz'];
const SHAKE = ['vote', 'bid', 'guessTotal']; // + '자기 신고'(reportScore)와 '어젯밤 고백'(reportPay) 중 하나

module.exports = { QUIZ, QUIZ_TEXT, MINORITY, GATHER, SHAKE };

  return module.exports; })();
  const require = n => n === 'crypto' ? { randomBytes: n => ({ toString: () => __rnd(n) }) } : __cards;
  const game = (function () { const module = { exports: {} };
// 마지막 장작 — 게임 규칙과 상태
// 흐름: 대기실 → 1일째 낮(평범한 퀴즈, 미끼) → 반전 → [밤 → 낮] … 5일째 밤 → 결과
const crypto = require('crypto');
const CARDS = require('./cards.js');

const CONFIG = {
  MIN_PLAYERS: 3,
  MAX_PLAYERS: 12,
  DAYS: 5,
  EMBERS: 3,                                  // 불씨. 다 꺼지면 모두 패배
  Q_SECONDS: 25,                              // 문제 답하는 시간(안내용)
  TALK_SECONDS: 90,                           // 밤 협상 시간
  TARGET_RATIO: [0.4, 0.4, 0.45, 0.45, 0.5],  // 밤마다 목표 = 그 순간 모두가 가진 장작 합계 × 비율
  TARGET_MAX: 0.6,                            // 목표는 가진 장작 합계의 60%를 넘지 않는다
  // 자동 진행(사회자 없이): 화면마다 머무는 시간(초)
  AUTO: { ALL_ANSWERED: 2.5, Q_REVEAL: 8, PER_ROW: 0.45, TWIST_FIRST: 4, TWIST: 6.5, TWIST_MYSTERY: 11, PAY_ALL_PAID: 20, PAY_REVEAL: 11, END: [7, 8, 10], EXTEND_MAX: 2 },
};
const COLORS = ['#ff7a45', '#ffc53d', '#73d13d', '#36cfc9', '#40a9ff', '#9254de', '#f759ab', '#ff4d4f', '#d4b106', '#13c2c2', '#597ef7', '#c41d7f'];

const TWIST = [
  { big: '잠깐.', sub: '이건 평범한 퀴즈쇼가 아니었습니다.' },
  { big: '지금까지 모은 점수는 장작입니다.', sub: '이 겨울밤을 넘길 유일한 연료입니다.' },
  { big: '앞으로 다섯 번의 밤이 옵니다.', sub: '밤마다 모닥불에 넣어야 할 장작 수가 공개됩니다.' },
  { big: '얼마를 넣을지는 각자 몰래 정합니다.', sub: '공개되는 것은 모두가 넣은 합계뿐입니다.' },
  { big: '합계가 모자라면 불씨 하나가 꺼집니다.', sub: '불씨 세 개가 모두 꺼지면 그 자리에서 끝, 아무도 이기지 못합니다.' },
  { big: '다섯 밤을 모두 넘기면', sub: '장작을 가장 많이 남긴 사람이 우승합니다.' },
  { big: '아낄수록 우승에 가까워지고,', sub: '모두가 아끼면 모두가 얼어붙습니다.' },
  { big: '아까 고른 「협동 / 개인」 기억나세요?', sub: '', mystery: true },
];

let G;
function fresh(players = []) {
  return {
    phase: 'lobby',           // lobby | q | twist | pay | end
    day: 1,
    players,
    prizes: G ? G.prizes : { first: '', second: '', third: '', last: '' },
    auto: G ? G.auto : true,  // 사회자 없이 자동으로 넘어가기
    plan: [], qi: 0, q: null,
    twistStep: 0, mystery: null,
    pay: null,
    embers: CONFIG.EMBERS,
    history: [],
    end: null,
    seq: 0,
    usedQuiz: [], usedMinority: [],
  };
}
G = fresh();

const err = msg => { const e = new Error(msg); e.userFacing = true; throw e; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const P = id => G.players.find(p => p.id === id);
// 받침 있으면 '을', 없으면 '를'
const eul = w => { const c = String(w).trim().slice(-1).charCodeAt(0) - 0xAC00; return c >= 0 && c < 11172 && c % 28 ? '을' : '를'; };
const byKey = key => key && G.players.find(p => p.key === key);

// ───────── 참가자 ─────────
function addPlayer(name) {
  if (G.phase !== 'lobby') err('이미 게임이 진행 중이에요. 다음 판에 들어와 주세요');
  name = String(name || '').trim().slice(0, 8);
  if (!name) err('이름을 적어 주세요');
  if (G.players.length >= CONFIG.MAX_PLAYERS) err(`최대 ${CONFIG.MAX_PLAYERS}명까지 할 수 있어요`);
  if (G.players.some(p => p.name === name)) err('같은 이름이 이미 있어요');
  const used = new Set(G.players.map(p => p.color));
  const pl = {
    id: crypto.randomBytes(4).toString('hex'),
    key: crypto.randomBytes(12).toString('hex'),
    name, color: COLORS.find(c => !used.has(c)) || COLORS[G.players.length % COLORS.length], score: 0,
  };
  G.players.push(pl);
  return pl;
}

// ───────── 문제 카드 만들기 ─────────
// 객관식(QUIZ)과 주관식(QUIZ_TEXT)을 한 줄로 세워 겹치지 않게 뽑는다. mode: 'choice' | 'text' | 아무거나
const ALL_QUIZ = [...CARDS.QUIZ.map(z => ({ ...z, kind: 'choice' })), ...CARDS.QUIZ_TEXT.map(z => ({ ...z, kind: 'text' }))];
function pickQuiz(mode) {
  const ok = i => !mode || ALL_QUIZ[i].kind === mode;
  let left = ALL_QUIZ.map((_, i) => i).filter(i => ok(i) && !G.usedQuiz.includes(i));
  if (!left.length) { G.usedQuiz = G.usedQuiz.filter(i => !ok(i)); left = ALL_QUIZ.map((_, i) => i).filter(ok); }
  const i = left[Math.floor(Math.random() * left.length)];
  G.usedQuiz.push(i);
  return ALL_QUIZ[i];
}
// 주관식 채점용: 띄어쓰기·대소문자·문장부호를 없애고 끝의 '년'을 뗀다
const norm = t => String(t || '').toLowerCase().replace(/[\s.,·'"「」『』()!?~\-]/g, '').replace(/년$/, '');
function makeCard(type, day, mode) {
  const n = G.players.length;
  switch (type) {
    case 'quiz': {
      const z = pickQuiz(mode);
      const rule = day === 1 ? '맞히면 1점' : '맞히면 +1';
      if (z.kind === 'text') return { type, title: '상식 퀴즈 · 주관식', text: z.q, rule, input: { kind: 'text' }, answer: z.answers };
      return { type, title: '상식 퀴즈', text: z.q, rule, input: { kind: 'choice', options: z.c }, answer: z.a };
    }
    case 'mystery':
      return { type, title: '선택', text: '협동 또는 개인 중 하나를 고르세요.', rule: '이 선택의 결과는 나중에 알려 드립니다.', input: { kind: 'choice', options: ['협동', '개인'] } };
    case 'unique': {
      const K = Math.max(3, Math.min(6, n - 2));
      return { type, title: '겹치지 마세요', text: `1부터 ${K}까지 숫자 하나를 고르세요.`, rule: '아무와도 겹치지 않은 숫자를 고른 사람만 +1', input: { kind: 'choice', options: Array.from({ length: K }, (_, i) => String(i + 1)) } };
    }
    case 'coop':
      return { type, title: '협동 또는 배신', text: '협동과 배신 중 하나를 고르세요.', rule: '배신 0명이면 모두 +1 · 배신 1명이면 배신자만 +3 · 배신 2명 이상이면 모두 0 · 누가 골랐는지는 공개되지 않습니다', input: { kind: 'choice', options: ['협동', '배신'] } };
    case 'bet': {
      const B = Math.max(1, Math.floor(n / 3));
      return { type, title: '안전 또는 배팅', text: '안전과 배팅 중 하나를 고르세요.', rule: `안전은 +1 · 배팅은 고른 사람이 ${B}명 이하일 때만 +3, 넘으면 0`, input: { kind: 'choice', options: ['안전', '배팅'] }, limit: B };
    }
    case 'minority': {
      let left = CARDS.MINORITY.map((_, i) => i).filter(i => !G.usedMinority.includes(i));
      if (!left.length) { G.usedMinority = []; left = CARDS.MINORITY.map((_, i) => i); }
      const i = left[Math.floor(Math.random() * left.length)]; G.usedMinority.push(i);
      const [a, b] = CARDS.MINORITY[i];
      return { type, title: '소수결', text: `${a} vs ${b}`, rule: '적게 고른 쪽 +2 · 많이 고른 쪽 0 · 동점이면 모두 +1', input: { kind: 'choice', options: [a, b] } };
    }
    case 'reportScore':
      return { type, title: '자기 신고', text: '지금 내 장작은 몇 개인가요?', rule: '사실대로 적은 사람 +1 · 적은 숫자는 모두에게 공개됩니다', input: { kind: 'number', min: 0, max: 99 } };
    case 'reportPay':
      return { type, title: '어젯밤 고백', text: '어젯밤 모닥불에 장작을 몇 개 넣었나요?', rule: '사실대로 적은 사람 +1 · 적은 숫자와 실제 합계가 함께 공개됩니다', input: { kind: 'number', min: 0, max: 99 } };
    case 'vote':
      return { type, title: '견제', text: '나를 뺀 한 사람을 고르세요.', rule: '가장 많이 뽑힌 사람 −2 · 1등이 동점이면 모두 −1 · 누가 누구를 뽑았는지는 공개되지 않습니다', input: { kind: 'player' } };
    case 'bid':
      return { type, title: '장작 경매', text: '보너스 장작 4개가 걸렸습니다. 낼 장작 수를 적으세요.', rule: '가장 많이 적은 한 사람만 그만큼 내고 4개를 받습니다 · 1등이 동점이면 아무도 못 받습니다', input: { kind: 'number', min: 0, maxScore: true } };
    case 'guessTotal':
      return { type, title: '모두의 장작', text: '지금 모두가 가진 장작은 합쳐서 몇 개일까요?', rule: '가장 가깝게 맞힌 사람 +2 · 정답은 공개됩니다', input: { kind: 'number', min: 0, max: 999 } };
  }
  throw new Error('모르는 카드 ' + type);
}
function buildPlan() {
  const gather = shuffle(CARDS.GATHER).slice(0, CONFIG.DAYS - 1);
  // 흔들기: 견제·경매·모두의 장작 + '자기 신고'와 '어젯밤 고백' 중 하나만 (고백은 두 판에 한 번꼴)
  const report = Math.random() < 0.5 ? 'reportPay' : 'reportScore';
  const shake = shuffle([...CARDS.SHAKE, report]).slice(0, CONFIG.DAYS - 1);
  const plan = [['quiz', 'quiz', 'mystery']]; // 1일째: 퀴즈 2개(객관식·주관식 전체에서 무작위) + 협동/개인
  for (let d = 0; d < CONFIG.DAYS - 1; d++) plan.push(shuffle([gather[d], shake[d]])); // 낮 두 장 순서도 섞기
  return plan;
}

// ───────── 진행 ─────────
function startGame() {
  if (G.phase !== 'lobby') err('이미 시작했어요');
  if (G.players.length < CONFIG.MIN_PLAYERS) err(`${CONFIG.MIN_PLAYERS}명 이상 모여야 시작할 수 있어요`);
  const players = G.players; players.forEach(p => { p.score = 0; });
  const prizes = G.prizes;
  G = fresh(players); G.prizes = prizes;
  G.plan = buildPlan();
  startQ();
}
function startQ() {
  const [type, mode] = G.plan[G.day - 1][G.qi].split(':');
  G.phase = 'q';
  G.q = { card: makeCard(type, G.day, mode), sub: 'ask', answers: {}, endsAt: Date.now() + CONFIG.Q_SECONDS * 1000, snap: Object.fromEntries(G.players.map(p => [p.id, p.score])), result: null };
  G.seq++;
}
function startPay() {
  const total = G.players.reduce((s, p) => s + p.score, 0);
  const ratio = CONFIG.TARGET_RATIO[G.day - 1] ?? 0.5;
  // 목표는 늘 '모두가 가진 장작' 안에서 나온다: 합계 × 비율, 최소 1개, 최대 합계의 60%
  const cap = Math.max(1, Math.floor(total * CONFIG.TARGET_MAX));
  const target = total <= 0 ? 0 : Math.min(cap, Math.max(1, Math.round(total * ratio)));
  G.phase = 'pay'; G.q = null;
  G.pay = { sub: 'talk', target, pays: {}, endsAt: Date.now() + CONFIG.TALK_SECONDS * 1000, result: null };
  G.seq++;
}
function revealPay() {
  const pays = {};
  let paid = 0;
  for (const p of G.players) {
    const v = Math.max(0, Math.min(p.score, G.pay.pays[p.id] || 0));
    pays[p.id] = v; paid += v; p.score -= v;
  }
  const success = paid >= G.pay.target;
  if (!success) G.embers--;
  G.pay.sub = 'reveal';
  G.pay.result = { paid, success };
  G.history.push({ day: G.day, target: G.pay.target, paid, success, pays });
  G.seq++;
}
function finish(outcome) {
  const ranking = G.players.map(p => ({ id: p.id, name: p.name, color: p.color, score: p.score })).sort((a, b) => b.score - a.score);
  const top = ranking.length ? ranking[0].score : 0;
  const rank = []; ranking.forEach((r, i) => { r.rank = i && r.score === ranking[i - 1].score ? ranking[i - 1].rank : i + 1; rank.push(r); });
  G.phase = 'end';
  G.end = { outcome, step: 0, ranking: rank, winners: outcome === 'win' ? rank.filter(r => r.score === top).map(r => r.id) : [] };
  G.seq++;
}

const endMax = () => (G.end.outcome === 'win' ? 3 : 2); // 이김: 결말→우승자→순위→기록 / 꺼짐: 결말→순위→기록
function next() {
  if (G.phase === 'q') {
    if (G.q.sub === 'ask') { resolveQ(); G.seq++; return; }
    G.qi++;
    if (G.qi < G.plan[G.day - 1].length) return startQ();
    if (G.day === 1) { G.phase = 'twist'; G.twistStep = 0; G.q = null; G.seq++; return; }
    return startPay();
  }
  if (G.phase === 'twist') {
    if (G.twistStep < TWIST.length - 1) {
      G.twistStep++;
      if (TWIST[G.twistStep].mystery) applyMystery();
      G.seq++; return;
    }
    return startPay();
  }
  if (G.phase === 'pay') {
    if (G.pay.sub === 'talk') return revealPay();
    if (G.embers <= 0) return finish('fail');
    if (G.day >= CONFIG.DAYS) return finish('win');
    G.day++; G.qi = 0; G.pay = null;
    return startQ();
  }
  if (G.phase === 'end') { if (G.end.step < endMax()) { G.end.step++; G.seq++; } return; }
  if (G.phase === 'lobby') return startGame();
}

// ───────── 답 확인 · 점수 계산 ─────────
function checkAnswer(pl, v) {
  const inp = G.q.card.input;
  if (inp.kind === 'choice') {
    v = Number(v);
    if (!Number.isInteger(v) || v < 0 || v >= inp.options.length) err('보기 중에서 골라 주세요');
    return v;
  }
  if (inp.kind === 'number') {
    v = Number(v);
    const max = inp.maxScore ? G.q.snap[pl.id] : inp.max;
    if (!Number.isInteger(v) || v < inp.min) err('0 이상 숫자를 적어 주세요');
    if (v > max) err(inp.maxScore ? `가진 장작(${max}개)보다 많이 낼 수 없어요` : `${max} 이하로 적어 주세요`);
    return v;
  }
  if (inp.kind === 'text') {
    v = String(v ?? '').trim().slice(0, 20);
    if (!v) err('답을 적어 주세요');
    return v;
  }
  if (inp.kind === 'player') {
    if (v === pl.id) err('나는 고를 수 없어요');
    if (!P(v)) err('참가자를 골라 주세요');
    return v;
  }
}

function resolveQ() {
  const q = G.q, c = q.card, A = q.answers, ids = G.players.map(p => p.id);
  const has = id => A[id] !== undefined;
  const delta = Object.fromEntries(ids.map(id => [id, 0]));
  const label = id => {
    if (!has(id)) return '무응답';
    if (c.input.kind === 'choice') return c.input.options[A[id]];
    if (c.input.kind === 'player') return P(A[id]) ? P(A[id]).name : '?';
    return String(A[id]);
  };
  const res = { rows: null, summary: [], hideRows: false, hideDelta: false, unit: G.day === 1 ? '점' : '개' };
  const count = val => ids.filter(id => A[id] === val).length;

  switch (c.type) {
    case 'quiz':
      if (c.input.kind === 'text') {
        const ok = new Set(c.answer.map(norm));
        ids.forEach(id => { if (has(id) && ok.has(norm(A[id]))) delta[id] = 1; });
        res.summary.push(`정답은 「${c.answer[0]}」`, `맞힌 사람 ${ids.filter(id => delta[id]).length}명`);
      } else {
        ids.forEach(id => { if (A[id] === c.answer) delta[id] = 1; });
        res.right = c.answer;
        res.summary.push(`정답은 「${c.input.options[c.answer]}」`, `맞힌 사람 ${ids.filter(id => delta[id]).length}명`);
      }
      break;
    case 'mystery':
      res.hideRows = true;
      res.summary.push('선택을 받았습니다.', '이 선택의 결과는 나중에 알려 드립니다.');
      G.mystery = { ...A };
      break;
    case 'unique': {
      const cnt = {}; ids.forEach(id => { if (has(id)) cnt[A[id]] = (cnt[A[id]] || 0) + 1; });
      ids.forEach(id => { if (has(id) && cnt[A[id]] === 1) delta[id] = 1; });
      const ok = ids.filter(id => delta[id]).length;
      res.summary.push(ok ? `겹치지 않은 사람 ${ok}명 +1` : '모두 겹쳤습니다. 아무도 못 받았어요');
      break;
    }
    case 'coop': {
      const b = count(1);
      if (b === 0) ids.forEach(id => { delta[id] = 1; });
      else if (b === 1) ids.forEach(id => { if (A[id] === 1) delta[id] = 3; });
      res.hideRows = true; res.hideDelta = true;
      res.summary.push(`배신을 고른 사람 ${b}명`, b === 0 ? '모두 +1' : b === 1 ? '배신자 한 명만 +3. 누구일까요?' : '모두 0');
      break;
    }
    case 'bet': {
      const b = count(1), win = b > 0 && b <= c.limit;
      ids.forEach(id => { if (A[id] === 0) delta[id] = 1; else if (A[id] === 1 && win) delta[id] = 3; });
      res.summary.push(`배팅 ${b}명 · 안전 ${count(0)}명`, b === 0 ? '배팅한 사람이 없어요' : win ? '배팅 성공! 배팅한 사람 +3' : `배팅이 ${c.limit}명을 넘어서 배팅은 모두 0`);
      break;
    }
    case 'minority': {
      const a = count(0), b = count(1);
      if (a === b) ids.forEach(id => { if (has(id)) delta[id] = 1; });
      else { const w = a < b ? 0 : 1; ids.forEach(id => { if (A[id] === w) delta[id] = 2; }); }
      const few = a < b ? 0 : 1;
      res.summary.push(`${c.input.options[0]} ${a}명 · ${c.input.options[1]} ${b}명`,
        a === b ? '동점이라 고른 사람 모두 +1' : Math.min(a, b) === 0 ? `모두 「${c.input.options[1 - few]}」${eul(c.input.options[1 - few])} 골라서 아무도 못 받았어요` : `적게 고른 「${c.input.options[few]}」 쪽 +2`);
      break;
    }
    case 'reportScore': {
      ids.forEach(id => { if (has(id) && A[id] === q.snap[id]) delta[id] = 1; });
      const h = ids.filter(id => delta[id]).length;
      res.summary.push(h === ids.length ? '모두 사실대로 적었습니다' : `사실대로 적은 사람 ${h}명 · 거짓말 ${ids.length - h}명`);
      res.hideDelta = true;
      break;
    }
    case 'reportPay': {
      const last = G.history[G.history.length - 1];
      const real = last ? last.paid : 0;
      let said = 0;
      ids.forEach(id => { if (has(id)) said += A[id]; if (last && has(id) && A[id] === (last.pays[id] || 0)) delta[id] = 1; });
      const h = ids.filter(id => delta[id]).length;
      res.summary.push(`말한 합계 ${said}개 · 실제로 넣은 합계 ${real}개`, said === real && h === ids.length ? '모두 사실대로 말했습니다' : `누군가 거짓말을 했습니다 (사실대로 ${h}명)`);
      res.hideDelta = true;
      break;
    }
    case 'vote': {
      const votes = {}; ids.forEach(id => { if (has(id)) votes[A[id]] = (votes[A[id]] || 0) + 1; });
      const max = Math.max(0, ...Object.values(votes));
      const tops = ids.filter(id => votes[id] === max && max > 0);
      tops.forEach(id => { delta[id] = tops.length === 1 ? -2 : -1; });
      res.votes = ids.map(id => ({ id, n: votes[id] || 0 })).sort((x, y) => y.n - x.n);
      res.hideRows = true;
      res.summary.push(tops.length ? `${tops.map(id => P(id).name).join(', ')} ${tops.length === 1 ? '−2' : '각 −1'}` : '아무도 뽑지 않았어요');
      break;
    }
    case 'bid': {
      const bids = ids.filter(has).map(id => ({ id, v: A[id] })).sort((x, y) => y.v - x.v);
      const top = bids[0];
      if (top && top.v > 0 && !(bids[1] && bids[1].v === top.v)) { delta[top.id] = 4 - top.v; res.summary.push(`${P(top.id).name}님이 ${top.v}개를 내고 4개를 가져갑니다`); }
      else res.summary.push(top && top.v > 0 ? '1등이 동점이라 아무도 못 가져갑니다' : '아무도 걸지 않았어요');
      break;
    }
    case 'guessTotal': {
      const real = ids.reduce((s, id) => s + q.snap[id], 0);
      const g = ids.filter(has);
      const best = g.length ? Math.min(...g.map(id => Math.abs(A[id] - real))) : null;
      g.forEach(id => { if (Math.abs(A[id] - real) === best) delta[id] = 2; });
      res.summary.push(`정답은 ${real}개`, g.length ? `가장 가깝게 맞힌 사람 +2` : '아무도 적지 않았어요');
      break;
    }
  }
  for (const p of G.players) p.score = Math.max(0, p.score + delta[p.id]);
  q.delta = delta;
  res.rows = ids.map(id => ({ id, label: label(id), delta: delta[id] }));
  q.result = res;
  q.sub = 'reveal';
}

function applyMystery() {
  const A = G.mystery || {};
  const ids = G.players.map(p => p.id);
  const coop = ids.filter(id => A[id] === 0).length;
  const majority = coop * 2 >= ids.length;
  const gain = {};
  ids.forEach(id => { gain[id] = majority ? 2 : (A[id] === 1 ? 2 : 0); });
  G.players.forEach(p => { p.score += gain[p.id]; });
  G.mysteryResult = {
    coop, total: ids.length, majority, gain,
    text: majority ? `협동을 고른 사람이 ${coop}명, 절반을 넘었습니다. 모두에게 장작 2개를 드립니다.`
      : `협동을 고른 사람은 ${coop}명뿐이었습니다. 「개인」을 고른 사람만 장작 2개를 받습니다.`,
  };
}

// 밤 협상 시간 멈춤 / 이어서: 멈춘 동안은 남은 시간을 따로 들고 있는다
function pauseTalk(on, who) {
  if (G.phase !== 'pay' || G.pay.sub !== 'talk') err('밤 협상 중에만 멈출 수 있어요');
  const now = Date.now();
  // 멈췄다는 건 더 이야기하고 싶다는 뜻이니, 이후엔 '모두 넣으면 20초로 줄이기'를 하지 않는다
  if (on && G.pay.pausedLeft == null) { G.pay.pausedLeft = Math.max(0, G.pay.endsAt - now); G.pay.pausedBy = who; G.pay.short = true; }
  if (!on && G.pay.pausedLeft != null) { G.pay.endsAt = now + Math.max(G.pay.pausedLeft, 5000); G.pay.pausedLeft = null; G.pay.pausedBy = null; }
}

// ───────── 행동 ─────────
function act(key, a, isHost) {
  const me = byKey(key);
  if (a.type === 'answer') {
    if (!me) err('다시 들어와 주세요');
    if (G.phase !== 'q' || G.q.sub !== 'ask') err('지금은 답을 낼 수 없어요');
    G.q.answers[me.id] = checkAnswer(me, a.value);
    return;
  }
  if (a.type === 'pay') {
    if (!me) err('다시 들어와 주세요');
    if (G.phase !== 'pay' || G.pay.sub !== 'talk') err('지금은 장작을 넣을 수 없어요');
    const v = Number(a.value);
    if (!Number.isInteger(v) || v < 0) err('0 이상 숫자를 적어 주세요');
    if (v > me.score) err(`가진 장작(${me.score}개)보다 많이 넣을 수 없어요`);
    G.pay.pays[me.id] = v;
    return;
  }
  // 자동 진행일 때는 참가자 누구나 시작·연장·다시 하기를 할 수 있다
  if (!isHost && G.auto && me) {
    if (a.type === 'start') { if (G.phase !== 'lobby') return; return startGame(); }
    if (a.type === 'extend') {
      if (G.phase !== 'pay' || G.pay.sub !== 'talk') err('지금은 시간을 늘릴 수 없어요');
      if ((G.pay.ext || 0) >= CONFIG.AUTO.EXTEND_MAX) err(`오늘 밤은 이미 ${CONFIG.AUTO.EXTEND_MAX}번 늘렸어요`);
      G.pay.ext = (G.pay.ext || 0) + 1; G.pay.short = true;
      if (G.pay.pausedLeft != null) G.pay.pausedLeft += 30000;
      else G.pay.endsAt = Math.max(G.pay.endsAt, Date.now()) + 30000;
      return;
    }
    if (a.type === 'pause' || a.type === 'resume') return pauseTalk(a.type === 'pause', me.name);
    if (a.type === 'again') { if (G.phase !== 'end') return; a = { type: 'newGame' }; isHost = true; }
  }
  if (!isHost) err('진행 화면에서만 할 수 있어요');
  switch (a.type) {
    case 'next': return next();
    case 'kick':
      if (G.phase !== 'lobby') err('대기실에서만 뺄 수 있어요');
      G.players = G.players.filter(p => p.id !== a.id); return;
    case 'auto': if (G.phase !== 'lobby') err('대기실에서만 바꿀 수 있어요'); G.auto = !!a.on; return;
    case 'prizes':
      G.prizes = { first: '', second: '', third: '', last: '', ...Object.fromEntries(Object.entries(a.prizes || {}).map(([k, v]) => [k, String(v).slice(0, 40)])) }; return;
    case 'pause': case 'resume': return pauseTalk(a.type === 'pause', '진행 화면');
    case 'extend':
      if (G.phase === 'pay' && G.pay.sub === 'talk') { if (G.pay.pausedLeft != null) G.pay.pausedLeft += 30000; else G.pay.endsAt = Math.max(G.pay.endsAt, Date.now()) + 30000; }
      if (G.phase === 'q' && G.q.sub === 'ask') G.q.endsAt = Math.max(G.q.endsAt, Date.now()) + 15000;
      return;
    case 'target':
      if (G.phase !== 'pay' || G.pay.sub !== 'talk') err('목표는 밤 협상 중에만 바꿀 수 있어요');
      G.pay.target = Math.max(0, G.pay.target + (a.d > 0 ? 1 : -1)); return;
    case 'newGame': {
      const players = G.players; players.forEach(p => { p.score = 0; });
      const prizes = G.prizes; G = fresh(players); G.prizes = prizes; return;
    }
  }
  err('모르는 행동이에요');
}

// ───────── 화면에 보낼 상태 (비밀은 빼고) ─────────
function publicState() {
  const answered = G.phase === 'q' && G.q.sub === 'ask' ? G.q.answers : G.phase === 'pay' && G.pay.sub === 'talk' ? G.pay.pays : {};
  const s = {
    phase: G.phase, day: G.day, days: CONFIG.DAYS, embers: G.embers, maxEmbers: CONFIG.EMBERS, seq: G.seq, now: Date.now(), auto: G.auto,
    config: { MIN_PLAYERS: CONFIG.MIN_PLAYERS, MAX_PLAYERS: CONFIG.MAX_PLAYERS },
    prizes: G.prizes,
    players: G.players.map(p => ({ id: p.id, name: p.name, color: p.color, done: answered[p.id] !== undefined })),
    history: G.history.map(h => ({ day: h.day, target: h.target, paid: h.paid, success: h.success })),
    qIndex: G.qi, qCount: G.plan[G.day - 1] ? G.plan[G.day - 1].length : 0,
  };
  if (G.phase === 'q') {
    const { answer, ...card } = G.q.card;
    s.q = { card, sub: G.q.sub, endsAt: G.q.endsAt, result: G.q.result };
  }
  if (G.phase === 'twist') { s.twist = { step: G.twistStep, total: TWIST.length, slide: TWIST[G.twistStep], mysteryResult: TWIST[G.twistStep].mystery ? G.mysteryResult : null }; }
  if (G.phase === 'pay') s.pay = { sub: G.pay.sub, target: G.pay.target, endsAt: G.pay.endsAt, result: G.pay.result, extLeft: CONFIG.AUTO.EXTEND_MAX - (G.pay.ext || 0), paused: G.pay.pausedLeft != null, pausedLeft: G.pay.pausedLeft, pausedBy: G.pay.pausedBy };
  if (G.phase === 'end') {
    const e = G.end;
    s.end = { outcome: e.outcome, step: e.step, last: e.step >= endMax(), winners: e.step >= 1 ? e.winners : null, ranking: e.step >= 1 ? e.ranking : null };
    if (e.step >= endMax()) s.end.records = G.history.map(h => ({ day: h.day, target: h.target, paid: h.paid, success: h.success, pays: h.pays }));
  }
  return s;
}
function playerState(key) {
  const s = publicState();
  const me = byKey(key);
  if (!me) return { ...s, me: null };
  const m = { id: me.id, name: me.name, color: me.color, score: me.score, myPays: G.history.map(h => h.pays[me.id] || 0) };
  if (G.phase === 'q') { m.answer = G.q.answers[me.id]; if (G.q.sub === 'reveal' && G.q.delta) { m.delta = G.q.delta[me.id]; m.before = G.q.snap[me.id]; } if (G.q.card.input.maxScore) m.max = G.q.snap[me.id]; }
  if (G.phase === 'twist' && G.mysteryResult && TWIST[G.twistStep].mystery) m.mysteryGain = G.mysteryResult.gain[me.id];
  if (G.phase === 'pay') { m.pay = G.pay.pays[me.id]; if (G.pay.sub === 'reveal') m.paid = G.history[G.history.length - 1].pays[me.id]; }
  return { ...s, me: m };
}

// ───────── 자동 진행: 서버가 0.5초마다 부른다. 바뀐 게 있으면 true ─────────
// online: 지금 접속 중인 참가자 id 모음 (꺼진 휴대폰은 기다리지 않는다)
let tSeq = -1, tAt = 0;
function tick(online, now = Date.now()) {
  if (!G.auto || G.phase === 'lobby') return false;
  if (G.seq !== tSeq) { tSeq = G.seq; tAt = now; }
  const el = (now - tAt) / 1000, A = CONFIG.AUTO;
  const here = G.players.filter(p => online.has(p.id));
  const go = () => { next(); return true; };
  if (G.phase === 'q') {
    if (G.q.sub === 'ask') {
      const all = here.length > 0 && here.every(p => G.q.answers[p.id] !== undefined);
      G.q.allAt = all ? (G.q.allAt || now) : null;
      return now >= G.q.endsAt || (G.q.allAt && now - G.q.allAt >= A.ALL_ANSWERED * 1000) ? go() : false;
    }
    const R = G.q.result;
    const n = R.votes ? R.votes.filter(v => v.n > 0).length : R.hideRows ? 0 : R.rows.length;
    return el >= A.Q_REVEAL + n * A.PER_ROW ? go() : false;
  }
  if (G.phase === 'twist') {
    const d = G.twistStep === 0 ? A.TWIST_FIRST : TWIST[G.twistStep].mystery ? A.TWIST_MYSTERY : A.TWIST;
    return el >= d ? go() : false;
  }
  if (G.phase === 'pay') {
    if (G.pay.sub === 'talk') {
      if (G.pay.pausedLeft != null) return false; // 멈춤 중에는 시간이 흐르지 않는다
      // 모두 넣었으면 남은 시간을 20초로 줄인다 (그사이 바꿀 수 있음)
      const all = here.length > 0 && here.every(p => G.pay.pays[p.id] !== undefined);
      if (all && !G.pay.short) {
        G.pay.short = true;
        if (G.pay.endsAt > now + A.PAY_ALL_PAID * 1000) { G.pay.endsAt = now + A.PAY_ALL_PAID * 1000; return true; }
      }
      return now >= G.pay.endsAt ? go() : false;
    }
    return el >= A.PAY_REVEAL ? go() : false;
  }
  if (G.phase === 'end') {
    if (G.end.step >= endMax()) return false;
    const steps = G.end.outcome === 'win' ? A.END : [A.END[0], A.END[2]];
    return el >= steps[G.end.step] ? go() : false;
  }
  return false;
}

module.exports = {
  CONFIG, TWIST, G: () => G, addPlayer, act, publicState, playerState, tick,
  byKey, findByName: name => G.players.find(p => p.name === name),
  _reset: () => { G = fresh(); }, // 테스트용
};

  module.exports._load = g => { G = g; };
  return module.exports; })();
  return { game };
})();
