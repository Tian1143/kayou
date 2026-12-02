const boxData = [
  { name: 'Pinkie Pie', file: 'pinkie-pie-box.png', cards: [
    { file: 'SD01C-C-001.webp', name: 'Pinkie Pie', code: 'SD01C-C01', type: 'Character Card' },
    { file: 'SD01C-C-002.webp', name: 'Pinkie Pie', code: 'SD01C-C02', type: 'Character Card' },
    { file: 'SD01-U-003.webp', name: 'Pinkie Pie', code: 'SD01-U03', type: 'Character Card' },
    { file: 'SD01-ER-003.webp', name: 'Sugarcube Corner', code: 'SD01-ER03', type: 'Scene / Background Card' },
    { file: 'SD01-SPR-007.webp', name: 'Funny Glasses', code: 'SD01-SPR07', type: 'Item Card' },
  ] },
  { name: 'Applejack', file: 'applejack-box.png', cards: [
    { file: 'SD01D-C-001.webp', name: 'Applejack', code: 'SD01D-C01', type: 'Character Card' },
    { file: 'SD01D-C-002.webp', name: 'Applejack', code: 'SD01D-C02', type: 'Character Card' },
    { file: 'SD01-U-004.webp', name: 'Applejack', code: 'SD01-U04', type: 'Character Card' },
    { file: 'SD01-ER-004.webp', name: 'Sweet Apple Acres', code: 'SD01-ER04', type: 'Scene / Background Card' },
    { file: 'SD01D-SPR-001.webp', name: 'Dye Advertisement', code: 'SD01D-SPR01', type: 'Event Card' },
  ] },
  { name: 'Fluttershy', file: 'fluttershy-box.png', cards: [
    { file: 'SD01B-C-001.webp', name: 'Fluttershy', code: 'SD01B-C01', type: 'Character Card' },
    { file: 'SD01B-C-002.webp', name: 'Fluttershy', code: 'SD01B-C02', type: 'Character Card' },
    { file: 'SD01-U-002.webp', name: 'Fluttershy', code: 'SD01-U02', type: 'Character Card' },
    { file: 'SD01-ER-002.webp', name: "Fluttershy's Cottage", code: 'SD01-ER02', type: 'Scene / Background Card' },
    { file: 'SD01B-SPR-001.webp', name: 'Aid for Moving Frogs Out', code: 'SD01B-SPR01', type: 'Event Card' },
  ] },
  { name: 'Rainbow Dash', file: 'rainbow-dash-box.png', cards: [
    { file: 'SD01E-C-001.webp', name: 'Rainbow Dash', code: 'SD01E-C01', type: 'Character Card' },
    { file: 'SD01E-C-002.webp', name: 'Rainbow Dash', code: 'SD01E-C02', type: 'Character Card' },
    { file: 'SD01-U-005.webp', name: 'Rainbow Dash', code: 'SD01-U05', type: 'Character Card' },
    { file: 'SD01-ER-005.webp', name: 'Cloudominium', code: 'SD01-ER05', type: 'Scene / Background Card' },
    { file: 'SD01E-SPR-001.webp', name: 'Hoofshake Buzzer!', code: 'SD01E-SPR01', type: 'Event Card' },
  ] },
  { name: 'Rarity', file: 'rarity-box.png', cards: [
    { file: 'SD01F-C-001.webp', name: 'Rarity', code: 'SD01F-C01', type: 'Character Card' },
    { file: 'SD01F-C-002.webp', name: 'Rarity', code: 'SD01F-C02', type: 'Character Card' },
    { file: 'SD01-U-006.webp', name: 'Rarity', code: 'SD01-U06', type: 'Character Card' },
    { file: 'SD01-ER-006.webp', name: 'Carousel Boutique', code: 'SD01-ER06', type: 'Scene / Background Card' },
    { file: 'SD01F-SPR-001.webp', name: 'Tailor-made', code: 'SD01F-SPR01', type: 'Event Card' },
  ] },
  { name: 'Twilight Sparkle', file: 'twilight-sparkle-box.png', cards: [
    { file: 'SD01A-C-001.webp', name: 'Twilight Sparkle', code: 'SD01A-C01', type: 'Character Card' },
    { file: 'SD01A-C-002.webp', name: 'Twilight Sparkle', code: 'SD01A-C02', type: 'Character Card' },
    { file: 'SD01-U-001.webp', name: 'Twilight Sparkle', code: 'SD01-U01', type: 'Character Card' },
    { file: 'golden-oak-library.webp', name: 'Golden Oak Library', code: 'SD01-ER01', type: 'Scene / Background Card' },
    { file: 'SD01A-SPR-001.webp', name: 'Field Reference', code: 'SD01A-SPR01', type: 'Event Card' },
  ] },
];
const boxAsset = (file) => `assets/pony-boxes/${file}`;
const cardAsset = (file) => `assets/cards/${file}`;
const boxGrid = document.querySelector('#box-grid');

function buildBox(box) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'box-tile';
  tile.setAttribute('aria-label', `Open the ${box.name} box`);
  tile.innerHTML = `<img src="${boxAsset(box.file)}" alt="" loading="lazy"><strong>${box.name}</strong>`;
  tile.addEventListener('click', () => openBox(box));
  return tile;
}

boxData.forEach((box) => {
  if (boxGrid) boxGrid.append(buildBox(box));
});

const boxDialog = document.querySelector('#box-open-dialog');
const openingBoxImage = document.querySelector('#opening-box-image');
const revealedCardStack = document.querySelector('#revealed-card-stack');
const cardDetailDialog = document.querySelector('#card-detail-dialog');
const cardSlideStatus = document.querySelector('#card-slide-status');
let activeCardIndex = 0;
let openingTimer;
function updateCardSlideStatus() {
  if (!revealedCardStack) return;
  const cards = [...revealedCardStack.querySelectorAll('.stack-card')];
  if (!cards.length) return;
  const center = revealedCardStack.scrollLeft + revealedCardStack.clientWidth / 2;
  activeCardIndex = cards.reduce((closest, card, index) => {
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    return Math.abs(cardCenter - center) < Math.abs(cards[closest].offsetLeft + cards[closest].offsetWidth / 2 - center) ? index : closest;
  }, 0);
  if (cardSlideStatus) cardSlideStatus.textContent = `${activeCardIndex + 1} / ${cards.length}`;
  document.querySelector('[data-card-slide="-1"]').disabled = activeCardIndex === 0;
  document.querySelector('[data-card-slide="1"]').disabled = activeCardIndex === cards.length - 1;
}
document.querySelectorAll('[data-card-slide]').forEach((button) => {
  button.addEventListener('click', () => {
    const cards = [...revealedCardStack.querySelectorAll('.stack-card')];
    if (!cards.length) return;
    const nextIndex = Math.max(0, Math.min(cards.length - 1, activeCardIndex + Number(button.dataset.cardSlide)));
    revealedCardStack.scrollTo({ left: cards[nextIndex].offsetLeft, behavior: 'smooth' });
    activeCardIndex = nextIndex;
    if (cardSlideStatus) cardSlideStatus.textContent = `${nextIndex + 1} / ${cards.length}`;
  });
});
revealedCardStack.addEventListener('scroll', () => requestAnimationFrame(updateCardSlideStatus), { passive: true });
function openCardDetail(box, cardData) {
  const character = box?.name || cardData.character || '—';
  const image = document.querySelector('#detail-card-image');
  image.src = cardAsset(cardData.file);
  image.alt = `${cardData.name} — ${cardData.type}`;
  document.querySelector('#detail-card-title').textContent = cardData.name;
  document.querySelector('#detail-card-code').textContent = cardData.code;
  document.querySelector('#detail-card-type').textContent = cardData.type;
  document.querySelector('#detail-pony-name').textContent = character;
  document.querySelector('#detail-card-type-copy').textContent = cardData.type;
  document.querySelector('#detail-pony-copy').textContent = character;
  document.querySelector('#detail-character-fact').hidden = character === '—';
  cardDetailDialog.showModal();
}
function openBox(box) {
  if (!boxDialog) return;
  clearTimeout(openingTimer);
  openingBoxImage.src = boxAsset(box.file);
  openingBoxImage.alt = `${box.name} card game box`;
  revealedCardStack.setAttribute('aria-label', `${box.name} cards`);
  revealedCardStack.replaceChildren(...box.cards.map((cardData, index) => {
    const cardButton = document.createElement('button');
    cardButton.type = 'button';
    cardButton.className = `stack-card stack-card-${index + 1}`;
    cardButton.setAttribute('aria-label', `${cardData.name}, ${cardData.type}`);
    cardButton.setAttribute('aria-pressed', 'false');
    cardButton.innerHTML = `<img src="${cardAsset(cardData.file)}" alt="" loading="lazy" draggable="false">`;
    cardButton.addEventListener('click', () => {
      openCardDetail(box, cardData);
    });
    return cardButton;
  }));
  activeCardIndex = 0;
  if (cardSlideStatus) cardSlideStatus.textContent = `1 / ${box.cards.length}`;
  document.querySelector('[data-card-slide="-1"]').disabled = true;
  document.querySelector('[data-card-slide="1"]').disabled = box.cards.length <= 1;
  revealedCardStack.scrollLeft = 0;
  boxDialog.classList.remove('is-opening', 'is-revealed');
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const deviceMinSide = Math.min(window.screen.width, window.screen.height);
  const isPhoneScreen = isCoarsePointer
    ? deviceMinSide <= 600
    : window.matchMedia('(max-width: 600px)').matches;
  const isTabletScreen = isCoarsePointer && deviceMinSide > 600;
  boxDialog.classList.toggle('is-mobile-layout', isPhoneScreen);
  boxDialog.classList.toggle('is-tablet-layout', isTabletScreen);
  boxDialog.showModal();
  void boxDialog.offsetWidth;
  boxDialog.classList.add('is-opening');
  openingTimer = setTimeout(() => {
    boxDialog.classList.remove('is-opening');
    boxDialog.classList.add('is-revealed');
  }, 920);
}
function closeBoxDialog() {
  clearTimeout(openingTimer);
  boxDialog.close();
}
boxDialog.querySelector('.dialog-close').addEventListener('click', closeBoxDialog);
boxDialog.querySelector('[data-close-opening]').addEventListener('click', () => {
  closeBoxDialog();
  location.hash = 'card-collection';
});
boxDialog.addEventListener('click', (event) => {
  if (event.target === boxDialog) closeBoxDialog();
});
boxDialog.addEventListener('close', () => boxDialog.classList.remove('is-opening', 'is-revealed'));
cardDetailDialog.querySelector('.dialog-close').addEventListener('click', () => cardDetailDialog.close());
cardDetailDialog.addEventListener('click', (event) => {
  if (event.target === cardDetailDialog) cardDetailDialog.close();
});

document.querySelectorAll('[data-carousel-direction]').forEach((button) => {
  button.addEventListener('click', () => {
    const tile = boxGrid?.querySelector('.box-tile');
    if (!tile) return;
    const gap = parseFloat(getComputedStyle(boxGrid).columnGap) || 0;
    const direction = Number(button.dataset.carouselDirection);
    boxGrid.scrollBy({ left: direction * (tile.getBoundingClientRect().width + gap), behavior: 'smooth' });
  });
});

const nav = document.querySelector('#primary-nav');
const menuToggle = document.querySelector('.menu-toggle');
const howToPlayDropdown = document.querySelector('.nav-dropdown');
const howToPlayToggle = document.querySelector('.nav-dropdown-toggle');
const toast = document.querySelector('#toast');
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('is-open', open);
});
howToPlayToggle.addEventListener('click', () => {
  if (window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)').matches) return;
  const open = howToPlayToggle.getAttribute('aria-expanded') !== 'true';
  howToPlayToggle.setAttribute('aria-expanded', String(open));
  howToPlayDropdown.classList.toggle('is-open', open);
});
howToPlayDropdown.addEventListener('pointerenter', () => {
  if (!window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)').matches) return;
  howToPlayToggle.setAttribute('aria-expanded', 'true');
});
howToPlayDropdown.addEventListener('pointerleave', () => {
  if (!window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)').matches) return;
  howToPlayToggle.setAttribute('aria-expanded', 'false');
  howToPlayDropdown.classList.remove('is-open');
});
document.addEventListener('click', (event) => {
  if (!howToPlayDropdown.contains(event.target)) {
    howToPlayToggle.setAttribute('aria-expanded', 'false');
    howToPlayDropdown.classList.remove('is-open');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    howToPlayToggle.setAttribute('aria-expanded', 'false');
    howToPlayDropdown.classList.remove('is-open');
  }
});
function routeFromHash() {
  const route = location.hash.slice(1) || 'main';
  const view = ['how-to-play', 'card-collection', 'community'].includes(route) ? route : 'main';
  document.querySelectorAll('.page-view').forEach((section) => {
    section.hidden = section.dataset.view !== view;
  });
  document.querySelectorAll('.primary-nav [data-route]').forEach((link) => {
    if (link.dataset.route === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  nav.classList.remove('is-open');
  howToPlayDropdown.classList.remove('is-open');
  howToPlayToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-expanded', 'false');
  if (route === 'boxes') setTimeout(() => document.getElementById('boxes')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.addEventListener('hashchange', routeFromHash);
routeFromHash();

const collectionGrid = document.querySelector('#card-collection-grid');
const collectionCount = document.querySelector('#collection-count');
const cardSearch = document.querySelector('#card-search');
const cardTypeFilters = document.querySelector('#card-type-filters');
const knownCards = new Map(boxData.flatMap((box) => box.cards.map((card) => [card.file, { ...card, character: box.name }])));
const standaloneNames = new Map([
  ['pinkie-pie.webp', 'Pinkie Pie'], ['applejack.webp', 'Applejack'], ['fluttershy.webp', 'Fluttershy'],
  ['rainbow-dash.webp', 'Rainbow Dash'], ['rarity.webp', 'Rarity'], ['twilight-sparkle.webp', 'Twilight Sparkle'],
  ['golden-oak-library.webp', 'Golden Oak Library'],
]);
function cardTypeFromFile(file) {
  if (/(^|-)x?ER-/.test(file)) return 'Scene / Background Card';
  const special = file.match(/SPR-(\d+)/);
  if (special) return Number(special[1]) >= 7 ? 'Item Card' : 'Event Card';
  if (/(^|-)C-\d+/.test(file) || /-U-\d+/.test(file) || /-(CR|GR|RR|SR|xRR)-/.test(file)) return 'Character Card';
  return 'Other Card';
}
function catalogCard(file) {
  const known = knownCards.get(file);
  if (known) return { ...known, search: `${known.name} ${known.code} ${known.type}` };
  const code = file.replace(/\.webp$/i, '');
  const name = standaloneNames.get(file) || code;
  const type = cardTypeFromFile(file);
  return { file, name, code, type, search: `${name} ${code} ${type}` };
}
const catalogCards = (window.cardCatalogFiles || []).map(catalogCard);
const filterTypes = ['All cards', 'Character Card', 'Scene / Background Card', 'Event Card', 'Item Card', 'Other Card'];
let selectedCardType = 'All cards';
function renderCollectionFilters() {
  if (!cardTypeFilters) return;
  cardTypeFilters.replaceChildren(...filterTypes.map((type) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'collection-filter';
    button.textContent = type;
    button.setAttribute('aria-pressed', String(selectedCardType === type));
    button.addEventListener('click', () => { selectedCardType = type; renderCollectionFilters(); renderCollectionCards(); });
    return button;
  }));
}
function renderCollectionCards() {
  if (!collectionGrid) return;
  const query = cardSearch?.value.trim().toLocaleLowerCase() || '';
  const filtered = catalogCards.filter((card) => (selectedCardType === 'All cards' || card.type === selectedCardType) && (!query || card.search.toLocaleLowerCase().includes(query)));
  collectionGrid.replaceChildren(...filtered.map((card) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'collection-card';
    button.setAttribute('aria-label', `View ${card.name}, ${card.type}`);
    button.innerHTML = `<img src="${cardAsset(card.file)}" alt="" loading="lazy"><span class="collection-card-name">${card.name}</span><span class="collection-card-type">${card.type}</span><span class="collection-card-code">${card.code}</span>`;
    button.addEventListener('click', () => openCardDetail({ name: card.character || '—' }, card));
    return button;
  }));
  if (collectionCount) collectionCount.textContent = `${filtered.length} cards`;
}
renderCollectionFilters();
renderCollectionCards();
cardSearch?.addEventListener('input', renderCollectionCards);

const communityPostList = document.querySelector('#community-post-list');
const communityComposer = document.querySelector('#community-compose');
let communityFilter = 'All posts';
const communityPosts = [
  { id: 'welcome-table-talk', author: 'MapleSpark', initials: 'MS', category: 'New Players', title: 'What should I focus on in my first game?', body: 'I have the cards laid out and I’m learning how each area works. Any beginner tip that made the rules click for you?', age: 'Example post', likes: 18, replyCount: 4, reply: 'Start with one clear goal: learn the flow from your hand to the Adventure Area. The tutorial is great for that.', liked: false },
  { id: 'pinkie-deck-ideas', author: 'PartyPlanner', initials: 'PP', category: 'Deck Ideas', title: 'Building around Pinkie Pie — what would you pair with her?', body: 'I’m trying a light, playful deck and looking for character or item combinations that keep the turns moving.', age: 'Example post', likes: 12, replyCount: 6, reply: 'Gummy is a fun pairing to explore. I would also leave room for a few flexible support cards.', liked: false },
  { id: 'favorite-alt-art', author: 'CloudChaser', initials: 'CC', category: 'Card Talk', title: 'Which card art makes you stop and look twice?', body: 'The forest Twilight art is my current favorite. The colors feel like a whole little scene from the show.', age: 'Example post', likes: 27, replyCount: 9, reply: 'That one is lovely. The foil Pinkie cards have so much energy too.', liked: false },
  { id: 'game-night-first', author: 'AppleBloomFan', initials: 'AB', category: 'Game Night', title: 'A simple setup for a first game night', body: 'We are teaching two new players this weekend. I’m planning to keep the first round relaxed and explain one area at a time.', age: 'Example post', likes: 9, replyCount: 3, reply: 'That sounds perfect. Let everyone choose a favorite character before you start.', liked: false },
  { id: 'scene-card-question', author: 'StarryMane', initials: 'SM', category: 'New Players', title: 'When do you tap Scene Cards?', body: 'I understand they pay Force of Harmony, but I’m still figuring out when they tap and reset during a turn.', age: 'Example post', likes: 14, replyCount: 5, reply: 'They stay face up in the Scene Area. Tap the required number to pay a card’s cost; they reset at the start of your next turn.', liked: false }
];
function renderCommunityPosts() {
  if (!communityPostList) return;
  const visiblePosts = communityPosts.filter((post) => communityFilter === 'All posts' || post.category === communityFilter);
  communityPostList.replaceChildren(...visiblePosts.map((post) => {
    const article = document.createElement('article');
    article.className = 'community-post-card';
    const header = document.createElement('div');
    header.className = 'community-post-header';
    const authorGroup = document.createElement('div');
    authorGroup.className = 'community-post-author';
    const avatar = document.createElement('span');
    avatar.className = 'community-post-avatar';
    avatar.textContent = post.initials;
    const authorCopy = document.createElement('span');
    authorCopy.className = 'community-post-author-copy';
    const author = document.createElement('strong');
    author.textContent = post.author;
    const age = document.createElement('small');
    age.textContent = post.age;
    authorCopy.append(author, age);
    authorGroup.append(avatar, authorCopy);
    const category = document.createElement('span');
    category.className = 'community-post-category';
    category.textContent = post.category;
    header.append(authorGroup, category);
    const title = document.createElement('h3');
    title.textContent = post.title;
    const body = document.createElement('p');
    body.textContent = post.body;
    const actions = document.createElement('div');
    actions.className = 'community-post-actions';
    const like = document.createElement('button');
    like.className = 'community-post-action community-like-button';
    like.type = 'button';
    like.setAttribute('aria-pressed', String(post.liked));
    like.innerHTML = `<span aria-hidden="true">${post.liked ? '♥' : '♡'}</span> Like <span>${post.likes}</span>`;
    like.addEventListener('click', () => { post.likes += post.liked ? -1 : 1; post.liked = !post.liked; renderCommunityPosts(); });
    const replies = document.createElement('button');
    replies.className = 'community-post-action';
    replies.type = 'button';
    replies.setAttribute('aria-expanded', String(Boolean(post.showReply)));
    replies.textContent = `${post.showReply ? 'Hide' : 'View'} conversation · ${post.replyCount}`;
    replies.addEventListener('click', () => { post.showReply = !post.showReply; renderCommunityPosts(); });
    actions.append(like, replies);
    article.append(header, title, body, actions);
    if (post.showReply) {
      const reply = document.createElement('div');
      reply.className = 'community-reply-preview';
      const label = document.createElement('strong');
      label.textContent = 'Sample reply';
      const copy = document.createElement('p');
      copy.textContent = post.reply || 'Thanks for starting the conversation!';
      reply.append(label, copy);
      article.append(reply);
    }
    return article;
  }));
}
function setCommunityComposer(open, { prompt = '' } = {}) {
  if (!communityComposer) return;
  communityComposer.hidden = !open;
  document.querySelector('#community-compose-toggle').setAttribute('aria-expanded', String(open));
  if (prompt) document.querySelector('#community-post-body').value = prompt;
  if (open) document.querySelector('#community-post-title').focus();
}
document.querySelectorAll('[data-community-filter]').forEach((button) => button.addEventListener('click', () => {
  communityFilter = button.dataset.communityFilter;
  document.querySelectorAll('[data-community-filter]').forEach((filterButton) => {
    const selected = filterButton === button;
    filterButton.classList.toggle('is-selected', selected);
    filterButton.setAttribute('aria-pressed', String(selected));
  });
  renderCommunityPosts();
}));
document.querySelector('#community-compose-toggle')?.addEventListener('click', () => setCommunityComposer(communityComposer.hidden));
document.querySelector('#community-compose-close')?.addEventListener('click', () => setCommunityComposer(false));
document.querySelectorAll('[data-community-prompt]').forEach((button) => button.addEventListener('click', () => setCommunityComposer(true, { prompt: button.dataset.communityPrompt })));
communityComposer?.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.querySelector('#community-post-title').value.trim();
  const body = document.querySelector('#community-post-body').value.trim();
  const category = document.querySelector('#community-post-category').value;
  if (!title || !body) return;
  communityPosts.unshift({ id: `local-${Date.now()}`, author: 'You', initials: 'YO', category, title, body, age: 'Local preview', likes: 0, replyCount: 0, reply: '', liked: false });
  communityFilter = 'All posts';
  document.querySelectorAll('[data-community-filter]').forEach((button) => {
    const selected = button.dataset.communityFilter === communityFilter;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  communityComposer.reset();
  setCommunityComposer(false);
  renderCommunityPosts();
});
renderCommunityPosts();

const zoneGuides = {
  'opponent-adventure': { title: 'Opponent Adventure Area', mode: 'play', card: 'assets/cards/SD01E-C-001.webp', type: 'CHARACTER CARD', alt: 'Rainbow Dash Character Card', description: 'Resolve Contact lanes from left to right. If your Character faces an empty opposing lane, you may interfere with the Plan Card on that Story.' },
  'main-character': { title: 'Main Character Card', mode: 'prepare', card: 'assets/cards/SD01-RR-001.webp', type: 'MAIN CHARACTER CARD', alt: 'Twilight Sparkle Main Character Card', description: 'This is the Main Character Card. It represents the player you control and belongs in the top character spot.' },
  'story-cards': { title: 'Story Cards', mode: 'prepare', card: 'assets/cards/SD01A-C-006.webp', type: 'STORY CARD', alt: 'Story Card: Consulting the Guide', description: 'These are the Story Cards. They tell our friendship stories. The first player to move through a whole story wins the game. During Contact, an open story lane can let your Main Character advance and resolve the Story Card effect.' },
  'plan-cards': { title: 'Plan Cards', mode: 'prepare', card: 'assets/cards/card-back-main.png', type: 'FACE-DOWN PLAN CARDS', alt: 'Face-down Plan Card', description: 'Draw four cards from the Main Deck and place one face down on each Story Card. During Contact, an open opposing lane may let you interfere with a Plan Card: reveal it, resolve its Pre-plan effect if it has one, then move it to your hand.' },
  'retirement': { title: 'Retirement Area', mode: 'play', card: '', type: 'RETIREMENT AREA', alt: '', description: 'Characters that lose Contact move here. Event Cards move here after their effects resolve.' },
  'scene-deck': { title: 'Scene Deck', mode: 'prepare', card: 'assets/cards/card-back-scene.png', type: 'SCENE DECK', alt: 'Scene Deck card back', description: 'These are the Scene Cards. They represent scenes from our lives and provide Force of Harmony and Inspiration.' },
  'scene-area': { title: 'Scene Area', mode: 'prepare', card: 'assets/cards/card-back-scene.png', type: 'FACE-DOWN STARTING SCENE', alt: 'Face-down starting Scene Card', description: 'Keep the starting Scene Card face down during Prepare and when Play begins.' },
  'main-deck': { title: 'Main Deck', mode: 'prepare', card: 'assets/cards/card-back-main.png', type: 'MAIN DECK', alt: 'Main Deck card back', description: 'Shuffle the rest of your cards and place them face down here. Draw five cards to begin.' },
  'adventure': { title: 'Your Adventure Area', mode: 'play', card: 'assets/cards/SD01C-C-001.webp', type: 'CHARACTER CARD', alt: 'Pinkie Pie Character Card', description: 'Play Character Cards here. During Contact, each Character faces an opposing Character in the same lane.' },
  'hand': { title: 'Your Hand', mode: 'play', card: 'assets/cards/SD01A-C-004.webp', type: 'CHARACTER CARD · COST 1', alt: 'Spike Character Card', description: 'Choose a card from your hand. Check its Force of Harmony cost at the top left, then tap that many Scene Cards to play it.' }
};
const modeStartZone = { prepare: 'main-character', play: 'hand' };
const setupSteps = [
  { zone: 'main-character', label: 'Confirm Main Character', instruction: 'The Main Character Card is placed in its top spot. It represents the player you control.' },
  { zone: 'story-cards', label: 'Place Story Cards', instruction: 'Place the four Story Cards in the Story Area. Completing a whole story wins the game.' },
  { zone: 'scene-deck', label: 'Place Scene Deck', instruction: 'Place the Scene Deck face down. The first Scene Card is ready face down in the Scene Area.' },
  { zone: 'scene-area', label: 'Place Starting Scene', instruction: 'Confirm the starting Scene Card in the Scene Area. Keep it face down during Prepare and when Play begins.' },
  { zone: 'main-deck', label: 'Shuffle Main Deck', instruction: 'Shuffle the rest of your cards and place them face down in the Main Deck area.' },
  { zone: 'hand', label: 'Draw 5 Cards', instruction: 'Draw five cards from the top of the Main Deck.' },
  { zone: 'plan-cards', label: 'Place 4 Plan Cards', instruction: 'Draw four cards from the Main Deck and place one face down on each Story Card.' }
];
const contactSteps = [
  { id: 'plans', zone: 'plan-cards', label: 'Check the Plan', title: 'Interfere with a Plan', description: 'Resolve lanes from left to right and skip lanes with no Characters. If your Character faces an empty opposing lane, you may interfere with the opponent’s Plan: reveal it, resolve its Pre-plan effect, then return it to its owner’s hand.' },
  { id: 'compare', zone: 'adventure', label: 'Compare Characters', title: 'Compare Inspiration', description: 'When both players have a Character in a lane, compare Inspiration. The lower Character moves to Retirement; if they are tied, both move there.' },
  { id: 'boost', zone: 'scene-area', label: 'Inspiration Boost', title: 'Boost Inspiration', description: 'Before resolving a Contact, you may tap a Scene Card to boost a Character’s Inspiration. Once tapped, it stays tapped until your next turn, but still provides Force of Harmony.', optional: true },
  { id: 'story', zone: 'story-cards', label: 'Advance the Story', title: 'Advance the Story', description: 'If the opposing lane has no Character and no Plan blocking it, advance your Main Character to the next Story and resolve that Story’s effect.' }
];
const playTutorialSteps = [
  { id: 'select-spike', zone: 'hand', cardName: 'Spike', title: 'Choose One Card', description: 'Select Spike from your hand. We will use this card to walk through paying a cost and placing a Character.' },
  { id: 'pay-spike', zone: 'scene-area', cardName: 'Spike', cost: 1, title: 'Pay the Cost', description: 'Spike costs 1 Force of Harmony. Tap one Scene Card to pay.' },
  { id: 'place-spike', zone: 'adventure', title: 'Place Spike', description: 'The selected card moves into your Adventure Area. Characters stay here and take part in Contact.' },
  { id: 'next-turn', zone: 'main-deck', title: 'Next Turn', description: 'For this tutorial, click the Main Deck to preview the next turn. All tapped cards reset at the start of the turn.' },
  { id: 'add-scene-turn-two', zone: 'scene-deck', title: 'Add a Scene Card', description: 'Draw one card from the Scene Deck and place it in the Scene Area.' },
  { id: 'select-pinkie', zone: 'hand', cardName: 'Pinkie Pie', title: 'Choose a Second Card', description: 'Select Pinkie Pie from your hand. The first Character remains in your Adventure Area.' },
  { id: 'pay-pinkie', zone: 'scene-area', cardName: 'Pinkie Pie', cost: 2, title: 'Pay Two', description: 'Pinkie Pie costs 2 Force of Harmony. Tap two Scene Cards to pay.' },
  { id: 'place-pinkie', zone: 'adventure', title: 'Place Pinkie Pie', description: 'Pinkie Pie moves into the next open Adventure slot beside Spike.' },
  { id: 'flip-scene', zone: 'scene-area', title: 'Scene Cards in Play', description: 'The starting Scene Card stays face down when Play begins. Tapping a Scene Card marks it as used for costs or effects; tapped cards reset at the next turn.', screenshot: 'assets/tutorial/scene-card-flip.png' },
  { id: 'character-play-guide', zone: 'story-cards', title: 'Cards and Contact', description: 'Characters and plans meet in the Contact phase. Resolve the lanes and effects in order.', screenshot: 'assets/tutorial/character-play.png' },
  { id: 'force-guide', zone: 'retirement', title: 'Force of Harmony', description: 'The top-left number is the Force of Harmony cost. Tap that many Scene Cards to play a card.', screenshot: 'assets/tutorial/force-of-harmony.png' }
];
let currentMode = 'prepare';
let setupStep = 0;
const completedTourZones = new Set();
let turnNumber = 0;
let turnIsActive = false;
let playPhase = 'waiting';
let contactStep = 0;
let playTutorialStep = 0;
let selectedTutorialCard = null;
let lastPlayedTutorialCard = null;
let tutorialDrawPending = false;
let tutorialPaymentCount = 0;
let storyProgress = 0;
let cardsInHand = [];
let drawCardIndex = 0;
let selectedHandCard = null;
const paymentSceneCards = new Set();
let mainDeckCount = 50;
let sceneDeckCount = 15;
function setLesson(zoneName, showPopup = true) {
  const guide = zoneName === 'scene-area' && currentMode === 'play'
    ? { ...zoneGuides[zoneName], mode: 'play', card: 'assets/cards/card-back-scene.png', type: 'SCENE CARD', alt: 'Scene Card back', description: 'Scene Cards provide Force of Harmony. Tap the required number to pay for a card.' }
    : zoneGuides[zoneName];
  if (!guide) return;
  document.querySelector('.coach-panel').hidden = !showPopup;
  const popup = document.querySelector('.coach-popup');
  const media = document.querySelector('.lesson-card-media');
  popup.classList.remove('has-tutorial-screenshot', 'no-card-image');
  document.querySelector('#lesson-card-image').classList.remove('tutorial-screenshot');
  document.querySelector('.coach-panel').dataset.mode = guide.mode;
  const preview = document.querySelector('#lesson-card-image');
  media.hidden = !guide.card;
  preview.hidden = !guide.card;
  if (guide.card) { preview.src = guide.card; preview.alt = guide.alt; }
  document.querySelector('#lesson-card-type').textContent = guide.type;
  document.querySelector('#coach-title').textContent = guide.title;
  document.querySelector('#coach-description').textContent = guide.description;
  document.querySelector('#coach-phase').textContent = guide.mode.toUpperCase();
}
function updateModeControls() {
  const setupComplete = setupStep >= setupSteps.length;
  const action = document.querySelector('#mode-action');
  document.querySelectorAll('.phase-tab[data-mode]').forEach((tab) => { tab.disabled = tab.dataset.mode === 'play' && !setupComplete; });
  if (currentMode === 'prepare') {
    action.hidden = true;
    document.querySelector('#tutorial-hint-text').textContent = setupComplete ? 'Preparation complete. Click Play to learn the first turn.' : `Click the glowing ${setupSteps[setupStep].label} area.`;
    return;
  }
  action.hidden = true;
  action.disabled = true;
  const step = playTutorialSteps[playTutorialStep];
  const hint = document.querySelector('#tutorial-hint-text');
  if (!step) hint.textContent = 'Play tutorial complete. Select Restart to review the steps.';
  else if (step.cost) hint.textContent = `Play tutorial · ${playTutorialStep + 1} of ${playTutorialSteps.length}: tap ${Math.max(0, step.cost - tutorialPaymentCount)} more Scene Card${step.cost - tutorialPaymentCount === 1 ? '' : 's'} to pay.`;
  else if (step.cardName) hint.textContent = `Play tutorial · ${playTutorialStep + 1} of ${playTutorialSteps.length}: select ${step.cardName} from your hand.`;
  else hint.textContent = `Play tutorial · ${playTutorialStep + 1} of ${playTutorialSteps.length}: click the glowing ${step.title} area.`;
}
function setMode(mode) {
  if (mode === 'play' && setupStep < setupSteps.length) return;
  currentMode = mode;
  if (mode === 'play') {
    playTutorialStep = 0;
    selectedTutorialCard = null;
    lastPlayedTutorialCard = null;
    tutorialDrawPending = false;
    tutorialPaymentCount = 0;
    document.querySelectorAll('.scene-card:not(#initial-scene-card)').forEach((card) => card.remove());
    const initialScene = document.querySelector('#initial-scene-card');
    initialScene.src = 'assets/cards/card-back-scene.png';
    initialScene.alt = 'Face-down starting Scene Card';
    initialScene.classList.remove('is-tapped', 'is-face-up', 'is-revealing');
    document.querySelectorAll('.scene-card.is-tapped,.played-character.is-tapped').forEach((card) => card.classList.remove('is-tapped'));
    document.querySelector('#adventure-slots').innerHTML = '<span class="empty-slot"></span><span class="empty-slot"></span><span class="empty-slot"></span>';
    if (setupStep >= setupSteps.length) renderHand(handCardData);
    document.querySelector('.board-turn').textContent = 'TURN 1';
  }
  const defaults = modeStartZone[mode];
  document.querySelectorAll('.phase-tab[data-mode]').forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  // Switching phases should update the guide context without opening a modal.
  // The board action (or a specific card) opens details when the learner asks for them.
  const playStep = mode === 'play' ? playTutorialSteps[playTutorialStep] : null;
  setLesson(playStep?.zone || defaults, false);
  updateTourHighlights();
  updateModeControls();
}
function updateTourHighlights() {
  const isGuidedPrepare = currentMode === 'prepare' && setupStep < setupSteps.length;
  const promptPlay = currentMode === 'prepare' && setupStep >= setupSteps.length;
  let activeZone = isGuidedPrepare ? setupSteps[setupStep].zone : null;
  if (currentMode === 'play') activeZone = playTutorialSteps[playTutorialStep]?.zone || null;
  document.querySelector('.phase-tab[data-mode="play"]').classList.toggle('tutorial-action-target', promptPlay);
  document.querySelectorAll('.game-board .board-zone[data-zone]').forEach((zone) => {
    zone.classList.remove('tour-active', 'tour-complete', 'tour-locked');
    if (zone.dataset.zone === activeZone) zone.classList.add('tour-active');
    else if (!isGuidedPrepare || completedTourZones.has(zone.dataset.zone)) zone.classList.add('tour-complete');
    else zone.classList.add('tour-locked');
  });
  const tutorialStep = currentMode === 'play' ? playTutorialSteps[playTutorialStep] : null;
  document.querySelectorAll('#hand-cards .hand-card').forEach((card) => {
    const expectedName = tutorialStep?.cardName;
    const isExpected = expectedName && card.dataset.cardName === expectedName;
    const isChosen = selectedTutorialCard && card.dataset.cardName === selectedTutorialCard.name;
    card.classList.toggle('tutorial-card-target', Boolean(isExpected && !isChosen));
    card.classList.toggle('tutorial-card-muted', Boolean(expectedName && !isExpected));
    card.classList.toggle('tutorial-card-chosen', Boolean(isChosen));
  });
}
function showPlayTutorialStep(step) {
  setLesson(step.zone);
  document.querySelector('#coach-title').textContent = step.title;
  document.querySelector('#coach-description').textContent = step.description;
  document.querySelector('#coach-phase').textContent = `PLAY TUTORIAL · ${Math.max(1, playTutorialStep)} / ${playTutorialSteps.length}`;
  const preview = document.querySelector('#lesson-card-image');
  const popup = document.querySelector('.coach-popup');
  const media = document.querySelector('.lesson-card-media');
  const isPaymentStep = Boolean(step.cost);
  popup.classList.toggle('no-card-image', isPaymentStep);
  media.hidden = isPaymentStep;
  preview.hidden = isPaymentStep;
  const playedCard = step.id.startsWith('place-') ? lastPlayedTutorialCard : null;
  if (playedCard) {
    media.hidden = false;
    preview.src = playedCard.src;
    preview.alt = `${playedCard.name} Character Card`;
    preview.hidden = false;
    document.querySelector('#lesson-card-type').textContent = `${playedCard.type.toUpperCase()} · COST ${playedCard.cost}`;
  }
  if (playedCard) popup.classList.remove('no-card-image');
  popup.classList.toggle('has-tutorial-screenshot', Boolean(step.screenshot));
  preview.classList.toggle('tutorial-screenshot', Boolean(step.screenshot));
  if (step.screenshot) {
    media.hidden = false;
    preview.src = step.screenshot;
    preview.alt = `${step.title} tutorial screenshot`;
    preview.hidden = false;
  }
}
function finishPlayTutorialStep({ showPopup = true } = {}) {
  const step = playTutorialSteps[playTutorialStep];
  if (!step) return;
  playTutorialStep += 1;
  tutorialPaymentCount = 0;
  if (showPopup) showPlayTutorialStep(step);
  else document.querySelector('.coach-panel').hidden = true;
  updateModeControls();
  updateTourHighlights();
}
function addTutorialSceneCard() {
  const card = document.createElement('img');
  card.className = 'scene-card board-card-image tutorial-scene-card';
  card.src = 'assets/cards/card-back-scene.png';
  card.alt = 'Face-down Scene Card from the Scene Deck';
  document.querySelector('#scene-slots').append(card);
  bindSceneCard(card);
}
function resetTutorialForNextTurn() {
  document.querySelectorAll('.scene-card.is-tapped,.played-character.is-tapped').forEach((card) => card.classList.remove('is-tapped'));
  document.querySelector('.board-turn').textContent = 'TURN 2';
}
function moveSelectedTutorialCard() {
  if (!selectedTutorialCard) return;
  const targetSlot = document.querySelector('#adventure-slots .empty-slot');
  const source = [...document.querySelectorAll('#hand-cards .hand-card')].find((card) => card.dataset.cardName === selectedTutorialCard.name && card.dataset.cardSrc === selectedTutorialCard.src);
  if (!targetSlot || !source) return;
  const from = source.getBoundingClientRect();
  const to = targetSlot.getBoundingClientRect();
  const flight = source.cloneNode(true);
  flight.className = 'tutorial-card-flight';
  Object.assign(flight.style, { position: 'fixed', left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, margin: '0', zIndex: '2000', pointerEvents: 'none', transformOrigin: 'top left' });
  document.body.append(flight);
  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const scaleX = to.width / from.width;
  const scaleY = to.height / from.height;
  const animation = flight.animate([{ transform: 'translate(0, 0) scale(1)' }, { transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})` }], { duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)' });
  animation.onfinish = () => {
    flight.remove();
    const card = selectedTutorialCard;
    lastPlayedTutorialCard = card;
    const played = document.createElement('img');
    played.className = 'played-character board-card-image';
    played.src = card.src;
    played.alt = `${card.name} Character Card in Your Adventure Area`;
    played.dataset.cardName = card.name;
    if (card.name === 'Spike') played.classList.add('is-tapped');
    targetSlot.replaceWith(played);
    cardsInHand = cardsInHand.filter((held) => held !== card);
    selectedTutorialCard = null;
    renderHand(cardsInHand);
    finishPlayTutorialStep();
  };
}
function advancePlayTutorial() {
  const step = playTutorialSteps[playTutorialStep];
  if (!step) return;
  if (step.id === 'place-spike' || step.id === 'place-pinkie') { moveSelectedTutorialCard(); return; }
  if (step.id === 'next-turn') {
    if (tutorialDrawPending) return;
    tutorialDrawPending = true;
    resetTutorialForNextTurn();
    drawTutorialCardIntoHand(() => {
      tutorialDrawPending = false;
      finishPlayTutorialStep();
    });
    return;
  }
  if (step.id === 'add-scene-turn-two') addTutorialSceneCard();
  finishPlayTutorialStep();
}
function updateDeckCounts() {
  // Keep counts for game logic; deck counts are intentionally not shown on the table.
}
const handCardData = [
  { name: 'Spike', src: 'assets/cards/SD01A-C-004.webp', cost: 1, type: 'Character Card', effect: 'Play this Character in your Adventure Area. This example costs one Force of Harmony.' },
  { name: 'Pinkie Pie', src: 'assets/cards/SD01C-C-001.webp', cost: 2, type: 'Character Card', effect: 'Play this Character in your Adventure Area. At the end of your turn, its effect draws a card if Gummy is there.' },
  { name: 'Gummy', src: 'assets/cards/SD01C-C-005.webp', cost: 1, type: 'Character Card', effect: 'Play this Character in your Adventure Area. Check the printed ability and resolve it at the timing shown.' },
  { name: 'Applejack', src: 'assets/cards/SD01D-C-001.webp', cost: 2, type: 'Character Card', effect: 'Play this Character in your Adventure Area. When it retires, its Farewell effect can draw two cards if you have an untapped Scene Card.' },
  { name: 'Funny Glasses', src: 'assets/cards/SD01-SPR-007.webp', cost: 3, type: 'Item Card', attachTo: 'Pinkie Pie', effect: 'Attach this Item to Pinkie Pie. If the adorned Character retires in Contact, this Item retires too.' }
];
const demoDrawPile = [handCardData[1], handCardData[2], handCardData[3], handCardData[0]];
function renderHand(cards = handCardData) {
  cardsInHand = [...cards];
  const hand = document.querySelector('#hand-cards');
  hand.innerHTML = '';
  cards.forEach((card) => {
    const image = document.createElement('img');
    image.className = 'hand-card';
    image.src = card.src;
    image.alt = `${card.name} ${card.type}, cost ${card.cost}`;
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.dataset.cardName = card.name;
    image.dataset.cardSrc = card.src;
    image.dataset.cardCost = String(card.cost);
    image.setAttribute('aria-label', `Select ${card.name}, ${card.type}, cost ${card.cost}`);
    image.addEventListener('click', (event) => {
      event.stopPropagation();
      const tutorialStep = playTutorialSteps[playTutorialStep];
      if (currentMode === 'play' && tutorialStep?.id?.startsWith('select-')) {
        if (card.name !== tutorialStep.cardName) {
          document.querySelector('#tutorial-hint-text').textContent = `For this example, select ${tutorialStep.cardName}.`;
          return;
        }
        selectedTutorialCard = card;
        updateTourHighlights();
        advancePlayTutorial();
        return;
      }
      if (selectedHandCard === card) {
        paymentSceneCards.forEach((scene) => scene.classList.remove('is-tapped'));
        paymentSceneCards.clear();
        selectedHandCard = null;
        document.querySelectorAll('.hand-card').forEach((node) => node.classList.remove('is-selected'));
        updateModeControls();
        updateTourHighlights();
        return;
      }
      paymentSceneCards.forEach((scene) => scene.classList.remove('is-tapped'));
      paymentSceneCards.clear();
      selectedHandCard = card;
      setLesson('hand');
      const preview = document.querySelector('#lesson-card-image');
      preview.hidden = false;
      preview.src = card.src;
      preview.alt = `${card.name} ${card.type}`;
      document.querySelector('#lesson-card-type').textContent = `${card.type.toUpperCase()} · COST ${card.cost}`;
      document.querySelector('#coach-title').textContent = card.name;
      document.querySelector('#coach-description').textContent = `${card.effect} Cost: ${card.cost} Force of Harmony. Tap ${card.cost} Scene Card${card.cost === 1 ? '' : 's'} to pay.`;
      updateModeControls();
      updateTourHighlights();
      document.querySelectorAll('.hand-card').forEach((node) => node.classList.toggle('is-selected', node === image));
    });
    image.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); image.click(); } });
    hand.append(image);
  });
  if (!cards.length) hand.innerHTML = '<span class="hand-placeholder">Your hand is empty</span>';
}
function drawCards(count) {
  for (let index = 0; index < count && mainDeckCount > 0; index += 1) {
    // Every draw is a distinct hand object, even when the demo pile repeats a card.
    cardsInHand.push({ ...demoDrawPile[drawCardIndex % demoDrawPile.length] });
    drawCardIndex += 1;
    mainDeckCount -= 1;
  }
  renderHand(cardsInHand);
}
function drawTutorialCardIntoHand(onComplete) {
  if (mainDeckCount <= 0) {
    onComplete();
    return;
  }

  const deck = document.querySelector('#main-deck-back');
  const deckRect = deck.getBoundingClientRect();
  const card = { ...demoDrawPile[drawCardIndex % demoDrawPile.length] };
  cardsInHand.push(card);
  drawCardIndex += 1;
  mainDeckCount -= 1;
  renderHand(cardsInHand);

  const hand = document.querySelector('#hand-cards');
  hand.scrollLeft = hand.scrollWidth;
  const target = hand.lastElementChild;
  if (!target || target === deck || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    updateDeckCounts();
    onComplete();
    return;
  }

  target.classList.add('is-arriving');
  const targetRect = target.getBoundingClientRect();
  const flight = deck.cloneNode(true);
  flight.removeAttribute('id');
  flight.className = 'tutorial-card-flight';
  flight.alt = 'Card drawn from the Main Deck';
  Object.assign(flight.style, {
    position: 'fixed', left: `${deckRect.left}px`, top: `${deckRect.top}px`,
    width: `${deckRect.width}px`, height: `${deckRect.height}px`, margin: '0',
    zIndex: '2000', pointerEvents: 'none', transformOrigin: 'top left'
  });
  document.body.append(flight);

  const dx = targetRect.left - deckRect.left;
  const dy = targetRect.top - deckRect.top;
  const scaleX = targetRect.width / deckRect.width;
  const scaleY = targetRect.height / deckRect.height;
  const flightTransform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`;
  const travel = flight.animate(
    [{ transform: 'translate(0, 0) scale(1)' }, { transform: flightTransform }],
    { duration: 560, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'forwards' }
  );
  travel.onfinish = () => {
    flight.src = card.src;
    flight.alt = `${card.name} ${card.type}, drawn into Your Hand`;
    const reveal = flight.animate(
      [{ transform: `${flightTransform} rotateY(88deg)` }, { transform: `${flightTransform} rotateY(0deg)` }],
      { duration: 220, easing: 'ease-out', fill: 'forwards' }
    );
    reveal.onfinish = () => {
      flight.remove();
      target.classList.remove('is-arriving');
      target.classList.add('is-drawn');
      window.setTimeout(() => target.classList.remove('is-drawn'), 450);
      updateDeckCounts();
      onComplete();
    };
  };
}
function addSceneCard() {
  if (sceneDeckCount <= 0) return;
  sceneDeckCount -= 1;
  const card = document.createElement('img');
  card.className = 'scene-card board-card-image';
  card.src = 'assets/cards/card-back-scene.png';
  card.alt = 'Face-down Scene Card';
  card.tabIndex = 0;
  bindSceneCard(card);
  document.querySelector('#scene-slots').append(card);
  updateDeckCounts();
}
function bindSceneCard(card) {
  card.tabIndex = 0;
  card.addEventListener('click', (event) => {
    event.stopPropagation();
    const tutorialStep = playTutorialSteps[playTutorialStep];
    if (currentMode === 'play' && tutorialStep?.id?.startsWith('pay-')) {
      if (card.classList.contains('is-tapped')) {
        document.querySelector('#tutorial-hint-text').textContent = 'That Scene Card is already tapped. Choose another one.';
        return;
      }
      card.classList.add('is-tapped');
      tutorialPaymentCount += 1;
      if (tutorialPaymentCount >= tutorialStep.cost) advancePlayTutorial();
      else updateModeControls();
      updateTourHighlights();
      return;
    }
    if (currentMode === 'play' && tutorialStep?.screenshot && tutorialStep.zone === 'scene-area') {
      advancePlayTutorial();
      return;
    }
    if (currentMode === 'play' && playTutorialSteps[playTutorialStep]?.zone === 'scene-area') {
      advancePlayTutorial();
      return;
    }
    if (currentMode === 'play' && turnIsActive && playPhase === 'main' && selectedHandCard) {
      if (paymentSceneCards.has(card)) {
        paymentSceneCards.delete(card);
        card.classList.remove('is-tapped');
      } else if (!card.classList.contains('is-tapped') && paymentSceneCards.size < selectedHandCard.cost) {
        paymentSceneCards.add(card);
        card.classList.add('is-tapped');
      }
      updateModeControls();
      updateTourHighlights();
      return;
    }
    if (currentMode === 'play' && turnIsActive && playPhase === 'contact' && contactSteps[contactStep]?.id === 'boost') {
      if (card.classList.contains('is-tapped')) {
        document.querySelector('#tutorial-hint-text').textContent = 'This Scene Card is already tapped. Choose an untapped Scene Card or skip the boost.';
        return;
      }
      card.classList.add('is-tapped');
      completeContactStep();
      return;
    }
    setLesson('scene-area');
  });
  card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); card.click(); } });
}
function advanceSetup({ showLesson = true } = {}) {
  const step = setupSteps[setupStep];
  if (!step) { setMode('play'); return; }
  if (setupStep === 1) {
    document.querySelectorAll('.story-card').forEach((card) => { card.hidden = false; });
    document.querySelector('.story-card-placeholder').hidden = true;
  } else if (setupStep === 3) {
    sceneDeckCount -= 1;
  } else if (setupStep === 5) {
    mainDeckCount -= 5;
    renderHand(handCardData);
  } else if (setupStep === 6) {
    mainDeckCount -= 4;
    document.querySelectorAll('.plan-back-slot img').forEach((card) => { card.hidden = false; });
    document.querySelector('.plan-placeholder').hidden = true;
    document.querySelector('#plan-row').classList.add('has-plans');
  }
  setupStep += 1;
  updateDeckCounts();
  if (showLesson) setLesson(step.zone);
  updateTourHighlights();
  updateModeControls();
}
function startTurn() {
  if (!turnIsActive) {
    document.querySelectorAll('.scene-card.is-tapped').forEach((card) => card.classList.remove('is-tapped'));
    paymentSceneCards.clear();
    selectedHandCard = null;
    drawCards(1);
    turnNumber += 1;
    addSceneCard();
    turnIsActive = true;
    playPhase = 'main';
    document.querySelector('.board-turn').textContent = `TURN ${turnNumber}`;
    updateDeckCounts();
    updateModeControls();
    updateTourHighlights();
    return;
  }
  if (playPhase === 'main' && selectedHandCard) { playSelectedCard(); return; }
  if (playPhase === 'main' && turnNumber < 2) { endTurn(); return; }
  if (playPhase === 'main') { beginContact(); return; }
  if (playPhase === 'contact' && contactSteps[contactStep]?.optional) { completeContactStep(); return; }
  if (playPhase === 'contact-done') { endTurn(); return; }
}
function beginContact() {
  playPhase = 'contact';
  contactStep = 0;
  showContactStep();
}
function showContactStep() {
  if (contactStep >= contactSteps.length) {
    playPhase = 'contact-done';
    setLesson('story-cards');
    document.querySelector('#coach-title').textContent = 'Contact Complete';
    document.querySelector('#coach-description').textContent = 'Resolve every lane from left to right. Then end your turn and let the next player begin.';
    document.querySelector('#coach-phase').textContent = 'END OF TURN';
  } else {
    const step = contactSteps[contactStep];
    setLesson(step.zone);
    document.querySelector('#coach-title').textContent = step.title;
    document.querySelector('#coach-description').textContent = step.description;
    document.querySelector('#coach-phase').textContent = `CONTACT · ${contactStep + 1} / ${contactSteps.length}`;
  }
  updateModeControls();
  updateTourHighlights();
}
function completeContactStep() {
  const step = contactSteps[contactStep];
  if (!step) return;
  if (step.id === 'story') {
    storyProgress += 1;
    if (storyProgress >= 4) {
      playPhase = 'won';
      setLesson('story-cards');
      document.querySelector('#coach-title').textContent = 'Story Complete';
      document.querySelector('#coach-description').textContent = 'Your Main Character has reached Story IV. Resolve its effect. You win the game.';
      document.querySelector('#coach-phase').textContent = 'VICTORY';
      updateModeControls();
      updateTourHighlights();
      return;
    }
  }
  contactStep += 1;
  showContactStep();
}
function endTurn() {
  turnIsActive = false;
  playPhase = 'waiting';
  selectedHandCard = null;
  paymentSceneCards.clear();
  updateModeControls();
  updateTourHighlights();
}
function restartGame() {
  currentMode = 'prepare';
  setupStep = 0;
  completedTourZones.clear();
  turnNumber = 0;
  turnIsActive = false;
  playPhase = 'waiting';
  contactStep = 0;
  playTutorialStep = 0;
  selectedTutorialCard = null;
  lastPlayedTutorialCard = null;
  tutorialDrawPending = false;
  tutorialPaymentCount = 0;
  storyProgress = 0;
  drawCardIndex = 0;
  cardsInHand = [];
  selectedHandCard = null;
  paymentSceneCards.clear();
  mainDeckCount = 50;
  sceneDeckCount = 15;
  document.querySelectorAll('.story-card').forEach((card) => { card.hidden = true; });
  document.querySelector('.story-card-placeholder').hidden = false;
  document.querySelectorAll('.plan-back-slot img').forEach((card) => { card.hidden = true; });
  document.querySelector('#plan-row').classList.remove('has-plans');
  document.querySelector('.plan-placeholder').hidden = false;
  document.querySelectorAll('.scene-card:not(#initial-scene-card)').forEach((card) => card.remove());
  const firstScene = document.querySelector('#initial-scene-card');
  firstScene.src = 'assets/cards/card-back-scene.png';
  firstScene.alt = 'Face-down starting Scene Card';
  firstScene.classList.remove('is-tapped', 'is-face-up', 'is-revealing');
  const adventure = document.querySelector('#adventure-slots');
  adventure.innerHTML = '<span class="empty-slot"></span><span class="empty-slot"></span><span class="empty-slot"></span>';
  document.querySelectorAll('.retire-zone .retired-card').forEach((card) => card.remove());
  document.querySelector('#retirement-empty').hidden = false;
  document.querySelector('#hand-cards').innerHTML = '<span class="hand-placeholder">Draw five cards from the Main Deck</span>';
  document.querySelector('.board-turn').textContent = 'TURN 1';
  setMode('prepare');
  coachPanel.hidden = true;
}
function playSelectedCard() {
  if (!selectedHandCard) return;
  if (paymentSceneCards.size < selectedHandCard.cost) {
    document.querySelector('#tutorial-hint-text').textContent = `Tap ${selectedHandCard.cost - paymentSceneCards.size} more Scene Card${selectedHandCard.cost - paymentSceneCards.size === 1 ? '' : 's'} to pay.`;
    return;
  }
  const card = selectedHandCard;
  const adventure = document.querySelector('#adventure-slots');
  let guideZone = 'adventure';
  if (card.type === 'Character Card') {
    const slot = adventure.querySelector('.empty-slot');
    if (!slot) {
      document.querySelector('#tutorial-hint-text').textContent = 'Your Adventure Area is full. Resolve Contact before playing another Character.';
      return;
    }
    const stack = document.createElement('div');
    stack.className = 'adventure-card-stack';
    const played = document.createElement('img');
    played.className = 'card-placeholder card-face board-card-image played-character';
    played.src = card.src;
    played.alt = `${card.name} Character Card in Adventure Area`;
    played.dataset.cardName = card.name;
    stack.append(played);
    slot.replaceWith(stack);
    if (card.name === 'Pinkie Pie') {
      const matchingItem = cardsInHand.find((held) => held.attachTo === 'Pinkie Pie');
      if (matchingItem) document.querySelector('#coach-description').textContent = `${card.name} is in your Adventure Area. The matching ${matchingItem.name} Item can now be attached here.`;
    }
  } else if (card.type === 'Item Card') {
    const target = [...adventure.querySelectorAll('.played-character')].find((character) => character.dataset.cardName === card.attachTo);
    if (!target) {
      document.querySelector('#tutorial-hint-text').textContent = `${card.name} can only be attached to ${card.attachTo}. Play that Character first.`;
      return;
    }
    const stack = target.closest('.adventure-card-stack');
    const item = document.createElement('img');
    item.className = 'played-item board-card-image';
    item.src = card.src;
    item.alt = `${card.name} Item attached to ${card.attachTo}`;
    stack.append(item);
    document.querySelector('#coach-description').textContent = `${card.effect} The Item is shown beneath its Character.`;
  } else {
    if (card.name === 'Search the Library') drawCards(2);
    const retirement = document.querySelector('.retire-zone');
    const retired = document.createElement('img');
    retired.className = 'retired-card board-card-image';
    retired.src = card.src;
    retired.alt = `${card.name} Event in Retirement Area`;
    retirement.append(retired);
    document.querySelector('#retirement-empty').hidden = true;
    document.querySelector('#coach-description').textContent = `${card.effect} After its effect resolves, the Event moves to Retirement.`;
    guideZone = 'retirement';
  }
  const playedName = card.name;
  cardsInHand = cardsInHand.filter((held) => held !== card);
  renderHand(cardsInHand);
  selectedHandCard = null;
  paymentSceneCards.clear();
  document.querySelectorAll('.hand-card').forEach((node) => node.classList.remove('is-selected'));
  setLesson(guideZone);
  const preview = document.querySelector('#lesson-card-image');
  preview.hidden = false;
  preview.src = card.src;
  preview.alt = `${playedName} ${card.type}`;
  document.querySelector('#lesson-card-type').textContent = `${card.type.toUpperCase()} · COST ${card.cost}`;
  document.querySelector('#coach-title').textContent = card.type === 'Event Card' ? `${playedName} resolves` : playedName;
  document.querySelector('#coach-description').textContent = card.type === 'Event Card'
    ? `${card.effect} After resolving it, move the Event to Retirement.`
    : card.type === 'Item Card'
      ? card.effect
      : `${playedName} was played to your Adventure Area. ${card.effect}`;
  updateModeControls();
  updateTourHighlights();
}
document.querySelectorAll('.phase-tab[data-mode]').forEach((button) => button.addEventListener('click', () => setMode(button.dataset.mode)));
bindSceneCard(document.querySelector('#initial-scene-card'));
const cardReferenceDialog = document.querySelector('#card-reference-dialog');
document.querySelectorAll('[data-open-card-reference]').forEach((button) => button.addEventListener('click', () => {
  if (!cardReferenceDialog.open) cardReferenceDialog.showModal();
  howToPlayToggle.setAttribute('aria-expanded', 'false');
  howToPlayDropdown.classList.remove('is-open');
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
cardReferenceDialog.querySelector('.dialog-close').addEventListener('click', () => cardReferenceDialog.close());
cardReferenceDialog.addEventListener('click', (event) => { if (event.target === cardReferenceDialog) cardReferenceDialog.close(); });
document.querySelector('[data-open-win-condition]').addEventListener('click', () => {
  setLesson('story-cards');
  const popup = document.querySelector('.coach-popup');
  const media = document.querySelector('.lesson-card-media');
  const preview = document.querySelector('#lesson-card-image');
  popup.classList.add('has-tutorial-screenshot');
  preview.classList.add('tutorial-screenshot');
  preview.src = 'assets/tutorial/win-condition-table.png';
  preview.alt = 'Example game table showing Character, Story, Plan, and Scene Cards during play';
  preview.hidden = false;
  media.hidden = false;
  document.querySelector('#lesson-card-type').textContent = 'WIN CONDITION · GAME TABLE';
  document.querySelector('#coach-title').textContent = 'Win Condition';
  document.querySelector('#coach-description').textContent = 'Use up the Plan Cards as your Main Character advances through each Story. Players take turns until one Main Character completes all four Story Cards and wins.';
  document.querySelector('#coach-phase').textContent = 'HOW TO WIN';
});
const coachPanel = document.querySelector('.coach-panel');
document.querySelector('.coach-close').addEventListener('click', () => { coachPanel.hidden = true; });
coachPanel.addEventListener('click', (event) => { if (event.target === coachPanel) coachPanel.hidden = true; });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') coachPanel.hidden = true; });
document.querySelector('#restart-game').addEventListener('click', restartGame);
document.querySelectorAll('.board-zone[data-zone]').forEach((zone) => {
  zone.addEventListener('click', (event) => {
    const zoneName = zone.dataset.zone;
    if (currentMode === 'prepare' && setupStep < setupSteps.length) {
      const nextZone = setupSteps[setupStep].zone;
      if (zoneName !== nextZone) { event.preventDefault(); event.stopImmediatePropagation(); return; }
      completedTourZones.add(zoneName);
      advanceSetup({ showLesson: false });
      setLesson(zoneName);
      updateTourHighlights();
      return;
    }
    if (currentMode === 'play') {
      const step = playTutorialSteps[playTutorialStep];
      if (!step || zoneName !== step.zone) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (step.id.startsWith('select-')) return;
      if (step.id.startsWith('pay-')) {
        const sceneCard = event.target.closest('.scene-card');
        if (!sceneCard) {
          document.querySelector('#tutorial-hint-text').textContent = 'Tap a Scene Card to pay the cost.';
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        if (sceneCard.classList.contains('is-tapped')) {
          document.querySelector('#tutorial-hint-text').textContent = 'That Scene Card is already tapped. Choose another one.';
        } else {
          sceneCard.classList.add('is-tapped');
          tutorialPaymentCount += 1;
          if (tutorialPaymentCount >= step.cost) advancePlayTutorial();
          else updateModeControls();
          updateTourHighlights();
        }
      } else advancePlayTutorial();
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    setLesson(zoneName);
  }, true);
  zone.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && zone.tagName !== 'BUTTON') { event.preventDefault(); zone.click(); }
  });
});
document.querySelector('#mode-action').addEventListener('click', () => {
  if (currentMode === 'prepare') { if (setupStep >= setupSteps.length) setMode('play'); }
  else startTurn();
});
setLesson('main-character', false);
updateTourHighlights();
updateModeControls();



