/* ============================================================
   社区帮扶小程序 · V1.0 可点击原型
   路径 C：不抽佣 / 免费 / 平台不经手资金
   ------------------------------------------------------------
   纯静态原型：无后端、无网络请求，全部数据来自下面的 MOCK。
   目的是在写代码之前，把页面逻辑和点击路径走通。

   细化轮新增：
   ① 双账号演示（顶栏切换「小明 / 小王」）→ 同一浏览器内走完双端闭环
   ② 加载态 / 骨架屏 / 按钮转圈
   ③ 死交互激活：搜索、切换小区、留痕上传、投诉回流 P11、我的投诉
   ④ 金额与时薪口径对齐 docs/05 §2.2 与 docs/02 §4.1（不编数）
   ============================================================ */

/* ---------------- 演示账号 / 小区 ---------------- */

/** 演示账号。u1 / u3 是顶栏可切换的两个身份；其余是邻居。 */
const USERS = {
  u1: { name: '小明', short: '小明', addr: '3栋 1201' },
  u2: { name: '李梅', short: '李**', addr: '5栋 1103' },
  u3: { name: '小王', short: '小王', addr: '7栋 402' },
  u4: { name: '张伟', short: '张**', addr: '3栋 208' },
  u5: { name: '陈静', short: '陈**', addr: '7栋 402' },
};

const RESIDENTS = [
  { id: 'r1', name: '华府名苑' },
  { id: 'r2', name: '锦绣江南' },
  { id: 'r3', name: '蓉江壹号' },
];

/* ---------------- MOCK 数据 ---------------- */

const MOCK = {
  tasks: [
    {
      id: 'T1', title: '帮忙取一下菜鸟驿站的快递，就在我楼下，顺路',
      price: 8, expectAt: '今天 19:00 前', distance: '120m', publisher: 'u4',
      status: 'PENDING', createdAt: '10 分钟前', img: 'express', resident: 'r1', accepted: false,
    },
    {
      id: 'T2', title: '帮忙喂一下猫，猫在阳台猫爬架上，钥匙在物业前台',
      price: 30, expectAt: '今天 18:30–20:00', distance: '260m', publisher: 'u2',
      status: 'PENDING', createdAt: '35 分钟前', img: 'cat', resident: 'r1', accepted: false,
    },
    {
      id: 'T3', title: '帮忙代扔一下垃圾袋，在门口堆了 3 个',
      price: 5, expectAt: '随时', distance: '80m', publisher: 'u1',
      status: 'PENDING', createdAt: '2 小时前', img: 'trash', resident: 'r1', accepted: false,
    },
    {
      id: 'T4', title: '打印 3 页论文，A4 双面，店在小区南门',
      price: 12, expectAt: '今天 21:00 前', distance: '450m', publisher: 'u1',
      status: 'ACCEPTED', createdAt: '今天 09:12', img: 'print', resident: 'r1', accepted: true,
    },
    {
      id: 'T5', title: '帮忙签收一下生鲜快递，放在驿站门口就行',
      price: 6, expectAt: '今天 20:00 前', distance: '200m', publisher: 'u2',
      status: 'PENDING', createdAt: '1 小时前', img: 'express', resident: 'r2', accepted: false,
    },
    {
      id: 'T6', title: '周末帮忙遛狗一次，小区南门集合',
      price: 25, expectAt: '周六 09:00', distance: '300m', publisher: 'u5',
      status: 'PENDING', createdAt: '3 小时前', img: 'cat', resident: 'r2', accepted: false,
    },
    {
      id: 'T7', title: '帮忙收一下快递柜的三个包裹',
      price: 4, expectAt: '随时', distance: '150m', publisher: 'u4',
      status: 'PENDING', createdAt: '40 分钟前', img: 'express', resident: 'r3', accepted: false,
    },
  ],

  // 订单（线下转账 + 双向确认）。publisher / worker 存账号 id
  orders: [
    {
      id: 'O20261204001', taskId: 'T4', title: '打印 3 页论文，A4 双面，店在小区南门',
      price: 12, publisher: 'u1', worker: 'u3', resident: 'r1',
      status: 'IN_SERVICE', payStatus: 'UNPAID',
      timeline: [
        { t: '今天 09:12', m: '发布需求', done: true },
        { t: '今天 09:26', m: '小王 接单', done: true },
        { t: '今天 09:40', m: '小王 开始服务', done: true },
      ],
      traces: [], reviewed: false, complained: false,
    },
    {
      id: 'O20261203007', taskId: 'T2', title: '帮忙喂一下猫，猫在阳台猫爬架上',
      price: 30, publisher: 'u2', worker: 'u1', resident: 'r1',
      status: 'COMPLETED', payStatus: 'RECEIVED',
      timeline: [
        { t: '昨天 20:10', m: '发布需求', done: true },
        { t: '昨天 20:22', m: '小明 接单', done: true },
        { t: '昨天 21:05', m: '小明 开始服务', done: true },
        { t: '昨天 21:20', m: '小明 上传留痕照片', done: true },
        { t: '昨天 21:35', m: '李** 点「我已付款」', done: true },
        { t: '昨天 21:40', m: '小明 点「已收到款」', done: true },
        { t: '昨天 21:52', m: '李** 验收通过', done: true },
      ],
      traces: ['cat', 'express'], reviewed: true, complained: false,
    },
  ],

  // 收入流水（V1.0 无支付单、无分账表；流水来源是「双方确认的金额」）
  incomes: [
    { id: 'I1', uid: 'u1', time: '12-03 21:40', amount: 30.00, title: '帮忙喂一下猫', order: 'O20261203007' },
    { id: 'I2', uid: 'u3', time: '12-02 18:20', amount: 8.00, title: '帮忙取快递', order: 'O20261202004' },
    { id: 'I3', uid: 'u1', time: '12-01 10:05', amount: 12.00, title: '代取快递（大件）', order: 'O20261201002' },
  ],

  // 投诉后台队列。初始一条是别的邻居的，用于演示运营视角
  complaints: [
    {
      id: 'C20261204001', order: 'O20261203012', title: '帮忙喂猫，猫没喂到',
      publisher: 'u2', worker: 'u5', reason: '未按约定时间服务',
      status: 'OPEN', createdAt: '今天 10:20',
      evidence: [
        ['订单号', 'O20261203012'],
        ['任务金额', '¥30.00'],
        ['约定时间', '12-03 18:30–20:00'],
        ['接单时间', '12-03 18:35'],
        ['留痕照片', '2 张（点击查看）'],
        ['付款确认', '发布人已点「我已付款」；接单人未点「已收到款」'],
      ],
      note: '发布人称 20:30 到家时猫粮未动，小区门禁记录显示接单人 21:40 才离楼。',
    },
  ],

  // 二手商品（路径 C：平台零资金落点，无价格参考、无担保、无抽成）
  items: [
    {
      id: 'S1', title: '九成新折叠餐桌',
      desc: '搬家闲置，铝合金框架，桌面无划痕，附带两个折叠凳。',
      price: 80, mode: 'SELL', swapFor: '',
      condition: 'ALMOST_NEW', category: 'FURNITURE', trade: 'PICKUP',
      building: '3栋 1201', images: ['sofa'], seller: 'u1', buyer: null,
      status: 'ON_SALE', wanted: 3, createdAt: '30 分钟前', resident: 'r1',
    },
    {
      id: 'S2', title: '小米台灯 1S（几乎全新）',
      desc: '只用过两个月，亮度可调，无划痕，配件齐全。',
      price: 45, mode: 'SELL', swapFor: '',
      condition: 'ALMOST_NEW', category: 'DIGITAL', trade: 'PICKUP',
      building: '7栋 402', images: ['laptop'], seller: 'u3', buyer: null,
      status: 'ON_SALE', wanted: 5, createdAt: '2 小时前', resident: 'r1',
    },
    {
      id: 'S3', title: '儿童安全座椅（0-4 岁）',
      desc: '孩子大了用不上，isofix 接口，配件洗过一次。',
      price: 120, mode: 'SELL', swapFor: '',
      condition: 'LIGHT_USE', category: 'BABY', trade: 'DELIVER',
      building: '3栋 208', images: ['stroller'], seller: 'u3', buyer: null,
      status: 'ON_SALE', wanted: 2, createdAt: '5 小时前', resident: 'r1',
    },
    {
      id: 'S4', title: '闲置电风扇（送完即止）',
      desc: '夏天用不着了，遥控和扇头都正常，自己来拿。',
      price: 0, mode: 'GIFT', swapFor: '',
      condition: 'LIGHT_USE', category: 'APPLIANCE', trade: 'PICKUP',
      building: '5栋 1103', images: ['fridge'], seller: 'u2', buyer: null,
      status: 'ON_SALE', wanted: 8, createdAt: '昨天', resident: 'r1',
    },
    {
      id: 'S5', title: '《计算机程序的构造和解释》',
      desc: '读了一半，不要了，换点什么都行。',
      price: 0, mode: 'SWAP', swapFor: '换一盆绿植或一箱书',
      condition: 'HEAVY_USE', category: 'BOOK', trade: 'PICKUP',
      building: '7栋 402', images: ['book'], seller: 'u3', buyer: null,
      status: 'ON_SALE', wanted: 1, createdAt: '昨天', resident: 'r1',
    },
    {
      id: 'S6', title: '旧冰箱（已下架）',
      desc: '已经送人了。',
      price: 0, mode: 'GIFT', swapFor: '',
      condition: 'HEAVY_USE', category: 'APPLIANCE', trade: 'DELIVER',
      building: '5栋 1103', images: ['fridge'], seller: 'u2', buyer: null,
      status: 'OFF_SHELF', wanted: 0, createdAt: '前天', resident: 'r1',
    },
  ],

  // 二手订单。与帮扶订单同构：线下转账 + 双方确认，交割证据是「成色照片」
  itemOrders: [
    {
      id: 'SH20261204001', itemId: 'S2', title: '小米台灯 1S（几乎全新）',
      price: 45, seller: 'u3', buyer: 'u1', resident: 'r1',
      status: 'CONFIRMED', payStatus: 'UNPAID',
      snapshot: '小米台灯 1S（几乎全新）/ 几乎全新 / ¥45.00 / 发布于 12-03',
      timeline: [
        { t: '12-03 20:10', m: '发布闲置', done: true },
        { t: '12-04 09:05', m: '小明 下单购买', done: true },
        { t: '12-04 09:12', m: '小王 确认成交', done: true },
      ],
      handover: [], reviewed: false, complained: false,
    },
    {
      id: 'SH20261204002', itemId: 'S3', title: '儿童安全座椅（0-4 岁）',
      price: 120, seller: 'u3', buyer: 'u1', resident: 'r1',
      status: 'RESERVED', payStatus: 'UNPAID',
      snapshot: '儿童安全座椅（0-4 岁）/ 轻微使用 / ¥120.00 / 发布于 12-04',
      timeline: [
        { t: '12-04 08:40', m: '发布闲置', done: true },
        { t: '12-04 10:02', m: '小明 下单购买', done: true },
      ],
      handover: [], reviewed: false, complained: false,
    },
    {
      id: 'SH20261203008', itemId: 'S4', title: '闲置电风扇（送完即止）',
      price: 0, seller: 'u2', buyer: 'u1', resident: 'r1',
      status: 'COMPLETED', payStatus: 'RECEIVED',
      snapshot: '闲置电风扇（送完即止）/ 轻微使用 / 免费 / 发布于 12-03',
      timeline: [
        { t: '12-03 15:20', m: '发布闲置', done: true },
        { t: '12-03 16:10', m: '小明 下单购买', done: true },
        { t: '12-03 16:30', m: '李** 确认成交', done: true },
        { t: '12-03 17:10', m: '李** 上传成色照片', done: true },
        { t: '12-03 17:40', m: '小明 确认收货', done: true },
      ],
      handover: ['fridge'], reviewed: true, complained: false,
    },
  ],
};

/* ---------------- 状态 ---------------- */

const state = {
  view: 'phone',        // phone | flow | admin
  page: 'P1',
  tab: 'home',          // home | hall | market | orders | me
  me: 'u1',             // 当前登录身份（演示用，可在顶栏切换）
  resident: 'r1',       // 当前小区
  role: 'published',    // P5 列表角色：published | accepted
  // --- 二手街（P12–P16）。显式声明，避免像 pickTask/pickOrder 那样动态挂载 ---
  pickItem: null,       // 当前选中的二手商品 id
  pickShOrder: null,    // 当前选中的二手订单 id
  marketCategory: 'ALL',// 二手街品类筛选（ALL 表示不限）
  marketCondition: 'ALL',// 二手街成色筛选（ALL 表示不限）
  marketRole: 'selling', // P15 的 Tab：selling（我卖出的） | buying（我买到的）
  item: {               // P13 发布二手表单
    title: '', desc: '', price: '', mode: 'SELL', condition: 'ALMOST_NEW',
    category: 'OTHER', trade: 'PICKUP', swapFor: '', images: [],
  },
  itemPayDemo: {},      // 二手订单线下付款状态覆盖（覆盖 itemOrder.payStatus）
  shComplaint: { reason: '货不对板', note: '' },
  shHandover: [],       // P16 交割弹层里待上传的成色照片 kind
  amount: '',           // 发布页金额
  desc: '',             // 发布页描述
  expectAt: '今天 19:00 前',
  imgs: [],             // 发布页已选图片（预设缩略图 kind）
  q: '',                // 搜索词
  payDemo: {},          // 线下付款确认状态（覆盖 order.payStatus）
  verify: { name: '', id: '', bank: '', agree: false },
  verified: { u1: false, u3: false },   // 每个身份独立的认证状态
  review: { score: 0, text: '' },
  reviewBiz: 'HELP',   // 评价归属业务线：HELP（帮扶）| SECONDHAND（二手）。共用一个弹层，靠它分流提交动作
  complaint: { reason: '未按约定时间服务', note: '' },
  traces: [],           // 留痕照片（提交完成时选）
  showAdvice: true,     // 首页软性建议涨价提示
  raisedPrice: false,
  toast: null,
  sheet: null,          // 'complaint' | 'review' | 'trace' | 'resident' | 'mycomplaints' | 'handover' | 'shcomplaint' | null
  adminPick: 0,
  loading: false,       // 页面骨架屏
  busy: null,           // 正在执行的动作名（按钮转圈）
  seen: {},             // 已访问过的页面（首次进入才显示骨架屏）
};

/* ---------------- 工具 ---------------- */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => Number(n).toFixed(2);

/** 缩略图（内联 SVG 转 data URI，无外链） */
const THUMB_SVG = {
  express: `<rect x="10" y="22" width="44" height="30" rx="3" fill="#d9a566" stroke="#a9762f" stroke-width="2"/>
    <rect x="28" y="22" width="8" height="30" fill="#f2e0c6"/><rect x="10" y="33" width="44" height="5" fill="#f2e0c6"/>`,
  cat: `<circle cx="32" cy="36" r="17" fill="#f0a44b"/>
    <path d="M17 24 L18 10 L28 18 Z" fill="#e0913a"/><path d="M47 24 L46 10 L36 18 Z" fill="#e0913a"/>
    <circle cx="25" cy="34" r="2.6" fill="#5a3a1a"/><circle cx="39" cy="34" r="2.6" fill="#5a3a1a"/>
    <path d="M28 42 q4 4 8 0" stroke="#5a3a1a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  trash: `<path d="M19 24 L15 54 L49 54 L45 24 Z" fill="#9aa3ae"/>
    <path d="M23 24 L26 11 L38 11 L41 24 Z" fill="#b9c0c8"/><rect x="24" y="33" width="16" height="4" rx="2" fill="#7d858e"/>`,
  print: `<rect x="16" y="11" width="32" height="42" rx="3" fill="#fff" stroke="#c9ced4" stroke-width="2"/>
    <rect x="22" y="20" width="20" height="3" rx="1.5" fill="#c9ced4"/><rect x="22" y="28" width="20" height="3" rx="1.5" fill="#c9ced4"/>
    <rect x="22" y="36" width="13" height="3" rx="1.5" fill="#c9ced4"/>`,
};
const thumb = (kind) => 'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${THUMB_SVG[kind] || ''}</svg>`);

/* 二手商品缩略图池。与 THUMB_SVG 同风格（扁平色块 + 描边），不引外链。
   为什么单独一个池：二手的品类与帮扶的「需求类型」语义不同，混用一个池会串图。 */
const GOODS_SVG = {
  sofa: `<rect x="8" y="26" width="48" height="18" rx="4" fill="#c9a888" stroke="#9a7a56" stroke-width="2"/>
    <rect x="12" y="16" width="40" height="12" rx="4" fill="#d9bc9c" stroke="#9a7a56" stroke-width="2"/>
    <rect x="10" y="44" width="6" height="8" fill="#9a7a56"/><rect x="48" y="44" width="6" height="8" fill="#9a7a56"/>`,
  fridge: `<rect x="18" y="8" width="28" height="48" rx="4" fill="#e8eef3" stroke="#9fb0bd" stroke-width="2"/>
    <line x1="18" y1="26" x2="46" y2="26" stroke="#9fb0bd" stroke-width="2"/>
    <rect x="40" y="14" width="3" height="8" rx="1.5" fill="#9fb0bd"/><rect x="40" y="30" width="3" height="8" rx="1.5" fill="#9fb0bd"/>`,
  laptop: `<rect x="12" y="14" width="40" height="26" rx="3" fill="#dfe3e8" stroke="#a8b0b8" stroke-width="2"/>
    <rect x="17" y="19" width="30" height="16" fill="#f5f7f9"/>
    <path d="M6 46 L58 46 L52 52 L12 52 Z" fill="#c3c9d0" stroke="#a8b0b8" stroke-width="2"/>`,
  book: `<rect x="14" y="10" width="14" height="44" rx="2" fill="#e07a6b" stroke="#b85c50" stroke-width="2"/>
    <rect x="30" y="14" width="13" height="40" rx="2" fill="#6b9ec9" stroke="#4a7ba5" stroke-width="2"/>
    <rect x="45" y="18" width="12" height="36" rx="2" fill="#8fbf7a" stroke="#6a9a58" stroke-width="2"/>`,
  stroller: `<path d="M14 16 L38 16 L30 34 L20 34 Z" fill="#f0a44b" stroke="#c8801f" stroke-width="2"/>
    <circle cx="22" cy="46" r="7" fill="#9aa3ae" stroke="#6f7883" stroke-width="2"/>
    <circle cx="40" cy="46" r="7" fill="#9aa3ae" stroke="#6f7883" stroke-width="2"/>
    <path d="M38 18 L50 42" stroke="#6f7883" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  bike: `<circle cx="18" cy="40" r="12" fill="none" stroke="#5d7fa8" stroke-width="3"/>
    <circle cx="46" cy="40" r="12" fill="none" stroke="#5d7fa8" stroke-width="3"/>
    <path d="M18 40 L28 24 L44 24 L46 40 M28 24 L34 40 L18 40" stroke="#5d7fa8" stroke-width="3" fill="none" stroke-linecap="round"/>`,
};
const goodsThumb = (kind) => 'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${GOODS_SVG[kind] || ''}</svg>`);

/* 二手缩略图可选池（发布页 / 交割弹层共用） */
const GOODS_POOL = ['sofa', 'fridge', 'laptop', 'book', 'stroller', 'bike'];

const meName = () => USERS[state.me].name;
const residentName = () => (RESIDENTS.find(r => r.id === state.resident) || RESIDENTS[0]).name;
const userLabel = (uid) => {
  const u = USERS[uid];
  return u ? `${u.short}（${u.addr}）` : uid;
};

/** 当前小区 + 搜索词过滤后的可接任务 */
function hallTasks() {
  const q = state.q.trim();
  return MOCK.tasks.filter(t =>
    t.status === 'PENDING' &&
    t.resident === state.resident &&
    (!q || t.title.includes(q) || t.expectAt.includes(q))
  );
}

/** 线下付款确认状态（双向确认，平台只记录状态） */
function payState(order) {
  return state.payDemo[order.id] || order.payStatus; // UNPAID | PAID | RECEIVED
}

/** 收入流水（唯一口径：双方确认的金额） */
function myIncomes(uid = state.me) {
  return MOCK.incomes.filter(i => i.uid === uid);
}
function myIncomeSum(uid = state.me) {
  return myIncomes(uid).reduce((s, i) => s + i.amount, 0);
}
function myOrderCount(uid = state.me) {
  return myIncomes(uid).length;
}

/**
 * 价格提示：宽区间锚点 + 异常价格提醒 + 1 元绝对下限
 * 阈值口径：5.4 元 = 盈亏平衡单均（低于此接单者站不住当地最低时薪，`02` §4.2）
 */
function priceHint(v) {
  const n = parseFloat(v);
  if (!v) return { cls: 'idle', ic: '💡', t: '本小区近期同类需求多在 <b>5–50 元</b> 之间，你可以按实际情况填。' };
  if (isNaN(n)) return { cls: 'err', ic: '⚠️', t: '金额格式不对，请填数字。' };
  if (n < 1) return { cls: 'err', ic: '⚠️', t: '金额不能低于 <b>1 元</b>。' };
  if (n > 500) return { cls: 'warn', ic: '⚠️', t: '这个金额明显高于小区常见水平，确定要发布吗？' };
  if (n < 5.4) return { cls: 'warn', ic: '💡', t: '金额偏低，可能没人接。小区跑腿类一般 <b>8–15 元</b>，可以考虑稍微提高一点。' };
  return { cls: 'ok', ic: '✅', t: '符合小区常见区间。发布人实付 <b>¥' + money(n) + '</b>，<b>接单者全额到手，平台不抽佣</b>。' };
}

/* ---------------- 二手街枚举 ---------------- */

/**
 * 二枚举值 → 中文。与 docs/12 §枚举 完全一致。
 * 为什么单独一份而不复用帮扶的：二手是独立业务线，枚举值不能混用，否则后端校验会串。
 */
const SH_CONDITION = {
  BRAND_NEW: '全新', ALMOST_NEW: '几乎全新', LIGHT_USE: '轻微使用',
  HEAVY_USE: '明显使用', DEFECTIVE: '有瑕疵',
};
const SH_CATEGORY = {
  ALL: '全部', APPLIANCE: '家用电器', FURNITURE: '家具家纺',
  DIGITAL: '数码通讯', BOOK: '图书影音', BABY: '母婴用品', OTHER: '其他闲置',
};
const SH_MODE = { SELL: '出售', GIFT: '免费送', SWAP: '换物' };
const SH_TRADE = { PICKUP: '当面自提', DELIVER: '送货上门' };
const SH_ITEM_STATUS = { ON_SALE: '在售', RESERVED: '已预订', SOLD: '已售出', OFF_SHELF: '已下架' };
const SH_ORDER_STATUS = {
  RESERVED: '已预订', CONFIRMED: '已确认', DELIVERED: '已交付',
  COMPLETED: '已完成', DISPUTED: '投诉中', CANCELLED: '已取消',
};
/**
 * 二手投诉原因：与帮扶的 5 值并存，互不混用。
 * 🔴 买卖双方原因分开 —— 原设计 5 个全是买家视角（「货不对板 / 未收到货 / 卖家未发货」），
 *    但买家也会放鸽子、不付款、约好不取。卖家同样需要投诉入口，
 *    否则「买家不付款」这类纠纷没有归类，只能挤进「其他」。
 */
const SH_COMPLAINT_REASONS_BUYER = ['货不对板', '隐瞒瑕疵', '未收到货', '卖家未发货', '其他'];
const SH_COMPLAINT_REASONS_SELLER = ['买家不付款', '买家放鸽子', '买家恶意压价', '其他'];
/** 二手裁定结果：支持买家 / 支持卖家 / 协商 */
const SH_VERDICT_NAMES = { SUPPORT_BUYER: '支持买家', SUPPORT_SELLER: '支持卖家', NEGOTIATE: '协商' };

/** 商品价格文案：出售显示金额，免费送 / 换物显示「免费」。不显示任何价格参考（P0-3）。 */
function shPriceText(item) {
  return item.mode === 'SELL' ? '¥' + money(item.price) : (item.mode === 'GIFT' ? '免费送' : '换物');
}

/** 二手订单的线下付款确认状态（与帮扶 payState 同构，但状态字典独立） */
function shPayState(order) {
  return state.itemPayDemo[order.id] || order.payStatus; // UNPAID | PAID | RECEIVED
}

/**
 * 二手价格校验。只有两条硬规则，与帮扶的 priceHint 完全不同：
 * SELL 必须 ≥ 1 元（防 0.01 元刷单）；GIFT / SWAP 必须 = 0。
 * 🔴 不给任何区间 / 锚点 / 建议价 —— 平台不对二手定价（P0-3）。
 */
function shPriceCheck(item) {
  const n = parseFloat(item.price);
  if (item.mode !== 'SELL') {
    if (item.price && !isNaN(n) && n !== 0) return { ok: false, t: '「免费送 / 换物」不用填价格，留空即可。' };
    return { ok: true, t: '' };
  }
  if (item.price === '') return { ok: false, t: '卖出的商品要填价格，至少 <b>1 元</b>。' };
  if (isNaN(n)) return { ok: false, t: '价格格式不对，请填数字。' };
  if (n < 1) return { ok: false, t: '价格不能低于 <b>1 元</b>。' };
  return { ok: true, t: '' };
}

/** 我卖出的商品 */
function mySellingItems(uid = state.me) {
  return MOCK.items.filter(i => i.seller === uid);
}
/** 我买到的二手订单 */
function myBuyingOrders(uid = state.me) {
  return MOCK.itemOrders.filter(o => o.buyer === uid);
}
/** 二手街列表：按品类 + 成色筛选（品类只用于浏览检索，不参与定价） */
/**
 * 二手街列表：只按「最新」排，🔴 不提供价格排序。
 * 为什么不做价格排序：`docs/16` P0-4 / `docs/08` §七 —— 按价格排序会实际影响曝光，
 * 等于平台对流量做了裁量，与「平台不管理定价」的红线冲突。
 * 说明卡里原来写的「最新 / 价格」是文案与实现不符，已一并修正。
 */
function marketItems() {
  return MOCK.items
    .filter(i =>
      i.status !== 'OFF_SHELF' &&
      i.resident === state.resident &&
      (state.marketCategory === 'ALL' || i.category === state.marketCategory) &&
      (state.marketCondition === 'ALL' || i.condition === state.marketCondition)
    )
    // 固定顺序：按发布时间倒序。MOCK 里没有时间戳，用数组原序（新发布的 unshift 在最前）
    .slice();
}

/**
 * 交易地点脱敏（P0-8）：只有成交双方看得到完整门牌，其余一律「小区内」。
 * 为什么：门牌能反推到具体住户，泄露给不相干的人等于地址泄露。
 */
function shTradePlace(item) {
  const o = MOCK.itemOrders.find(x => x.itemId === item.id);
  // 当事人 = 卖家本人，或该商品已有订单且自己是买家
  const involved = item.seller === state.me || (o && o.buyer === state.me);
  return involved ? item.building : '小区内';
}

/**
 * 二手投诉窗口：7 天（不是帮扶的 48 小时）。
 * 依据《消保法》第 25 条 —— 网络交易七日无理由退货，异议期按七日算更稳妥。
 *
 * 🔴 但「已完成」不是唯一该允许投诉的状态：
 *  - `CONFIRMED` 卖家迟迟不发货 → 这正是「卖家未发货」，等到完成才能投诉等于强制买家干等
 *  - `DELIVERED` 收货后发现问题 → 更要马上能投诉
 *  - `RESERVED` 买家下了单又不付款、卖家被锁住 → 卖家需要出口
 * 因此开放状态取 `RESERVED / CONFIRMED / DELIVERED / COMPLETED`；
 * 7 天窗口仍然只对「已完成」后的追诉生效（`settleAt + 7 天`），未完成时的投诉不受窗口限制。
 */
function shComplaintOpen(order) {
  if (order.complained) return false;
  return ['RESERVED', 'CONFIRMED', 'DELIVERED', 'COMPLETED'].includes(order.status);
}

/* ---------------- 页面渲染 ---------------- */

const PAGES = {

  /* ===== P1 首页 ===== */
  P1: {
    tab: 'home',
    nav: () => ({ title: residentName(), back: false, right: '' }),
    body: () => `
      <div class="loc-bar">
        <span class="pin">📍</span><span>${residentName()}</span>
        <span class="switch" data-act="switch-resident">切换 ▾</span>
      </div>

      ${state.showAdvice && MOCK.tasks.some(t => t.publisher === state.me && t.status === 'PENDING') ? `
      <div class="advice">
        <div class="a-title">💡 你发布的「代扔垃圾」2 小时还没人接</div>
        <div class="a-desc">
          小区里跑腿类需求一般 <b>8–15 元</b>。你填的是 5 元。<br>
          要不要考虑适当提高一点？（<b>我们不会自动改你的价格</b>，改不改你定）
        </div>
        <div class="a-btns">
          <button class="btn ghost sm" data-act="advice-keep">保持 5 元</button>
          <button class="btn sm" data-act="advice-raise">提到 8 元</button>
        </div>
      </div>` : ''}

      <div class="sec-title">附近邻居的需求（${hallTasks().length} 条待接）</div>
      ${hallTasks().length ? hallTasks().map(taskCard).join('') : `<div class="empty"><div class="e-ic">📭</div>这个小区暂时没有待接的需求</div>`}

      <div class="sec-title">我接过的单</div>
      ${myIncomes().length ? `<div class="card tight">${myIncomes().slice(0, 2).map(i => `
        <div class="list-item" style="cursor:default" data-act="go" data-page="P10">
          <span class="ic">✅</span>
          <div class="body-txt">
            <div class="strong" style="font-size:14px">${esc(i.title)}</div>
            <div class="muted" style="margin-top:2px">${i.time}</div>
          </div>
          <div class="price">+${money(i.amount)}</div>
        </div>`).join('')}</div>` : `<div class="empty" style="padding:30px 20px"><div class="e-ic">🧾</div>还没接过单</div>`}

      <button class="fab" data-act="go" data-page="P2">＋ 发布需求</button>
    `,
    foot: () => '',
  },

  /* ===== P2 发布需求 ===== */
  P2: {
    tab: 'home',
    nav: () => ({ title: '发布需求', back: true, right: '' }),
    body: () => `
      <div class="card tight">
        <div class="field">
          <div class="flabel"><span class="req">*</span>需要什么帮助</div>
          <textarea placeholder="例：帮忙取一下菜鸟驿站的快递，就在我楼下，顺路。&#10;不用选分类，把话说明白就行。" data-act="desc">${esc(state.desc)}</textarea>
        </div>
        <div class="field">
          <div class="flabel">图片（最多 3 张，说明现状更好找人）</div>
          <div class="imgs">
            ${Array.from({ length: 3 }).map((_, i) => `
              <div class="img ${i < state.imgs.length ? 'filled' : ''}" ${i < state.imgs.length ? `style="background-image:url('${thumb(state.imgs[i])}');background-size:cover"` : ''} data-act="add-img">
                ${i < state.imgs.length ? `<span class="x" data-act="del-img" data-i="${i}">✕</span>` : '＋'}
              </div>`).join('')}
          </div>
        </div>
        <div class="field">
          <div class="flabel">期望时间</div>
          <input type="text" value="${esc(state.expectAt)}" data-act="expect" />
        </div>
        <div class="field">
          <div class="flabel">楼栋门牌</div>
          <input type="text" value="${USERS[state.me].addr}" readonly />
        </div>
        <div class="field">
          <div class="flabel"><span class="req">*</span>你愿意付多少</div>
          <div class="amount-box"><span class="sym">¥</span>
            <input type="number" inputmode="decimal" placeholder="0.00" value="${esc(state.amount)}" data-act="amount" />
          </div>
          <div class="price-hint ${priceHint(state.amount).cls}" id="price-hint">
            <span class="hi">${priceHint(state.amount).ic}</span><span>${priceHint(state.amount).t}</span>
          </div>
          <div class="muted" style="margin-top:8px;line-height:1.6">
            平台<b>不抽佣</b>，你填多少，接单者就拿多少（没有中间商）。
          </div>
        </div>
      </div>
      <div class="card" style="background:#fff;border:1px dashed var(--line)">
        <div class="muted" style="line-height:1.7">
          ℹ️ 本版本<b>不设分类</b>，任何需求都能发；<b>平台也不给建议价</b>，只给你一个小区里的大致区间参考。
        </div>
      </div>
    `,
    foot: () => `
      <div class="spacer"></div>
      ${btn('submit-task', '发布', 'flex1')}
    `,
  },

  /* ===== P3 任务大厅 ===== */
  P3: {
    tab: 'hall',
    nav: () => ({ title: '任务大厅', back: false, right: '' }),
    body: () => `
      <div class="loc-bar" style="font-size:13px">
        <span class="pin">📍</span><span>${residentName()}</span>
        <span class="switch" data-act="switch-resident">切换 ▾</span>
      </div>
      <div class="card tight" style="margin-bottom:0">
        <div class="list-item" style="cursor:default;border-bottom:0">
          <span class="ic">🔎</span>
          <div class="body-txt"><input type="text" placeholder="搜一搜：代取 / 喂猫 / 打印…" value="${esc(state.q)}" data-act="q" style="width:100%;border:0;outline:0;font-size:14px;font-family:inherit" /></div>
          ${state.q ? '<span class="muted" data-act="clear-q" style="cursor:pointer">✕</span>' : ''}
        </div>
      </div>
      <div class="sec-title" id="hall-title">可接任务 · ${hallTasks().length} 条</div>
      <div id="hall-list">
        ${hallTasks().length ? hallTasks().map(taskCard).join('') : `<div class="empty"><div class="e-ic">🔍</div>没找到匹配的任务<br><span style="font-size:12px">换个关键词，或看看其他小区</span></div>`}
      </div>
      <div class="card" style="text-align:center;cursor:pointer" data-act="go" data-page="P7">
        <span class="strong">我的接单工作台 →</span>
        <div class="muted" style="margin-top:4px">本月接单 ${myOrderCount()} 单 · 到手 ¥${money(myIncomeSum())}</div>
      </div>
    `,
    foot: () => '',
  },

  /* ===== P4 任务详情 ===== */
  P4: {
    tab: 'hall',
    nav: () => ({ title: '任务详情', back: true, right: '' }),
    body: () => {
      const t = MOCK.tasks.find(x => x.id === state.pickTask) || MOCK.tasks[0];
      return `
      <div class="card">
        <div class="strong" style="font-size:16px;line-height:1.5">${esc(t.title)}</div>
        <div class="row" style="margin-top:10px">
          <span class="price big">¥${money(t.price)}</span>
          <span class="muted">接单者全额到手 · 平台不抽佣</span>
        </div>
        <div class="hr"></div>
        <div class="row between"><span class="muted">发布人</span><span>${userLabel(t.publisher)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">期望时间</span><span>${esc(t.expectAt)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">距离</span><span>${t.distance}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">发布时间</span><span>${t.createdAt}</span></div>
        ${t.img ? `<div class="hr"></div><div class="row" style="gap:8px">
          <img class="thumb" src="${thumb(t.img)}" alt="发布人附图" />
          <div class="muted" style="flex:1">发布人附了图（原型用占位缩略图）</div>
        </div>` : ''}
        <div class="hr"></div>
        <div class="muted" style="line-height:1.7">
          💡 小区里跑腿类需求常见 <b>8–15 元</b>。这个价在常见区间内，<b>接不接你定，平台不派单</b>。
        </div>
      </div>`;
    },
    foot: () => {
      const t = MOCK.tasks.find(x => x.id === state.pickTask) || MOCK.tasks[0];
      if (t.accepted) return `<div class="spacer"></div><button class="btn gray" style="flex:1" disabled>已有人接单</button>`;
      return `
        <button class="btn ghost" data-act="go" data-page="P3">返回</button>
        <div class="spacer"></div>
        ${btn('accept', '我要接单', 'flex1')}`;
    },
  },

  /* ===== P5 我的订单 ===== */
  P5: {
    tab: 'orders',
    nav: () => ({ title: '我的订单', back: false, right: '' }),
    body: () => {
      const list = state.role === 'published'
        ? MOCK.orders.filter(o => o.publisher === state.me)
        : MOCK.orders.filter(o => o.worker === state.me);
      return `
      <div class="card tight" style="padding:0;display:flex">
        <div class="list-item ${state.role === 'published' ? 'on' : ''}" style="flex:1;justify-content:center;border-bottom:0" data-act="role" data-role="published">我发布的</div>
        <div class="list-item ${state.role === 'accepted' ? 'on' : ''}" style="flex:1;justify-content:center;border-bottom:0" data-act="role" data-role="accepted">我接的</div>
      </div>
      ${list.length ? list.map(orderCard).join('') : `<div class="empty"><div class="e-ic">📋</div>${state.role === 'published' ? '你还没发布过需求' : '你还没接过单'}</div>`}`;
    },
    foot: () => '',
  },

  /* ===== P6 订单详情 ===== */
  P6: {
    tab: 'orders',
    nav: () => ({ title: '订单详情', back: true, right: '' }),
    body: () => {
      const o = MOCK.orders.find(x => x.id === state.pickOrder) || MOCK.orders[0];
      const ps = payState(o);
      const isPublisher = o.publisher === state.me;
      const isWorker = o.worker === state.me;
      const steps = [
        { k: 'UNPAID', n: '待付款' }, { k: 'PAID', n: '我已付款' }, { k: 'RECEIVED', n: '已收到款' },
      ];
      const cur = steps.findIndex(s => s.k === ps);
      return `
      <div class="card">
        <div class="row between">
          <span class="strong" style="font-size:15px">${esc(o.title)}</span>
          <span class="price big">¥${money(o.price)}</span>
        </div>
        <div class="muted" style="margin-top:6px">订单号 ${o.id}</div>
      </div>

      <div class="paybox">
        <div class="pb-title">💸 线下转账 · 双方确认</div>
        <div class="pb-note">
          平台<b>不经手这笔钱</b>，请直接转账给对方。转完在下面点一下，
          <b>双方都点了</b>才算完成。点错了要改，走「我要投诉」，不能自己撤回。
        </div>
        <div class="pay-steps">
          ${steps.map((s, i) => `<div class="ps ${i <= cur ? 'on' : ''}"><div class="d">${i < cur ? '✓' : i + 1}</div>${s.n}</div>`).join('<div class="ar">›</div>')}
        </div>
        ${!isPublisher && !isWorker ? `
          <div class="muted" style="text-align:center">你不是这个订单的双方，只能查看</div>` : `
        <div class="row" style="gap:8px">
          ${isPublisher && ps === 'UNPAID' ? btn('pay-confirm', '我已付款', 'block') : ''}
          ${isWorker && ps === 'UNPAID' ? `<div class="muted" style="flex:1;text-align:center">等对方付款</div>` : ''}
          ${isWorker && ps === 'PAID' ? btn('pay-received', '已收到款', 'block') : ''}
          ${ps === 'RECEIVED' ? `<div class="muted" style="flex:1;text-align:center">✅ 双方已确认收款</div>` : ''}
        </div>
        ${isPublisher && ps === 'PAID' ? `<div class="muted" style="margin-top:8px;text-align:center">等对方点「已收到款」</div>` : ''}`}
      </div>

      <div class="sec-title">服务过程</div>
      <div class="card">
        <div class="timeline">
          ${o.timeline.map((t, i, arr) => `
            <div class="tl-item ${i === arr.length - 1 ? 'now' : 'done'}">
              <div class="tl-left"><div class="dot"></div><div class="bar"></div></div>
              <div class="tl-body"><div class="tl-t">${esc(t.m)}</div><div class="tl-m">${esc(t.t)}</div></div>
            </div>`).join('')}
        </div>
      </div>

      <div class="sec-title">留痕照片${o.traces.length ? '' : '（服务完成后上传）'}</div>
      <div class="card">
        ${o.traces.length ? `<div class="imgs">${o.traces.map(x => `<div class="img filled" style="background-image:url('${thumb(x)}');background-size:cover"></div>`).join('')}</div>`
          : `<div class="muted">还没有照片。<b>完成服务时必须至少上传 1 张</b>，这是纠纷时唯一的证据。</div>`}
      </div>

      <div class="sec-title">双方信息</div>
      <div class="card">
        <div class="row between"><span class="muted">发布人</span><span>${userLabel(o.publisher)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">接单人</span><span>${userLabel(o.worker)}</span></div>
        ${(o.publisher === state.me || o.worker === state.me) ? `<div class="row between" style="margin-top:8px"><span class="muted">当前身份</span><span>${meName()}（${o.publisher === state.me ? '发布人' : '接单人'}）</span></div>` : ''}
      </div>`;
    },
    foot: () => {
      const o = MOCK.orders.find(x => x.id === state.pickOrder) || MOCK.orders[0];
      const isPublisher = o.publisher === state.me;
      const isWorker = o.worker === state.me;
      const ps = payState(o);
      const btns = [];
      if (isWorker && o.status === 'ACCEPTED') btns.push(btn('start', '开始服务', 'flex1'));
      if (isWorker && o.status === 'IN_SERVICE') btns.push(btn('open-trace', '提交完成', 'flex1'));
      if (isPublisher && o.status === 'SUBMITTED') btns.push(btn('settle', '验收通过', 'flex1'));
      if (isPublisher && o.status === 'COMPLETED' && !o.reviewed) btns.push(btn('open-review', '去评价', 'flex1'));
      if (isPublisher && o.status === 'IN_SERVICE' && ps === 'PAID')
        btns.push(`<button class="btn ghost" data-act="open-complaint">我要投诉</button>`);
      return btns.join('') || `<div class="muted" style="flex:1;text-align:center">${o.status === 'COMPLETED' ? '订单已完成' : '等待对方操作'}</div>`;
    },
  },

  /* ===== P7 接单工作台 ===== */
  P7: {
    tab: 'hall',
    nav: () => ({ title: '接单工作台', back: true, right: '' }),
    body: () => `
      <div class="card">
        <div class="row between">
          <div><div class="muted">我本月接单</div><div class="strong" style="font-size:22px">${myOrderCount()} 单</div></div>
          <div><div class="muted">我到手</div><div class="price big">¥${money(myIncomeSum())}</div></div>
        </div>
        <div class="hr"></div>
        <div class="muted" style="line-height:1.8">
          💰 平台<b>不抽佣</b>，你收多少就是多少。<br>
          上面是你的实际流水；下面是<b>单小区基准</b>（模型值，V0.0 试点后用实测校准）。
        </div>
      </div>

      <div class="card bench">
        <div class="strong" style="font-size:14px;margin-bottom:8px">📊 小区基准（模型值）</div>
        <div class="row between"><span class="muted">兼职接单者人均到手</span><span>¥1,814 / 月</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">工时口径</span><span>39 小时 / 月</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">基准时薪</span><span class="strong">46.5 元 / 时</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">赣州非全日制最低时薪</span><span>20.9 元 / 时</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">对比</span><span class="strong" style="color:#0a8a4a">2.2 倍 ✅</span></div>
        <div class="muted" style="margin-top:10px;line-height:1.6">
          出处：<code>docs/02</code> §4.1（1,814 ÷ 39 = 46.5）。<br>
          🔴 单均由市场决定，平台<b>不保证</b>这个时薪；单均跌到 4 元时只剩 15.5 元/时。
        </div>
      </div>

      <div class="sec-title">可接任务</div>
      ${hallTasks().length ? hallTasks().map(taskCard).join('') : `<div class="empty"><div class="e-ic">📭</div>当前小区暂无待接任务</div>`}
    `,
    foot: () => '',
  },

  /* ===== P8 我的 ===== */
  P8: {
    tab: 'me',
    nav: () => ({ title: '我的', back: false, right: '' }),
    body: () => `
      <div class="card">
        <div class="row">
          <div style="width:52px;height:52px;border-radius:50%;background:#dff5e9;display:flex;align-items:center;justify-content:center;font-size:24px">👤</div>
          <div style="margin-left:12px">
            <div class="strong" style="font-size:16px">${meName()}</div>
            <div class="muted" style="margin-top:2px">${residentName()} · ${USERS[state.me].addr}</div>
          </div>
        </div>
      </div>

      <div class="sec-title">接单认证</div>
      <div class="card" ${state.verified[state.me] ? '' : 'data-act="go" data-page="P9"'}>
        ${state.verified[state.me] ? `
          <div class="row between">
            <div><div class="strong">已认证</div><div class="muted" style="margin-top:3px">实名 + 收款信息已登记</div></div>
            <span class="tag">✅ 免费 · 永久有效</span>
          </div>` : `
          <div class="row between">
            <div><div class="strong">去认证</div><div class="muted" style="margin-top:3px">填实名 + 收款信息才能接单</div></div>
            <span class="tag orange">免费</span>
          </div>
          <div class="muted" style="margin-top:8px">第一次接单时也会弹出来。</div>`}
      </div>

      <div class="sec-title">我的</div>
      <div class="card tight">
        <div class="list-item" data-act="go" data-page="P10"><span class="ic">💰</span><div class="body-txt">我的收入</div><span class="muted" style="margin-right:6px">¥${money(myIncomeSum())}</span><span class="arrow">›</span></div>
        <div class="list-item" data-act="go" data-page="P5"><span class="ic">📋</span><div class="body-txt">我的订单</div><span class="arrow">›</span></div>
        <div class="list-item" data-act="go" data-page="P15"><span class="ic">🛒</span><div class="body-txt">我的二手</div><span class="muted" style="margin-right:6px">${mySellingItems().length + myBuyingOrders().length} 条</span><span class="arrow">›</span></div>
        <div class="list-item" data-act="open-mycomplaints"><span class="ic">📣</span><div class="body-txt">我的投诉</div><span class="muted" style="margin-right:6px">${myComplaints().length} 条</span><span class="arrow">›</span></div>
        <div class="list-item" data-act="noop" data-msg="原型演示：V1.0 走微信客服，暂未实现"><span class="ic">💬</span><div class="body-txt">联系客服</div><span class="arrow">›</span></div>
        <div class="list-item" data-act="noop" data-msg="原型演示：意见反馈暂未实现"><span class="ic">📝</span><div class="body-txt">意见反馈</div><span class="arrow">›</span></div>
      </div>

      <div class="sec-title">关于</div>
      <div class="card">
        <div class="muted" style="line-height:1.8">
          <b>邻里互助 · 试点版</b><br>
          本平台<b>不抽佣、不收费</b>，钱由邻居之间直接结算。<br>
          平台负责：撮合、留痕、纠纷裁定。<br>
          平台不做：派单、定价、审核接单者。
        </div>
      </div>
    `,
    foot: () => '',
  },

  /* ===== P9 接单认证 ===== */
  P9: {
    tab: 'me',
    nav: () => ({ title: '接单认证', back: true, right: '' }),
    body: () => `
      <div class="banner">
        <div class="b-title">认证免费 · 永久有效</div>
        <div class="b-desc">
          填一次真实姓名和收款方式就能接单，<b>不收费、不审核</b>。<br>
          填这些是为了出事的时候能找到人（纠纷追溯、投诉裁定）。
        </div>
      </div>
      <div class="card tight">
        <div class="field">
          <div class="flabel"><span class="req">*</span>真实姓名</div>
          <input type="text" placeholder="和身份证一致" value="${esc(state.verify.name)}" data-act="v-name" />
        </div>
        <div class="field">
          <div class="flabel"><span class="req">*</span>身份证号</div>
          <input type="text" placeholder="18 位" value="${esc(state.verify.id)}" data-act="v-id" />
        </div>
        <div class="field">
          <div class="flabel"><span class="req">*</span>收款方式</div>
          <div class="row" style="gap:14px">
            <label class="row" style="gap:4px"><input type="radio" name="pay" checked /> 微信</label>
            <label class="row" style="gap:4px"><input type="radio" name="pay" /> 支付宝</label>
            <label class="row" style="gap:4px"><input type="radio" name="pay" /> 银行卡</label>
          </div>
        </div>
        <div class="field">
          <div class="flabel"><span class="req">*</span>收款账号</div>
          <input type="text" placeholder="微信号 / 支付宝账号 / 银行卡号" value="${esc(state.verify.bank)}" data-act="v-bank" />
        </div>
        <div class="field" style="border-bottom:0">
          <label class="row" style="align-items:flex-start;gap:8px;cursor:pointer">
            <input type="checkbox" ${state.verify.agree ? 'checked' : ''} data-act="v-agree" style="margin-top:2px" />
            <span class="muted" style="line-height:1.7">我确认以上信息真实，并同意平台在<b>纠纷裁定</b>时向对方展示我的姓名与收款信息。</span>
          </label>
        </div>
      </div>
      <div class="card" style="background:#fff8ec;border:1px solid rgba(250,157,59,.3)">
        <div class="muted" style="color:#8a6a45;line-height:1.7">
          ⚠️ 这一版<b>不收任何费用</b>，也没有人工审核。<br>
          所以别填假名 —— 填了就要对得起它。
        </div>
      </div>
    `,
    foot: () => `
      <div class="spacer"></div>
      ${btn('submit-verify', '提交认证', 'flex1')}
    `,
  },

  /* ===== P10 我的收入 ===== */
  P10: {
    tab: 'me',
    nav: () => ({ title: '我的收入', back: true, right: '' }),
    body: () => `
      <div class="card">
        <div class="muted">累计到手（平台不抽佣）</div>
        <div class="price big" style="font-size:30px;margin-top:4px">¥${money(myIncomeSum())}</div>
        <div class="hr"></div>
        <div class="row between"><span class="muted">本月单量</span><span>${myOrderCount()} 单</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">单均</span><span>¥${myOrderCount() ? money(myIncomeSum() / myOrderCount()) : '0.00'}</span></div>
      </div>
      <div class="sec-title">收入明细</div>
      <div class="card tight">
        ${myIncomes().length ? myIncomes().map(i => `
          <div class="list-item" style="cursor:default">
            <div class="body-txt">
              <div class="strong" style="font-size:14px">${esc(i.title)}</div>
              <div class="muted" style="margin-top:2px">${i.time} · ${i.order}</div>
            </div>
            <div class="price" style="font-size:16px">+${money(i.amount)}</div>
          </div>`).join('') : `<div class="empty" style="padding:40px 20px"><div class="e-ic">💸</div>还没有收入记录</div>`}
      </div>
      <div class="card bench">
        <div class="strong" style="font-size:14px;margin-bottom:8px">📊 对照：单小区基准</div>
        <div class="row between"><span class="muted">兼职接单者人均</span><span>¥1,814 / 月 · 时薪 46.5 元</span></div>
        <div class="muted" style="margin-top:10px;line-height:1.6">
          出处：<code>docs/02</code> §4.1。🔴 这是<b>模型基准</b>，不是平台承诺；
          单均由市场决定，单均 4 元时基准时薪只剩 15.5 元/时。
        </div>
      </div>
      <div class="card" style="background:#fff8ec;border:1px solid rgba(250,157,59,.3)">
        <div class="muted" style="color:#8a6a45;line-height:1.7">
          💰 收入<b>直接由发布人线下转账给你</b>，平台不经手、不抽成。<br>
          每一笔都有「我已付款 / 已收到款」的双方确认记录，作为结算凭证。
        </div>
      </div>
    `,
    foot: () => '',
  },

  /* ===== P12 二手街 ===== */
  P12: {
    tab: 'market',
    nav: () => ({ title: '二手街', back: false, right: '' }),
    body: () => {
      const list = marketItems();
      return `
      <div class="banner">
        <div class="b-title">同小区邻居的闲置</div>
        <div class="b-desc">
          当面交易 · <b>平台不抽佣不担保</b>，钱你们自己结清。<br>
          平台不评价价格，<b>定价完全由卖家自己决定</b>。
        </div>
      </div>

      <div class="chips">
        ${Object.keys(SH_CATEGORY).map(c => `
          <div class="chip ${state.marketCategory === c ? 'on' : ''}" data-act="sh-category" data-v="${c}">${SH_CATEGORY[c]}</div>`).join('')}
      </div>
      <div class="chips">
        ${['ALL'].concat(Object.keys(SH_CONDITION)).map(c => `
          <div class="chip ${state.marketCondition === c ? 'on' : ''}" data-act="sh-condition" data-v="${c}">${c === 'ALL' ? '全部成色' : SH_CONDITION[c]}</div>`).join('')}
      </div>

      <div class="sec-title">在售闲置 · ${list.length} 件</div>
      ${list.length ? list.map(goodsCard).join('')
        : `<div class="empty"><div class="e-ic">🛒</div>这个小区暂时没有符合条件的闲置<br><span style="font-size:12px">换个分类或成色看看</span></div>`}

      <div class="card" style="text-align:center;cursor:pointer" data-act="go" data-page="P15">
        <span class="strong">我的二手 →</span>
        <div class="muted" style="margin-top:4px">我卖出的 ${mySellingItems().length} 件 · 我买到的 ${myBuyingOrders().length} 单</div>
      </div>

      <div class="card" style="background:#fff;border:1px dashed var(--line)">
        <div class="muted" style="line-height:1.7">
          🔴 平台<b>不担保、不经手资金</b>，买家请<b>当面验货后再付款</b>。<br>
          商品价格由卖家自己定，<b>平台不给价格参考，也不参与定价</b>。
        </div>
      </div>
    `;
    },
    foot: () => `<div class="spacer"></div>${btn('go-publish-item', '＋ 发布闲置', 'flex1')}`,
  },

  /* ===== P13 发布二手 ===== */
  P13: {
    tab: 'market',
    nav: () => ({ title: '发布闲置', back: true, right: '' }),
    body: () => {
      const it = state.item;
      const chk = shPriceCheck(it);
      return `
      <div class="card tight">
        <div class="field">
          <div class="flabel"><span class="req">*</span>商品名称</div>
          <input type="text" placeholder="例：九成新折叠餐桌" value="${esc(it.title)}" data-act="sh-title" />
        </div>
        <div class="field">
          <div class="flabel">商品说明</div>
          <textarea placeholder="用了多久、有没有瑕疵、附带了什么，写清楚省得来回问。&#10;别拍到门牌、门禁、快递单、身份证。" data-act="sh-desc">${esc(it.desc)}</textarea>
        </div>
        <div class="field">
          <div class="flabel">商品图（最多 6 张）</div>
          <div class="imgs">
            ${Array.from({ length: 6 }).map((_, i) => `
              <div class="img ${i < it.images.length ? 'filled' : ''}" ${i < it.images.length ? `style="background-image:url('${goodsThumb(it.images[i])}');background-size:cover"` : ''} data-act="sh-add-img">
                ${i < it.images.length ? `<span class="x" data-act="sh-del-img" data-i="${i}">✕</span>` : '＋'}
              </div>`).join('')}
          </div>
          <div class="muted" style="margin-top:8px;line-height:1.6">
            ⚠️ <b>商品图别拍到门牌、门禁、快递单、身份证</b>。图片是公开的，拍到就等于把住址发出去。
          </div>
        </div>
        <div class="field">
          <div class="flabel">交易方式</div>
          <div class="mode-pick">
            ${Object.keys(SH_MODE).map(m => `
              <div class="mode-opt ${it.mode === m ? 'on' : ''}" data-act="sh-mode" data-v="${m}">${SH_MODE[m]}</div>`).join('')}
          </div>
        </div>
        ${it.mode === 'SWAP' ? `
        <div class="field">
          <div class="flabel"><span class="req">*</span>想换什么</div>
          <input type="text" placeholder="例：换一盆绿植 / 一箱书" value="${esc(it.swapFor)}" data-act="sh-swap" />
        </div>` : ''}
        <div class="field">
          <div class="flabel">成色</div>
          <div class="mode-pick">
            ${Object.keys(SH_CONDITION).map(c => `
              <div class="mode-opt ${it.condition === c ? 'on' : ''}" data-act="sh-condition-pick" data-v="${c}">${SH_CONDITION[c]}</div>`).join('')}
          </div>
        </div>
        <div class="field">
          <div class="flabel">品类</div>
          <div class="mode-pick">
            ${['APPLIANCE', 'FURNITURE', 'DIGITAL', 'BOOK', 'BABY', 'OTHER'].map(c => `
              <div class="mode-opt ${it.category === c ? 'on' : ''}" data-act="sh-category-pick" data-v="${c}">${SH_CATEGORY[c]}</div>`).join('')}
          </div>
        </div>
        <div class="field">
          <div class="flabel">怎么交易</div>
          <div class="mode-pick">
            ${Object.keys(SH_TRADE).map(t => `
              <div class="mode-opt ${it.trade === t ? 'on' : ''}" data-act="sh-trade" data-v="${t}">${SH_TRADE[t]}</div>`).join('')}
          </div>
        </div>
        <div class="field" style="border-bottom:0">
          <div class="flabel">${it.mode === 'SELL' ? '<span class="req">*</span>价格' : '价格（不用填）'}</div>
          ${it.mode === 'SELL' ? `
          <div class="amount-box"><span class="sym">¥</span>
            <input type="number" inputmode="decimal" placeholder="0.00" value="${esc(it.price)}" data-act="sh-price" />
          </div>` : `<div class="muted">「${SH_MODE[it.mode]}」不填价格，发布后显示为「${it.mode === 'GIFT' ? '免费送' : '换物'}」。</div>`}
          ${chk.t ? `<div class="price-hint err" id="sh-price-hint"><span class="hi">⚠️</span><span>${chk.t}</span></div>` : ''}
          <div class="muted" style="margin-top:8px;line-height:1.6">
            🔴 平台<b>不给出任何价格参考</b>，定价完全由你决定；<b>卖家收多少就是多少，平台不抽佣</b>。
          </div>
        </div>
      </div>

      <div class="card" style="background:#fff8ec;border:1px solid rgba(250,157,59,.3)">
        <div class="muted" style="color:#8a6a45;line-height:1.8">
          🚫 <b>禁售清单</b>（发了会被下架）：<br>
          烟酒、处方药与医疗器械、翻新机 / 山寨、<br>
          食品与生鲜、宠物与种苗、<br>
          票据凭证（各类卡券、发票）、<br>
          活体动物、任何需要资质才能经营的商品。
        </div>
      </div>
    `;
    },
    foot: () => `<div class="spacer"></div>${btn('submit-item', '发布闲置', 'flex1')}`,
  },

  /* ===== P14 二手详情 ===== */
  P14: {
    tab: 'market',
    nav: () => ({ title: '商品详情', back: true, right: '' }),
    body: () => {
      const it = MOCK.items.find(x => x.id === state.pickItem) || MOCK.items[0];
      const isSeller = it.seller === state.me;
      const order = MOCK.itemOrders.find(x => x.itemId === it.id && x.status !== 'CANCELLED');
      const involved = isSeller || (order && order.buyer === state.me);
      return `
      <div class="card">
        <div class="goods-grid" style="margin:0">
          ${(it.images.length ? it.images : ['sofa']).map(k => `
            <div class="goods-img" style="background-image:url('${goodsThumb(k)}');background-size:cover"></div>`).join('')}
        </div>
        <div class="row between" style="margin-top:12px">
          <span class="price big">${shPriceText(it)}</span>
          <span class="muted">${it.mode === 'SELL' ? '卖家收多少就是多少，平台不抽佣' : (it.mode === 'GIFT' ? '免费送，自取' : '想换：' + esc(it.swapFor))}</span>
        </div>
        <div class="strong" style="font-size:16px;margin-top:8px">${esc(it.title)}</div>
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          <span class="tag green">${SH_CONDITION[it.condition] || '成色未填'}</span>
          <span class="tag">${SH_CATEGORY[it.category] || '其他闲置'}</span>
          <span class="tag gray">${SH_TRADE[it.trade]}</span>
          ${it.status !== 'ON_SALE' ? `<span class="tag orange">${SH_ITEM_STATUS[it.status]}</span>` : ''}
        </div>
      </div>

      <div class="card">
        <div class="strong" style="font-size:14px;margin-bottom:6px">商品说明</div>
        <div class="muted" style="line-height:1.8">${esc(it.desc) || '卖家没写说明。'}</div>
        <div class="hr"></div>
        <div class="row between"><span class="muted">卖家</span><span>${userLabel(it.seller)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">交易地点</span><span>${esc(shTradePlace(it))}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">发布时间</span><span>${esc(it.createdAt)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">多少人关注</span><span>${it.wanted} 人</span></div>
        ${!involved ? `<div class="muted" style="margin-top:8px">🔒 门牌只对成交双方可见，其他人只看到「小区内」。</div>` : ''}
      </div>

      ${order ? `
      <div class="sec-title">成交快照</div>
      <div class="card">
        <div class="muted" style="line-height:1.7">
          下单时的商品快照（纠纷时按这份判）：<br>
          <b>${esc(order.snapshot)}</b>
        </div>
      </div>` : ''}

      <div class="card" style="background:#fff8ec;border:1px solid rgba(250,157,59,.3)">
        <div class="muted" style="color:#8a6a45;line-height:1.8">
          ⚠️ 平台<b>不担保、不经手资金</b>。买家请<b>当面验货后再付款</b>。<br>
          平台<b>不评价价格、不参与定价</b>，也没有仲裁资金的能力，只做纠纷裁定与归档。
        </div>
      </div>
    `;
    },
    foot: () => {
      const it = MOCK.items.find(x => x.id === state.pickItem) || MOCK.items[0];
      if (it.seller === state.me) {
        if (it.status === 'ON_SALE') return `<div class="spacer"></div>${btn('sh-off-shelf', '下架这个商品', 'flex1')}`;
        return `<div class="muted" style="flex:1;text-align:center">${SH_ITEM_STATUS[it.status] || it.status}</div>`;
      }
      if (it.status !== 'ON_SALE') return `<div class="spacer"></div><button class="btn gray" style="flex:1" disabled>${SH_ITEM_STATUS[it.status] === 'RESERVED' ? '手慢了，这件已经被预订了' : '已下架'}</button>`;
      // 🔴 按钮文案必须是「我要买」而不是「我想要」——「我想要」在二手语境里是「收藏」
      //    （卡片上的「N 人关注」也是这个意思），但这里点一下会生成订单并把商品锁给买家，
      //    卖家被迫回应。叫「我想要」= 暗黑模式级别的期望错配，会直接变成投诉。
      return `<div class="spacer"></div>${btn('sh-reserve', '我要买', 'flex1')}`;
    },
  },

  /* ===== P15 我的二手 ===== */
  P15: {
    tab: 'market',
    nav: () => ({ title: '我的二手', back: true, right: '' }),
    body: () => {
      const selling = state.marketRole === 'selling';
      const items = mySellingItems();
      const orders = myBuyingOrders();
      return `
      <div class="card tight" style="padding:0;display:flex">
        <div class="list-item ${selling ? 'on' : ''}" style="flex:1;justify-content:center;border-bottom:0" data-act="sh-role" data-role="selling">我卖出的</div>
        <div class="list-item ${!selling ? 'on' : ''}" style="flex:1;justify-content:center;border-bottom:0" data-act="sh-role" data-role="buying">我买到的</div>
      </div>

      <div class="sec-title">${selling ? '我卖出的商品' : '我买到的订单'}</div>
      ${selling
        ? (items.length ? items.map(itemCard).join('')
          : `<div class="empty"><div class="e-ic">📦</div>你还没发布过闲置</div>`)
        : (orders.length ? orders.map(shOrderCard).join('')
          : `<div class="empty"><div class="e-ic">🛒</div>你还没买过二手</div>`)}
    `;
    },
    foot: () => `<div class="spacer"></div>${btn('go-publish-item', '＋ 发布闲置', 'flex1')}`,
  },

  /* ===== P16 二手订单详情 ===== */
  P16: {
    tab: 'market',
    nav: () => ({ title: '二手订单', back: true, right: '' }),
    body: () => {
      const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder) || MOCK.itemOrders[0];
      const ps = shPayState(o);
      const isSeller = o.seller === state.me;
      const isBuyer = o.buyer === state.me;
      const steps = [
        { k: 'UNPAID', n: '待付款' }, { k: 'PAID', n: '我已付款' }, { k: 'RECEIVED', n: '已收到款' },
      ];
      const cur = steps.findIndex(s => s.k === ps);
      return `
      <div class="card">
        <div class="row between">
          <span class="strong" style="font-size:15px">${esc(o.title)}</span>
          <span class="price big">${o.price ? '¥' + money(o.price) : '免费'}</span>
        </div>
        <div class="muted" style="margin-top:6px">订单号 ${o.id} · ${SH_ORDER_STATUS[o.status] || o.status}</div>
      </div>

      <div class="paybox">
        <div class="pb-title">💸 线下转账 · 双方确认</div>
        <div class="pb-note">
          二手也是<b>当面结清</b>：平台<b>不经手这笔钱</b>、<b>不担保</b>。
          直接转账给对方，转完在下面点一下，<b>双方都点了</b>才算收付确认。
          点错了要改，走「我要投诉」，不能自己撤回。
        </div>
        <div class="pay-steps">
          ${steps.map((s, i) => `<div class="ps ${i <= cur ? 'on' : ''}"><div class="d">${i < cur ? '✓' : i + 1}</div>${s.n}</div>`).join('<div class="ar">›</div>')}
        </div>
        ${!isSeller && !isBuyer ? `
          <div class="muted" style="text-align:center">你不是这个订单的双方，只能查看</div>` : `
        <div class="row" style="gap:8px">
          ${isBuyer && ps === 'UNPAID' && !['RESERVED', 'CANCELLED', 'DISPUTED'].includes(o.status)
            ? btn('item-pay-confirm', '我已付款', 'block')
            : (isBuyer && ps === 'UNPAID' && o.status === 'RESERVED'
              ? `<div class="muted" style="flex:1;text-align:center">卖家确认成交后再付款</div>` : '')}
          ${isSeller && ps === 'UNPAID' && !['CANCELLED', 'DISPUTED'].includes(o.status) ? `<div class="muted" style="flex:1;text-align:center">等对方付款</div>` : ''}
          ${isSeller && ps === 'PAID' && !['CANCELLED', 'DISPUTED'].includes(o.status) ? btn('item-pay-received', '已收到款', 'block') : ''}
          ${ps === 'RECEIVED' ? `<div class="muted" style="flex:1;text-align:center">✅ 双方已确认收款</div>` : ''}
          ${['CANCELLED', 'DISPUTED'].includes(o.status) ? `<div class="muted" style="flex:1;text-align:center">交易已${SH_ORDER_STATUS[o.status]}</div>` : ''}
        </div>
        ${isBuyer && ps === 'PAID' ? `<div class="muted" style="margin-top:8px;text-align:center">等对方点「已收到款」</div>` : ''}`}
      </div>

      <div class="sec-title">交易过程</div>
      <div class="card">
        <div class="timeline">
          ${o.timeline.map((t, i, arr) => `
            <div class="tl-item ${i === arr.length - 1 ? 'now' : 'done'}">
              <div class="tl-left"><div class="dot"></div><div class="bar"></div></div>
              <div class="tl-body"><div class="tl-t">${esc(t.m)}</div><div class="tl-m">${esc(t.t)}</div></div>
            </div>`).join('')}
        </div>
      </div>

      <div class="sec-title">成色照片${o.handover.length ? '' : '（交割时上传）'}</div>
      <div class="card">
        ${o.handover.length ? `<div class="imgs">${o.handover.map(x => `<div class="img filled" style="background-image:url('${goodsThumb(x)}');background-size:cover"></div>`).join('')}</div>`
          : `<div class="muted">还没有照片。<b>交割时必须至少上传 1 张成色照片</b>，这是纠纷时唯一的证据。</div>`}
      </div>

      <div class="sec-title">成交快照</div>
      <div class="card">
        <div class="muted" style="line-height:1.7">下单时的商品快照（纠纷时按这份判）：<br><b>${esc(o.snapshot)}</b></div>
      </div>

      <div class="sec-title">双方信息</div>
      <div class="card">
        <div class="row between"><span class="muted">卖家</span><span>${userLabel(o.seller)}</span></div>
        <div class="row between" style="margin-top:8px"><span class="muted">买家</span><span>${userLabel(o.buyer)}</span></div>
        ${(isSeller || isBuyer) ? `<div class="row between" style="margin-top:8px"><span class="muted">当前身份</span><span>${meName()}（${isSeller ? '卖家' : '买家'}）</span></div>` : ''}
        <div class="muted" style="margin-top:8px">🔒 完整门牌只对成交双方可见。</div>
      </div>

      ${isBuyer && o.status === 'COMPLETED' && !o.complained ? `
      <div class="card" style="background:#fafafa">
        <div class="muted" style="line-height:1.7">
          二手订单完成后的投诉窗口是 <b>7 天</b>（消保法第 25 条），比帮扶的 48 小时宽。
        </div>
      </div>` : ''}
    `;
    },
    foot: () => {
      const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder) || MOCK.itemOrders[0];
      const isSeller = o.seller === state.me;
      const isBuyer = o.buyer === state.me;
      const btns = [];
      if (isSeller && o.status === 'RESERVED') btns.push(btn('sh-confirm', '确认成交', 'flex1'));
      if (isSeller && o.status === 'CONFIRMED') btns.push(btn('sh-open-handover', '交割（传成色照片）', 'flex1'));
      if (isBuyer && o.status === 'DELIVERED') btns.push(btn('sh-receive', '确认收货', 'flex1'));
      if ((isSeller || isBuyer) && o.status === 'COMPLETED' && !o.reviewed) btns.push(btn('sh-open-review', '去评价', 'flex1'));
      // 投诉：买卖双方都可发起 —— 买家投诉「货不对板 / 未收到货」，卖家投诉「买家放鸽子 / 不付款」。
      // 原因集里有「卖家未发货」却没有卖家侧的原因，是模型缺口（见 docs/16 §七.1）。
      if ((isSeller || isBuyer) && shComplaintOpen(o)) btns.push(`<button class="btn ghost" data-act="sh-open-complaint">我要投诉</button>`);
      // 成交前 + 未付款才给「取消」：否则买家下完单就再也没有出口
      const curPay = state.itemPayDemo[o.id] || o.payStatus;
      if ((isSeller || isBuyer) && ['RESERVED', 'CONFIRMED'].includes(o.status) && curPay === 'UNPAID') {
        // 取消是破坏性动作，用 ghost（描边）弱化，避免和主操作抢视觉权重
        btns.push(`<button class="btn ghost" data-act="sh-cancel">取消交易</button>`);
      }
      if (btns.length) return btns.join('');
      // 没按钮时要说清楚「在等什么、谁在动」，而不是笼统的「等待对方操作」
      const isDone = o.status === 'COMPLETED';
      const isDispute = o.status === 'DISPUTED';
      let waiting = '等待对方操作';
      if (!isDone && !isDispute) {
        if (o.status === 'RESERVED') waiting = isBuyer ? '已下单，等卖家确认成交' : '有个邻居想买，去「我卖出的」确认';
        else if (o.status === 'CONFIRMED') waiting = isBuyer ? '卖家准备交割中' : '等卖家交割并上传成色照片';
        else if (o.status === 'DELIVERED') waiting = isSeller ? '货已交付，等买家确认收货' : '等买家确认收货';
      } else if (isDone) waiting = o.reviewed ? '订单已完成，已评价' : '订单已完成';
      else waiting = '投诉处理中，平台会尽快裁定';
      return `<div class="muted" style="flex:1;text-align:center">${waiting}</div>`;
    },
  },
};

/* ---------------- 任务卡 / 订单卡 ---------------- */

function taskCard(t) {
  return `
  <div class="task-card" data-act="pick-task" data-id="${t.id}">
    ${t.img ? `<img class="t-cover" src="${thumb(t.img)}" alt="" />` : ''}
    <div class="t-title">${esc(t.title)}</div>
    <div class="t-meta">
      <span class="tag ${t.status === 'PENDING' ? 'green' : 'gray'}">${t.status === 'PENDING' ? '待接单' : '已接单'}</span>
      <span>📍${t.distance}</span><span>🕐${esc(t.expectAt)}</span>
    </div>
    <div class="t-foot">
      <span class="price" style="font-size:19px">¥${money(t.price)}</span>
      <span class="muted" style="margin-left:6px">接单者全额到手</span>
      <span class="spacer"></span>
      <span class="muted">${t.createdAt}</span>
    </div>
  </div>`;
}

function orderCard(o) {
  const st = { ACCEPTED: '已接单', IN_SERVICE: '服务中', SUBMITTED: '待验收', COMPLETED: '已完成', DISPUTED: '投诉中' };
  const ps = { UNPAID: '待付款', PAID: '我已付款', RECEIVED: '已收款' };
  return `
  <div class="task-card" data-act="pick-order" data-id="${o.id}">
    <div class="t-title">${esc(o.title)}</div>
    <div class="t-meta">
      <span class="tag">${st[o.status] || o.status}</span>
      <span class="tag gray">${ps[payState(o)]}</span>
    </div>
    <div class="t-foot">
      <span class="price" style="font-size:18px">¥${money(o.price)}</span>
      <span class="spacer"></span>
      <span class="muted">${o.id}</span>
    </div>
  </div>`;
}

/** 二手商品卡（P12 用）。门牌对非当事人脱敏为「小区内」。 */
function goodsCard(it) {
  return `
  <div class="card tight" data-act="pick-item" data-id="${it.id}" style="cursor:pointer">
    <div class="goods-grid">
      ${(it.images.length ? it.images : ['sofa']).map(k => `
        <div class="goods-img" style="background-image:url('${goodsThumb(k)}');background-size:cover"></div>`).join('')}
    </div>
    <div style="margin-top:10px">
      <div class="strong" style="font-size:15px">${esc(it.title)}</div>
      <div class="row between" style="margin-top:6px">
        <span class="price" style="font-size:18px">${shPriceText(it)}</span>
        <span class="muted">👤${it.wanted} 人关注</span>
      </div>
      <div class="t-meta" style="margin-top:8px">
        <span class="tag green">${SH_CONDITION[it.condition] || '成色未填'}</span>
        <span class="tag gray">${SH_CATEGORY[it.category] || '其他闲置'}</span>
        <span>📍${esc(shTradePlace(it))}</span>
      </div>
      <div class="muted" style="margin-top:4px">${esc(it.createdAt)}</div>
    </div>
  </div>`;
}

/** P15「我卖出的」商品卡：卖家侧有「确认成交 / 下架」入口 */
function itemCard(it) {
  const order = MOCK.itemOrders.find(x => x.itemId === it.id && x.status !== 'CANCELLED');
  return `
  <div class="task-card" data-act="pick-item" data-id="${it.id}">
    <div class="t-title">${esc(it.title)}</div>
    <div class="t-meta">
      <span class="tag ${it.status === 'ON_SALE' ? 'green' : 'orange'}">${SH_ITEM_STATUS[it.status] || it.status}</span>
      <span class="tag gray">${SH_CONDITION[it.condition] || '成色未填'}</span>
      <span>👤${it.wanted} 人想要</span>
    </div>
    <div class="t-foot">
      <span class="price" style="font-size:18px">${shPriceText(it)}</span>
      <span class="spacer"></span>
      <span class="muted">${esc(it.createdAt)}</span>
    </div>
    ${order ? `<div class="muted" style="margin-top:6px">已有买家下单：${esc(order.id)}（${SH_ORDER_STATUS[order.status] || order.status}）</div>` : ''}
  </div>`;
}

/** P15「我买到的」二手订单卡 */
function shOrderCard(o) {
  const ps = { UNPAID: '待付款', PAID: '我已付款', RECEIVED: '已收款' };
  return `
  <div class="task-card" data-act="pick-item-order" data-id="${o.id}">
    <div class="t-title">${esc(o.title)}</div>
    <div class="t-meta">
      <span class="tag">${SH_ORDER_STATUS[o.status] || o.status}</span>
      <span class="tag gray">${ps[shPayState(o)]}</span>
    </div>
    <div class="t-foot">
      <span class="price" style="font-size:18px">${o.price ? '¥' + money(o.price) : '免费'}</span>
      <span class="spacer"></span>
      <span class="muted">${o.id}</span>
    </div>
  </div>`;
}

function verifyReady() {
  const v = state.verify;
  return v.name.trim() && v.id.trim().length >= 15 && v.bank.trim() && v.agree;
}

/** 当前身份相关的投诉 */
function myComplaints() {
  return MOCK.complaints.filter(c => c.publisher === state.me || c.worker === state.me);
}

/* ---------------- 渲染 ---------------- */

const PAGE_META = {
  P1: ['P1 首页', '小区定位 + 附近需求 + 悬浮发布入口', [
    '**定位小区**：授权后自动匹配最近小区，拒绝授权或超半径 → 回落手选（`05` F2）',
    '**软性建议涨价提示条**：仅对「发布后长时间无人接」的单出现，给区间参考 + 两个按钮。**平台不自动改价**',
    '**不设品类金刚区**：V1.0 无分类，需求靠自由描述（`05` §2.7）',
    '**底部 Tab 4 个**：首页 / 大厅 / 订单 / 我的',
  ]],
  P2: ['P2 发布需求', '自由描述 + 自填金额 + 区间锚点', [
    '**描述**：自由文本，无分类可选（`05` F3）',
    '**图片 ≤ 3 张**，说明现状',
    '**金额 ≥ 1 元**，低于 1 元后端也会拦（`05` §2.2 绝对下限）',
    '**宽区间锚点**：金额框下方实时显示「小区里常见 5–50 元」——是**区间**，不是建议价',
    '**异常价格提醒**：> 500 元给二次确认；< 5.4 元（盈亏平衡单均）给一句软提示，**都不自动改价**',
    '**明确告知**：平台不抽佣，填多少接单者拿多少',
  ]],
  P3: ['P3 任务大厅', '按小区聚合的可接任务列表', [
    '列表按小区过滤，不按品类过滤（`05` §2.7）',
    '搜索框对标题与期望时间做本地过滤（原型无后端）',
    '底部入口 → **P7 接单工作台**',
  ]],
  P4: ['P4 任务详情', '需求信息 + 接单动作', [
    '**金额区明写**「接单者全额到手 · 平台不抽佣」',
    '**「我要接单」** → 未认证先跳 **P9**，认证完自动回来完成接单（`05` F7）',
    '**不派单**：只能自己抢（`05` §3.3 M5）',
  ]],
  P5: ['P5 我的订单', '我发布的 / 我接的 两个 Tab', [
    '**不设身份开关**，一个账号两个列表并列（`05` §3.2 M1）',
    '每张卡显示订单状态 + 线下付款确认状态',
  ]],
  P6: ['P6 订单详情', '时间线 + 线下转账双方确认 + 留痕', [
    '**线下转账三步**：待付款 → 我已付款 → 已收到款，**双方都点才算完成**（`05` §2.3）',
    '**金额锁定**：订单金额在发布时定死，双方确认时不能改；改价要取消重发（`05` §4.1 坑③）',
    '**「已收到款」≠ 服务完成**：完成仍要提交留痕 + 验收',
    '**留痕照片**是纠纷唯一证据，提交完成时至少 1 张（`05` F5）',
    '**投诉入口** → 证据快照 + 运营裁定（`05` F9）',
  ]],
  P7: ['P7 接单工作台', '我的流水 + 单小区基准 + 可接任务', [
    '**我的金额 = 双方确认的收入流水之和**（V1.0 无支付单、无分账表）',
    '**基准单独一格**：兼职接单者人均 1,814 元/月 ÷ 39 小时 = **46.5 元/时**（`02` §4.1）',
    '对比锚点：赣州非全日制最低时薪 **20.9 元/时** → 2.2 倍',
  ]],
  P8: ['P8 我的', '个人信息 + 接单认证状态', [
    '**认证卡**：未认证显示「去认证 · **免费**」（`05` §2.1.1）',
    '**「关于」块把边界讲白**：平台不抽佣不收费，不派单不定价不审核',
  ]],
  P9: ['P9 接单认证', '实名 + 收款信息，**免费**', [
    '**免费 · 永久有效 · 无人工审核**（`05` §2.1.1）',
    '**只填 3 项**：姓名 / 身份证 / 收款方式 + 账号',
    '**为什么留身份信息**：纠纷追溯与裁定要用；不是准入门槛',
    '**协议要勾**：同意在纠纷裁定时向对方展示姓名与收款信息',
  ]],
  P10: ['P10 我的收入', '收入明细 + 基准对照', [
    '流水来源是**订单**，不是分账流水（V1.0 无支付单、无 `profit_sharing` 表）',
    '写明「平台不经手、不抽成」，结算凭证是双方的「我已付款 / 已收到款」记录',
  ]],
  P12: ['P12 二手街', '同小区闲置 · 分类筛选 · 商品卡', [
    '**顶部横幅**：「同小区邻居的闲置 · 当面交易 · 平台不抽佣不担保」',
    '**品类 chips**（6 个）只用于浏览检索，**不参与任何定价**（`12` §四）',
    '**成色筛选**：全新 / 几乎全新 / 轻微使用 / 明显使用 / 有瑕疵',
    '**门牌脱敏**：非当事人只看到「小区内」，成交双方才看到完整门牌（P0-8）',
    '**🔴 全站不给二手价格参考** —— 没有区间、没有锚点、没有建议价（`04` P0-3）',
    '**列表只按「最新」排，🔴 不提供价格排序** —— 按价格排会实际影响曝光，等于平台裁量流量（`16` P0-4）',
  ]],
  P13: ['P13 发布二手', '标题 / 图 / 成色 / 品类 / 价格 / 交易方式', [
    '**交易模式三选一**：出售（≥ 1 元）/ 免费送（= 0）/ 换物（= 0 且必填「想换什么」）',
    '**图片 ≤ 6 张**，并提示「商品图别拍到门牌 / 门禁 / 快递单 / 身份证」',
    '**🔴 「平台不给出价格参考，定价完全由你决定」** —— 与 P2 的帮扶区间锚点刻意不同',
    '**禁售品清单**必须落地展示（烟酒 / 处方药 / 食品生鲜 / 卡券票据 / 活体 / 需资质商品）',
    '**平台不抽佣**：卖家收多少就是多少',
  ]],
  P14: ['P14 二手详情', '商品详情 + 卖家信息 + 下单入口', [
    '**⚠️ 「平台不担保、不经手资金。买家请当面验货后再付款」**',
    '**成交快照**：下单时把商品信息冻结，纠纷时按这份判',
    '**交易地点脱敏**：非当事人显示「小区内自提」',
    '**「我要买」下单**：点了就生成订单并把商品锁给买家，所以按钮必须叫「我要买」而非「我想要」（后者在二手语境＝收藏）。商品非在售时按钮禁用并提示「手慢了，这件已经被预订了」',
    '卖家视角显示「下架这个商品」',
  ]],
  P15: ['P15 我的二手', '我卖出的 / 我买到的 两个 Tab', [
    '**我卖出的**：卖家侧动作是「确认成交」「下架」',
    '**我买到的**：买家侧动作是「我已付款」「确认收货」',
    '每个列表与 P5 的双 Tab 写法保持一致，不另造交互',
  ]],
  P16: ['P16 二手订单详情', '线下付款三步条 + 时间线 + 成色照片 + 评价 + 投诉', [
    '**线下转账三步**：待付款 → 我已付款 → 已收到款，**双方都点才算完成**（与 P6 同构，独立状态字典）',
    '**「已收到款」≠ 交易完成**：完成仍要「卖家交割（成色照片）」+「买家确认收货」',
    '**成色照片**替代帮扶的「留痕照片」，**交割时至少 1 张**，这是纠纷唯一证据',
    '**投诉窗口 7 天**（不是帮扶的 48 小时，依据消保法第 25 条）',
    '**二手裁定**：`SUPPORT_BUYER` / `SUPPORT_SELLER` / `NEGOTIATE`，与帮扶裁定并存',
  ]],
};

/** 按钮（busy 时转圈） */
function btn(act, label, cls = '') {
  const b = state.busy === act;
  return `<button class="btn ${cls}" data-act="${act}" ${b ? 'disabled' : ''}>${b ? '<span class="spin"></span>' : label}</button>`;
}

function skeleton() {
  return `<div class="skeleton">
    <div class="sk sk-bar" style="width:52%"></div>
    <div class="sk sk-card"></div>
    <div class="sk sk-card"></div>
    <div class="sk sk-card"></div>
  </div>`;
}

function render() {
  const p = PAGES[state.page];
  if (!p) return;
  const nav = p.nav();
  const foot = p.foot ? p.foot() : '';

  $('#navbar-title').textContent = nav.title;
  $('#navbar-back').style.visibility = nav.back ? 'visible' : 'hidden';

  const body = $('#screen-body');
  if (state.loading) body.innerHTML = skeleton();
  else body.innerHTML = p.body();
  // 有悬浮发布按钮的页面要留底部空白，否则 FAB 会压住最后一张卡片
  body.classList.toggle('has-fab', !state.loading && !!$('#screen-body .fab'));
  $('#screen-foot').innerHTML = foot;
  $('#screen-foot').style.display = foot ? 'flex' : 'none';

  const tabbar = $('#screen-tabbar');
  if (p.tab) {
    tabbar.style.display = 'flex';
    tabbar.innerHTML = [
      { k: 'home', t: '首页', ic: '🏠' },
      { k: 'hall', t: '大厅', ic: '📋' },
      { k: 'market', t: '二手', ic: '🛒' },
      { k: 'orders', t: '订单', ic: '📦' },
      { k: 'me', t: '我的', ic: '👤' },
    ].map(t => `<div class="tab ${p.tab === t.k ? 'on' : ''}" data-act="tab" data-tab="${t.k}">
        <span class="ic">${t.ic}</span>${t.t}</div>`).join('');
  } else tabbar.style.display = 'none';

  syncIdentityBar();
  renderNotes();
  renderSheet();
  renderToast();
}

/** 顶栏身份切换器状态 */
function syncIdentityBar() {
  $$('#me-seg button').forEach(b => b.classList.toggle('on', b.dataset.me === state.me));
}

/* ---------------- 局部刷新（不重建 DOM，避免输入时失焦） ---------------- */

function syncPriceHint() {
  const box = $('#price-hint');
  if (!box) return;
  const h = priceHint(state.amount);
  box.className = 'price-hint ' + h.cls;
  box.innerHTML = `<span class="hi">${h.ic}</span><span>${h.t}</span>`;
  const b = $('#screen-foot button[data-act="submit-task"]');
  if (b) b.disabled = !(state.amount && parseFloat(state.amount) >= 1);
}

function syncVerifyBtn() {
  const b = $('#screen-foot button[data-act="submit-verify"]');
  if (b) b.disabled = !verifyReady();
}

/** 二手价格提示的局部刷新（只更新提示条，不整页 render —— 否则输入框失焦） */
function syncShPriceHint() {
  const box = $('#sh-price-hint');
  if (box) {
    const chk = shPriceCheck(state.item);
    box.className = 'price-hint ' + (chk.ok ? 'ok' : 'err');
    box.innerHTML = `<span class="hi">${chk.ok ? '✅' : '⚠️'}</span><span>${chk.ok ? '定价由你自己决定，平台不抽佣。' : chk.t}</span>`;
  }
  const b = $('#screen-foot button[data-act="submit-item"]');
  if (b) b.disabled = !shPriceCheck(state.item).ok;
}

function syncHallList() {
  const list = $('#hall-list');
  if (!list) return;
  list.innerHTML = hallTasks().length
    ? hallTasks().map(taskCard).join('')
    : `<div class="empty"><div class="e-ic">🔍</div>没找到匹配的任务<br><span style="font-size:12px">换个关键词，或看看其他小区</span></div>`;
  const title = $('#hall-title');
  if (title) title.textContent = `可接任务 · ${hallTasks().length} 条`;
}

function renderNotes() {
  const meta = PAGE_META[state.page] || ['—', '', []];
  const jumps = Object.keys(PAGES).filter(k => k !== state.page);
  $('#notes').innerHTML = `
    <span class="n-id">${meta[0]}</span>
    <h2>${meta[1]}</h2>
    <h4>页面逻辑</h4>
    <ul>${meta[2].map(x => `<li>${x}</li>`).join('')}</ul>
    <h4>切换页面</h4>
    <div class="jump">${jumps.map(k => `<button data-act="go" data-page="${k}">${PAGE_META[k][0]}</button>`).join('')}</div>
    <div class="warnbox">
      <b>路径 C 口径提醒</b><br>
      平台<b>不抽佣</b>、<b>不收费</b>、<b>不经手资金</b>。<br>
      钱由发布人和接单者线下转账，平台只记录「我已付款 / 已收到款」两个时间点。<br>
      对应 docs/05-V1.0产品规格.md 的 §2.2 / §2.3 / §2.5。
    </div>`;
}

/* ---------------- 弹层 / Toast ---------------- */

function renderToast() {
  const el = $('#screen-toast');
  if (state.toast) { el.innerHTML = `<div class="toast">${state.toast}</div>`; }
  else el.innerHTML = '';
}

function toast(msg, ms = 1600) {
  state.toast = msg; renderToast();
  clearTimeout(state.toastT);
  state.toastT = setTimeout(() => { state.toast = null; renderToast(); }, ms);
}

function renderSheet() {
  const host = $('#screen-sheet');
  if (!state.sheet) { host.innerHTML = ''; return; }

  if (state.sheet === 'complaint') {
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>我要投诉</h3>
          <div class="field" style="padding-left:0;padding-right:0;border-bottom:0">
            <div class="flabel">投诉原因</div>
            <select style="width:100%" data-act="c-reason">
              ${['未按约定时间服务', '未完成服务', '服务态度问题', '金额争议', '其他'].map(r =>
                `<option ${r === state.complaint.reason ? 'selected' : ''}>${r}</option>`).join('')}
            </select>
          </div>
          <div class="field" style="padding-left:0;padding-right:0;border-bottom:0">
            <div class="flabel">补充说明（可选）</div>
            <textarea placeholder="发生了什么？" data-act="c-note">${esc(state.complaint.note)}</textarea>
          </div>
          <div class="muted" style="line-height:1.7;margin:6px 0 14px">
            提交后系统会自动打包<b>证据快照</b>（订单、时间线、留痕照片、双方声明、金额），
            运营据此裁定。<b>赔付不走平台</b>，平台只裁定与归档。
          </div>
          <button class="btn block" data-act="submit-complaint">提交投诉</button>
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }

  if (state.sheet === 'review') {
    // 评价弹层帮扶与二手共用。提交按钮按业务线分流到 submit-review / sh-submit-review
    const shBiz = state.reviewBiz === 'SECONDHAND';
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>${shBiz ? '评价这次交易' : '评价这次服务'}</h3>
          <div class="center" style="padding:6px 0 14px">
            <div class="stars" data-act="stars">
              ${[1, 2, 3, 4, 5].map(i => `<span class="${i <= state.review.score ? 'on' : ''}" data-act="star" data-n="${i}">★</span>`).join('')}
            </div>
          </div>
          <div class="field" style="padding-left:0;padding-right:0;border-bottom:0">
            <textarea placeholder="${shBiz ? '商品和描述一致吗？卖家态度怎么样（选填）' : '说说这次服务怎么样（选填）'}" data-act="r-text">${esc(state.review.text)}</textarea>
          </div>
          <button class="btn block" style="margin-top:16px" data-act="${shBiz ? 'sh-submit-review' : 'submit-review'}" ${state.review.score ? '' : 'disabled'}>提交评价</button>
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }

  if (state.sheet === 'trace') {
    const avail = ['express', 'cat', 'trash', 'print'].filter(k => !state.traces.includes(k));
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>上传留痕照片</h3>
          <div class="muted" style="line-height:1.7;margin-bottom:14px">
            至少 1 张。这是你在纠纷时<b>唯一的证据</b>。<br>
            原型用预设缩略图代替真实相册。
          </div>
          <div class="imgs" style="margin-bottom:6px">
            ${state.traces.map((k, i) => `
              <div class="img filled" style="background-image:url('${thumb(k)}');background-size:cover">
                <span class="x" data-act="del-trace" data-i="${i}">✕</span>
              </div>`).join('')}
            ${avail.length ? `<div class="img" data-act="add-trace">＋</div>` : ''}
          </div>
          <div class="muted" style="font-size:12px;margin:6px 0 14px">已选 ${state.traces.length} 张</div>
          <button class="btn block" data-act="confirm-finish" ${state.traces.length ? '' : 'disabled'}>提交完成</button>
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }

  if (state.sheet === 'resident') {
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>选择小区</h3>
          <div class="muted" style="line-height:1.7;margin-bottom:12px">
            真小程序这里先请求定位权限；拒绝授权或超半径才回落手选。原型直接给手选列表。
          </div>
          ${RESIDENTS.map(r => {
            const n = MOCK.tasks.filter(t => t.status === 'PENDING' && t.resident === r.id).length;
            return `<div class="list-item" data-act="pick-resident" data-r="${r.id}" style="border-radius:8px;margin-bottom:8px;border:1px solid var(--line)">
              <span class="ic">🏘️</span>
              <div class="body-txt"><div class="strong">${r.name}</div>
                <div class="muted" style="margin-top:2px">${n} 条待接需求</div></div>
              ${r.id === state.resident ? '<span class="tag">当前</span>' : '<span class="arrow">›</span>'}
            </div>`;
          }).join('')}
          <button class="btn block gray" style="margin-top:8px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }

  if (state.sheet === 'mycomplaints') {
    const list = myComplaints();
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>我的投诉</h3>
          ${list.length ? list.map(c => `
            <div class="card" style="margin:8px 0;background:#fafafa">
              <div class="strong">${esc(c.title)}</div>
              <div class="muted" style="margin-top:4px">${c.id} · ${esc(c.reason)}</div>
              <div class="muted" style="margin-top:4px">${c.createdAt} · ${c.status === 'OPEN' ? '待处理' : '已裁定：' + esc(c.verdictName || '')}</div>
            </div>`).join('') : `<div class="empty" style="padding:40px 20px"><div class="e-ic">📣</div>你还没有提交过投诉</div>`}
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">关闭</button>
        </div>
      </div>`;
  }

  /* 二手交割：上传成色照片（P16 卖家侧） */
  if (state.sheet === 'handover') {
    const avail = GOODS_POOL.filter(k => !state.shHandover.includes(k));
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>交割 · 上传成色照片</h3>
          <div class="muted" style="line-height:1.7;margin-bottom:14px">
            至少 1 张。商品当面交接时的<b>实际成色</b>，是纠纷时你唯一的证据。<br>
            卖的是「几乎全新」还是「有明显划痕」，全看这几张图。
          </div>
          <div class="imgs" style="margin-bottom:6px">
            ${state.shHandover.map((k, i) => `
              <div class="img filled" style="background-image:url('${goodsThumb(k)}');background-size:cover">
                <span class="x" data-act="sh-del-handover" data-i="${i}">✕</span>
              </div>`).join('')}
            ${avail.length ? `<div class="img" data-act="sh-add-handover">＋</div>` : ''}
          </div>
          <div class="muted" style="font-size:12px;margin:6px 0 14px">已选 ${state.shHandover.length} 张</div>
          <button class="btn block" data-act="sh-confirm-handover" ${state.shHandover.length ? '' : 'disabled'}>确认交割</button>
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }

  /* 二手投诉（P16 买家侧） */
  if (state.sheet === 'shcomplaint') {
    // 原因集按当前身份决定：买家说「货不对板」，卖家说「买家不付款」，两边混着显示会让运营分类失效
    const shOrder = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    const reasons = shOrder && shOrder.seller === state.me
      ? SH_COMPLAINT_REASONS_SELLER
      : SH_COMPLAINT_REASONS_BUYER;
    // 切换身份后旧原因可能不在新集合里，回落到第一个合法值
    if (!reasons.includes(state.shComplaint.reason)) state.shComplaint.reason = reasons[0];
    host.innerHTML = `
      <div class="mask" data-act="close-sheet">
        <div class="sheet" data-act="sheet-inner">
          <h3>我要投诉（二手交易）</h3>
          <div class="field" style="padding-left:0;padding-right:0;border-bottom:0">
            <div class="flabel">投诉原因</div>
            <select style="width:100%" data-act="sh-c-reason">
              ${reasons.map(r =>
                `<option ${r === state.shComplaint.reason ? 'selected' : ''}>${r}</option>`).join('')}
            </select>
          </div>
          <div class="field" style="padding-left:0;padding-right:0;border-bottom:0">
            <div class="flabel">补充说明（可选）</div>
            <textarea placeholder="商品和描述不符？瑕疵没提前说？写清楚。" data-act="sh-c-note">${esc(state.shComplaint.note)}</textarea>
          </div>
          <div class="muted" style="line-height:1.7;margin:6px 0 14px">
            提交后系统会自动打包<b>证据快照</b>（订单号、成交快照、成色照片、双方声明、金额），
            运营据此裁定。二手投诉与帮扶投诉<b>共用同一个后台队列</b>，
            靠快照里的「业务线」区分。<b>赔付不走平台</b>，平台只裁定与归档。
          </div>
          <button class="btn block" data-act="sh-submit-complaint">提交投诉</button>
          <button class="btn block gray" style="margin-top:10px" data-act="close-sheet">取消</button>
        </div>
      </div>`;
  }
}

/* ---------------- 交互 ---------------- */

/** 页面跳转（首次进入显示骨架屏，像真的一样有加载） */
function go(page) {
  if (state.loading) return;
  state.page = page;
  if (!state.seen[page]) {
    state.seen[page] = true;
    state.loading = true;
    render();
    setTimeout(() => { state.loading = false; render(); }, 220);
  } else render();
}

/** 关键动作：按钮转圈 + 模拟网络延迟 */
function busy(actName, fn, ms = 340) {
  if (state.busy) return;
  state.busy = actName;
  render();
  setTimeout(() => { state.busy = null; fn(); }, ms);
}

/** 完成接单：标记任务 + 生成订单，并进入订单详情（接单者的下一步是「开始服务」） */
function doAccept() {
  const t = MOCK.tasks.find(x => x.id === state.pickTask);
  if (!t) return;
  t.accepted = true;
  t.status = 'ACCEPTED';
  const order = {
    id: 'O20261204' + String(MOCK.orders.length + 1).padStart(2, '0'),
    taskId: t.id, title: t.title, price: t.price,
    publisher: t.publisher, worker: state.me, resident: t.resident,
    status: 'ACCEPTED', payStatus: 'UNPAID',
    timeline: [{ t: '刚刚', m: `${meName()} 接单`, done: true }], traces: [], reviewed: false, complained: false,
  };
  MOCK.orders.unshift(order);
  state.pickOrder = order.id;
  state.page = 'P6';
  render();
  toast('接单成功！记得和对方确认线下转账');
}

const ACTIONS = {
  go: (el) => go(el.dataset.page),
  tab: (el) => {
    const t = el.dataset.tab;
    state.tab = t;
    go({ home: 'P1', hall: 'P3', market: 'P12', orders: 'P5', me: 'P8' }[t]);
  },
  'switch-resident': () => { state.sheet = 'resident'; renderSheet(); },
  'pick-resident': (el) => {
    state.resident = el.dataset.r;
    state.sheet = null;
    render();
    toast(`已切换到 ${residentName()}`);
  },
  noop: (el) => toast(el.dataset.msg || '原型演示：暂未实现'),
  // 弹层内部：占位吞掉点击，避免冒泡到 .mask 触发 close-sheet
  // （必须走 data-act，不能用 onclick=stopPropagation —— 那会连带阻断 document 上的 ACTIONS）
  'sheet-inner': () => {},
  'advice-keep': () => { state.showAdvice = false; render(); toast('好的，保持 5 元不变'); },
  'advice-raise': () => {
    state.showAdvice = false; state.raisedPrice = true;
    const t = MOCK.tasks.find(x => x.id === 'T3'); t.price = 8;
    render(); toast('已把「代扔垃圾」提到 8 元');
  },
  'add-img': () => {
    if (state.imgs.length >= 3) return;
    const pool = ['express', 'cat', 'trash', 'print'];
    const next = pool.find(k => !state.imgs.includes(k));
    if (!next) return;
    state.imgs.push(next);
    render();
  },
  'del-img': (el) => {
    el.stopPropagation();
    state.imgs.splice(Number(el.dataset.i), 1);
    render();
  },
  'submit-task': () => {
    const n = parseFloat(state.amount);
    if (!n || n < 1) { toast('金额不能低于 1 元'); return; }
    busy('submit-task', () => {
      MOCK.tasks.unshift({
        id: 'T' + (MOCK.tasks.length + 1), title: state.desc || '（未填写描述）',
        price: n, expectAt: state.expectAt, distance: '0m', publisher: state.me,
        status: 'PENDING', createdAt: '刚刚', img: state.imgs[0] || null,
        resident: state.resident, accepted: false,
      });
      state.desc = ''; state.amount = ''; state.imgs = []; state.showAdvice = false;
      go('P1');
      toast('发布成功！已在小区里展示');
    });
  },
  'pick-task': (el) => { state.pickTask = el.dataset.id; go('P4'); },
  'pick-order': (el) => { state.pickOrder = el.dataset.id; go('P6'); },
  accept: () => {
    if (!state.verified[state.me]) { go('P9'); toast('接单前先完成一次免费认证'); return; }
    busy('accept', doAccept);
  },
  'submit-verify': () => {
    if (!verifyReady()) return;
    busy('submit-verify', () => {
      state.verified[state.me] = true;
      state.verify = { name: '', id: '', bank: '', agree: false };
      // 认证完成后自动完成接单（不打断用户，不用再点一次「我要接单」）
      if (state.pickTask) {
        const t = MOCK.tasks.find(x => x.id === state.pickTask);
        if (t && !t.accepted) { doAccept(); return; }
        state.page = 'P4'; render();
      } else {
        state.page = 'P8'; render();
        toast('认证完成，欢迎开始接单');
      }
    });
  },
  role: (el) => { state.role = el.dataset.role; render(); },
  'pay-confirm': () => {
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    busy('pay-confirm', () => {
      state.payDemo[o.id] = 'PAID';
      o.timeline.push({ t: '刚刚', m: `${meName()} 点「我已付款」`, done: true });
      render(); toast('已记录，等对方确认收款');
    });
  },
  'pay-received': () => {
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    busy('pay-received', () => {
      state.payDemo[o.id] = 'RECEIVED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 点「已收到款」`, done: true });
      render(); toast('✅ 双方已确认收款');
    });
  },
  start: () => {
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    busy('start', () => {
      o.status = 'IN_SERVICE';
      o.timeline.push({ t: '刚刚', m: `${meName()} 开始服务`, done: true });
      render(); toast('开始服务');
    });
  },
  'open-trace': () => { state.traces = []; state.sheet = 'trace'; renderSheet(); },
  'add-trace': () => {
    const avail = ['express', 'cat', 'trash', 'print'].filter(k => !state.traces.includes(k));
    if (!avail.length) return;
    state.traces.push(avail[0]);
    renderSheet();
  },
  'del-trace': (el) => {
    state.traces.splice(Number(el.dataset.i), 1);
    renderSheet();
  },
  'confirm-finish': () => {
    if (!state.traces.length) { toast('至少上传 1 张留痕照片'); return; }
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    state.sheet = null;
    busy('confirm-finish', () => {
      o.status = 'SUBMITTED';
      o.traces = state.traces.slice();
      o.timeline.push({ t: '刚刚', m: `${meName()} 上传留痕照片`, done: true });
      render(); toast('已提交，等待对方验收');
    });
  },
  settle: () => {
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    busy('settle', () => {
      o.status = 'COMPLETED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 验收通过`, done: true });
      // 结算凭证进收入流水（V1.0 无支付单，流水来源是双方确认的金额）
      MOCK.incomes.unshift({
        id: 'I' + (MOCK.incomes.length + 1), uid: o.worker,
        time: '刚刚', amount: o.price, title: o.title, order: o.id,
      });
      render(); toast('验收通过');
    });
  },
  'open-review': () => { state.reviewBiz = 'HELP'; state.sheet = 'review'; renderSheet(); },
  'open-complaint': () => { state.sheet = 'complaint'; renderSheet(); },
  'open-mycomplaints': () => { state.sheet = 'mycomplaints'; renderSheet(); },
  'close-sheet': () => { state.sheet = null; renderSheet(); },
  'submit-complaint': () => {
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    if (!o) return;
    state.sheet = null;
    busy('submit-complaint', () => {
      o.status = 'DISPUTED';
      o.complained = true;
      o.timeline.push({ t: '刚刚', m: `${meName()} 提交投诉`, done: true });
      // 证据快照：系统在投诉瞬间自动打包
      const ps = payState(o);
      MOCK.complaints.unshift({
        id: 'C20261204' + String(MOCK.complaints.length + 1).padStart(3, '0'),
        order: o.id, title: o.title,
        publisher: o.publisher, worker: o.worker,
        reason: state.complaint.reason, status: 'OPEN', createdAt: '刚刚',
        evidence: [
          ['订单号', o.id],
          ['任务金额', '¥' + money(o.price)],
          ['发布人', userLabel(o.publisher)],
          ['接单人', userLabel(o.worker)],
          ['服务时间线', o.timeline.map(x => x.t + ' ' + x.m).join('；')],
          ['留痕照片', o.traces.length + ' 张（点击查看）'],
          ['付款确认', ps === 'RECEIVED' ? '双方已确认收款' : ps === 'PAID' ? '发布人已点「我已付款」；接单人未点「已收到款」' : '双方均未确认'],
        ],
        note: state.complaint.note || '发布人未补充说明。',
      });
      state.complaint = { reason: '未按约定时间服务', note: '' };
      render();
      toast('投诉已提交，证据快照已打包并进入运营队列');
    });
  },
  star: (el) => { state.review.score = Number(el.dataset.n); renderSheet(); },
  'submit-review': () => {
    if (!state.review.score) return;
    const o = MOCK.orders.find(x => x.id === state.pickOrder);
    if (o) o.reviewed = true;
    state.sheet = null;
    state.review = { score: 0, text: '' };
    state.reviewBiz = 'HELP';
    render(); toast('评价已提交');
  },
  'v-name': (el) => { state.verify.name = el.value; syncVerifyBtn(); },
  'v-id': (el) => { state.verify.id = el.value; syncVerifyBtn(); },
  'v-bank': (el) => { state.verify.bank = el.value; syncVerifyBtn(); },
  'v-agree': (el) => { state.verify.agree = el.checked; syncVerifyBtn(); },
  'pick-complaint': (el) => { state.adminPick = Number(el.dataset.i); renderAdmin(); },
  verdict: (el) => {
    const c = MOCK.complaints[state.adminPick];
    if (!c) return;
    // 二手投诉与帮扶投诉共用同一套后台按钮，但枚举值不同：
    // 帮扶是「用户/接单者」，二手是「买家/卖家」。这里按业务线做语义映射，
    // 保证归档的裁定值落在正确的枚举域里（docs/12）。
    const v = el.dataset.v;
    if (c.bizType === 'SECONDHAND') {
      const map = { SUPPORT_USER: 'SUPPORT_BUYER', SUPPORT_WORKER: 'SUPPORT_SELLER', NEGOTIATE: 'NEGOTIATE' };
      c.verdict = map[v] || v;
      c.verdictName = SH_VERDICT_NAMES[c.verdict] || c.verdict;
    } else {
      const names = { SUPPORT_USER: '支持用户', SUPPORT_WORKER: '支持接单者', NEGOTIATE: '协商' };
      c.verdict = v;
      c.verdictName = names[v] || v;
    }
    c.status = 'RESOLVED';
    renderAdmin();
  },

  /* ===== 二手街（P12–P16） ===== */

  'go-publish-item': () => {
    // 每次进发布页重置表单，避免把上一次的草稿带进来
    state.item = { title: '', desc: '', price: '', mode: 'SELL', condition: 'ALMOST_NEW', category: 'OTHER', trade: 'PICKUP', swapFor: '', images: [] };
    go('P13');
  },
  'pick-item': (el) => { state.pickItem = el.dataset.id; go('P14'); },
  'pick-item-order': (el) => { state.pickShOrder = el.dataset.id; go('P16'); },
  'sh-category': (el) => { state.marketCategory = el.dataset.v; render(); },
  'sh-condition': (el) => { state.marketCondition = el.dataset.v; render(); },
  'sh-role': (el) => { state.marketRole = el.dataset.role; render(); },
  'sh-mode': (el) => {
    state.item.mode = el.dataset.v;
    // 免费送 / 换物必须 = 0：切换时把之前填的价格清掉，避免残留旧金额造成校验失败
    if (state.item.mode !== 'SELL') state.item.price = '';
    render();
  },
  'sh-trade': (el) => { state.item.trade = el.dataset.v; render(); },
  'sh-condition-pick': (el) => { state.item.condition = el.dataset.v; render(); },
  'sh-category-pick': (el) => { state.item.category = el.dataset.v; render(); },
  'sh-add-img': () => {
    if (state.item.images.length >= 6) { toast('最多 6 张'); return; }
    const next = GOODS_POOL.find(k => !state.item.images.includes(k));
    if (!next) return;
    state.item.images.push(next);
    render();
  },
  'sh-del-img': (el) => {
    el.stopPropagation();
    state.item.images.splice(Number(el.dataset.i), 1);
    render();
  },
  'submit-item': () => {
    const it = state.item;
    if (!it.title.trim()) { toast('先填一下商品名称'); return; }
    const chk = shPriceCheck(it);
    if (!chk.ok) { toast('价格填得不对'); return; }
    if (it.mode === 'SWAP' && !it.swapFor.trim()) { toast('换物要写清楚想换什么'); return; }
    busy('submit-item', () => {
      const n = it.mode === 'SELL' ? parseFloat(it.price) : 0;
      MOCK.items.unshift({
        id: 'S' + (MOCK.items.length + 1),
        title: it.title.trim(),
        desc: it.desc.trim(),
        price: n,
        mode: it.mode,
        swapFor: it.mode === 'SWAP' ? it.swapFor.trim() : '',
        condition: it.condition,
        category: it.category,
        trade: it.trade,
        building: USERS[state.me].addr,
        images: it.images.slice(),
        seller: state.me,
        buyer: null,
        status: 'ON_SALE',
        wanted: 0,
        createdAt: '刚刚',
        resident: state.resident,
      });
      state.item = { title: '', desc: '', price: '', mode: 'SELL', condition: 'ALMOST_NEW', category: 'OTHER', trade: 'PICKUP', swapFor: '', images: [] };
      go('P12');
      toast('发布成功！已挂在二手街');
    });
  },
  'sh-reserve': () => {
    const it = MOCK.items.find(x => x.id === state.pickItem);
    if (!it) return;
    // G3：商品非在售不能下单
    if (it.status !== 'ON_SALE') { toast('手慢了，这件已经被预订了'); return; }
    // G1：不能买自己卖的东西
    if (it.seller === state.me) { toast('只有卖家能操作'); return; }
    busy('sh-reserve', () => {
      const order = {
        id: 'SH20261204' + String(MOCK.itemOrders.length + 1).padStart(3, '0'),
        itemId: it.id, title: it.title, price: it.price,
        seller: it.seller, buyer: state.me, resident: it.resident,
        status: 'RESERVED', payStatus: 'UNPAID',
        snapshot: `${it.title} / ${SH_CONDITION[it.condition]} / ${it.mode === 'SELL' ? '¥' + money(it.price) : (it.mode === 'GIFT' ? '免费' : '换物')} / 发布于 ${it.createdAt}`,
        timeline: [
          { t: '刚刚', m: `${meName()} 下单购买`, done: true },
        ],
        handover: [], reviewed: false, complained: false,
      };
      MOCK.itemOrders.unshift(order);
      it.status = 'RESERVED';   // 商品锁给买家，别的人不能再下单
      it.buyer = state.me;
      it.wanted += 1;
      state.pickShOrder = order.id;
      state.marketRole = 'buying';  // 刚下单的是「买到的」，别把人丢到「我卖出的」Tab
      go('P15');
      toast('已下单，等卖家确认成交。卖家确认前不会扣款');
    });
  },
  'sh-confirm': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G1：只有卖家能确认成交
    if (o.seller !== state.me) { toast('只有卖家能操作'); return; }
    if (o.status !== 'RESERVED') { toast('这个订单已经确认过了'); return; }
    busy('sh-confirm', () => {
      o.status = 'CONFIRMED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 确认成交`, done: true });
      const it = MOCK.items.find(x => x.id === o.itemId);
      if (it) it.status = 'SOLD';
      render(); toast('已确认成交，约定交接时间地点');
    });
  },
  'sh-off-shelf': () => {
    const it = MOCK.items.find(x => x.id === state.pickItem);
    if (!it) return;
    // G1：只有卖家能下架
    if (it.seller !== state.me) { toast('只有卖家能操作'); return; }
    if (it.status !== 'ON_SALE') { toast('这个商品现在不能下架'); return; }
    busy('sh-off-shelf', () => {
      it.status = 'OFF_SHELF';
      render(); toast('已下架，二手街里看不到它了');
    });
  },
  'item-pay-confirm': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G2：只有买家能付款确认
    if (o.buyer !== state.me) { toast('只有买家能操作'); return; }
    // 🔴 卖家确认成交之前不许付款：订单还在 RESERVED 时卖家可能根本不打算卖，
    //    此时转钱出去没有任何保障（平台不担保、不退款、不追偿）。
    //    「已确认 / 已交付 / 已完成」才允许点「我已付款」，与 docs/16 §5.3 的守卫一致。
    if (!['CONFIRMED', 'DELIVERED', 'COMPLETED'].includes(o.status)) {
      toast('等卖家确认成交后再付款'); return;
    }
    // 已取消 / 投诉中一律不许确认收款 —— 防止给从未发生的转账补「已收款」
    if (['CANCELLED', 'DISPUTED'].includes(o.status)) { toast('当前状态不能确认付款'); return; }
    busy('item-pay-confirm', () => {
      state.itemPayDemo[o.id] = 'PAID';
      o.timeline.push({ t: '刚刚', m: `${meName()} 点「我已付款」`, done: true });
      render(); toast('已记录，等对方确认收款');
    });
  },
  'item-pay-received': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G2：只有卖家能确认收款
    if (o.seller !== state.me) { toast('等你转完账，由卖家点「已收到款」'); return; }
    busy('item-pay-received', () => {
      state.itemPayDemo[o.id] = 'RECEIVED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 点「已收到款」`, done: true });
      render(); toast('✅ 双方已确认收款');
    });
  },
  'sh-open-handover': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G1：只有卖家能交割
    if (o.seller !== state.me) { toast('只有卖家能操作'); return; }
    if (o.status !== 'CONFIRMED') { toast('还没到交割这一步'); return; }
    state.shHandover = [];
    state.sheet = 'handover';
    renderSheet();
  },
  'sh-add-handover': () => {
    const avail = GOODS_POOL.filter(k => !state.shHandover.includes(k));
    if (!avail.length) return;
    state.shHandover.push(avail[0]);
    renderSheet();
  },
  'sh-del-handover': (el) => {
    state.shHandover.splice(Number(el.dataset.i), 1);
    renderSheet();
  },
  'sh-confirm-handover': () => {
    // G5：交割必须 ≥1 张成色照片
    if (!state.shHandover.length) { toast('至少上传 1 张成色照片，这是唯一证据'); return; }
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    if (o.seller !== state.me) { toast('只有卖家能操作'); return; }
    if (o.status !== 'CONFIRMED') { toast('现在不能交割'); return; }
    state.sheet = null;
    busy('sh-confirm-handover', () => {
      o.status = 'DELIVERED';
      o.handover = state.shHandover.slice();
      o.timeline.push({ t: '刚刚', m: `${meName()} 上传成色照片`, done: true });
      render(); toast('已交割，等买家确认收货');
    });
  },
  'sh-receive': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G2：只有买家能确认收货
    if (o.buyer !== state.me) { toast('只有买家能操作'); return; }
    if (o.status !== 'DELIVERED') { toast('卖家还没交割，暂时不能确认收货'); return; }
    busy('sh-receive', () => {
      o.status = 'COMPLETED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 确认收货`, done: true });
      render(); toast('交易完成，可以互相评价了');
    });
  },
  /**
   * 取消二手订单。
   * 为什么必须有：买家下单后商品被锁（`RESERVED`），如果卖家一直不确认，
   * 买家在这一单上没有任何出口 —— 既不能付款也不能改买别家。
   * 规则：成交前（RESERVED / CONFIRMED）买卖双方都可取消，商品回到「在售」；
   *      已付款（PAID）后不允许单方取消，必须走协商或投诉（钱已经动了，同帮扶口径）。
   */
  'sh-cancel': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    const isParty = o.buyer === state.me || o.seller === state.me;
    if (!isParty) { toast('你不是这个订单的双方'); return; }
    if (!['RESERVED', 'CONFIRMED'].includes(o.status)) { toast('当前状态不能取消，请走投诉'); return; }
    const ps = state.itemPayDemo[o.id] || o.payStatus;
    if (ps !== 'UNPAID') { toast('已确认付款，不能单方取消，请与对方协商或投诉'); return; }
    busy('sh-cancel', () => {
      o.status = 'CANCELLED';
      o.timeline.push({ t: '刚刚', m: `${meName()} 取消交易`, done: true });
      // 商品释放回在售，别人才买得到
      const it = MOCK.items.find(x => x.id === o.itemId);
      if (it && it.status === 'RESERVED') { it.status = 'ON_SALE'; it.buyer = null; }
      render(); toast('已取消，商品重新上架');
    });
  },
  'sh-open-review': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G4：非当事人不能评价
    if (o.seller !== state.me && o.buyer !== state.me) { toast('你不是这个订单的双方'); return; }
    state.review = { score: 0, text: '' };
    state.reviewBiz = 'SECONDHAND';
    state.sheet = 'review';
    renderSheet();
  },
  'sh-open-complaint': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    // G4：非当事人不能投诉
    if (o.seller !== state.me && o.buyer !== state.me) { toast('你不是这个订单的双方'); return; }
    // G6：投诉窗口 7 天
    if (!shComplaintOpen(o)) { toast('订单完成超过 7 天，投诉入口已关闭'); return; }
    state.shComplaint = { reason: '货不对板', note: '' };
    state.sheet = 'shcomplaint';
    renderSheet();
  },
  'sh-submit-complaint': () => {
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    if (o.seller !== state.me && o.buyer !== state.me) { toast('你不是这个订单的双方'); return; }
    if (!shComplaintOpen(o)) { toast('订单完成超过 7 天，投诉入口已关闭'); return; }
    state.sheet = null;
    busy('sh-submit-complaint', () => {
      o.status = 'DISPUTED';
      o.complained = true;
      o.timeline.push({ t: '刚刚', m: `${meName()} 提交投诉`, done: true });
      const ps = shPayState(o);
      // 证据快照：系统在投诉瞬间自动打包。
      // 🔴 二手与帮扶共用 P11 同一个队列，靠「业务线」这一行区分。
      MOCK.complaints.unshift({
        id: 'C20261204' + String(MOCK.complaints.length + 1).padStart(3, '0'),
        order: o.id, title: o.title,
        publisher: o.buyer, worker: o.seller,
        buyer: o.buyer, seller: o.seller,
        bizType: 'SECONDHAND',
        reason: state.shComplaint.reason, status: 'OPEN', createdAt: '刚刚',
        evidence: [
          ['业务线', '二手交易（非邻里互助）'],
          ['订单号', o.id],
          ['商品金额', o.price ? '¥' + money(o.price) : '免费 / 换物'],
          ['买家', userLabel(o.buyer)],
          ['卖家', userLabel(o.seller)],
          ['成交快照', o.snapshot],
          ['交易时间线', o.timeline.map(x => x.t + ' ' + x.m).join('；')],
          ['成色照片', o.handover.length + ' 张（点击查看）'],
          ['付款确认', ps === 'RECEIVED' ? '双方已确认收款' : ps === 'PAID' ? '买家已点「我已付款」；卖家未点「已收到款」' : '双方均未确认'],
        ],
        note: (state.shComplaint.note || '买家未补充说明。') + `（二手交易投诉：买家 ${USERS[o.buyer].name} / 卖家 ${USERS[o.seller].name}）`,
      });
      state.shComplaint = { reason: '货不对板', note: '' };
      render();
      toast('投诉已提交，证据快照已打包并进入运营队列');
    });
  },
  'sh-submit-review': () => {
    if (!state.review.score) return;
    const o = MOCK.itemOrders.find(x => x.id === state.pickShOrder);
    if (!o) return;
    if (o.seller !== state.me && o.buyer !== state.me) { toast('你不是这个订单的双方'); return; }
    o.reviewed = true;
    state.sheet = null;
    state.review = { score: 0, text: '' };
    state.reviewBiz = 'HELP';
    render(); toast('评价已提交');
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (ACTIONS[act]) { e.stopPropagation(); ACTIONS[act](el); }
});

/* 输入：只做局部更新，不整页 render —— 否则输入框会失焦、打字会卡 */
document.addEventListener('input', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const a = el.dataset.act;
  if (a === 'amount') { state.amount = el.value; syncPriceHint(); }
  else if (a === 'desc') { state.desc = el.value; }
  else if (a === 'expect') { state.expectAt = el.value; }
  else if (a === 'q') { state.q = el.value; syncHallList(); }
  else if (a === 'c-note') { state.complaint.note = el.value; }
  else if (a === 'r-text') { state.review.text = el.value; }
  else if (a === 'sh-title') { state.item.title = el.value; }
  else if (a === 'sh-desc') { state.item.desc = el.value; }
  else if (a === 'sh-price') { state.item.price = el.value; syncShPriceHint(); }
  else if (a === 'sh-swap') { state.item.swapFor = el.value; }
  else if (a === 'sh-c-note') { state.shComplaint.note = el.value; }
  else if (a.startsWith('v-')) { ACTIONS[a](el); }
});

document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.dataset.act === 'v-agree') { state.verify.agree = el.checked; syncVerifyBtn(); }
  if (el.dataset.act === 'c-reason') { state.complaint.reason = el.value; }
  if (el.dataset.act === 'sh-c-reason') { state.shComplaint.reason = el.value; }
});

/* ---------------- P11 投诉处理后台（H5） ---------------- */

function renderAdmin() {
  const c = MOCK.complaints[state.adminPick];
  if (!c) return;
  // 标题写的是「待处理」，所以只数未裁定的（裁定后要递减）
  $('#cp-count').textContent = MOCK.complaints.filter(x => x.status !== 'RESOLVED').length;
  $('#cp-list').innerHTML = MOCK.complaints.map((x, i) => `
    <div class="cp-item ${i === state.adminPick ? 'on' : ''}" data-act="pick-complaint" data-i="${i}">
      <div class="cp-t">${esc(x.title)}</div>
      <div class="muted">${x.id} · ${esc(x.reason)}</div>
      <div class="muted" style="margin-top:3px">${x.createdAt} · 状态 ${x.status === 'OPEN' ? '待处理' : '已处理'}</div>
    </div>`).join('');

  $('#cp-title').textContent = `证据快照 · ${c.id}`;
  // 业务线标识：二手投诉的快照里自带「业务线」一行，老的帮扶投诉没有，这里补一行便于运营分辨
  const hasBiz = c.evidence.some(([k]) => k === '业务线');
  $('#cp-detail').innerHTML = `
    <div class="evidence" style="margin-bottom:16px">
      ${hasBiz ? '' : `<div class="ev-row"><span class="ev-k">业务线</span><span class="ev-v">邻里互助</span></div>`}
      ${c.evidence.map(([k, v]) => `<div class="ev-row"><span class="ev-k">${k}</span><span class="ev-v">${esc(v)}</span></div>`).join('')}
    </div>
    <div style="margin-bottom:16px">
      <div class="strong" style="margin-bottom:6px">双方陈述</div>
      <div class="muted" style="line-height:1.8">${esc(c.note)}</div>
    </div>
    <div style="margin-bottom:16px">
      <div class="strong" style="margin-bottom:6px">裁定</div>
      <div class="muted" style="line-height:1.7;margin-bottom:10px">
        裁定只决定「谁对」，<b>不处理钱</b>。需要赔付的由双方线下协商，
        平台不垫资（垫资 = 二清）。裁定结果与证据快照永久归档。
      </div>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button class="btn sm ${c.status === 'RESOLVED' ? 'gray' : ''}" data-act="verdict" data-v="SUPPORT_USER" ${c.status === 'RESOLVED' ? 'disabled' : ''}>支持用户</button>
        <button class="btn sm ghost ${c.status === 'RESOLVED' ? 'gray' : ''}" data-act="verdict" data-v="SUPPORT_WORKER" ${c.status === 'RESOLVED' ? 'disabled' : ''}>支持接单者</button>
        <button class="btn sm ghost ${c.status === 'RESOLVED' ? 'gray' : ''}" data-act="verdict" data-v="NEGOTIATE" ${c.status === 'RESOLVED' ? 'disabled' : ''}>协商</button>
      </div>
      ${c.status === 'RESOLVED' ? `<div class="muted" style="margin-top:12px;color:#0a8a4a">✅ 已裁定：<b>${esc(c.verdictName || '')}</b> —— 结果与证据快照已永久归档</div>` : ''}
    </div>`;
}

/* 视图切换：手机 / 流程图 / 后台 */
function switchView(v) {
  state.view = v;
  $('#view-phone').style.display = v === 'phone' ? 'flex' : 'none';
  $('#view-flow').style.display = v === 'flow' ? 'block' : 'none';
  $('#view-admin').style.display = v === 'admin' ? 'block' : 'none';
  $$('#view-seg button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'admin') renderAdmin();
}

document.addEventListener('DOMContentLoaded', () => {
  $$('#view-seg button').forEach(b => b.addEventListener('click', () => switchView(b.dataset.v)));
  $$('#me-seg button').forEach(b => b.addEventListener('click', () => {
    state.me = b.dataset.me;
    state.verify = { name: '', id: '', bank: '', agree: false };
    render();
    toast(`已切换身份：${meName()}（${USERS[state.me].addr}）`);
  }));
  render();
});
