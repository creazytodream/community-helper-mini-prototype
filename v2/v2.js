/* ==========================================================================
   邻帮 · UI V2 原型
   纯静态可点击原型：20 个页面 + 设计规范 + 状态页。
   这不是生产代码，数据全部为 MOCK。
   ========================================================================== */

/* ---------------- 图标（Phosphor 风格的线性图标，内联 SVG） ---------------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/>',
  bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  filter: '<path d="M4 5h16l-6 7v6l-4 2v-8L4 5z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/>',
  package: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  wallet: '<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7V6a2 2 0 0 1 2-2h12M16 13h2"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 7.6 8 9 4.6-1.4 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.2 2.9-5.2 6.5-5.2s6.5 2 6.5 5.2"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.7 0 4.5 1.5 4.5 4"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.1-5.6-2.9-5.6 2.9 1.1-6.1L3 9.6l6.2-.9z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M10.5 21h3"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 10v4M18 10v4"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-6 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
};

function icon(name, cls = '') {
  return `<span class="ic ${cls}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg></span>`;
}

/* ---------------- 内容插画（统一线条 + 暖色底） ---------------- */
const ILLUSTRATIONS = {
  plant: `<svg viewBox="0 0 120 120" fill="none">
    <path d="M42 86h36l-4 22H46z" fill="#FFF3D1" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M60 86V54" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M60 62c-12 0-20-8-20-20 12 0 20 8 20 20z" fill="#DCEBDA" stroke="#166534" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M60 70c12 0 20-8 20-20-12 0-20 8-20 20z" fill="#DCEBDA" stroke="#166534" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="48" cy="50" r="3" fill="#FFD100"/><circle cx="72" cy="58" r="3" fill="#FFD100"/><circle cx="60" cy="40" r="3" fill="#FFD100"/>
  </svg>`,
  cat: `<svg viewBox="0 0 120 120" fill="none">
    <path d="M38 52 34 32l16 8h20l16-8-4 20" fill="#FBEDE3" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M40 52c0 20 12 32 20 32s20-12 20-32c0-12-9-20-20-20s-20 8-20 20z" fill="#FBEDE3" stroke="#C2410C" stroke-width="2.5"/>
    <circle cx="50" cy="62" r="2.5" fill="#C2410C"/><circle cx="70" cy="62" r="2.5" fill="#C2410C"/>
    <path d="M60 68v4M56 72h8" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
    <path d="M46 76h-10M74 76h10" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  key: `<svg viewBox="0 0 120 120" fill="none">
    <circle cx="46" cy="50" r="14" fill="#FFF3D1" stroke="#C2410C" stroke-width="2.5"/>
    <circle cx="46" cy="50" r="5" fill="#F7F5F0" stroke="#C2410C" stroke-width="2.5"/>
    <path d="M56 60l24 24M72 76l8-8M78 82l8-8" stroke="#C2410C" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  table: `<svg viewBox="0 0 120 120" fill="none">
    <rect x="24" y="52" width="72" height="10" rx="3" fill="#FFF3D1" stroke="#C2410C" stroke-width="2.5"/>
    <path d="M34 62v24M86 62v24M30 86h8M82 86h8" stroke="#C2410C" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M40 52V40h40v12" fill="#E9F0E6" stroke="#166534" stroke-width="2.5"/>
    <path d="M48 40v12M72 40v12" stroke="#166534" stroke-width="2"/>
  </svg>`,
  books: `<svg viewBox="0 0 120 120" fill="none">
    <rect x="30" y="36" width="60" height="12" rx="3" fill="#FFD100" stroke="#C2410C" stroke-width="2.5"/>
    <rect x="26" y="52" width="68" height="12" rx="3" fill="#E9F0E6" stroke="#166534" stroke-width="2.5"/>
    <rect x="34" y="68" width="52" height="12" rx="3" fill="#E8F0F5" stroke="#C2410C" stroke-width="2.5"/>
    <path d="M40 42h8M36 58h8M44 74h8" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  purifier: `<svg viewBox="0 0 120 120" fill="none">
    <rect x="38" y="28" width="44" height="64" rx="8" fill="#E8F0F5" stroke="#C2410C" stroke-width="2.5"/>
    <circle cx="60" cy="48" r="10" fill="#FFFFFF" stroke="#166534" stroke-width="2.5"/>
    <path d="M46 68h28M46 76h28M46 84h18" stroke="#C2410C" stroke-width="2" stroke-linecap="round"/>
    <path d="M84 40c6 4 8 10 6 16" stroke="#166534" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  desk: `<svg viewBox="0 0 120 120" fill="none">
    <rect x="22" y="54" width="76" height="8" rx="3" fill="#FFF3D1" stroke="#C2410C" stroke-width="2.5"/>
    <path d="M32 62v26M88 62v26" stroke="#C2410C" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="40" y="38" width="40" height="16" rx="3" fill="#E9F0E6" stroke="#166534" stroke-width="2.5"/>
    <path d="M52 38v16M68 38v16" stroke="#166534" stroke-width="2"/>
  </svg>`,
  box: `<svg viewBox="0 0 120 120" fill="none">
    <path d="M60 26 92 42v38L60 96 28 80V42z" fill="#FFF3D1" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M28 42l32 16 32-16M60 58v38" stroke="#C2410C" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M44 34l32 16" stroke="#166534" stroke-width="2.5"/>
  </svg>`
};

function illus(name, tint = 'sand', label = '') {
  return `<div class="illus" style="background:var(--tint-${tint})">${ILLUSTRATIONS[name] || ''}${label ? `<span class="illus-tag">${label}</span>` : ''}</div>`;
}

/* ---------------- MOCK 数据 ---------------- */
const TASKS = [
  { id: 1, title: '帮忙取一下快递，就在小区门口菜鸟驿站，晚上 7 点前', price: 8, status: '待接单', time: '今天 18:00 前', place: '阳光花园 · 3 号楼' },
  { id: 2, title: '帮忙搬两箱书到 5 号楼，有电梯', price: 20, status: '待接单', time: '今晚 20:00 前', place: '阳光花园 · 3 号楼' },
  { id: 3, title: '周末帮忙照看两小时小孩，就在小区里', price: 30, status: '待接单', time: '周六 14:00–16:00', place: '阳光花园 · 7 号楼' }
];

const POSTS = [
  { id: 1, author: '邻里号', time: '2 小时前', content: '明晚 8 点起停水（3 号楼），请提前接好水。', official: true },
  { id: 2, author: '3 号邻居', time: '昨天 21:40', content: '后门那棵桂花开了，今晚路过能闻到。', image: true, illus: 'plant', tint: 'sage' },
  { id: 3, author: '7 号邻居', time: '昨天 19:02', content: '有谁家的猫跑进来了吗？橘色的，胆子很小。' },
  { id: 4, author: '12 号邻居', time: '昨天 16:30', content: '楼下健身器材的螺丝松了，已经跟物业说了。' }
];

const GOODS = [
  { title: '九成新折叠餐桌 带原装配件', price: 120, condition: '几乎全新', place: '阳光花园', time: '2 小时前', illus: 'table', tint: 'sand' },
  { title: '儿童绘本 20 本 打包出', price: 45, condition: '轻微使用', place: '阳光花园', time: '5 小时前', illus: 'books', tint: 'sage' },
  { title: '小米空气净化器 滤芯刚换', price: 260, condition: '明显使用', place: '阳光花园', time: '昨天', illus: 'purifier', tint: 'sky' },
  { title: '宜家书桌 120cm 自提', price: 80, condition: '轻微使用', place: '阳光花园', time: '昨天', illus: 'desk', tint: 'peach' }
];

const INCOME = [
  { date: '12-05 18:20', title: '帮忙取快递', amount: 8 },
  { date: '12-04 20:10', title: '搬两箱书', amount: 20 },
  { date: '12-02 15:30', title: '照看小孩 2 小时', amount: 30 },
  { date: '11-30 09:15', title: '帮忙排队买药', amount: 12 }
];

const RESIDENTS = [
  { name: '阳光花园', addr: '章贡区 · 3 号楼', on: true },
  { name: '金桥小区', addr: '章贡区 · 8 号楼', on: false },
  { name: '锦绣家园', addr: '南康区 · 2 号楼', on: false },
  { name: '翠湖苑', addr: '章贡区 · 11 号楼', on: false }
];

/* ---------------- 状态 ---------------- */
const state = {
  screen: 'home',
  stack: [],
  me: 'poster',           // poster = 小明·发布；worker = 小王·接单
  sheet: null,            // market-filter | report
  reportPostId: null,
  reportReason: '违法违规',
  chips: { task: '全部', market: '全部', condition: '全部', mode: '全部', orders: '全部' },
  ordersTab: '我发布的',
  marketMineTab: '我卖出的'
};

const TABS = [
  { key: 'home', label: '首页', icon: 'home', screen: 'home' },
  { key: 'tasks', label: '大厅', icon: 'grid', screen: 'tasks' },
  { key: 'plaza', label: '广场', icon: 'message', screen: 'plaza' },
  { key: 'market', label: '二手', icon: 'bag', screen: 'market' },
  { key: 'profile', label: '我的', icon: 'user', screen: 'profile' }
];

const NAV_GROUPS = [
  { title: '一级页面', items: [['home', '首页'], ['tasks', '大厅'], ['plaza', '广场'], ['market', '二手'], ['profile', '我的']] },
  { title: '帮扶流程', items: [['publish', '发布需求'], ['task-detail', '任务详情'], ['orders', '我的订单'], ['order-detail', '订单详情'], ['workbench', '接单工作台'], ['verify', '接单认证'], ['income', '我的收入'], ['residents', '小区选择'], ['agreement', '协议']] },
  { title: '二手流程', items: [['market-publish', '发布闲置'], ['market-detail', '二手详情'], ['market-mine', '我的二手'], ['market-order', '二手订单详情']] },
  { title: '匿名广场', items: [['anon-publish', '发布匿名帖'], ['anon-mine', '我发的'], ['plaza-empty', '广场 · 空态']] },
  { title: '设计系统', items: [['spec', '设计规范'], ['states', '状态与空态']] }
];

/* ---------------- 通用组件 ---------------- */
function actionBtn(b) {
  const attrs = [
    b.go ? `data-go="${b.go}"` : '',
    b.act ? `data-act="${b.act}" data-arg="${b.arg || ''}"` : ''
  ].join(' ');
  return `<button class="btn ${b.kind || ''}" ${attrs} ${b.disabled ? 'disabled' : ''}>${b.label}</button>`;
}

function sectionTitle(text, more) {
  return `<div class="sec-title">${text}${more ? `<span class="more">${more}</span>` : ''}</div>`;
}

function chipRow(items, active, group) {
  return items.map((x) => `<button class="chip ${x === active ? 'on' : ''}" data-act="chip" data-group="${group}" data-value="${x}">${x}</button>`).join('');
}

function tabsRow(items, active, group) {
  return `<div class="tabs">${items.map((x) => `<button class="tab ${x === active ? 'on' : ''}" data-act="tab" data-group="${group}" data-value="${x}">${x}</button>`).join('')}</div>`;
}

function taskCard(t, withStatus) {
  return `<div class="task-card" data-go="task-detail">
    <div class="t-title">${t.title}</div>
    <div class="t-meta">${withStatus ? `<span class="tag primary">${t.status}</span>` : ''}<span>${icon('clock')} ${t.time}</span><span>${icon('pin')} ${t.place}</span></div>
    <div class="t-foot"><span class="price">¥${t.price}</span><span class="muted">接单者全额到手</span></div>
  </div>`;
}

function postCard(p) {
  return `<div class="post-card ${p.official ? 'official' : ''}">
    <div class="post-head">
      <div class="post-author">${p.official ? icon('bell') : ''}${p.author}${p.official ? '<span class="tag primary">官方</span>' : ''}</div>
      <span class="post-time">${p.time}</span>
      ${p.official ? '' : `<button class="post-more" data-act="open-report" data-arg="${p.id}" aria-label="举报">${icon('more')}</button>`}
    </div>
    <div class="post-content">${p.content}</div>
    ${p.image ? `<div class="post-image">${illus(p.illus || 'plant', p.tint || 'sage', '社区照片')}</div>` : ''}
  </div>`;
}

function goodsCard(g) {
  return `<div class="goods-card" data-go="market-detail">
    <div class="goods-img">${illus(g.illus, g.tint)}</div>
    <div class="goods-body">
      <div class="goods-title">${g.title}</div>
      <div class="goods-price-row"><span class="goods-price">¥${g.price}</span><span class="tag gray">${g.condition}</span></div>
      <div class="goods-meta">${icon('pin')} ${g.place} · ${g.time}</div>
    </div>
  </div>`;
}

function listItem(o) {
  const attrs = [o.go ? `data-go="${o.go}"` : '', o.act ? `data-act="${o.act}" data-arg="${o.arg || ''}"` : ''].join(' ');
  return `<div class="list-item" ${attrs}>
    ${o.icon ? icon(o.icon) : ''}
    <span class="body-txt">${o.label}</span>
    ${o.value ? `<span class="value">${o.value}</span>` : ''}
    ${o.arrow === false ? '' : `<span class="arrow">${icon('right')}</span>`}
  </div>`;
}

function field(o) {
  return `<div class="field">
    ${o.label ? `<div class="flabel">${o.req ? '<span class="req">*</span>' : ''}${o.label}</div>` : ''}
    ${o.control || ''}
    ${o.hint ? `<div class="hint ${o.hintKind || ''}">${o.hint}</div>` : ''}
  </div>`;
}

function emptyState(o) {
  return `<div class="empty">
    <div class="e-ic">${icon(o.icon || 'package')}</div>
    <div class="e-title">${o.title}</div>
    ${o.desc ? `<div class="e-desc">${o.desc}</div>` : ''}
    ${o.action ? `<button class="btn ${o.action.kind || ''}" ${o.action.go ? `data-go="${o.action.go}"` : ''}>${o.action.label}</button>` : ''}
  </div>`;
}

function skeletonList(n) {
  return Array.from({ length: n }, () => `<div class="s-item">
    <div class="skeleton s-line" style="width:60%"></div>
    <div class="skeleton s-line" style="width:35%;margin-top:8px"></div>
  </div>`).join('');
}

function searchBar(placeholder) {
  return `<div class="search-bar">${icon('search')}<input placeholder="${placeholder}"></div>`;
}

/* ---------------- 页面 ---------------- */

function screenHome() {
  return {
    title: '首页',
    tab: 'home',
    body: `
      <div class="loc-bar">
        ${icon('pin')}<span class="name">阳光花园 · 3 号楼</span>
        <span class="switch" data-go="residents">切换 ${icon('down')}</span>
      </div>
      ${searchBar('搜需求 / 服务')}
      ${sectionTitle('附近邻居的需求', `全部 ${icon('right')}`)}
      ${TASKS.map((t) => taskCard(t, false)).join('')}
      <div class="load-end">已经到底了 · 数据是完整的</div>
    `,
    actions: actionBtn({ label: `${icon('plus')} 发布需求`, go: 'publish' })
  };
}

function screenTasks() {
  return {
    title: '任务大厅',
    tab: 'tasks',
    body: `
      ${searchBar('搜需求关键词')}
      <div class="entry-row" data-go="workbench">
        <div class="entry-ic">${icon('grid')}</div>
        <div class="entry-body"><div class="entry-title">接单工作台</div><div class="entry-desc">看统计、管理可接任务</div></div>
        ${icon('right')}
      </div>
      <div class="chips-row">${chipRow(['全部', '待接单'], state.chips.task, 'task')}</div>
      ${sectionTitle('可接的需求', '共 12 条')}
      ${TASKS.map((t) => taskCard(t, true)).join('')}
      <div class="load-end">已经到底了</div>
    `
  };
}

function screenPlaza() {
  return {
    title: '社区广场',
    tab: 'plaza',
    body: `
      <div class="banner">
        <div class="b-row">${icon('info')}<span class="b-title">本小区匿名留言板</span></div>
        <div class="b-desc">邻居匿名，不能私聊。内容会做安全检测，违规即下架。</div>
      </div>
      ${sectionTitle('邻里号')}
      ${POSTS.filter((p) => p.official).map(postCard).join('')}
      ${sectionTitle('邻居在说')}
      ${POSTS.filter((p) => !p.official).map(postCard).join('')}
      <div class="load-end">已经到底了</div>
    `,
    actions: actionBtn({ label: `${icon('edit')} 说点什么`, go: 'anon-publish' })
  };
}

function screenPlazaEmpty() {
  return {
    title: '社区广场',
    tab: 'plaza',
    body: `
      <div class="banner">
        <div class="b-row">${icon('info')}<span class="b-title">本小区匿名留言板</span></div>
        <div class="b-desc">邻居匿名，不能私聊。内容会做安全检测，违规即下架。</div>
      </div>
      <div class="empty">
        <div class="e-ic">${icon('message')}</div>
        <div class="e-title">这里还没有人说话</div>
        <div class="e-desc">你是这个小区第一个开口的人。<br>点下方按钮，说点什么。</div>
      </div>
    `,
    actions: actionBtn({ label: `${icon('edit')} 说点什么`, go: 'anon-publish' })
  };
}

function screenMarket() {
  return {
    title: '二手街',
    tab: 'market',
    body: `
      ${searchBar('搜闲置 / 商品')}
      <div class="link-row" data-go="market-mine"><span>我的二手 · 我卖出的 / 我买到的</span>${icon('right')}</div>
      <div class="filter-bar">
        <div class="chips-row">
          ${chipRow(['全部', '家电', '家具', '数码', '图书', '母婴', '其他'], state.chips.market, 'market')}
        </div>
        <button class="chip filter" data-act="open-filter">${icon('filter')} 筛选</button>
      </div>
      <div class="hint" style="padding:0 14px 8px">同小区闲置 · 钱当面结清，平台不经手资金。</div>
      <div class="goods-grid">${GOODS.map(goodsCard).join('')}</div>
      <div class="load-end">已经到底了</div>
    `,
    actions: actionBtn({ label: `${icon('plus')} 发布闲置`, go: 'market-publish' })
  };
}

function screenProfile() {
  const name = state.me === 'poster' ? '小明' : '小王';
  return {
    title: '我的',
    tab: 'profile',
    body: `
      <div class="profile-head">
        <div class="avatar">${name.slice(-1)}</div>
        <div class="profile-main">
          <div class="profile-name">${name}</div>
          <div class="profile-sub">阳光花园 · 3 号楼 · 已认证</div>
          <div class="profile-stats"><span><b>38</b>接单</span><span><b>¥1,240</b>到手</span><span><b>98%</b>好评</span></div>
        </div>
        <span class="profile-edit" data-act="toast" data-arg="编辑资料（原型占位）">编辑</span>
      </div>
      ${sectionTitle('我的订单', `全部 ${icon('right')}`)}
      <div class="order-shortcuts">
        <div class="shortcut" data-go="orders"><div class="ic">${icon('package')}</div><div class="lbl">已接单</div></div>
        <div class="shortcut" data-go="orders"><div class="ic">${icon('clock')}</div><div class="lbl">服务中</div></div>
        <div class="shortcut" data-go="orders"><div class="ic">${icon('alert')}</div><div class="lbl">待验收</div></div>
        <div class="shortcut" data-go="orders"><div class="ic">${icon('star')}</div><div class="lbl">已完成</div></div>
      </div>
      ${sectionTitle('常用功能')}
      <div class="list-group">
        ${listItem({ icon: 'bag', label: '我的二手', go: 'market-mine' })}
        ${listItem({ icon: 'message', label: '我发的', go: 'anon-mine' })}
        ${listItem({ icon: 'grid', label: '接单工作台', go: 'workbench' })}
        ${listItem({ icon: 'cash', label: '我的收入', go: 'income' })}
        ${listItem({ icon: 'shield', label: '接单认证', value: '已认证', go: 'verify' })}
        ${listItem({ icon: 'phone', label: '联系方式', value: '138****8888', go: 'profile-contact' })}
        ${listItem({ icon: 'users', label: '客服与反馈', act: 'toast', arg: '客服入口（原型占位）' })}
        ${listItem({ icon: 'file', label: '关于', go: 'agreement' })}
      </div>
    `
  };
}

function screenOrders() {
  const orderCards = TASKS.map((t) => `<div class="task-card" data-go="order-detail">
    <div class="t-meta" style="margin-top:0"><span class="tag warn">待验收</span><span>订单 #20261205</span></div>
    <div class="t-title">${t.title}</div>
    <div class="t-foot"><span class="price">¥${t.price}</span><span class="muted">${t.time}</span></div>
  </div>`).join('');
  return {
    title: '我的订单',
    back: true,
    body: `
      ${tabsRow(['我发布的', '我接的'], state.ordersTab, 'ordersTab')}
      <div class="chips-row masked">${chipRow(['全部', '已接单', '服务中', '待验收', '已完成', '投诉中', '已取消'], state.chips.orders, 'orders')}</div>
      ${orderCards}
      <div class="load-end">已经到底了</div>
    `
  };
}

function screenOrderDetail() {
  const isPoster = state.me === 'poster';
  return {
    title: '订单详情',
    back: true,
    body: `
      <div class="card">
        <div class="t-meta" style="margin-top:0"><span class="tag warn">待验收</span><span>订单 #20261205</span></div>
        <div class="t-title" style="margin-top:8px">帮忙搬两箱书到 5 号楼，有电梯</div>
        <div class="t-foot"><span class="price big">¥20</span><span class="muted">发布人：小明</span></div>
      </div>
      <div class="card">
        <div class="strong">线下付款确认</div>
        <div class="pay-steps">
          <div class="ps done"><div class="d">${icon('check')}</div>待付款</div>
          <div class="pay-arrow">${icon('right')}</div>
          <div class="ps done"><div class="d">${icon('check')}</div>已付款</div>
          <div class="pay-arrow">${icon('right')}</div>
          <div class="ps done"><div class="d">${icon('check')}</div>已收款</div>
        </div>
        <div class="hint">双方线下结清后各自确认。平台不经手资金。</div>
      </div>
      <div class="card">
        <div class="strong">订单进度</div>
        <div class="timeline" style="margin-top:10px">
          <div class="tl-item"><div class="tl-left"><div class="dot"></div><div class="bar"></div></div><div class="tl-body"><div class="tl-t">提交完成</div><div class="tl-m">今天 17:40 · 小王上传了 1 张留痕照</div></div></div>
          <div class="tl-item"><div class="tl-left"><div class="dot"></div><div class="bar"></div></div><div class="tl-body"><div class="tl-t">开始服务</div><div class="tl-m">今天 16:05</div></div></div>
          <div class="tl-item"><div class="tl-left"><div class="dot"></div><div class="bar"></div></div><div class="tl-body"><div class="tl-t">接单</div><div class="tl-m">今天 15:20 · 小王</div></div></div>
        </div>
      </div>
      <div class="card tight">
        ${listItem({ icon: 'user', label: '发布人', value: '小明', arrow: false })}
        ${listItem({ icon: 'user', label: '接单邻居', value: '小王', arrow: false })}
        ${listItem({ icon: 'pin', label: '服务地点', value: '3 号楼 502', arrow: false })}
      </div>
      <div class="card">
        <div class="strong">联系方式</div>
        <div class="contact-row">
          <span class="c-role">发布人</span>
          <span class="c-name">小明</span>
          <span class="c-phone">138****8888</span>
          <button class="btn sm ghost" data-act="show-contact" data-arg="13812345678">显示</button>
        </div>
        <div class="contact-row">
          <span class="c-role">接单邻居</span>
          <span class="c-name">小王</span>
          <span class="c-phone">139****6666</span>
          <button class="btn sm ghost" data-act="show-contact" data-arg="13912345678">显示</button>
        </div>
        <div class="hint" style="margin-top:10px">接单成功后双方可见联系方式。建议当面约好碰头地点。</div>
      </div>
      <div class="pad" style="display:flex;justify-content:flex-end;margin-top:4px">
        <button class="btn danger sm" data-act="toast" data-arg="已进入投诉流程（原型占位）">我要投诉</button>
      </div>
    `,
    actions: actionBtn(isPoster
      ? { label: '验收通过', act: 'submit', arg: '验收已通过' }
      : { label: '已收到款', act: 'submit', arg: '已确认收到款' })
  };
}

function screenTaskDetail() {
  return {
    title: '需求详情',
    back: true,
    body: `
      <div class="card">
        <div class="t-title">帮忙搬两箱书到 5 号楼，有电梯</div>
        <div class="t-meta"><span>${icon('clock')} 今晚 20:00 前</span><span>${icon('pin')} 阳光花园 · 3 号楼</span></div>
        <div class="t-foot"><span class="price big">¥20</span><span class="muted">接单者全额到手</span></div>
      </div>
      <div class="card">
        <div class="strong">需要什么帮助</div>
        <p class="hint" style="font-size:14px;color:var(--text-1);line-height:1.7">两箱书从 3 号楼搬到 5 号楼，有电梯，大概十分钟。晚上八点前都可以。</p>
      </div>
      <div class="card tight">
        ${listItem({ icon: 'user', label: '发布人', value: '小明', arrow: false })}
        ${listItem({ icon: 'pin', label: '楼栋门牌', value: '仅接单后可见', arrow: false })}
      </div>
      <div class="banner neutral"><div class="b-desc">接单后可看到发布人的联系方式，现在还看不到。</div></div>
      <div class="banner neutral"><div class="b-desc">接单前请确认时间和地点。线下结清，平台不经手资金。</div></div>
    `,
    actions: actionBtn(state.me === 'poster'
      ? { label: '取消需求', kind: 'gray', act: 'toast', arg: '取消需求（原型占位）' }
      : { label: '我要接单', act: 'submit', arg: '接单成功，请按约定时间上门' })
  };
}

function screenMarketDetail() {
  return {
    title: '闲置详情',
    back: true,
    body: `
      <div class="goods-img" style="height:220px;aspect-ratio:auto;border-radius:0">${illus('table', 'sand', '商品大图')}</div>
      <div class="card" style="margin-top:10px">
        <div class="t-foot" style="margin-top:0"><span class="goods-price">¥120</span><span class="tag gray">几乎全新</span></div>
        <div class="t-title" style="margin-top:6px">九成新折叠餐桌 带原装配件</div>
        <div class="t-meta"><span>${icon('pin')} 阳光花园 · 小区内</span><span>${icon('users')} 3 人想要</span></div>
      </div>
      <div class="card">
        <div class="strong">卖家说明</div>
        <p class="hint" style="font-size:14px;color:var(--text-1);line-height:1.7">搬家出，桌面没有划痕，配件齐全。当面自提，价格可小刀。</p>
      </div>
      <div class="card tight">
        ${listItem({ icon: 'user', label: '卖家', value: '小明', arrow: false })}
        ${listItem({ icon: 'pin', label: '交易地点', value: '小区内，仅成交后可见门牌', arrow: false })}
      </div>
      <div class="banner neutral"><div class="b-desc">平台不提供担保交易，请当面验货后再付款。钱直接给卖家，平台不经手。</div></div>
    `,
    actions: actionBtn(state.me === 'poster'
      ? { label: '下架', kind: 'gray', act: 'toast', arg: '已下架（原型占位）' }
      : { label: '我想要', act: 'submit', arg: '已发起想要，等待卖家确认' })
  };
}

function screenMarketMine() {
  const rows = GOODS.slice(0, 3).map((g) => `<div class="card" data-go="market-order" style="display:flex;gap:10px;align-items:center">
    <div class="goods-img" style="width:64px;height:64px;flex:0 0 64px;border-radius:6px">${illus(g.illus, g.tint)}</div>
    <div style="flex:1;min-width:0">
      <div class="goods-title" style="font-size:14px">${g.title}</div>
      <div class="goods-price-row"><span class="goods-price">¥${g.price}</span><span class="tag green">在售</span></div>
    </div>
    <span class="arrow">${icon('right')}</span>
  </div>`).join('');
  return {
    title: '我的二手',
    back: true,
    body: `
      ${tabsRow(['我卖出的', '我买到的'], state.marketMineTab, 'marketMineTab')}
      <div style="height:10px"></div>
      ${rows}
      <div class="load-end">已经到底了</div>
    `
  };
}

function screenMarketOrder() {
  const isPoster = state.me === 'poster';
  return {
    title: '二手订单',
    back: true,
    body: `
      <div class="card">
        <div class="t-meta" style="margin-top:0"><span class="tag warn">已确认</span><span>订单 #SH20261205</span></div>
        <div class="t-title" style="margin-top:8px">九成新折叠餐桌 带原装配件</div>
        <div class="t-foot"><span class="price big">¥120</span><span class="muted">当面自提</span></div>
      </div>
      <div class="card">
        <div class="strong">线下付款确认</div>
        <div class="pay-steps">
          <div class="ps on"><div class="d">1</div>待付款</div>
          <div class="pay-arrow">${icon('right')}</div>
          <div class="ps"><div class="d">2</div>已付款</div>
          <div class="pay-arrow">${icon('right')}</div>
          <div class="ps"><div class="d">3</div>已收款</div>
        </div>
      </div>
      <div class="card">
        <div class="strong">成交快照</div>
        <div class="hint">成色：几乎全新 · 品类：家具 · 交易方式：当面自提</div>
        <div class="img-grid" style="margin-top:10px">
          <div class="img-thumb">${icon('image')}</div>
          <div class="img-thumb">${icon('image')}</div>
        </div>
        <div class="hint">交割需上传 ≥1 张成色照片，这是纠纷时的唯一物证。</div>
      </div>
      <div class="card">
        <div class="strong">订单进度</div>
        <div class="timeline" style="margin-top:10px">
          <div class="tl-item"><div class="tl-left"><div class="dot"></div><div class="bar"></div></div><div class="tl-body"><div class="tl-t">卖家确认成交</div><div class="tl-m">今天 10:20</div></div></div>
          <div class="tl-item"><div class="tl-left"><div class="dot"></div><div class="bar"></div></div><div class="tl-body"><div class="tl-t">买家发起想要</div><div class="tl-m">今天 09:50</div></div></div>
        </div>
      </div>
      <div class="banner neutral"><div class="b-desc">平台不担保交易，请当面验货后再付款。</div></div>
    `,
    actions: actionBtn(isPoster
      ? { label: '去交割', act: 'submit', arg: '交割需上传 ≥1 张成色照片（原型占位）' }
      : { label: '我已付款', act: 'submit', arg: '已标记为已付款' })
  };
}

function screenPublish() {
  return {
    title: '发布需求',
    back: true,
    body: `
      <div class="form-card">
        ${field({ label: '需要什么帮助', req: true, control: `<textarea class="textarea" placeholder="例如：帮忙取一下快递，就在小区门口菜鸟驿站"></textarea>`, hint: '写清楚要做什么、什么时候要，邻居更好判断。' })}
        ${field({ label: '期望时间', req: true, control: `<input class="input" placeholder="选择日期和时间" readonly>` })}
        ${field({ label: '楼栋门牌', req: true, control: `<input class="input" placeholder="例如：3 号楼 502">`, hint: '仅接单后对邻居可见。' })}
        ${field({ label: '金额', req: true, control: `<div class="amount-box"><span class="sym">¥</span><input placeholder="至少 1 元" inputmode="decimal"></div>`, hint: '常见跑腿 8–15 元。平台不抽佣，你填多少，接单者就拿多少。', hintKind: 'ok' })}
        ${field({ label: '图片', control: `<div class="img-grid"><div class="img-add">${icon('plus')}</div></div>`, hint: '最多 3 张，可不传。' })}
      </div>
    `,
    actions: actionBtn({ label: '发布需求', act: 'submit', arg: '发布成功，等邻居接单' })
  };
}

function screenMarketPublish() {
  return {
    title: '发布闲置',
    back: true,
    body: `
      <div class="form-card">
        ${field({ label: '商品图', req: true, control: `<div class="img-grid"><div class="img-thumb">${icon('image')}<div class="del">${icon('x')}</div></div><div class="img-add">${icon('plus')}</div></div>`, hint: '最多 10 张，第一张作封面。' })}
        ${field({ label: '标题', req: true, control: `<input class="input" placeholder="例如：九成新折叠餐桌 带原装配件">` })}
        ${field({ label: '描述', control: `<textarea class="textarea" placeholder="成色、使用情况、交易说明"></textarea>` })}
        ${field({ label: '交易模式', req: true, control: `<div class="segmented"><div class="seg-opt on">出售</div><div class="seg-opt">免费送</div><div class="seg-opt">换物</div></div>` })}
        ${field({ label: '成色', control: `<div class="chips-row" style="padding:0">${chipRow(['全新', '几乎全新', '轻微使用', '明显使用'], '几乎全新', 'condition')}</div>` })}
        ${field({ label: '品类', control: `<div class="chips-row" style="padding:0">${chipRow(['家电', '家具', '数码', '图书', '母婴', '其他'], '家具', 'market')}</div>` })}
        ${field({ label: '价格', req: true, control: `<div class="amount-box"><span class="sym">¥</span><input placeholder="至少 1 元" inputmode="decimal"></div>`, hint: '平台不提供价格参考，定价完全由你决定。' })}
        ${field({ label: '换物说明', control: `<input class="input" placeholder="想换什么？例如：换一本绘本">`, hint: '选择「换物」时必填。' })}
        ${field({ label: '交易方式', control: `<div class="segmented"><div class="seg-opt on">当面自提</div></div>`, hint: 'V1.1 只支持当面自提；送货上门不做。' })}
      </div>
      <div class="banner neutral"><div class="b-desc">禁售烟酒、药品、医疗器械等。发布前请确认物品可合法交易。</div></div>
    `,
    actions: actionBtn({ label: '发布闲置', act: 'submit', arg: '发布成功，商品已在小区内展示' })
  };
}

function screenAnonPublish() {
  return {
    title: '发布',
    back: true,
    body: `
      <div class="banner">
        <div class="b-row">${icon('users')}<span class="b-title">你将以「3 号邻居」的身份发布</span></div>
        <div class="b-desc">邻居们看不到你是谁，也无法联系你。</div>
      </div>
      <div class="form-card" style="margin-top:10px">
        ${field({ control: `<textarea class="textarea" placeholder="说点什么…" maxlength="500" style="min-height:160px"></textarea><div class="counter">0/500</div>` })}
        ${field({ label: '图片', control: `<div class="img-grid"><div class="img-add">${icon('plus')}</div></div>`, hint: '最多 3 张，可不传。' })}
      </div>
      <div class="banner neutral"><div class="b-desc">建议别写门牌号和手机号。</div></div>
      <div class="form-card">
        <div class="check-row"><span class="check on">${icon('check')}</span>我已阅读并同意《社区公约》</div>
      </div>
    `,
    actions: actionBtn({ label: '发布', act: 'submit', arg: '发布成功，审核通过后展示' })
  };
}

function screenAnonMine() {
  return {
    title: '我发的',
    back: true,
    body: `
      <div style="height:10px"></div>
      <div class="post-card">
        <div class="post-head"><div class="post-author">3 号邻居</div><span class="post-time">昨天 21:40</span></div>
        <div class="post-content">后门那棵桂花开了，今晚路过能闻到。</div>
        <div class="post-image">${illus('plant', 'sage', '社区照片')}</div>
        <div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="btn danger sm" data-act="toast" data-arg="已删除（原型占位）">删除</button></div>
      </div>
      <div class="post-card">
        <div class="post-head"><div class="post-author">3 号邻居</div><span class="post-time">今天 09:12</span><span class="tag warn" style="margin-left:auto">审核中</span></div>
        <div class="post-content">早上遛狗捡到一把钥匙，放在门卫室了。</div>
      </div>
      <div class="post-card">
        <div class="post-head"><div class="post-author">3 号邻居</div><span class="post-time">昨天 08:30</span><span class="tag gray" style="margin-left:auto">已下架</span></div>
        <div class="post-content">这条内容因包含联系方式，已被下架。</div>
        <div class="hint err" style="margin-top:6px">已下架：请勿在帖子里写手机号和门牌号。</div>
      </div>
    `
  };
}

function screenVerify() {
  return {
    title: '接单认证',
    back: true,
    body: `
      <div class="banner">
        <div class="b-row">${icon('shield')}<span class="b-title">认证免费、永久有效，接单收入全额到手</span></div>
        <div class="b-desc">首次接单前完成认证即可。信息仅用于身份核验与收款。</div>
      </div>
      <div class="form-card" style="margin-top:10px">
        ${field({ label: '姓名', req: true, control: `<input class="input" placeholder="与身份证一致">` })}
        ${field({ label: '身份证号', req: true, control: `<input class="input" placeholder="18 位身份证号" inputmode="text">`, hint: '加密存储，不会展示给其他邻居。' })}
        ${field({ label: '收款方式', req: true, control: `<div class="segmented"><div class="seg-opt on">微信</div><div class="seg-opt">支付宝</div><div class="seg-opt">银行卡</div></div>` })}
        ${field({ label: '收款账号', req: true, control: `<input class="input" placeholder="用于线下收款，不展示给邻居">` })}
        ${field({ label: '手机号', req: true, control: `<input class="input" placeholder="11 位手机号" inputmode="numeric">`, hint: '接单后发布人通过它联系你，只有接了你单的邻居能看见。' })}
      </div>
      <div class="banner neutral"><div class="b-desc">认证信息仅用于核验身份与收款，不会公开。接单收入由发布人线下直接付给你。</div></div>
      <div class="form-card">
        <div class="check-row"><span class="check on">${icon('check')}</span>我已阅读并同意《接单服务协议》</div>
      </div>
    `,
    actions: actionBtn({ label: '提交认证', act: 'submit', arg: '认证已提交，审核通过后可接单' })
  };
}

function screenIncome() {
  return {
    title: '我的收入',
    back: true,
    body: `
      <div class="stat-card">
        <div class="stat"><div class="num money">¥1,240</div><div class="lbl">累计到手</div></div>
        <div class="stat"><div class="num">38</div><div class="lbl">累计单量</div></div>
      </div>
      ${sectionTitle('收入明细')}
      <div class="list-group">
        ${INCOME.map((x) => `<div class="list-item">
          <div class="body-txt"><div style="font-size:14px">${x.title}</div><div class="hint" style="margin-top:2px">${x.date}</div></div>
          <span class="price">+¥${x.amount}</span>
        </div>`).join('')}
      </div>
      <div class="banner neutral"><div class="b-desc">收入由发布人线下直接支付，平台不抽佣、不经手资金。</div></div>
    `
  };
}

function screenWorkbench() {
  return {
    title: '接单工作台',
    back: true,
    body: `
      <div class="stat-card">
        <div class="stat"><div class="num">5</div><div class="lbl">可接任务</div></div>
        <div class="stat"><div class="num money">¥1,240</div><div class="lbl">累计到手</div></div>
      </div>
      ${sectionTitle('可接的任务')}
      ${TASKS.map((t) => taskCard(t, true)).join('')}
      <div class="load-end">已经到底了</div>
    `
  };
}

function screenResidents() {
  return {
    title: '切换小区',
    back: true,
    body: `
      ${searchBar('搜小区名或地址')}
      <div class="list-group">
        ${RESIDENTS.map((r) => `<div class="list-item ${r.on ? 'on' : ''}" data-act="toast" data-arg="已切换到 ${r.name}">
          <span class="ic">${icon('pin')}</span>
          <span class="body-txt"><span class="strong">${r.name}</span><div class="hint" style="margin-top:2px">${r.addr}</div></span>
          ${r.on ? `<span class="tag primary">当前</span>` : `<span class="arrow">${icon('right')}</span>`}
        </div>`).join('')}
      </div>
    `
  };
}

function screenAgreement() {
  return {
    title: '社区公约',
    back: true,
    body: `
      <div class="doc">
        <h2>社区公约</h2>
        <div class="meta">最近更新：2026-12-06 · 适用于社区广场匿名信息流</div>
        <h3>一、这里是什么</h3>
        <p>社区广场是本小区邻居的匿名留言板。你可以发布生活见闻、求助和提醒，但不能私聊、不能评论。</p>
        <h3>二、不能发布什么</h3>
        <p>禁止发布违法、色情、暴力、诈骗、广告、辱骂和他人隐私信息。请不要写门牌号、手机号和身份证号。</p>
        <h3>三、内容审核</h3>
        <p>所有内容会做安全检测，违规的会被下架。审核中、已下架的帖子只对你自己可见。情节严重的会限制发布。</p>
        <h3>四、举报</h3>
        <p>看到违规内容，点帖子右上角的「⋯」举报。我们会尽快处理。</p>
        <div class="note">匿名不等于无法追溯。为处置违规内容，运营人员在必要时可查看发布者的追溯信息。</div>
      </div>
    `
  };
}

/* ---------------- 设计规范 ---------------- */
function screenSpec() {
  const colors = [
    ['--brand', '#FFD100', '主色块 / 装饰（不承载文字）'],
    ['--primary', '#c2410c', '白底文字 / 链接 / 描边按钮'],
    ['--on-primary', '#1f2329', '黄底上的文字'],
    ['--price', '#991b1b', '金额'],
    ['--ok', '#166534', '成功 / 完成'],
    ['--warn', '#78350f', '待处理 / 警示'],
    ['--danger', '#b91c1c', '危险操作'],
    ['--text-1', '#1f2329', '正文'],
    ['--text-2', '#5c636b', '次要文字'],
    ['--text-3', '#646b73', '占位 / 弱化']
  ];
  return {
    title: '设计规范',
    back: true,
    body: `
      <div class="spec">
        <h3>小程序载体约束</h3>
        <p>这次设计以微信小程序为唯一载体，不是通用 App，也不是 H5。</p>
        <div class="template"><div class="idx">1</div><div class="txt"><b>导航栏</b>：用原生导航栏，标题居中；右上角永远留给微信胶囊，页面内不再自建右上操作。</div></div>
        <div class="template"><div class="idx">2</div><div class="txt"><b>tabBar</b>：原生 5 项（首页/大厅/广场/二手/我的），不做中央凸起；tab 页只能 switchTab；图标只能用 81×81 PNG（≤40KB，选中态另配一张）。</div></div>
        <div class="template"><div class="idx">3</div><div class="txt"><b>尺寸</b>：以 750rpx 设计稿为准。正文 30rpx 起，可点热区 ≥88×88rpx。</div></div>
        <div class="template"><div class="idx">4</div><div class="txt"><b>安全区</b>：底部固定操作栏必须 <code>padding-bottom: calc(20rpx + env(safe-area-inset-bottom))</code>，内容区预留等高留白。</div></div>
        <div class="template"><div class="idx">5</div><div class="txt"><b>交互</b>：下拉刷新、wx.showActionSheet、wx.showToast、底部弹层；同页只保留一个加载动画。</div></div>
        <div class="template"><div class="idx">6</div><div class="txt"><b>禁止</b>：非必要自定义导航栏、6 个 tab、进页弹窗、用 toast 报表单错误。</div></div>

        <h3>色彩令牌</h3>
        <p>颜色只走 app.wxss 的令牌（F-8）。黄底黑字，橙红承载白底文字。</p>
        <div class="swatches">
          ${colors.map(([name, hex, use]) => `<div class="swatch"><div class="chip-color" style="background:${hex}"></div><div class="info"><b>${name}</b>${hex}<br>${use}</div></div>`).join('')}
        </div>

        <h3>字号层级（30–50 岁）</h3>
        <div class="type-row"><span class="t" style="font-size:20px">大金额 / 统计</span><span class="m">20px · 40rpx</span></div>
        <div class="type-row"><span class="t" style="font-size:17px">页面标题 / 卡片标题</span><span class="m">17px · 34rpx</span></div>
        <div class="type-row"><span class="t" style="font-size:16px">区块标题 / 主按钮</span><span class="m">16px · 32rpx</span></div>
        <div class="type-row"><span class="t" style="font-size:15px">正文</span><span class="m">15px · 30rpx</span></div>
        <div class="type-row"><span class="t" style="font-size:14px">次要正文</span><span class="m">14px · 28rpx</span></div>
        <div class="type-row"><span class="t" style="font-size:13px">说明 / 标签</span><span class="m">13px · 26rpx</span></div>

        <h3>按钮（一页一个主按钮）</h3>
        <div class="demo-col">
          <button class="btn block">主操作 · 黄底黑字</button>
          <button class="btn ghost block">次要正向 · 橙红描边</button>
          <button class="btn gray block">可撤销 · 灰底</button>
          <button class="btn danger block">危险操作 · 红描边</button>
          <button class="btn block" disabled>禁用态 · 不可点</button>
        </div>

        <h3>标签与筛选</h3>
        <div class="demo">
          <span class="tag primary">待接单</span>
          <span class="tag green">已完成</span>
          <span class="tag warn">审核中</span>
          <span class="tag gray">已下架</span>
        </div>
        <div class="chips-row" style="padding:10px 0 0">
          <span class="chip on">家电</span><span class="chip">家具</span><span class="chip">数码</span>
          <span class="chip filter">${icon('filter')} 筛选</span>
        </div>

        <h3>卡片</h3>
        <div class="task-card" style="margin:0 0 10px">
          <div class="t-title">任务卡：标题两行截断 · 时间 · 地点 · 金额</div>
          <div class="t-meta"><span class="tag primary">待接单</span><span>今天 18:00 前</span></div>
          <div class="t-foot"><span class="price">¥8</span><span class="muted">接单者全额到手</span></div>
        </div>
        <div class="post-card" style="margin:0 0 10px">
          <div class="post-head"><div class="post-author">3 号邻居</div><span class="post-time">昨天 21:40</span><button class="post-more">${icon('more')}</button></div>
          <div class="post-content">帖子卡：单列 · 匿名号 · 时间 · 内容 · 可选 1 图 · 举报入口。</div>
        </div>
        <div class="goods-grid" style="padding:0">
          <div class="goods-card"><div class="goods-img">${illus('table', 'sand')}</div><div class="goods-body"><div class="goods-title">商品卡：双列 · 封面 · 标题两行 · 价格 · 成色</div><div class="goods-price-row"><span class="goods-price">¥120</span><span class="tag gray">几乎全新</span></div></div></div>
          <div class="goods-card"><div class="goods-img">${illus('books', 'sage')}</div><div class="goods-body"><div class="goods-title">商品卡：双列瀑布，一屏更多</div><div class="goods-price-row"><span class="goods-price">¥45</span><span class="tag gray">轻微使用</span></div></div></div>
        </div>

        <h3>内容插画</h3>
        <p>统一 2.5px 线条 + 暖色底，替代灰色占位；插画只做内容底，不承载信息。</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${['plant', 'cat', 'key', 'table', 'books', 'purifier'].map((n, i) => `<div style="width:76px;height:76px;border-radius:8px;overflow:hidden">${illus(n, ['sand', 'sage', 'sky', 'peach'][i % 4])}</div>`).join('')}
        </div>

        <h3>表单</h3>
        <div class="form-card" style="margin:0">
          ${field({ label: '金额', req: true, control: `<div class="amount-box"><span class="sym">¥</span><input placeholder="至少 1 元"></div>`, hint: '错误提示紧贴字段，不用 toast。', hintKind: 'err' })}
        </div>

        <h3>页面模板（5 类）</h3>
        <div class="template"><div class="idx">1</div><div class="txt"><b>信息流页</b>：广场（单列大卡）、首页/大厅/工作台（单列任务卡）。页头 → 信息流 → 固定主操作栏。</div></div>
        <div class="template"><div class="idx">2</div><div class="txt"><b>列表页</b>：二手（双列）、订单、我发的、我的二手。筛选/页签 → 列表 → 分页三态。</div></div>
        <div class="template"><div class="idx">3</div><div class="txt"><b>详情页</b>：任务/订单/二手。概要卡 → 过程与证据 → 固定主操作栏。</div></div>
        <div class="template"><div class="idx">4</div><div class="txt"><b>表单页</b>：发布需求/发布闲置/匿名发布/认证。分组字段 → 行内校验 → 固定提交栏。</div></div>
        <div class="template"><div class="idx">5</div><div class="txt"><b>个人中心页</b>：用户信息 → 订单快捷入口 → 分组列表。订单从一级 tab 下沉到这里。</div></div>
      </div>
    `
  };
}

function screenStates() {
  return {
    title: '状态与空态',
    back: true,
    body: `
      <div class="spec">
        <h3>加载中：骨架与真实卡片同构</h3>
        ${skeletonList(2)}
        <h3>空态（带下一步动作）</h3>
        ${emptyState({ icon: 'package', title: '这个小区暂时没有待接的需求', desc: '你可以自己发一条，邻居看到就会接。', action: { label: '发布一条需求', go: 'publish' } })}
        <h3>空态（页面已有底栏主按钮时不重复 CTA）</h3>
        <div class="empty" style="padding:40px 24px">
          <div class="e-ic">${icon('message')}</div>
          <div class="e-title">这里还没有人说话</div>
          <div class="e-desc">你是这个小区第一个开口的人。<br>点下方「说点什么」开始。</div>
        </div>
        <div class="footbar" style="border-radius:8px;border:1px solid var(--line-strong);margin-top:4px">
          <button class="btn block">${icon('edit')} 说点什么</button>
        </div>
        <h3>分页尾部</h3>
        <div class="load-end">已经到底了 · 数据是完整的</div>
        <h3>表单错误：紧贴字段，不用 toast</h3>
        <div class="form-card" style="margin:0">
          ${field({ label: '金额', req: true, control: `<div class="amount-box" style="outline:1.5px solid var(--danger)"><span class="sym">¥</span><input value="0.5"></div>`, hint: '金额至少 1 元。', hintKind: 'err' })}
        </div>
        <h3>禁用态：文案说明为什么不能点</h3>
        <div class="demo-col" style="margin-top:8px">
          <button class="btn block" disabled>请先勾选社区公约</button>
        </div>
      </div>
    `
  };
}

/* ---------------- 页面注册 ---------------- */
const SCREENS = {
  home: screenHome,
  tasks: screenTasks,
  plaza: screenPlaza,
  'plaza-empty': screenPlazaEmpty,
  market: screenMarket,
  profile: screenProfile,
  orders: screenOrders,
  'order-detail': screenOrderDetail,
  'task-detail': screenTaskDetail,
  'market-detail': screenMarketDetail,
  'market-mine': screenMarketMine,
  'market-order': screenMarketOrder,
  publish: screenPublish,
  'market-publish': screenMarketPublish,
  'anon-publish': screenAnonPublish,
  'anon-mine': screenAnonMine,
  verify: screenVerify,
  income: screenIncome,
  workbench: screenWorkbench,
  residents: screenResidents,
  agreement: screenAgreement,
  spec: screenSpec,
  states: screenStates
};

/* ---------------- 工具条 / 侧栏 ---------------- */
function buildChrome() {
  const toolbar = document.querySelector('.toolbar');
  toolbar.querySelector('.brand').innerHTML = '邻帮 <b>UI V2</b> <span class="sub">微信小程序全页面重构原型 · 20 页 + 设计规范</span>';
  toolbar.querySelector('#me-seg').innerHTML = `
    <button data-me="poster" class="on">小明 · 发布</button>
    <button data-me="worker">小王 · 接单</button>`;

  const nav = document.querySelector('.screen-nav');
  nav.innerHTML = NAV_GROUPS.map((g) => `<div class="nav-group">
    <div class="group-title">${g.title}</div>
    ${g.items.map(([key, label]) => `<div class="nav-link" data-nav="${key}">${label}</div>`).join('')}
  </div>`).join('');

  const select = document.querySelector('#screen-select');
  select.innerHTML = NAV_GROUPS.map((g) => `<optgroup label="${g.title}">${g.items.map(([key, label]) => `<option value="${key}">${label}</option>`).join('')}</optgroup>`).join('');
}

function renderSidebar() {
  document.querySelectorAll('.nav-link').forEach((el) => {
    el.classList.toggle('on', el.dataset.nav === state.screen);
  });
  const select = document.querySelector('#screen-select');
  if (select) select.value = state.screen;
}

function renderTabbar(activeKey) {
  return TABS.map((t) => `<button class="tab ${t.key === activeKey ? 'on' : ''}" data-tab="${t.key}">
    ${icon(t.icon)}<span>${t.label}</span>
  </button>`).join('');
}

/* ---------------- 渲染 ---------------- */
function render() {
  const screen = (SCREENS[state.screen] || SCREENS.home)();
  const navbar = document.querySelector('.navbar');
  const back = document.querySelector('#navbar-back');
  const title = document.querySelector('#navbar-title');

  navbar.classList.toggle('plain', !screen.back);
  back.style.visibility = screen.back ? 'visible' : 'hidden';
  title.textContent = screen.title;

  const body = document.querySelector('#screen-body');
  body.innerHTML = screen.body;
  body.classList.toggle('with-action', !!screen.actions);
  body.classList.toggle('tab-page', !!screen.tab);

  document.querySelector('#screen-foot').innerHTML = screen.actions || '';
  document.querySelector('#screen-tabbar').innerHTML = screen.tab ? renderTabbar(screen.tab) : '';

  // 底部弹层（筛选 / 举报）
  const sheetHost = document.querySelector('#screen-sheet');
  if (state.sheet === 'market-filter') sheetHost.innerHTML = renderFilterSheet();
  else if (state.sheet === 'report') sheetHost.innerHTML = renderReportSheet();
  else sheetHost.innerHTML = '';
  if (state.sheet) {
    sheetHost.querySelector('.sheet-mask').addEventListener('click', (e) => {
      if (e.target.classList.contains('sheet-mask')) closeSheet();
    });
  }

  renderSidebar();
  body.scrollTop = 0;
  if (location.hash !== '#' + state.screen) {
    history.replaceState(null, '', '#' + state.screen);
  }
}

/* ---------------- 弹层 ---------------- */
function renderFilterSheet() {
  const conds = ['全部', '全新', '几乎全新', '轻微使用', '明显使用'];
  const modes = ['全部', '当面自提'];
  return `<div class="sheet-mask"><div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-title">筛选</div>
    <div class="sheet-section"><h4>成色</h4><div class="chips-row" style="padding:0">${chipRow(conds, state.chips.condition, 'condition')}</div></div>
    <div class="sheet-section"><h4>交易方式</h4><div class="chips-row" style="padding:0">${chipRow(modes, state.chips.mode, 'mode')}</div></div>
    <div class="sheet-actions">
      <button class="btn gray" data-act="reset-filter">重置</button>
      <button class="btn" data-act="apply-filter">查看结果</button>
    </div>
  </div></div>`;
}

function renderReportSheet() {
  const reasons = ['垃圾广告', '违法违规', '泄露隐私', '其他'];
  return `<div class="sheet-mask"><div class="sheet">
    <div class="sheet-handle"></div>
    <div class="sheet-title">举报这条内容</div>
    <p class="hint" style="margin-top:0">举报会提交给运营审核。匿名发布不等于无法追溯。</p>
    <div class="sheet-section"><h4>选择原因</h4><div class="chips-row" style="padding:0">${chipRow(reasons, state.reportReason, 'reportReason')}</div></div>
    <div class="sheet-actions">
      <button class="btn gray" data-act="close-sheet">取消</button>
      <button class="btn danger" data-act="submit-report">提交举报</button>
    </div>
  </div></div>`;
}

function openSheet() { state.sheet = 'market-filter'; render(); }
function closeSheet() { state.sheet = null; render(); }

/* ---------------- 交互 ---------------- */
function navigate(screen, push = true) {
  if (!SCREENS[screen]) return;
  if (push && screen !== state.screen) state.stack.push(state.screen);
  state.screen = screen;
  state.sheet = null;
  render();
}

function back() {
  state.screen = state.stack.pop() || 'home';
  render();
}

function switchTab(key) {
  const tab = TABS.find((t) => t.key === key);
  if (!tab) return;
  state.stack = [];
  state.screen = tab.screen;
  render();
}

let toastTimer = null;
function toast(msg) {
  const el = document.querySelector('#screen-toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 1800);
}

function handleAction(el) {
  const act = el.dataset.act;
  const arg = el.dataset.arg || '';
  if (act === 'back') return back();
  if (act === 'capsule') return toast('这是微信小程序的胶囊菜单（原型不可用）');
  if (act === 'toast') return toast(arg || '原型占位');
  if (act === 'submit') return toast(arg || '已提交');
  if (act === 'show-contact') {
    const btn = el;
    const row = btn.closest('.contact-row');
    const phone = row.querySelector('.c-phone');
    if (phone.textContent.includes('****')) {
      phone.textContent = btn.dataset.arg || '13812345678';
      btn.textContent = '拨打';
      btn.classList.remove('ghost');
      btn.classList.add('primary');
      toast('号码已完整显示，可直接拨打');
    } else {
      toast('拨打 13812345678（原型占位）');
    }
    return;
  }
  if (act === 'open-report') {
    state.reportPostId = Number(arg) || null;
    state.sheet = 'report';
    render();
    return;
  }
  if (act === 'submit-report') {
    closeSheet();
    toast('已收到举报，我们会尽快处理');
    return;
  }
  if (act === 'close-sheet') return closeSheet();
  if (act === 'open-filter') return openSheet();
  if (act === 'close-filter') return closeSheet();
  if (act === 'apply-filter') { closeSheet(); toast('已按筛选条件展示'); return; }
  if (act === 'reset-filter') {
    state.chips.condition = '全部';
    state.chips.mode = '全部';
    render();
    return;
  }
  if (act === 'chip') {
    const group = el.dataset.group;
    const value = el.dataset.value;
    if (group === 'reportReason') {
      state.reportReason = value;
      render();
      return;
    }
    if (state.chips[group] !== undefined) {
      state.chips[group] = value;
      render();
    }
    return;
  }
  if (act === 'tab') {
    const group = el.dataset.group;
    const value = el.dataset.value;
    if (group === 'ordersTab') state.ordersTab = value;
    if (group === 'marketMineTab') state.marketMineTab = value;
    render();
    return;
  }
}

/* ---------------- 事件绑定 ---------------- */
document.addEventListener('click', (e) => {
  // 工具条身份
  const me = e.target.closest('[data-me]');
  if (me) {
    state.me = me.dataset.me;
    document.querySelectorAll('#me-seg button').forEach((b) => b.classList.toggle('on', b === me));
    render();
    return;
  }

  // 侧栏
  const nav = e.target.closest('[data-nav]');
  if (nav) {
    state.stack = [];
    navigate(nav.dataset.nav);
    return;
  }

  // tabBar
  const tab = e.target.closest('[data-tab]');
  if (tab) {
    switchTab(tab.dataset.tab);
    return;
  }

  // 页面内跳转
  const go = e.target.closest('[data-go]');
  if (go) {
    navigate(go.dataset.go);
    return;
  }

  // 动作
  const act = e.target.closest('[data-act]');
  if (act) {
    handleAction(act);
    return;
  }

  // 返回
  if (e.target.closest('#navbar-back')) back();
});

document.querySelector('#screen-select').addEventListener('change', (e) => {
  state.stack = [];
  navigate(e.target.value);
});

/* ---------------- 启动 ---------------- */
buildChrome();
const initial = (location.hash || '').replace('#', '');
if (SCREENS[initial]) state.screen = initial;
// 纯净出图模式：只保留手机屏，供设计稿批量截图
const params = new URLSearchParams(location.search);
if (params.get('embed') === '1') document.body.classList.add('embed');
render();
