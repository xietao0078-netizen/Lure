/* ==================== 1. TACKLE KNOWLEDGE DATA (7 INTERACTIVE PARTS) ==================== */
const TACKLE_ORDER = ['rod', 'reel', 'peLine', 'leaderKnot', 'leader', 'snap', 'lure'];

const TACKLE_DATA = {
  rod: {
    id: 'rod',
    step: '01/07',
    shortName: '路亚竿',
    name: '路亚竿',
    tag: '抛投核心',
    hidePhoto: true,
    subtabs: [
      {
        label: '竿身结构示意图',
        summary: '从竿尾到竿尖共 6 大核心部位，一目了然：',
        specs: [],
        showRodDiagram: true,
        extra: '直柄竿（配纺车轮）轮座平整无扳机；枪柄竿（配水滴轮）轮座下方带一个小扳机。'
      },
      {
        label: '新手选竿建议',
        summary: '碳素抛投竿既负责把轻巧假饵精准抛远，也把水下鱼讯放大传回手心。',
        specs: [
          { label: '新手硬度', value: 'L / ML 调' },
          { label: '泛用长度', value: '1.8 ~ 2.1m' },
          { label: '竿身材质', value: '高模量碳布' }
        ],
        showRodDiagram: false,
        extra: '新手第一根竿强烈推荐直柄泛用竿（1.98~2.1米、L或ML调），小到马口白条、大到鲈鱼鳜鱼都能兼顾。'
      }
    ]
  },
  reel: {
    id: 'reel',
    step: '02/07',
    shortName: '渔轮',
    name: '渔轮（纺车轮 / 水滴轮）',
    tag: '收放线引擎',
    photo: 'assets/photo-reel.jpg',
    subtabs: [
      {
        label: '纺车轮（本图鉴示例）',
        photo: 'assets/photo-reel.jpg',
        summary: '※ 注：本图鉴以纺车轮为例。倒挂安装在直柄竿轮座下方，开合线规出线顺滑、几乎不会炸线。',
        specs: [
          { label: '搭配鱼竿', value: '直柄路亚竿' },
          { label: '推荐型号', value: '1000~2500型' },
          { label: '新手友好度', value: '★★★★★' }
        ],
        extra: '本图鉴全程演示均以纺车轮为例：抛小克重微物饵特别轻松、容错率极高，中鱼后靠线杯顶部的「泄力旋钮」稳稳控鱼，是新手入门首选。'
      },
      {
        label: '水滴轮（Baitcasting）',
        photo: 'assets/photo-baitcaster.jpg',
        summary: '外形扁平如水滴，正向安装在枪柄竿上方，靠按下放线开关与大拇指轻控线杯实现精准抛投。',
        specs: [
          { label: '搭配鱼竿', value: '枪柄路亚竿' },
          { label: '核心系统', value: '磁力/离心刹车' },
          { label: '适用场景', value: '中重饵 · 精准点抛' }
        ],
        extra: '水滴轮单手操作干脆利落、抛投落点极准、收线力道强；但出线时线杯高速自转，若大拇指控线时机不对容易「炸线」，建议熟悉基础后再进阶尝试。'
      }
    ]
  },
  peLine: {
    id: 'peLine',
    step: '03/07',
    shortName: 'PE主线',
    name: 'PE 主线（装轮状态）',
    tag: '细韧 · 零延展',
    photo: 'assets/photo-pe-line.jpg',
    summary: '多股编织缠绕在渔轮线杯上的亮色主线：极细、拉力极强且几乎无弹性，远投顺滑、鱼讯秒传。',
    specs: [
      { label: '编织股数', value: '4编 / 8编' },
      { label: '新手线号', value: '0.6 ~ 1.2号' },
      { label: '最大特点', value: '远投 · 高灵敏' }
    ],
    extra: '亮色 PE 线装在渔轮上出线顺滑、方便在空中与水面观察风线和走线；唯一短板是怕岩石鱼牙磨擦，因此前端要接一段透明碳素前导线。'
  },
  leaderKnot: {
    id: 'leaderKnot',
    step: '04/07',
    shortName: '碳线结',
    name: '碳线结（主线与前导连接）',
    tag: '多种线结可选',
    photo: 'assets/photo-knot.jpg',
    subtabs: [
      {
        label: 'FG 结（最主流）',
        photo: 'assets/photo-knot.jpg',
        summary: '靠 PE 线交叉密绕咬住碳线，结节最细小平滑，收线过导环几乎零阻力，拉力保持率高达 90%+。',
        specs: [
          { label: '过导环顺滑', value: '★★★★★' },
          { label: '拉力强度', value: '极高' },
          { label: '推荐场景', value: '居家/精细作钓' }
        ],
        extra: '最推荐路亚玩家掌握的“毕业结”！绑好后用打火机轻烧碳线线头留小圆球防脱，过微物小导环也不会咔哒挂线。'
      },
      {
        label: 'GT / 柏林结',
        photo: 'assets/photo-knot.jpg',
        summary: '将碳线对折成环，PE 线穿环来回缠绕锁紧，绑法比 FG 结快得多，非常适合户外有风时快速补绑。',
        specs: [
          { label: '绑制速度', value: '★★★★☆' },
          { label: '拉力强度', value: '高' },
          { label: '推荐场景', value: '野钓快速换线' }
        ],
        extra: 'GT 结（或改良柏林结 Alberto）在岸边吹风或切线急着继续钓时特别顺手，强度扎实，只是结头略比 FG 结大一丁点。'
      },
      {
        label: '电车结（新手友好）',
        photo: 'assets/photo-knot.jpg',
        summary: 'PE 线与碳线各自打一个单结，然后拉紧对顶锁死，动作最简单直白，零基础 1 分钟就能学会。',
        specs: [
          { label: '上手难度', value: '最简单' },
          { label: '拉力强度', value: '中等偏上' },
          { label: '推荐场景', value: '初次下水应急' }
        ],
        extra: '打电车结时记得先沾点水润滑再抽紧，能减少摩擦伤线；因为结节稍粗，建议碳线预留长度短一些，抛投时尽量不把结收进导环。'
      }
    ]
  },
  leader: {
    id: 'leader',
    step: '05/07',
    shortName: '碳素前导线',
    name: '碳素前导线（碳线）',
    tag: '隐形 · 耐磨防切',
    photo: 'assets/photo-leader.jpg',
    summary: '接在 PE 主线最前端的 1~1.5 米透明碳线，入水后几乎隐身，并替 PE 线扛住乱石与鱼牙摩擦。',
    specs: [
      { label: '常见长度', value: '1.0 ~ 1.5m' },
      { label: '光学特性', value: '水中近隐形' },
      { label: '物理特点', value: '耐磨 · 沉水快' }
    ],
    extra: '碳素线折射率接近纯水，能大幅降低谨慎掠食鱼的戒心；搭配原则一般是 0.8 号 PE 配 2 号（约 8lb）碳线，挂底时优先断前导保护昂贵主线。'
  },
  snap: {
    id: 'snap',
    step: '06/07',
    shortName: '路亚别针',
    name: '前导与假饵连接方式',
    tag: '别针 vs 直绑',
    photo: 'assets/photo-snap.jpg',
    subtabs: [
      {
        label: '① 使用路亚别针',
        photo: 'assets/photo-snap.jpg',
        summary: '先在前导线末端绑好金属路亚别针，换不同假饵只需几秒钟开合挂扣，且圆弧端头让硬饵摆尾更自由。',
        specs: [
          { label: '换饵速度', value: '3 秒快换' },
          { label: '适用假饵', value: '硬饵/亮片首选' },
          { label: '新手推荐', value: '强烈推荐' }
        ],
        extra: '新手作钓经常要测试不同泳层和颜色的假饵，用 00# ~ 1# 不锈钢路亚别针能省去反复剪线绑结的麻烦，还不消耗前导线长度。'
      },
      {
        label: '② 直接绑饵',
        photo: 'assets/photo-snap.jpg',
        summary: '省去金属别针，直接用帕洛玛结（Palomar）或改良渔夫结把前导线绑在假饵鼻环或铅头钩上。',
        specs: [
          { label: '水下隐蔽性', value: '★★★★★' },
          { label: '适用假饵', value: '软饵/铅头钩/巨物' },
          { label: '防拉直风险', value: '零别针隐患' }
        ],
        extra: '玩精细软饵（如德州、倒吊、铅头钩）或攻大体型鱼种时，直绑能减少金属反光、避免水草挂在别针上，也彻底杜绝大鱼把别针拉变形。'
      }
    ]
  },
  lure: {
    id: 'lure',
    step: '07/07',
    shortName: '假饵',
    name: '假饵（硬饵 / 软饵细分）',
    tag: '路亚灵魂',
    photo: 'assets/photo-lure.jpg',
    subtabs: [
      {
        label: '硬饵（Hard Bait）',
        photo: 'assets/photo-lure.jpg',
        summary: '多由硬质 ABS 塑料或金属制成，自带三本钩与反光涂装，通过舌板压水或流线体态产生逼真摇摆与声响。',
        specs: [
          { label: '常见代表', value: '米诺·亮片·波扒' },
          { label: '主要泳层', value: '水面 ~ 中下层' },
          { label: '操作特点', value: '匀收/抽停见效' }
        ],
        extra: '代表饵型：① 米诺（Minnow）仿小鱼摇摆；② 金属亮片（Spoon）便宜远投通杀；③ 波扒（Popper）撞击水面激起水花诱鱼，观赏性爆棚。'
      },
      {
        label: '软饵（Soft Bait）',
        photo: 'assets/photo-soft-lure.jpg',
        summary: '由柔软高弹硅胶/PVC制成，通常搭配铅头钩或曲柄钩使用，入水动作极其细腻自然，专攻底层与障碍区。',
        specs: [
          { label: '常见代表', value: 'T尾·卷尾蛆·软虫' },
          { label: '常用钓组', value: '铅头钩 / 德州' },
          { label: '核心优势', value: '成本低 · 逼真耐咬' }
        ],
        extra: '鱼咬到软饵时口感柔软不易秒吐，中鱼率高；且单价便宜，挂底损耗小。新手用「铅头钩 + T尾/卷尾蛆」慢拖或跳底，极其容易解锁第一条鱼！'
      }
    ]
  }
};

/* Real-World Picture-in-Picture Close-ups for Key Action Steps */
const PIP_ACTION_DATA = {
  fingerHook: {
    photo: 'assets/pip-finger-line.jpg',
    title: '① 食指轻勾 PE 主线',
    desc: '先用持竿手食指勾住线杯前方 PE 线，防开线杯后假饵直接坠落'
  },
  openBail: {
    photo: 'assets/pip-open-bail.jpg',
    title: '② 另一手翻开线杯（线规）',
    desc: '持竿手食指保持勾线不动，另一手翻开金属线规进入待抛状态'
  },
  closeBail: {
    photo: 'assets/pip-close-bail.jpg',
    title: '④ 用手轻轻合上线杯（线规）',
    desc: '假饵落水后用手拨回金属线规并理顺 PE 线，避免直接摇轮撞关导致缠线'
  },
  reelTighten: {
    photo: 'assets/pip-reel-crank.jpg',
    title: '⑤ 摇轮收紧水面风线',
    desc: '线规合上后匀速摇动摇臂，把水面弯曲松弛的 PE 风线拉直绷紧'
  }
};

/* ==================== 2. APP STATE & DOM REFERENCES ==================== */
const state = {
  activePart: null,
  activeSubtabIndex: 0,
  explored: new Set(),
  labelsVisible: true,
  hasShownCompletionToast: false,
  actionStep: 0,
  isAnimating: false
};

const ACTION_PROMPTS = [
  '先点击「1 食指挂线」，稳住主线后再开线杯',
  '食指已勾住 PE 线！下一步点击「2 打开线杯」翻开线规',
  '线杯已打开且食指稳稳挂线！点击「3 抛投松指」甩出假饵',
  '假饵落水形成风线，线杯仍处于打开状态！请点击「4 关闭线杯」',
  '线杯已手动合上！点击「5 收紧风线」摇轮把弯曲风线拉直',
  '风线已收紧绷直！点击「6 操控假饵」抽停挑逗水下鲈鱼',
  '⚡ 鱼已咬钩中鱼！快点击「7 摇轮收线」把大鱼拉上岸！',
  '🎉 成功获鱼！点击「8 放生回水」，环保放流并重置画面'
];

const sceneStage = document.getElementById('sceneStage');
const progressPill = document.getElementById('progressPill');
const progressCount = document.getElementById('progressCount');
const toggleLabelsBtn = document.getElementById('toggleLabelsBtn');
const completeToast = document.getElementById('completeToast');

// Compact Card DOM
const compactCard = document.getElementById('compactCard');
const compactPhotoWrap = document.getElementById('compactPhotoWrap');
const closeCardBtn = document.getElementById('closeCardBtn');
const detailPhoto = document.getElementById('detailPhoto');
const detailStep = document.getElementById('detailStep');
const detailTag = document.getElementById('detailTag');
const detailTitle = document.getElementById('detailTitle');
const detailSummary = document.getElementById('detailSummary');
const subtabsBar = document.getElementById('subtabsBar');
const compactBody = document.getElementById('compactBody');
const detailSpecs = document.getElementById('detailSpecs');
const rodDiagramBox = document.getElementById('rodDiagramBox');
const detailExtra = document.getElementById('detailExtra');
const prevPartBtn = document.getElementById('prevPartBtn');
const nextPartBtn = document.getElementById('nextPartBtn');

// PiP Window DOM
const actionPipCard = document.getElementById('actionPipCard');
const pipPhoto = document.getElementById('pipPhoto');
const pipTitle = document.getElementById('pipTitle');
const pipDesc = document.getElementById('pipDesc');
const closePipBtn = document.getElementById('closePipBtn');
const pipConnectorGroup = document.getElementById('pipConnectorGroup');
const pipConnectorPath = document.getElementById('pipConnectorPath');
const pipConnectorPathInner = document.getElementById('pipConnectorPathInner');
const pipAnchorDot = document.getElementById('pipAnchorDot');
const pipAnchorRing = document.getElementById('pipAnchorRing');

// Action Console DOM
const actionConsole = document.getElementById('actionConsole');
const actionStepPill = document.getElementById('actionStepPill');
const actionStatusText = document.getElementById('actionStatusText');
const actionButtons = Array.from(document.querySelectorAll('.action-btn'));

// Animated SVG Elements
const anglerUpperBody = document.getElementById('anglerUpperBody');
const rigSwingGroup = document.getElementById('rigSwingGroup');
const rodHitPath = document.getElementById('rodHitPath');
const rodBlankPath = document.getElementById('rodBlankPath');
const rodHighlightPath = document.getElementById('rodHighlightPath');
const peLineOnRod = document.getElementById('peLineOnRod');
const rodGuides = [
  document.getElementById('guide1'),
  document.getElementById('guide2'),
  document.getElementById('guide3'),
  document.getElementById('guide4'),
  document.getElementById('guide5'),
  document.getElementById('guideTip')
];
const reelBailClosed = document.getElementById('reelBailClosed');
const reelBailOpen = document.getElementById('reelBailOpen');
const reelCrankGroup = document.getElementById('reelCrankGroup');

// Anatomically Correct: Far Left Arm (occluded behind torso, holding rod!) & Near Right Arm (fully visible, cranking reel / opening bail / casting!)
const leftUpperArmOutline = document.getElementById('leftUpperArmOutline');
const leftUpperArm = document.getElementById('leftUpperArm');
const leftForeArmOutline = document.getElementById('leftForeArmOutline');
const leftForeArm = document.getElementById('leftForeArm');
const leftCuff = document.getElementById('leftCuff');
const leftHandBackGroup = document.getElementById('leftHandBackGroup');
const leftHandFrontGroup = document.getElementById('leftHandFrontGroup');
const indexFingerHook = document.getElementById('indexFingerHook');

const rightUpperArmOutline = document.getElementById('rightUpperArmOutline');
const rightUpperArm = document.getElementById('rightUpperArm');
const rightForeArmOutline = document.getElementById('rightForeArmOutline');
const rightForeArm = document.getElementById('rightForeArm');
const rightShoulderCap = document.getElementById('rightShoulderCap');
const rightWatch = document.getElementById('rightWatch');
const rightHandGroup = document.getElementById('rightHandGroup');
const rightHandActionGlow = document.getElementById('rightHandActionGlow');

// Dynamic Line, Knot, Leader, Snap, Lure & Manga FX
const peHitPath = document.getElementById('peHitPath');
const peShadowPath = document.getElementById('peShadowPath');
const peVisualPath = document.getElementById('peVisualPath');
const knotHitCircle = document.getElementById('knotHitCircle');
const knotVisualGroup = document.getElementById('knotVisualGroup');
const leaderHitPath = document.getElementById('leaderHitPath');
const leaderShadowPath = document.getElementById('leaderShadowPath');
const leaderVisualPath = document.getElementById('leaderVisualPath');
const leaderHighlightPath = document.getElementById('leaderHighlightPath');
const snapHitCircle = document.getElementById('snapHitCircle');
const snapVisualGroup = document.getElementById('snapVisualGroup');
const lureDynamicAnchor = document.getElementById('lureDynamicAnchor');
const lurePendulumWrap = document.getElementById('lurePendulumWrap');

const idleRipple = document.getElementById('idleRipple');
const heroBass = document.getElementById('heroBass');
const waterSplashFx = document.getElementById('waterSplashFx');
const castSpeedLines = document.getElementById('castSpeedLines');
const strikeComicBurst = document.getElementById('strikeComicBurst');
const sceneActionBadge = document.getElementById('sceneActionBadge');
const sceneBadgeBg = document.getElementById('sceneBadgeBg');
const sceneBadgeText = document.getElementById('sceneBadgeText');
const catchSparkles = document.getElementById('catchSparkles');

/* ==================== 3. IMAGE FALLBACK HELPER + REAL-PHOTO PIP WINDOW LOGIC ==================== */
/**
 * Supports both `assets/xxx.jpg` (local workspace) and `xxx.jpg` (root upload on GitHub Pages)
 * so photos always load regardless of whether images are inside `assets/` or repo root.
 */
function setPhotoWithFallback(imgEl, src, altText) {
  imgEl.alt = altText || '';
  imgEl.onerror = () => {
    imgEl.onerror = null;
    if (src.startsWith('assets/')) {
      imgEl.src = src.replace(/^assets\//, '');
    }
  };
  imgEl.src = src;
}

function showActionPiP(key, anchorPt) {
  const info = PIP_ACTION_DATA[key];
  if (!info) return;

  setPhotoWithFallback(pipPhoto, info.photo, info.title);
  pipTitle.textContent = info.title;
  pipDesc.textContent = info.desc;

  const ax = anchorPt.x;
  const ay = anchorPt.y;
  const targetX = 250;
  const targetY = 178;
  const ctrlX = (ax + targetX) * 0.5 - 12;
  const ctrlY = (ay + targetY) * 0.5 - 24;
  const d = `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${targetX} ${targetY}`;

  pipConnectorPath.setAttribute('d', d);
  pipConnectorPathInner.setAttribute('d', d);
  pipAnchorDot.setAttribute('cx', ax.toFixed(1));
  pipAnchorDot.setAttribute('cy', ay.toFixed(1));
  pipAnchorRing.setAttribute('cx', ax.toFixed(1));
  pipAnchorRing.setAttribute('cy', ay.toFixed(1));
  pipConnectorGroup.setAttribute('opacity', '1');

  actionPipCard.classList.add('is-open');
  actionPipCard.setAttribute('aria-hidden', 'false');
}

function hideActionPiP() {
  pipConnectorGroup.setAttribute('opacity', '0');
  actionPipCard.classList.remove('is-open');
  actionPipCard.setAttribute('aria-hidden', 'true');
}

closePipBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  hideActionPiP();
});

/* ==================== 4. COMPACT TACKLE CARD LOGIC ==================== */
function updateProgressUI() {
  const count = state.explored.size;
  const total = TACKLE_ORDER.length;
  progressCount.textContent = `${count}/${total}`;

  if (count === total) {
    progressPill.classList.add('completed');
    if (!state.hasShownCompletionToast) {
      state.hasShownCompletionToast = true;
      completeToast.classList.add('is-visible');
      window.setTimeout(() => completeToast.classList.remove('is-visible'), 3400);
    }
  }

  document.querySelectorAll('.hotspot-tag').forEach((el) => {
    el.classList.toggle('is-explored', state.explored.has(el.dataset.part));
  });
}

function setActiveHighlights(partId) {
  sceneStage.classList.toggle('has-selection', Boolean(partId));
  document.querySelectorAll('.tackle-part, .hotspot-tag').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.part === partId);
  });
}

function renderCardContent(data, subtabIdx = 0) {
  const hasSubtabs = Array.isArray(data.subtabs) && data.subtabs.length > 0;
  const view = hasSubtabs ? data.subtabs[subtabIdx] : data;
  const shouldHidePhoto = Boolean(data.hidePhoto || view.hidePhoto);

  compactCard.classList.toggle('no-photo', shouldHidePhoto);
  compactPhotoWrap.hidden = shouldHidePhoto;
  if (!shouldHidePhoto) {
    setPhotoWithFallback(detailPhoto, view.photo || data.photo, data.name);
  }

  detailStep.textContent = data.step;
  detailTag.textContent = data.tag;
  detailTitle.textContent = data.name;
  detailSummary.textContent = view.summary;

  if (Array.isArray(view.specs) && view.specs.length > 0) {
    detailSpecs.hidden = false;
    detailSpecs.innerHTML = view.specs
      .map(
        (s) => `
        <div class="compact-spec-pill">
          <span class="lbl">${s.label}</span>
          <span class="val">${s.value}</span>
        </div>`
      )
      .join('');
  } else {
    detailSpecs.hidden = true;
    detailSpecs.innerHTML = '';
  }

  // Toggle the clean labeled SVG rod schematic diagram!
  rodDiagramBox.hidden = !view.showRodDiagram;
  detailExtra.textContent = view.extra;

  if (hasSubtabs) {
    subtabsBar.hidden = false;
    subtabsBar.innerHTML = '';
    data.subtabs.forEach((tab, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `subtab-btn${idx === subtabIdx ? ' is-selected' : ''}`;
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        state.activeSubtabIndex = idx;
        renderCardContent(data, idx);
      });
      subtabsBar.appendChild(btn);
    });
  } else {
    subtabsBar.hidden = true;
    subtabsBar.innerHTML = '';
  }

  compactBody.scrollTop = 0;
}

function openPartCard(partId) {
  const data = TACKLE_DATA[partId];
  if (!data) return;

  hideActionPiP();
  state.activePart = partId;
  state.activeSubtabIndex = 0;
  state.explored.add(partId);

  setActiveHighlights(partId);
  updateProgressUI();
  renderCardContent(data, 0);

  const idx = TACKLE_ORDER.indexOf(partId);
  const prevId = TACKLE_ORDER[(idx - 1 + TACKLE_ORDER.length) % TACKLE_ORDER.length];
  const nextId = TACKLE_ORDER[(idx + 1) % TACKLE_ORDER.length];
  prevPartBtn.textContent = `← ${TACKLE_DATA[prevId].shortName}`;
  nextPartBtn.textContent = `${TACKLE_DATA[nextId].shortName} →`;

  actionConsole.classList.add('is-hidden');
  compactCard.classList.add('is-open');
  compactCard.setAttribute('aria-hidden', 'false');
}

function closePartCard() {
  state.activePart = null;
  setActiveHighlights(null);
  compactCard.classList.remove('is-open');
  compactCard.setAttribute('aria-hidden', 'true');
  actionConsole.classList.remove('is-hidden');
}

document.querySelectorAll('.tackle-part, .hotspot-tag').forEach((el) => {
  const partId = el.dataset.part;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.isAnimating) return;
    openPartCard(partId);
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!state.isAnimating) openPartCard(partId);
    }
  });
});

document.getElementById('lureScene').addEventListener('click', () => {
  if (state.activePart) closePartCard();
});

closeCardBtn.addEventListener('click', closePartCard);

prevPartBtn.addEventListener('click', () => {
  if (!state.activePart) return;
  const idx = TACKLE_ORDER.indexOf(state.activePart);
  openPartCard(TACKLE_ORDER[(idx - 1 + TACKLE_ORDER.length) % TACKLE_ORDER.length]);
});

nextPartBtn.addEventListener('click', () => {
  if (!state.activePart) return;
  const idx = TACKLE_ORDER.indexOf(state.activePart);
  openPartCard(TACKLE_ORDER[(idx + 1) % TACKLE_ORDER.length]);
});

toggleLabelsBtn.addEventListener('click', () => {
  state.labelsVisible = !state.labelsVisible;
  sceneStage.classList.toggle('labels-hidden', !state.labelsVisible);
  toggleLabelsBtn.classList.toggle('muted', !state.labelsVisible);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.activePart) closePartCard();
    else hideActionPiP();
  }
});

/* ==================== 5. ANATOMICALLY ACCURATE: LEFT HAND HOLDS ROD (BEHIND TORSO), RIGHT ARM VISIBLE (CRANKS REEL) ==================== */
const WAIST_PIVOT = { x: 102, y: 356 };
const RIG_PIVOT = { x: 108, y: 318 };
const ROD_BASE = { x: 114, y: 364 };
// Angler faces RIGHT:
// Far Left shoulder (behind torso, hidden by vest/jacket!) holds rod at reel seat
// Near Right shoulder (viewer-facing side, ONLY fully visible upper+forearm!) cranks reel / opens bail / grips butt
const LEFT_SHOULDER_BASE = { x: 112, y: 306 };
const RIGHT_SHOULDER_BASE = { x: 95, y: 308 };

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpPt(a, b, t) {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function quadPoint(p0, p1, p2, t) {
  const mt = 1 - t;
  return {
    x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
    y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
  };
}

function rotatePoint(pt, origin, deg) {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const dx = pt.x - origin.x;
  const dy = pt.y - origin.y;
  return {
    x: origin.x + dx * c - dy * s,
    y: origin.y + dx * s + dy * c
  };
}

function solveTwoBoneIK(shoulder, target, L1 = 38, L2 = 37, bendDir = 1) {
  const dx = target.x - shoulder.x;
  const dy = target.y - shoulder.y;
  const rawDist = Math.hypot(dx, dy);
  const dist = Math.max(8, Math.min(L1 + L2 - 0.5, rawDist));

  const hand = rawDist > dist
    ? { x: shoulder.x + (dx / rawDist) * dist, y: shoulder.y + (dy / rawDist) * dist }
    : { x: target.x, y: target.y };

  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
  const baseAngle = Math.atan2(dy, dx);
  const angle = baseAngle + bendDir * Math.acos(cosA);

  const elbow = {
    x: shoulder.x + Math.cos(angle) * L1,
    y: shoulder.y + Math.sin(angle) * L1
  };
  return { shoulder, elbow, hand };
}

/**
 * Far Left Arm (occluded behind torso!): holds rod at reel seat, only emerging wrist + gripping hand visible!
 */
function renderLeftRodArm(shoulder, targetHandPt, handRotDeg = 0) {
  const { elbow, hand } = solveTwoBoneIK(shoulder, targetHandPt, 24, 24, 1);
  const uPath = `M ${shoulder.x.toFixed(1)} ${shoulder.y.toFixed(1)} L ${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)}`;
  const fPath = `M ${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)} L ${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`;
  leftUpperArmOutline.setAttribute('d', uPath);
  leftUpperArm.setAttribute('d', uPath);
  leftForeArmOutline.setAttribute('d', fPath);
  leftForeArm.setAttribute('d', fPath);
  const cuffPt = lerpPt(elbow, hand, 0.78);
  leftCuff.setAttribute('cx', cuffPt.x.toFixed(1));
  leftCuff.setAttribute('cy', cuffPt.y.toFixed(1));
  const handTf = `translate(${hand.x.toFixed(1)}, ${hand.y.toFixed(1)}) rotate(${handRotDeg.toFixed(1)})`;
  leftHandBackGroup.setAttribute('transform', handTf);
  leftHandFrontGroup.setAttribute('transform', handTf);
  return hand;
}

/**
 * Near Right Arm (ONLY complete arm visible in front of body!): cranks reel, opens bail, casts & holds caught fish!
 */
function renderRightActionArm(shoulder, targetHandPt, showGlow = false) {
  const { elbow, hand } = solveTwoBoneIK(shoulder, targetHandPt, 38, 37, 1);
  const uPath = `M ${shoulder.x.toFixed(1)} ${shoulder.y.toFixed(1)} L ${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)}`;
  const fPath = `M ${elbow.x.toFixed(1)} ${elbow.y.toFixed(1)} L ${hand.x.toFixed(1)} ${hand.y.toFixed(1)}`;
  rightUpperArmOutline.setAttribute('d', uPath);
  rightUpperArm.setAttribute('d', uPath);
  rightForeArmOutline.setAttribute('d', fPath);
  rightForeArm.setAttribute('d', fPath);
  rightShoulderCap.setAttribute('cx', shoulder.x.toFixed(1));
  rightShoulderCap.setAttribute('cy', shoulder.y.toFixed(1));
  const watchPt = lerpPt(elbow, hand, 0.8);
  rightWatch.setAttribute('cx', watchPt.x.toFixed(1));
  rightWatch.setAttribute('cy', watchPt.y.toFixed(1));
  rightHandGroup.setAttribute('transform', `translate(${hand.x.toFixed(1)}, ${hand.y.toFixed(1)})`);
  rightHandActionGlow.setAttribute('opacity', showGlow ? '0.94' : '0');
  return hand;
}

function updateAnglerAndRod(opts = {}) {
  const {
    swingDeg = 0,
    flexAmount = 0,
    bodyLeanDeg = 0,
    crankDeg = 0,
    fingerHooked = false,
    rightHandMode = 'crank', // Default initial pose: Left hand holds rod, Right hand on reel crank!
    rightHandTarget = null,
    rightHandGlow = false
  } = opts;

  anglerUpperBody.setAttribute('transform', `rotate(${bodyLeanDeg.toFixed(2)} ${WAIST_PIVOT.x} ${WAIST_PIVOT.y})`);
  rigSwingGroup.setAttribute('transform', `rotate(${swingDeg.toFixed(2)} ${RIG_PIVOT.x} ${RIG_PIVOT.y})`);
  reelCrankGroup.setAttribute('transform', `translate(10, 21) rotate(${crankDeg.toFixed(1)})`);

  const ctrl = { x: 182 + flexAmount * 22, y: 264 - flexAmount * 14 };
  const tipLocal = { x: 254 + flexAmount * 28, y: 174 + flexAmount * 84 };

  const d = `M ${ROD_BASE.x} ${ROD_BASE.y} Q ${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${tipLocal.x.toFixed(1)} ${tipLocal.y.toFixed(1)}`;
  rodBlankPath.setAttribute('d', d);
  rodHitPath.setAttribute('d', d);
  rodHighlightPath.setAttribute(
    'd',
    `M 132 342 Q ${(ctrl.x + 6).toFixed(1)} ${(ctrl.y - 4).toFixed(1)} ${(tipLocal.x - 2).toFixed(1)} ${(tipLocal.y + 2).toFixed(1)}`
  );

  if (fingerHooked) {
    peLineOnRod.setAttribute(
      'd',
      `M 163 327 L 158 318 Q ${(ctrl.x + 12).toFixed(1)} ${(ctrl.y - 6).toFixed(1)} ${tipLocal.x.toFixed(1)} ${tipLocal.y.toFixed(1)}`
    );
  } else {
    peLineOnRod.setAttribute(
      'd',
      `M 163 327 Q ${(ctrl.x + 14).toFixed(1)} ${(ctrl.y - 6).toFixed(1)} ${tipLocal.x.toFixed(1)} ${tipLocal.y.toFixed(1)}`
    );
  }

  const guideTs = [0.38, 0.52, 0.65, 0.77, 0.89, 1.0];
  guideTs.forEach((gt, idx) => {
    const p = quadPoint(ROD_BASE, ctrl, tipLocal, gt);
    rodGuides[idx].setAttribute('cx', p.x.toFixed(1));
    rodGuides[idx].setAttribute('cy', p.y.toFixed(1));
  });

  const worldLeftShoulder = rotatePoint(LEFT_SHOULDER_BASE, WAIST_PIVOT, bodyLeanDeg);
  const worldRightShoulder = rotatePoint(RIGHT_SHOULDER_BASE, WAIST_PIVOT, bodyLeanDeg);

  const worldReelSeat = rotatePoint({ x: 141, y: 320 }, RIG_PIVOT, swingDeg);
  const worldButtGrip = rotatePoint({ x: 124, y: 348 }, RIG_PIVOT, swingDeg);
  const worldBailTarget = rotatePoint({ x: 168, y: 340 }, RIG_PIVOT, swingDeg);
  const worldFingerSpot = rotatePoint({ x: 158, y: 318 }, RIG_PIVOT, swingDeg);

  const crankPivotLocal = { x: 154, y: 340 };
  const knobOffset = rotatePoint({ x: 144, y: 350 }, crankPivotLocal, crankDeg);
  const worldCrankKnob = rotatePoint(knobOffset, RIG_PIVOT, swingDeg);

  // Far Left Hand (occluded behind torso!) grips rod reel seat + hooks PE line with index finger
  renderLeftRodArm(worldLeftShoulder, worldReelSeat, swingDeg);
  indexFingerHook.setAttribute('opacity', fingerHooked ? '1' : '0');

  // Near Right Arm (fully visible!) operates crank / opens bail / grips butt for cast / holds bass
  let rightDest = worldCrankKnob;
  if (rightHandMode === 'butt') rightDest = worldButtGrip;
  else if (rightHandMode === 'bail') rightDest = worldBailTarget;
  else if (rightHandMode === 'custom' && rightHandTarget) rightDest = rightHandTarget;

  renderRightActionArm(worldRightShoulder, rightDest, rightHandGlow);

  return {
    tip: rotatePoint(tipLocal, RIG_PIVOT, swingDeg),
    reelSeat: worldReelSeat,
    buttGrip: worldButtGrip,
    bail: worldBailTarget,
    crankKnob: worldCrankKnob,
    fingerSpot: worldFingerSpot
  };
}

function updateLineAndLure(tipPt, lurePt, options = {}) {
  const { windSlack = 0, leaderRatio = 0.36, lureRotDeg = 0, hideLure = false } = options;

  const snapPt = { x: lurePt.x, y: lurePt.y - 26 };
  const knotT = 1 - leaderRatio;
  const peCtrl = {
    x: lerp(tipPt.x, snapPt.x, 0.45) - windSlack * 34,
    y: lerp(tipPt.y, snapPt.y, 0.45) + windSlack * 145
  };

  const knotPt = quadPoint(tipPt, peCtrl, snapPt, knotT);
  const peMidCtrl = { x: lerp(tipPt.x, peCtrl.x, knotT), y: lerp(tipPt.y, peCtrl.y, knotT) };
  const leaderMidCtrl = { x: lerp(peCtrl.x, snapPt.x, knotT), y: lerp(peCtrl.y, snapPt.y, knotT) };

  const peD = `M ${tipPt.x.toFixed(1)} ${tipPt.y.toFixed(1)} Q ${peMidCtrl.x.toFixed(1)} ${peMidCtrl.y.toFixed(1)} ${knotPt.x.toFixed(1)} ${knotPt.y.toFixed(1)}`;
  peHitPath.setAttribute('d', peD);
  peShadowPath.setAttribute('d', peD);
  peVisualPath.setAttribute('d', peD);

  knotHitCircle.setAttribute('cx', knotPt.x.toFixed(1));
  knotHitCircle.setAttribute('cy', knotPt.y.toFixed(1));
  knotVisualGroup.setAttribute('transform', `translate(${knotPt.x.toFixed(1)}, ${knotPt.y.toFixed(1)})`);

  const leaderD = `M ${knotPt.x.toFixed(1)} ${knotPt.y.toFixed(1)} Q ${leaderMidCtrl.x.toFixed(1)} ${leaderMidCtrl.y.toFixed(1)} ${snapPt.x.toFixed(1)} ${snapPt.y.toFixed(1)}`;
  leaderHitPath.setAttribute('d', leaderD);
  leaderShadowPath.setAttribute('d', leaderD);
  leaderVisualPath.setAttribute('d', leaderD);
  leaderHighlightPath.setAttribute('d', leaderD);

  snapHitCircle.setAttribute('cx', snapPt.x.toFixed(1));
  snapHitCircle.setAttribute('cy', snapPt.y.toFixed(1));
  snapVisualGroup.setAttribute('transform', `translate(${snapPt.x.toFixed(1)}, ${snapPt.y.toFixed(1)})`);

  lureDynamicAnchor.setAttribute(
    'transform',
    `translate(${lurePt.x.toFixed(1)}, ${lurePt.y.toFixed(1)}) rotate(${lureRotDeg.toFixed(1)})`
  );
  lureDynamicAnchor.style.opacity = hideLure ? '0' : '1';
}

function setHeroBassTransform(x, y, rotDeg, scaleX = 1, scaleY = 1) {
  heroBass.classList.add('manual-anim');
  heroBass.setAttribute(
    'transform',
    `translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${scaleX.toFixed(2)}, ${scaleY.toFixed(2)})`
  );
}

function showSceneBadge(text, x, y, bgColor = '#E06D3B') {
  sceneBadgeText.textContent = text;
  const approxWidth = Math.max(96, text.length * 14.5 + 24);
  sceneBadgeBg.setAttribute('x', (-approxWidth / 2).toFixed(1));
  sceneBadgeBg.setAttribute('width', approxWidth.toFixed(1));
  sceneBadgeBg.setAttribute('fill', bgColor);
  sceneActionBadge.setAttribute('transform', `translate(${x}, ${y})`);
  sceneActionBadge.setAttribute('opacity', '1');
}

function hideSceneBadge() {
  sceneActionBadge.setAttribute('opacity', '0');
}

function animate(durationMs, onFrame) {
  return new Promise((resolve) => {
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / durationMs);
      onFrame(t);
      if (t < 1) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });
}

async function playSplash(x, y, durationMs = 520) {
  waterSplashFx.setAttribute('transform', `translate(${x}, ${y})`);
  await animate(durationMs, (t) => {
    const s = 0.55 + easeOutCubic(t) * 0.95;
    const op = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
    waterSplashFx.setAttribute('transform', `translate(${x}, ${y}) scale(${s.toFixed(2)})`);
    waterSplashFx.setAttribute('opacity', Math.max(0, op).toFixed(2));
  });
  waterSplashFx.setAttribute('opacity', '0');
}

async function playStrikeBurst(x, y) {
  await animate(460, (t) => {
    const s = 0.45 + easeOutCubic(t) * 0.85;
    const op = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
    strikeComicBurst.setAttribute('transform', `translate(${x}, ${y}) scale(${s.toFixed(2)}) rotate(${(t * 24).toFixed(1)})`);
    strikeComicBurst.setAttribute('opacity', Math.max(0, op).toFixed(2));
  });
  strikeComicBurst.setAttribute('opacity', '0');
}

/* ==================== 6. STRICT 8-STEP SEQUENTIAL ACTION STATE MACHINE ==================== */
function renderActionConsole() {
  const stepNum = state.actionStep + 1;
  actionStepPill.textContent = `步骤 ${stepNum}/8`;
  actionStatusText.textContent = ACTION_PROMPTS[state.actionStep] || ACTION_PROMPTS[0];
  sceneStage.classList.toggle('is-animating-cast', state.isAnimating);

  actionButtons.forEach((btn, idx) => {
    const isDone = idx < state.actionStep;
    const isCurrent = idx === state.actionStep;

    btn.classList.toggle('is-done', isDone);
    btn.classList.toggle('is-current', isCurrent);
    btn.classList.toggle('is-busy', isCurrent && state.isAnimating);
    btn.disabled = !isCurrent || state.isAnimating;

    const numEl = btn.querySelector('.act-num');
    numEl.textContent = isDone ? '✓' : String(idx + 1);
  });
}

// STEP 1 (0 -> 1): 食指挂 PE 线 (左手持竿伸出食指勾线，右手保持在摇轮附近)
async function runStepHookFinger() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideSceneBadge();

  let anchors = null;
  await animate(420, (t) => {
    const e = easeInOutCubic(t);
    anchors = updateAnglerAndRod({
      swingDeg: -3 * e,
      flexAmount: -0.03 * e,
      bodyLeanDeg: 1.5 * e,
      fingerHooked: t > 0.3,
      rightHandMode: 'crank'
    });
    updateLineAndLure(anchors.tip, { x: lerp(263, 258, e), y: lerp(412, 408, e) }, { windSlack: 0.02 });
  });

  showActionPiP('fingerHook', anchors.fingerSpot);

  state.actionStep = 1;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 2 (1 -> 2): 打开线杯 (近侧右手从摇轮移至线规位置亲手翻开线杯!)
async function runStepOpenBail() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideSceneBadge();

  const startPose = updateAnglerAndRod({ swingDeg: -3, flexAmount: -0.03, bodyLeanDeg: 1.5, fingerHooked: true, rightHandMode: 'crank' });
  const endPose = updateAnglerAndRod({ swingDeg: -8, flexAmount: -0.03, bodyLeanDeg: 5, fingerHooked: true, rightHandMode: 'bail' });
  let finalAnchors = startPose;

  await animate(520, (t) => {
    const e = easeInOutCubic(t);
    const handPos = lerpPt(startPose.crankKnob, endPose.bail, e);
    finalAnchors = updateAnglerAndRod({
      swingDeg: lerp(-3, -8, e),
      flexAmount: -0.03,
      bodyLeanDeg: lerp(1.5, 5, e),
      fingerHooked: true,
      rightHandMode: 'custom',
      rightHandTarget: handPos,
      rightHandGlow: t > 0.55
    });
    if (t > 0.55) {
      const bt = (t - 0.55) / 0.45;
      reelBailClosed.setAttribute('opacity', (1 - bt).toFixed(2));
      reelBailOpen.setAttribute('opacity', bt.toFixed(2));
    }
    updateLineAndLure(finalAnchors.tip, { x: lerp(258, 252, e), y: lerp(408, 402, e) }, { windSlack: 0.02 });
  });

  showActionPiP('openBail', finalAnchors.bail);

  state.actionStep = 2;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 3 (2 -> 3): 抛投的同时松开食指 -> 右手握住后尾把配合左手双手挥竿，假饵落水形成风线
async function runStepCastAndRelease() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideActionPiP();
  hideSceneBadge();

  sceneStage.classList.add('is-cast-mode');
  idleRipple.setAttribute('opacity', '0');
  lurePendulumWrap.classList.add('paused');

  const bailStart = updateAnglerAndRod({ swingDeg: -8, flexAmount: -0.03, bodyLeanDeg: 5, fingerHooked: true, rightHandMode: 'bail' });
  await animate(220, (t) => {
    const e = easeInOutCubic(t);
    const handPos = lerpPt(bailStart.bail, bailStart.buttGrip, e);
    updateAnglerAndRod({
      swingDeg: lerp(-8, -3, e),
      flexAmount: -0.03,
      bodyLeanDeg: lerp(5, -1, e),
      fingerHooked: true,
      rightHandMode: 'custom',
      rightHandTarget: handPos
    });
  });

  await animate(300, (t) => {
    const e = easeInOutCubic(t);
    const swing = lerp(-3, -30, e);
    const anchors = updateAnglerAndRod({
      swingDeg: swing,
      flexAmount: lerp(-0.03, -0.32, e),
      bodyLeanDeg: lerp(-1, -7.5, e),
      fingerHooked: true,
      rightHandMode: 'butt'
    });
    updateLineAndLure(anchors.tip, { x: anchors.tip.x - 10, y: anchors.tip.y + 150 }, { windSlack: 0.05, lureRotDeg: -22 * e });
  });

  let releaseAnchors = null;
  await animate(280, (t) => {
    const e = easeOutCubic(t);
    castSpeedLines.setAttribute('opacity', Math.sin(t * Math.PI).toFixed(2));
    const swing = lerp(-30, 15, e);
    releaseAnchors = updateAnglerAndRod({
      swingDeg: swing,
      flexAmount: lerp(-0.32, 0.16, e),
      bodyLeanDeg: lerp(-7.5, 5, e),
      fingerHooked: t < 0.45,
      rightHandMode: 'butt'
    });
    const lureX = lerp(releaseAnchors.tip.x - 10, releaseAnchors.tip.x + 36, e);
    const lureY = lerp(releaseAnchors.tip.y + 150, releaseAnchors.tip.y - 24, e);
    updateLineAndLure(releaseAnchors.tip, { x: lureX, y: lureY }, { windSlack: 0.08, lureRotDeg: 28 });
  });
  castSpeedLines.setAttribute('opacity', '0');

  const startLure = { x: releaseAnchors.tip.x + 36, y: releaseAnchors.tip.y - 24 };
  const entryLure = { x: 382, y: 468 };
  await animate(760, (t) => {
    const e = easeOutCubic(t);
    const anchors = updateAnglerAndRod({
      swingDeg: lerp(15, 4, e),
      flexAmount: lerp(0.16, 0, e),
      bodyLeanDeg: lerp(5, 1.5, e),
      fingerHooked: false,
      rightHandMode: 'butt'
    });
    const lx = lerp(startLure.x, entryLure.x, t);
    const arcLift = Math.sin(t * Math.PI) * 168;
    const ly = lerp(startLure.y, entryLure.y, t) - arcLift;
    updateLineAndLure(anchors.tip, { x: lx, y: ly }, { windSlack: lerp(0.08, 0.42, t), leaderRatio: 0.28, lureRotDeg: lerp(-35, 58, t) });
  });

  playSplash(382, 468, 560);
  await animate(520, (t) => {
    const e = easeOutCubic(t);
    const anchors = updateAnglerAndRod({ swingDeg: 4, flexAmount: 0, bodyLeanDeg: 1.5, rightHandMode: 'butt' });
    updateLineAndLure(
      anchors.tip,
      { x: 382, y: lerp(468, 520, e) },
      { windSlack: lerp(0.42, 0.96, e), leaderRatio: 0.25, lureRotDeg: lerp(58, 8, e) }
    );
  });

  showSceneBadge('水面形成松弛「风线」', 296, 412, '#1D758C');

  state.actionStep = 3;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 4 (3 -> 4): 关闭线杯 (右手从尾把移至线规处亲手合上线杯 + 弹出关闭线杯实景画中画特写！)
async function runStepCloseBail() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideSceneBadge();

  const startPose = updateAnglerAndRod({ swingDeg: 4, flexAmount: 0, bodyLeanDeg: 1.5, rightHandMode: 'butt' });
  const endPose = updateAnglerAndRod({ swingDeg: 0, flexAmount: 0, bodyLeanDeg: 4.5, rightHandMode: 'bail' });
  let finalAnchors = startPose;

  await animate(520, (t) => {
    const e = easeInOutCubic(t);
    const handPos = lerpPt(startPose.buttGrip, endPose.bail, e);
    finalAnchors = updateAnglerAndRod({
      swingDeg: lerp(4, 0, e),
      flexAmount: 0,
      bodyLeanDeg: lerp(1.5, 4.5, e),
      rightHandMode: 'custom',
      rightHandTarget: handPos,
      rightHandGlow: t > 0.5
    });
    if (t > 0.5) {
      const bt = (t - 0.5) / 0.5;
      reelBailOpen.setAttribute('opacity', (1 - bt).toFixed(2));
      reelBailClosed.setAttribute('opacity', bt.toFixed(2));
    }
    // Wind line remains gently slack until Step 5 tightens it!
    updateLineAndLure(finalAnchors.tip, { x: 382, y: 520 }, { windSlack: 0.96, leaderRatio: 0.25, lureRotDeg: 8 });
  });

  showActionPiP('closeBail', finalAnchors.bail);
  showSceneBadge('线杯（线规）已手动合上', 292, 412, '#1D758C');

  state.actionStep = 4;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 5 (4 -> 5): 收紧风线 (右手从线规移至摇臂旋转摇轮 + 弹出摇轮实景特写画中画！)
async function runStepTightenWindLine() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideSceneBadge();

  const prePose = updateAnglerAndRod({ swingDeg: 0, flexAmount: 0, bodyLeanDeg: 4.5, rightHandMode: 'bail' });
  await animate(220, (t) => {
    const e = easeInOutCubic(t);
    const handPos = lerpPt(prePose.bail, prePose.crankKnob, e);
    updateAnglerAndRod({
      swingDeg: 0,
      flexAmount: 0,
      bodyLeanDeg: lerp(4.5, 2, e),
      rightHandMode: 'custom',
      rightHandTarget: handPos,
      rightHandGlow: true
    });
  });

  showActionPiP('reelTighten', prePose.crankKnob);

  await animate(960, (t) => {
    const e = easeInOutCubic(t);
    const anchors = updateAnglerAndRod({
      swingDeg: 0,
      flexAmount: lerp(0, 0.08, e),
      bodyLeanDeg: lerp(2, 0.5, e),
      crankDeg: t * 720,
      rightHandMode: 'crank',
      rightHandGlow: true
    });
    updateLineAndLure(
      anchors.tip,
      { x: lerp(382, 374, e), y: lerp(520, 522, e) },
      { windSlack: lerp(0.96, 0.02, e), leaderRatio: 0.25, lureRotDeg: 4 }
    );
  });

  const settled = updateAnglerAndRod({ swingDeg: 0, flexAmount: 0.08, bodyLeanDeg: 0.5, crankDeg: 0, rightHandMode: 'crank' });
  showActionPiP('reelTighten', settled.crankKnob);
  showSceneBadge('风线已收紧绷直', 302, 374, '#2A7B57');

  state.actionStep = 5;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 6 (5 -> 6): 操控假饵 -> 左手抖竿、右手匀摇 -> 鲈鱼追咬中鱼
async function runStepWorkLureAndStrike() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideActionPiP();
  hideSceneBadge();

  await animate(1150, (t) => {
    const twitch = Math.sin(t * Math.PI * 4) * 5.2;
    const anchors = updateAnglerAndRod({
      swingDeg: -twitch,
      flexAmount: 0.08 + Math.max(0, twitch) * 0.02,
      bodyLeanDeg: -twitch * 0.22,
      crankDeg: t * 360,
      rightHandMode: 'crank'
    });

    const lx = lerp(374, 326, easeInOutCubic(t));
    const ly = 522 + Math.sin(t * Math.PI * 6) * 8;
    updateLineAndLure(anchors.tip, { x: lx, y: ly }, { windSlack: 0.02, leaderRatio: 0.25, lureRotDeg: Math.cos(t * Math.PI * 6) * 14 });

    const bx = lerp(232, 290, easeInOutCubic(t));
    const by = lerp(554, 532, easeInOutCubic(t));
    setHeroBassTransform(bx, by, lerp(-14, -6, t) + Math.sin(t * Math.PI * 10) * 3, 1, 1);
  });

  playSplash(326, 468, 480);
  playStrikeBurst(322, 526);
  await animate(780, (t) => {
    const e = easeOutCubic(t);
    const struggle = Math.sin(t * Math.PI * 10) * (1 - t * 0.4);
    const anchors = updateAnglerAndRod({
      swingDeg: lerp(0, -10, e),
      flexAmount: lerp(0.1, 0.92, e) + struggle * 0.06,
      bodyLeanDeg: lerp(0, -5.5, e),
      crankDeg: 0,
      rightHandMode: 'crank'
    });

    const fx = 314 + struggle * 6;
    const fy = 532 + Math.abs(struggle) * 6;
    setHeroBassTransform(fx - 20, fy + 2, -16 + struggle * 9, 1, 1);
    updateLineAndLure(anchors.tip, { x: fx + 12, y: fy }, { windSlack: 0, leaderRatio: 0.24, lureRotDeg: 14 });
  });

  showSceneBadge('⚡ 中鱼啦!! 快摇轮收线', 286, 424, '#D94B2B');

  state.actionStep = 6;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 7 (6 -> 7): 摇轮收线 -> 右手飞速摇轮 -> 拉鱼出水面 -> 右手稳稳托鱼
async function runStepReelInCatch() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  hideSceneBadge();

  await animate(920, (t) => {
    const e = easeInOutCubic(t);
    const struggle = Math.sin(t * Math.PI * 12) * (1 - e * 0.5);
    const anchors = updateAnglerAndRod({
      swingDeg: lerp(-10, -18, e),
      flexAmount: lerp(0.92, 0.72, e) + struggle * 0.05,
      bodyLeanDeg: lerp(-5.5, -7.5, e),
      crankDeg: t * 1440,
      rightHandMode: 'crank',
      rightHandGlow: true
    });

    const fx = lerp(294, 216, e) + struggle * 4;
    const fy = lerp(534, 474, e);
    setHeroBassTransform(fx, fy, lerp(-16, -42, e) + struggle * 8, 1, 1);
    updateLineAndLure(anchors.tip, { x: fx + 24, y: fy - 12 }, { windSlack: 0, leaderRatio: 0.3, lureRotDeg: -22 });
  });

  playSplash(216, 468, 620);
  const catchHoldPt = { x: 158, y: 344 };
  await animate(940, (t) => {
    const e = easeInOutCubic(t);
    const crankPhase = Math.min(1, t / 0.65);
    const handBlend = Math.max(0, (t - 0.58) / 0.42);
    const baseAnchors = updateAnglerAndRod({
      swingDeg: lerp(-18, -10, e),
      flexAmount: lerp(0.72, 0.16, e),
      bodyLeanDeg: lerp(-7.5, 4, e),
      crankDeg: 1440 + crankPhase * 720,
      rightHandMode: 'crank'
    });

    let anchors = baseAnchors;
    if (handBlend > 0) {
      const reachPt = lerpPt(baseAnchors.crankKnob, catchHoldPt, easeInOutCubic(handBlend));
      anchors = updateAnglerAndRod({
        swingDeg: lerp(-18, -10, e),
        flexAmount: lerp(0.72, 0.16, e),
        bodyLeanDeg: lerp(-7.5, 4, e),
        crankDeg: 0,
        rightHandMode: 'custom',
        rightHandTarget: reachPt
      });
    }

    const fx = lerp(216, 160, e);
    const arcY = Math.sin(e * Math.PI) * 56;
    const fy = lerp(474, 366, e) - arcY;
    setHeroBassTransform(fx, fy, lerp(-42, 74, e), 0.96, 0.96);
    updateLineAndLure(anchors.tip, { x: fx + 4, y: fy - 18 }, { windSlack: 0.04, leaderRatio: 0.36, lureRotDeg: 18 });
  });

  catchSparkles.setAttribute('opacity', '1');
  showSceneBadge('🎣 成功获鱼!!', 194, 286, '#238C56');

  state.actionStep = 7;
  state.isAnimating = false;
  renderActionConsole();
}

// STEP 8 (7 -> 0): 放生回水 -> 右手温柔托放鲈鱼回水，回归初始「左手持竿、右手摇轮」姿势！
async function runStepReleaseAndReset() {
  state.isAnimating = true;
  renderActionConsole();
  if (state.activePart) closePartCard();
  catchSparkles.setAttribute('opacity', '0');
  showSceneBadge('💧 路亚环保 · 放生回水', 238, 304, '#1D758C');

  const releaseHandStart = { x: 158, y: 344 };
  const releaseHandDip = { x: 164, y: 362 };

  await animate(760, (t) => {
    const e = easeInOutCubic(t);
    const handPos = t < 0.45
      ? lerpPt(releaseHandStart, releaseHandDip, t / 0.45)
      : lerpPt(releaseHandDip, { x: 144, y: 350 }, (t - 0.45) / 0.55);

    const anchors = updateAnglerAndRod({
      swingDeg: lerp(-10, 0, e),
      flexAmount: lerp(0.16, 0, e),
      bodyLeanDeg: lerp(4, 6.5, Math.sin(e * Math.PI)) * (1 - e * 0.6),
      rightHandMode: 'custom',
      rightHandTarget: handPos
    });
    updateLineAndLure(anchors.tip, { x: lerp(164, 263, e), y: lerp(348, 412, e) }, { windSlack: 0.02, leaderRatio: 0.36, lureRotDeg: 0 });

    const fx = lerp(160, 206, e);
    const fy = lerp(366, 472, e) - Math.sin(e * Math.PI) * 30;
    setHeroBassTransform(fx, fy, lerp(74, 34, e), 1, 1);
  });

  playSplash(206, 468, 540);
  await animate(760, (t) => {
    const e = easeOutCubic(t);
    setHeroBassTransform(lerp(206, 232, e), lerp(472, 554, e), lerp(34, -14, e), 1, 1);
  });

  hideSceneBadge();
  resetSceneToInitial();

  state.actionStep = 0;
  state.isAnimating = false;
  renderActionConsole();
}

function resetSceneToInitial() {
  const anchors = updateAnglerAndRod({
    swingDeg: 0,
    flexAmount: 0,
    bodyLeanDeg: 0,
    crankDeg: 0,
    fingerHooked: false,
    rightHandMode: 'crank',
    rightHandGlow: false
  });
  updateLineAndLure(anchors.tip, { x: 263, y: 412 }, { windSlack: 0, leaderRatio: 0.36, lureRotDeg: 0 });
  reelBailOpen.setAttribute('opacity', '0');
  reelBailClosed.setAttribute('opacity', '1');
  catchSparkles.setAttribute('opacity', '0');
  castSpeedLines.setAttribute('opacity', '0');
  strikeComicBurst.setAttribute('opacity', '0');
  hideActionPiP();
  idleRipple.setAttribute('opacity', '1');
  lurePendulumWrap.classList.remove('paused');
  heroBass.classList.remove('manual-anim');
  heroBass.setAttribute('transform', 'translate(232, 554) rotate(-14)');
  sceneStage.classList.remove('is-cast-mode');
}

const ACTION_HANDLERS = [
  runStepHookFinger,
  runStepOpenBail,
  runStepCastAndRelease,
  runStepCloseBail,
  runStepTightenWindLine,
  runStepWorkLureAndStrike,
  runStepReelInCatch,
  runStepReleaseAndReset
];

actionButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.action);
    if (state.isAnimating || idx !== state.actionStep) return;
    const handler = ACTION_HANDLERS[idx];
    if (handler) handler();
  });
});

// Generate lightweight static 128x128 35mm film grain texture once on load (zero per-frame mobile overhead!)
function initFastFilmGrain() {
  const grainEl = document.getElementById('vhsFilmGrain');
  if (!grainEl) return;
  try {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const imgData = ctx.createImageData(128, 128);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 52;
    }
    ctx.putImageData(imgData, 0, 0);
    grainEl.style.backgroundImage = `url(${c.toDataURL('image/png')})`;
  } catch (_) {
    // Graceful no-op if canvas unavailable
  }
}

// Initialize clean articulated pose, fast grain texture & UI state on first load
initFastFilmGrain();
resetSceneToInitial();
updateProgressUI();
renderActionConsole();
