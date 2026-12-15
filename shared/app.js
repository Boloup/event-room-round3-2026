(function () {
  const cfg = window.PAGE_CONFIG;
  const app = document.querySelector('.app');
  const A = '../shared/assets/';

  const FLAGS = {
    nepal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 2 L19 10.5 L10 10.5 L20 21.5 L4 21.5 Z" fill="#DC143C" stroke="#003893" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.6" cy="8.2" r="1.5" fill="#fff"/><circle cx="9.2" cy="16.8" r="2.2" fill="#fff"/></svg>`,
    nigeria: `<svg width="16" height="11" viewBox="0 0 24 16"><rect width="24" height="16" rx="3" fill="#fff"/><rect width="8" height="16" rx="2" fill="#008751"/><rect x="16" width="8" height="16" rx="2" fill="#008751"/></svg>`,
    others: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#ffd86b" stroke-width="1.8" fill="rgba(56,189,248,0.18)"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5" stroke="#7dd3fc" stroke-width="1.5"/><path d="M2.8 9h18.4M2.8 15h18.4" stroke="#7dd3fc" stroke-width="1.4"/></svg>`
  };

  const CROWN_MINI = `<svg width="9" height="7" viewBox="0 0 16 12" fill="none" style="vertical-align:-0.5px;margin-right:1px"><path d="M1 10 L2.5 3 L6 6.5 L8 1.5 L10 6.5 L13.5 3 L15 10 Z" fill="#ffd94a" stroke="#fff4b8" stroke-width="0.9" stroke-linejoin="round"/></svg>`;

  const masthead = () => `
    <div class="mast">
      <div class="brand">
        <span>BoloUp</span>
        <span class="brand-go">Go
          <svg viewBox="0 0 66 12" fill="none"><path d="M3 8.5 Q34 1.5 63 5.5" stroke="#ffc63b" stroke-width="4" stroke-linecap="round"/></svg>
        </span>
      </div>
      <div class="mast-right">
        <div class="region-chip"><span class="flag-icon">${FLAGS[cfg.key]}</span><span>${cfg.label}</span></div>
        <div class="r3-badge">ROUND 3</div>
      </div>
    </div>`;

  const swipeRightBtn = (label, target) => `
    <div class="swipe-wrap">
      <button class="swipe-btn" type="button" data-go="${target}">
        <span>${label}</span>
        <span class="swipe-chevrons" aria-hidden="true">
          <svg viewBox="0 0 14 16" fill="none"><path d="M3 2 L10 8 L3 14" stroke="#5cf7dc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <svg viewBox="0 0 14 16" fill="none"><path d="M3 2 L10 8 L3 14" stroke="#b8fff3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="swipe-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 12 H19 M13 6 L19 12 L13 18" stroke="#2d0f02" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
    </div>`;

  const onTopMini = () => `
    <div class="ontop-mini">
      <div class="ontop-hdr"><span>${cfg.shortLabel}</span><span style="opacity:.7">▼</span></div>
      <div class="ontop-row1"><span>${CROWN_MINI}#1</span><span class="ontop-bars"><i></i><i></i></span></div>
      <svg class="ontop-arrow" viewBox="0 0 24 34" fill="none">
        <defs><linearGradient id="ua-r3-${cfg.key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff07c"/><stop offset="55%" stop-color="#ffaa1d"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
        <path d="M12 2 L22 14 H16 V32 H8 V14 H2 Z" fill="url(#ua-r3-${cfg.key})" stroke="#fff7cc" stroke-width="1"/>
      </svg>
    </div>`;

  const rewardTile = (stageHtml, l1, l2) => `
    <div class="r-tile">
      <div class="r-stage">${stageHtml}</div>
      <div class="r-cap"><b>${l1}</b><span>${l2}</span></div>
    </div>`;

  const uidParam = new URLSearchParams(location.search).get('uid');
  const baseRegHref = cfg.registerUrl || '#register-round3';
  const regHref = (uidParam && baseRegHref.startsWith('http'))
    ? baseRegHref + (baseRegHref.includes('?') ? '&' : '?') + 'uid=' + encodeURIComponent(uidParam)
    : baseRegHref;

  const usd = k => '$' + Math.round(k / 10);
  const maxUsd = Math.round(cfg.coins[0] / 10);

  /* -------- SLIDE 1: COVER -------- */
  const slide1 = `
    <section class="slide" data-slide="0">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 15 – DEC 20, 2026 · ROUND 3</div>
          <h1>LIGHT UP YOUR ROOM<span class="gold-line">+$20 EXTRA PRIZE POOL</span></h1>
          <p class="hero-sub">Winners expanded from <b>5 to 7 rooms</b> — more ways to win!</p>
        </header>

        <div class="hero-visual">
          <img src="${A}r2-hero.jpg" alt="Event Room Round 3">
        </div>

        <div class="r3-boom-bar">
          <div class="r3-boom-cell">
            <b>+$20 EXTRA</b>
            <span>ADDED TO PRIZES</span>
          </div>
          <div class="r3-boom-div" aria-hidden="true"></div>
          <div class="r3-boom-cell">
            <b>5 → 7 ROOMS</b>
            <span>MORE WINNERS!</span>
          </div>
        </div>

        <div class="r3-adv-grid">
          <div class="r3-adv-card gold">
            <div class="r3-adv-val">MAX $${maxUsd}</div>
            <div class="r3-adv-lbl">TOP PRIZE</div>
          </div>
          <div class="r3-adv-card">
            <div class="r3-adv-val">NO NEED</div>
            <div class="r3-adv-lbl">REVIEW</div>
          </div>
          <div class="r3-adv-card">
            <div class="r3-adv-val">7 ROOMS</div>
            <div class="r3-adv-lbl">WINNERS</div>
          </div>
        </div>

        <div class="fair-play-box">
          <div class="fp-head">⚠ FAIR PLAY NOTICE · PERMANENT BAN</div>
          <div>Prizes will be cancelled &amp; rooms <b>permanently banned</b> from future rounds if you:</div>
          <div class="fp-list"><b>1.</b> Use fake accounts as users &nbsp;<b>2.</b> Only send gifts with no real event &nbsp;<b>3.</b> Hold an event that does not match your sign-up.</div>
          <div class="fp-bot">Official bot monitoring runs all week — please hold your event honestly!</div>
        </div>

        ${swipeRightBtn('SWIPE RIGHT · HOW TO JOIN', 1)}
      </div>
    </section>`;

  /* -------- SLIDE 2: HOW TO JOIN -------- */
  const slide2 = `
    <section class="slide" data-slide="1">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 15 – DEC 20, 2026 · ROUND 3</div>
          <h1>SIGN UP &amp; <span class="cyan-line">HOLD DIRECTLY</span></h1>
          <p class="hero-sub">Simple Round 3 rules — sign up and start right away.</p>
        </header>

        <div class="section-bar"><span class="bar-dot"></span>HOW TO JOIN<span class="bar-dot"></span></div>

        <div class="steps-list">
          <article class="step-card">
            <div class="step-num">01</div>
            <div>
              <div class="step-title">Sign Up Anytime</div>
              <div class="step-desc">Sign-up stays open from <strong>Dec 15 to Dec 20, 2026</strong>. Sign up during the event week!</div>
            </div>
          </article>
          <article class="step-card">
            <div class="step-num">02</div>
            <div>
              <div class="step-title">Max 2 Events For One Room</div>
              <div class="step-desc">Each room can sign up for <strong>up to 2 events</strong> in Round 3. Points from both events add together!</div>
            </div>
          </article>
          <article class="step-card featured">
            <div class="step-num">03</div>
            <div>
              <div class="step-title">Sign Up &amp; Hold Directly — No Review Needed</div>
              <div class="step-desc">Once you sign up, you can <b>hold your event directly</b> at your chosen time. No waiting needed!</div>
            </div>
          </article>
        </div>

        <section class="tips-card">
          <div class="tips-ribbon">★ TIPS TO WIN MORE</div>
          <div class="tips-list">
            <div class="tip-row">
              <span class="tip-ico">2×</span>
              <div><b>Hold Both Events:</b> If you hold two events, points from both events will be added up.</div>
            </div>
            <div class="tip-row">
              <span class="tip-ico"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#ffe07d" stroke-width="2.4"/><path d="M12 7v5l3.5 2" stroke="#ffe07d" stroke-width="2.4" stroke-linecap="round"/></svg></span>
              <div><b>Check Your Local Time:</b> Points are only counted during your sign-up time. If wrong time, then 0 points.</div>
            </div>
            <div class="tip-row">
              <span class="tip-ico">↑</span>
              <div><b>Beat Your Round 2 Score:</b> Even outside Top 5, big score growth can win the <b>Most Improved Award</b>!</div>
            </div>
          </div>
        </section>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>
        ${swipeRightBtn('SWIPE RIGHT · HOW TO SCORE', 2)}
      </div>
    </section>`;

  /* -------- SLIDE 3: SCORING RULES -------- */
  const slide3 = `
    <section class="slide" data-slide="2">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 15 – DEC 20, 2026 · SCORING RULES</div>
          <h1>HOW TO <span class="gold-line" style="display:inline">SCORE &amp; WIN</span></h1>
          <p class="hero-sub">Invite more users to stay and get real Lucky Gifts from others.</p>
        </header>

        <div class="formula-pill">TOTAL SCORE = USER POINTS + LUCKY GIFT POINTS</div>

        <article class="rule-card">
          <div class="rc-head">
            <div class="rc-title-wrap"><span class="rc-letter">A</span><span class="rc-title">USER POINTS</span></div>
            <span class="cap-pill cyan">NO LIMIT</span>
          </div>
          <div class="rc-hero-line"><span>1 User</span> Stays <span>10 Min Without Leaving</span> = <span>1 Point</span></div>
          <div class="timer-warn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><circle cx="12" cy="13" r="8" stroke="#ffd86b" stroke-width="2.2"/><path d="M9 2h6M12 9v4l2.5 1.8" stroke="#ffd86b" stroke-width="2.2" stroke-linecap="round"/></svg>
            <span>Users must stay 10 full minutes in a row — leaving early resets the timer!</span>
          </div>
          <ul class="rc-bullets">
            <li>Room owner does not count.</li>
            <li>1 account or 1 phone counts only once per event.</li>
            <li>The same user can count again in your 2nd event.</li>
          </ul>
        </article>

        <article class="rule-card gift-card">
          <div class="rc-head">
            <div class="rc-title-wrap"><span class="rc-letter">B</span><span class="rc-title">LUCKY GIFT POINTS</span></div>
            <span class="cap-pill gold">MAX 10 PTS / EVENT</span>
          </div>
          <div class="rc-hero-line">Every <span>10,000 Coins ($1)</span> = <span>1 Point</span> (Max 100K Coins / Event)</div>
          <div class="gift-compare">
            <div class="gc-box yes">
              <div class="gc-head">✓ COUNTS</div>
              <div class="gc-text">Only Lucky Gifts <b>received from OTHER users</b> during your event.</div>
            </div>
            <div class="gc-box no">
              <div class="gc-head">✕ DOES NOT COUNT</div>
              <div class="gc-text"><b>Self-sent gifts = 0 points.</b> Normal gifts &amp; game bets do not count.</div>
            </div>
          </div>
          <div class="gift-sub-note">You must receive Lucky Gifts from other users — sending to yourself does not count.</div>
        </article>

        <button class="modal-trigger" type="button" id="openModalBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#8bfce8" stroke-width="2.2"/><path d="M12 10v6M12 7h.01" stroke="#8bfce8" stroke-width="2.4" stroke-linecap="round"/></svg>
          <span>VIEW EXAMPLE &amp; TIE RULES</span>
        </button>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>
        ${swipeRightBtn('SWIPE RIGHT · TOP 5 REWARDS', 3)}
      </div>
    </section>`;

  /* -------- SLIDE 4: TOP 5 ROOM REWARDS -------- */
  const slide4 = `
    <section class="slide" data-slide="3">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 15 – DEC 20, 2026 · ${cfg.label}</div>
          <h1>TOP 5 <span class="gold-line" style="display:inline">ROOM REWARDS</span></h1>
          <p class="hero-sub">Rank in the Top 5 rooms, win Coins &amp; exclusive items!</p>
        </header>

        <div class="min-score-banner">
          <div class="min-score-ico">10+</div>
          <div>
            <div class="min-score-title">MINIMUM 10 TOTAL POINTS TO WIN</div>
            <div class="min-score-sub">A room needs at least 10 total points in Round 3 to win rewards.</div>
          </div>
        </div>

        <section class="reward-tiers">
          <!-- RANK 1 -->
          <article class="rw-card r1">
            <div class="rw-ribbon">★ NO.1 · CHAMPION</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-1.png" alt="1st Place">
              <div>
                <div class="rw-head-title">1ST PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[0]}K Coins (${usd(cfg.coins[0])}) + Frame + Car + Logo + On-Top</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[0] + 'K COINS', usd(cfg.coins[0]) + ' TO OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<div class="car-box"><img src="${A}car.png" alt="Car"></div>`, 'LUXURY CAR', '7 DAYS')}
            </div>
            <div class="rewards-2">
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
              ${rewardTile(onTopMini(), 'ON TOP PIN', '48 HOURS')}
            </div>
          </article>

          <!-- RANK 2 -->
          <article class="rw-card r2">
            <div class="rw-ribbon">NO.2 · RUNNER-UP</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-2.png" alt="2nd Place">
              <div>
                <div class="rw-head-title">2ND PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[1]}K Coins (${usd(cfg.coins[1])}) + Avatar Frame + Room Logo</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[1] + 'K COINS', usd(cfg.coins[1]) + ' TO OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
            </div>
          </article>

          <!-- RANK 3 -->
          <article class="rw-card r3">
            <div class="rw-ribbon">NO.3 · THIRD PLACE</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-3.png" alt="3rd Place">
              <div>
                <div class="rw-head-title">3RD PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[2]}K Coins (${usd(cfg.coins[2])}) + Avatar Frame + Room Logo</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[2] + 'K COINS', usd(cfg.coins[2]) + ' TO OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
            </div>
          </article>

          <!-- RANK 4-5 -->
          <article class="rw-45">
            <div class="badge-45">4–5</div>
            <img src="${A}coins-3d.png" alt="50K Coins">
            <div class="rw-45-txt">
              <b>50K COINS ($5) EACH</b>
              <span>Sent directly to the Room Owner (Min 10 total points)</span>
            </div>
          </article>
        </section>

        <div class="note-footer">
          Coin rewards go directly to the room owner (10,000 Coins = $1).<br>
          <b>Swipe right for the NEW Most Improved Award (+$20 extra)!</b>
        </div>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>
        ${swipeRightBtn('SWIPE RIGHT · MOST IMPROVED AWARD', 4)}
      </div>
    </section>`;

  /* -------- SLIDE 5: DEDICATED MOST IMPROVED AWARD PAGE -------- */
  const slide5 = `
    <section class="slide" data-slide="4">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">NEW IN ROUND 3 · EXTRA $20 PRIZE POOL</div>
          <h1>MOST IMPROVED <span class="cyan-line" style="display:inline">AWARD</span></h1>
          <p class="hero-sub">Missed Top 5? Make the biggest score jump and still win!</p>
        </header>

        <div class="mi-hero-prize">
          <img src="${A}coins-3d.png" alt="100K Coins">
          <div>
            <div class="mi-hero-prize-amt">100K COINS ($10)</div>
            <div class="mi-hero-prize-sub">2 winning rooms per region · Sent directly to the Room Owner</div>
          </div>
        </div>

        <section class="mi-rule-cards">
          <article class="mi-rule-item">
            <div class="mi-letter">A</div>
            <div>
              <div class="mi-rule-title">Join 2 Rounds Continuously</div>
              <div class="mi-rule-desc">You must join both <b>Round 2 and Round 3</b>.</div>
            </div>
          </article>

          <article class="mi-rule-item">
            <div class="mi-letter">B</div>
            <div>
              <div class="mi-rule-title">Score Rule</div>
              <div class="mi-rule-desc">Your total score must be <b>10 points or more</b> in both Round 2 and Round 3, and higher in Round 3.</div>
            </div>
          </article>

          <article class="mi-rule-item">
            <div class="mi-letter">C</div>
            <div>
              <div class="mi-rule-title">How to Win</div>
              <div class="mi-rule-desc">Ranked by <b>Round 3 Score − Round 2 Score</b>. The rooms with the biggest jump win!</div>
              <div class="mi-tie-note">
                <b>If Tied:</b> 1st compare Round 3 Total Score → still tied? Compare Round 3 User Points → still tied? Compare Round 3 Lucky Gift Coins.
              </div>
            </div>
          </article>

          <article class="mi-rule-item">
            <div class="mi-letter">D</div>
            <div>
              <div class="mi-rule-title">No Double Prizes</div>
              <div class="mi-rule-desc">Most Improved winners cannot overlap with <b>Top 5 winning rooms</b>. If fewer than 2 rooms meet the rules, extra spots stay open.</div>
            </div>
          </article>
        </section>

        <button class="modal-trigger" type="button" id="openMiModalBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#8bfce8" stroke-width="2.2"/><path d="M12 10v6M12 7h.01" stroke="#8bfce8" stroke-width="2.4" stroke-linecap="round"/></svg>
          <span>VIEW EXAMPLE</span>
        </button>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>

        <div class="swipe-wrap">
          <button class="swipe-btn back" type="button" data-go="0">
            <span class="swipe-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M19 12 H5 M11 6 L5 12 L11 18" stroke="#022026" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span>BACK TO COVER</span>
          </button>
        </div>
      </div>
    </section>`;

  app.innerHTML = `
    <div class="carousel" id="carousel">${slide1}${slide2}${slide3}${slide4}${slide5}</div>
    <nav class="pager" aria-label="Slide Navigation">
      <button type="button" class="active" data-go="0" aria-label="Round 3 Cover"></button>
      <button type="button" data-go="1" aria-label="How to Join"></button>
      <button type="button" data-go="2" aria-label="Scoring Rules"></button>
      <button type="button" data-go="3" aria-label="Top 5 Rewards"></button>
      <button type="button" data-go="4" aria-label="Most Improved Award"></button>
    </nav>
    <div class="modal-backdrop" id="exampleModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-box">
        <div class="modal-head">
          <div class="modal-title" id="modalTitle">EXAMPLE &amp; TIE RULES</div>
          <button class="modal-x" type="button" id="closeModalX" aria-label="Close">✕</button>
        </div>
        <div class="modal-section">
          <div class="modal-sec-lbl">★ SCORING EXAMPLE (1 EVENT)</div>
          <div class="modal-sec-txt">
            • <b>30 users</b> stay 10+ min without leaving = <b>30 pts</b><br>
            • <b>150,000</b> Lucky Gift coins from other users = <b>10 pts</b> (event max)<br>
            • <b>Total Event Score: 30 + 10 = 40 pts</b>
          </div>
        </div>
        <div class="modal-section gold">
          <div class="modal-sec-lbl">⚖ IF SCORES ARE TIED</div>
          <div class="modal-sec-txt">
            <b>1.</b> More total <b>User Points</b> across 2 events wins.<br>
            <b>2.</b> Still tied? More <b>Lucky Gift coins received from other users</b> wins.<br>
            <b>Note:</b> Rooms must get at least <b>10 total points</b> to win rewards.
          </div>
        </div>
        <button class="modal-ok" type="button" id="closeModalOk">GOT IT</button>
      </div>
    </div>
    <div class="modal-backdrop" id="miExampleModal" role="dialog" aria-modal="true" aria-labelledby="miModalTitle">
      <div class="modal-box">
        <div class="modal-head">
          <div class="modal-title" id="miModalTitle">MOST IMPROVED EXAMPLE</div>
          <button class="modal-x" type="button" id="closeMiModalX" aria-label="Close">✕</button>
        </div>
        <div class="modal-section">
          <div class="modal-sec-lbl">★ EXAMPLE (WHO WINS $10?)</div>
          <div class="modal-sec-txt">
            • <b>Room A:</b> Round 2 = 15 pts → Round 3 = 45 pts (<b>+30 pts jump</b>, Rank #6)<br>
            • <b>Room B:</b> Round 2 = 20 pts → Round 3 = 38 pts (<b>+18 pts jump</b>, Rank #7)<br>
            • <b>Room C:</b> Round 2 = 30 pts → Round 3 = 90 pts (+60 pts, but <b>Rank #2 in Top 5</b> → already won Top 5 prize)<br>
            • <b>Winners:</b> <b>Room A</b> and <b>Room B</b> each win <b>100K Coins ($10)</b>!
          </div>
        </div>
        <div class="modal-section gold">
          <div class="modal-sec-lbl">⚖ IF TWO ROOMS HAVE THE SAME JUMP</div>
          <div class="modal-sec-txt">
            <b>1.</b> Higher <b>Round 3 Total Score</b> wins.<br>
            <b>2.</b> Still tied? Higher <b>Round 3 User Points</b> wins.<br>
            <b>3.</b> Still tied? More <b>Round 3 Lucky Gift Coins</b> wins.
          </div>
        </div>
        <button class="modal-ok" type="button" id="closeMiModalOk">GOT IT</button>
      </div>
    </div>`;

  const carousel = document.getElementById('carousel');
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.pager button')];
  const modal = document.getElementById('exampleModal');
  const openBtn = document.getElementById('openModalBtn');
  const closeX = document.getElementById('closeModalX');
  const closeOk = document.getElementById('closeModalOk');

  const go = idx => {
    const t = Math.max(0, Math.min(slides.length - 1, idx));
    carousel.scrollTo({ left: t * carousel.clientWidth, behavior: 'smooth' });
    slides[t].scrollTop = 0;
  };

  document.querySelectorAll('[data-go]').forEach(el => {
    el.addEventListener('click', () => go(Number(el.dataset.go)));
  });

  document.querySelectorAll('.cta-primary').forEach(a => {
    let startX = 0, startY = 0;
    a.addEventListener('touchstart', e => {
      if (e.touches && e.touches[0]) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    a.addEventListener('touchend', e => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = Math.abs(e.changedTouches[0].clientX - startX);
      const dy = Math.abs(e.changedTouches[0].clientY - startY);
      if (dx < 12 && dy < 12) {
        e.preventDefault();
        window.location.href = href;
      }
    }, { passive: false });
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      window.location.href = href;
    });
  });

  const openModal = () => modal.classList.add('open');
  const closeModal = () => modal.classList.remove('open');
  openBtn.addEventListener('click', openModal);
  closeX.addEventListener('click', closeModal);
  closeOk.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  const miModal = document.getElementById('miExampleModal');
  const openMiBtn = document.getElementById('openMiModalBtn');
  const closeMiX = document.getElementById('closeMiModalX');
  const closeMiOk = document.getElementById('closeMiModalOk');
  const openMiModal = () => miModal.classList.add('open');
  const closeMiModal = () => miModal.classList.remove('open');
  openMiBtn.addEventListener('click', openMiModal);
  closeMiX.addEventListener('click', closeMiModal);
  closeMiOk.addEventListener('click', closeMiModal);
  miModal.addEventListener('click', e => { if (e.target === miModal) closeMiModal(); });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeMiModal(); }
  });

  let raf = 0;
  carousel.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const idx = Math.round(carousel.scrollLeft / Math.max(1, carousel.clientWidth));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    const idx = dots.findIndex(d => d.classList.contains('active'));
    carousel.scrollLeft = Math.max(0, idx) * carousel.clientWidth;
  });

  requestAnimationFrame(() => {
    carousel.scrollLeft = 0;
    slides.forEach(s => { s.scrollTop = 0; });
  });
})();
