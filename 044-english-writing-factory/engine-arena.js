/* =========================================================================
   English Writing Magic Factory — Arena, Stickers & Study Card Engine
   (Stage 2: engine-arena.js)
   - 3-Colour Spaced-Repetition Quiz Arena (Full Toolbox + Kids Mode)
   - 20 Collectible English Writing Buddy Stickers & Mystery Box Unboxing
   - Upgraded Writing Vault (Theme/ER Filter + Flip Flashcard Mode)
   - High-DPI 900x1140 Canvas PNG Study Card Exporter (Word-Wrap + iPad Save)
   ========================================================================= */
(function () {
  "use strict";

  var EWF = (window.EWF = window.EWF || {});
  if (!EWF.MODULES || !EWF.state) return;

  var st = EWF.state;

  /* =========================================================================
     1. POINTS & 3-COLOUR MEMORY BANNER
     ========================================================================= */
  function renderPointsBanner() {
    var rec = EWF.getPlayerRecord(st.playerName);
    var pts = rec.points || 0;
    var gifts = EWF.getPendingGifts(rec);
    var modPts = pts % EWF.POINTS_PER_GIFT;
    var pct = Math.min(100, Math.round((modPts / EWF.POINTS_PER_GIFT) * 100));
    var allCollected = rec.stickers.length >= EWF.STICKERS.length;
    var allItems = EWF.getAllItems();
    var hi = 0, mid = 0, ok = 0;

    allItems.forEach(function (it) {
      var b = EWF.getMemoryBucket(it);
      if (b === 2) hi++;
      else if (b === 1) mid++;
      else ok++;
    });

    return (
      '<section class="points-banner">' +
        '<div class="points-top">' +
          '<div class="pts-big">' +
            "<span>⚡ Magic Points: <b>" + pts + "</b></span>" +
            '<span class="pts-pill">🎨 Stickers ' + rec.stickers.length + " / " + EWF.STICKERS.length + "</span>" +
            (rec.bestCombo > 0 ? '<span class="pts-pill">🔥 Best Streak ' + rec.bestCombo + "</span>" : "") +
          "</div>" +
          "<div>" +
            (gifts > 0
              ? '<button type="button" class="tool-btn pink" id="bannerGiftBtn">🎁 Open Mystery Box (' + gifts + " left!)</button>"
              : '<span style="font-size:13.5px;font-weight:800;color:var(--muted);">' +
                  (allCollected
                    ? ("🏆 All " + EWF.STICKERS.length + " Writing Buddies collected!")
                    : ((EWF.POINTS_PER_GIFT - modPts) + " more pts for next Mystery Box!")) +
                "</span>") +
          "</div>" +
        "</div>" +
        '<div class="pbar-track">' +
          '<div class="pbar-fill" style="width:' + (allCollected || gifts > 0 ? 100 : pct) + '%;"></div>' +
        "</div>" +
        '<div class="mem-pills">' +
          '<span class="mem-pill hi">🔴 Urgent Review: ' + hi + "</span>" +
          '<span class="mem-pill mid">🟡 Practising: ' + mid + "</span>" +
          '<span class="mem-pill ok">🟢 Mastered: ' + ok + "</span>" +
        "</div>" +
      "</section>"
    );
  }

  /* =========================================================================
     2. MYSTERY BOX UNBOXING & STICKER BOOK (20 BUDDIES)
     ========================================================================= */
  function unboxNewSticker() {
    var rec = EWF.getPlayerRecord(st.playerName);
    if (EWF.getPendingGifts(rec) <= 0) {
      var need = EWF.POINTS_PER_GIFT - ((rec.points || 0) % EWF.POINTS_PER_GIFT);
      EWF.showToast("Earn " + need + " more points in Quiz Arena or Lesson Quests to unlock a Mystery Box!");
      return;
    }
    var lockedList = EWF.STICKERS.filter(function (s) { return rec.stickers.indexOf(s.id) < 0; });
    if (!lockedList.length) {
      EWF.showToast("🏆 Amazing! You have collected all " + EWF.STICKERS.length + " Writing Buddies!");
      return;
    }
    var won = lockedList[Math.floor(Math.random() * lockedList.length)];
    rec.stickers.push(won.id);
    rec.giftsUsed = (rec.giftsUsed || 0) + 1;
    if (!rec.buddy) rec.buddy = won.id;
    EWF.saveStore();
    EWF.launchConfetti(44);

    var who = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";
    document.getElementById("popTitle").textContent = "🎁 New Writing Buddy Unlocked!";
    document.getElementById("popBody").innerHTML =
      '<div style="text-align:center;padding:8px 0;">' +
        '<div style="width:150px;height:150px;margin:0 auto;">' +
          EWF.renderStickerSVG(won, false).replace('class="stk-svg-box"', 'style="width:150px;height:150px;"') +
        "</div>" +
        '<div style="margin-top:8px;"><span class="tag-pill" style="background:' + won.accent + ';">' + EWF.esc(won.themeName) + "</span></div>" +
        '<div style="font-size:26px;font-weight:900;margin:8px 0 4px;">' + EWF.esc(won.name) + "</div>" +
        '<div style="background:#fff9db;border:2px solid var(--ink);border-radius:14px;padding:10px 14px;font-size:15.5px;font-weight:800;margin:10px 0;">' +
          '<div>"' + EWF.esc(won.motto) + '"</div>' +
          '<div style="margin-top:8px;">' + EWF.ttsBtnSm(won.name + "! " + won.motto, "unbox-motto", "🔊 Hear Motto") + "</div>" +
        "</div>" +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">' +
          '<button type="button" class="tool-btn yellow" id="unboxEquipBtn">⭐ Set as My Buddy</button>' +
          '<button type="button" class="tool-btn" id="unboxOkBtn">Keep in Sticker Book</button>' +
        "</div>" +
      "</div>";

    document.getElementById("unboxEquipBtn").addEventListener("click", function () {
      rec.buddy = won.id;
      EWF.saveStore();
      document.getElementById("popModal").classList.remove("open");
      EWF.renderAll();
      EWF.showToast("⭐ " + won.name + " is now your Writing Buddy" + who + "!");
    });
    document.getElementById("unboxOkBtn").addEventListener("click", function () {
      document.getElementById("popModal").classList.remove("open");
      EWF.renderAll();
    });
    document.getElementById("popModal").classList.add("open");
    if (st.uiMode !== "kid" && typeof EWF.renderHeader === "function") EWF.renderHeader();
    EWF.autoSpeakKid("Hooray" + who + "! You unlocked " + won.name + "! " + won.motto, "unbox-motto");
  }

  function renderStickersStage() {
    var stage = document.getElementById("fullStage");
    var rec = EWF.getPlayerRecord(st.playerName);
    var themes = EWF.MODULES.map(function (m) {
      return {
        mod: m,
        list: EWF.STICKERS.filter(function (s) { return s.theme === m.key; })
      };
    });

    stage.innerHTML =
      renderPointsBanner() +
      '<section class="card">' +
        '<h2 style="font-size:23px;font-weight:900;margin-bottom:4px;">🎨 Writing Buddy Sticker Book</h2>' +
        '<p style="font-size:14.5px;font-weight:700;color:var(--muted);margin-bottom:10px;">' +
          "Complete Lesson Quests or play Quiz Arena! Every <b>" + EWF.POINTS_PER_GIFT + " points</b> unlocks a Mystery Box. Tap any unlocked buddy to make them your companion on Study Cards &amp; the Progress Board!" +
        "</p>" +
        themes.map(function (grp) {
          var mod = grp.mod;
          var list = grp.list;
          var gotCount = list.filter(function (s) { return rec.stickers.indexOf(s.id) >= 0; }).length;
          return (
            '<div class="stk-theme-head">' +
              '<div class="stk-theme-title" style="color:' + mod.color + ';">' + mod.icon + " " + EWF.esc(mod.kidName) + "</div>" +
              '<span class="grade-pill">' + gotCount + " / " + list.length + " collected</span>" +
            "</div>" +
            '<div class="stk-grid">' +
              list.map(function (stk) {
                var got = rec.stickers.indexOf(stk.id) >= 0;
                var equipped = got && rec.buddy === stk.id;
                return (
                  '<div role="button" tabindex="' + (got ? "0" : "-1") + '" class="stk-card ' + (got ? "got" : "locked") + " " + (equipped ? "equipped" : "") + '" ' + (got ? ('data-stk-id="' + EWF.esc(stk.id) + '" style="cursor:pointer;"') : "") + ">" +
                    (equipped ? '<span class="stk-tag-equip">My Buddy</span>' : "") +
                    EWF.renderStickerSVG(stk, !got) +
                    '<div class="stk-name">' + (got ? EWF.esc(stk.name) : "???") + "</div>" +
                    '<div class="stk-motto">' + (got ? EWF.esc(stk.motto) : "Open Mystery Box to unlock") + "</div>" +
                    (got ? '<div style="margin-top:4px;">' + EWF.ttsMini(stk.name + ". " + stk.motto, "stk-" + stk.id, "🔊 Hear") + "</div>" : "") +
                  "</div>"
                );
              }).join("") +
            "</div>"
          );
        }).join("") +
      "</section>";

    var giftBtn = document.getElementById("bannerGiftBtn");
    if (giftBtn) giftBtn.addEventListener("click", unboxNewSticker);

    stage.querySelectorAll("[data-stk-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var stk = EWF.findSticker(card.dataset.stkId);
        if (!stk) return;
        rec.buddy = stk.id;
        EWF.saveStore();
        EWF.renderAll();
        EWF.showToast("⭐ " + stk.name + " is now your Writing Buddy!");
      });
    });
  }

  function renderKidStickersWrapper(shell) {
    var rec = EWF.getPlayerRecord(st.playerName);
    var themes = EWF.MODULES.map(function (m) {
      return {
        mod: m,
        list: EWF.STICKERS.filter(function (s) { return s.theme === m.key; })
      };
    });
    var gifts = EWF.getPendingGifts(rec);
    var pts = rec.points || 0;
    var modPts = pts % EWF.POINTS_PER_GIFT;
    var pct = Math.min(100, Math.round((modPts / EWF.POINTS_PER_GIFT) * 100));

    shell.innerHTML =
      EWF.renderKidTopbar() +
      '<section class="points-banner">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
          '<button type="button" class="tool-btn" id="kidStkBackHome">← Home</button>' +
          '<div style="font-size:17.5px;font-weight:900;">⚡ Points: ' + pts + " · 🎨 " + rec.stickers.length + " / " + EWF.STICKERS.length + "</div>" +
        "</div>" +
        '<div class="pbar-track"><div class="pbar-fill" style="width:' + (gifts > 0 ? 100 : pct) + '%;"></div></div>' +
        (gifts > 0
          ? '<button type="button" class="kid-big-cta pink" id="kidStkUnboxBtn" style="margin-top:10px;">🎁 Open Mystery Sticker Box (' + gifts + " left!)</button>"
          : '<div style="font-size:14px;font-weight:800;color:var(--muted);text-align:center;">' +
              (rec.stickers.length >= EWF.STICKERS.length
                ? ("🏆 Wow! You collected all " + EWF.STICKERS.length + " Writing Buddies!")
                : ("Earn " + (EWF.POINTS_PER_GIFT - modPts) + " more points to open your next Mystery Box!")) +
            "</div>") +
      "</section>" +
      '<section class="card">' +
        '<h2 style="font-size:21px;font-weight:900;margin-bottom:4px;">🎨 ' + (EWF.hasCustomName() ? (EWF.esc(EWF.getFriendlyName()) + "'s") : "My") + " Sticker Book</h2>" +
        '<p style="font-size:14px;font-weight:700;color:var(--muted);margin-bottom:10px;">Tap any unlocked buddy to bring them along on your adventures!</p>' +
        themes.map(function (grp) {
          var mod = grp.mod;
          var list = grp.list;
          var gotCount = list.filter(function (s) { return rec.stickers.indexOf(s.id) >= 0; }).length;
          return (
            '<div class="stk-theme-head">' +
              '<div class="stk-theme-title" style="color:' + mod.color + ';">' + mod.icon + " " + EWF.esc(mod.kidName) + "</div>" +
              '<span class="grade-pill">' + gotCount + " / " + list.length + "</span>" +
            "</div>" +
            '<div class="stk-grid">' +
              list.map(function (stk) {
                var got = rec.stickers.indexOf(stk.id) >= 0;
                var eq = got && rec.buddy === stk.id;
                return (
                  '<div role="button" tabindex="' + (got ? "0" : "-1") + '" class="stk-card ' + (got ? "got" : "locked") + " " + (eq ? "equipped" : "") + '" ' + (got ? ('data-kid-stk="' + EWF.esc(stk.id) + '" style="cursor:pointer;"') : "") + ">" +
                    (eq ? '<span class="stk-tag-equip">My Buddy</span>' : "") +
                    EWF.renderStickerSVG(stk, !got) +
                    '<div class="stk-name">' + (got ? EWF.esc(stk.name) : "???") + "</div>" +
                    '<div class="stk-motto">' + (got ? EWF.esc(stk.motto) : "Unlock with points") + "</div>" +
                    (got ? '<div style="margin-top:4px;">' + EWF.ttsCircle(stk.name + ". " + stk.motto, "kstk-" + stk.id, "🔊", true) + "</div>" : "") +
                  "</div>"
                );
              }).join("") +
            "</div>"
          );
        }).join("") +
      "</section>";

    EWF.bindKidTopbarEvents(shell);
    shell.querySelector("#kidStkBackHome").addEventListener("click", function () {
      EWF.stopSpeech();
      st.kidScreen = "home";
      EWF.renderAll();
    });
    var ub = shell.querySelector("#kidStkUnboxBtn");
    if (ub) ub.addEventListener("click", unboxNewSticker);
    shell.querySelectorAll("[data-kid-stk]").forEach(function (el) {
      el.addEventListener("click", function () {
        var stk = EWF.findSticker(el.dataset.kidStk);
        if (!stk) return;
        rec.buddy = stk.id;
        EWF.saveStore();
        EWF.renderAll();
        EWF.showToast("⭐ " + stk.name + " is now cheering you on!");
      });
    });
  }

  /* =========================================================================
     3. DYNAMIC QUIZ QUESTION BUILDER & SPACED-REPETITION QUIZ ARENA
     ========================================================================= */
  function pickUniqueDistractors(item, count) {
    var sameMod = (EWF.DATA[item.module] || []).filter(function (x) { return x.id !== item.id; });
    var others = EWF.getAllItems().filter(function (x) { return x.id !== item.id && x.module !== item.module; });
    var pool = EWF.shuffleArr(sameMod).concat(EWF.shuffleArr(others));
    var out = [];
    var seenTitles = {};
    seenTitles[item.title] = true;
    for (var i = 0; i < pool.length && out.length < count; i++) {
      if (!seenTitles[pool[i].title]) {
        seenTitles[pool[i].title] = true;
        out.push(pool[i]);
      }
    }
    return out;
  }

  function buildDynamicQuestion(item, mode) {
    var distractors = pickUniqueDistractors(item, 2);
    var types = [];

    var hasWordUp = item.wordUpgrade && Array.isArray(item.wordUpgrade.options) && item.wordUpgrade.options.length >= 3;
    var hasColloc = item.collocationLab && Array.isArray(item.collocationLab.options) && item.collocationLab.options.length >= 2;

    if (mode === "writing") {
      if (item.quiz && item.quiz[1] && item.quiz[1].type === "mc") types.push("orig_q2");
      if (item.beforeAfter && item.beforeAfter.before && distractors.length >= 2) types.push("upgrade_match");
      if (hasWordUp) types.push("word_upgrade_pick");
      if (item.quiz && item.quiz[0] && item.quiz[0].type === "mc") types.push("orig_q1");
    } else if (mode === "craft") {
      if (item.quiz && item.quiz[0] && item.quiz[0].type === "mc") types.push("orig_q1");
      if (item.quiz && item.quiz[1] && item.quiz[1].type === "mc") types.push("orig_q2");
      if (item.beforeAfter && item.beforeAfter.before && distractors.length >= 2) types.push("upgrade_match");
    } else {
      if (item.quiz && item.quiz[0] && item.quiz[0].type === "mc") types.push("orig_q1");
      if (item.quiz && item.quiz[1] && item.quiz[1].type === "mc") types.push("orig_q2");
      if (hasWordUp) types.push("word_upgrade_pick");
      if (hasColloc && distractors.length >= 2) types.push("colloc_match");
      if (item.beforeAfter && item.beforeAfter.before && distractors.length >= 2) types.push("upgrade_match");
      if (distractors.length >= 2) types.push("meaning_pick");
    }

    var chosen = types.length ? types[Math.floor(Math.random() * types.length)] : "meaning_pick";

    if (chosen === "orig_q1" && item.quiz && item.quiz[0] && item.quiz[0].type === "mc") {
      var q1 = item.quiz[0];
      return { item: item, tag: q1.label || "Key Skill", prompt: q1.question, options: q1.options.slice(), answer: q1.answer, explain: q1.explain };
    }
    if (chosen === "orig_q2" && item.quiz && item.quiz[1] && item.quiz[1].type === "mc") {
      var q2 = item.quiz[1];
      return { item: item, tag: q2.label || "Chinglish Spotter", prompt: q2.question, options: q2.options.slice(), answer: q2.answer, explain: q2.explain };
    }
    if (chosen === "word_upgrade_pick" && hasWordUp) {
      var optsAll = EWF.shuffleArr(item.wordUpgrade.options);
      var target = optsAll[0];
      var others = optsAll.slice(1, 3);
      var optsRaw = EWF.shuffleArr([
        { t: target.word, ok: true },
        { t: others[0].word, ok: false },
        { t: others[1].word, ok: false }
      ]);
      return {
        item: item,
        tag: "🪄 Vivid Word Match",
        prompt: "To upgrade \"" + item.wordUpgrade.plain + "\" for: \"" + target.mood + "\", which word fits best?",
        options: optsRaw.map(function (o) { return o.t; }),
        answer: optsRaw.findIndex(function (o) { return o.ok; }),
        explain: "Example: " + target.sample
      };
    }
    if (chosen === "upgrade_match" && item.beforeAfter && item.beforeAfter.before && distractors.length >= 2) {
      var upOpts = EWF.shuffleArr([
        { t: item.title, ok: true },
        { t: distractors[0].title, ok: false },
        { t: distractors[1].title, ok: false }
      ]);
      return {
        item: item,
        tag: "✍️ Upgrade Match",
        prompt: "Which writing magic best upgrades: \"" + item.beforeAfter.before + "\"?",
        options: upOpts.map(function (o) { return o.t; }),
        answer: upOpts.findIndex(function (o) { return o.ok; }),
        explain: "Top-Mark Upgrade: " + item.beforeAfter.after
      };
    }

    var mOpts = EWF.shuffleArr(
      [{ t: item.title, ok: true }].concat(distractors.map(function (d) { return { t: d.title, ok: false }; }))
    );
    return {
      item: item,
      tag: "🔎 Quick Skill Check",
      prompt: "Which lesson teaches this golden rule: \"" + (item.coreRule || item.meaning) + "\"?",
      options: mOpts.map(function (o) { return o.t; }),
      answer: mOpts.findIndex(function (o) { return o.ok; }),
      explain: "That's \"" + item.title + "\"!"
    };
  }

  function startQuizChallenge(mode, modeName) {
    EWF.stopSpeech();
    var all = EWF.getAllItems();
    var pool = all.slice();

    if (mode === "craft") {
      pool = all.filter(function (it) {
        return it.module === "mod3" || it.module === "mod4" || it.module === "mod5";
      });
    } else if (mode === "custom") {
      var sc = st.qz.customScope || "ALL";
      if (sc.indexOf("mod:") === 0) {
        var mk = sc.slice(4);
        pool = pool.filter(function (it) { return it.module === mk; });
      } else if (sc.indexOf("theme:") === 0) {
        var tk = sc.slice(6);
        pool = pool.filter(function (it) { return (it.themes || []).indexOf(tk) >= 0; });
      } else if (sc.indexOf("er:") === 0) {
        var ek = sc.slice(3);
        pool = pool.filter(function (it) { return (it.erTags || []).indexOf(ek) >= 0; });
      }
      if (st.qz.customGrade > 0) {
        pool = pool.filter(function (it) { return Number(it.grade) === st.qz.customGrade; });
      }
    }

    if (!pool.length) {
      EWF.showToast("No lessons match that filter yet — try selecting 'All'!");
      return;
    }

    var count = mode === "custom" ? st.qz.customCount : Math.min(8, pool.length);
    if (mode === "smart") {
      pool.sort(function (a, b) { return EWF.getMemoryWeight(b) - EWF.getMemoryWeight(a); });
    } else {
      pool.sort(function (a, b) {
        return (EWF.getMemoryWeight(b) * 0.6 + Math.random() * 60) - (EWF.getMemoryWeight(a) * 0.6 + Math.random() * 60);
      });
    }

    var chosen = pool.slice(0, Math.min(count, pool.length));
    st.qz.screen = "play";
    st.qz.modeKey = mode;
    st.qz.modeName = modeName;
    st.qz.questions = chosen.map(function (it) { return buildDynamicQuestion(it, mode); });
    st.qz.idx = 0;
    st.qz.score = 0;
    st.qz.combo = 0;
    st.qz.maxCombo = 0;
    st.qz.pointsEarned = 0;
    st.qz.answered = false;
    st.qz.pickedOpt = -1;
    st.qz.wrongItems = [];
    st.qz.rightItems = [];
    EWF.renderAll();
  }

  function renderQuizStage() {
    var stage = document.getElementById("fullStage");
    var qz = st.qz;
    var who = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";

    if (qz.screen === "hub") {
      var all = EWF.getAllItems();
      var hiCount = all.filter(function (it) { return EWF.getMemoryBucket(it) === 2; }).length;
      var craftCount = all.filter(function (it) { return it.module === "mod3" || it.module === "mod4" || it.module === "mod5"; }).length;

      stage.innerHTML =
        renderPointsBanner() +
        '<section class="card">' +
          '<h2 style="font-size:23px;font-weight:900;margin-bottom:4px;">🎯 Quiz Arena · Smart Spaced Repetition</h2>' +
          '<p style="font-size:14.5px;font-weight:700;color:var(--muted);margin-bottom:14px;">' +
            "We automatically remember which skills you missed or haven't mastered yet! Earn <b>+10 pts</b> per correct answer and <b>+5 streak bonus</b> from 3 in a row!" +
          "</p>" +
          '<div class="qz-mode-grid">' +
            '<button type="button" class="qz-mode-card rec" data-start-mode="smart" data-mode-name="Smart Weakness Trainer">' +
              '<div class="qz-mode-head"><span>🎯 Smart Weakness Trainer</span><span class="qz-mode-badge">Best</span></div>' +
              '<div class="qz-mode-desc">Prioritises 🔴 Urgent &amp; 🟡 Practising skills across all 5 units so tricky rules stick fast!</div>' +
              '<div class="qz-mode-foot">Urgent review: ' + hiCount + " lessons · Up to 8 questions</div>" +
            "</button>" +
            '<button type="button" class="qz-mode-card write" data-start-mode="writing" data-mode-name="Upgrade & Chinglish Spotter">' +
              '<div class="qz-mode-head"><span>✍️ Upgrade &amp; Chinglish Spotter</span><span class="qz-mode-badge">Exam Boost</span></div>' +
              '<div class="qz-mode-desc">Practise upgrading plain sentences, choosing vivid words and catching HK Chinglish traps!</div>' +
              '<div class="qz-mode-foot">All 5 units · Up to 8 questions</div>' +
            "</button>" +
            '<button type="button" class="qz-mode-card fun" data-start-mode="craft" data-mode-name="Structures, Phrases & Punctuation">' +
              '<div class="qz-mode-head"><span>✨ Grammar &amp; Punctuation Blitz</span><span class="qz-mode-badge">High Marks</span></div>' +
              '<div class="qz-mode-desc">Focused drill on Logic Bridges, Natural Collocations and Dialogue Punctuation!</div>' +
              '<div class="qz-mode-foot">Pool: ' + craftCount + " lessons · Up to 8 questions</div>" +
            "</button>" +
          "</div>" +
          '<div class="qz-custom-bar">' +
            '<strong style="font-size:14.5px;">🌈 Custom Challenge:</strong>' +
            '<select id="qzScopeSel" class="qz-select">' +
              '<option value="ALL" ' + (qz.customScope === "ALL" ? "selected" : "") + ">All 5 Units (" + all.length + " lessons)</option>" +
              '<optgroup label="📚 By Unit">' +
                EWF.MODULES.map(function (m) {
                  return '<option value="mod:' + m.key + '" ' + (qz.customScope === "mod:" + m.key ? "selected" : "") + ">" + EWF.esc(m.name) + " (" + (EWF.DATA[m.key] || []).length + ")</option>";
                }).join("") +
              "</optgroup>" +
              '<optgroup label="🎒 By HK Exam Theme">' +
                EWF.THEMES.filter(function (t) { return t.key !== "ALL"; }).map(function (t) {
                  return '<option value="theme:' + EWF.esc(t.key) + '" ' + (qz.customScope === "theme:" + t.key ? "selected" : "") + ">" + EWF.esc(t.label) + "</option>";
                }).join("") +
              "</optgroup>" +
              '<optgroup label="🚑 By Chinglish ER">' +
                EWF.ER_TAGS.filter(function (e) { return e.key !== "ALL"; }).map(function (e) {
                  return '<option value="er:' + EWF.esc(e.key) + '" ' + (qz.customScope === "er:" + e.key ? "selected" : "") + ">" + EWF.esc(e.label) + "</option>";
                }).join("") +
              "</optgroup>" +
            "</select>" +
            '<select id="qzGradeSel" class="qz-select">' +
              EWF.GRADES.map(function (g) {
                return '<option value="' + g.num + '" ' + (qz.customGrade === g.num ? "selected" : "") + ">" + (g.num === 0 ? "All Grades" : g.label) + "</option>";
              }).join("") +
            "</select>" +
            '<select id="qzCountSel" class="qz-select">' +
              '<option value="5" ' + (qz.customCount === 5 ? "selected" : "") + ">5 Qs</option>" +
              '<option value="8" ' + (qz.customCount === 8 ? "selected" : "") + ">8 Qs</option>" +
              '<option value="10" ' + (qz.customCount === 10 ? "selected" : "") + ">10 Qs</option>" +
            "</select>" +
            '<button type="button" class="tool-btn yellow" id="qzCustomStartBtn">🚀 Start Custom Quiz</button>' +
          "</div>" +
        "</section>";

      var giftBtn = document.getElementById("bannerGiftBtn");
      if (giftBtn) giftBtn.addEventListener("click", unboxNewSticker);
      stage.querySelectorAll("[data-start-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () { startQuizChallenge(btn.dataset.startMode, btn.dataset.modeName); });
      });
      document.getElementById("qzScopeSel").addEventListener("change", function (e) { st.qz.customScope = e.target.value; });
      document.getElementById("qzGradeSel").addEventListener("change", function (e) { st.qz.customGrade = Number(e.target.value); });
      document.getElementById("qzCountSel").addEventListener("change", function (e) { st.qz.customCount = Number(e.target.value); });
      document.getElementById("qzCustomStartBtn").addEventListener("click", function () { startQuizChallenge("custom", "Custom Challenge"); });
      return;
    }

    if (qz.screen === "play") {
      var cur = qz.questions[qz.idx];
      var mod = EWF.getModuleMeta(cur.item.module);
      EWF.applyThemeForItem(cur.item);
      var pct = Math.round(((qz.idx + (qz.answered ? 1 : 0)) / qz.questions.length) * 100);
      var letters = ["A", "B", "C", "D"];
      var isRight = qz.pickedOpt === cur.answer;
      var fbMsg = isRight
        ? ("Well done" + who + "! " + (cur.explain || ""))
        : ("The correct answer is " + cur.options[cur.answer] + ". " + (cur.explain || ""));

      stage.innerHTML =
        '<section class="card">' +
          '<div class="qz-hud">' +
            '<div class="badge-group">' +
              '<button type="button" class="btn-tts-sm" id="qzQuitBtn">← Quiz Hub</button>' +
              '<span class="tag-pill">' + EWF.esc(qz.modeName) + "</span>" +
              '<span class="grade-pill">Q ' + (qz.idx + 1) + " / " + qz.questions.length + "</span>" +
              '<span class="grade-pill" style="background:' + mod.soft + ';">' + EWF.esc(mod.short) + " · P" + cur.item.grade + "</span>" +
            "</div>" +
            '<div class="badge-group">' +
              (qz.combo >= 2 ? '<span class="combo-badge">🔥 Streak ×' + qz.combo + "</span>" : "") +
              '<span class="grade-pill" style="background:#fff9db;">⚡ +' + qz.pointsEarned + " pts</span>" +
            "</div>" +
          "</div>" +
          '<div class="pbar-track" style="height:12px;margin-bottom:14px;"><div class="pbar-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="qz-question-box">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
              '<span class="q-pill">' + EWF.esc(cur.tag) + "</span>" +
              EWF.ttsBtnSm(cur.prompt, "qz-q-uk", "🔊 Read Question") +
            "</div>" +
            '<div class="qz-prompt-text">' + EWF.esc(cur.prompt) + "</div>" +
          "</div>" +
          '<div class="options-list">' +
            cur.options.map(function (opt, oi) {
              var cls = "";
              if (qz.answered) {
                if (oi === cur.answer) cls = "correct";
                else if (oi === qz.pickedOpt) cls = "wrong";
              }
              return (
                '<div class="opt-row">' +
                  '<button type="button" class="opt-btn ' + cls + '" data-qz-opt="' + oi + '" ' + (qz.answered ? "disabled" : "") + ">" +
                    '<span class="opt-letter">' + (letters[oi] || (oi + 1)) + "</span>" +
                    "<span>" + EWF.esc(opt) + "</span>" +
                  "</button>" +
                  '<div class="opt-tts-col">' + EWF.ttsMini(opt, "qz-opt-" + oi) + "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          (qz.answered ? (
            '<div class="q-feedback show ' + (isRight ? "ok" : "no") + '">' +
              '<div class="text-with-tts">' +
                '<span class="twt-body">' +
                  (isRight
                    ? ("✅ Brilliant" + EWF.esc(who) + "! " + (qz.combo >= 3 ? "(+5 Streak Bonus!) " : "") + EWF.esc(cur.explain || ""))
                    : ("💡 Correct answer: \"" + EWF.esc(cur.options[cur.answer]) + "\". " + EWF.esc(cur.explain || "") + " (Marked 🔴 Urgent for next practice!)")) +
                "</span>" +
                EWF.ttsMini(fbMsg, "qz-fb") +
              "</div>" +
            "</div>" +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:14px;">' +
              '<button type="button" class="fav-btn ' + (EWF.isFav(cur.item.id) ? "saved" : "") + '" id="qzFavCurBtn">' +
                (EWF.isFav(cur.item.id) ? "⭐ Saved in Vault" : "☆ Save to Vault") +
              "</button>" +
              '<button type="button" class="tool-btn yellow" id="qzNextBtn" style="padding:10px 24px;font-size:15.5px;">' +
                (qz.idx + 1 < qz.questions.length ? "Next Question →" : "🎉 See My Results!") +
              "</button>" +
            "</div>"
          ) : "") +
        "</section>";

      document.getElementById("qzQuitBtn").addEventListener("click", function () {
        EWF.stopSpeech();
        st.qz.screen = "hub";
        EWF.renderAll();
      });

      stage.querySelectorAll("[data-qz-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (st.qz.answered) return;
          var oi = Number(btn.dataset.qzOpt);
          st.qz.answered = true;
          st.qz.pickedOpt = oi;
          var ok = oi === cur.answer;
          EWF.recordMemoryResult(cur.item.id, ok);
          if (ok) {
            st.qz.score += 1;
            st.qz.combo += 1;
            if (st.qz.combo > st.qz.maxCombo) st.qz.maxCombo = st.qz.combo;
            var rec = EWF.getPlayerRecord(st.playerName);
            if (st.qz.maxCombo > rec.bestCombo) rec.bestCombo = st.qz.maxCombo;
            var gain = 10 + (st.qz.combo >= 3 ? 5 : 0);
            st.qz.pointsEarned += gain;
            st.qz.rightItems.push(cur.item);
            EWF.addPoints(gain, "");
          } else {
            st.qz.combo = 0;
            st.qz.wrongItems.push(cur.item);
          }
          renderQuizStage();
        });
      });

      var favBtn = document.getElementById("qzFavCurBtn");
      if (favBtn) {
        favBtn.addEventListener("click", function () {
          EWF.toggleFav(cur.item.id);
          EWF.renderHeader();
          renderQuizStage();
        });
      }

      var nextBtn = document.getElementById("qzNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          EWF.stopSpeech();
          if (st.qz.idx + 1 < st.qz.questions.length) {
            st.qz.idx += 1;
            st.qz.answered = false;
            st.qz.pickedOpt = -1;
            renderQuizStage();
          } else {
            var rec = EWF.getPlayerRecord(st.playerName);
            rec.quizRounds = (rec.quizRounds || 0) + 1;
            EWF.saveStore();
            st.qz.screen = "done";
            if (st.qz.score >= Math.ceil(st.qz.questions.length * 0.7)) EWF.launchConfetti(38);
            EWF.renderAll();
          }
        });
      }
      return;
    }

    /* Done Summary Screen */
    var total = qz.questions.length || 1;
    var acc = Math.round((qz.score / total) * 100);
    var headline = acc === 100
      ? ("🏆 Perfect Score" + who + "! Top-Mark Champion!")
      : (acc >= 75 ? ("🌟 Fantastic Work" + who + "!") : ("💪 Great Effort" + who + "! Mistakes help us grow!"));

    stage.innerHTML =
      renderPointsBanner() +
      '<section class="card qz-summary-hero">' +
        '<div style="font-size:24px;font-weight:900;">' + EWF.esc(headline) + "</div>" +
        '<div class="qz-big-score">' + qz.score + " / " + total + "</div>" +
        '<div class="badge-group" style="justify-content:center;margin:10px 0 14px;">' +
          '<span class="grade-pill" style="background:#e8fbf0;">🎯 Accuracy ' + acc + "%</span>" +
          '<span class="grade-pill" style="background:#fff3bf;">🔥 Best Streak ' + qz.maxCombo + "</span>" +
          '<span class="grade-pill" style="background:#e3fafc;">⚡ +' + qz.pointsEarned + " pts</span>" +
        "</div>" +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">' +
          (EWF.getPendingGifts(EWF.getPlayerRecord(st.playerName)) > 0
            ? '<button type="button" class="tool-btn pink" id="doneGiftBtn">🎁 Open Mystery Box Now!</button>'
            : "") +
          '<button type="button" class="tool-btn yellow" id="doneAgainBtn">🔁 Play Again (' + EWF.esc(qz.modeName || "Smart") + ")</button>" +
          '<button type="button" class="tool-btn" id="doneHubBtn">📋 Quiz Hub</button>' +
        "</div>" +
        (qz.wrongItems.length ? (
          '<div style="text-align:left;margin-top:16px;padding-top:14px;border-top:2px dashed #dcd6e8;">' +
            '<h3 style="font-size:17px;font-weight:900;color:var(--red);margin-bottom:6px;">📌 Quick Review (Prioritised in your next quiz!)</h3>' +
            qz.wrongItems.map(function (it) {
              var m = EWF.getModuleMeta(it.module);
              return (
                '<div class="qz-review-item">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
                    '<div><span class="tag-pill" style="background:' + m.color + ';font-size:11.5px;">' + EWF.esc(m.short) + '</span> <strong style="font-size:16.5px;margin-left:5px;">' + EWF.esc(it.icon || m.icon) + " " + EWF.esc(it.title) + "</strong></div>" +
                    '<div style="display:flex;gap:6px;">' +
                      '<button type="button" class="btn-tts-sm" data-rev-fav="' + EWF.esc(it.id) + '">' + (EWF.isFav(it.id) ? "⭐ Saved" : "☆ Save") + "</button>" +
                      '<button type="button" class="btn-tts-sm" data-rev-jump="' + EWF.esc(it.id) + '">Review Lesson →</button>' +
                    "</div>" +
                  "</div>" +
                  '<div class="text-with-tts" style="font-size:14px;font-weight:700;color:#495057;margin-top:5px;">' +
                    '<span class="twt-body">💡 ' + EWF.esc(it.coreRule || it.meaning) + "</span>" +
                    EWF.ttsMini((it.speakTitle || it.title) + ". " + (it.coreRule || it.meaning), "qz-rev-" + it.id) +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>"
        ) : (
          '<div style="background:var(--green-soft);border:2px solid var(--green);border-radius:14px;padding:12px;font-weight:800;color:#156d3b;">' +
            "🎉 Zero mistakes! Your English writing power just levelled up!" +
          "</div>"
        )) +
      "</section>";

    var g1 = document.getElementById("bannerGiftBtn");
    var g2 = document.getElementById("doneGiftBtn");
    if (g1) g1.addEventListener("click", unboxNewSticker);
    if (g2) g2.addEventListener("click", unboxNewSticker);
    document.getElementById("doneAgainBtn").addEventListener("click", function () {
      startQuizChallenge(qz.modeKey || "smart", qz.modeName || "Smart Weakness Trainer");
    });
    document.getElementById("doneHubBtn").addEventListener("click", function () {
      st.qz.screen = "hub";
      renderQuizStage();
    });
    stage.querySelectorAll("[data-rev-fav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.toggleFav(btn.dataset.revFav);
        EWF.renderHeader();
        renderQuizStage();
      });
    });
    stage.querySelectorAll("[data-rev-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () { EWF.jumpToStudyItem(btn.dataset.revJump); });
    });
  }

  /* Kids Mode Grade-Scoped Quiz Wrapper */
  function startKidGradeQuiz(count) {
    EWF.stopSpeech();
    var pool = EWF.getKidItems(null);
    if (!pool.length) {
      EWF.showToast("No lessons available for this grade yet!");
      return;
    }
    pool.sort(function (a, b) { return EWF.getMemoryWeight(b) - EWF.getMemoryWeight(a); });
    var chosen = pool.slice(0, Math.min(count || 5, pool.length));
    st.qz.screen = "play";
    st.qz.modeKey = "kid";
    st.qz.modeName = EWF.getGradeLabel(st.kidGrade) + " Quick Quiz";
    st.qz.questions = chosen.map(function (it) { return buildDynamicQuestion(it, "smart"); });
    st.qz.idx = 0;
    st.qz.score = 0;
    st.qz.combo = 0;
    st.qz.maxCombo = 0;
    st.qz.pointsEarned = 0;
    st.qz.answered = false;
    st.qz.pickedOpt = -1;
    st.qz.wrongItems = [];
    st.qz.rightItems = [];
    EWF.renderAll();
    if (st.qz.questions[0]) EWF.autoSpeakKid(st.qz.questions[0].prompt, "kid-qz-prompt");
  }

  function renderKidQuizWrapper(shell) {
    var qz = st.qz;
    var who = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";

    if (qz.screen === "hub") {
      var allG = EWF.getKidItems(null);
      var rec = EWF.getPlayerRecord(st.playerName);
      shell.innerHTML =
        EWF.renderKidTopbar() +
        '<section class="kid-stage-card" style="text-align:center;align-items:center;">' +
          '<button type="button" class="tool-btn" id="kidQzBackHome" style="align-self:flex-start;">← Home</button>' +
          '<div style="width:100px;height:100px;">' + EWF.renderOwlSVG() + "</div>" +
          '<h2 style="font-size:25px;font-weight:900;">🎯 ' + EWF.getGradeLabel(st.kidGrade) + " Quick Quiz Arena</h2>" +
          '<p style="font-size:15.5px;font-weight:700;color:var(--muted);max-width:470px;">' +
            "Fun questions picked from your " + EWF.getGradeLabel(st.kidGrade) + " pool (" + allG.length + " lessons). Earn points to open Mystery Sticker Boxes!" +
          "</p>" +
          '<button type="button" class="kid-big-cta" id="kidStartQz5Btn" style="max-width:420px;">🚀 Play 5-Question Quest!</button>' +
          '<button type="button" class="kid-quick-btn" id="kidStartQz8Btn" style="max-width:420px;width:100%;">🌟 Play 8-Question Adventure</button>' +
          '<div style="font-size:13.5px;font-weight:800;color:var(--muted);">⚡ Your Points: ' + (rec.points || 0) + " · 🔥 Best Streak: " + (rec.bestCombo || 0) + "</div>" +
        "</section>";

      EWF.bindKidTopbarEvents(shell);
      shell.querySelector("#kidQzBackHome").addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidScreen = "home";
        EWF.renderAll();
      });
      shell.querySelector("#kidStartQz5Btn").addEventListener("click", function () { startKidGradeQuiz(5); });
      shell.querySelector("#kidStartQz8Btn").addEventListener("click", function () { startKidGradeQuiz(8); });
      return;
    }

    if (qz.screen === "play") {
      var cur = qz.questions[qz.idx];
      var mod = EWF.getModuleMeta(cur.item.module);
      EWF.applyThemeForItem(cur.item);
      var letters = ["A", "B", "C", "D"];
      var pct = Math.round(((qz.idx + (qz.answered ? 1 : 0)) / qz.questions.length) * 100);
      var isRight = qz.pickedOpt === cur.answer;
      var fbText = isRight
        ? ("Awesome" + who + "! " + (cur.explain || ""))
        : ("So close! The correct answer is \"" + cur.options[cur.answer] + "\". " + (cur.explain || ""));

      shell.innerHTML =
        EWF.renderKidTopbar() +
        '<section class="kid-stage-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="tool-btn" id="kidQzQuitBtn">← Home</button>' +
            '<span class="tag-pill" style="font-size:13.5px;">Q ' + (qz.idx + 1) + " / " + qz.questions.length + " · " + EWF.esc(mod.kidName) + "</span>" +
            (qz.combo >= 2
              ? '<span class="combo-badge">🔥 Streak ×' + qz.combo + "</span>"
              : '<span class="grade-pill">⚡ +' + qz.pointsEarned + " pts</span>") +
          "</div>" +
          '<div class="pbar-track" style="height:12px;margin:0;"><div class="pbar-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="kid-q-prompt-card">' +
            '<div class="kid-q-prompt">' + EWF.esc(cur.prompt) + "</div>" +
            EWF.ttsCircle(cur.prompt, "kid-qz-prompt") +
          "</div>" +
          '<div class="options-list" style="gap:10px;">' +
            cur.options.map(function (opt, oi) {
              var cls = "";
              if (qz.answered) {
                if (oi === cur.answer) cls = "correct";
                else if (oi === qz.pickedOpt) cls = "wrong";
              }
              return (
                '<div class="kid-opt-row">' +
                  '<button type="button" class="kid-opt-btn ' + cls + '" data-kqz-opt="' + oi + '" ' + (qz.answered ? "disabled" : "") + ">" +
                    '<span class="opt-letter">' + (letters[oi] || (oi + 1)) + "</span>" +
                    "<span>" + EWF.esc(opt) + "</span>" +
                  "</button>" +
                  EWF.ttsCircle(opt, "kid-qz-opt-" + oi) +
                "</div>"
              );
            }).join("") +
          "</div>" +
          (qz.answered ? (
            '<div class="kid-fb-box ' + (isRight ? "ok" : "try") + '">' +
              '<div style="flex:1;min-width:0;">' + (isRight ? "🎉 " : "🦉 ") + EWF.esc(fbText) + "</div>" +
              EWF.ttsCircle(fbText, "kid-qz-fb") +
            "</div>" +
            '<button type="button" class="kid-big-cta green" id="kidQzNextBtn">' +
              (qz.idx + 1 < qz.questions.length ? "Next Question ➡️" : "🎉 See My Score!") +
            "</button>"
          ) : "") +
        "</section>";

      EWF.bindKidTopbarEvents(shell);
      shell.querySelector("#kidQzQuitBtn").addEventListener("click", function () {
        EWF.stopSpeech();
        st.qz.screen = "hub";
        st.kidScreen = "home";
        EWF.renderAll();
      });

      shell.querySelectorAll("[data-kqz-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (st.qz.answered) return;
          var oi = Number(btn.dataset.kqzOpt);
          st.qz.answered = true;
          st.qz.pickedOpt = oi;
          var ok = oi === cur.answer;
          EWF.recordMemoryResult(cur.item.id, ok);
          if (ok) {
            st.qz.score += 1;
            st.qz.combo += 1;
            if (st.qz.combo > st.qz.maxCombo) st.qz.maxCombo = st.qz.combo;
            var rec = EWF.getPlayerRecord(st.playerName);
            if (st.qz.maxCombo > rec.bestCombo) rec.bestCombo = st.qz.maxCombo;
            var gain = 10 + (st.qz.combo >= 3 ? 5 : 0);
            st.qz.pointsEarned += gain;
            EWF.addPoints(gain, "");
          } else {
            st.qz.combo = 0;
            st.qz.wrongItems.push(cur.item);
          }
          EWF.renderAll();
          var speakFb = ok ? ("Awesome" + who + "! " + (cur.explain || "")) : ("So close! The answer is " + cur.options[cur.answer]);
          EWF.autoSpeakKid(speakFb, "kid-qz-fb");
        });
      });

      var nextBtn = shell.querySelector("#kidQzNextBtn");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          EWF.stopSpeech();
          if (st.qz.idx + 1 < st.qz.questions.length) {
            st.qz.idx += 1;
            st.qz.answered = false;
            st.qz.pickedOpt = -1;
            EWF.renderAll();
            EWF.autoSpeakKid(st.qz.questions[st.qz.idx].prompt, "kid-qz-prompt");
          } else {
            var rec = EWF.getPlayerRecord(st.playerName);
            rec.quizRounds = (rec.quizRounds || 0) + 1;
            EWF.saveStore();
            st.qz.screen = "done";
            EWF.launchConfetti(38);
            EWF.renderAll();
          }
        });
      }
      return;
    }

    var total = qz.questions.length || 1;
    var gifts = EWF.getPendingGifts(EWF.getPlayerRecord(st.playerName));
    shell.innerHTML =
      EWF.renderKidTopbar() +
      '<section class="party-box">' +
        '<div style="font-size:52px;">🏆</div>' +
        '<h2 style="font-size:26px;font-weight:900;">Quest Complete' + EWF.esc(who) + "! Score: " + qz.score + " / " + total + "</h2>" +
        '<div style="font-size:17px;font-weight:800;color:#0b7285;">⚡ You earned +' + qz.pointsEarned + " Magic Points!</div>" +
        (gifts > 0 ? '<button type="button" class="kid-big-cta pink" id="kidQzDoneGift" style="max-width:420px;">🎁 Open Mystery Box (' + gifts + " left)</button>" : "") +
        '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;width:100%;max-width:460px;">' +
          '<button type="button" class="kid-big-cta" id="kidQzAgainBtn" style="flex:1;min-width:190px;">🔁 Play Again!</button>' +
          '<button type="button" class="kid-quick-btn" id="kidQzHomeBtn">🏠 Home</button>' +
        "</div>" +
      "</section>";

    EWF.bindKidTopbarEvents(shell);
    var dg = shell.querySelector("#kidQzDoneGift");
    if (dg) dg.addEventListener("click", unboxNewSticker);
    shell.querySelector("#kidQzAgainBtn").addEventListener("click", function () { startKidGradeQuiz(total); });
    shell.querySelector("#kidQzHomeBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.qz.screen = "hub";
      st.kidScreen = "home";
      EWF.renderAll();
    });
  }

  /* =========================================================================
     4. UPGRADED WRITING VAULT (FILTER + FLIP FLASHCARDS + PNG EXPORT)
     ========================================================================= */
  function openArenaFavModal() {
    var favIds = EWF.getPlayerRecord(st.playerName).favs || [];
    var allFavs = favIds.map(EWF.findItemById).filter(Boolean);
    var filtered = allFavs;

    if (st.favFilter && st.favFilter !== "ALL") {
      if (st.favFilter.indexOf("theme:") === 0) {
        var tk = st.favFilter.slice(6);
        filtered = allFavs.filter(function (it) { return (it.themes || []).indexOf(tk) >= 0; });
      } else if (st.favFilter.indexOf("er:") === 0) {
        var ek = st.favFilter.slice(3);
        filtered = allFavs.filter(function (it) { return (it.erTags || []).indexOf(ek) >= 0; });
      }
    }

    var box = document.getElementById("favContent");
    var filterPills = [{ key: "ALL", label: "✨ All Saved" }]
      .concat(EWF.THEMES.filter(function (t) { return t.key !== "ALL"; }).map(function (t) { return { key: "theme:" + t.key, label: t.label }; }))
      .concat(EWF.ER_TAGS.filter(function (e) { return e.key !== "ALL"; }).map(function (e) { return { key: "er:" + e.key, label: e.label }; }));

    var topBar =
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
        '<span style="font-size:13.5px;font-weight:800;color:var(--muted);">Saved ' + allFavs.length + " writing gems</span>" +
        '<button type="button" class="tool-btn ' + (st.favFlipMode ? "yellow" : "") + '" id="favFlipToggleBtn">' +
          (st.favFlipMode ? "🃏 Flip Flashcards: ON (Tap card)" : "🃏 Switch to Flip Flashcards") +
        "</button>" +
      "</div>" +
      '<div class="fav-filter-row">' +
        filterPills.map(function (fp) {
          var activeStyle = st.favFilter === fp.key ? "background:var(--ink);color:var(--yellow);" : "";
          return '<button type="button" class="wtag-btn" data-fav-filter="' + EWF.esc(fp.key) + '" style="' + activeStyle + '">' + EWF.esc(fp.label) + "</button>";
        }).join("") +
      "</div>";

    if (!allFavs.length) {
      box.innerHTML = topBar + '<div class="empty-box" style="padding:26px 10px;">Your Writing Vault is empty!<br/>Tap "☆ Save to Vault" on any lesson to collect your favourite words &amp; structures, practise with Flip Flashcards, and export PNG Study Cards!</div>';
    } else if (!filtered.length) {
      box.innerHTML = topBar + '<div class="empty-box" style="padding:24px 10px;">No saved lessons match this tag yet. Tap "✨ All Saved" to view everything.</div>';
    } else {
      box.innerHTML = topBar + filtered.map(function (it, idx) {
        var m = EWF.getModuleMeta(it.module);
        var flipped = Boolean(st.favFlippedIds[it.id]);
        if (st.favFlipMode) {
          return (
            '<div class="flip-card-wrap ' + (flipped ? "flipped" : "") + '" data-flip-id="' + EWF.esc(it.id) + '">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
                '<span class="tag-pill" style="background:' + m.color + ';font-size:11.5px;">' + EWF.esc(m.short) + " · P" + it.grade + "</span>" +
                '<span style="font-size:12px;font-weight:800;color:var(--muted);">' + (flipped ? "💡 Back (Tap to flip)" : "🃏 Front (Test yourself, tap to flip!)") + "</span>" +
              "</div>" +
              (!flipped ? (
                '<div style="text-align:center;padding:12px 6px;">' +
                  '<div style="font-size:22px;font-weight:900;">' + EWF.esc(it.icon || m.icon) + " " + EWF.esc(it.title) + "</div>" +
                  (it.preview ? '<div style="font-size:14px;color:' + m.color + ';font-weight:800;margin-top:4px;">' + EWF.esc(it.preview) + "</div>" : "") +
                  (it.formula ? '<div style="font-size:12.5px;color:var(--muted);font-weight:700;margin-top:4px;">✨ ' + EWF.esc(it.formula) + "</div>" : "") +
                  '<div style="margin-top:9px;">' + EWF.ttsBtnSm((it.speakTitle || it.title) + (it.formula ? ". " + it.formula : ""), "fav-ff-" + idx, "🔊 Listen") + "</div>" +
                "</div>"
              ) : (
                '<div style="font-size:14.5px;font-weight:800;margin-bottom:6px;">💡 ' + EWF.esc(it.coreRule || it.meaning) + "</div>" +
                '<div style="font-size:14px;background:#fff9db;padding:8px 10px;border-radius:10px;font-weight:800;margin-bottom:6px;">🌟 Upgrade: ' + EWF.esc(it.beforeAfter ? it.beforeAfter.after : "") + "</div>" +
                '<div class="text-with-tts" style="font-size:13px;font-weight:700;color:#156d3b;">' +
                  '<span class="twt-body">📝 ' + EWF.esc(it.beforeAfter ? it.beforeAfter.tip : "") + "</span>" +
                  EWF.ttsMini((it.coreRule || "") + ". " + (it.beforeAfter ? it.beforeAfter.after : ""), "fav-fb-" + idx) +
                "</div>"
              )) +
            "</div>"
          );
        }

        return (
          '<div class="flip-card-wrap" style="cursor:default;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
              '<div><span class="tag-pill" style="background:' + m.color + ';font-size:11px;">' + EWF.esc(m.short) + " · P" + it.grade + '</span> <strong style="font-size:16.5px;margin-left:5px;">' + EWF.esc(it.icon || m.icon) + " " + EWF.esc(it.title) + "</strong></div>" +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                EWF.ttsMini((it.speakTitle || it.title) + ". " + (it.beforeAfter ? it.beforeAfter.after : ""), "fav-norm-" + idx, "🔊") +
                '<button type="button" class="btn-tts-sm" data-fav-png="' + EWF.esc(it.id) + '">🖼️ PNG Card</button>' +
                '<button type="button" class="btn-tts-sm" data-fav-jump="' + EWF.esc(it.id) + '">Open →</button>' +
              "</div>" +
            "</div>" +
            '<div style="font-size:13.5px;font-weight:700;color:#495057;margin-bottom:5px;">💡 ' + EWF.esc(it.coreRule || it.meaning) + "</div>" +
            '<div style="font-size:13.5px;background:#fff9db;padding:7px 10px;border-radius:9px;font-weight:800;">🌟 ' + EWF.esc(it.beforeAfter ? it.beforeAfter.after : "") + "</div>" +
          "</div>"
        );
      }).join("");
    }

    var flipToggle = document.getElementById("favFlipToggleBtn");
    if (flipToggle) {
      flipToggle.addEventListener("click", function () {
        st.favFlipMode = !st.favFlipMode;
        st.favFlippedIds = {};
        openArenaFavModal();
      });
    }
    box.querySelectorAll("[data-fav-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        st.favFilter = btn.dataset.favFilter;
        openArenaFavModal();
      });
    });
    box.querySelectorAll("[data-flip-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.dataset.flipId;
        st.favFlippedIds[id] = !st.favFlippedIds[id];
        openArenaFavModal();
      });
    });
    box.querySelectorAll("[data-fav-png]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var it = EWF.findItemById(btn.dataset.favPng);
        if (it) {
          document.getElementById("favModal").classList.remove("open");
          openStudyCardPreview(it);
        }
      });
    });
    box.querySelectorAll("[data-fav-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () { EWF.jumpToStudyItem(btn.dataset.favJump); });
    });

    document.getElementById("favModal").classList.add("open");
  }

  /* =========================================================================
     5. HIGH-DPI 900x1140 CANVAS PNG STUDY CARD EXPORTER (WORD-BOUNDARY WRAP)
     ========================================================================= */
  function wrapEnglishText(ctx, text, maxWidth) {
    var paragraphs = String(text || "").split("\n");
    var lines = [];
    for (var p = 0; p < paragraphs.length; p++) {
      var words = paragraphs[p].trim().split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      var line = words[0];
      for (var i = 1; i < words.length; i++) {
        var test = line + " " + words[i];
        if (ctx.measureText(test).width > maxWidth) {
          lines.push(line);
          line = words[i];
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function generateStudyCardPNG(item) {
    var mod = EWF.getModuleMeta(item.module);
    var rec = EWF.getPlayerRecord(st.playerName);
    var buddy = EWF.findSticker(rec.buddy);
    var W = 900;
    var H = 1140;
    var c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    var ctx = c.getContext("2d");

    /* Dotted cream canvas */
    ctx.fillStyle = "#fdfbf2";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e5dec3";
    for (var x = 20; x < W; x += 28) {
      for (var y = 20; y < H; y += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* Main Card + Comic Shadow */
    ctx.fillStyle = "#241e33";
    drawRoundedRect(ctx, 48, 48, W - 84, H - 84, 34);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    drawRoundedRect(ctx, 38, 38, W - 84, H - 84, 34);
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#241e33";
    ctx.stroke();

    /* Header Strip */
    ctx.save();
    drawRoundedRect(ctx, 38, 38, W - 84, 118, 34);
    ctx.clip();
    ctx.fillStyle = mod.color;
    ctx.fillRect(38, 38, W - 84, 118);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(38, 156);
    ctx.lineTo(W - 46, 156);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#241e33";
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25px 'Nunito', 'Segoe UI', sans-serif";
    ctx.fillText("English Writing Magic Factory · " + mod.name, 74, 107);

    ctx.fillStyle = "#ffd84d";
    drawRoundedRect(ctx, W - 166, 72, 90, 48, 24);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#241e33";
    ctx.stroke();
    ctx.fillStyle = "#241e33";
    ctx.font = "900 24px 'Nunito', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("P" + item.grade, W - 121, 105);
    ctx.textAlign = "left";

    /* Hero Box */
    ctx.fillStyle = mod.soft;
    drawRoundedRect(ctx, 74, 184, W - 156, 184, 22);
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = mod.color;
    ctx.setLineDash([10, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#241e33";
    var heroLabel = (item.icon || mod.icon) + " " + item.title;
    var titleSize = heroLabel.length > 34 ? 28 : (heroLabel.length > 24 ? 34 : 40);
    ctx.font = "900 " + titleSize + "px 'Nunito', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    var heroLines = wrapEnglishText(ctx, heroLabel, W - 200);
    ctx.fillText(heroLines[0] || "", W / 2 - 4, heroLines.length > 1 ? 242 : 258);
    if (heroLines[1]) ctx.fillText(heroLines[1], W / 2 - 4, 282);

    var formulaText = item.formula ? ("✨ " + item.formula) : (item.preview || "");
    ctx.fillStyle = mod.color;
    ctx.font = "800 21px 'Nunito', 'Segoe UI', sans-serif";
    var subLines = wrapEnglishText(ctx, formulaText, W - 200);
    ctx.fillText(subLines[0] || "", W / 2 - 4, 326);
    if (subLines[1]) ctx.fillText(subLines[1], W / 2 - 4, 354);
    ctx.textAlign = "left";

    var cy = 398;

    /* Key Writing Rule */
    ctx.fillStyle = "#ffd84d";
    drawRoundedRect(ctx, 74, cy, 240, 42, 21);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#241e33";
    ctx.stroke();
    ctx.fillStyle = "#241e33";
    ctx.font = "900 21px 'Nunito', 'Segoe UI', sans-serif";
    ctx.fillText("💡 Key Writing Rule", 94, cy + 29);

    cy += 64;
    ctx.fillStyle = "#241e33";
    ctx.font = "700 23px 'Nunito', 'Segoe UI', sans-serif";
    var ruleLines = wrapEnglishText(ctx, item.coreRule || item.meaning || "", W - 168);
    ruleLines.slice(0, 3).forEach(function (line) {
      ctx.fillText(line, 78, cy);
      cy += 34;
    });

    cy += 16;

    /* Before / After Upgrade Box */
    var ba = item.beforeAfter || {};
    ctx.fillStyle = "#fff9db";
    drawRoundedRect(ctx, 74, cy, W - 156, 300, 22);
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#241e33";
    ctx.stroke();

    ctx.fillStyle = "#d9480f";
    ctx.font = "900 23px 'Nunito', 'Segoe UI', sans-serif";
    ctx.fillText("✨ Writing Upgrade (Plain → Top-Mark Version)", 100, cy + 42);

    ctx.fillStyle = "#645d75";
    ctx.font = "700 21px 'Nunito', 'Segoe UI', sans-serif";
    var by = cy + 82;
    wrapEnglishText(ctx, "Before: " + (ba.before || ""), W - 210).slice(0, 2).forEach(function (line) {
      ctx.fillText(line, 100, by);
      by += 31;
    });

    by += 14;
    ctx.fillStyle = "#241e33";
    ctx.font = "900 22.5px 'Nunito', 'Segoe UI', sans-serif";
    wrapEnglishText(ctx, "After: " + (ba.after || ""), W - 210).slice(0, 4).forEach(function (line) {
      ctx.fillText(line, 100, by);
      by += 34;
    });

    cy += 326;

    /* Exam Tip Box */
    ctx.fillStyle = "#e8fbf0";
    drawRoundedRect(ctx, 74, cy, W - 156, 114, 18);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#1b8a4b";
    ctx.stroke();
    ctx.fillStyle = "#156d3b";
    ctx.font = "800 20.5px 'Nunito', 'Segoe UI', sans-serif";
    var ty = cy + 40;
    wrapEnglishText(ctx, "📝 Exam Tip: " + (ba.tip || item.teacherTip || ""), W - 208).slice(0, 2).forEach(function (line) {
      ctx.fillText(line, 100, ty);
      ty += 33;
    });

    /* Footer */
    ctx.fillStyle = "#645d75";
    ctx.font = "800 19px 'Nunito', 'Segoe UI', sans-serif";
    var tags = (item.themes || []).slice(0, 2).map(function (t) { return "#" + t; })
      .concat((item.erTags || []).slice(0, 1).map(function (e) { return "#" + e; }));
    ctx.fillText(tags.join("  "), 78, H - 76);

    ctx.textAlign = "right";
    var hasBuddy = buddy && (rec.stickers || []).indexOf(buddy.id) >= 0;
    var ownerLabel = EWF.hasCustomName() ? (EWF.getFriendlyName() + "'s Study Card") : "My English Study Card";
    ctx.fillText((hasBuddy ? buddy.emoji + " " : "") + ownerLabel, W - 78, H - 76);
    ctx.textAlign = "left";

    return c.toDataURL("image/png");
  }

  function openStudyCardPreview(item) {
    var dataUrl = generateStudyCardPNG(item);
    var safeFile = String(item.title || "study-card").replace(/[^A-Za-z0-9_-]+/g, "-").slice(0, 40);
    document.getElementById("popTitle").textContent = "🖼️ Study Card: " + item.title;
    document.getElementById("popBody").innerHTML =
      '<p style="font-size:14px;font-weight:700;color:var(--muted);margin-bottom:8px;">' +
        "💡 <b>iPad Tip:</b> Press and hold the card below, then choose <b>Save to Photos</b>! On a computer, tap <b>Download PNG</b>." +
      "</p>" +
      '<img src="' + dataUrl + '" alt="Study Card for ' + EWF.esc(item.title) + '" class="png-preview-img" />' +
      '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
        '<a href="' + dataUrl + '" download="WritingCard-' + EWF.esc(safeFile) + '.png" class="tool-btn yellow" style="text-decoration:none;">⬇️ Download PNG Card</a>' +
        '<button type="button" class="tool-btn" id="closeCardPreviewBtn">Close</button>' +
      "</div>";

    document.getElementById("closeCardPreviewBtn").addEventListener("click", function () {
      document.getElementById("popModal").classList.remove("open");
    });
    document.getElementById("popModal").classList.add("open");
  }

  /* Export Stage 2 Arena API onto window.EWF */
  Object.assign(EWF, {
    unboxNewSticker: unboxNewSticker,
    renderStickersStage: renderStickersStage,
    renderKidStickersWrapper: renderKidStickersWrapper,
    renderQuizStage: renderQuizStage,
    renderKidQuizWrapper: renderKidQuizWrapper,
    openArenaFavModal: openArenaFavModal,
    generateStudyCardPNG: generateStudyCardPNG,
    openStudyCardPreview: openStudyCardPreview
  });
})();
