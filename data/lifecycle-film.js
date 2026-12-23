// RUA-Index / ShareRUA — 27-Second 3-Act Continuous Anime Lifecycle Film Engine (v7)
// Combines v5's beloved 4-Scattered-Floating-Islands Act 1 + compact GitHub CI ✓ in the merge corridor,
// bold legible typography (13.5–25px), real robot photos on BOTH sides of Act 2, and clean 27s pacing:
//   Act 1 (00–09s): 4 Scattered Floating Lab Islands (Own HF · 100%) -> Wake Beacon -> GitHub CI ✓ -> ShareRUA Hub
//   Act 2 (09–16.5s): 4 Real-Photo Input Trajectories -> Co-Train Open *RUA Family -> 4 Real-Photo Skill Screens
//   Act 3 (16.5–24s): Community Review, Curation & Two-Stage Open RUA Capability Scaling
//   Finale (24–27s): Minimalist Brand Lockup (Every Robot Run. Open, Verifiable, Reusable.)

(function () {
  const ACT_TIMINGS = [
    { start: 0, end: 9 },      // Act 1: 9s — 4 Scattered Floating Islands -> GitHub CI ✓ -> ShareRUA Hub
    { start: 9, end: 16.5 },   // Act 2: 7.5s — Co-Train Open *RUA Squad (real robot frames both sides!)
    { start: 16.5, end: 27 }   // Act 3: 7.5s Review & Ascension + 3s Clean Finale Lockup
  ];
  const FILM_TOTAL = 27.0;

  const FILM_ACTS = [
    {
      badgeEn: 'ACT 01 / 03 · COLLECT SCATTERED RUNS',
      badgeZh: '第 1 幕 / 共 3 幕 · 汇聚散落孤岛',
      tabEn: '01 · Collect & Pool',
      tabZh: '01 · 汇聚散落数据',
      beatsEn: [
        'Scattered robot rollouts across labs and agents sleep isolated on separate drives.',
        'Keep full data in your own Hugging Face, pass GitHub CI, and light up ShareRUA.'
      ],
      beatsZh: [
        '散落在全球实验室孤岛的机器人轨迹，原本各自沉睡、难以复用。',
        '保留在各自 Hugging Face（100% 归属），经 GitHub CI 校验汇入 ShareRUA 数据池。'
      ]
    },
    {
      badgeEn: 'ACT 02 / 03 · CO-TRAIN OPEN *RUA',
      badgeZh: '第 2 幕 / 共 3 幕 · 共训开源 *RUA',
      tabEn: '02 · Co-Train *RUA',
      tabZh: '02 · 共训 *RUA',
      beatsEn: [
        'Your trajectories join 48 community scenes to co-train StarRUA and future *RUA models.',
        'Across real arms, dexterous hands, and humanoids, the open RUA family wakes up together.'
      ],
      beatsZh: [
        '你的轨迹与社区 48 个场景汇合，共同训练 StarRUA 及更多未知的 *RUA 模型。',
        '从真机双臂到灵巧手与人形，开源 RUA 家族在多元交互中同步觉醒。'
      ]
    },
    {
      badgeEn: 'ACT 03 / 03 · CURATE & SCALE RUA',
      badgeZh: '第 3 幕 / 共 3 幕 · 评议筛选与跃升',
      tabEn: '03 · Curate & Scale',
      tabZh: '03 · 评议与跃升',
      beatsEn: [
        'Real training exposes what works: the community reviews, filters drift, and keeps the best.',
        'Clean trajectories flow back into training, lifting every generation of RUA higher!'
      ],
      beatsZh: [
        '真实训测下好坏立现，社区公开评议，筛除漂移脏数据、留住高价值轨迹。',
        '精选数据持续回流共训，推动 StarRUA 与未来每一代 RUA 性能不断跃升！'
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
    let actIdx = 2;
    for (let i = 0; i < ACT_TIMINGS.length; i++) {
      if (tWrap >= ACT_TIMINGS[i].start && tWrap < ACT_TIMINGS[i].end) {
        actIdx = i;
        break;
      }
    }
    const seg = ACT_TIMINGS[actIdx];
    const localT = (tWrap - seg.start) / (seg.end - seg.start);
    let beatIdx = 0;
    if (actIdx === 0) beatIdx = tWrap < 4.0 ? 0 : 1;
    else if (actIdx === 1) beatIdx = tWrap < 12.6 ? 0 : 1;
    else beatIdx = tWrap < 20.1 ? 0 : 1;
    const isFinale = tWrap >= 24.0;
    return { tWrap, actIdx, localT, beatIdx, isFinale };
  }

  function buildStageSvg() {
    const crystalPoly = '0,-16 14,-8 14,8 0,16 -14,8 -14,-8';
    return `
    <defs>
      <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#050b19"/>
        <stop offset="52%" stop-color="#0a1630"/>
        <stop offset="100%" stop-color="#050c1c"/>
      </linearGradient>
      <radialGradient id="nebulaBlue" cx="22%" cy="22%" r="58%">
        <stop offset="0%" stop-color="#2563eb" stop-opacity=".28"/>
        <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="nebulaTeal" cx="80%" cy="74%" r="55%">
        <stop offset="0%" stop-color="#0d9488" stop-opacity=".26"/>
        <stop offset="100%" stop-color="#0d9488" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="goldAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity=".58"/>
        <stop offset="55%" stop-color="#f59e0b" stop-opacity=".18"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="cyanAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity=".62"/>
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
      <linearGradient id="gIsland" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e293b"/><stop offset="55%" stop-color="#111a31"/><stop offset="100%" stop-color="#070d1d"/>
      </linearGradient>
      <linearGradient id="gArmor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#29406a"/><stop offset="55%" stop-color="#14213d"/><stop offset="100%" stop-color="#0b1326"/>
      </linearGradient>
      <linearGradient id="gArmorGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#42331c"/><stop offset="60%" stop-color="#1e1b2e"/><stop offset="100%" stop-color="#101324"/>
      </linearGradient>
      <linearGradient id="gFloor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity=".08"/>
        <stop offset="50%" stop-color="#2dd4bf" stop-opacity=".32"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity=".08"/>
      </linearGradient>
      <linearGradient id="gChartArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity=".36"/>
        <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="gBeamDown" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5eead4" stop-opacity=".32"/>
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
      </linearGradient>
      <pattern id="microDot" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="16" cy="16" r="1" fill="rgba(148,163,184,.10)"/>
      </pattern>
      <clipPath id="clipIslImg"><rect x="18" y="18" width="118" height="74" rx="9"/></clipPath>
      <clipPath id="clipA1In"><rect x="10" y="10" width="104" height="72" rx="10"/></clipPath>
      <clipPath id="clipHolo"><rect x="10" y="10" width="104" height="72" rx="10"/></clipPath>
    </defs>

    <!-- Persistent Deep Space Backdrop -->
    <rect width="1280" height="720" fill="url(#skyBg)"/>
    <rect width="1280" height="720" fill="url(#nebulaBlue)"/>
    <rect width="1280" height="720" fill="url(#nebulaTeal)"/>
    <rect width="1280" height="720" fill="url(#microDot)"/>

    <g id="starField">
      ${[
        [82, 54, 1.8, '#93c5fd'], [220, 44, 1.3, '#5eead4'], [390, 62, 1.6, '#fde68a'],
        [560, 48, 2.0, '#ffffff'], [740, 46, 1.5, '#93c5fd'], [910, 74, 1.7, '#5eead4'],
        [1080, 58, 2.1, '#fde68a'], [1206, 108, 1.5, '#ffffff'], [116, 586, 1.5, '#5eead4'],
        [440, 596, 1.3, '#93c5fd'], [834, 578, 1.7, '#fde68a'], [1152, 566, 1.6, '#93c5fd']
      ].map(([x, y, r, c], i) => `<circle id="st${i}" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".7"/>`).join('')}
    </g>

    <!-- ==================== ACT 0 (00–09s): 4 SCATTERED FLOATING LAB ISLANDS -> GITHUB CI ✓ -> SHARERUA HUB ==================== -->
    <g id="fAct0" opacity="1">
      <path d="M-80 610 Q640 494 1360 610" stroke="rgba(56,189,248,.16)" stroke-width="2" fill="none"/>
      <path d="M-80 622 Q640 512 1360 622" stroke="rgba(45,212,191,.09)" stroke-width="1.5" fill="none"/>

      <!-- Broken incompatible links between the 4 scattered floating islands (fade out when ShareRUA wakes!) -->
      <g id="a0BrokenLinks">
        <g stroke="#fb7185" stroke-width="2.2" stroke-dasharray="6 6" opacity=".60" fill="none">
          <path d="M380 184 Q409 166 438 184"/>
          <path d="M380 462 Q409 480 438 462"/>
          <path d="M210 296 L210 356"/>
          <path d="M610 296 L610 356"/>
        </g>
        ${[[409, 175], [409, 471], [210, 326], [610, 326]].map(([x, y]) => `
          <g transform="translate(${x},${y})">
            <circle r="12" fill="#0b1326" stroke="#fb7185" stroke-width="2"/>
            <path d="M-4.5,-4.5 L4.5,4.5 M4.5,-4.5 L-4.5,4.5" stroke="#fda4af" stroke-width="2.4" stroke-linecap="round"/>
          </g>`).join('')}
      </g>

      <!-- Luminous Wake-Up Bridges: shoot from all 4 scattered islands through central open corridor -> GitHub CI ✓ -> ShareRUA! -->
      <g id="a0WakeArcs" fill="none" stroke-linecap="round" opacity="0">
        <path d="M380 232 C416 322, 724 322, 856 330" stroke="#fbbf24" stroke-width="3.6" stroke-dasharray="9 6"/>
        <path d="M780 186 C820 186, 832 276, 860 320" stroke="#c084fc" stroke-width="2.8" stroke-dasharray="8 6"/>
        <path d="M380 426 C406 334, 724 338, 856 338" stroke="#2dd4bf" stroke-width="2.8" stroke-dasharray="8 6"/>
        <path d="M780 462 C820 462, 832 392, 860 348" stroke="#60a5fa" stroke-width="2.8" stroke-dasharray="8 6"/>
        <path d="M936 334 H1014" stroke="url(#gMint)" stroke-width="5"/>
      </g>

      <!-- ISLAND 0 (Top-Left, ★ YOUR LAB): Real Bimanual Arm + Chibi Researcher + Own HF 100% -->
      <g id="a0Isl0" transform="translate(36,78)">
        <ellipse cx="172" cy="96" rx="196" ry="104" fill="url(#goldAura)" opacity=".28"/>
        <path d="M18 190 L324 190 L294 218 L224 211 L172 225 L98 212 L46 216 Z" fill="url(#gIsland)" stroke="rgba(251,191,36,.44)" stroke-width="1.6"/>
        <rect x="4" y="4" width="338" height="188" rx="20" fill="rgba(22,18,12,.94)" stroke="#fbbf24" stroke-width="2.8"/>
        <!-- Large real robot monitor -->
        <rect x="17" y="17" width="120" height="76" rx="10" fill="#030712" stroke="#fbbf24" stroke-width="1.8"/>
        <image href="assets/thumbs/real_b3.jpg" xlink:href="assets/thumbs/real_b3.jpg" x="18" y="18" width="118" height="74" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipIslImg)"/>
        <!-- Top Bold Pill + Mini Arm + Chibi Researcher -->
        <g transform="translate(150,18)">
          <rect x="0" y="0" width="178" height="28" rx="14" fill="rgba(251,191,36,.20)" stroke="rgba(251,191,36,.58)"/>
          <text x="89" y="18.5" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="900" fill="#fef08a" data-en="★ Your Lab · Real Arms" data-zh="★ 你的实验室 · 真机">★ Your Lab · Real Arms</text>
          <g transform="translate(36,78)">
            <rect x="-15" y="6" width="30" height="10" rx="4" fill="#334155" stroke="#64748b"/>
            <path d="M-4 6 L-10 -16 L13 -28 M13 -28 L21 -33 M13 -28 L22 -22" stroke="#fbbf24" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="-10" cy="-16" r="4.2" fill="#0f172a" stroke="#fde68a" stroke-width="1.8"/>
          </g>
          <g transform="translate(128,74)">
            <path d="M-16 18 C-16 4, 16 4, 16 18 Z" fill="#3b82f6" stroke="#93c5fd" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="14" fill="#fde68a" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-14 -7 C-12 -20, 12 -20, 14 -7 C8 -12, -8 -12, -14 -7 Z" fill="#1e293b"/>
            <rect x="-9" y="-6" width="7" height="5" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <rect x="2" y="-6" width="7" height="5" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
          </g>
        </g>
        <!-- Clean Bold Bottom Status Strip (14px BOLD, ZERO TINY TEXT!) -->
        <rect x="18" y="122" width="310" height="52" rx="13" fill="#060c1a" stroke="rgba(251,191,36,.35)" stroke-width="1.4"/>
        <circle cx="44" cy="148" r="12" fill="#f59e0b" stroke="#fef08a" stroke-width="1.4"/>
        <circle cx="40" cy="145.5" r="1.5" fill="#451a03"/><circle cx="48" cy="145.5" r="1.5" fill="#451a03"/>
        <path d="M39.5 151 Q44 155 48.5 151" stroke="#451a03" stroke-width="1.6" stroke-linecap="round"/>
        <text x="66" y="153.5" font-family="sans-serif" font-size="14" font-weight="850" fill="#fde68a" data-en="Own HF (100%) · Idle on Drive" data-zh="自有 HF (100%) · 沉睡硬盘">Own HF (100%) · Idle on Drive</text>
        <text id="a0Zzz0" x="56" y="114" font-family="monospace" font-size="14" font-weight="900" fill="#94a3b8">zZz</text>
        <g id="a0Bang0" transform="translate(336,6)" opacity="0">
          <circle r="16" fill="#f59e0b" stroke="#fef08a" stroke-width="2.2"/>
          <text y="6.5" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="900" fill="#0f172a">!</text>
        </g>
      </g>

      <!-- ISLAND 1 (Top-Right): CLI Code Agent + DexHand -->
      <g id="a0Isl1" transform="translate(438,78)">
        <path d="M18 190 L324 190 L292 216 L216 209 L156 224 L90 210 L44 216 Z" fill="url(#gIsland)" stroke="rgba(168,85,247,.38)" stroke-width="1.6"/>
        <rect x="4" y="4" width="338" height="188" rx="20" fill="rgba(15,23,42,.92)" stroke="rgba(192,132,252,.64)" stroke-width="2.2"/>
        <rect x="17" y="17" width="120" height="76" rx="10" fill="#030712" stroke="#c084fc" stroke-width="1.6"/>
        <image href="assets/thumbs/efe_dexhand.jpg" xlink:href="assets/thumbs/efe_dexhand.jpg" x="18" y="18" width="118" height="74" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipIslImg)"/>
        <g transform="translate(150,18)">
          <rect x="0" y="0" width="178" height="28" rx="14" fill="rgba(168,85,247,.22)" stroke="rgba(192,132,252,.52)"/>
          <text x="89" y="18.5" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="900" fill="#e9d5ff" data-en="Lab B · CLI Agent" data-zh="实验室 B · CLI 智能体">Lab B · CLI Agent</text>
          <rect x="4" y="38" width="88" height="50" rx="10" fill="#050b18" stroke="#a855f7" stroke-width="1.6"/>
          <text x="15" y="59" font-family="monospace" font-size="12.5" font-weight="850" fill="#d8b4fe">&gt;_ bash</text>
          <rect x="15" y="68" width="56" height="5" rx="2.5" fill="#7e22ce"/>
          <rect x="15" y="77" width="40" height="4" rx="2" fill="#475569"/>
          <g transform="translate(132,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#7c3aed" stroke="#d8b4fe" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-15 -5 A15 15 0 0 1 15 -5" stroke="#c084fc" stroke-width="3.2" fill="none"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="18" y="122" width="310" height="52" rx="13" fill="#060c1a" stroke="rgba(148,163,184,.28)"/>
        <rect x="30" y="134" width="38" height="28" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="60" cy="148" r="3" fill="#c084fc"/>
        <line x1="36" y1="143" x2="50" y2="143" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <line x1="36" y1="152" x2="47" y2="152" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
        <text x="80" y="153.5" font-family="sans-serif" font-size="14" font-weight="800" fill="#e2e8f0" data-en="Raw Logs · Incompatible" data-zh="杂乱日志 · 格式不兼容">Raw Logs · Incompatible</text>
        <text id="a0Zzz1" x="56" y="114" font-family="monospace" font-size="14" font-weight="900" fill="#94a3b8">zZz</text>
        <g id="a0Bang1" transform="translate(336,6)" opacity="0">
          <circle r="16" fill="#a855f7" stroke="#f3e8ff" stroke-width="2.2"/>
          <text y="6.5" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="900" fill="#fff">!</text>
        </g>
      </g>

      <!-- ISLAND 2 (Bottom-Left): Custom Tool / Code Harness -->
      <g id="a0Isl2" transform="translate(36,360)">
        <path d="M18 190 L324 190 L292 216 L216 209 L156 224 L90 210 L44 216 Z" fill="url(#gIsland)" stroke="rgba(45,212,191,.36)" stroke-width="1.6"/>
        <rect x="4" y="4" width="338" height="188" rx="20" fill="rgba(15,23,42,.92)" stroke="rgba(45,212,191,.62)" stroke-width="2.2"/>
        <rect x="17" y="17" width="120" height="76" rx="10" fill="#030712" stroke="#2dd4bf" stroke-width="1.6"/>
        <image href="assets/thumbs/robodojo.jpg" xlink:href="assets/thumbs/robodojo.jpg" x="18" y="18" width="118" height="74" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipIslImg)"/>
        <g transform="translate(150,18)">
          <rect x="0" y="0" width="178" height="28" rx="14" fill="rgba(20,184,166,.22)" stroke="rgba(45,212,191,.52)"/>
          <text x="89" y="18.5" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="900" fill="#99f6e4" data-en="Lab C · Tool / Code" data-zh="实验室 C · 工具 / 代码">Lab C · Tool / Code</text>
          <circle cx="48" cy="66" r="24" fill="#050b18" stroke="#14b8a6" stroke-width="2.2"/>
          <text x="48" y="71" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="850" fill="#5eead4">{fn}</text>
          <g transform="translate(132,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#0d9488" stroke="#5eead4" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fde68a" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-12 -10 Q0 -21 12 -10 Z" fill="#134e4a"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="18" y="122" width="310" height="52" rx="13" fill="#060c1a" stroke="rgba(148,163,184,.28)"/>
        <rect x="30" y="134" width="38" height="28" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="60" cy="148" r="3" fill="#2dd4bf"/>
        <line x1="36" y1="143" x2="50" y2="143" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <line x1="36" y1="152" x2="47" y2="152" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
        <text x="80" y="153.5" font-family="sans-serif" font-size="14" font-weight="800" fill="#e2e8f0" data-en="Custom API · Hard to Reuse" data-zh="自定义接口 · 难以复用">Custom API · Hard to Reuse</text>
        <text id="a0Zzz2" x="56" y="114" font-family="monospace" font-size="14" font-weight="900" fill="#94a3b8">zZz</text>
        <g id="a0Bang2" transform="translate(336,6)" opacity="0">
          <circle r="16" fill="#14b8a6" stroke="#99f6e4" stroke-width="2.2"/>
          <text y="6.5" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="900" fill="#042f2e">!</text>
        </g>
      </g>

      <!-- ISLAND 3 (Bottom-Right): Multi-Sim RL & Eval Rollouts -->
      <g id="a0Isl3" transform="translate(438,360)">
        <path d="M18 190 L324 190 L292 216 L216 209 L156 224 L90 210 L44 216 Z" fill="url(#gIsland)" stroke="rgba(96,165,250,.36)" stroke-width="1.6"/>
        <rect x="4" y="4" width="338" height="188" rx="20" fill="rgba(15,23,42,.92)" stroke="rgba(96,165,250,.62)" stroke-width="2.2"/>
        <rect x="17" y="17" width="120" height="76" rx="10" fill="#030712" stroke="#60a5fa" stroke-width="1.6"/>
        <image href="assets/thumbs/efe_behavior1k.jpg" xlink:href="assets/thumbs/efe_behavior1k.jpg" x="18" y="18" width="118" height="74" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipIslImg)"/>
        <g transform="translate(150,18)">
          <rect x="0" y="0" width="178" height="28" rx="14" fill="rgba(59,130,246,.22)" stroke="rgba(96,165,250,.52)"/>
          <text x="89" y="18.5" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="900" fill="#bfdbfe" data-en="Lab D · Multi-Sim RL" data-zh="实验室 D · 多仿真评测">Lab D · Multi-Sim RL</text>
          <circle cx="48" cy="66" r="24" fill="#050b18" stroke="#60a5fa" stroke-width="2.2" stroke-dasharray="10 4"/>
          <text x="48" y="71" text-anchor="middle" font-family="monospace" font-size="13" font-weight="850" fill="#93c5fd">RL</text>
          <g transform="translate(132,74)">
            <path d="M-15 18 C-15 4, 15 4, 15 18 Z" fill="#2563eb" stroke="#93c5fd" stroke-width="1.5"/>
            <circle cx="0" cy="-4" r="13.5" fill="#fed7aa" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M-13 -9 C-10 -20, 10 -20, 13 -9 Z" fill="#1e3a8a"/>
            <circle cx="-4.5" cy="-4" r="1.6" fill="#0f172a"/><circle cx="4.5" cy="-4" r="1.6" fill="#0f172a"/>
          </g>
        </g>
        <rect x="18" y="122" width="310" height="52" rx="13" fill="#060c1a" stroke="rgba(148,163,184,.28)"/>
        <rect x="30" y="134" width="38" height="28" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
        <circle cx="60" cy="148" r="3" fill="#60a5fa"/>
        <line x1="36" y1="143" x2="50" y2="143" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
        <line x1="36" y1="152" x2="47" y2="152" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
        <text x="80" y="153.5" font-family="sans-serif" font-size="14" font-weight="800" fill="#e2e8f0" data-en="10k+ Runs · Locked in Silos" data-zh="海量仿真 · 锁在孤岛">10k+ Runs · Locked in Silos</text>
        <text id="a0Zzz3" x="56" y="114" font-family="monospace" font-size="14" font-weight="900" fill="#94a3b8">zZz</text>
        <g id="a0Bang3" transform="translate(336,6)" opacity="0">
          <circle r="16" fill="#3b82f6" stroke="#bfdbfe" stroke-width="2.2"/>
          <text y="6.5" text-anchor="middle" font-family="sans-serif" font-size="19" font-weight="900" fill="#fff">!</text>
        </g>
      </g>

      <!-- Floating Hero Trajectory Orbs traveling cleanly through central open corridor -> GitHub CI ✓! -->
      <g id="a0Orbs" opacity="0">
        <g id="a0Orb0"><circle r="12" fill="#fbbf24" stroke="#fef08a" stroke-width="2.2"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="900" fill="#451a03">★</text></g>
        <g id="a0Orb1"><circle r="9.5" fill="#c084fc" stroke="#f3e8ff" stroke-width="2"/></g>
        <g id="a0Orb2"><circle r="9.5" fill="#2dd4bf" stroke="#ccfbf1" stroke-width="2"/></g>
        <g id="a0Orb3"><circle r="9.5" fill="#60a5fa" stroke="#dbeafe" stroke-width="2"/></g>
      </g>

      <!-- Verified Pulses streaming out of GitHub CI into ShareRUA Hub -->
      <circle id="a0OutP0" cx="944" cy="334" r="9" fill="#fef08a" stroke="#fff" stroke-width="2" opacity="0"/>
      <circle id="a0OutP1" cx="980" cy="334" r="7.5" fill="#5eead4" stroke="#fff" stroke-width="1.8" opacity="0"/>

      <!-- Compact GitHub CI ✓ Verification Element right in the merge throat (hidden until wake streams arrive!) -->
      <g id="a0CiLens" transform="translate(896,334)" opacity="0">
        <circle id="a0CiRing" cx="0" cy="0" r="40" fill="rgba(16,185,129,.14)" stroke="#34d399" stroke-width="2.4" stroke-dasharray="8 5"/>
        <circle cx="0" cy="0" r="28" fill="#061622" stroke="#10b981" stroke-width="2.8"/>
        <path d="M-10 1 L-3 9 L12 -8" stroke="#6ee7b7" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="0" y="64" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="900" fill="#6ee7b7">GitHub CI ✓</text>
      </g>

      <!-- Right: Radiant ShareRUA Open Data Hub (Standby in Beat A -> Ignites & Pulls All 4 Islands in Beat B!) -->
      <g id="a0Hub" transform="translate(1118,334)">
        <circle id="a0Wave1" cx="0" cy="0" r="68" stroke="#2dd4bf" stroke-width="2.8" opacity="0"/>
        <circle id="a0Wave2" cx="0" cy="0" r="68" stroke="#fbbf24" stroke-width="2.2" opacity="0"/>
        <circle id="a0HubGlow" cx="0" cy="0" r="154" fill="url(#cyanAura)" opacity=".18"/>
        <circle id="a0OrbitOuter" cx="0" cy="0" r="110" stroke="rgba(96,165,250,.40)" stroke-width="2" stroke-dasharray="12 9" opacity=".35"/>
        <circle id="a0OrbitInner" cx="0" cy="0" r="86" stroke="rgba(94,234,212,.52)" stroke-width="2" stroke-dasharray="7 8" opacity=".40"/>
        ${[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
          const rad = deg * Math.PI / 180;
          const x = (Math.cos(rad) * 110).toFixed(1);
          const y = (Math.sin(rad) * 110).toFixed(1);
          const col = ['#fbbf24', '#60a5fa', '#2dd4bf', '#c084fc'][idx % 4];
          return `<circle id="a0Node${idx}" cx="${x}" cy="${y}" r="7.5" fill="${col}" stroke="#fff" stroke-width="1.6" opacity=".20"/>`;
        }).join('')}
        <circle id="a0BeaconCore" cx="0" cy="0" r="68" fill="rgba(10,18,36,.96)" stroke="url(#gBlueTeal)" stroke-width="4" opacity=".55"/>
        <path d="M-29 -4 A29 29 0 0 1 22 -20" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M14 -28 L24 -19 L12 -15" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M29 4 A29 29 0 0 1 -22 20" stroke="#5eead4" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M-14 28 L-24 19 L-12 15" stroke="#5eead4" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="a0CoreStar" d="M0 -13 L5 -5 L13 0 L5 5 L0 13 L-5 5 L-13 0 L-5 -5 Z" fill="#fef08a" opacity=".45"/>
        <text x="0" y="148" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="900" fill="#ffffff">ShareRUA</text>
        <text id="a0HubSub" x="0" y="176" text-anchor="middle" font-family="monospace" font-size="14" font-weight="800" fill="#5eead4" opacity=".55" data-en="50,409+ Runs · 48 Scenes" data-zh="50,409+ 轨迹 · 48 场景">50,409+ Runs · 48 Scenes</text>
      </g>
    </g>

    <!-- ==================== ACT 1 (09–16.5s): CO-TRAINING OPEN *RUA SQUAD (REAL ROBOT PHOTOS ON BOTH SIDES!) ==================== -->
    <g id="fAct1" opacity="0">
      <polygon points="468,0 812,0 894,590 386,590" fill="url(#gBeamDown)" opacity=".55"/>

      <!-- Left convergence streams curving into lower arena core -->
      <g fill="none" stroke-linecap="round">
        <path d="M354 138 C416 138, 434 378, 502 384" stroke="#fbbf24" stroke-width="4.2" stroke-opacity=".92"/>
        <path d="M354 258 C412 258, 434 382, 502 384" stroke="#60a5fa" stroke-width="3.2" stroke-opacity=".70"/>
        <path d="M354 378 C412 378, 434 386, 502 384" stroke="#2dd4bf" stroke-width="3.2" stroke-opacity=".70"/>
        <path d="M354 498 C416 498, 434 390, 502 384" stroke="#c084fc" stroke-width="3.2" stroke-opacity=".70"/>
      </g>

      <!-- Right holographic skill projection rays -->
      <g fill="none" stroke-width="3" stroke-linecap="round">
        <path id="a1Ray0" d="M778 384 C846 384, 864 138, 926 138" stroke="#60a5fa" opacity=".18"/>
        <path id="a1Ray1" d="M778 384 C846 384, 864 258, 926 258" stroke="#fbbf24" opacity=".18"/>
        <path id="a1Ray2" d="M778 384 C846 384, 864 378, 926 378" stroke="#c084fc" opacity=".18"/>
        <path id="a1Ray3" d="M778 384 C846 384, 864 498, 926 498" stroke="#2dd4bf" opacity=".18"/>
      </g>

      <!-- Left: 4 Real-Photo Community & Own-Lab Trajectory Input Cards! -->
      ${[
        { y: 138, img: 'assets/thumbs/real_yam.jpg', en: '★ Your Trajectories', zh: '★ 你的轨迹数据', subEn: 'Own HF · Real Arms', subZh: '自有 HF · 真机轨迹', col: '#fbbf24', hi: true },
        { y: 258, img: 'assets/thumbs/real_droid.jpg', en: 'Real Robot Arms', zh: '社区 · 真机机械臂', subEn: 'DROID · Piper · B3', subZh: 'DROID · Piper · 思谋', col: '#60a5fa', hi: false },
        { y: 378, img: 'assets/thumbs/robocasa365.jpg', en: 'Multi-Sim Scenes', zh: '社区 · 多仿真场景', subEn: 'RoboCasa · LIBERO', subZh: 'RoboCasa · LIBERO', col: '#2dd4bf', hi: false },
        { y: 498, img: 'assets/thumbs/efe_humanoidbench.jpg', en: 'Humanoid & Dex', zh: '社区 · 人形与灵巧手', subEn: 'Humanoid · DexHand', subZh: '人形全身 · 灵巧手', col: '#c084fc', hi: false }
      ].map((s, i) => `
        <g transform="translate(38,${s.y - 46})">
          <rect width="316" height="92" rx="18" fill="${s.hi ? 'rgba(30,22,12,.95)' : 'rgba(13,22,42,.94)'}" stroke="${s.col}" stroke-width="${s.hi ? '2.8' : '2.2'}"/>
          <rect x="9" y="9" width="106" height="74" rx="11" fill="#030712" stroke="${s.col}" stroke-opacity=".68" stroke-width="1.5"/>
          <image href="${s.img}" xlink:href="${s.img}" x="10" y="10" width="104" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipA1In)"/>
          <text x="128" y="42" font-family="sans-serif" font-size="16.8" font-weight="900" fill="${s.hi ? '#fef08a' : '#ffffff'}" data-en="${s.en}" data-zh="${s.zh}">${s.en}</text>
          <text x="128" y="68" font-family="sans-serif" font-size="13" font-weight="750" fill="${s.hi ? '#fed7aa' : '#94a3b8'}" data-en="${s.subEn}" data-zh="${s.subZh}">${s.subEn}</text>
        </g>
        <circle id="a1InBead${i}" cx="354" cy="${s.y}" r="${s.hi ? 8.5 : 7}" fill="${s.col}" stroke="#fff" stroke-width="1.8"/>
      `).join('')}

      <!-- CENTERPIECE: OPEN RUA MODEL SQUAD (StarRUA + Hero *RUA + ??? RUA) -->
      <g id="a1Squad" transform="translate(640,350)">
        <ellipse cx="0" cy="150" rx="184" ry="26" fill="url(#gFloor)" stroke="rgba(45,212,191,.48)" stroke-width="2"/>
        <circle id="a1Aura" cx="0" cy="-16" r="172" fill="url(#cyanAura)" opacity=".75"/>
        <circle id="a1Ring1" cx="0" cy="-16" r="154" stroke="#38bdf8" stroke-width="2" stroke-dasharray="18 11" opacity=".50"/>
        <circle id="a1Ring2" cx="0" cy="-16" r="124" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="7 9" opacity=".40"/>

        <!-- LEFT WING: ★ StarRUA -->
        <g id="a1WingLeft" transform="translate(-122,-140)">
          <circle cx="0" cy="0" r="46" fill="url(#goldAura)" opacity=".45"/>
          <path d="M0 -44 L3.5 -34 L13 -31 L3.5 -28 L0 -18 L-3.5 -28 L-13 -31 L-3.5 -34 Z" fill="#fbbf24"/>
          <rect x="-34" y="-25" width="68" height="46" rx="16" fill="url(#gArmorGold)" stroke="#fbbf24" stroke-width="2.4"/>
          <rect x="-23" y="-14" width="46" height="23" rx="8" fill="#030712"/>
          <circle class="anim-eye" cx="-9.5" cy="-2.5" r="4" fill="#fbbf24"/>
          <circle class="anim-eye" cx="9.5" cy="-2.5" r="4" fill="#fbbf24"/>
          <rect x="-54" y="27" width="108" height="28" rx="14" fill="rgba(5,9,20,.96)" stroke="#fbbf24" stroke-width="1.8"/>
          <text x="0" y="45.5" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="900" fill="#fef08a">★ StarRUA</text>
        </g>

        <!-- RIGHT WING: ??? RUA -->
        <g id="a1WingRight" transform="translate(122,-140)">
          <circle cx="0" cy="0" r="46" fill="url(#violetAura)" opacity=".55"/>
          <circle cx="0" cy="-34" r="6" fill="#c084fc"/>
          <rect x="-34" y="-25" width="68" height="46" rx="16" fill="rgba(15,23,42,.82)" stroke="#c084fc" stroke-width="2.4" stroke-dasharray="7 4"/>
          <rect x="-23" y="-14" width="46" height="23" rx="8" fill="rgba(3,7,18,.92)"/>
          <text x="0" y="3" text-anchor="middle" font-family="monospace" font-size="16" font-weight="900" fill="#e9d5ff">? ?</text>
          <rect x="-54" y="27" width="108" height="28" rx="14" fill="rgba(5,9,20,.96)" stroke="#c084fc" stroke-width="1.8" stroke-dasharray="5 3"/>
          <text x="0" y="45.5" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="900" fill="#e9d5ff">??? RUA</text>
        </g>

        <!-- CENTER HERO: *RUA -->
        <g transform="translate(0,18)">
          <line x1="0" y1="-74" x2="0" y2="-96" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/>
          <circle cx="0" cy="-102" r="8.5" fill="#2dd4bf" stroke="#fff" stroke-width="2"/>
          <rect x="-56" y="-74" width="112" height="66" rx="26" fill="url(#gArmor)" stroke="#60a5fa" stroke-width="3.2"/>
          <rect x="-42" y="-58" width="84" height="36" rx="14" fill="#030712" stroke="rgba(94,234,212,.58)" stroke-width="1.8"/>
          <g id="a1Eyes">
            <ellipse class="anim-eye" cx="-17" cy="-40" rx="7.5" ry="9" fill="#2dd4bf"/>
            <ellipse class="anim-eye" cx="17" cy="-40" rx="7.5" ry="9" fill="#2dd4bf"/>
            <circle cx="-14.5" cy="-43.5" r="2.8" fill="#fff"/>
            <circle cx="19.5" cy="-43.5" r="2.8" fill="#fff"/>
          </g>
          <path id="a1EyeFlare" d="M-17 -54 L-15 -42 L-3 -40 L-15 -38 L-17 -26 L-19 -38 L-31 -40 L-19 -42 Z M17 -54 L19 -42 L31 -40 L19 -38 L17 -26 L15 -38 L3 -40 L15 -42 Z" fill="#ffffff" opacity="0"/>
          <rect x="-62" y="-2" width="124" height="80" rx="26" fill="url(#gArmor)" stroke="#2dd4bf" stroke-width="3.2"/>
          <circle cx="0" cy="36" r="27" fill="rgba(37,99,235,.34)" stroke="#60a5fa" stroke-width="2.2"/>
          <text id="a1ChestStar" x="0" y="48" text-anchor="middle" font-family="monospace" font-size="36" font-weight="900" fill="url(#gGold)">*</text>
          <g id="a1ArmR">
            <path d="M62 18 L90 2 L106 -16" stroke="#60a5fa" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="90" cy="2" r="7.5" fill="#0f172a" stroke="#5eead4" stroke-width="3"/>
            <path d="M104 -20 L118 -28 M109 -10 L123 -5" stroke="#5eead4" stroke-width="4.5" stroke-linecap="round"/>
          </g>
          <path d="M-62 18 L-88 38 L-100 22" stroke="#3b82f6" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-88" cy="38" r="7" fill="#0f172a" stroke="#93c5fd" stroke-width="2.8"/>

          <rect x="-126" y="90" width="252" height="40" rx="20" fill="rgba(5,9,20,.96)" stroke="#2dd4bf" stroke-width="2.4"/>
          <text x="0" y="116" text-anchor="middle" font-family="sans-serif" font-size="18.5" font-weight="900" fill="#ffffff" data-en="* RUA · Open Family" data-zh="* RUA · 开源具身家族">* RUA · Open Family</text>
          <rect x="-98" y="144" width="196" height="10" rx="5" fill="rgba(255,255,255,.12)"/>
          <rect id="a1ChargeBar" x="-98" y="144" width="18" height="10" rx="5" fill="url(#gMint)"/>
        </g>
      </g>

      <!-- Right: 4 Symmetric Real-Photo Holographic Skill Cards! -->
      ${[
        { y: 138, img: 'assets/thumbs/real_b3.jpg', en: 'Real Bimanual', zh: '双臂真机协同', subEn: 'Real-World Control', subZh: '真机双臂操作', col: '#60a5fa' },
        { y: 258, img: 'assets/thumbs/efe_dexhand.jpg', en: 'Dexterous Hand', zh: '高自由度灵巧手', subEn: 'Fine Manipulation', subZh: '精细多指操控', col: '#fbbf24' },
        { y: 378, img: 'assets/thumbs/efe_olympics.jpg', en: 'Humanoid Loco', zh: '全身人形与足式', subEn: 'Whole-Body Policy', subZh: '全身动态协调', col: '#c084fc' },
        { y: 498, img: 'assets/thumbs/efe_behavior1k.jpg', en: 'Mobile Home', zh: '长程家庭移动', subEn: 'Long-Horizon Nav', subZh: '长程家务导航', col: '#2dd4bf' }
      ].map((sk, i) => `
        <g id="a1Skill${i}" transform="translate(926,${sk.y - 46})" opacity=".25">
          <rect width="316" height="92" rx="18" fill="rgba(12,20,38,.94)" stroke="${sk.col}" stroke-width="2.4"/>
          <rect x="9" y="9" width="106" height="74" rx="11" fill="#030712" stroke="${sk.col}" stroke-opacity=".68" stroke-width="1.5"/>
          <image href="${sk.img}" xlink:href="${sk.img}" x="10" y="10" width="104" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#clipHolo)"/>
          <text x="128" y="42" font-family="sans-serif" font-size="17" font-weight="900" fill="#ffffff" data-en="${sk.en}" data-zh="${sk.zh}">${sk.en}</text>
          <text x="128" y="68" font-family="sans-serif" font-size="13" font-weight="750" fill="${sk.col}" data-en="${sk.subEn}" data-zh="${sk.subZh}">${sk.subEn}</text>
        </g>
      `).join('')}
    </g>

    <!-- ==================== ACT 2 (16.5–24s): COMMUNITY REVIEW, CURATION & RUA ASCENSION ==================== -->
    <g id="fAct2" opacity="0">
      <g id="a2SpeedLines" stroke="#5eead4" stroke-width="1.8" opacity="0">
        <line x1="650" y1="210" x2="1260" y2="120"/><line x1="690" y1="290" x2="1260" y2="210"/>
        <line x1="740" y1="380" x2="1260" y2="300"/><line x1="660" y1="450" x2="1260" y2="390"/>
      </g>

      <!-- TOP STRIP: 3 Bold Manga Speech Bubbles (17px BOLD — Instant Read!) -->
      <g id="a2Bub0" transform="translate(64,62)" opacity="0">
        <g transform="translate(30,34)">
          <circle r="26" fill="rgba(16,185,129,.22)" stroke="#34d399" stroke-width="2.4"/>
          <path d="M-14 19 C-14 6, 14 6, 14 19 Z" fill="#10b981"/>
          <circle cx="0" cy="-2" r="12" fill="#fde68a" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M-13 -3 A13 13 0 0 1 13 -3" stroke="#34d399" stroke-width="3" fill="none"/>
        </g>
        <path d="M84 6 H356 A18 18 0 0 1 374 24 V44 A18 18 0 0 1 356 62 H126 L112 76 L108 62 H84 A18 18 0 0 1 66 44 V24 A18 18 0 0 1 84 6 Z" fill="rgba(16,185,129,.18)" stroke="#34d399" stroke-width="2.4"/>
        <text x="220" y="40" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="900" fill="#6ee7b7" data-en="&quot;Clean real-robot run!&quot;" data-zh="「真机轨迹超稳，涨点！」">"Clean real-robot run!"</text>
      </g>

      <g id="a2Bub1" transform="translate(454,62)" opacity="0">
        <g transform="translate(30,34)">
          <circle r="26" fill="rgba(244,63,94,.20)" stroke="#fb7185" stroke-width="2.4"/>
          <path d="M-14 19 C-14 6, 14 6, 14 19 Z" fill="#f43f5e"/>
          <circle cx="0" cy="-2" r="12" fill="#fed7aa" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="-8.5" y="-4.5" width="6.5" height="4.5" rx="1.5" fill="#0f172a" stroke="#fda4af"/>
          <rect x="2" y="-4.5" width="6.5" height="4.5" rx="1.5" fill="#0f172a" stroke="#fda4af"/>
        </g>
        <path d="M84 6 H356 A18 18 0 0 1 374 24 V44 A18 18 0 0 1 356 62 H126 L112 76 L108 62 H84 A18 18 0 0 1 66 44 V24 A18 18 0 0 1 84 6 Z" fill="rgba(244,63,94,.18)" stroke="#fb7185" stroke-width="2.4"/>
        <text x="220" y="40" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="900" fill="#fda4af" data-en="&quot;Frame drift, filter out&quot;" data-zh="「这段漂移，先过滤掉」">"Frame drift, filter out"</text>
      </g>

      <g id="a2Bub2" transform="translate(844,62)" opacity="0">
        <g transform="translate(30,34)">
          <circle r="26" fill="rgba(59,130,246,.22)" stroke="#60a5fa" stroke-width="2.4"/>
          <path d="M-14 19 C-14 6, 14 6, 14 19 Z" fill="#3b82f6"/>
          <circle cx="0" cy="-2" r="12" fill="#fde68a" stroke="#0f172a" stroke-width="1.6"/>
        </g>
        <path d="M84 6 H364 A18 18 0 0 1 382 24 V44 A18 18 0 0 1 364 62 H142 L128 76 L124 62 H84 A18 18 0 0 1 66 44 V24 A18 18 0 0 1 84 6 Z" fill="rgba(59,130,246,.20)" stroke="#60a5fa" stroke-width="2.4"/>
        <text x="224" y="40" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="900" fill="#93c5fd" data-en="&quot;Curated mix lifts *RUA ✓&quot;" data-zh="「精选回流，RUA 变强 ✓」">"Curated mix lifts *RUA ✓"</text>
      </g>

      <!-- LEFT: Mixed Community Eval Pool -->
      <g transform="translate(52,210)">
        <rect width="224" height="240" rx="22" fill="rgba(13,22,42,.92)" stroke="rgba(148,163,184,.30)" stroke-width="2"/>
        <text x="112" y="40" text-anchor="middle" font-family="sans-serif" font-size="18.5" font-weight="900" fill="#ffffff" data-en="Real Eval Pool" data-zh="真实训测数据池">Real Eval Pool</text>
        <rect x="20" y="62" width="184" height="42" rx="12" fill="rgba(16,185,129,.20)" stroke="#34d399" stroke-width="1.8"/>
        <text x="112" y="89" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="850" fill="#6ee7b7" data-en="✓ High-Gain Data" data-zh="✓ 高质量轨迹">✓ High-Gain Data</text>
        <rect x="20" y="118" width="184" height="42" rx="12" fill="rgba(244,63,94,.20)" stroke="#fb7185" stroke-width="1.8"/>
        <text x="112" y="145" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="850" fill="#fda4af" data-en="✗ Noisy / Drift" data-zh="✗ 漂移 / 脏数据">✗ Noisy / Drift</text>
        <rect x="20" y="174" width="184" height="42" rx="12" fill="rgba(251,191,36,.20)" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="112" y="201" text-anchor="middle" font-family="sans-serif" font-size="15.5" font-weight="850" fill="#fef08a" data-en="★ Clean CoT Gold" data-zh="★ 清晰推理精选">★ Clean CoT Gold</text>
      </g>

      <!-- CONDUITS around Curation Prism -->
      <path d="M276 330 H392" stroke="rgba(148,163,184,.50)" stroke-width="4" stroke-dasharray="8 6"/>
      <path d="M524 308 C570 308, 578 272, 622 272" stroke="#34d399" stroke-width="4.6" fill="none" stroke-linecap="round"/>
      <path d="M462 400 V492" stroke="#fb7185" stroke-width="3.2" stroke-dasharray="6 6" fill="none"/>

      <!-- Animated Sorting Particles -->
      <g id="a2Good0"><polygon points="${crystalPoly}" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/><text y="5" text-anchor="middle" font-family="monospace" font-size="13" font-weight="900" fill="#052e16">✓</text></g>
      <g id="a2Good1"><polygon points="${crystalPoly}" fill="url(#gGold)" stroke="#fef08a" stroke-width="2"/><text y="5" text-anchor="middle" font-family="monospace" font-size="13" font-weight="900" fill="#451a03">★</text></g>
      <g id="a2Bad0"><rect x="-15" y="-12" width="30" height="24" rx="7" fill="#e11d48" stroke="#fda4af" stroke-width="2"/><text y="5" text-anchor="middle" font-family="monospace" font-size="13" font-weight="900" fill="#fff">✗</text></g>

      <!-- CENTER: Community Curation Prism -->
      <g transform="translate(462,330)">
        <circle cx="0" cy="0" r="84" fill="url(#cyanAura)" opacity=".46"/>
        <polygon points="-72,-66 64,-42 64,42 -72,66" fill="#0a1326" stroke="#2dd4bf" stroke-width="3.4"/>
        <text x="-6" y="-7" text-anchor="middle" font-family="sans-serif" font-size="18.5" font-weight="900" fill="#5eead4" data-en="Community" data-zh="社区评议">Community</text>
        <text x="-6" y="21" text-anchor="middle" font-family="sans-serif" font-size="18.5" font-weight="900" fill="#ffffff" data-en="Curation" data-zh="优胜劣汰">Curation</text>
      </g>

      <!-- BOTTOM RECYCLE BIN -->
      <g transform="translate(360,494)">
        <rect width="204" height="52" rx="14" fill="rgba(244,63,94,.14)" stroke="rgba(251,113,133,.55)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <text x="102" y="32" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="850" fill="#fda4af" data-en="✗ Filtered Out" data-zh="✗ 淘汰问题数据">✗ Filtered Out</text>
      </g>

      <!-- RIGHT: OPEN RUA ASCENSION CARD -->
      <g transform="translate(624,166)">
        <rect width="604" height="384" rx="24" fill="rgba(10,18,36,.96)" stroke="url(#gBlueTeal)" stroke-width="3"/>

        <circle cx="44" cy="46" r="24" fill="url(#gArmor)" stroke="#2dd4bf" stroke-width="2.4"/>
        <text x="44" y="56" text-anchor="middle" font-family="monospace" font-size="29" font-weight="900" fill="url(#gGold)">*</text>
        <text x="82" y="41" font-family="sans-serif" font-size="22" font-weight="900" fill="#ffffff" data-en="Open RUA Capability Scaling" data-zh="开源 RUA 性能持续跃升">Open RUA Capability Scaling</text>
        <g transform="translate(82,54)">
          <rect x="0" y="0" width="96" height="26" rx="13" fill="rgba(251,191,36,.18)" stroke="rgba(251,191,36,.60)"/>
          <text x="48" y="17.5" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="850" fill="#fde68a">★ StarRUA</text>
          <rect x="106" y="0" width="82" height="26" rx="13" fill="rgba(45,212,191,.18)" stroke="rgba(45,212,191,.65)"/>
          <text x="147" y="17.5" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="850" fill="#5eead4">*RUA</text>
          <rect x="198" y="0" width="122" height="26" rx="13" fill="rgba(192,132,252,.18)" stroke="rgba(192,132,252,.60)" stroke-dasharray="4 3"/>
          <text x="259" y="17.5" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="850" fill="#e9d5ff">Future *RUA</text>
        </g>

        <g stroke="rgba(148,163,184,.14)" stroke-width="1.2">
          <line x1="44" y1="126" x2="560" y2="126"/>
          <line x1="44" y1="186" x2="560" y2="186"/>
          <line x1="44" y1="246" x2="560" y2="246"/>
          <line x1="44" y1="308" x2="560" y2="308"/>
        </g>

        <path id="a2SubCurve" d="M62 300 C150 290, 190 256, 238 248 C312 234, 350 202, 402 192 C462 180, 500 162, 542 148" stroke="#fbbf24" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" fill="none" opacity="0"/>
        <path id="a2FutureCurve" d="M238 226 C314 200, 356 154, 402 132 C460 106, 498 96, 544 82" stroke="#c084fc" stroke-width="3.2" stroke-dasharray="6 5" stroke-linecap="round" fill="none" opacity="0"/>
        <path id="a2CurveArea" d="M62 292 C148 274, 188 238, 238 226 C310 208, 348 172, 402 160 C462 146, 498 130, 542 114 L542 308 L62 308 Z" fill="url(#gChartArea)" opacity="0"/>
        <path id="a2CurveLine" d="M62 292 C148 274, 188 238, 238 226 C310 208, 348 172, 402 160 C462 146, 498 130, 542 114" stroke="url(#gMint)" stroke-width="6" stroke-linecap="round" fill="none" stroke-dasharray="585" stroke-dashoffset="585"/>

        <g id="a2Pt0" opacity="0">
          <circle cx="62" cy="292" r="7.5" fill="#60a5fa" stroke="#fff" stroke-width="2.2"/>
          <text x="62" y="342" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="750" fill="#94a3b8">Gen 1</text>
        </g>
        <g id="a2Pt1" opacity="0">
          <circle cx="238" cy="226" r="8" fill="#38bdf8" stroke="#fff" stroke-width="2.2"/>
          <rect x="184" y="176" width="108" height="28" rx="14" fill="rgba(56,189,248,.20)" stroke="rgba(56,189,248,.58)"/>
          <text x="238" y="195" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="850" fill="#bae6fd" data-en="Curate Mix" data-zh="筛选提纯">Curate Mix</text>
          <text x="238" y="342" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="750" fill="#94a3b8">Gen 2</text>
        </g>
        <g id="a2Pt2" opacity="0">
          <circle cx="402" cy="160" r="8.5" fill="#2dd4bf" stroke="#fff" stroke-width="2.2"/>
          <rect x="318" y="80" width="114" height="28" rx="14" fill="rgba(45,212,191,.20)" stroke="rgba(45,212,191,.60)"/>
          <text x="375" y="99" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="850" fill="#99f6e4" data-en="Co-Train ↑" data-zh="多轮共训 ↑">Co-Train ↑</text>
          <text x="402" y="342" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="750" fill="#94a3b8">Gen 3</text>
        </g>
        <g id="a2Pt3" opacity="0">
          <circle cx="542" cy="114" r="26" fill="url(#goldAura)"/>
          <circle cx="542" cy="114" r="9.5" fill="#34d399" stroke="#fff" stroke-width="2.6"/>
          <g id="a2PeakMascot" transform="translate(538,54)">
            <rect x="-24" y="-15" width="48" height="30" rx="11" fill="url(#gArmor)" stroke="#fef08a" stroke-width="2.2"/>
            <rect x="-16" y="-8.5" width="32" height="15" rx="5.5" fill="#030712"/>
            <path d="M-9.5 -1 Q-6 -6.5 -3 -1 M3 -1 Q6 -6.5 9.5 -1" stroke="#5eead4" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <text x="500" y="64" text-anchor="end" font-family="monospace" font-size="18.5" font-weight="900" fill="#fef08a">RUA ↑↑</text>
          <text x="542" y="342" text-anchor="middle" font-family="monospace" font-size="14" font-weight="900" fill="#6ee7b7">Next *RUA+</text>
        </g>
      </g>

      <path d="M926 554 C640 594, 294 594, 162 456" stroke="#2dd4bf" stroke-width="2.4" stroke-dasharray="8 7" fill="none" opacity=".48"/>
      <path d="M154 466 L162 454 L174 462" stroke="#2dd4bf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".65"/>
    </g>

    <!-- ==================== FINALE END-CARD OVERLAY (24.0s – 27.0s) ==================== -->
    <g id="fFinale" opacity="0">
      <rect width="1280" height="720" fill="#050b19" opacity=".98"/>
      <rect width="1280" height="720" fill="url(#nebulaBlue)"/>
      <rect width="1280" height="720" fill="url(#nebulaTeal)"/>
      <rect width="1280" height="720" fill="url(#microDot)"/>
      <circle cx="640" cy="336" r="286" fill="url(#cyanAura)" opacity=".55"/>
      <circle cx="640" cy="336" r="196" stroke="rgba(94,234,212,.22)" stroke-width="1.6" stroke-dasharray="10 10"/>
      <text x="640" y="144" text-anchor="middle" font-family="monospace" font-size="14.5" font-weight="850" letter-spacing=".18em" fill="#5eead4" data-en="RUA-INDEX · OPEN INDEX FOR ROBOT-USE AGENTS" data-zh="RUA-INDEX · ROBOT-USE AGENT 开源社区索引">RUA-INDEX · OPEN INDEX FOR ROBOT-USE AGENTS</text>
      <g transform="translate(640,236)">
        <circle cx="0" cy="0" r="60" fill="rgba(10,18,36,.96)" stroke="url(#gBlueTeal)" stroke-width="4"/>
        <path d="M-26 -4 A26 26 0 0 1 20 -18" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M13 -26 L22 -17 L11 -13" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26 4 A26 26 0 0 1 -20 18" stroke="#5eead4" stroke-width="5" stroke-linecap="round"/>
        <path d="M-13 26 L-22 17 L-11 13" stroke="#5eead4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 -12 L4.5 -4.5 L12 0 L4.5 4.5 L0 12 L-4.5 4.5 L-12 0 L-4.5 -4.5 Z" fill="#fef08a"/>
      </g>
      <text x="640" y="362" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="900" fill="#ffffff" letter-spacing="-.02em" data-en="Every Robot Run. Open, Verifiable, Reusable." data-zh="让每一次机器人交互，开放、可见、被复用。">Every Robot Run. Open, Verifiable, Reusable.</text>
      <rect x="470" y="416" width="340" height="50" rx="25" fill="rgba(37,99,235,.22)" stroke="url(#gBlueTeal)" stroke-width="2.2"/>
      <text x="640" y="447" text-anchor="middle" font-family="monospace" font-size="18" font-weight="850" fill="#f8fafc">rua-index.github.io</text>
    </g>
    `;
  }

  function updateKinematics(totalSec) {
    const { tWrap, actIdx, localT, beatIdx, isFinale } = getActState(totalSec);
    const fadeW = 0.06;

    for (let i = 0; i < 12; i++) {
      const st = document.getElementById('st' + i);
      if (st) {
        const op = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(tWrap * 2.2 + i * 1.3));
        st.setAttribute('opacity', op.toFixed(2));
      }
    }

    for (let i = 0; i < 3; i++) {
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
        } else if (i < 2 && localT > 1 - fadeW) {
          const p = easeOutCubic((1 - localT) / fadeW);
          op = p;
          dx = -(1 - p) * 16;
        } else if (i === 2 && tWrap >= 24.0) {
          op = clamp01(1 - (tWrap - 24.0) / 0.42);
        } else {
          op = 1;
        }
        sc = 1.0 + 0.015 * Math.min(localT, 0.72);
      }
      g.setAttribute('opacity', op.toFixed(3));
      const tx = (dx - 640 * (sc - 1)).toFixed(1);
      const ty = (-360 * (sc - 1)).toFixed(1);
      g.setAttribute('transform', i === actIdx ? `translate(${tx},${ty}) scale(${sc.toFixed(4)})` : '');
    }

    // ---- ACT 0 (00–09s): 4 Scattered Floating Islands -> Dramatic Beacon Wake -> GitHub CI ✓ -> ShareRUA Hub! ----
    if (actIdx === 0) {
      const wake = easeOutCubic(clamp01((tWrap - 3.6) / 1.4));
      const sleepOp = clamp01(1 - wake * 2.4);
      const bangOp = easeOutCubic(clamp01((tWrap - 3.9) / 0.8));

      const basePos = [[36, 78], [438, 78], [36, 360], [438, 360]];
      basePos.forEach(([bx, by], k) => {
        const isl = document.getElementById('a0Isl' + k);
        if (isl) {
          const bob = Math.sin(tWrap * 2.2 + k * 1.4) * 5.2;
          isl.setAttribute('transform', `translate(${bx},${(by + bob).toFixed(1)})`);
        }
        const z = document.getElementById('a0Zzz' + k);
        if (z) {
          z.setAttribute('opacity', sleepOp.toFixed(2));
          z.setAttribute('transform', `translate(0,${(-Math.sin(tWrap * 3.5 + k) * 4).toFixed(1)})`);
        }
        const b = document.getElementById('a0Bang' + k);
        if (b) b.setAttribute('opacity', bangOp.toFixed(2));
      });

      const brk = document.getElementById('a0BrokenLinks');
      if (brk) brk.setAttribute('opacity', (1 - wake * 0.88).toFixed(2));
      const arcs = document.getElementById('a0WakeArcs');
      if (arcs) arcs.setAttribute('opacity', (wake * 0.90).toFixed(2));
      const orbsG = document.getElementById('a0Orbs');
      if (orbsG) orbsG.setAttribute('opacity', wake.toFixed(2));

      // 4 Orbs glide cleanly through open central corridor into GitHub CI ✓ at (856, 334)!
      const orbCurves = [
        [380, 232, 416, 322, 724, 322, 856, 330],
        [780, 186, 820, 186, 832, 276, 860, 320],
        [380, 426, 406, 334, 724, 338, 856, 338],
        [780, 462, 820, 462, 832, 392, 860, 348]
      ];
      orbCurves.forEach((c, k) => {
        const orb = document.getElementById('a0Orb' + k);
        if (orb && wake > 0.02) {
          const p = ((tWrap - 3.6) * 0.56 + k * 0.23) % 1;
          const pt = cubicPt(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], p);
          orb.setAttribute('transform', `translate(${pt[0].toFixed(1)},${pt[1].toFixed(1)})`);
        }
      });

      // Fade & pop GitHub CI ✓ in slightly BEFORE the wake lines arrive (hidden 0..3.30s, crisp reveal 3.30..3.75s!)
      const ciReveal = easeOutCubic(clamp01((tWrap - 3.30) / 0.45));
      const ciLens = document.getElementById('a0CiLens');
      const ciRing = document.getElementById('a0CiRing');
      if (ciLens) {
        const ciScale = 0.80 + 0.20 * ciReveal;
        ciLens.setAttribute('opacity', ciReveal.toFixed(3));
        ciLens.setAttribute('transform', `translate(896,334) scale(${ciScale.toFixed(3)})`);
      }
      if (ciRing) ciRing.setAttribute('transform', `rotate(${(tWrap * 48).toFixed(1)})`);

      const outVis = clamp01((tWrap - 3.95) / 0.40);
      [0, 1].forEach(j => {
        const op = document.getElementById('a0OutP' + j);
        if (op) {
          if (outVis > 0.02) {
            const p = ((tWrap - 3.95) * 0.82 + j * 0.5) % 1;
            const px = 936 + Math.max(0, p) * 84;
            op.setAttribute('cx', px.toFixed(1));
            op.setAttribute('opacity', outVis.toFixed(2));
          } else {
            op.setAttribute('opacity', '0');
          }
        }
      });

      const o1 = document.getElementById('a0OrbitOuter');
      const o2 = document.getElementById('a0OrbitInner');
      const hg = document.getElementById('a0HubGlow');
      const bc = document.getElementById('a0BeaconCore');
      const cs = document.getElementById('a0CoreStar');
      const hs = document.getElementById('a0HubSub');
      if (o1) {
        o1.setAttribute('transform', `rotate(${(tWrap * 18).toFixed(1)})`);
        o1.setAttribute('opacity', (0.28 + wake * 0.65).toFixed(2));
      }
      if (o2) {
        o2.setAttribute('transform', `rotate(${(-tWrap * 28).toFixed(1)})`);
        o2.setAttribute('opacity', (0.30 + wake * 0.65).toFixed(2));
      }
      if (hg) hg.setAttribute('opacity', (0.16 + wake * 0.82).toFixed(2));
      if (bc) bc.setAttribute('opacity', (0.50 + wake * 0.50).toFixed(2));
      if (cs) cs.setAttribute('opacity', (0.42 + wake * 0.58).toFixed(2));
      if (hs) hs.setAttribute('opacity', (0.50 + wake * 0.50).toFixed(2));

      for (let d = 0; d < 8; d++) {
        const nd = document.getElementById('a0Node' + d);
        if (nd) {
          const lit = clamp01((tWrap - (4.2 + d * 0.35)) / 0.5);
          nd.setAttribute('opacity', (0.18 + lit * 0.82).toFixed(2));
        }
      }
      [1, 2].forEach((n, idx) => {
        const w = document.getElementById('a0Wave' + n);
        if (!w) return;
        const bp = clamp01((tWrap - 3.5) / 5.5);
        const phase = (bp * 2.1 + idx * 0.5) % 1;
        const r = 68 + phase * 260;
        w.setAttribute('r', r.toFixed(1));
        w.setAttribute('opacity', bp > 0 ? ((1 - phase) * 0.72).toFixed(2) : '0');
      });
    }

    // ---- ACT 1 (09–16.5s): Open *RUA Family Awakening (Symmetric Real-Photo Cards!) ----
    if (actIdx === 1) {
      const ys = [138, 258, 378, 498];
      for (let k = 0; k < 4; k++) {
        const p = (localT * 1.7 + k * 0.24) % 1;
        const pt = cubicPt(354, ys[k], 414, ys[k], 434, 384, 502, 384, p);
        const bead = document.getElementById('a1InBead' + k);
        if (bead) {
          bead.setAttribute('cx', pt[0].toFixed(1));
          bead.setAttribute('cy', pt[1].toFixed(1));
        }
        const lit = easeOutCubic(clamp01((localT - (0.16 + k * 0.12)) / 0.15));
        const sk = document.getElementById('a1Skill' + k);
        const ray = document.getElementById('a1Ray' + k);
        if (sk) sk.setAttribute('opacity', (0.22 + lit * 0.78).toFixed(2));
        if (ray) ray.setAttribute('opacity', (0.14 + lit * 0.80).toFixed(2));
      }
      const r1 = document.getElementById('a1Ring1');
      const r2 = document.getElementById('a1Ring2');
      const armR = document.getElementById('a1ArmR');
      const bar = document.getElementById('a1ChargeBar');
      const star = document.getElementById('a1ChestStar');
      const wl = document.getElementById('a1WingLeft');
      const wr = document.getElementById('a1WingRight');
      const eyes = document.getElementById('a1Eyes');
      const flare = document.getElementById('a1EyeFlare');
      if (r1) r1.setAttribute('transform', `rotate(${(localT * 140).toFixed(1)})`);
      if (r2) r2.setAttribute('transform', `rotate(${(-localT * 195).toFixed(1)})`);
      if (armR) armR.setAttribute('transform', `rotate(${(Math.sin(localT * Math.PI * 4) * 7).toFixed(1)} 62 18)`);
      if (bar) bar.setAttribute('width', (18 + easeOutCubic(clamp01(localT / 0.68)) * 178).toFixed(1));
      if (eyes) eyes.setAttribute('opacity', (0.35 + easeOutCubic(clamp01(localT / 0.22)) * 0.65).toFixed(2));
      if (flare) {
        const fp = Math.max(0, 1 - Math.abs(localT - 0.28) / 0.14);
        flare.setAttribute('opacity', (fp * 0.95).toFixed(2));
      }
      if (star) {
        const sc = 0.96 + 0.13 * Math.sin(localT * Math.PI * 6);
        star.setAttribute('transform', `translate(0,36) scale(${sc.toFixed(2)}) translate(0,-36)`);
      }
      if (wl) wl.setAttribute('transform', `translate(-122,${(-140 + Math.sin(localT * Math.PI * 3) * 5).toFixed(1)})`);
      if (wr) wr.setAttribute('transform', `translate(122,${(-140 - Math.sin(localT * Math.PI * 3) * 5).toFixed(1)})`);
    }

    // ---- ACT 2 (16.5–24s): Community Review, Curation & Two-Stage RUA Ascension ----
    if (actIdx === 2) {
      const dramaT = clamp01((tWrap - 16.5) / 7.2);
      [0.04, 0.18, 0.32].forEach((th, i) => {
        const b = document.getElementById('a2Bub' + i);
        if (b) b.setAttribute('opacity', easeOutCubic(clamp01((dramaT - th) / 0.12)).toFixed(2));
      });

      [0, 1].forEach(k => {
        const p = (localT * 2.0 + k * 0.5) % 1;
        let gx, gy;
        if (p < 0.45) {
          const u = p / 0.45;
          gx = 278 + u * 184;
          gy = 330;
        } else {
          const u = (p - 0.45) / 0.55;
          [gx, gy] = cubicPt(462, 330, 540, 330, 566, 272, 622, 272, u);
        }
        const el = document.getElementById('a2Good' + k);
        if (el) el.setAttribute('transform', `translate(${gx.toFixed(1)},${gy.toFixed(1)})`);
      });

      const bp = (localT * 1.8 + 0.25) % 1;
      const badEl = document.getElementById('a2Bad0');
      if (badEl) {
        let bx, by, bop = 1;
        if (bp < 0.48) {
          const u = bp / 0.48;
          bx = 278 + u * 184;
          by = 330;
        } else {
          const u = (bp - 0.48) / 0.52;
          bx = 462;
          by = 330 + u * 165;
          bop = 1 - u * 0.85;
        }
        badEl.setAttribute('transform', `translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${bp > 0.48 ? ((bp - 0.48) * 90).toFixed(1) : 0})`);
        badEl.setAttribute('opacity', bop.toFixed(2));
      }

      let cp = 0;
      if (tWrap >= 16.9 && tWrap < 20.1) {
        cp = 0.42 * easeInOutQuad((tWrap - 16.9) / 3.2);
      } else if (tWrap >= 20.1) {
        cp = 0.42 + 0.58 * easeOutCubic(clamp01((tWrap - 20.1) / 1.7));
      }
      const line = document.getElementById('a2CurveLine');
      const subLine = document.getElementById('a2SubCurve');
      const futLine = document.getElementById('a2FutureCurve');
      const area = document.getElementById('a2CurveArea');
      const spd = document.getElementById('a2SpeedLines');
      if (line) line.setAttribute('stroke-dashoffset', (585 * (1 - cp)).toFixed(1));
      if (subLine) subLine.setAttribute('opacity', (cp * 0.74).toFixed(2));
      if (futLine) futLine.setAttribute('opacity', (clamp01((cp - 0.45) / 0.50) * 0.90).toFixed(2));
      if (area) area.setAttribute('opacity', (cp * 0.96).toFixed(2));
      if (spd) spd.setAttribute('opacity', (clamp01((cp - 0.72) / 0.28) * 0.30).toFixed(2));

      [0.04, 0.34, 0.66, 0.88].forEach((th, i) => {
        const pt = document.getElementById('a2Pt' + i);
        if (pt) pt.setAttribute('opacity', easeOutCubic(clamp01((cp - th) / 0.12)).toFixed(2));
      });
      const pm = document.getElementById('a2PeakMascot');
      if (pm) {
        const hop = Math.abs(Math.sin(localT * Math.PI * 8)) * 8;
        pm.setAttribute('transform', `translate(538,${(54 - hop).toFixed(1)})`);
      }
    }

    // ---- FINALE END-CARD OVERLAY (24.0s -> 27.0s) ----
    const fin = document.getElementById('fFinale');
    let finaleAlpha = 0;
    if (fin) {
      if (tWrap >= 24.0) {
        const fp = (tWrap - 24.0) / 3.0;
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
