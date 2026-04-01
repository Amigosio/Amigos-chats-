/* =============================================
   ChatParty – app.js
   All logic: landing, chat, truth or dare
   ============================================= */

// ---- Constants ----
const EMOJIS = ['🐸','🦄','🐙','🐼','🦊','🐯','🦁','🐻','🐨','🐧','🦋','🐝','🦊','🐲','👾','🤖','👻','🎃','🦑','🐬'];
const COLORS = ['#FFE66D','#FF6B9D','#4ECDC4','#A78BFA','#6BCB77','#FF9A3C','#45B7D1','#FF4757','#FF6B35','#B388FF'];
const STICKERS = ['🎉','🎊','🔥','💯','🎯','🤣','😭','👀','💀','🫶','🥳','✨','🎸','🍕','🎮','🌈','🤩','🫠','🥴','💅'];

const FUN_EMOJIS_TRAY = [
  '😂','🤣','😭','😅','🥺','😍','🤩','🥳','🫠','🤯',
  '🔥','💯','✨','🎉','🎊','💀','👀','👏','🙌','🫶',
  '😈','👻','🎃','🤖','👾','💪','🧠','👑','💎','🌈',
  '🍕','🍔','🌮','🍜','🎮','🏆','🎯','🎸','🎤','🚀',
  '❤️','🧡','💛','💚','💙','💜','🖤','🤍','💖','💞'
];

const BOT_RESPONSES = [
  "Lmaooo 😂", "No way that's real 💀", "You're so cooked rn 🔥",
  "Periodt 💅", "I'm crying 😭", "Plot twist nobody saw coming 👀",
  "Bro said WHAT 😭😭", "This energy is UNMATCHED 🔥", "Slay bestie ✨",
  "Okay but that's actually hilarious 🤣", "We're not the same 💀",
  "The audacity 😭", "I'm telling everyone 👀", "Bestie said no cap 💯",
  "That's sending me to another dimension 🚀", "HELP 😂😂😂"
];

const TRUTH_FUNNY = [
  "What's the most embarrassing song on your playlist that you secretly vibe to? 🎵",
  "Have you ever talked to yourself in a mirror and got creeped out? 👁️",
  "What's the most childish thing you still do? 🍼",
  "Have you ever laughed so hard you snorted in public? 👃",
  "What's the weirdest dream you've had about someone in this room? 😴",
  "Have you ever blamed a fart on someone else? 💨",
  "What's the longest you've gone without showering? Be honest. 🚿",
  "Have you ever texted the wrong person something embarrassing? 📱",
  "What's a word you always misspell no matter what? ✏️",
  "Have you ever pretended to be busy to avoid someone? 😬",
  "What's the most cringe thing you did for a crush? 😳",
  "Have you ever eaten something off the floor? 5-second rule? 🤔",
  "What's your most embarrassing autocorrect fail? 📲",
  "Have you ever cried at a movie you'd never admit to? 🎬",
  "What's the weirdest food combination you secretly enjoy? 🤢"
];

const TRUTH_SPICY = [
  "Who in this room would you swap lives with for a day? 🔄",
  "What's something you've done that you thought nobody saw... but they did? 👀",
  "Have you ever had a crush on a friend's partner? Be honest! 💀",
  "What's the most scandalous lie you've told your parents? 😬",
  "Who was your biggest 'what was I thinking' crush? 😭",
  "What's the most rebellious thing you've ever done? 😈",
  "Have you ever snooped through someone else's phone? 📱",
  "What's a secret you've been keeping from someone here? 🤫",
  "Who would you call at 3AM in a crisis and why? 📞",
  "What's the most embarrassing thing someone caught you doing? 👁️"
];

const TRUTH_WHOLESOME = [
  "What's something you genuinely admire about someone in this room? 💖",
  "What's a memory that always makes you smile? 😊",
  "Who was your childhood hero and are they still your hero? 🦸",
  "What's the kindest thing a stranger has ever done for you? 🌟",
  "What's a talent you have that nobody knows about? 🎨",
  "What's the best advice you've ever received? 💡",
  "What's something that always cheers you up no matter what? ☀️",
  "Who deserves a shoutout today and why? 📣",
  "What's a goal you've never told anyone about? 🎯",
  "What's the most wholesome thing you've done this year? 🥰"
];

const TRUTH_AWKWARD = [
  "Have you ever waved back at someone who wasn't waving at you? 🙋",
  "Have you ever pretended to laugh at a joke you didn't understand? 😬",
  "Have you ever accidentally called a teacher 'Mom'? 😭",
  "Have you ever walked into a glass door? 🚪",
  "Have you ever sent a voice note by accident? 🎙️",
  "Have you ever tripped in public and pretended it didn't happen? 🚶",
  "Have you ever liked a really old post while stalking someone? 💀",
  "Have you ever gotten food stuck in your teeth and nobody told you? 🦷",
  "Have you ever called someone by the wrong name multiple times? 😶",
  "Have you ever replied-all to an email you definitely shouldn't have? 📧"
];

const DARE_FUNNY = [
  "Do your best impression of a famous person for 30 seconds! 🎭",
  "Text someone random from your contacts 'I know what you did' and screenshot their reply 📱",
  "Do the chicken dance right now, full commitment! 🐔",
  "Speak in an accent for the next 3 minutes 🗣️",
  "Try to lick your elbow. Go. 👅",
  "Do 10 jumping jacks while singing your national anthem 🎵",
  "Say the alphabet backwards as fast as you can ⏱️",
  "Do your best robot impression for a full minute 🤖",
  "Try to make the group laugh using ONLY facial expressions 😜",
  "Walk like a penguin to the other side of the room and back 🐧"
];

const DARE_SPICY = [
  "Let the group post something on your Instagram story 📸",
  "Read the last text you sent out loud 📱",
  "Show the group your most recent photo in your camera roll 🖼️",
  "Let someone text anyone in your contacts from your phone 📲",
  "Show your search history from yesterday 🔍",
  "Let the group change your phone wallpaper to whatever they want 🖼️",
  "Post a selfie with the caption 'today's mood' on your story 🤳",
  "Call someone from your contacts and sing Happy Birthday to them 🎂",
  "Let the group rate your Spotify playlist 🎵",
  "Show the last 5 people you DM'd 💬"
];

const DARE_WHOLESOME = [
  "Give everyone in the group a genuine compliment! 💖",
  "Do a 30-second hype speech for the person to your left 📣",
  "Send a wholesome meme to someone you haven't talked to in months 😊",
  "Tell the group your hidden talent and demonstrate it! 🌟",
  "Write a haiku about this moment right now 📝",
  "Give the person on your right the best advice you've ever received 💡",
  "Tell a heartwarming story from your childhood ❤️",
  "Dance like nobody's watching for 30 seconds 💃",
  "Share your most inspirational quote 🌈",
  "Do 5 things that make you happy, right now ☀️"
];

const DARE_AWKWARD = [
  "Let someone style your hair however they want for the rest of the game 💇",
  "Talk in third person for the next 5 minutes 🗣️",
  "Every time someone says your name, you have to bow 🙇",
  "Narrate everything you do for the next 2 minutes like a nature documentary 🎬",
  "Let the group give you a new nickname for the rest of the game 🏷️",
  "Every message you send this game must end with '...and I meant every word' ✉️",
  "You can only whisper for the next 3 rounds 🤫",
  "Speak ONLY in questions for the next 2 minutes ❓",
  "Every sentence must start with 'Hypothetically speaking...' 🤔",
  "Do your best impression of the person to your left for 1 minute 👤"
];

// Combine all
const ALL_TRUTHS = [...TRUTH_FUNNY, ...TRUTH_SPICY, ...TRUTH_WHOLESOME, ...TRUTH_AWKWARD];
const ALL_DARES  = [...DARE_FUNNY, ...DARE_SPICY, ...DARE_WHOLESOME, ...DARE_AWKWARD];

// ---- State ----
let currentUser = JSON.parse(sessionStorage.getItem('chatparty_user') || 'null');
let selectedEmoji = EMOJIS[0];
let selectedColor = COLORS[0];
let chatMessages = [];
let onlineUsers = [];
let isTypingTimeout = null;
let emojiTrayOpen = false;
let sidebarOpen = true;

// Dare state
let players = [];
let currentPlayerIndex = 0;
let scores = {};
let usedTruths = new Set();
let usedDares  = new Set();
let activeCategory = 'all';

// ============================================
// LANDING PAGE
// ============================================
function initLanding() {
  buildEmojiGrid('emojiGrid');
  buildColorSwatches('colorSwatches');
  spawnConfetti(30);

  if (currentUser) {
    document.getElementById('alreadyIn').style.display = 'block';
    document.getElementById('returningName').textContent = `${currentUser.emoji} ${currentUser.name}`;
    document.getElementById('joinBtn').textContent = 'Update & Go to Chat 🚀';
  }
}

function buildEmojiGrid(id) {
  const grid = document.getElementById(id);
  if (!grid) return;
  grid.innerHTML = '';
  EMOJIS.forEach((e, i) => {
    const btn = document.createElement('button');
    btn.textContent = e;
    btn.title = e;
    if (i === 0) btn.classList.add('active');
    btn.onclick = () => {
      grid.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedEmoji = e;
    };
    grid.appendChild(btn);
  });
}

function buildColorSwatches(id) {
  const cont = document.getElementById(id);
  if (!cont) return;
  cont.innerHTML = '';
  COLORS.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.style.background = c;
    if (i === 0) btn.classList.add('active');
    btn.onclick = () => {
      cont.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = c;
    };
    cont.appendChild(btn);
  });
}

function registerUser() {
  const name = document.getElementById('nameInput')?.value.trim();
  if (!name) { shake(document.getElementById('nameInput')); return; }

  currentUser = { name, emoji: selectedEmoji, color: selectedColor };
  sessionStorage.setItem('chatparty_user', JSON.stringify(currentUser));
  spawnConfetti(60);

  setTimeout(() => { window.location.href = 'chat.html'; }, 800);
}

// ============================================
// CHAT PAGE
// ============================================
function initChat() {
  buildEmojiTray();

  if (!currentUser) {
    document.getElementById('guestModal').style.display = 'flex';
    buildEmojiGrid('modalEmojiGrid');
    buildColorSwatches('modalColorSwatches');
  } else {
    document.getElementById('guestModal').style.display = 'none';
    enterChat();
  }
}

function registerFromModal() {
  const name = document.getElementById('modalNameInput')?.value.trim();
  if (!name) { shake(document.getElementById('modalNameInput')); return; }
  currentUser = { name, emoji: selectedEmoji, color: selectedColor };
  sessionStorage.setItem('chatparty_user', JSON.stringify(currentUser));
  document.getElementById('guestModal').style.display = 'none';
  enterChat();
}

function enterChat() {
  // Add self to online list
  onlineUsers = JSON.parse(sessionStorage.getItem('chatparty_online') || '[]');
  const alreadyIn = onlineUsers.find(u => u.name === currentUser.name);
  if (!alreadyIn) { onlineUsers.push(currentUser); }
  sessionStorage.setItem('chatparty_online', JSON.stringify(onlineUsers));

  renderOnlineList();
  updateSubtitle();

  // Welcome system msg
  addSystemMessage(`🎉 ${currentUser.emoji} ${currentUser.name} joined the party!`);

  // Simulate other users joining
  simulateUsers();

  document.getElementById('msgInput')?.focus();
}

function simulateUsers() {
  const botUsers = [
    { name: 'Chaos Lord', emoji: '😈', color: '#A78BFA' },
    { name: 'Meme Queen', emoji: '👑', color: '#FF6B9D' },
    { name: 'Giggles', emoji: '🤣', color: '#FFE66D' }
  ];
  botUsers.forEach((u, i) => {
    const existing = onlineUsers.find(x => x.name === u.name);
    if (!existing) { onlineUsers.push(u); }
  });
  sessionStorage.setItem('chatparty_online', JSON.stringify(onlineUsers));
  renderOnlineList();
  updateSubtitle();

  // Simulate bot messages
  setTimeout(() => addBotMessage('Chaos Lord', '😈', '#A78BFA', "Yo who just joined?! 👀"), 2000);
  setTimeout(() => addBotMessage('Meme Queen', '👑', '#FF6B9D', "HELLO NEW FRIEND 🎉🎉"), 4000);
  setTimeout(() => addBotMessage('Giggles', '🤣', '#FFE66D', "The party has officially started 🔥"), 6500);
}

function renderOnlineList() {
  const list = document.getElementById('onlineList');
  if (!list) return;
  list.innerHTML = '';
  onlineUsers.forEach(u => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="dot"></span><span class="user-avatar">${u.emoji}</span><span>${u.name}${u.name===currentUser.name?' (you)':''}</span>`;
    list.appendChild(li);
  });
}

function updateSubtitle() {
  const el = document.getElementById('chatSubtitle');
  if (el) el.textContent = `${onlineUsers.length} online 🟢`;
}

function sendMessage() {
  const input = document.getElementById('msgInput');
  const text = input.value.trim();
  if (!text || !currentUser) return;

  input.value = '';

  const msg = {
    id: Date.now(),
    user: currentUser,
    text,
    time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}),
    mine: true
  };
  addMessageToDOM(msg);

  // Random bot reply
  if (Math.random() < 0.6) {
    const bot = onlineUsers.filter(u => u.name !== currentUser.name);
    if (bot.length) {
      const responder = bot[Math.floor(Math.random()*bot.length)];
      const delay = 1500 + Math.random()*2000;
      showTypingIndicator(responder.name);
      setTimeout(() => {
        hideTypingIndicator();
        addBotMessage(responder.name, responder.emoji, responder.color,
          BOT_RESPONSES[Math.floor(Math.random()*BOT_RESPONSES.length)]);
      }, delay);
    }
  }
}

function addBotMessage(name, emoji, color, text) {
  const msg = {
    id: Date.now() + Math.random(),
    user: { name, emoji, color },
    text,
    time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}),
    mine: false
  };
  addMessageToDOM(msg);
}

function addMessageToDOM(msg) {
  const area = document.getElementById('messagesArea');
  if (!area) return;

  const div = document.createElement('div');
  div.classList.add('message');
  if (msg.mine) div.classList.add('mine');

  const bubbleStyle = msg.mine
    ? `background:${msg.user.color}; color:${isLight(msg.user.color)?'#1A1A2E':'white'};`
    : `background:rgba(255,255,255,0.08);`;

  div.innerHTML = `
    <span class="msg-avatar">${msg.user.emoji}</span>
    <div class="msg-content">
      ${!msg.mine ? `<span class="msg-name" style="color:${msg.user.color}">${msg.user.name}</span>` : ''}
      <div class="msg-bubble" style="${bubbleStyle}">${escapeHtml(msg.text)}</div>
      <span class="msg-time">${msg.time}</span>
    </div>
  `;

  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function addSystemMessage(text) {
  const area = document.getElementById('messagesArea');
  if (!area) return;
  const div = document.createElement('div');
  div.className = 'system-msg';
  div.textContent = text;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
}

function handleTyping() {
  // Typing simulation only (no real-time backend)
}

function showTypingIndicator(name) {
  const el = document.getElementById('typingIndicator');
  const txt = document.getElementById('typingText');
  if (el && txt) { txt.textContent = `${name} is typing`; el.style.display = 'flex'; }
}
function hideTypingIndicator() {
  const el = document.getElementById('typingIndicator');
  if (el) el.style.display = 'none';
}

function sendRandomSticker() {
  if (!currentUser) return;
  const sticker = STICKERS[Math.floor(Math.random()*STICKERS.length)];
  const area = document.getElementById('messagesArea');
  if (!area) return;
  const div = document.createElement('div');
  div.classList.add('message','mine');
  div.innerHTML = `
    <span class="msg-avatar">${currentUser.emoji}</span>
    <div class="msg-content">
      <div class="msg-bubble sticker">${sticker}</div>
      <span class="msg-time">${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
    </div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
  spawnConfetti(20);
}

function quickReact(emoji) {
  if (!currentUser) return;
  const input = document.getElementById('msgInput');
  if (input) { input.value += emoji; input.focus(); }
}

function toggleEmojiTray() {
  const tray = document.getElementById('emojiTray');
  if (!tray) return;
  emojiTrayOpen = !emojiTrayOpen;
  tray.style.display = emojiTrayOpen ? 'block' : 'none';
}

function buildEmojiTray() {
  const inner = document.getElementById('emojiTrayInner');
  if (!inner) return;
  FUN_EMOJIS_TRAY.forEach(e => {
    const btn = document.createElement('button');
    btn.textContent = e;
    btn.onclick = () => {
      const input = document.getElementById('msgInput');
      if (input) { input.value += e; input.focus(); }
    };
    inner.appendChild(btn);
  });
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.toggle('open');
}

function leaveChat() {
  onlineUsers = onlineUsers.filter(u => u.name !== currentUser?.name);
  sessionStorage.setItem('chatparty_online', JSON.stringify(onlineUsers));
  window.location.href = 'index.html';
}

// ============================================
// TRUTH OR DARE PAGE
// ============================================
function initDare() {
  spawnConfetti(20);
  updateCurrentPlayer();

  // Pre-load from session user
  if (currentUser && !players.find(p => p.name === currentUser.name)) {
    players.push({ name: currentUser.name, emoji: currentUser.emoji, color: currentUser.color, truths:0, dares:0 });
    renderPlayerTags();
    updateCurrentPlayer();
  }
}

function addPlayer() {
  const input = document.getElementById('playerNameInput');
  const name = input?.value.trim();
  if (!name) { shake(input); return; }
  if (players.find(p => p.name.toLowerCase() === name.toLowerCase())) {
    shake(input); return;
  }
  const randomEmoji = EMOJIS[Math.floor(Math.random()*EMOJIS.length)];
  const randomColor = COLORS[Math.floor(Math.random()*COLORS.length)];
  players.push({ name, emoji: randomEmoji, color: randomColor, truths:0, dares:0 });
  input.value = '';
  renderPlayerTags();
  updateCurrentPlayer();
  updateScoreboard();
}

function renderPlayerTags() {
  const cont = document.getElementById('playerTags');
  if (!cont) return;
  cont.innerHTML = '';
  players.forEach((p, i) => {
    const tag = document.createElement('div');
    tag.className = 'player-tag' + (i === currentPlayerIndex ? ' active-player' : '');
    tag.style.borderColor = i === currentPlayerIndex ? p.color : '';
    tag.innerHTML = `
      <span>${p.emoji} ${p.name}</span>
      <button class="remove-player" onclick="removePlayer(${i})">✕</button>
    `;
    cont.appendChild(tag);
  });
}

function removePlayer(idx) {
  players.splice(idx, 1);
  if (currentPlayerIndex >= players.length) currentPlayerIndex = 0;
  renderPlayerTags();
  updateCurrentPlayer();
  updateScoreboard();
}

function updateCurrentPlayer() {
  const el = document.getElementById('currentPlayerName');
  if (!el) return;
  if (players.length === 0) {
    el.textContent = 'Add players to start!';
    el.style.color = 'var(--text-dim)';
  } else {
    const p = players[currentPlayerIndex];
    el.textContent = `${p.emoji} ${p.name}`;
    el.style.color = p.color;
  }
}

function getPool(type) {
  let pool;
  if (type === 'truth') {
    if (activeCategory === 'funny')    pool = TRUTH_FUNNY;
    else if (activeCategory==='spicy') pool = TRUTH_SPICY;
    else if (activeCategory==='wholesome') pool = TRUTH_WHOLESOME;
    else if (activeCategory==='awkward')   pool = TRUTH_AWKWARD;
    else pool = ALL_TRUTHS;
  } else {
    if (activeCategory === 'funny')    pool = DARE_FUNNY;
    else if (activeCategory==='spicy') pool = DARE_SPICY;
    else if (activeCategory==='wholesome') pool = DARE_WHOLESOME;
    else if (activeCategory==='awkward')   pool = DARE_AWKWARD;
    else pool = ALL_DARES;
  }
  return pool;
}

function getQuestion(type) {
  const pool = getPool(type);
  const used = type === 'truth' ? usedTruths : usedDares;
  const available = pool.filter((_, i) => !used.has(i));
  if (available.length === 0) { used.clear(); return getQuestion(type); }
  const idx = Math.floor(Math.random() * available.length);
  const originalIdx = pool.indexOf(available[idx]);
  used.add(originalIdx);
  return available[idx];
}

function pickTruth() {
  if (players.length === 0) { wiggle(document.getElementById('currentPlayerName')); return; }
  showQuestion('truth');
}
function pickDare() {
  if (players.length === 0) { wiggle(document.getElementById('currentPlayerName')); return; }
  showQuestion('dare');
}

function showQuestion(type) {
  const p = players[currentPlayerIndex];
  const q = getQuestion(type);

  const card = document.getElementById('questionCard');
  const badge = document.getElementById('questionTypeBadge');
  const forEl = document.getElementById('questionFor');
  const textEl = document.getElementById('questionText');
  const spinSection = document.getElementById('spinSection');

  badge.textContent = type.toUpperCase();
  badge.className = 'question-type-badge ' + (type==='truth' ? 'truth-badge' : 'dare-badge');
  forEl.textContent = `${p.emoji} ${p.name}'s ${type}:`;
  forEl.style.color = p.color;
  textEl.textContent = q;

  card.style.display = 'block';
  spinSection.style.display = 'none';

  // Score tracking
  if (type === 'truth') p.truths++; else p.dares++;
  updateScoreboard();
  spawnConfetti(15);
}

function nextPlayer() {
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  renderPlayerTags();
  updateCurrentPlayer();
  document.getElementById('questionCard').style.display = 'none';
  document.getElementById('spinSection').style.display = 'block';
}

function skipQuestion() {
  document.getElementById('questionCard').style.display = 'none';
  document.getElementById('spinSection').style.display = 'block';
}

function spinPlayer() {
  if (players.length === 0) return;
  const overlay = document.getElementById('spinOverlay');
  const spinText = document.getElementById('spinText');
  overlay.style.display = 'flex';

  let count = 0;
  const duration = 2000;
  const interval = 100;
  const spin = setInterval(() => {
    const idx = Math.floor(Math.random() * players.length);
    const p = players[idx];
    document.getElementById('spinInner').textContent = p.emoji;
    spinText.textContent = p.name;
    count += interval;
    if (count >= duration) {
      clearInterval(spin);
      currentPlayerIndex = idx;
      renderPlayerTags();
      updateCurrentPlayer();
      setTimeout(() => { overlay.style.display = 'none'; }, 600);
    }
  }, interval);
}

function updateScoreboard() {
  const board = document.getElementById('scoreBoard');
  const list = document.getElementById('scoreList');
  if (!board || !list) return;
  if (players.length === 0) { board.style.display = 'none'; return; }
  board.style.display = 'block';
  list.innerHTML = '';
  players.forEach(p => {
    const item = document.createElement('div');
    item.className = 'score-item';
    item.innerHTML = `
      <span>${p.emoji} ${p.name}</span>
      <div style="display:flex;gap:1rem;align-items:center">
        <span><span class="score-label">Truths </span><span class="score-num">${p.truths}</span></span>
        <span><span class="score-label">Dares </span><span class="score-num">${p.dares}</span></span>
      </div>`;
    list.appendChild(item);
  });
}

function resetGame() {
  players.forEach(p => { p.truths = 0; p.dares = 0; });
  usedTruths.clear(); usedDares.clear();
  currentPlayerIndex = 0;
  document.getElementById('questionCard').style.display = 'none';
  document.getElementById('spinSection').style.display = 'block';
  renderPlayerTags();
  updateCurrentPlayer();
  updateScoreboard();
}

function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

// ============================================
// CONFETTI
// ============================================
function spawnConfetti(count=40) {
  const cont = document.getElementById('confetti');
  if (!cont) return;
  const colors = ['#FFE66D','#FF6B9D','#4ECDC4','#A78BFA','#6BCB77','#FF9A3C','#45B7D1'];
  for (let i=0; i<count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.cssText = `
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${6+Math.random()*8}px;
      height:${6+Math.random()*8}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      animation-duration:${1.5+Math.random()*2}s;
      animation-delay:${Math.random()*0.5}s;
    `;
    cont.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

// ============================================
// UTILITIES
// ============================================
function shake(el) {
  if (!el) return;
  el.style.animation = 'none';
  el.style.borderColor = '#FF4757';
  setTimeout(() => { el.style.borderColor = ''; }, 600);
}

function wiggle(el) {
  if (!el) return;
  el.style.transform = 'scale(1.05)';
  setTimeout(() => { el.style.transform = ''; }, 300);
}

function isLight(hex) {
  const r=parseInt(hex.slice(1,3),16);
  const g=parseInt(hex.slice(3,5),16);
  const b=parseInt(hex.slice(5,7),16);
  return (r*299+g*587+b*114)/1000 > 128;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
