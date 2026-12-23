// RUA-Index / ShareRUA — 38-Second 5-Act Continuous Anime Lifecycle Film Engine (v3)
// Studio-polished 16:9 (1280 x 720) vector anime stage:
//   Act 1 (00–07s): Dormant isolated lab islands + real ShareRUA frames -> dramatic ShareRUA beacon wake-up
//   Act 2 (07–14s): ShareRUA drives 4 parallel Code Agents -> zero-overlap intake/digest -> uniform Parquet crystals
//   Act 3 (14–21s): Own HF Satellites (100% ownership) + subtle GitHub CI lens -> ShareRUA 48-scene Galaxy
//   Act 4 (21–28s): Open *RUA Mecha Squad (StarRUA + hero *RUA + ??? RUA) awakening + real holographic skills
//   Act 5 (28–35s): Chibi community reviewers + curation prism + multi-curve RUA ascension
//   Finale (35–38s): Seamless luminous brand end-card (ShareRUA -> Open *RUA)

(function () {
  const ACT_TIMINGS = [
    { start: 0, end: 7 },    // Act 1: 7s
    { start: 7, end: 14 },   // Act 2: 7s
    { start: 14, end: 21 },  // Act 3: 7s
    { start: 21, end: 28 },  // Act 4: 7s
    { start: 28, end: 38 }   // Act 5: 7s climax + 3s closing lockup
  ];
  const FILM_TOTAL = 38.0;

  const FILM_ACTS = [
    {
      badgeEn: 'ACT 01 / 05 · SCATTERED LAB ISLANDS',
      badgeZh: '第 1 幕 / 共 5 幕 · 散落孤岛',
      tabEn: '01 · Scattered',
      tabZh: '01 · 散落孤岛',
      beatsEn: [
        'Robotics labs run diverse agents, harnesses, and rollouts every single day.',
        'Once the paper ships, incompatible runs sleep on isolated drives, until a signal wakes them.'
      ],
      beatsZh: [
        '全球实验室每天都在跑各种 Agent、Harness 与机器人轨迹。',
        '实验一结束，格式互不兼容的数据只能沉睡在各自硬盘里，直到信号亮起。'
      ]
    },
    {
      badgeEn: 'ACT 02 / 05 · PARALLEL CODE AGENT FORGE',
      badgeZh: '第 2 幕 / 共 5 幕 · 并行整编',
      tabEn: '02 · ShareRUA',
      tabZh: '02 · 并行规范',
      beatsEn: [
        'ShareRUA skills and specs drive parallel Code Agents across every lab at once.',
        'Physical contracts align, leaks vanish, and raw logs forge into clean standard crystals.'
      ],
      beatsZh: [
        'ShareRUA 内置规范与技能，同时驱动各实验室的 Code Agent 并行开工。',
        '对齐物理契约、清除噪音与泄露，杂乱轨迹瞬间锻造成统一标准晶体。'
      ]
    },
    {
      badgeEn: 'ACT 03 / 05 · OWN HF TO OPEN HUB',
      badgeZh: '第 3 幕 / 共 5 幕 · 自有归属入池',
      tabEn: '03 · Own HF',
      tabZh: '03 · 自有入池',
      beatsEn: [
        'Full datasets stay inside your own Hugging Face repo with 100% ownership.',
        'Lightweight checks verify each stream and light up the open ShareRUA Data Hub.'
      ],
      beatsZh: [
        '全量数据始终留在你自己的 Hugging Face，100% 保留归属与下载。',
        '轻量化元数据经自动校验汇入连线，共同点亮开放的 ShareRUA 数据池。'
      ]
    },
    {
      badgeEn: 'ACT 04 / 05 · CO-TRAINING OPEN *RUA',
      badgeZh: '第 4 幕 / 共 5 幕 · 共训开源 *RUA',
      tabEn: '04 · Open *RUA',
      tabZh: '04 · 共训 *RUA',
      beatsEn: [
        'Your golden runs merge with 48 community scenes to train StarRUA and future *RUA models.',
        'Across real arms, dexterous hands, and humanoids, the open RUA family wakes up together.'
      ],
      beatsZh: [
        '你的轨迹与社区 48 个场景汇合，共同训练 StarRUA 及更多未知的 *RUA 模型。',
        '从真机双臂到灵巧手与人形，开源 RUA 家族在多元交互中同步觉醒。'
      ]
    },
    {
      badgeEn: 'ACT 05 / 05 · REVIEW, CURATE & RUA SCALES',
      badgeZh: '第 5 幕 / 共 5 幕 · 评议筛选与 RUA 跃升',
      tabEn: '05 · RUA Scales',
      tabZh: '05 · RUA 跃升',
      beatsEn: [
        'Real training shows what works: the community reviews, filters drift, and keeps the best.',
        'Curated trajectories flow back into training, lifting every generation of RUA higher!'
      ],
      beatsZh: [
        '真实训测下好坏立现，社区公开评论反馈，筛除漂移脏数据并留住高价值轨迹。',
        '纯净数据持续回流共训，推动 StarRUA 与未来每一代 RUA 性能不断跃升！'
      ]
    }
  ];

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function easeOutCubic(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 3); }
  function easeInOutQuad(t) { t = clamp01(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function cubicPt(x0, y0, c1x, c1y, c2x, c2y, x1, y1, t) {
    const u = 1 - t;
    return [
      u * u * u * x0 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x1,
      u * u * u * y0 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y1
    ];
  }

  function getActState(totalSec) {
    const tWrap = ((totalSec % FILM_TOTAL) + FILM_TOTAL) % FILM_TOTAL;
    let actIdx = 4;
    for (let i = 0; i < ACT_TIMINGS.length; i++) {
      if (tWrap >= ACT_TIMINGS[i].start && tWrap < ACT_TIMINGS[i].end) {
        actIdx = i;
        break;
      }
    }
    const seg = ACT_TIMINGS[actIdx];
    const localT = (tWrap - seg.start) / (seg.end - seg.start);
    // Act 5: Beat A = 28.0..31.3s (Review & Curation), Beat B = 31.3..34.8s (Surge & Peak!), Finale = 34.8..38.0s
    const beatIdx = actIdx === 4 ? (tWrap < 31.3 ? 0 : 1) : (localT < 0.48 ? 0 : 1);
    const isFinale = tWrap >= 34.8;
    return { tWrap, actIdx, localT, beatIdx, isFinale };
  }

  function buildStageSvg() {
    const crystalPoly = '0,-15 13,-7.5 13,7.5 0,15 -13,7.5 -13,-7.5';
    return `
    <defs>
      <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#050b19"/>
        <stop offset="52%" stop-color="#0a1630"/>
        <stop offset="100%" stop-color="#050c1c"/>
      </linearGradient>
      <radialGradient id="nebulaBlue" cx="24%" cy="22%" r="56%">
        <stop offset="0%" stop-color="#2563eb" stop-opacity=".28"/>
        <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="nebulaTeal" cx="80%" cy="74%" r="54%">
        <stop offset="0%" stop-color="#0d9488" stop-opacity=".25"/>
        <stop offset="100%" stop-color="#0d9488" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="goldAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity=".58"/>
        <stop offset="55%" stop-color="#f59e0b" stop-opacity=".18"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyanAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity=".60"/>
        <stop offset="52%" stop-color="#3b82f6" stop-opacity=".20"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="violetAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#c084fc" stop-opacity=".46"/>
        <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="gBlueTeal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#14b8a6"/>
      </linearGradient>
      <linearGradient id="gMint" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3b82f6"/><stop offset="55%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#34d399"/>
      </linearGradient>
      <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/><stop offset="55%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
      <linearGradient id="gArmor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#29406a"/><stop offset="55%" stop-color="#14213d"/><stop offset="100%" stop-color="#0b1326"/>
      </linearGradient>
      <linearGradient id="gArmorGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#42331c"/><stop offset="60%" stop-color="#1e1b2e"/><stop offset="100%" stop-color="#101324"/>
      </linearGradient>
      <linearGradient id="gIsland" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#243349"/><stop offset="100%" stop-color="#0b1222"/>
      </linearGradient>
      <linearGradient id="gFloor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity=".08"/>
        <stop offset="50%" stop-color="#2dd4bf" stop-opacity=".30"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity=".08"/>
      </linearGradient>
      <linearGradient id="gLaser" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity=".05"/>
        <stop offset="50%" stop-color="#5eead4" stop-opacity=".95"/>
        <stop offset="100%" stop-color="#2dd4bf" stop-opacity=".05"/>
      </linearGradient>
      <linearGradient id="gChartArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity=".34"/>
        <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="gBeamDown" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5eead4" stop-opacity=".32"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
      </linearGradient>
      <pattern id="microDot" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="16" cy="16" r="1" fill="rgba(148,163,184,.11)"/>
      </pattern>
      <clipPath id="clipMon0"><rect x="18" y="20" width="112" height="68" rx="8"/></clipPath>
      <clipPath id="clipMon1"><rect x="18" y="20" width="112" height="68" rx="8"/></clipPath>
      <clipPath id="clipMon2"><rect x="18" y="20" width="112" height="68" rx="8"/></clipPath>
      <clipPath id="clipMon3"><rect x="18" y="20" width="112" height="68" rx="8"/></clipPath>
      <clipPath id="clipHolo"><rect x="10" y="10" width="108" height="68" rx="8"/></clipPath>
    </defs>

    <!-- Persistent Deep Space & Starfield Backdrop -->
    <rect width="1280" height="720" fill="url(#skyBg)"/>
    <rect width="1280" height="720" fill="url(#nebulaBlue)"/>
    <rect width="1280" height="720" fill="url(#nebulaTeal)"/>
    <rect width="1280" height="720" fill="url(#microDot)"/>

    <!-- Animated Parallax Starfield -->
    <g id="starField">
      ${[
        [82, 92, 1.8, '#93c5fd'], [198, 66, 1.3, '#5eead4'], [342, 118, 1.5, '#fde68a'],
        [516, 82, 2.0, '#ffffff'], [684, 62, 1.4, '#93c5fd'], [846, 98, 1.7, '#5eead4'],
        [1028, 72, 2.1, '#fde68a'], [1186, 114, 1.5, '#ffffff'], [116, 548, 1.5, '#5eead4'],
        [420, 580, 1.3, '#93c5fd'], [782, 560, 1.7, '#fde68a'], [1142, 544, 1.6, '#93c5fd'],
        [278, 290, 1.2, '#ffffff'], [948, 260, 1.4, '#5eead4'], [624, 162, 1.6, '#fde68a']
      ].map(([x, y, r, c], i) => `<circle id="st${i}" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".7"/>`).join('')}
    </g>

    <!-- ==================== ACT 0: SCATTERED FLOATING LAB ISLANDS ==================== -->
    <g id="fAct0" opacity="1">
      <path d="M-80 612 Q640 492 1360 612" stroke="rgba(56,189,248,.16)" stroke-width="2" fill="none"/>
      <path d="M-80 624 Q640 510 1360 624" stroke="rgba(45,212,191,.09)" stroke-width="1.5" fill="none"/>

      <!-- Broken incompatible links between the 4 isolated islands (fade out when ShareRUA wakes!) -->
      <g id="a0BrokenLinks">
        <g stroke="#fb7185" stroke-width="2" stroke-dasharray="6 6" opacity=".58" fill="none">
          <path d="M404 234 Q456 212 508 234"/>
          <path d="M404 474 Q456 496 508 474"/>
          <path d="M236 326 L236 372"/>
          <path d="M678 326 L678 372"/>
        </g>
        ${[[456, 224], [456, 484], [236, 349], [678, 349]].map(([x, y]) => `
          <g transform="translate(${x},${y})">
            <circle r="11" fill="#0f172a" stroke="#fb7185" stroke-width="1.8"/>
            <path d="M-4,-4 L4,4 M4,-4 L-4,4" stroke="#fda4af" stroke-width="2.2" stroke-linecap="round"/>
          </g>`).join('')}
      </g>

      <!-- Luminous Wake-Up Bridges shooting from islands cleanly through open central corridor to ShareRUA! -->
      <g id="a0WakeArcs" fill="none" stroke-width="2.6" stroke-linecap="round" opacity="0">
        <path d="M404 248 C452 332, 740 332, 996 332" stroke="#fbbf24" stroke-dasharray="8 6"/>
        <path d="M846 210 C916 210, 948 274, 996 318" stroke="#c084fc" stroke-dasharray="8 6"/>
        <path d="M404 426 C452 350, 740 350, 996 348" stroke="#2dd4bf" stroke-dasharray="8 6"/>
        <path d="M846 474 C916 474, 948 408, 996 364" stroke="#60a5fa" stroke-dasharray="8 6"/>
      </g>

      <!-- ISLAND 0 (Top-Left, YOUR LAB ★): Real Bimanual Arm + Expressive Chibi Researcher -->
      <g id="a0Isl0" transform="translate(66,104)">
        <path d="M18 190 L322 190 L292 222 L222 214 L170 230 L96 216 L44 220 Z" fill="url(#gIsland)" stroke="rgba(251,191,36,.38)" stroke-width="1.5"/>
        <rect x="6" y="4" width="332" height="188" rx="20" fill="rgba(15,23,42,.90)" stroke="#fbbf24" stroke-width="2.2"/>
        <g transform="translate(8,6)">
          <rect x="16" y="18" width="116" height="72" rx="9" fill="#030712" stroke="#fbbf24" stroke-width="1.6"/>
          <image href="assets/thumbs/real_b3.jpg" x="18" y="20" width="112" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipMon0)"/>
          <rect x="23" y="24" width="38" height="14" rx="7" fill="rgba(5,150,105,.92)"/>
          <text x="42" y="34" text-anchor="middle" font-family="monospace" font-size="8.2" font-weight="800" fill="#fff">REAL</text>
        </g>
        <g transform="translate(158,24)">
          <rect x="0" y="0" width="162" height="24" rx="12" fill="rgba(251,191,36,.18)" stroke="rgba(251,191,36,.48)"/>
          <text x="81" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="800" fill="#fde68a" data-en="★ Your Lab · Direct Action" data-zh="★ 你的实验室 · 真机直控">★ Your Lab · Direct Action</text>
          <g transform="translate(30,78)">
            <rect x="-14" y="8" width="28" height="10" rx="4" fill="#334155" stroke="#64748b"/>
            <path d="M-4 8 L-10 -16 L12 -28 M12 -28 L20 -33 M12 -28 L21 -22" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="-10" cy="-16" r="4" fill="#0f172a" stroke="#fde68a" stroke-width="1.8"/>
          </g>
          <g transform="translate(116,74)">
            <path d="M-16 18 C-16 4, 16 4, 16 18 Z" fill="#3b82f6" stroke="#93c5fd" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="14" fill="#fde68a" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-14 -7 C-12 -20, 12 -20, 14 -7 C8 -12, -8 -12, -14 -7 Z" fill="#1e293b"/>
            <rect x="-9" y="-6" width="7" height="5" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <rect x="2" y="-6" width="7" height="5" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          </g>
        </g>
        <rect x="24" y="120" width="296" height="56" rx="12" fill="#050b18" stroke="rgba(148,163,184,.24)"/>
        <rect x="38" y="133" width="44" height="30" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="72" cy="148" r="3" fill="#fbbf24"/>
        <line x1="45" y1="143" x2="62" y2="143" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <line x1="45" y1="152" x2="58" y2="152" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
        <text x="96" y="144" font-family="monospace" font-size="10.5" fill="#cbd5e1">robot0_eef · gripper: -1/+1?</text>
        <text x="96" y="163" font-family="sans-serif" font-size="10.8" font-weight="700" fill="#fdba74" data-en="Idle on local drive after paper..." data-zh="发完论文就沉睡在本地硬盘里……">Idle on local drive after paper...</text>
        <text id="a0Zzz0" x="76" y="126" font-family="monospace" font-size="12" font-weight="800" fill="#94a3b8">zZz</text>
        <!-- Crisp anime alert pill popping above top-right corner -->
        <g id="a0Bang0" transform="translate(332,4)" opacity="0">
          <circle r="15" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/>
          <text y="6" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#0f172a">!</text>
        </g>
      </g>

      <!-- ISLAND 1 (Top-Right): CLI Code Agent + DexHand -->
      <g id="a0Isl1" transform="translate(508,104)">
        <path d="M18 190 L322 190 L290 220 L212 212 L152 228 L86 214 L42 220 Z" fill="url(#gIsland)" stroke="rgba(168,85,247,.35)" stroke-width="1.5"/>
        <rect x="6" y="4" width="332" height="188" rx="20" fill="rgba(15,23,42,.90)" stroke="rgba(192,132,252,.55)" stroke-width="1.8"/>
        <g transform="translate(8,6)">
          <rect x="16" y="18" width="116" height="72" rx="9" fill="#030712" stroke="#c084fc" stroke-width="1.5"/>
          <image href="assets/thumbs/efe_dexhand.jpg" x="18" y="20" width="112" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipMon1)"/>
          <rect x="23" y="24" width="54" height="14" rx="7" fill="rgba(124,58,237,.90)"/>
          <text x="50" y="34" text-anchor="middle" font-family="monospace" font-size="7.8" font-weight="800" fill="#fff">DEXHAND</text>
        </g>
        <g transform="translate(158,24)">
          <rect x="0" y="0" width="162" height="24" rx="12" fill="rgba(168,85,247,.20)" stroke="rgba(192,132,252,.45)"/>
          <text x="81" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="800" fill="#e9d5ff" data-en="Lab B · CLI Code Agent" data-zh="实验室 B · CLI 代码智能体">Lab B · CLI Code Agent</text>
          <rect x="6" y="36" width="84" height="52" rx="10" fill="#050b18" stroke="#a855f7" stroke-width="1.6"/>
          <text x="16" y="56" font-family="monospace" font-size="11.5" font-weight="800" fill="#d8b4fe">&gt;_ bash</text>
          <rect x="16" y="66" width="54" height="5" rx="2.5" fill="#6b21a8"/>
          <rect x="16" y="75" width="38" height="4" rx="2" fill="#475569"/>
          <g transform="translate(124,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#7c3aed" stroke="#d8b4fe" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-15 -5 A15 15 0 0 1 15 -5" stroke="#c084fc" stroke-width="3.2" fill="none"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="24" y="120" width="296" height="56" rx="12" fill="#050b18" stroke="rgba(148,163,184,.24)"/>
        <rect x="38" y="133" width="44" height="30" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="72" cy="148" r="3" fill="#c084fc"/>
        <text x="96" y="144" font-family="monospace" font-size="10.5" fill="#cbd5e1">/Users/dev/... · 429 retries</text>
        <text x="96" y="163" font-family="sans-serif" font-size="10.8" font-weight="700" fill="#fda4af" data-en="Noisy raw logs, hard to reuse" data-zh="夹杂路径与重试噪音，难复用">Noisy raw logs, hard to reuse</text>
        <text id="a0Zzz1" x="76" y="126" font-family="monospace" font-size="12" font-weight="800" fill="#94a3b8">zZz</text>
        <g id="a0Bang1" transform="translate(332,4)" opacity="0">
          <circle r="15" fill="#a855f7" stroke="#e9d5ff" stroke-width="2"/>
          <text y="6" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#fff">!</text>
        </g>
      </g>

      <!-- ISLAND 2 (Bottom-Left): Tool-Call / MCP Harness -->
      <g id="a0Isl2" transform="translate(66,372)">
        <path d="M18 188 L322 188 L286 216 L210 208 L150 224 L88 210 L42 216 Z" fill="url(#gIsland)" stroke="rgba(45,212,191,.32)" stroke-width="1.5"/>
        <rect x="6" y="4" width="332" height="186" rx="20" fill="rgba(15,23,42,.90)" stroke="rgba(45,212,191,.52)" stroke-width="1.8"/>
        <g transform="translate(8,6)">
          <rect x="16" y="18" width="116" height="72" rx="9" fill="#030712" stroke="#2dd4bf" stroke-width="1.5"/>
          <image href="assets/thumbs/robodojo.jpg" x="18" y="20" width="112" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipMon2)"/>
          <rect x="23" y="24" width="52" height="14" rx="7" fill="rgba(13,148,136,.92)"/>
          <text x="49" y="34" text-anchor="middle" font-family="monospace" font-size="7.8" font-weight="800" fill="#fff">HARNESS</text>
        </g>
        <g transform="translate(158,24)">
          <rect x="0" y="0" width="162" height="24" rx="12" fill="rgba(20,184,166,.20)" stroke="rgba(45,212,191,.45)"/>
          <text x="81" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="800" fill="#99f6e4" data-en="Lab C · Tool / MCP" data-zh="实验室 C · 工具调用 Harness">Lab C · Tool / MCP</text>
          <circle cx="46" cy="64" r="24" fill="#050b18" stroke="#14b8a6" stroke-width="2"/>
          <text x="46" y="68" text-anchor="middle" font-family="monospace" font-size="11" font-weight="800" fill="#5eead4">{fn}</text>
          <g transform="translate(124,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#0d9488" stroke="#5eead4" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fde68a" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-12 -10 Q0 -21 12 -10 Z" fill="#134e4a"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="24" y="118" width="296" height="56" rx="12" fill="#050b18" stroke="rgba(148,163,184,.24)"/>
        <rect x="38" y="131" width="44" height="30" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="72" cy="146" r="3" fill="#2dd4bf"/>
        <text x="96" y="142" font-family="monospace" font-size="10.5" fill="#cbd5e1">custom_tool_schema · zoom_in</text>
        <text x="96" y="161" font-family="sans-serif" font-size="10.8" font-weight="700" fill="#94a3b8" data-en="Every lab defines its own API" data-zh="各家工具协议与坐标互不通用">Every lab defines its own API</text>
        <text id="a0Zzz2" x="76" y="124" font-family="monospace" font-size="12" font-weight="800" fill="#94a3b8">zZz</text>
        <g id="a0Bang2" transform="translate(332,4)" opacity="0">
          <circle r="15" fill="#14b8a6" stroke="#99f6e4" stroke-width="2"/>
          <text y="6" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#042f2e">!</text>
        </g>
      </g>

      <!-- ISLAND 3 (Bottom-Right): Multi-Sim RL & Eval Rollouts -->
      <g id="a0Isl3" transform="translate(508,372)">
        <path d="M18 188 L322 188 L288 216 L212 208 L156 224 L90 210 L42 216 Z" fill="url(#gIsland)" stroke="rgba(96,165,250,.32)" stroke-width="1.5"/>
        <rect x="6" y="4" width="332" height="186" rx="20" fill="rgba(15,23,42,.90)" stroke="rgba(96,165,250,.52)" stroke-width="1.8"/>
        <g transform="translate(8,6)">
          <rect x="16" y="18" width="116" height="72" rx="9" fill="#030712" stroke="#60a5fa" stroke-width="1.5"/>
          <image href="assets/thumbs/efe_behavior1k.jpg" x="18" y="20" width="112" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipMon3)"/>
          <rect x="23" y="24" width="46" height="14" rx="7" fill="rgba(37,99,235,.92)"/>
          <text x="46" y="34" text-anchor="middle" font-family="monospace" font-size="7.8" font-weight="800" fill="#fff">SIM RL</text>
        </g>
        <g transform="translate(158,24)">
          <rect x="0" y="0" width="162" height="24" rx="12" fill="rgba(59,130,246,.20)" stroke="rgba(96,165,250,.45)"/>
          <text x="81" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="11.2" font-weight="800" fill="#bfdbfe" data-en="Lab D · RL / Eval Runs" data-zh="实验室 D · 多仿真评测轨迹">Lab D · RL / Eval Runs</text>
          <circle cx="46" cy="64" r="24" fill="#050b18" stroke="#60a5fa" stroke-width="2" stroke-dasharray="10 4"/>
          <text x="46" y="68" text-anchor="middle" font-family="monospace" font-size="11" font-weight="800" fill="#93c5fd">RL</text>
          <g transform="translate(124,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-13 -9 C-10 -20, 10 -20, 13 -9 Z" fill="#1e3a8a"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="24" y="118" width="296" height="56" rx="12" fill="#050b18" stroke="rgba(148,163,184,.24)"/>
        <rect x="38" y="131" width="44" height="30" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="72" cy="146" r="3" fill="#60a5fa"/>
        <text x="96" y="142" font-family="monospace" font-size="10.5" fill="#cbd5e1">10k+ runs · train/eval mixed</text>
        <text x="96" y="161" font-family="sans-serif" font-size="10.8" font-weight="700" fill="#93c5fd" data-en="Valuable runs locked in silos" data-zh="海量宝贵交互被锁在孤岛中">Valuable runs locked in silos</text>
        <text id="a0Zzz3" x="76" y="124" font-family="monospace" font-size="12" font-weight="800" fill="#94a3b8">zZz</text>
        <g id="a0Bang3" transform="translate(332,4)" opacity="0">
          <circle r="15" fill="#3b82f6" stroke="#bfdbfe" stroke-width="2"/>
          <text y="6" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="900" fill="#fff">!</text>
        </g>
      </g>

      <!-- Floating Hero Trajectory Orbs (travel along clean open-sky arcs — ZERO overlap over faces!) -->
      <g id="a0Orbs" opacity="0">
        <g id="a0Orb0"><circle r="12" fill="#fbbf24" stroke="#fef08a" stroke-width="2.2"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="900" fill="#451a03">★</text></g>
        <g id="a0Orb1"><circle r="10" fill="#c084fc" stroke="#f3e8ff" stroke-width="2"/></g>
        <g id="a0Orb2"><circle r="10" fill="#2dd4bf" stroke="#ccfbf1" stroke-width="2"/></g>
        <g id="a0Orb3"><circle r="10" fill="#60a5fa" stroke="#dbeafe" stroke-width="2"/></g>
      </g>

      <!-- Right: ShareRUA Beacon (Starts dim/standby in Beat A -> IGNITES dramatically in Beat B!) -->
      <g id="a0Beacon" transform="translate(1068,340)">
        <circle id="a0Wave1" cx="0" cy="0" r="64" stroke="#2dd4bf" stroke-width="2.8" opacity="0"/>
        <circle id="a0Wave2" cx="0" cy="0" r="64" stroke="#3b82f6" stroke-width="2.2" opacity="0"/>
        <circle id="a0Wave3" cx="0" cy="0" r="64" stroke="#fbbf24" stroke-width="1.8" opacity="0"/>
        <circle id="a0BeaconGlow" cx="0" cy="0" r="144" fill="url(#cyanAura)" opacity=".14"/>
        <circle id="a0BeaconRing" cx="0" cy="0" r="90" stroke="rgba(94,234,212,.45)" stroke-width="2" stroke-dasharray="14 10" opacity=".25"/>
        <circle id="a0BeaconCore" cx="0" cy="0" r="66" fill="rgba(10,18,36,.95)" stroke="url(#gBlueTeal)" stroke-width="3.6" opacity=".45"/>
        <path d="M-28 -4 A28 28 0 0 1 22 -19" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 -27 L24 -18 L12 -14" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 4 A28 28 0 0 1 -22 19" stroke="#5eead4" stroke-width="5" stroke-linecap="round"/>
        <path d="M-14 27 L-24 18 L-12 14" stroke="#5eead4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="a0CoreStar" d="M0 -13 L4.8 -4.8 L13 0 L4.8 4.8 L0 13 L-4.8 4.8 L-13 0 L-4.8 -4.8 Z" fill="#fef08a" opacity=".4"/>
        <text x="0" y="114" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="900" fill="#fff">ShareRUA</text>
        <text id="a0BeaconSub" x="0" y="138" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700" fill="#5eead4" opacity=".4" data-en="Signal Waking All Labs..." data-zh="正在唤醒全球轨迹……">Signal Waking All Labs...</text>
      </g>
    </g>

    <!-- ==================== ACT 1: SHARERUA PARALLEL CODE AGENT FORGE (ZERO OVERLAP!) ==================== -->
    <g id="fAct1" opacity="0">
      <!-- Top ShareRUA Command Mothership (Symmetrically Centered Icon + Text!) -->
      <g transform="translate(640,100)">
        <ellipse cx="0" cy="4" rx="286" ry="38" fill="url(#cyanAura)" opacity=".5"/>
        <rect x="-260" y="-32" width="520" height="64" rx="20" fill="rgba(10,18,36,.95)" stroke="url(#gBlueTeal)" stroke-width="2.6"/>
        <circle cx="-214" cy="0" r="19" fill="url(#gBlueTeal)"/>
        <path d="M-214 -10 L-210.5 -3.5 L-204 0 L-210.5 3.5 L-214 10 L-217.5 3.5 L-224 0 L-217.5 -3.5 Z" fill="#fff"/>
        <text x="20" y="-4" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="850" fill="#fff" data-en="ShareRUA Spec &amp; Skill Engine" data-zh="ShareRUA 规范与技能驱动引擎">ShareRUA Spec &amp; Skill Engine</text>
        <text x="20" y="17" text-anchor="middle" font-family="monospace" font-size="11.8" fill="#5eead4">AGENTS.md · datakit/skills · contract.json · validate.py</text>
      </g>

      <!-- Stage Column Headers -->
      <g font-family="monospace" font-size="11.5" font-weight="800" letter-spacing=".04em">
        <text x="155" y="160" text-anchor="middle" fill="#94a3b8" data-en="① RAW LAB RUNS" data-zh="① 异构原始轨迹">① RAW LAB RUNS</text>
        <text x="530" y="160" text-anchor="middle" fill="#93c5fd" data-en="② PARALLEL CODE AGENTS" data-zh="② 并行 CODE AGENTS">② PARALLEL CODE AGENTS</text>
        <text x="720" y="160" text-anchor="middle" fill="#5eead4" data-en="③ CONTRACT &amp; 0-LEAK GATE" data-zh="③ 物理契约与防泄露扫描">③ CONTRACT &amp; 0-LEAK GATE</text>
        <text x="1102" y="160" text-anchor="middle" fill="#6ee7b7" data-en="④ STANDARD PARQUET CRYSTALS" data-zh="④ 统一标准 PARQUET 晶体">④ STANDARD PARQUET CRYSTALS</text>
      </g>

      <!-- Driving beams from ShareRUA engine down to the 4 Code Agent Bots -->
      <g stroke="#2dd4bf" stroke-width="2" stroke-dasharray="6 6" opacity=".52" fill="none">
        <path d="M510 132 Q520 165 530 192"/>
        <path d="M580 132 Q550 218 530 288"/>
        <path d="M700 132 Q610 268 530 384"/>
        <path d="M760 132 Q650 318 530 480"/>
      </g>

      <!-- Vertical Laser Prism Gate spanning all 4 lanes at x = 720 -->
      <rect x="706" y="176" width="28" height="364" rx="14" fill="rgba(20,184,166,.12)" stroke="rgba(45,212,191,.45)" stroke-width="1.6"/>
      <rect id="a1LaserBeam" x="717" y="178" width="6" height="360" rx="3" fill="url(#gLaser)"/>

      <!-- 4 Parallel Assembly Tunnels: Raw enters Bot Left -> Bot processes with spark -> Crystal exits Gate Right! -->
      ${[
        { y: 216, rawEn: '★ Your Direct Action', rawZh: '★ 你的真机直控', col: '#fbbf24', bot: '#fbbf24', gold: true },
        { y: 310, rawEn: 'CLI Code Agent Log', rawZh: 'CLI 代码智能体日志', col: '#c084fc', bot: '#a855f7', gold: false },
        { y: 404, rawEn: 'MCP / Tool Harness', rawZh: 'MCP / 工具链轨迹', col: '#2dd4bf', bot: '#14b8a6', gold: false },
        { y: 498, rawEn: 'Multi-Sim RL Rollout', rawZh: '多仿真 RL / 评测轨迹', col: '#60a5fa', bot: '#3b82f6', gold: false }
      ].map((l, i) => `
        <g>
          <rect x="54" y="${l.y - 34}" width="1172" height="68" rx="16" fill="${l.gold ? 'rgba(245,158,11,.08)' : 'rgba(15,23,42,.74)'}" stroke="${l.gold ? 'rgba(251,191,36,.36)' : 'rgba(148,163,184,.16)'}" stroke-width="1.5"/>
          <!-- Clean segmented conveyor lines: Left intake (256..476) & Right crystal chute (736..1010) -->
          <line x1="252" y1="${l.y}" x2="472" y2="${l.y}" stroke="rgba(251,146,60,.36)" stroke-width="2.5" stroke-dasharray="7 7"/>
          <line x1="590" y1="${l.y}" x2="704" y2="${l.y}" stroke="${l.bot}" stroke-width="3" stroke-opacity=".55" stroke-dasharray="5 5"/>
          <line x1="736" y1="${l.y}" x2="1008" y2="${l.y}" stroke="${l.gold ? 'rgba(251,191,36,.52)' : 'rgba(45,212,191,.48)'}" stroke-width="2.8" stroke-dasharray="8 6"/>

          <!-- Left source station pill -->
          <rect x="68" y="${l.y - 20}" width="174" height="40" rx="11" fill="#050b18" stroke="${l.col}" stroke-width="1.6"/>
          <text x="155" y="${l.y + 4.5}" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="800" fill="${l.col}" data-en="${l.rawEn}" data-zh="${l.rawZh}">${l.rawEn}</text>

          <!-- Clean intake RAW box (travels ONLY x=275..458, NEVER collides with Agent Bot!) -->
          <g id="a1RawPkt${i}" transform="translate(320,${l.y})">
            <rect x="-25" y="-15" width="50" height="30" rx="7" fill="rgba(251,146,60,.26)" stroke="#fb923c" stroke-width="2.2"/>
            <text x="0" y="4.5" text-anchor="middle" font-family="monospace" font-size="10.8" font-weight="900" fill="#fed7aa">RAW</text>
          </g>

          <!-- Cute Cel-Shaded Hovering Code Agent Bot (with glowing intake & processing pulse!) -->
          <g id="a1Bot${i}" transform="translate(530,${l.y})">
            <ellipse cx="0" cy="26" rx="18" ry="5" fill="${l.bot}" opacity=".45"/>
            <rect x="-48" y="-24" width="96" height="46" rx="16" fill="url(#gArmor)" stroke="${l.bot}" stroke-width="2.4"/>
            <rect x="-36" y="-14" width="45" height="26" rx="9" fill="#030712" stroke="rgba(255,255,255,.16)"/>
            <circle class="anim-eye" cx="-23" cy="-1" r="4.2" fill="${l.bot}"/>
            <circle class="anim-eye" cx="-5" cy="-1" r="4.2" fill="${l.bot}"/>
            <circle cx="-21.5" cy="-2.8" r="1.4" fill="#fff"/>
            <circle cx="-3.5" cy="-2.8" r="1.4" fill="#fff"/>
            <line x1="0" y1="-24" x2="0" y2="-33" stroke="${l.bot}" stroke-width="2.4" stroke-linecap="round"/>
            <circle id="a1BotAnt${i}" cx="0" cy="-35" r="4" fill="#fff"/>
            <text x="27" y="-3" text-anchor="middle" font-family="monospace" font-size="9" font-weight="800" fill="#e2e8f0">AGENT</text>
            <text x="27" y="10" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="800" fill="${l.col}">#0${i + 1}</text>
            <!-- Emitter nozzle pointing right toward Laser Gate -->
            <path d="M48 -6 L60 -2 L60 2 L48 6 Z" fill="${l.bot}" opacity=".85"/>
          </g>

          <!-- Spark burst right at the Laser Gate (x=720) when crystal emerges -->
          <g id="a1Flash${i}" transform="translate(720,${l.y})" opacity="0">
            <circle r="24" fill="${l.gold ? 'url(#goldAura)' : 'url(#cyanAura)'}"/>
            <path d="M0 -18 L3 -3 L18 0 L3 3 L0 18 L-3 3 L-18 0 L-3 -3 Z" fill="#fff"/>
          </g>

          <!-- Clean output Crystal (emerges from x=740 -> x=992, ZERO overlap!) -->
          <g id="a1CrysPkt${i}" transform="translate(820,${l.y})">
            <polygon points="${crystalPoly}" fill="${l.gold ? 'url(#gGold)' : 'url(#gBlueTeal)'}" stroke="#ffffff" stroke-width="2"/>
            <path d="M-5 0 L-1 4 L6 -4" stroke="${l.gold ? '#451a03' : '#042f2e'}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </g>

          <!-- Right Output Crystal Dock -->
          <rect x="1014" y="${l.y - 20}" width="196" height="40" rx="11" fill="${l.gold ? 'rgba(251,191,36,.15)' : 'rgba(20,184,166,.15)'}" stroke="${l.gold ? '#fbbf24' : '#2dd4bf'}" stroke-width="1.8"/>
          <polygon transform="translate(1038,${l.y}) scale(.68)" points="${crystalPoly}" fill="${l.gold ? 'url(#gGold)' : '#2dd4bf'}" stroke="#fff" stroke-width="1.8"/>
          <text x="1124" y="${l.y + 4.5}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="850" fill="${l.gold ? '#fde68a' : '#99f6e4'}">Parquet · 0 Leaks ✓</text>
        </g>
      `).join('')}
    </g>

    <!-- ==================== ACT 2: OWN HF SATELLITES + SUBTLE CI -> SHARERUA GALAXY ==================== -->
    <g id="fAct2" opacity="0">
      <!-- Sweeping orbital light bridges from 4 HF satellites through compact GitHub CI lens to ShareRUA Galaxy -->
      <g fill="none" stroke-linecap="round">
        <path d="M438 154 C560 154, 590 342, 694 342" stroke="#60a5fa" stroke-width="2.8" stroke-opacity=".58"/>
        <path d="M438 272 C550 272, 590 342, 694 342" stroke="#c084fc" stroke-width="2.8" stroke-opacity=".58"/>
        <path d="M438 398 C550 398, 590 342, 694 342" stroke="#fbbf24" stroke-width="4.2" stroke-opacity=".95"/>
        <path d="M438 522 C560 522, 590 342, 694 342" stroke="#2dd4bf" stroke-width="2.8" stroke-opacity=".58"/>
        <path d="M776 342 H958" stroke="url(#gMint)" stroke-width="5.2"/>
      </g>

      <!-- 4 Orbital Hugging Face Satellite Pods (full crystals stay docked inside YOUR HF!) -->
      ${[
        { y: 154, org: 'lab-a / bimanual-rua', col: '#60a5fa', yours: false },
        { y: 272, org: 'lab-b / dexhand-eval', col: '#c084fc', yours: false },
        { y: 398, org: 'your-lab / my-trajectories', col: '#fbbf24', yours: true },
        { y: 522, org: 'lab-d / kitchen-sim', col: '#2dd4bf', yours: false }
      ].map((h, i) => `
        <g id="a2Sat${i}" transform="translate(62,${h.y - 42})">
          ${h.yours ? `<ellipse cx="188" cy="42" rx="205" ry="56" fill="url(#goldAura)" opacity=".48"/>` : ''}
          <rect x="-10" y="24" width="14" height="36" rx="4" fill="rgba(59,130,246,.35)" stroke="${h.col}" stroke-width="1.2"/>
          <rect width="376" height="84" rx="18" fill="${h.yours ? 'rgba(30,22,12,.94)' : 'rgba(15,23,42,.90)'}" stroke="${h.col}" stroke-width="${h.yours ? '2.8' : '1.7'}"/>
          <circle cx="42" cy="42" r="22" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/>
          <circle cx="34.5" cy="37" r="2.8" fill="#451a03"/><circle cx="49.5" cy="37" r="2.8" fill="#451a03"/>
          <path d="M33 47 Q42 55 51 47" stroke="#451a03" stroke-width="2.6" stroke-linecap="round"/>
          <text x="78" y="34" font-family="monospace" font-size="14.2" font-weight="850" fill="${h.yours ? '#fef08a' : '#f8fafc'}">${h.org}</text>
          <text x="78" y="57" font-family="sans-serif" font-size="12.2" font-weight="650" fill="${h.yours ? '#fed7aa' : '#94a3b8'}" data-en="${h.yours ? '★ 100% Your Ownership · Data Stays Here' : 'Full Parquet stays in lab HF repo'}" data-zh="${h.yours ? '★ 100% 归属你的账号 · 全量数据留在此处' : '全量轨迹留在各自 HF · 100% 归属'}">${h.yours ? '★ 100% Your Ownership · Data Stays Here' : 'Full Parquet stays in lab HF repo'}</text>
          <polygon transform="translate(348,42) scale(.85)" points="${crystalPoly}" fill="${h.yours ? 'url(#gGold)' : h.col}" stroke="#fff" stroke-width="1.8"/>
        </g>
        <circle id="a2Pulse${i}" cx="438" cy="${h.y}" r="${h.yours ? 8.5 : 6.5}" fill="${h.col}" stroke="#fff" stroke-width="1.8"/>
      `).join('')}

      <!-- Animated verified pulses shooting out of GitHub CI Lens straight into ShareRUA Galaxy! -->
      <circle id="a2OutP0" cx="786" cy="342" r="8" fill="#fef08a" stroke="#fff" stroke-width="2"/>
      <circle id="a2OutP1" cx="840" cy="342" r="6.5" fill="#5eead4" stroke="#fff" stroke-width="1.6"/>

      <!-- Subtle, Compact GitHub CI Verification Lens -->
      <g id="a2CiLens" transform="translate(734,342)">
        <circle id="a2CiRing" cx="0" cy="0" r="46" fill="rgba(16,185,129,.14)" stroke="#34d399" stroke-width="2.2" stroke-dasharray="8 6"/>
        <circle cx="0" cy="0" r="33" fill="#061622" stroke="#10b981" stroke-width="2.6"/>
        <path d="M-12 1 L-4 10 L14 -9" stroke="#6ee7b7" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="0" y="68" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="800" fill="#6ee7b7">GitHub CI ✓</text>
        <text x="0" y="86" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#94a3b8" data-en="Auto Verified" data-zh="自动校验入池">Auto Verified</text>
      </g>

      <!-- Right: Radiant ShareRUA Open Data Hub Galaxy -->
      <g id="a2Galaxy" transform="translate(1042,342)">
        <circle id="a2GalAura" cx="0" cy="0" r="172" fill="url(#cyanAura)" opacity=".7"/>
        <circle id="a2OrbitOuter" cx="0" cy="0" r="136" stroke="rgba(96,165,250,.38)" stroke-width="1.8" stroke-dasharray="12 10"/>
        <circle id="a2OrbitInner" cx="0" cy="0" r="102" stroke="rgba(94,234,212,.48)" stroke-width="2" stroke-dasharray="6 8"/>
        <g id="a2WorldDots">
          ${[
            [0, '#fbbf24', 'Real B3'], [45, '#60a5fa', 'LIBERO'], [90, '#2dd4bf', 'BEHAVIOR'], [135, '#c084fc', 'DexHand'],
            [180, '#fbbf24', 'YAM'], [225, '#60a5fa', 'RoboDojo'], [270, '#2dd4bf', 'Olympics'], [315, '#c084fc', 'RoboCasa']
          ].map(([deg, col, lbl], idx) => {
            const rad = deg * Math.PI / 180;
            const x = (Math.cos(rad) * 136).toFixed(1);
            const y = (Math.sin(rad) * 136).toFixed(1);
            return `<g id="a2Node${idx}" opacity=".28"><circle cx="${x}" cy="${y}" r="7.5" fill="${col}" stroke="#fff" stroke-width="1.6"/></g>`;
          }).join('')}
        </g>
        <circle cx="0" cy="0" r="76" fill="rgba(10,18,36,.95)" stroke="url(#gBlueTeal)" stroke-width="4"/>
        <path d="M-32 -5 A32 32 0 0 1 25 -22" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M16 -31 L27 -21 L14 -17" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M32 5 A32 32 0 0 1 -25 22" stroke="#5eead4" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M-16 31 L-27 21 L-14 17" stroke="#5eead4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 -15 L5.5 -5.5 L15 0 L5.5 5.5 L0 15 L-5.5 5.5 L-15 0 L-5.5 -5.5 Z" fill="#fef08a"/>
        <text x="0" y="178" text-anchor="middle" font-family="sans-serif" font-size="21" font-weight="900" fill="#fff" data-en="ShareRUA Data Hub" data-zh="ShareRUA 开放数据池">ShareRUA Data Hub</text>
        <text x="0" y="202" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#5eead4">50,409+ eps · 48 Scenes · Open</text>
      </g>
    </g>

    <!-- ==================== ACT 3: CO-TRAINING THE OPEN *RUA SQUAD (CLEAN SEPARATION!) ==================== -->
    <g id="fAct3" opacity="0">
      <polygon points="480,0 760,0 850,580 390,580" fill="url(#gBeamDown)" opacity=".55"/>

      <!-- Left convergence streams curve cleanly into the LOWER arena energy core (NEVER cross StarRUA!) -->
      <g fill="none" stroke-linecap="round">
        <path d="M312 162 C384 162, 412 380, 488 386" stroke="#fbbf24" stroke-width="4" stroke-opacity=".92"/>
        <path d="M312 276 C378 276, 412 384, 488 386" stroke="#60a5fa" stroke-width="3" stroke-opacity=".68"/>
        <path d="M312 390 C378 390, 412 388, 488 386" stroke="#2dd4bf" stroke-width="3" stroke-opacity=".68"/>
        <path d="M312 504 C384 504, 412 392, 488 386" stroke="#c084fc" stroke-width="3" stroke-opacity=".68"/>
      </g>

      <!-- Right holographic skill projection rays emerge cleanly from LOWER-RIGHT arena core (NEVER cross ??? RUA!) -->
      <g fill="none" stroke-width="2.8" stroke-linecap="round">
        <path id="a3Ray0" d="M752 386 C826 386, 846 162, 916 162" stroke="#60a5fa" opacity=".18"/>
        <path id="a3Ray1" d="M752 386 C826 386, 846 276, 916 276" stroke="#fbbf24" opacity=".18"/>
        <path id="a3Ray2" d="M752 386 C826 386, 846 390, 916 390" stroke="#c084fc" opacity=".18"/>
        <path id="a3Ray3" d="M752 386 C826 386, 846 504, 916 504" stroke="#2dd4bf" opacity=".18"/>
      </g>

      <!-- Left: Your Golden Stream + Community Trajectory Streams -->
      ${[
        { y: 162, en: '★ Your Trajectories', zh: '★ 你的轨迹数据', subEn: 'Real + Sim Rollouts', subZh: '实机 / 仿真高质量轨迹', col: '#fbbf24', hi: true },
        { y: 276, en: 'Community · Real Arms', zh: '社区 · 真机双臂与单臂', subEn: 'B3 · YAM · Piper · DROID', subZh: '思谋 B3 · YAM · Piper', col: '#60a5fa', hi: false },
        { y: 390, en: 'Community · Multi-Sim', zh: '社区 · 多仿真与导航', subEn: 'LIBERO · BEHAVIOR · RoboDojo', subZh: 'LIBERO · BEHAVIOR · 厨房', col: '#2dd4bf', hi: false },
        { y: 504, en: 'Community · Humanoid/Dex', zh: '社区 · 人形与灵巧手', subEn: 'DexHand · Olympics · Go1', subZh: 'DexHand · 人形 · 四足', col: '#c084fc', hi: false }
      ].map((s, i) => `
        <g transform="translate(52,${s.y - 34})">
          <rect width="260" height="68" rx="16" fill="${s.hi ? 'rgba(30,22,12,.94)' : 'rgba(15,23,42,.90)'}" stroke="${s.col}" stroke-width="${s.hi ? '2.6' : '1.6'}"/>
          <polygon transform="translate(26,34) scale(.75)" points="${crystalPoly}" fill="${s.hi ? 'url(#gGold)' : s.col}" stroke="#fff" stroke-width="1.6"/>
          <text x="50" y="30" font-family="sans-serif" font-size="14" font-weight="850" fill="${s.hi ? '#fef08a' : '#f8fafc'}" data-en="${s.en}" data-zh="${s.zh}">${s.en}</text>
          <text x="50" y="51" font-family="monospace" font-size="11" fill="${s.hi ? '#fed7aa' : '#94a3b8'}" data-en="${s.subEn}" data-zh="${s.subZh}">${s.subEn}</text>
        </g>
        <circle id="a3InBead${i}" cx="312" cy="${s.y}" r="${s.hi ? 7.5 : 6}" fill="${s.col}" stroke="#fff" stroke-width="1.6"/>
      `).join('')}

      <!-- CENTERPIECE: OPEN RUA MODEL SQUAD (Clean Triangular Anime Formation!) -->
      <g id="a3Squad" transform="translate(620,356)">
        <ellipse cx="0" cy="144" rx="184" ry="26" fill="url(#gFloor)" stroke="rgba(45,212,191,.45)" stroke-width="1.8"/>
        <ellipse cx="0" cy="144" rx="122" ry="15" stroke="rgba(96,165,250,.40)" stroke-width="1.4" stroke-dasharray="8 6"/>

        <circle id="a3Aura" cx="0" cy="-16" r="168" fill="url(#cyanAura)" opacity=".75"/>
        <circle id="a3Ring1" cx="0" cy="-16" r="150" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="18 11" opacity=".48"/>
        <circle id="a3Ring2" cx="0" cy="-16" r="122" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="7 9" opacity=".38"/>

        <!-- LEFT WING MECHA: StarRUA (Cleanly elevated above cables!) -->
        <g id="a3WingLeft" transform="translate(-120,-138)">
          <circle cx="0" cy="0" r="46" fill="url(#goldAura)" opacity=".45"/>
          <path d="M0 -42 L3.2 -33 L12 -30 L3.2 -27 L0 -18 L-3.2 -27 L-12 -30 L-3.2 -33 Z" fill="#fbbf24"/>
          <rect x="-32" y="-24" width="64" height="44" rx="16" fill="url(#gArmorGold)" stroke="#fbbf24" stroke-width="2.2"/>
          <rect x="-22" y="-14" width="44" height="22" rx="8" fill="#030712"/>
          <circle class="anim-eye" cx="-9" cy="-3" r="3.8" fill="#fbbf24"/>
          <circle class="anim-eye" cx="9" cy="-3" r="3.8" fill="#fbbf24"/>
          <circle cx="-7.8" cy="-4.5" r="1.2" fill="#fff"/>
          <circle cx="10.2" cy="-4.5" r="1.2" fill="#fff"/>
          <rect x="-44" y="26" width="88" height="24" rx="12" fill="rgba(5,9,20,.95)" stroke="#fbbf24" stroke-width="1.6"/>
          <text x="0" y="42" text-anchor="middle" font-family="monospace" font-size="11.2" font-weight="850" fill="#fef08a">★ StarRUA</text>
        </g>

        <!-- RIGHT WING MECHA: Unknown / Future ??? RUA (Cleanly elevated above arm & rays!) -->
        <g id="a3WingRight" transform="translate(120,-138)">
          <circle cx="0" cy="0" r="46" fill="url(#violetAura)" opacity=".55"/>
          <circle cx="0" cy="-32" r="5.5" fill="#c084fc"/>
          <rect x="-32" y="-24" width="64" height="44" rx="16" fill="rgba(15,23,42,.80)" stroke="#c084fc" stroke-width="2.2" stroke-dasharray="7 4"/>
          <rect x="-22" y="-14" width="44" height="22" rx="8" fill="rgba(3,7,18,.90)"/>
          <text x="0" y="2" text-anchor="middle" font-family="monospace" font-size="14" font-weight="900" fill="#e9d5ff">? ?</text>
          <rect x="-46" y="26" width="92" height="24" rx="12" fill="rgba(5,9,20,.95)" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="5 3"/>
          <text x="0" y="42" text-anchor="middle" font-family="monospace" font-size="11" font-weight="850" fill="#e9d5ff">??? RUA</text>
        </g>

        <!-- CENTER HERO MECHA: Wildcard *RUA -->
        <g transform="translate(0,18)">
          <line x1="0" y1="-74" x2="0" y2="-96" stroke="#60a5fa" stroke-width="3.6" stroke-linecap="round"/>
          <circle id="a3AntGlow" cx="0" cy="-102" r="8" fill="#2dd4bf" stroke="#fff" stroke-width="2"/>
          <rect x="-54" y="-74" width="108" height="64" rx="26" fill="url(#gArmor)" stroke="#60a5fa" stroke-width="3"/>
          <path d="M-38 -68 H38" stroke="rgba(147,197,253,.45)" stroke-width="3" stroke-linecap="round"/>
          <rect x="-40" y="-58" width="80" height="36" rx="14" fill="#030712" stroke="rgba(94,234,212,.55)" stroke-width="1.6"/>
          <g id="a3Eyes">
            <ellipse class="anim-eye" cx="-16" cy="-40" rx="7" ry="8.5" fill="#2dd4bf"/>
            <ellipse class="anim-eye" cx="16" cy="-40" rx="7" ry="8.5" fill="#2dd4bf"/>
            <circle cx="-13.5" cy="-43.5" r="2.6" fill="#fff"/>
            <circle cx="18.5" cy="-43.5" r="2.6" fill="#fff"/>
          </g>
          <!-- Anime awakening eye lens flare -->
          <path id="a3EyeFlare" d="M-16 -52 L-14 -42 L-4 -40 L-14 -38 L-16 -28 L-18 -38 L-28 -40 L-18 -42 Z M16 -52 L18 -42 L28 -40 L18 -38 L16 -28 L14 -38 L4 -40 L14 -42 Z" fill="#ffffff" opacity="0"/>
          <rect x="-60" y="-4" width="120" height="78" rx="25" fill="url(#gArmor)" stroke="#2dd4bf" stroke-width="3"/>
          <circle cx="0" cy="34" r="26" fill="rgba(37,99,235,.34)" stroke="#60a5fa" stroke-width="2"/>
          <text id="a3ChestStar" x="0" y="45" text-anchor="middle" font-family="monospace" font-size="33" font-weight="900" fill="url(#gGold)">*</text>
          <!-- Articulated Right Arm flexing & waving cleanly clear of ??? RUA! -->
          <g id="a3ArmR">
            <path d="M60 18 L86 2 L102 -16" stroke="#60a5fa" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="86" cy="2" r="7.5" fill="#0f172a" stroke="#5eead4" stroke-width="3"/>
            <path d="M100 -20 L114 -28 M105 -10 L119 -5" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>
          </g>
          <g id="a3ArmL">
            <path d="M-60 18 L-86 38 L-98 22" stroke="#3b82f6" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="-86" cy="38" r="7" fill="#0f172a" stroke="#93c5fd" stroke-width="2.8"/>
          </g>
          <rect x="-112" y="88" width="224" height="34" rx="17" fill="rgba(5,9,20,.95)" stroke="#2dd4bf" stroke-width="2"/>
          <text x="0" y="110" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="900" fill="#fff" data-en="* RUA · Open Models" data-zh="* RUA · 开源具身模型家族">* RUA · Open Models</text>
          <text x="0" y="140" text-anchor="middle" font-family="monospace" font-size="11.2" font-weight="700" fill="#5eead4" data-en="StarRUA · Your RUA · Future *RUA" data-zh="StarRUA · 你的 RUA · 更多未知 *RUA">StarRUA · Your RUA · Future *RUA</text>
          <rect x="-92" y="150" width="184" height="9" rx="4.5" fill="rgba(255,255,255,.12)"/>
          <rect id="a3ChargeBar" x="-92" y="150" width="16" height="9" rx="4.5" fill="url(#gMint)"/>
        </g>
      </g>

      <!-- Right: 4 Holographic Embodied Skill Panels WITH REAL SHARERUA ROBOT PHOTOS! -->
      ${[
        { y: 162, img: 'assets/thumbs/real_b3.jpg', en: 'Real Bimanual', zh: '双臂真机协同', tag: 'REAL + SIM', col: '#60a5fa' },
        { y: 276, img: 'assets/thumbs/efe_dexhand.jpg', en: 'Dexterous Hands', zh: '高自由度灵巧手', tag: 'HIGH-DOF', col: '#fbbf24' },
        { y: 390, img: 'assets/thumbs/efe_olympics.jpg', en: 'Humanoid & Loco', zh: '全身人形与足式', tag: 'WHOLE-BODY', col: '#c084fc' },
        { y: 504, img: 'assets/thumbs/efe_behavior1k.jpg', en: 'Mobile Household', zh: '长程家庭移动操作', tag: 'LONG-HORIZON', col: '#2dd4bf' }
      ].map((sk, i) => `
        <g id="a3Skill${i}" transform="translate(918,${sk.y - 44})" opacity=".28">
          <rect width="310" height="88" rx="16" fill="rgba(12,20,38,.92)" stroke="${sk.col}" stroke-width="2"/>
          <rect x="9" y="9" width="110" height="70" rx="9" fill="#030712" stroke="${sk.col}" stroke-opacity=".6"/>
          <image href="${sk.img}" x="10" y="10" width="108" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipHolo)"/>
          <text x="134" y="38" font-family="sans-serif" font-size="15.2" font-weight="850" fill="#fff" data-en="${sk.en}" data-zh="${sk.zh}">${sk.en}</text>
          <rect x="134" y="49" width="96" height="20" rx="10" fill="rgba(255,255,255,.07)" stroke="${sk.col}" stroke-opacity=".5"/>
          <text x="182" y="62.5" text-anchor="middle" font-family="monospace" font-size="9.8" font-weight="800" fill="${sk.col}">${sk.tag}</text>
        </g>
      `).join('')}
    </g>

    <!-- ==================== ACT 4: COMMUNITY REVIEW, CURATION & RUA ASCENSION ==================== -->
    <g id="fAct4" opacity="0">
      <g id="a4SpeedLines" stroke="#5eead4" stroke-width="1.6" opacity="0">
        <line x1="650" y1="210" x2="1260" y2="120"/><line x1="690" y1="290" x2="1260" y2="210"/>
        <line x1="740" y1="380" x2="1260" y2="300"/><line x1="660" y1="450" x2="1260" y2="390"/>
      </g>

      <!-- TOP STRIP: 3 Chibi Community Researchers with Manga Speech Bubbles + Tails -->
      <g id="a4Bub0" transform="translate(80,74)" opacity="0">
        <g transform="translate(30,36)">
          <circle r="24" fill="rgba(16,185,129,.22)" stroke="#34d399" stroke-width="2"/>
          <path d="M-13 18 C-13 6, 13 6, 13 18 Z" fill="#10b981"/>
          <circle cx="0" cy="-2" r="11" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M-12 -3 A12 12 0 0 1 12 -3" stroke="#34d399" stroke-width="2.8" fill="none"/>
        </g>
        <path d="M80 6 H334 A16 16 0 0 1 350 22 V50 A16 16 0 0 1 334 66 H120 L108 78 L104 66 H80 A16 16 0 0 1 64 50 V22 A16 16 0 0 1 80 6 Z" fill="rgba(16,185,129,.16)" stroke="#34d399" stroke-width="2"/>
        <text x="82" y="31" font-family="sans-serif" font-size="13.8" font-weight="800" fill="#6ee7b7" data-en="&quot;Real robot run is super clean!&quot;" data-zh="「真机轨迹超稳，涨点明显！」">"Real robot run is super clean!"</text>
        <text x="82" y="52" font-family="monospace" font-size="10.6" fill="#a7f3d0" data-en="Community Review · Recommended" data-zh="社区实测评论 · 优质推荐">Community Review · Recommended</text>
      </g>

      <g id="a4Bub1" transform="translate(460,74)" opacity="0">
        <g transform="translate(30,36)">
          <circle r="24" fill="rgba(244,63,94,.20)" stroke="#fb7185" stroke-width="2"/>
          <path d="M-13 18 C-13 6, 13 6, 13 18 Z" fill="#f43f5e"/>
          <circle cx="0" cy="-2" r="11" fill="#fed7aa" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="-8" y="-4" width="6" height="4" rx="1.5" fill="#0f172a" stroke="#fda4af"/>
          <rect x="2" y="-4" width="6" height="4" rx="1.5" fill="#0f172a" stroke="#fda4af"/>
        </g>
        <path d="M80 6 H334 A16 16 0 0 1 350 22 V50 A16 16 0 0 1 334 66 H120 L108 78 L104 66 H80 A16 16 0 0 1 64 50 V22 A16 16 0 0 1 80 6 Z" fill="rgba(244,63,94,.16)" stroke="#fb7185" stroke-width="2"/>
        <text x="82" y="31" font-family="sans-serif" font-size="13.8" font-weight="800" fill="#fda4af" data-en="&quot;Frame drift here, filter out&quot;" data-zh="「这段帧漂移了，先过滤掉」">"Frame drift here, filter out"</text>
        <text x="82" y="52" font-family="monospace" font-size="10.6" fill="#fecdd3" data-en="Quality Check · Flagged" data-zh="社区公开质检 · 标记淘汰">Quality Check · Flagged</text>
      </g>

      <g id="a4Bub2" transform="translate(840,74)" opacity="0">
        <g transform="translate(30,36)">
          <circle r="24" fill="rgba(59,130,246,.22)" stroke="#60a5fa" stroke-width="2"/>
          <path d="M-13 18 C-13 6, 13 6, 13 18 Z" fill="#3b82f6"/>
          <circle cx="0" cy="-2" r="11" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
        </g>
        <path d="M80 6 H346 A16 16 0 0 1 362 22 V50 A16 16 0 0 1 346 66 H140 L128 78 L124 66 H80 A16 16 0 0 1 64 50 V22 A16 16 0 0 1 80 6 Z" fill="rgba(59,130,246,.18)" stroke="#60a5fa" stroke-width="2"/>
        <text x="82" y="31" font-family="sans-serif" font-size="13.8" font-weight="800" fill="#93c5fd" data-en="&quot;Curated pool lifts all *RUA ✓&quot;" data-zh="「精选回流，RUA 整体变强 ✓」">"Curated pool lifts all *RUA ✓"</text>
        <text x="82" y="52" font-family="monospace" font-size="10.6" fill="#bfdbfe" data-en="Curated Flywheel · Re-Train" data-zh="精选池回流 · 持续进化">Curated Flywheel · Re-Train</text>
      </g>

      <!-- LEFT: Mixed Community Pool Entering Curation Belt -->
      <g transform="translate(56,222)">
        <rect width="206" height="220" rx="20" fill="rgba(15,23,42,.90)" stroke="rgba(148,163,184,.28)" stroke-width="1.8"/>
        <text x="103" y="34" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="850" fill="#f8fafc" data-en="Real Eval Mix" data-zh="真实训测数据池">Real Eval Mix</text>
        <rect x="20" y="54" width="166" height="36" rx="10" fill="rgba(16,185,129,.18)" stroke="#34d399" stroke-width="1.6"/>
        <text x="103" y="77" text-anchor="middle" font-family="monospace" font-size="12" font-weight="800" fill="#6ee7b7" data-en="✓ High-Gain Runs" data-zh="✓ 高增益轨迹">✓ High-Gain Runs</text>
        <rect x="20" y="104" width="166" height="36" rx="10" fill="rgba(244,63,94,.18)" stroke="#fb7185" stroke-width="1.6"/>
        <text x="103" y="127" text-anchor="middle" font-family="monospace" font-size="12" font-weight="800" fill="#fda4af" data-en="✗ Noisy / Drift" data-zh="✗ 漂移 / 脏数据">✗ Noisy / Drift</text>
        <rect x="20" y="154" width="166" height="36" rx="10" fill="rgba(251,191,36,.18)" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="103" y="177" text-anchor="middle" font-family="monospace" font-size="12" font-weight="800" fill="#fef08a" data-en="★ Clean CoT Gold" data-zh="★ 清晰推理精选">★ Clean CoT Gold</text>
      </g>

      <!-- CONDUITS around the Curation Prism -->
      <path d="M262 332 H392" stroke="rgba(148,163,184,.48)" stroke-width="3.6" stroke-dasharray="8 6"/>
      <path d="M520 310 C568 310, 578 272, 624 272" stroke="#34d399" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      <path d="M460 398 V486" stroke="#fb7185" stroke-width="3" stroke-dasharray="6 6" fill="none"/>

      <!-- Animated Sorting Particles (rendered BEHIND prism so they NEVER collide with prism text!) -->
      <g id="a4Good0"><polygon points="${crystalPoly}" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/><text y="4.5" text-anchor="middle" font-family="monospace" font-size="12" font-weight="900" fill="#052e16">✓</text></g>
      <g id="a4Good1"><polygon points="${crystalPoly}" fill="url(#gGold)" stroke="#fef08a" stroke-width="2"/><text y="4.5" text-anchor="middle" font-family="monospace" font-size="12" font-weight="900" fill="#451a03">★</text></g>
      <g id="a4Bad0"><rect x="-13" y="-11" width="26" height="22" rx="6" fill="#e11d48" stroke="#fda4af" stroke-width="1.8"/><text y="4.5" text-anchor="middle" font-family="monospace" font-size="12" font-weight="900" fill="#fff">✗</text></g>

      <!-- CENTER: Crystalline Community Curation Prism (drawn ABOVE particles for crisp clean tunnel!) -->
      <g transform="translate(460,332)">
        <circle id="a4PrismAura" cx="0" cy="0" r="78" fill="url(#cyanAura)" opacity=".45"/>
        <polygon points="-68,-60 60,-38 60,38 -68,60" fill="#0a1326" stroke="#2dd4bf" stroke-width="3"/>
        <text x="-6" y="-6" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="900" fill="#5eead4" data-en="Community" data-zh="社区评议">Community</text>
        <text x="-6" y="18" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="900" fill="#fff" data-en="Curation" data-zh="优胜劣汰">Curation</text>
      </g>

      <!-- BOTTOM RECYCLE BIN -->
      <g transform="translate(366,488)">
        <rect width="188" height="48" rx="13" fill="rgba(244,63,94,.12)" stroke="rgba(251,113,133,.50)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="94" y="29" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="800" fill="#fda4af" data-en="✗ Filtered / Replaced" data-zh="✗ 淘汰 / 替换问题数据">✗ Filtered / Replaced</text>
      </g>

      <!-- RIGHT: OPEN RUA ECOSYSTEM ASCENSION GRAPH (Zero Overlap Between Curves & Labels!) -->
      <g transform="translate(626,174)">
        <rect width="598" height="368" rx="22" fill="rgba(10,18,36,.95)" stroke="url(#gBlueTeal)" stroke-width="2.8"/>

        <circle cx="42" cy="44" r="22" fill="url(#gArmor)" stroke="#2dd4bf" stroke-width="2.2"/>
        <text x="42" y="53" text-anchor="middle" font-family="monospace" font-size="26" font-weight="900" fill="url(#gGold)">*</text>
        <text x="78" y="38" font-family="sans-serif" font-size="19.5" font-weight="900" fill="#fff" data-en="Open RUA Capability Ascension" data-zh="开源 RUA 模型性能持续跃升">Open RUA Capability Ascension</text>
        <g transform="translate(78,50)">
          <rect x="0" y="0" width="84" height="22" rx="11" fill="rgba(251,191,36,.16)" stroke="rgba(251,191,36,.55)"/>
          <text x="42" y="15" text-anchor="middle" font-family="monospace" font-size="10.8" font-weight="800" fill="#fde68a">★ StarRUA</text>
          <rect x="94" y="0" width="76" height="22" rx="11" fill="rgba(45,212,191,.18)" stroke="rgba(45,212,191,.60)"/>
          <text x="132" y="15" text-anchor="middle" font-family="monospace" font-size="10.8" font-weight="800" fill="#5eead4">*RUA</text>
          <rect x="180" y="0" width="108" height="22" rx="11" fill="rgba(192,132,252,.16)" stroke="rgba(192,132,252,.55)" stroke-dasharray="4 3"/>
          <text x="234" y="15" text-anchor="middle" font-family="monospace" font-size="10.8" font-weight="800" fill="#e9d5ff">Future *RUA</text>
        </g>

        <g stroke="rgba(148,163,184,.14)" stroke-width="1.2">
          <line x1="44" y1="118" x2="556" y2="118"/>
          <line x1="44" y1="178" x2="556" y2="178"/>
          <line x1="44" y1="238" x2="556" y2="238"/>
          <line x1="44" y1="298" x2="556" y2="298"/>
        </g>

        <!-- 3 Rising Model Curves (cleanly separated!) -->
        <path id="a4SubCurve" d="M62 292 C150 282, 190 250, 236 242 C310 228, 348 196, 398 186 C458 174, 496 158, 538 144" stroke="#fbbf24" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round" fill="none" opacity="0"/>
        <path id="a4FutureCurve" d="M236 220 C312 194, 354 150, 398 128 C456 102, 494 92, 540 80" stroke="#c084fc" stroke-width="2.8" stroke-dasharray="5 5" stroke-linecap="round" fill="none" opacity="0"/>
        <path id="a4CurveArea" d="M62 284 C148 266, 186 232, 236 220 C308 202, 346 168, 398 156 C458 142, 494 126, 538 112 L538 298 L62 298 Z" fill="url(#gChartArea)" opacity="0"/>
        <path id="a4CurveLine" d="M62 284 C148 266, 186 232, 236 220 C308 202, 346 168, 398 156 C458 142, 494 126, 538 112" stroke="url(#gMint)" stroke-width="5.5" stroke-linecap="round" fill="none" stroke-dasharray="580" stroke-dashoffset="580"/>

        <!-- Step-Up Milestones (ALL badges placed cleanly ABOVE every curve!) -->
        <g id="a4Pt0" opacity="0">
          <circle cx="62" cy="284" r="7" fill="#60a5fa" stroke="#fff" stroke-width="2"/>
          <text x="62" y="328" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#94a3b8">Gen 1</text>
        </g>
        <g id="a4Pt1" opacity="0">
          <circle cx="236" cy="220" r="7.5" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
          <rect x="190" y="176" width="92" height="24" rx="12" fill="rgba(56,189,248,.18)" stroke="rgba(56,189,248,.5)"/>
          <text x="236" y="192" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#bae6fd" data-en="Curate Mix" data-zh="筛选提纯">Curate Mix</text>
          <text x="236" y="328" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#94a3b8">Gen 2</text>
        </g>
        <g id="a4Pt2" opacity="0">
          <circle cx="398" cy="156" r="8" fill="#2dd4bf" stroke="#fff" stroke-width="2"/>
          <rect x="336" y="88" width="96" height="24" rx="12" fill="rgba(45,212,191,.18)" stroke="rgba(45,212,191,.55)"/>
          <text x="384" y="104" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#99f6e4" data-en="Co-Train ↑" data-zh="多轮共训 ↑">Co-Train ↑</text>
          <text x="398" y="328" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#94a3b8">Gen 3</text>
        </g>
        <g id="a4Pt3" opacity="0">
          <circle cx="538" cy="112" r="24" fill="url(#goldAura)"/>
          <circle cx="538" cy="112" r="9" fill="#34d399" stroke="#fff" stroke-width="2.5"/>
          <g id="a4PeakMascot" transform="translate(534,54)">
            <rect x="-22" y="-14" width="44" height="28" rx="10" fill="url(#gArmor)" stroke="#fef08a" stroke-width="2"/>
            <rect x="-15" y="-8" width="30" height="14" rx="5" fill="#030712"/>
            <path d="M-9 -1 Q-6 -6 -3 -1 M3 -1 Q6 -6 9 -1" stroke="#5eead4" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <text x="498" y="64" text-anchor="end" font-family="monospace" font-size="15.5" font-weight="900" fill="#fef08a">RUA ↑↑</text>
          <text x="538" y="328" text-anchor="middle" font-family="monospace" font-size="12" font-weight="900" fill="#6ee7b7">Next *RUA+</text>
        </g>
      </g>

      <path d="M920 546 C640 582, 290 582, 156 446" stroke="#2dd4bf" stroke-width="2.2" stroke-dasharray="8 7" fill="none" opacity=".45"/>
      <path d="M148 456 L156 444 L168 452" stroke="#2dd4bf" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".6"/>
    </g>

    <!-- ==================== FINALE END-CARD OVERLAY (35.0s – 38.0s) ==================== -->
    <g id="fFinale" opacity="0">
      <rect width="1280" height="720" fill="#050b19" opacity=".97"/>
      <rect width="1280" height="720" fill="url(#nebulaBlue)"/>
      <rect width="1280" height="720" fill="url(#nebulaTeal)"/>
      <rect width="1280" height="720" fill="url(#microDot)"/>
      <circle cx="640" cy="336" r="280" fill="url(#cyanAura)" opacity=".55"/>
      <circle cx="640" cy="336" r="190" stroke="rgba(94,234,212,.22)" stroke-width="1.6" stroke-dasharray="10 10"/>
      <!-- Brand Eyebrow -->
      <text x="640" y="138" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="800" letter-spacing=".18em" fill="#5eead4" data-en="RUA-INDEX · OPEN INDEX FOR ROBOT-USE AGENTS" data-zh="RUA-INDEX · ROBOT-USE AGENT 开源社区索引">RUA-INDEX · OPEN INDEX FOR ROBOT-USE AGENTS</text>
      <!-- ShareRUA Radiant Emblem -->
      <g transform="translate(640,224)">
        <circle cx="0" cy="0" r="56" fill="rgba(10,18,36,.96)" stroke="url(#gBlueTeal)" stroke-width="3.6"/>
        <path d="M-24 -4 A24 24 0 0 1 19 -17" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M12 -24 L21 -16 L10 -12" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24 4 A24 24 0 0 1 -19 17" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M-12 24 L-21 16 L-10 12" stroke="#5eead4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 -11 L4 -4 L11 0 L4 4 L0 11 L-4 4 L-11 0 L-4 -4 Z" fill="#fef08a"/>
      </g>
      <text x="640" y="352" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="900" fill="#ffffff" letter-spacing="-.02em" data-en="Every Robot Run. Open, Verifiable, Reusable." data-zh="让每一次机器人交互，开放、可见、被复用。">Every Robot Run. Open, Verifiable, Reusable.</text>
      <rect x="478" y="402" width="324" height="46" rx="23" fill="rgba(37,99,235,.22)" stroke="url(#gBlueTeal)" stroke-width="2"/>
      <text x="640" y="430.5" text-anchor="middle" font-family="monospace" font-size="16.5" font-weight="800" fill="#f8fafc">rua-index.github.io</text>
    </g>
    `;
  }

  function updateKinematics(totalSec) {
    const { tWrap, actIdx, localT, beatIdx, isFinale } = getActState(totalSec);
    const fadeW = 0.06;

    for (let i = 0; i < 15; i++) {
      const st = document.getElementById('st' + i);
      if (st) {
        const op = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(tWrap * 2.2 + i * 1.3));
        st.setAttribute('opacity', op.toFixed(2));
      }
    }

    for (let i = 0; i < 5; i++) {
      const g = document.getElementById('fAct' + i);
      if (!g) continue;
      let op = 0;
      let dx = 0;
      let sc = 1.0;
      if (i === actIdx) {
        if (localT < fadeW) {
          const p = easeOutCubic(localT / fadeW);
          op = p;
          dx = (1 - p) * 20;
        } else if (i < 4 && localT > 1 - fadeW) {
          const p = easeOutCubic((1 - localT) / fadeW);
          op = p;
          dx = -(1 - p) * 16;
        } else if (i === 4 && tWrap >= 34.8) {
          // Fade Act 5 cleanly out underneath Finale so it NEVER flashes back at 37.9s!
          op = clamp01(1 - (tWrap - 34.8) / 0.45);
        } else {
          op = 1;
        }
        sc = 1.0 + 0.016 * Math.min(localT, 0.72);
      }
      g.setAttribute('opacity', op.toFixed(3));
      const tx = (dx - 640 * (sc - 1)).toFixed(1);
      const ty = (-360 * (sc - 1)).toFixed(1);
      g.setAttribute('transform', i === actIdx ? `translate(${tx},${ty}) scale(${sc.toFixed(4)})` : '');
    }

    // ---- ACT 0: Isolated sleepy islands -> Dramatic ShareRUA Ignition in Beat B! ----
    if (actIdx === 0) {
      const wake = clamp01((localT - 0.44) / 0.24);
      const sleepOp = clamp01(1 - wake * 2.5);
      const bangOp = easeOutCubic(clamp01((localT - 0.50) / 0.14));

      const baseIsl = [[66, 104], [508, 104], [66, 372], [508, 372]];
      baseIsl.forEach(([bx, by], k) => {
        const isl = document.getElementById('a0Isl' + k);
        if (isl) {
          const bob = Math.sin(localT * Math.PI * 3 + k * 1.4) * 3;
          isl.setAttribute('transform', `translate(${bx},${(by + bob).toFixed(1)})`);
        }
        const z = document.getElementById('a0Zzz' + k);
        if (z) {
          z.setAttribute('opacity', sleepOp.toFixed(2));
          z.setAttribute('transform', `translate(0,${(-Math.sin(localT * 9 + k) * 5).toFixed(1)})`);
        }
        const b = document.getElementById('a0Bang' + k);
        if (b) b.setAttribute('opacity', bangOp.toFixed(2));
      });

      const brk = document.getElementById('a0BrokenLinks');
      if (brk) brk.setAttribute('opacity', (1 - wake * 0.85).toFixed(2));
      const warcs = document.getElementById('a0WakeArcs');
      if (warcs) warcs.setAttribute('opacity', (wake * 0.72).toFixed(2));

      // Orbs travel cleanly along the 4 open-sky wake arcs!
      const orbGrp = document.getElementById('a0Orbs');
      const pull = easeInOutQuad(clamp01((localT - 0.52) / 0.44));
      if (orbGrp) orbGrp.setAttribute('opacity', clamp01(wake * 1.6).toFixed(2));
      const arcDefs = [
        [404, 248, 452, 332, 740, 332, 996, 332],
        [846, 210, 916, 210, 948, 274, 996, 318],
        [404, 426, 452, 350, 740, 350, 996, 348],
        [846, 474, 916, 474, 948, 408, 996, 364]
      ];
      arcDefs.forEach((a, k) => {
        const el = document.getElementById('a0Orb' + k);
        if (el) {
          const [x, y] = cubicPt(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], pull);
          el.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
        }
      });

      // Beacon starts dim/standby -> flares brightly at localT >= 0.44!
      const glow = document.getElementById('a0BeaconGlow');
      const core = document.getElementById('a0BeaconCore');
      const ring = document.getElementById('a0BeaconRing');
      const star = document.getElementById('a0CoreStar');
      const bsub = document.getElementById('a0BeaconSub');
      if (glow) glow.setAttribute('opacity', (0.12 + wake * 0.88).toFixed(2));
      if (core) core.setAttribute('opacity', (0.42 + wake * 0.58).toFixed(2));
      if (ring) {
        ring.setAttribute('opacity', (0.22 + wake * 0.78).toFixed(2));
        ring.setAttribute('transform', `rotate(${(localT * 140).toFixed(1)})`);
      }
      if (star) star.setAttribute('opacity', (0.35 + wake * 0.65).toFixed(2));
      if (bsub) bsub.setAttribute('opacity', (0.30 + wake * 0.70).toFixed(2));

      [1, 2, 3].forEach((n, idx) => {
        const w = document.getElementById('a0Wave' + n);
        if (!w) return;
        const bp = clamp01((localT - 0.42) / 0.58);
        const phase = (bp * 2.2 + idx * 0.33) % 1;
        const r = 68 + phase * 360;
        w.setAttribute('r', r.toFixed(1));
        w.setAttribute('opacity', bp > 0 ? ((1 - phase) * 0.78).toFixed(2) : '0');
      });
    }

    // ---- ACT 1: Parallel Code Agents — Zero-Overlap Raw Intake -> Digest -> Crystal Output! ----
    if (actIdx === 1) {
      const ys = [216, 310, 404, 498];
      for (let k = 0; k < 4; k++) {
        const bot = document.getElementById('a1Bot' + k);
        if (bot) {
          const hover = Math.sin(localT * Math.PI * 5 + k * 1.2) * 4;
          bot.setAttribute('transform', `translate(530,${(ys[k] + hover).toFixed(1)})`);
        }
        // Raw packet runs cleanly x=272..460, then disappears into Bot!
        const pIn = (localT * 1.45 + k * 0.24) % 1;
        const rawEl = document.getElementById('a1RawPkt' + k);
        const ant = document.getElementById('a1BotAnt' + k);
        if (rawEl) {
          const rx = 272 + pIn * 188;
          const fadeOut = pIn > 0.84 ? (1 - (pIn - 0.84) / 0.16) : 1;
          const fadeIn = pIn < 0.12 ? (pIn / 0.12) : 1;
          const rot = Math.sin(pIn * 22 + k) * 9;
          rawEl.setAttribute('transform', `translate(${rx.toFixed(1)},${ys[k]}) rotate(${rot.toFixed(1)}) scale(${(0.7 + 0.3 * fadeOut).toFixed(2)})`);
          rawEl.setAttribute('opacity', Math.min(fadeIn, fadeOut).toFixed(2));
        }
        if (ant) ant.setAttribute('fill', pIn > 0.72 ? '#5eead4' : '#ffffff');

        // Output Crystal emerges from Laser Gate x=742..988 (offset phase so it responds to Bot!)
        const pOut = (pIn + 0.52) % 1;
        const crysEl = document.getElementById('a1CrysPkt' + k);
        const flash = document.getElementById('a1Flash' + k);
        if (crysEl) {
          const cx = 742 + pOut * 246;
          const cIn = pOut < 0.14 ? (pOut / 0.14) : 1;
          const cOut = pOut > 0.86 ? (1 - (pOut - 0.86) / 0.14) : 1;
          crysEl.setAttribute('transform', `translate(${cx.toFixed(1)},${ys[k]}) scale(${(0.75 + 0.25 * cIn).toFixed(2)})`);
          crysEl.setAttribute('opacity', Math.min(cIn, cOut).toFixed(2));
        }
        if (flash) {
          const fop = pOut < 0.22 ? (1 - pOut / 0.22) : 0;
          flash.setAttribute('opacity', fop.toFixed(2));
        }
      }
      const beam = document.getElementById('a1LaserBeam');
      if (beam) beam.setAttribute('opacity', (0.68 + 0.32 * Math.sin(localT * 24)).toFixed(2));
    }

    // ---- ACT 2: Own HF Satellites -> Subtle GitHub CI Lens -> ShareRUA Galaxy ----
    if (actIdx === 2) {
      const ys = [154, 272, 398, 522];
      for (let k = 0; k < 4; k++) {
        const p = (localT * 1.55 + k * 0.24) % 1;
        const pt = cubicPt(438, ys[k], 555, ys[k], 590, 342, 694, 342, p);
        const el = document.getElementById('a2Pulse' + k);
        if (el) {
          el.setAttribute('cx', pt[0].toFixed(1));
          el.setAttribute('cy', pt[1].toFixed(1));
        }
      }
      // Verified pulses shooting cleanly from GitHub CI -> ShareRUA Planet
      [0, 1].forEach(j => {
        const p = (localT * 1.9 + j * 0.5) % 1;
        const op = document.getElementById('a2OutP' + j);
        if (op) op.setAttribute('cx', (776 + p * 182).toFixed(1));
      });
      const ciRing = document.getElementById('a2CiRing');
      if (ciRing) ciRing.setAttribute('transform', `rotate(${(localT * 210).toFixed(1)})`);
      const o1 = document.getElementById('a2OrbitOuter');
      const o2 = document.getElementById('a2OrbitInner');
      const ga = document.getElementById('a2GalAura');
      if (o1) o1.setAttribute('transform', `rotate(${(localT * 90).toFixed(1)})`);
      if (o2) o2.setAttribute('transform', `rotate(${(-localT * 140).toFixed(1)})`);
      if (ga) ga.setAttribute('opacity', (0.52 + localT * 0.45).toFixed(2));
      for (let d = 0; d < 8; d++) {
        const nd = document.getElementById('a2Node' + d);
        if (nd) {
          const lit = clamp01((localT - (0.12 + d * 0.08)) * 5);
          nd.setAttribute('opacity', (0.24 + lit * 0.76).toFixed(2));
        }
      }
    }

    // ---- ACT 3: Awakening the Open *RUA Squad ----
    if (actIdx === 3) {
      const ys = [162, 276, 390, 504];
      for (let k = 0; k < 4; k++) {
        const p = (localT * 1.65 + k * 0.23) % 1;
        const pt = cubicPt(312, ys[k], 380, ys[k], 412, 386, 488, 386, p);
        const bead = document.getElementById('a3InBead' + k);
        if (bead) {
          bead.setAttribute('cx', pt[0].toFixed(1));
          bead.setAttribute('cy', pt[1].toFixed(1));
        }
        const lit = easeOutCubic(clamp01((localT - (0.16 + k * 0.12)) / 0.16));
        const sk = document.getElementById('a3Skill' + k);
        const ray = document.getElementById('a3Ray' + k);
        if (sk) sk.setAttribute('opacity', (0.22 + lit * 0.78).toFixed(2));
        if (ray) ray.setAttribute('opacity', (0.14 + lit * 0.80).toFixed(2));
      }
      const r1 = document.getElementById('a3Ring1');
      const r2 = document.getElementById('a3Ring2');
      const armR = document.getElementById('a3ArmR');
      const bar = document.getElementById('a3ChargeBar');
      const star = document.getElementById('a3ChestStar');
      const wl = document.getElementById('a3WingLeft');
      const wr = document.getElementById('a3WingRight');
      const eyes = document.getElementById('a3Eyes');
      const flare = document.getElementById('a3EyeFlare');
      if (r1) r1.setAttribute('transform', `rotate(${(localT * 130).toFixed(1)})`);
      if (r2) r2.setAttribute('transform', `rotate(${(-localT * 185).toFixed(1)})`);
      if (armR) armR.setAttribute('transform', `rotate(${(Math.sin(localT * Math.PI * 4) * 7).toFixed(1)} 60 18)`);
      if (bar) bar.setAttribute('width', (16 + easeOutCubic(clamp01(localT / 0.70)) * 168).toFixed(1));
      if (eyes) eyes.setAttribute('opacity', (0.35 + easeOutCubic(clamp01(localT / 0.22)) * 0.65).toFixed(2));
      if (flare) {
        const fp = Math.max(0, 1 - Math.abs(localT - 0.28) / 0.14);
        flare.setAttribute('opacity', (fp * 0.95).toFixed(2));
      }
      if (star) {
        const sc = 0.96 + 0.13 * Math.sin(localT * Math.PI * 6);
        star.setAttribute('transform', `translate(0,34) scale(${sc.toFixed(2)}) translate(0,-34)`);
      }
      if (wl) wl.setAttribute('transform', `translate(-120,${(-138 + Math.sin(localT * Math.PI * 3) * 5).toFixed(1)})`);
      if (wr) wr.setAttribute('transform', `translate(120,${(-138 - Math.sin(localT * Math.PI * 3) * 5).toFixed(1)})`);
    }

    // ---- ACT 4: Community Review, Curation Prism & RUA Ascension (Synced to Beat A + Beat B + Music!) ----
    if (actIdx === 4) {
      // Beat A (28.0..31.3s): Reviewers pop in & filter sorts; chart climbs Gen 1 -> Gen 2.
      // Beat B (31.3..34.8s): Pure data floods back -> chart SURGES Gen 2 -> Gen 3 -> Peak RUA ↑↑ right at 32.5s music swell!
      const dramaT = clamp01((tWrap - 28.0) / 6.8);

      [0.04, 0.19, 0.34].forEach((th, i) => {
        const b = document.getElementById('a4Bub' + i);
        if (b) b.setAttribute('opacity', easeOutCubic(clamp01((dramaT - th) / 0.12)).toFixed(2));
      });

      [0, 1].forEach(k => {
        const p = (localT * 1.9 + k * 0.5) % 1;
        let gx, gy;
        if (p < 0.45) {
          const u = p / 0.45;
          gx = 264 + u * 196;
          gy = 332;
        } else {
          const u = (p - 0.45) / 0.55;
          [gx, gy] = cubicPt(460, 332, 540, 332, 566, 272, 624, 272, u);
        }
        const el = document.getElementById('a4Good' + k);
        if (el) el.setAttribute('transform', `translate(${gx.toFixed(1)},${gy.toFixed(1)})`);
      });

      const bp = (localT * 1.7 + 0.25) % 1;
      const badEl = document.getElementById('a4Bad0');
      if (badEl) {
        let bx, by, bop = 1;
        if (bp < 0.48) {
          const u = bp / 0.48;
          bx = 264 + u * 196;
          by = 332;
        } else {
          const u = (bp - 0.48) / 0.52;
          bx = 460;
          by = 332 + u * 160;
          bop = 1 - u * 0.85;
        }
        badEl.setAttribute('transform', `translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${bp > 0.48 ? ((bp - 0.48) * 90).toFixed(1) : 0})`);
        badEl.setAttribute('opacity', bop.toFixed(2));
      }

      // Two-stage rhythmic scaling curve: steady 0->0.42 during Beat A (28.4..31.3s), then dramatic SURGE 0.42->1.00 during Beat B (31.3..33.0s) synced to music!
      let cp = 0;
      if (tWrap >= 28.4 && tWrap < 31.3) {
        cp = 0.42 * easeInOutQuad((tWrap - 28.4) / 2.9);
      } else if (tWrap >= 31.3) {
        cp = 0.42 + 0.58 * easeOutCubic(clamp01((tWrap - 31.3) / 1.65));
      }
      const line = document.getElementById('a4CurveLine');
      const subLine = document.getElementById('a4SubCurve');
      const futLine = document.getElementById('a4FutureCurve');
      const area = document.getElementById('a4CurveArea');
      const spd = document.getElementById('a4SpeedLines');
      if (line) line.setAttribute('stroke-dashoffset', (580 * (1 - cp)).toFixed(1));
      if (subLine) subLine.setAttribute('opacity', (cp * 0.74).toFixed(2));
      if (futLine) futLine.setAttribute('opacity', (clamp01((cp - 0.45) / 0.50) * 0.90).toFixed(2));
      if (area) area.setAttribute('opacity', (cp * 0.96).toFixed(2));
      if (spd) spd.setAttribute('opacity', (clamp01((cp - 0.72) / 0.28) * 0.30).toFixed(2));

      [0.04, 0.34, 0.66, 0.88].forEach((th, i) => {
        const pt = document.getElementById('a4Pt' + i);
        if (pt) pt.setAttribute('opacity', easeOutCubic(clamp01((cp - th) / 0.12)).toFixed(2));
      });
      const pm = document.getElementById('a4PeakMascot');
      if (pm) {
        const hop = Math.abs(Math.sin(localT * Math.PI * 8)) * 8;
        pm.setAttribute('transform', `translate(534,${(54 - hop).toFixed(1)})`);
      }
    }

    // ---- FINALE END-CARD OVERLAY (34.8s -> 38.0s): Zero Act 5 flash-back, clean fade-to-cosmos at 37.65s! ----
    const fin = document.getElementById('fFinale');
    let finaleAlpha = 0;
    if (fin) {
      if (tWrap >= 34.8) {
        const fp = (tWrap - 34.8) / 3.2; // 0..1
        if (fp < 0.16) finaleAlpha = easeOutCubic(fp / 0.16);
        else if (fp > 0.88) finaleAlpha = easeOutCubic((1 - fp) / 0.12);
        else finaleAlpha = 1;
      }
      fin.setAttribute('opacity', finaleAlpha.toFixed(3));
    }

    return { tWrap, actIdx, localT, beatIdx, isFinale, finaleAlpha };
  }

  window.RUA_LIFECYCLE_FILM = {
    ACT_TIMINGS,
    FILM_TOTAL,
    FILM_ACTS,
    getActState,
    buildStageSvg,
    updateKinematics
  };
})();
