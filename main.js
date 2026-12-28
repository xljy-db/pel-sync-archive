const timelineEvents = [
  {
    date: '2025-06-16',
    category: 'official',
    sourceType: 'official',
    tag: '同队起点',
    title: '两份官宣，轨迹汇入长沙 TEC',
    description: '13:00，TEC 宣布陈礼根（白小纯）由深圳 WBG 转入；13:33，钟鸿森（33Svan）由成都 AG 转入。这是目前可核的同队起点，并非两人首次相识的日期。',
    sources: [
      { platform: '微博', name: 'TEC · 白小纯转会公告', url: 'https://m.weibo.cn/status/PwMYjfCBt' },
      { platform: '微博', name: 'TEC · 33Svan转会公告', url: 'https://m.weibo.cn/status/PwNbxvy0X' },
    ],
  },
  {
    date: '2025-07-03',
    category: 'official',
    sourceType: 'official',
    tag: '并肩开赛',
    title: '进入同一个夏季赛阵容叙事',
    description: '2025 PEL 夏季赛开赛，官方混剪将 TEC 白小纯等选手与 33Svan 放在同一阵容叙事中。赛场成为两人同队之后最公开的交汇点。',
    sources: [{ platform: '微博', name: 'PEL · 2025夏季赛官方混剪', url: 'https://m.weibo.cn/status/PzoiBABy3' }],
  },
  {
    date: '2025-07-30',
    category: 'live',
    sourceType: 'fan',
    tag: '生日直播',
    title: '生日零点，来自队友的祝福',
    description: '粉丝文字记录 33Svan 生日直播，提到白小纯等俱乐部队友给其发红包。因未找到完整直播原档，本条仅记录公开文字内容，不扩写具体对话。',
    sources: [{ platform: '微博', name: 'IN圈 · 生日直播文字记录', url: 'https://m.weibo.cn/status/PDp1iAx3j' }],
  },
  {
    date: '2025-12-12',
    category: 'official',
    sourceType: 'official',
    tag: '公开活动',
    title: '全球总决赛 OB 小队同场',
    description: 'TEC 公布和平精英全球总决赛 OB 小队，33Svan 与白小纯同为 19:00 场成员，同组还有魏无羡、北斋。',
    sources: [{ platform: '微博', name: 'TEC · 全球总决赛OB小队预告', url: 'https://m.weibo.cn/status/Qi5ck3nXo' }],
  },
  {
    date: '2026-11-01',
    category: 'live',
    sourceType: 'fan',
    tag: '直播切片',
    title: '一句玩笑，被镜头留下来',
    description: '公开切片记录白小纯笑称“我在磕三纯”，33Svan 随即回应。切片发布日不必然等于直播发生日，对话也不作为私人关系的证明。',
    sources: [{ platform: '微博', name: '直播切片 · 33svan对白小纯贴脸开大', url: 'https://m.weibo.cn/detail/5360464629337515' }],
  },
  {
    date: '2026-11-12',
    category: 'daily',
    sourceType: 'official',
    tag: '节目同框',
    title: '《后会友期》第 5 期播出',
    description: '在节目谈到“值得更好的”时，白小纯将“兄弟三三”和老板列为现在已经拥有的更好的人。节目内容可核，除此之外的关系解读不作事实陈述。',
    sources: [
      { platform: '芒果TV', name: '第5期上 · 不知道该怎么相处', url: 'https://www.mgtv.com/b/914227/24718370.html' },
      { platform: '芒果TV', name: '第5期下 · 往前走了一步', url: 'https://www.mgtv.com/b/914227/24789533.html' },
    ],
  },
  {
    date: '2026-11-19',
    category: 'daily',
    sourceType: 'official',
    tag: '同台领奖',
    title: '微博竞燃之夜，共享一束灯光',
    description: '两人共同出席 2026 微博竞燃之夜，并获得“年度竞燃视频传播之星”相关荣誉。公开视频留下同台领奖与互动的片段。',
    sources: [
      { platform: '爱奇艺', name: '2026微博竞燃之夜 · 活动视频', url: 'http://www.iqiyi.com/v_1jox3ad5ckk.html' },
      { platform: '哔哩哔哩', name: '获奖及颁奖片段 · 粉丝剪辑', url: 'https://www.bilibili.com/video/BV1LRs865Ek1' },
    ],
  },
  {
    date: '2026-11-23',
    category: 'live',
    sourceType: 'fan',
    tag: '直播预告',
    title: '今晚十二点，下一棒交给你',
    description: '公开切片记录 33Svan 在直播中预告白小纯将于当晚十二点开播。本条属于博主转发的直播片段，并非正式赛程公告。',
    sources: [{ platform: '新浪', name: '直播切片 · 十二点接班', url: 'https://3g.sina.com.cn/news/detail/5368482395063168.html' }],
  },
  {
    date: '2026-12-02',
    category: 'daily',
    sourceType: 'official',
    tag: '幕后 VLOG',
    title: '小纯修炼日记里的高频出镜',
    description: '白小纯本人发布活动幕后 vlog，33Svan 多次出镜。“含 33 量”等说法是粉丝玩梗，网页不把它写成精确统计。',
    sources: [
      { platform: '微博', name: '白小纯 · 小纯修炼日记', url: 'https://weibo.com/u/6739933108' },
      { platform: '新浪', name: '公开视频内容辅助索引', url: 'https://k.sina.com.cn/article_7096020433_1a6f4add106801szdk.html' },
    ],
  },
  {
    date: '2026-12-25',
    category: 'daily',
    sourceType: 'fan',
    tag: '粉丝考据',
    title: '把散落的片段，整理成长视频',
    description: 'UP 主“重生成鸟我自由了”发布《死局有解？（中）》，简介标注素材范围为 2026-10-14 至 10-31。长视频中的关系解读属于作者个人视角，具体事件仍应回查原始直播或节目。',
    sources: [{ platform: '哔哩哔哩', name: '重生成鸟我自由了 · 死局有解？（中）', url: 'https://www.bilibili.com/video/BV1ajSTzEEM9' }],
  },
];

const tracks = [
  {
    id: 'track-01',
    title: '我不难过',
    artist: '孙燕姿',
    scene: '33播放 / 跟唱',
    tags: ['简介明示'],
    context: '《死局何解·上》简介直接标注“我不难过”，视频涉及 33Svan 播放、跟唱相关直播素材。原唱信息可核，视频实际音源版本以原片为准。',
    source: { url: 'https://www.bilibili.com/video/BV1gcUwzcEyU' },
  },
  {
    id: 'track-02',
    title: '开始懂了',
    artist: '孙燕姿',
    scene: '长视频选曲',
    tags: ['弹幕识别'],
    context: '《死局何解·上》相关曲目，由弹幕与评论识别，并与《我不难过》《我怀念的》被粉丝并称为“三部曲”。具体演唱及音源版本待核。',
    source: { url: 'https://www.bilibili.com/video/BV1gcUwzcEyU' },
  },
  {
    id: 'track-03',
    title: '我怀念的',
    artist: '孙燕姿',
    scene: '长视频选曲',
    tags: ['弹幕识别'],
    context: '《死局何解·上》相关曲目，由弹幕与评论识别。歌名与原唱按公开资料收录，视频使用版本仍建议对照原片复核。',
    source: { url: 'https://www.bilibili.com/video/BV1gcUwzcEyU' },
  },
  {
    id: 'track-04',
    title: '雨过后的风景',
    artist: '蔡诗芸',
    scene: '长视频选曲',
    tags: ['弹幕识别'],
    context: '《死局何解·上》弹幕出现明确歌名，因此收入相关歌单；视频实际使用的演唱版本尚未由简介注明。',
    source: { url: 'https://www.bilibili.com/video/BV1gcUwzcEyU' },
  },
  {
    id: 'track-05',
    title: '凄美地',
    artist: '郭顶',
    scene: '长视频选曲',
    tags: ['弹幕识别'],
    context: '《死局何解·上》相关片段中由弹幕识别。证据弱于简介明示曲目，演唱版本与出现位置建议以原视频复核。',
    source: { url: 'https://www.bilibili.com/video/BV1gcUwzcEyU' },
  },
  {
    id: 'track-06',
    title: '带我走',
    artist: '杨丞琳',
    scene: '片尾选曲',
    tags: ['歌词线索'],
    context: '《手里的红线怎么一闪一闪的》简介写有“带我走 去遥远的以后”，据明确歌词收录；视频未注明实际演唱版本。',
    source: { url: 'https://www.bilibili.com/video/BV1qtC5zaEQp' },
  },
  {
    id: 'track-07',
    title: '参商',
    artist: '不才（原唱）',
    scene: '片尾选曲',
    tags: ['歌词线索'],
    context: '《死局有解？（中）》简介写有“动如参与商”，据歌词高度确定歌名；不能据此确认视频使用不才原唱版。',
    source: { url: 'https://www.bilibili.com/video/BV1ajSTzEEM9' },
  },
  {
    id: 'track-08',
    title: '偏爱',
    artist: '张芸京（原唱）',
    scene: '直播演唱切片',
    tags: ['歌词线索'],
    context: '《bxc要走那天，他唱了一首难听的歌。》简介与弹幕可确认歌名。标题中的“他唱”指切片中的人物，不应误写成张芸京演唱视频。',
    source: { url: 'https://www.bilibili.com/video/BV18QyszDEUP' },
  },
  {
    id: 'track-09',
    title: '盛夏的果实',
    artist: '莫文蔚',
    scene: '直播播放切片',
    tags: ['弹幕识别'],
    context: '《zhs的心事｜那天挂了电话 他放了这首歌》弹幕集中讨论该曲，识别度较高，但简介未直接署名，仍以原片音源为准。',
    source: { url: 'https://www.bilibili.com/video/BV1ZwsU6aE1s' },
  },
  {
    id: 'track-10',
    title: 'Say Yes To Heaven',
    artist: 'Lana Del Rey',
    scene: '先行版选曲',
    tags: ['弹幕识别'],
    context: '《我注视着你（先行版）》相关片段中，弹幕明确写出英文歌名；视频实际使用版本未在简介中注明。',
    source: { url: 'https://www.bilibili.com/video/BV112yzzJEjC' },
  },
  {
    id: 'track-11',
    title: '晚婚',
    artist: '江蕙原唱 · 版本待核',
    scene: '先行版选曲',
    tags: ['弹幕识别'],
    context: '《我注视着你（先行版）》相关片段中由弹幕识别。歌曲另有李宗盛等公开版本，本条不确定切片对应的具体演唱版本。',
    source: { url: 'https://www.bilibili.com/video/BV112yzzJEjC' },
  },
  {
    id: 'track-12',
    title: '深深',
    artist: '黄建威',
    scene: '完整版选曲',
    tags: ['弹幕识别'],
    context: '《我在意着你（完整版）》相关片段中，弹幕标注“bgm：深深-黄建威”。歌名与歌手按该线索收录，音源仍以原片复核。',
    source: { url: 'https://www.bilibili.com/video/BV1ZE13zZEvN' },
  },
];

const sources = [
  {
    platform: '哔哩哔哩',
    name: '重生成鸟我自由了',
    description: 'MID 1898417 · 3纯陪嗑长视频与片尾选曲的主要检索来源',
    url: 'https://space.bilibili.com/1898417',
  },
  {
    platform: '微博',
    name: '长沙 TEC · 白小纯人员变动公告',
    description: '2025-06-16 · 同队起点的俱乐部原始公告之一',
    url: 'https://m.weibo.cn/status/PwMYjfCBt',
  },
  {
    platform: '微博',
    name: '长沙 TEC · 33Svan人员变动公告',
    description: '2025-06-16 · 同队起点的俱乐部原始公告之一',
    url: 'https://m.weibo.cn/status/PwNbxvy0X',
  },
  {
    platform: '芒果TV',
    name: '《后会友期》第 5 期',
    description: '节目原始物料 · 公开对话以正片内容为准',
    url: 'https://www.mgtv.com/b/914227/24789533.html',
  },
  {
    platform: '小红书',
    name: '重生成鸟我自由了（用户提供昵称）',
    description: '匿名检索未获得可验证主页，暂未据此添加笔记或曲目',
    url: null,
  },
  {
    platform: '抖音',
    name: '暂时重生成鸟了（用户提供昵称）',
    description: '公开检索未获得可验证主页，不与其他平台账号作同一性关联',
    url: null,
  },
];

const categoryLabels = {
  official: '赛事时刻',
  live: '直播互动',
  daily: '日常碎片',
};

const state = {
  timelineFilter: 'all',
  trackFilter: 'all',
  trackQuery: '',
  selectedTrackId: null,
};

const timelineList = document.querySelector('#timeline-list');
const trackList = document.querySelector('#track-list');
const trackEmpty = document.querySelector('#track-empty');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function escapeHTML(value = '') {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character]);
}

function externalUrl(value) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '#';
  } catch {
    return '#';
  }
}

function sourceLink(source, className, label = '查看原始出处') {
  const url = externalUrl(source.url);
  return `<a class="${className}" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(label)}（新窗口打开）"><svg aria-hidden="true"><use href="#icon-arrow-up" /></svg></a>`;
}

let revealObserver;

function observeReveals(scope = document) {
  const elements = scope.querySelectorAll('.reveal:not(.is-visible)');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px' });
  }

  elements.forEach((element) => revealObserver.observe(element));
}

function renderTimeline() {
  const filteredEvents = timelineEvents.filter((event) => (
    state.timelineFilter === 'all' || event.category === state.timelineFilter
  ));

  timelineList.innerHTML = filteredEvents.length ? filteredEvents.map((event) => {
    const [year, month = '', day = ''] = event.date.split('-');
    const numericDate = [month, day].filter(Boolean).join('.');
    const sourceTypeLabel = event.sourceType === 'official' ? '官方 / 本人发布' : '粉丝剪辑 / 公开记录';
    const eventSources = event.sources.map((source) => `
      <a class="timeline-source" href="${escapeHTML(externalUrl(source.url))}" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true"><use href="#icon-link" /></svg>
        ${escapeHTML(source.platform)} · ${escapeHTML(source.name)}
      </a>`).join('');

    return `
      <article class="timeline-item reveal" data-source-type="${escapeHTML(event.sourceType)}">
        <div class="timeline-date"><strong>${escapeHTML(numericDate || event.date)}</strong><span>${escapeHTML(year)}</span></div>
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-card-top">
            <span class="timeline-tag">${escapeHTML(event.tag)}</span>
            <span>${escapeHTML(sourceTypeLabel)}</span>
          </div>
          <h3>${escapeHTML(event.title)}</h3>
          <p class="timeline-description">${escapeHTML(event.description)}</p>
          <div class="timeline-sources">${eventSources}</div>
        </div>
      </article>`;
  }).join('') : '<p class="timeline-empty">这个分类暂时没有已核实的公开记录。</p>';

  document.querySelectorAll('[data-event-count]').forEach((element) => {
    element.textContent = String(timelineEvents.length).padStart(2, '0');
  });

  document.querySelectorAll('[data-filter-count]').forEach((element) => {
    const filter = element.dataset.filterCount;
    const count = filter === 'all'
      ? timelineEvents.length
      : timelineEvents.filter((event) => event.category === filter).length;
    element.textContent = count;
  });

  observeReveals(timelineList);
}

function filteredTracks() {
  const query = state.trackQuery.trim().toLocaleLowerCase('zh-CN');
  return tracks.filter((track) => {
    const matchesFilter = state.trackFilter === 'all' || track.tags.includes(state.trackFilter);
    const haystack = `${track.title} ${track.artist} ${track.scene}`.toLocaleLowerCase('zh-CN');
    return matchesFilter && (!query || haystack.includes(query));
  });
}

function updateNowPlaying() {
  const track = tracks.find((item) => item.id === state.selectedTrackId);
  const link = document.querySelector('[data-now-link]');

  if (!track) {
    document.querySelector('[data-now-index]').textContent = '—';
    document.querySelector('[data-now-title]').textContent = '选择一首歌';
    document.querySelector('[data-now-artist]').textContent = '点击曲目查看收录背景';
    document.querySelector('[data-now-context]').textContent = '';
    link.href = '#notes';
    link.removeAttribute('target');
    return;
  }

  const index = tracks.findIndex((item) => item.id === track.id) + 1;
  document.querySelector('[data-now-index]').textContent = String(index).padStart(2, '0');
  document.querySelector('[data-now-title]').textContent = track.title;
  document.querySelector('[data-now-artist]').textContent = track.artist;
  document.querySelector('[data-now-context]').textContent = track.context;
  link.href = externalUrl(track.source.url);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `查看《${track.title}》的收录出处（新窗口打开）`);
}

function renderTracks() {
  const visibleTracks = filteredTracks();
  trackList.innerHTML = visibleTracks.map((track) => {
    const originalIndex = tracks.findIndex((item) => item.id === track.id) + 1;
    const selected = track.id === state.selectedTrackId;
    return `
      <article class="track-row${selected ? ' selected' : ''}">
        <button class="track-select" type="button" data-track-id="${escapeHTML(track.id)}" aria-pressed="${selected}" aria-label="查看《${escapeHTML(track.title)}》的收录背景">
          <span class="track-number">${String(originalIndex).padStart(2, '0')}</span>
          <span class="track-title"><strong>${escapeHTML(track.title)}</strong><span>${escapeHTML(track.artist)}</span></span>
        </button>
        <span class="track-scene">${escapeHTML(track.scene)}</span>
        ${sourceLink(track.source, 'track-source', `查看《${track.title}》出处`)}
      </article>`;
  }).join('');

  trackEmpty.hidden = visibleTracks.length > 0;
  document.querySelectorAll('[data-track-count]').forEach((element) => {
    element.textContent = String(tracks.length).padStart(2, '0');
  });
}

function renderSources() {
  const sourceList = document.querySelector('#source-list');
  sourceList.innerHTML = sources.map((source) => {
    const content = `
      <span class="source-platform">${escapeHTML(source.platform)}</span>
      <span><strong>${escapeHTML(source.name)}</strong><small>${escapeHTML(source.description)}</small></span>`;

    if (!source.url) {
      return `<div class="source-item source-item-pending">${content}<span class="source-status">待核</span></div>`;
    }

    return `<a class="source-item" href="${escapeHTML(externalUrl(source.url))}" target="_blank" rel="noopener noreferrer">${content}<svg aria-hidden="true"><use href="#icon-arrow-up" /></svg></a>`;
  }).join('');
}

document.querySelector('#timeline-filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  state.timelineFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderTimeline();
});

document.querySelector('#track-filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-track-filter]');
  if (!button) return;

  state.trackFilter = button.dataset.trackFilter;
  document.querySelectorAll('[data-track-filter]').forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderTracks();
});

document.querySelector('[data-track-search]').addEventListener('input', (event) => {
  state.trackQuery = event.target.value;
  renderTracks();
});

trackList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-track-id]');
  if (!button) return;
  state.selectedTrackId = button.dataset.trackId;
  renderTracks();
  updateNowPlaying();
});

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function closeMenu() {
  mobileNav.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', '打开导航');
  menuToggle.querySelector('use').setAttribute('href', '#icon-menu');
  document.body.classList.remove('menu-open');
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMenu();
    return;
  }
  mobileNav.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', '关闭导航');
  menuToggle.querySelector('use').setAttribute('href', '#icon-close');
  document.body.classList.add('menu-open');
});

mobileNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const header = document.querySelector('[data-header]');
const backToTop = document.querySelector('[data-back-to-top]');
const progress = document.querySelector('.scroll-progress span');
let scrollTicking = false;

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('scrolled', scrollTop > 24);
  backToTop.classList.toggle('visible', scrollTop > window.innerHeight * 0.7);
  progress.style.transform = `scaleX(${scrollRange > 0 ? scrollTop / scrollRange : 0})`;
  scrollTicking = false;
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

document.querySelector('[data-current-year]').textContent = new Date().getFullYear();
state.selectedTrackId = tracks[0]?.id ?? null;
renderTimeline();
renderTracks();
renderSources();
updateNowPlaying();
observeReveals();
updateScrollUI();
