// 마지막 장작 — 인터넷판 연결 (우리 서버 없이 공개 MQTT 중계 서버로 주고받기)
// 진행 화면(TV·노트북)이 게임을 직접 돌리고, 휴대폰은 QR 주소로 붙는다.
//   진행 화면 → 휴대폰: soon-bonfire/v1/방번호/d (상태 한 묶음)
//   휴대폰 → 진행 화면: soon-bonfire/v1/방번호/u (참가·행동·생존 신호. 휴대폰은 이걸 듣지 않음)
// 오가는 내용은 전부 방 열쇠로 잠근다. 방 열쇠는 QR 주소의 # 뒤에만 있어서 중계 서버로는 가지 않는다.
// 그 위에 각자 휴대폰 열쇠로 내 점수·내가 넣은 장작을 한 번 더 잠가, 같은 방 사람끼리도 못 본다.
// 계정·요금·일시정지 걱정이 없는 대신 공개 서버라, 한 곳이 안 되면 다음 곳으로 붙는다.
const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081'];
const TOPIC = room => 'soon-bonfire/v1/' + room;

// bi: 쓸 중계 서버 번호(휴대폰). 진행 화면은 bi 없이 부르면 되는 곳을 차례로 찾는다.
function makeNet(room, role, rk, onMsg, onStatus, bi) {
  const listen = role === 'host' ? '/u' : '/d', speak = role === 'host' ? '/d' : '/u';
  const take = async raw => { try { onMsg(await LOCK.open(rk, JSON.parse(raw))); } catch (e) { /* 열쇠가 다른 글은 버린다 */ } };
  if (/[?&]local\b/.test(location.search) || !window.mqtt) {
    // 같은 PC 탭끼리만 (테스트용)
    const bc = new BroadcastChannel('bf-' + room);
    bc.onmessage = e => { if (e.data && e.data.to === listen) take(e.data.raw); };
    const net = { mode: 'local', bi: 0, send: async m => bc.postMessage({ to: speak, raw: JSON.stringify(await LOCK.seal(rk, m)) }) };
    setTimeout(() => onStatus && onStatus('SUBSCRIBED', net), 30);
    return net;
  }
  const net = { mode: 'online', bi: bi || 0, client: null };
  let tries = 0;
  const open = i => {
    net.bi = i; tries++;
    const c = net.client = mqtt.connect(BROKERS[i], { connectTimeout: 7000, reconnectPeriod: 2000, keepalive: 30, clean: true });
    let ok = false;
    const fail = setTimeout(() => { if (!ok && role === 'host' && tries < BROKERS.length) { c.end(true); open((i + 1) % BROKERS.length); } }, 8000);
    c.on('connect', () => { ok = true; clearTimeout(fail); c.subscribe(TOPIC(room) + listen, { qos: 0 }, () => onStatus && onStatus('SUBSCRIBED', net)); });
    c.on('message', (t, buf) => take(buf.toString()));
    c.on('offline', () => onStatus && onStatus('CLOSED', net));
  };
  open(net.bi);
  net.send = async m => { const raw = JSON.stringify(await LOCK.seal(rk, m)); net.client.publish(TOPIC(room) + speak, raw, { qos: 0 }); return true; };
  return net;
}

// ───────── 잠금(AES-GCM): 휴대폰이 만든 열쇠로 그 사람 정보만 잠근다 ─────────
const LOCK = {
  ok: !!(window.crypto && crypto.subtle),
  b64: buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
  unb64: s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); return Uint8Array.from(atob(s + '='.repeat((4 - s.length % 4) % 4)), c => c.charCodeAt(0)); },
  newSecret() { return LOCK.b64(crypto.getRandomValues(new Uint8Array(16))); },
  cache: new Map(),
  async key(secret) {
    if (!LOCK.cache.has(secret)) LOCK.cache.set(secret, crypto.subtle.importKey('raw', LOCK.unb64(secret), 'AES-GCM', false, ['encrypt', 'decrypt']));
    return LOCK.cache.get(secret);
  },
  async seal(secret, obj) {
    const txt = JSON.stringify(obj);
    if (!LOCK.ok || !secret) return { p: txt };
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await LOCK.key(secret), new TextEncoder().encode(txt));
    return { iv: LOCK.b64(iv), c: LOCK.b64(c) };
  },
  async open(secret, box) {
    if (box.p) return JSON.parse(box.p);
    const d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: LOCK.unb64(box.iv) }, await LOCK.key(secret), LOCK.unb64(box.c));
    return JSON.parse(new TextDecoder().decode(d));
  },
};

const newRoom = () => { const A = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; return Array.from(crypto.getRandomValues(new Uint8Array(5)), b => A[b % A.length]).join(''); };
const newRid = () => Math.random().toString(36).slice(2, 10);
const baseUrl = () => location.origin + location.pathname.replace(/[^/]*$/, '');

// ───────── 진행 화면: 게임을 직접 돌린다 ─────────
const HOST = {
  room: '', rk: '', net: null, onState: null, sec: {}, seen: {}, acks: [], timer: null, last: 0, onlineSig: '',
  SAVE: 'bf.host.v1',

  start(onState) {
    HOST.onState = onState;
    const fresh = /[?&]new\b/.test(location.search);
    let saved = null; try { saved = JSON.parse(localStorage.getItem(HOST.SAVE) || 'null'); } catch (e) {}
    if (!fresh && saved && saved.room && Date.now() - saved.at < 12 * 3600e3) {
      HOST.room = saved.room; HOST.rk = saved.rk; HOST.bi = saved.bi || 0; HOST.sec = saved.sec || {};
      try { BF.game._load(saved.G); } catch (e) { console.warn(e); }
    }
    if (!HOST.rk) { HOST.room = newRoom(); HOST.rk = LOCK.newSecret(); HOST.bi = 0; BF.game._reset(); HOST.sec = {}; }
    if (fresh) history.replaceState(null, '', location.pathname + (/[?&]here\b/.test(location.search) ? '?here' : ''));
    HOST.net = makeNet(HOST.room, 'host', HOST.rk, HOST.recv, (st, net) => { W.setConn(st === 'SUBSCRIBED'); if (st === 'SUBSCRIBED') { HOST.bi = net.bi; HOST.push(true); } }, HOST.bi);
    setInterval(() => { try { if (BF.game.tick(HOST.online())) HOST.push(); } catch (e) { console.error(e); } }, 500);
    setInterval(() => { const sig = [...HOST.online()].sort().join(); if (sig !== HOST.onlineSig) { HOST.onlineSig = sig; HOST.push(); } }, 2000);
    setInterval(() => HOST.push(true), 5000); // 늦게 붙은 휴대폰도 바로 화면을 받도록
    HOST.push(true);
  },
  joinUrl: () => baseUrl() + 'play.html?r=' + HOST.room + (HOST.bi ? '&b=' + HOST.bi : '') + '#' + HOST.rk,
  online() {
    const s = new Set(), now = Date.now();
    for (const [k, t] of Object.entries(HOST.seen)) if (now - t < 20000) { const p = BF.game.byKey(k); if (p) s.add(p.id); }
    return s;
  },
  state() {
    const st = BF.game.publicState(), on = HOST.online();
    st.players.forEach(p => { p.online = on.has(p.id); });
    return { ...st, joinUrl: HOST.joinUrl(), room: HOST.room, online: true };
  },
  // 바뀐 걸 진행 화면에 바로 그리고, 휴대폰에는 0.25초에 한 번까지만 묶어서 보낸다
  push(force) {
    HOST.onState(HOST.state());
    HOST.dirty = true;
    if (HOST.timer) return;
    HOST.timer = setTimeout(HOST.flush, Math.max(0, 250 - (Date.now() - HOST.last)));
  },
  async flush() {
    HOST.timer = null; if (!HOST.dirty) return; HOST.dirty = false; HOST.last = Date.now();
    const pub = HOST.state(), G = BF.game.G(), me = {};
    await Promise.all(G.players.map(async p => {
      const ps = BF.game.playerState(p.key);
      if (ps.me && HOST.sec[p.key]) me[p.id] = await LOCK.seal(HOST.sec[p.key], ps.me);
    }));
    const now = Date.now();
    HOST.acks = HOST.acks.filter(a => a.exp > now);
    const acks = {}; HOST.acks.forEach(a => { acks[a.rid] = a.box; });
    HOST.net && HOST.net.send({ t: 's', pub, me, acks });
    try { localStorage.setItem(HOST.SAVE, JSON.stringify({ room: HOST.room, rk: HOST.rk, bi: HOST.bi, at: Date.now(), G, sec: HOST.sec })); } catch (e) {}
  },
  ack(rid, box) { if (rid) HOST.acks.push({ rid, box, exp: Date.now() + 8000 }); },
  async recv(m) {
    if (!m || !m.t) return;
    const p = m.k && BF.game.byKey(m.k), wasOn = p && HOST.online().has(p.id);
    if (p) HOST.seen[m.k] = Date.now();
    try {
      if (m.t === 'ping') { if (!wasOn) HOST.push(); return; } // 새로 붙었거나 돌아온 휴대폰에 바로 화면 보내기
      if (m.t === 'join') return HOST.join(m);
      if (m.t === 'act') { BF.game.act(m.k, m.body || {}, false); HOST.ack(m.rid, { ok: 1 }); return HOST.push(); }
    } catch (e) {
      HOST.ack(m.rid, { error: e.userFacing ? e.message : '문제가 생겼어요: ' + e.message });
      if (!e.userFacing) console.error(e);
      HOST.push();
    }
  },
  async join(m) {
    const g = BF.game;
    const give = async p => { HOST.sec[p.key] = m.s; HOST.seen[p.key] = Date.now(); HOST.ack(m.rid, { lock: await LOCK.seal(m.s, { key: p.key, id: p.id }) }); HOST.push(); };
    const old = g.byKey(m.k);
    if (old) return give(old);
    const name = String(m.name || '').trim().slice(0, 8);
    const same = name && g.findByName(name);
    if (same && g.G().phase !== 'lobby') {
      // 휴대폰이 꺼졌다 다시 들어온 경우: 같은 이름 + 지금 접속 중이 아니면 이어서 하기
      if (HOST.online().has(same.id)) { HOST.ack(m.rid, { error: '그 이름은 지금 다른 휴대폰에서 쓰고 있어요' }); return HOST.push(); }
      return give(same);
    }
    return give(g.addPlayer(name));
  },
  act(body) {
    try { BF.game.act('', body, true); } catch (e) { W.toast(e.userFacing ? e.message : '문제가 생겼어요: ' + e.message); if (!e.userFacing) console.error(e); }
    HOST.push();
    return Promise.resolve({ ok: 1 });
  },
};

// ───────── 휴대폰 ─────────
const PLAYER = {
  room: '', rk: '', net: null, me: null, waits: new Map(), onState: null, got: false, lastAt: 0,
  init() {
    PLAYER.room = (new URLSearchParams(location.search).get('r') || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    PLAYER.rk = location.hash.slice(1);
    const bi = Number(new URLSearchParams(location.search).get('b')) || 0;
    try { PLAYER.me = JSON.parse(localStorage.getItem('bf.p.' + PLAYER.room) || 'null'); } catch (e) {}
    if (!PLAYER.me || !PLAYER.me.s) PLAYER.me = { s: LOCK.newSecret() };
    PLAYER.net = makeNet(PLAYER.room, 'player', PLAYER.rk, PLAYER.recv, st => {
      if (st === 'SUBSCRIBED') { PLAYER.ping(); W.setConn(true); } else W.setConn(false);
    }, bi);
    setInterval(PLAYER.ping, 6000);
    // 진행 화면 소식이 12초 넘게 없으면 연결 표시
    setInterval(() => { if (PLAYER.got) W.setConn(Date.now() - PLAYER.lastAt < 12000); }, 2000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) PLAYER.ping(); });
  },
  save() { localStorage.setItem('bf.p.' + PLAYER.room, JSON.stringify(PLAYER.me)); },
  forget() { PLAYER.me = { s: LOCK.newSecret() }; localStorage.removeItem('bf.p.' + PLAYER.room); },
  ping() { if (PLAYER.me.k) PLAYER.net.send({ t: 'ping', k: PLAYER.me.k }); },
  // 보내고 진행 화면의 답을 기다린다 (답은 다음 상태 방송에 실려 온다)
  req(msg, pre) {
    const rid = newRid();
    return new Promise(res => {
      const t = setTimeout(() => { PLAYER.waits.delete(rid); W.toast('진행 화면에 닿지 않아요. 진행 화면이 켜져 있는지 봐 주세요'); res({ error: 'net' }); }, 9000);
      PLAYER.waits.set(rid, j => { clearTimeout(t); pre && pre(j); res(j); });
      PLAYER.net.send({ ...msg, rid });
    });
  },
  async recv(m) {
    if (!m || m.t !== 's') return;
    PLAYER.got = true; PLAYER.lastAt = Date.now(); W.setConn(true);
    for (const [rid, box] of Object.entries(m.acks || {})) {
      const fn = PLAYER.waits.get(rid); if (!fn) continue;
      PLAYER.waits.delete(rid);
      if (box.lock) { try { fn(await LOCK.open(PLAYER.me.s, box.lock)); } catch (e) { fn({ error: '다시 들어와 주세요' }); } }
      else fn(box);
    }
    if (!PLAYER.onState || !PLAYER.me.id) return;
    let me = null;
    const box = (m.me || {})[PLAYER.me.id];
    if (box) { try { me = await LOCK.open(PLAYER.me.s, box); } catch (e) { me = null; } }
    PLAYER.onState({ ...m.pub, me });
  },
  async join(name) {
    // 답이 온 그 자리에서 내 번호를 적어 둬야 같은 방송에 실린 내 화면을 바로 열 수 있다
    const j = await PLAYER.req({ t: 'join', name, s: PLAYER.me.s, k: PLAYER.me.k || '' }, j => { if (j.key) { PLAYER.me.k = j.key; PLAYER.me.id = j.id; PLAYER.save(); } });
    if (j.error && j.error !== 'net') W.toast(j.error);
    return j;
  },
  act(body) {
    return PLAYER.req({ t: 'act', k: PLAYER.me.k, body }).then(j => { if (j.error && j.error !== 'net') W.toast(j.error); return j; });
  },
};
