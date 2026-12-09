/* =========================================================================
   English Writing Magic Factory — Dual-Mode UI & Modals Engine
   (Stage 1D + Stage 2 Personalised Name Welcome & Profile Switcher)
   - Friendly First-Time "What's your name?" Welcome Modal + 1-Tap Name Edit
   - Kids Adventure Mode (Home, 5 Islands Map, 4-Step Storybook Lesson, Party)
   - Full Toolbox Mode (By Skill, Theme Bank, Chinglish ER, 5-Card Flow)
   - Parent & Teacher Toolbox (Math Lock, Grade Lock, Lock 100% English Mode)
   - Progress & UK English Voice Diagnostics Modal (with iPad Safari Guide)
   ========================================================================= */
(function () {
  "use strict";

  var EWF = (window.EWF = window.EWF || {});
  if (!EWF.MODULES || !EWF.state) return;

  var st = EWF.state;

  /* =========================================================================
     1. FILTERING, PROFILE & JUMP HELPERS
     ========================================================================= */
  function getCurrentItems() {
    var items = st.viewMode === "skill"
      ? (EWF.DATA[st.moduleKey] || []).slice()
      : EWF.getAllItems();

    if (st.viewMode === "theme" && st.themeKey !== "ALL") {
      items = items.filter(function (it) { return (it.themes || []).indexOf(st.themeKey) >= 0; });
    } else if (st.viewMode === "er" && st.erKey !== "ALL") {
      items = items.filter(function (it) { return (it.erTags || []).indexOf(st.erKey) >= 0; });
    }

    if (st.grade > 0) {
      items = items.filter(function (it) { return Number(it.grade) === st.grade; });
    }

    var q = String(st.search || "").trim().toLowerCase();
    if (q) {
      items = items.filter(function (it) {
        var blob = [
          it.title, it.preview, it.coreRule, it.meaning,
          it.grammarType, it.essaySlot, it.formula,
          (it.themes || []).join(" "),
          (it.erTags || []).join(" "),
          it.beforeAfter && it.beforeAfter.before,
          it.beforeAfter && it.beforeAfter.after,
          (it.examples || []).map(function (e) { return e.s; }).join(" ")
        ].join(" ").toLowerCase();
        return blob.indexOf(q) >= 0;
      });
    }
    return items;
  }

  function jumpToStudyItem(itemId) {
    var it = EWF.findItemById(itemId);
    if (!it) return;
    EWF.stopSpeech();
    closeAllModals();
    if (st.uiMode === "kid") {
      openKidLesson(it, true, false);
      return;
    }
    st.viewMode = "skill";
    st.moduleKey = it.module;
    st.grade = 0;
    st.search = "";
    var sInput = document.getElementById("searchInput");
    if (sInput) sInput.value = "";
    st.selectedId = it.id;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeAllModals() {
    ["parentModal", "rankModal", "favModal", "popModal"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove("open");
    });
  }

  function syncTopNameInput() {
    var el = document.getElementById("playerNameInput");
    if (el) el.value = EWF.hasCustomName() ? st.playerName : "";
  }

  function findThemeLabel(key) {
    var hit = EWF.THEMES.find(function (t) { return t.key === key; });
    return hit ? hit.label : key;
  }

  function findErLabel(key) {
    var hit = EWF.ER_TAGS.find(function (e) { return e.key === key; });
    return hit ? hit.label : key;
  }

  /* =========================================================================
     2. FRIENDLY WELCOME & NAME / SIBLING PROFILE MODAL
     ========================================================================= */
  function openNameModal(isWelcome) {
    EWF.stopSpeech();
    var savedNames = EWF.getSavedPlayerNames();
    var hasCurrent = EWF.hasCustomName();
    var curName = hasCurrent ? st.playerName : "";

    document.getElementById("popTitle").textContent = isWelcome
      ? "👋 Hi there! What's your name?"
      : "✏️ My Name & Profiles";

    document.getElementById("popBody").innerHTML =
      '<div style="text-align:center;padding:4px 0 8px;">' +
        '<div style="width:92px;height:96px;margin:0 auto 6px;">' + EWF.renderOwlSVG() + "</div>" +
        '<p style="font-size:15.5px;font-weight:800;color:var(--muted);margin-bottom:14px;">' +
          (isWelcome
            ? "Tell me your name so I can cheer you on and print it on your Study Cards!"
            : "Type your name below to rename your profile, or switch between family members!") +
        "</p>" +
        '<div style="display:flex;justify-content:center;margin-bottom:14px;">' +
          '<input type="text" id="welcomeNameInput" class="name-input" ' +
            'style="width:100%;max-width:340px;min-height:50px;font-size:18px;text-align:center;padding:10px 16px;" ' +
            'maxlength="16" placeholder="e.g. Chloe, Jayden, 朗朗..." value="' + EWF.esc(curName) + '" />' +
        "</div>" +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
          (hasCurrent
            ? (
                '<button type="button" class="tool-btn yellow" id="nameRenameBtn" style="min-height:48px;padding:10px 20px;font-size:15.5px;">✏️ Save New Name (Keep Progress)</button>' +
                '<button type="button" class="tool-btn" id="nameNewProfileBtn" style="min-height:48px;padding:10px 18px;font-size:14.5px;">➕ Start Fresh Profile</button>'
              )
            : (
                '<button type="button" class="kid-big-cta green" id="nameSaveStartBtn" style="max-width:300px;">🚀 Let\'s Go!</button>'
              )) +
        "</div>" +
        (savedNames.length ? (
          '<div style="margin-top:16px;padding-top:14px;border-top:2px dashed #dcd6e8;text-align:left;">' +
            '<div style="font-size:13.5px;font-weight:900;color:var(--muted);margin-bottom:8px;">👧👦 Switch Saved Profile:</div>' +
            '<div class="parent-choice-row">' +
              savedNames.map(function (nm) {
                var isCur = nm === st.playerName;
                var rec = EWF.getPlayerRecord(nm);
                var b = EWF.findSticker(rec.buddy);
                var ico = (b && rec.stickers.indexOf(b.id) >= 0) ? b.emoji : "⭐";
                return (
                  '<button type="button" class="p-pill-btn ' + (isCur ? "active" : "") + '" data-switch-player="' + EWF.esc(nm) + '">' +
                    ico + " " + EWF.esc(nm) + " (" + (rec.points || 0) + " pts)" +
                  "</button>"
                );
              }).join("") +
            "</div>" +
          "</div>"
        ) : "") +
        (isWelcome ? (
          '<div style="margin-top:12px;">' +
            '<button type="button" id="nameSkipBtn" style="background:none;border:0;color:var(--muted);font-size:13.5px;font-weight:800;text-decoration:underline;padding:6px;">Maybe later</button>' +
          "</div>"
        ) : "") +
      "</div>";

    var modal = document.getElementById("popModal");
    modal.classList.add("open");

    var inp = document.getElementById("welcomeNameInput");
    if (inp) {
      setTimeout(function () {
        try { inp.focus(); inp.select(); } catch (e) {}
      }, 60);
    }

    function applyAndClose(migrate) {
      var val = inp ? inp.value.trim() : "";
      if (!val) {
        EWF.showToast("Please type your name first!");
        if (inp) inp.focus();
        return;
      }
      EWF.setPlayerName(val, migrate);
      syncTopNameInput();
      modal.classList.remove("open");
      renderAll();
      EWF.showToast("👋 Welcome, " + val + "!");
      if (isWelcome) {
        EWF.speakUK("Hello, " + val + "! Welcome to the English Writing Magic Factory!", "welcome-hi");
      }
    }

    var startBtn = document.getElementById("nameSaveStartBtn");
    if (startBtn) startBtn.addEventListener("click", function () { applyAndClose(true); });

    var renameBtn = document.getElementById("nameRenameBtn");
    if (renameBtn) renameBtn.addEventListener("click", function () { applyAndClose(true); });

    var newProfBtn = document.getElementById("nameNewProfileBtn");
    if (newProfBtn) newProfBtn.addEventListener("click", function () { applyAndClose(false); });

    if (inp) {
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          applyAndClose(true);
        }
      });
    }

    var skipBtn = document.getElementById("nameSkipBtn");
    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        EWF.store.namePromptDismissed = true;
        EWF.saveStore();
        modal.classList.remove("open");
      });
    }

    document.getElementById("popBody").querySelectorAll("[data-switch-player]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.dataset.switchPlayer;
        EWF.setPlayerName(target, false);
        syncTopNameInput();
        modal.classList.remove("open");
        renderAll();
        EWF.showToast("👋 Switched to " + target + "!");
      });
    });
  }

  /* =========================================================================
     3. KIDS ADVENTURE MODE (HOME, 5 ISLANDS, 4-STEP LESSON, PARTY)
     ========================================================================= */
  function renderKidTopbar() {
    var rec = EWF.getPlayerRecord(st.playerName);
    var buddy = EWF.findSticker(rec.buddy);
    var avatarEmoji = (buddy && rec.stickers.indexOf(buddy.id) >= 0) ? buddy.emoji : "🦉";
    var gifts = EWF.getPendingGifts(rec);
    var totalStars = 0;
    EWF.getKidItems(null).forEach(function (it) { totalStars += EWF.getItemStars(it.id); });

    var isHome = st.kidScreen === "home";
    var profileLabel = EWF.hasCustomName() ? EWF.esc(st.playerName) : "Set My Name ✏️";
    var profileTitle = isHome ? "Tap to change your name or switch profile" : "Back to Magic Islands Home";

    return (
      '<header class="kid-topbar">' +
        '<button type="button" class="kid-profile-btn" id="kidHomeBtn" title="' + profileTitle + '">' +
          '<span class="kid-avatar">' + avatarEmoji + "</span>" +
          "<span>" + profileLabel + "</span>" +
          '<span class="kid-grade-tag">' + EWF.getGradeLabel(st.kidGrade) + "</span>" +
        "</button>" +
        '<div class="kid-top-actions">' +
          '<button type="button" class="tool-btn ' + (gifts > 0 ? "pink" : "yellow") + '" id="kidTopStickersBtn">' +
            (gifts > 0
              ? ("🎁 Open Mystery Box (" + gifts + ")")
              : ("⭐ " + totalStars + " · 🎨 " + rec.stickers.length + "/" + EWF.STICKERS.length)) +
          "</button>" +
          '<div class="speed-pill-bar" role="group" aria-label="UK Voice Speed">' +
            EWF.SPEEDS.map(function (sp) {
              return (
                '<button type="button" class="speed-opt ' + (st.speed === sp.key ? "active" : "") + '" data-kid-speed="' + sp.key + '" title="' + EWF.esc(sp.label) + '">' +
                  EWF.esc(sp.short) +
                "</button>"
              );
            }).join("") +
          "</div>" +
          '<button type="button" class="parent-gear-btn" id="kidParentBtn">⚙️ Parent</button>' +
        "</div>" +
      "</header>"
    );
  }

  function bindKidTopbarEvents(root) {
    var homeBtn = root.querySelector("#kidHomeBtn");
    if (homeBtn) {
      homeBtn.addEventListener("click", function () {
        EWF.stopSpeech();
        if (st.kidScreen === "home") {
          openNameModal(!EWF.hasCustomName());
        } else {
          st.kidScreen = "home";
          renderAll();
        }
      });
    }
    var stkBtn = root.querySelector("#kidTopStickersBtn");
    if (stkBtn) {
      stkBtn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidScreen = "stickers";
        renderAll();
      });
    }
    root.querySelectorAll("[data-kid-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        st.speed = btn.dataset.kidSpeed;
        EWF.store.speed = st.speed;
        EWF.saveStore();
        renderAll();
        EWF.showToast("🔊 UK Voice speed: " + EWF.getSpeedObj().label + " (" + EWF.getSpeedObj().short + ")");
      });
    });
    var pBtn = root.querySelector("#kidParentBtn");
    if (pBtn) {
      pBtn.addEventListener("click", function () { openParentModal(false); });
    }
  }

  function openKidLesson(item, triggerAutoRead, resumeRemainingQuiz) {
    EWF.stopSpeech();
    st.kidIsland = item.module;
    st.kidLessonId = item.id;
    st.kidQuizWrongMsg = "";
    st.kidQuizJustWrongOpt = -1;
    st.kidScreen = "lesson";

    var meta = EWF.getItemStarMeta(item);
    var firstUnsolved = (item.quiz || []).findIndex(function (_, i) { return !EWF.isQuestionSolved(item.id, i); });
    var jumpToQuiz = Boolean(resumeRemainingQuiz && meta.partial && firstUnsolved >= 0);

    if (jumpToQuiz) {
      st.kidStep = 2;
      st.kidQuizIdx = firstUnsolved;
    } else {
      st.kidStep = 0;
      st.kidQuizIdx = 0;
    }

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (jumpToQuiz) {
      EWF.showToast("⭐ Resuming Question " + (firstUnsolved + 1) + "! Tap '① Meet' anytime to review.");
      if (triggerAutoRead) {
        var q = (item.quiz || [])[firstUnsolved];
        if (q) EWF.autoSpeakKid(q.question || q.prompt, "kid-q-" + firstUnsolved + "-prompt");
      }
    } else if (triggerAutoRead) {
      EWF.autoSpeakKid((item.speakTitle || item.title) + ". " + (item.coreRule || item.meaning || ""), "kid-step0-mean");
    }
  }

  function renderKidHome(shell) {
    var rec = EWF.getPlayerRecord(st.playerName);
    var allGradeItems = EWF.getKidItems(null);
    var doneCount = allGradeItems.filter(EWF.isItemCompleted).length;
    var totalCount = allGradeItems.length;
    var pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    var homeRec = EWF.getSmartNextRecommendation(null);
    var nextLesson = homeRec.item;
    var nextMeta = nextLesson ? EWF.getItemStarMeta(nextLesson) : null;
    var buddy = EWF.findSticker(rec.buddy);
    var gifts = EWF.getPendingGifts(rec);

    var hasName = EWF.hasCustomName();
    var whoDisplay = hasName ? ("Hello, " + EWF.esc(st.playerName) + "! ✨") : "Hello there! ✨";
    var whoSpeech = hasName ? (", " + st.playerName) : " there";

    var greetText = homeRec.gradeCompleted
      ? ("Amazing job" + whoSpeech + "! You have mastered every lesson in " + EWF.getGradeLabel(st.kidGrade) + "!")
      : ("Hello" + whoSpeech + "! Ready to power up your English writing today?");

    var nextMod = nextLesson ? EWF.getModuleMeta(nextLesson.module) : EWF.MODULES[0];
    var nextModItems = nextLesson ? EWF.getKidItems(nextLesson.module) : [];
    var nextNum = nextLesson ? (nextModItems.findIndex(function (x) { return x.id === nextLesson.id; }) + 1) : 1;
    var hasHigherGrade = st.kidGrade >= 1 && st.kidGrade < 6;

    shell.innerHTML =
      renderKidTopbar() +
      '<section class="kid-hero">' +
        '<div class="kid-hero-mascot">' +
          ((buddy && rec.stickers.indexOf(buddy.id) >= 0)
            ? EWF.renderStickerSVG(buddy, false).replace('class="stk-svg-box"', 'style="width:94px;height:94px;"')
            : EWF.renderOwlSVG()) +
        "</div>" +
        '<div class="kid-hero-body">' +
          '<div class="kid-hello-row">' +
            '<div class="kid-hello">' + whoDisplay + "</div>" +
            EWF.ttsCircle(greetText, "kid-greet") +
            '<button type="button" class="tool-btn" id="kidEditNameBtn" style="min-height:36px;padding:4px 12px;font-size:12.5px;">' +
              (hasName ? "✏️ Change Name" : "✏️ Tell Me Your Name") +
            "</button>" +
          "</div>" +
          '<div class="kid-sub-progress">' +
            EWF.getGradeLabel(st.kidGrade) + " Adventure Progress: <b>" + doneCount + " / " + totalCount + "</b> levels completed" +
          "</div>" +
          '<div class="pbar-track" style="height:14px;margin:0;">' +
            '<div class="pbar-fill" style="width:' + pct + '%;"></div>' +
          "</div>" +
          (homeRec.kind === "all-done"
            ? (
                '<button type="button" class="kid-big-cta green" id="kidAllDoneQuizBtn">' +
                  "🏆 All " + EWF.getGradeLabel(st.kidGrade) + " Levels Mastered! Play Quiz Arena 🎯" +
                "</button>" +
                (hasHigherGrade
                  ? '<div class="kid-sub-progress" style="color:#0b7285;">💡 Ask Mum or Dad to tap ⚙️ Parent to unlock P' + (st.kidGrade + 1) + "!</div>"
                  : "")
              )
            : (nextLesson
                ? (
                    '<button type="button" class="kid-big-cta" id="kidResumeBtn">' +
                      (nextMeta && nextMeta.partial
                        ? ("⭐ Finish Stars: " + EWF.esc(nextMod.kidName) + " Level " + nextNum + " — " + EWF.esc(nextLesson.title) + " (" + nextMeta.missing + " left!)")
                        : ("▶️ Play Next: " + EWF.esc(nextMod.kidName) + " Level " + nextNum + " — " + EWF.esc(nextLesson.title))) +
                    "</button>"
                  )
                : '<div class="kid-sub-progress" style="color:var(--red);">📂 No lessons found for ' + EWF.getGradeLabel(st.kidGrade) + ". Tap ⚙️ Parent to switch grade or add data-mod*.js files.</div>")) +
          '<div class="kid-quick-row">' +
            '<button type="button" class="kid-quick-btn" id="kidGoQuizBtn">🎯 Quick Quiz Arena</button>' +
            '<button type="button" class="kid-quick-btn ' + (gifts > 0 ? "gift-ready" : "") + '" id="kidGoStickersBtn">' +
              (gifts > 0
                ? ("🎁 Open Mystery Box (" + gifts + ")!")
                : ("🎨 My Stickers (" + rec.stickers.length + "/" + EWF.STICKERS.length + ")")) +
            "</button>" +
            '<button type="button" class="kid-quick-btn" id="kidGoToolboxBtn">🎒 Themes &amp; Chinglish ER</button>' +
          "</div>" +
        "</div>" +
      "</section>" +
      '<div class="kid-section-title">🏝️ Choose a Magic Island to Explore!</div>' +
      '<div class="island-grid">' +
        EWF.MODULES.map(function (m) {
          var list = EWF.getKidItems(m.key);
          var d = list.filter(EWF.isItemCompleted).length;
          var t = list.length;
          var p = t ? Math.round((d / t) * 100) : 0;
          var statusTxt = (t > 0 && d >= t) ? "👑 Mastered!" : (d > 0 ? "🚩 In Progress" : (t > 0 ? "✨ Start" : "—"));
          return (
            '<button type="button" class="island-card" style="--isl-soft:' + m.soft + ";--isl-color:" + m.color + '" data-open-island="' + m.key + '">' +
              '<div class="island-top">' +
                '<div class="island-icon">' + m.icon + "</div>" +
                '<div style="min-width:0;flex:1;">' +
                  '<div class="island-name">' + EWF.esc(m.kidName) + "</div>" +
                  '<div class="island-tagline">' + EWF.esc(m.kidDesc) + "</div>" +
                "</div>" +
              "</div>" +
              '<div class="island-bar"><div class="island-bar-fill" style="width:' + p + '%;"></div></div>' +
              '<div class="island-foot">' +
                '<span style="color:' + m.color + ';">' + d + " / " + t + " done</span>" +
                "<span>" + statusTxt + "</span>" +
              "</div>" +
            "</button>"
          );
        }).join("") +
      "</div>";

    bindKidTopbarEvents(shell);
    var editNameBtn = shell.querySelector("#kidEditNameBtn");
    if (editNameBtn) {
      editNameBtn.addEventListener("click", function () { openNameModal(!EWF.hasCustomName()); });
    }
    var resumeBtn = shell.querySelector("#kidResumeBtn");
    if (resumeBtn && nextLesson) {
      resumeBtn.addEventListener("click", function () {
        openKidLesson(nextLesson, true, Boolean(nextMeta && nextMeta.partial));
      });
    }
    var allDoneBtn = shell.querySelector("#kidAllDoneQuizBtn");
    if (allDoneBtn) {
      allDoneBtn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidScreen = "quiz";
        st.qz.screen = "hub";
        renderAll();
      });
    }
    shell.querySelector("#kidGoQuizBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.kidScreen = "quiz";
      st.qz.screen = "hub";
      renderAll();
    });
    shell.querySelector("#kidGoStickersBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.kidScreen = "stickers";
      renderAll();
    });
    shell.querySelector("#kidGoToolboxBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.uiMode = "classic";
      EWF.store.uiMode = "classic";
      st.viewMode = "theme";
      EWF.saveStore();
      renderAll();
      EWF.showToast("🎒 Switched to Theme Bank & Full Toolbox!");
    });
    shell.querySelectorAll("[data-open-island]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidIsland = btn.dataset.openIsland;
        st.kidScreen = "island";
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderKidIslandMap(shell) {
    var mod = EWF.getModuleMeta(st.kidIsland);
    document.documentElement.style.setProperty("--theme", mod.color);
    document.documentElement.style.setProperty("--theme-soft", mod.soft);

    var list = EWF.getKidItems(mod.key);
    var doneCount = list.filter(EWF.isItemCompleted).length;
    var firstUndoneIdx = list.findIndex(function (it) { return !EWF.isItemCompleted(it); });

    shell.innerHTML =
      renderKidTopbar() +
      '<section class="island-banner">' +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
          '<button type="button" class="tool-btn" id="kidBackHomeBtn">← Home</button>' +
          '<div class="island-icon" style="width:52px;height:52px;font-size:28px;">' + mod.icon + "</div>" +
          "<div>" +
            '<div style="font-size:21px;font-weight:900;line-height:1.2;">' + EWF.esc(mod.kidName) + " (" + EWF.getGradeLabel(st.kidGrade) + ")</div>" +
            '<div style="font-size:14px;font-weight:700;color:var(--muted);">' + EWF.esc(mod.kidDesc) + " · " + doneCount + " / " + list.length + " done</div>" +
          "</div>" +
        "</div>" +
        EWF.ttsCircle(mod.kidName + ". " + mod.kidDesc, "kid-isl-intro", "🔊 Listen", false) +
      "</section>" +
      (list.length
        ? (
            '<div class="level-path-grid">' +
              list.map(function (it, idx) {
                var meta = EWF.getItemStarMeta(it);
                var isNext = idx === firstUndoneIdx;
                var starsHtml = "";
                for (var s = 0; s < meta.totalQ; s++) {
                  starsHtml += '<span class="' + (s < meta.stars ? "star-on" : "star-off") + '">★</span>';
                }
                var cls = meta.done ? "done" : (isNext ? "next-target" : (meta.partial ? "seen" : ""));
                return (
                  '<button type="button" class="level-node ' + cls + '" data-kid-lesson="' + EWF.esc(it.id) + '">' +
                    '<span class="level-num-pill">' + (meta.done ? "✅ " : "") + "Level " + (idx + 1) + " · P" + it.grade + "</span>" +
                    (isNext
                      ? '<span class="level-next-flag">' + (meta.partial ? ("⭐ " + meta.missing + " left!") : "👉 Play Next!") + "</span>"
                      : (meta.partial ? '<span class="level-next-flag" style="animation:none;background:#fff3bf;">⭐ ' + meta.missing + " left</span>" : "")) +
                    '<div class="level-big-icon">' + EWF.esc(it.icon || mod.icon) + "</div>" +
                    '<div class="level-title">' + EWF.esc(it.title) + "</div>" +
                    '<div class="level-stars">' + starsHtml + "</div>" +
                  "</button>"
                );
              }).join("") +
            "</div>"
          )
        : (
            '<div class="card empty-box">' +
              '<div style="font-size:40px;margin-bottom:8px;">📂</div>' +
              "<div>No " + EWF.getGradeLabel(st.kidGrade) + " lessons in this island yet.</div>" +
              '<div style="font-size:14px;margin-top:8px;">Tap <b>⚙️ Parent</b> to view All Levels, or drop <b>data-' + mod.key + ".js</b> into this folder!</div>" +
            "</div>"
          ));

    bindKidTopbarEvents(shell);
    shell.querySelector("#kidBackHomeBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.kidScreen = "home";
      renderAll();
    });
    shell.querySelectorAll("[data-kid-lesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var it = EWF.findItemById(btn.dataset.kidLesson);
        if (it) openKidLesson(it, true, false);
      });
    });
  }

  function renderKidLesson(shell) {
    var item = EWF.findItemById(st.kidLessonId) || EWF.findNextKidLesson();
    if (!item) {
      st.kidScreen = "home";
      renderKidHome(shell);
      return;
    }
    st.kidLessonId = item.id;
    EWF.applyThemeForItem(item);

    var mod = EWF.getModuleMeta(item.module);
    var smartNext = EWF.getSmartNextRecommendation(item);
    var nextLesson = smartNext.item;
    var nextLessonMeta = nextLesson ? EWF.getItemStarMeta(nextLesson) : null;
    var nextLessonMod = nextLesson ? EWF.getModuleMeta(nextLesson.module) : null;
    var saved = EWF.isFav(item.id);
    var ba = item.beforeAfter || {};
    var isLabUpgraded = Boolean(st.labUpgraded[item.id]);
    var showMonster = Boolean(st.kidShowMonster[item.id]);
    var step = st.kidStep;

    var stepsMeta = [
      { idx: 0, label: "① Meet" },
      { idx: 1, label: "② Lab" },
      { idx: 2, label: "③ Game" },
      { idx: 3, label: "④ Party" }
    ];

    var stageHtml = "";

    if (step === 0) {
      var ttsTitle = item.speakTitle || item.title;
      stageHtml =
        '<section class="kid-stage-card">' +
          '<div class="hero-box" style="margin-bottom:0;">' +
            '<div style="font-size:44px;line-height:1.1;margin-bottom:4px;">' + EWF.esc(item.icon || mod.icon) + "</div>" +
            '<h1 class="hero-title">' + EWF.esc(item.title) + "</h1>" +
            (item.preview ? '<div class="hero-preview-sub">' + EWF.esc(item.preview) + "</div>" : "") +
            (item.formula ? (
              '<div class="hero-formula">' +
                "<span>✨ Formula: " + EWF.esc(item.formula) + "</span>" +
                EWF.ttsCircle("Formula: " + item.formula, "kid-formula", "🔊", true) +
              "</div>"
            ) : "") +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:12px;">' +
              '<button type="button" class="btn-tts" data-tts-id="kid-hero-uk" data-tts-text="' + EWF.esc(ttsTitle) + '">🔊 Listen (UK English)</button>' +
            "</div>" +
          "</div>" +
          '<div class="kid-meaning-bubble">' +
            '<div class="kid-meaning-top">' +
              '<div class="kid-meaning-text">💡 ' + EWF.esc(item.coreRule || item.meaning) + "</div>" +
              EWF.ttsCircle(item.coreRule || item.meaning, "kid-step0-mean") +
            "</div>" +
            EWF.zhTipHtml(item.zhTip, "kid-core-" + item.id) +
          "</div>" +
          '<div style="border:var(--border);border-radius:18px;overflow:hidden;">' +
            EWF.renderTheaterPanel(item) +
          "</div>" +
          '<div class="kid-step-footer">' +
            '<button type="button" class="kid-back-step-btn" id="kidStep0MapBtn">🗺️ Island Map</button>' +
            '<button type="button" class="kid-big-cta blue" id="kidToStep1Btn" style="flex:1;min-width:220px;">' +
              "Next: Magic Upgrade Lab ➡️" +
            "</button>" +
          "</div>" +
        "</section>";
    } else if (step === 1) {
      stageHtml =
        '<section class="kid-stage-card">' +
          '<div class="lab-header" style="margin-bottom:0;">' +
            '<div class="lab-title">🪄 Before &amp; After Magic Lab</div>' +
            '<button type="button" class="magic-btn ' + (isLabUpgraded ? "upgraded" : "") + '" id="kidLabBtn">' +
              (isLabUpgraded ? "✅ Upgraded!" : "🪄 Tap to Upgrade!") +
            "</button>" +
          "</div>" +
          '<div class="ba-grid" style="margin-bottom:0;">' +
            '<div class="ba-box before">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">' +
                '<span class="ba-tag">📄 Plain Writing</span>' +
                EWF.ttsCircle(ba.before || "", "kid-ba-before", "🔊", true) +
              "</div>" +
              '<p class="ba-text" style="font-size:17.5px;">' + EWF.esc(ba.before || "") + "</p>" +
            "</div>" +
            (isLabUpgraded
              ? (
                  '<div class="ba-box after">' +
                    '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">' +
                      '<span class="ba-tag">🌟 Top-Mark Upgrade!</span>' +
                      EWF.ttsCircle(ba.after || "", "kid-ba-after", "🔊", true) +
                    "</div>" +
                    '<p class="ba-text" style="font-size:17.5px;">' + EWF.highlightKeyword(ba.after || "", item) + "</p>" +
                  "</div>"
                )
              : (
                  '<div class="ba-box after locked" id="kidLabUnlock" role="button" tabindex="0">' +
                    '<div style="font-size:34px;margin-bottom:6px;">🪄</div>' +
                    '<div style="font-size:16.5px;font-weight:900;">Tap to Upgrade with "' + EWF.esc(item.title) + '"!</div>' +
                  "</div>"
                )) +
          "</div>" +
          '<div class="ex-grid" style="margin:0;">' +
            (item.examples || []).map(function (ex, ei) {
              var badgeIcon = /school/i.test(ex.ctx) ? "🏫" : "🏠";
              return (
                '<div class="ex-box">' +
                  '<div class="ex-head">' +
                    '<span class="ctx-badge">' + badgeIcon + " " + EWF.esc(ex.ctx) + "</span>" +
                    EWF.ttsCircle(ex.s, "kid-ex-" + ei, "🔊 Hear", false) +
                  "</div>" +
                  '<p class="ex-sentence" style="font-size:17.5px;">' + EWF.highlightKeyword(ex.s, item) + "</p>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          (item.misuse ? (
            "<div>" +
              '<button type="button" class="monster-toggle-btn" id="kidMonsterToggle">' +
                "<span>👾 Peek at the Chinglish Monster's Mistake!</span>" +
                "<span>" + (showMonster ? "Hide ▲" : "Tap to Peek ▼") + "</span>" +
              "</button>" +
              (showMonster ? (
                '<div class="misuse-box" style="margin-top:8px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                    '<div class="misuse-bad" style="font-size:16.5px;">👾 ❌ ' + EWF.esc(item.misuse.bad) + "</div>" +
                    EWF.ttsCircle("Watch out! " + item.misuse.why, "kid-misuse", "🔊", true) +
                  "</div>" +
                  '<div class="misuse-why" style="font-size:15px;margin-top:4px;">🦉 Tip: ' + EWF.esc(item.misuse.why) + "</div>" +
                  EWF.zhTipHtml(item.misuse.zhTip, "kid-mis-" + item.id) +
                "</div>"
              ) : "") +
            "</div>"
          ) : "") +
          '<div class="kid-step-footer">' +
            '<button type="button" class="kid-back-step-btn" id="kidToStep0Btn">⬅️ Back</button>' +
            '<button type="button" class="kid-big-cta" id="kidToStep2Btn" style="flex:1;min-width:220px;">' +
              "🎮 Play the 3-Level Game! ➡️" +
            "</button>" +
          "</div>" +
        "</section>";
    } else if (step === 2) {
      stageHtml = '<section class="kid-stage-card">' + EWF.renderKidQuizGame(item) + "</section>";
    } else {
      var rec = EWF.getPlayerRecord(st.playerName);
      var buddy = EWF.findSticker(rec.buddy);
      var gifts = EWF.getPendingGifts(rec);
      var pts = rec.points || 0;
      var modPts = pts % EWF.POINTS_PER_GIFT;
      var pct = Math.min(100, Math.round((modPts / EWF.POINTS_PER_GIFT) * 100));
      var meta = EWF.getItemStarMeta(item);
      var pStars = "";
      for (var i = 0; i < meta.totalQ; i++) {
        pStars += '<span class="' + (i < meta.stars ? "star-on" : "star-off") + '">★</span>';
      }

      var who = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";
      var hasHigherGrade = st.kidGrade >= 1 && st.kidGrade < 6;
      var milestoneHtml = "";
      var partySpeak = "Congratulations" + who + "! Fantastic job! You have mastered " + (item.speakTitle || item.title) + "!";

      if (smartNext.kind === "all-done") {
        milestoneHtml =
          '<div style="background:#fff3bf;border:2.5px solid var(--ink);border-radius:16px;padding:11px 16px;font-size:15.5px;font-weight:900;color:#b75a00;max-width:520px;">' +
            "👑 Grand Champion" + EWF.esc(who) + "! You mastered all " + EWF.getKidItems(null).length + " lessons in " + EWF.getGradeLabel(st.kidGrade) + "!" +
            (hasHigherGrade ? '<div style="font-size:13px;color:#495057;margin-top:4px;">💡 Parents can tap ⚙️ Parent to unlock P' + (st.kidGrade + 1) + "!</div>" : "") +
          "</div>";
        partySpeak += " You are a grand champion of this grade!";
      } else if (smartNext.islandConquered) {
        milestoneHtml =
          '<div style="background:#d3f9d8;border:2.5px solid #1b8a4b;border-radius:16px;padding:10px 16px;font-size:15.5px;font-weight:900;color:#156d3b;max-width:520px;">' +
            "👑 Island Conquered! You completed all levels on " + EWF.esc(mod.kidName) + "!" +
          "</div>";
        partySpeak += " You conquered the whole island!";
      }

      var nextBtnLabel = "";
      if (nextLesson && nextLessonMeta && nextLessonMod) {
        if (smartNext.kind === "next-island") {
          nextBtnLabel = "🚀 Sail to " + EWF.esc(nextLessonMod.kidName) + ": " + EWF.esc(nextLesson.title);
        } else if (nextLessonMeta.partial) {
          nextBtnLabel = "⭐ Finish Stars: " + EWF.esc(nextLesson.title) + " (" + nextLessonMeta.missing + " left!)";
        } else {
          nextBtnLabel = "➡️ Next Level: " + EWF.esc(nextLesson.title);
        }
      }

      stageHtml =
        '<section class="party-box">' +
          '<div style="width:115px;height:115px;">' +
            ((buddy && rec.stickers.indexOf(buddy.id) >= 0)
              ? EWF.renderStickerSVG(buddy, false).replace('class="stk-svg-box"', 'style="width:115px;height:115px;"')
              : EWF.renderOwlSVG()) +
          "</div>" +
          '<div class="party-stars">' + pStars + "</div>" +
          '<h2 style="font-size:clamp(23px,4vw,30px);font-weight:900;">🎉 Level Complete! Well Done' + EWF.esc(who) + "!</h2>" +
          '<div style="font-size:16.5px;font-weight:800;color:#495057;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;">' +
            "<span>You unlocked \"" + EWF.esc(item.title) + '"!</span>' +
            EWF.ttsCircle(partySpeak, "kid-party-yay", "🔊", true) +
          "</div>" +
          milestoneHtml +
          '<div style="width:100%;max-width:460px;background:#fff;border:2px solid var(--ink);border-radius:16px;padding:12px 16px;">' +
            '<div style="font-size:14.5px;font-weight:900;margin-bottom:6px;">' +
              "⚡ Points: " + pts + " · " + (gifts > 0 ? "🎁 Mystery Sticker Box Ready!" : ((EWF.POINTS_PER_GIFT - modPts) + " more pts for next Mystery Box!")) +
            "</div>" +
            '<div class="pbar-track" style="margin:0;">' +
              '<div class="pbar-fill" style="width:' + (gifts > 0 ? 100 : pct) + '%;"></div>' +
            "</div>" +
          "</div>" +
          (gifts > 0
            ? '<button type="button" class="kid-big-cta pink" id="kidPartyGiftBtn" style="max-width:420px;">🎁 Open Mystery Sticker Box (' + gifts + " left)</button>"
            : "") +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;width:100%;max-width:580px;margin-top:6px;">' +
            (smartNext.kind === "all-done"
              ? '<button type="button" class="kid-big-cta green" id="kidPartyAllDoneQuizBtn" style="flex:1;min-width:240px;">🎯 Play Quiz Arena!</button>'
              : (nextLesson
                  ? '<button type="button" class="kid-big-cta ' + (smartNext.kind === "next-island" ? "blue" : "green") + '" id="kidPartyNextBtn" style="flex:1;min-width:240px;">' + nextBtnLabel + "</button>"
                  : "")) +
            '<button type="button" class="kid-quick-btn" id="kidPartyMapBtn">🗺️ ' + EWF.esc(mod.kidName) + "</button>" +
            '<button type="button" class="kid-quick-btn" id="kidPartyHomeBtn">🏠 Home</button>' +
          "</div>" +
        "</section>";
    }

    shell.innerHTML =
      '<div class="story-nav">' +
        '<button type="button" class="tool-btn" id="kidLessonBackMapBtn">← Map</button>' +
        '<div class="stepper-row">' +
          stepsMeta.map(function (s) {
            var cls = s.idx === step ? "active" : (s.idx < step ? "done" : "");
            return '<button type="button" class="step-dot-btn ' + cls + '" data-kid-step="' + s.idx + '">' + s.label + "</button>";
          }).join("") +
        "</div>" +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="tool-btn ' + (st.autoRead ? "ok" : "") + '" id="kidAutoReadBtn" style="font-size:12.5px;min-height:36px;padding:4px 10px;">' +
            "🤖 Auto-Read: " + (st.autoRead ? "ON" : "OFF") +
          "</button>" +
          '<button type="button" class="fav-btn ' + (saved ? "saved" : "") + '" id="kidFavBtn" title="Save to Vault">' + (saved ? "⭐" : "☆") + "</button>" +
          '<button type="button" class="parent-gear-btn" id="kidParentBtn" style="min-height:36px;padding:4px 10px;">⚙️</button>' +
        "</div>" +
      "</div>" +
      stageHtml;

    shell.querySelector("#kidLessonBackMapBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.kidScreen = "island";
      renderAll();
    });
    shell.querySelectorAll("[data-kid-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        var target = Number(btn.dataset.kidStep);
        if (target === 3 && !EWF.isItemCompleted(item)) {
          EWF.showToast("Finish all 3 game levels to unlock the Celebration Party ⭐");
          return;
        }
        st.kidStep = target;
        st.kidQuizWrongMsg = "";
        st.kidQuizJustWrongOpt = -1;
        renderAll();
        if (target === 2) {
          var q = (item.quiz || [])[st.kidQuizIdx];
          if (q) EWF.autoSpeakKid(q.question || q.prompt, "kid-q-" + st.kidQuizIdx + "-prompt");
        }
      });
    });
    shell.querySelector("#kidAutoReadBtn").addEventListener("click", function () {
      st.autoRead = !st.autoRead;
      EWF.store.autoRead = st.autoRead;
      EWF.saveStore();
      renderAll();
      EWF.showToast(st.autoRead ? "🤖 Auto-Read turned ON" : "🔇 Auto-Read turned OFF (tap 🔊 anytime)");
    });
    shell.querySelector("#kidFavBtn").addEventListener("click", function () {
      EWF.toggleFav(item.id);
      renderAll();
    });
    shell.querySelector("#kidParentBtn").addEventListener("click", function () {
      openParentModal(false);
    });

    if (step === 0) {
      EWF.bindTheaterEvents(shell, item, renderAll);
      var s0Map = shell.querySelector("#kidStep0MapBtn");
      if (s0Map) s0Map.addEventListener("click", function () { EWF.stopSpeech(); st.kidScreen = "island"; renderAll(); });
      var to1 = shell.querySelector("#kidToStep1Btn");
      if (to1) {
        to1.addEventListener("click", function () {
          EWF.stopSpeech();
          st.kidStep = 1;
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
          if (ba.before) EWF.autoSpeakKid("Plain writing: " + ba.before, "kid-ba-before");
        });
      }
    } else if (step === 1) {
      var doLab = function () {
        st.labUpgraded[item.id] = !st.labUpgraded[item.id];
        renderAll();
        if (st.labUpgraded[item.id] && ba.after) EWF.autoSpeakKid(ba.after, "kid-ba-after");
      };
      var lb = shell.querySelector("#kidLabBtn");
      var lu = shell.querySelector("#kidLabUnlock");
      if (lb) lb.addEventListener("click", doLab);
      if (lu) lu.addEventListener("click", doLab);

      var mToggle = shell.querySelector("#kidMonsterToggle");
      if (mToggle) {
        mToggle.addEventListener("click", function () {
          st.kidShowMonster[item.id] = !st.kidShowMonster[item.id];
          renderAll();
        });
      }
      var to0 = shell.querySelector("#kidToStep0Btn");
      if (to0) to0.addEventListener("click", function () { EWF.stopSpeech(); st.kidStep = 0; renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); });
      var to2 = shell.querySelector("#kidToStep2Btn");
      if (to2) {
        to2.addEventListener("click", function () {
          EWF.stopSpeech();
          st.kidStep = 2;
          var firstUnsolved = (item.quiz || []).findIndex(function (_, i) { return !EWF.isQuestionSolved(item.id, i); });
          st.kidQuizIdx = firstUnsolved >= 0 ? firstUnsolved : 0;
          st.kidQuizWrongMsg = "";
          st.kidQuizJustWrongOpt = -1;
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
          var q = (item.quiz || [])[st.kidQuizIdx];
          if (q) EWF.autoSpeakKid(q.question || q.prompt, "kid-q-" + st.kidQuizIdx + "-prompt");
        });
      }
    } else if (step === 2) {
      EWF.bindKidQuizEvents(shell, item, {
        onUpdate: renderAll,
        onBackToDemo: function () {
          st.kidStep = 1;
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onFinishLesson: function () {
          st.kidStep = 3;
          EWF.launchConfetti(42);
          renderAll();
          window.scrollTo({ top: 0, behavior: "smooth" });
          var whoDone = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";
          EWF.autoSpeakKid("Congratulations" + whoDone + "! You mastered " + (item.speakTitle || item.title) + "!", "kid-party-yay");
        }
      });
    } else {
      var pg = shell.querySelector("#kidPartyGiftBtn");
      if (pg) {
        pg.addEventListener("click", function () {
          if (typeof EWF.unboxNewSticker === "function") EWF.unboxNewSticker();
          else EWF.showToast("🎁 Sticker Unboxing requires engine-arena.js!");
        });
      }
      var pn = shell.querySelector("#kidPartyNextBtn");
      if (pn && nextLesson) {
        pn.addEventListener("click", function () {
          openKidLesson(nextLesson, true, Boolean(nextLessonMeta && nextLessonMeta.partial));
        });
      }
      var pa = shell.querySelector("#kidPartyAllDoneQuizBtn");
      if (pa) {
        pa.addEventListener("click", function () {
          EWF.stopSpeech();
          st.kidScreen = "quiz";
          st.qz.screen = "hub";
          renderAll();
        });
      }
      var pm = shell.querySelector("#kidPartyMapBtn");
      if (pm) pm.addEventListener("click", function () { EWF.stopSpeech(); st.kidScreen = "island"; renderAll(); });
      var ph = shell.querySelector("#kidPartyHomeBtn");
      if (ph) ph.addEventListener("click", function () { EWF.stopSpeech(); st.kidScreen = "home"; renderAll(); });
    }
  }

  function renderStage2Placeholder(shell, title, desc, isKid) {
    shell.innerHTML =
      (isKid ? renderKidTopbar() : "") +
      '<section class="card" style="text-align:center;padding:34px 20px;">' +
        '<div style="font-size:48px;margin-bottom:8px;">🚀</div>' +
        '<h2 style="font-size:24px;font-weight:900;margin-bottom:8px;">' + EWF.esc(title) + "</h2>" +
        '<p style="font-size:15px;font-weight:700;color:var(--muted);max-width:520px;margin:0 auto 16px;">' + EWF.esc(desc) + "</p>" +
        (isKid ? '<button type="button" class="tool-btn yellow" id="s2BackHomeBtn">← Back to Magic Islands</button>' : "") +
      "</section>";
    if (isKid) {
      bindKidTopbarEvents(shell);
      var b = shell.querySelector("#s2BackHomeBtn");
      if (b) b.addEventListener("click", function () { st.kidScreen = "home"; renderAll(); });
    }
  }

  function renderKidShell() {
    var shell = document.getElementById("kidShell");
    if (!shell) return;
    if (st.kidScreen === "island") renderKidIslandMap(shell);
    else if (st.kidScreen === "lesson") renderKidLesson(shell);
    else if (st.kidScreen === "quiz") {
      if (typeof EWF.renderKidQuizWrapper === "function") EWF.renderKidQuizWrapper(shell);
      else renderStage2Placeholder(shell, "🎯 Quiz Arena", "Add engine-arena.js into this folder to unlock Quiz Arena!", true);
    } else if (st.kidScreen === "stickers") {
      if (typeof EWF.renderKidStickersWrapper === "function") EWF.renderKidStickersWrapper(shell);
      else renderStage2Placeholder(shell, "🎨 Sticker Book", "Add engine-arena.js into this folder to unlock Stickers!", true);
    } else {
      renderKidHome(shell);
    }
  }

  /* =========================================================================
     4. FULL TOOLBOX MODE (BY SKILL / THEME BANK / CHINGLISH ER)
     ========================================================================= */
  function renderHeader() {
    var rec = EWF.getPlayerRecord(st.playerName);
    syncTopNameInput();
    document.getElementById("viewSkillBtn").classList.toggle("active", st.viewMode === "skill");
    document.getElementById("viewThemeBtn").classList.toggle("active", st.viewMode === "theme");
    document.getElementById("viewErBtn").classList.toggle("active", st.viewMode === "er");
    document.getElementById("viewQuizBtn").classList.toggle("active", st.viewMode === "quiz");
    document.getElementById("viewStickersBtn").classList.toggle("active", st.viewMode === "stickers");
    document.getElementById("favCountBadge").textContent = String(rec.favs.length);

    var gifts = EWF.getPendingGifts(rec);
    var giftDot = document.getElementById("giftNavDot");
    giftDot.classList.toggle("hidden", gifts <= 0);
    if (gifts > 0) giftDot.textContent = "🎁" + gifts;

    var buddyEl = document.getElementById("buddyBadge");
    var buddy = EWF.findSticker(rec.buddy);
    if (buddy && rec.stickers.indexOf(buddy.id) >= 0) {
      buddyEl.classList.remove("hidden");
      buddyEl.textContent = buddy.emoji + " " + buddy.name;
    } else {
      buddyEl.classList.add("hidden");
    }

    var isStudy = st.viewMode === "skill" || st.viewMode === "theme" || st.viewMode === "er";
    var nav = document.getElementById("primaryNav");
    var banner = document.getElementById("contextBanner");
    var subRow = document.getElementById("subFilterRow");
    nav.classList.toggle("hidden", !isStudy);
    subRow.classList.toggle("hidden", !isStudy);
    if (!isStudy) {
      banner.classList.add("hidden");
      return;
    }

    if (st.viewMode === "skill") {
      banner.classList.add("hidden");
      nav.innerHTML = EWF.MODULES.map(function (m) {
        return (
          '<button type="button" class="mod-btn ' + (m.key === st.moduleKey ? "active" : "") + '" style="--mod-color:' + m.color + '" data-mod="' + m.key + '">' +
            '<span class="mod-badge" style="background:' + m.color + '">' + EWF.esc(m.badge) + "</span>" +
            "<span>" + EWF.esc(m.name) + "</span>" +
            '<span class="mod-count">' + (EWF.DATA[m.key] || []).length + "</span>" +
          "</button>"
        );
      }).join("");
      nav.querySelectorAll(".mod-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          EWF.stopSpeech();
          st.moduleKey = btn.dataset.mod;
          st.selectedId = null;
          renderAll();
        });
      });
    } else if (st.viewMode === "theme") {
      nav.innerHTML = EWF.THEMES.map(function (t) {
        return (
          '<button type="button" class="filter-chip theme-chip ' + (t.key === st.themeKey ? "active" : "") + '" data-theme="' + EWF.esc(t.key) + '">' +
            EWF.esc(t.label) +
          "</button>"
        );
      }).join("");
      nav.querySelectorAll("[data-theme]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          EWF.stopSpeech();
          st.themeKey = btn.dataset.theme;
          st.selectedId = null;
          renderAll();
        });
      });
      var curT = EWF.THEMES.find(function (t) { return t.key === st.themeKey; }) || EWF.THEMES[0];
      banner.className = "context-banner theme-mode";
      banner.innerHTML =
        '<div style="flex:1;min-width:0;"><strong>🎒 Theme Pack (' + EWF.esc(curT.label) + "):</strong> " + EWF.esc(curT.desc) + "</div>" +
        EWF.ttsMini(curT.desc, "ctx-theme-tts", "🔊 Listen");
    } else {
      nav.innerHTML = EWF.ER_TAGS.map(function (e) {
        return (
          '<button type="button" class="filter-chip er-chip ' + (e.key === st.erKey ? "active" : "") + '" data-er="' + EWF.esc(e.key) + '">' +
            EWF.esc(e.label) +
          "</button>"
        );
      }).join("");
      nav.querySelectorAll("[data-er]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          EWF.stopSpeech();
          st.erKey = btn.dataset.er;
          st.selectedId = null;
          renderAll();
        });
      });
      var curE = EWF.ER_TAGS.find(function (e) { return e.key === st.erKey; }) || EWF.ER_TAGS[0];
      banner.className = "context-banner";
      banner.innerHTML =
        '<div style="flex:1;min-width:0;"><strong>🚑 Chinglish ER (' + EWF.esc(curE.label) + "):</strong> " + EWF.esc(curE.desc) + "</div>" +
        EWF.ttsMini(curE.desc, "ctx-er-tts", "🔊 Listen");
    }

    var gradeWrap = document.getElementById("gradeTabsWrap");
    gradeWrap.innerHTML = EWF.GRADES.map(function (g) {
      return (
        '<button type="button" class="grade-btn ' + (g.num === st.grade ? "active" : "") + '" data-grade="' + g.num + '">' +
          EWF.esc(g.label) +
        "</button>"
      );
    }).join("");
    gradeWrap.querySelectorAll(".grade-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.grade = Number(btn.dataset.grade);
        st.selectedId = null;
        renderAll();
      });
    });
  }

  function renderSidebar(items) {
    var mod = EWF.getModuleMeta(st.moduleKey);
    var titleEl = document.getElementById("sidebarTitle");
    if (st.viewMode === "skill") titleEl.textContent = mod.name;
    else if (st.viewMode === "theme") titleEl.textContent = findThemeLabel(st.themeKey);
    else titleEl.textContent = findErLabel(st.erKey);

    var completedCount = 0;
    var seenCount = 0;
    items.forEach(function (it) {
      var meta = EWF.getItemStarMeta(it);
      if (meta.done) completedCount++;
      else if (meta.partial) seenCount++;
    });

    var pct = items.length ? Math.round((completedCount / items.length) * 100) : 0;
    document.getElementById("progressLabel").textContent = "Done " + completedCount + " / " + items.length;
    document.getElementById("progressFill").style.width = pct + "%";

    var sidebarPanel = document.getElementById("sidebarPanel");
    var toggleBtn = document.getElementById("sidebarToggleBtn");
    if (sidebarPanel && toggleBtn) {
      sidebarPanel.classList.toggle("collapsed", !st.sidebarOpen);
      toggleBtn.textContent = st.sidebarOpen
        ? ("📂 Hide List (" + items.length + ")")
        : ("📂 Show List (" + items.length + ")");
    }

    var legendEl = document.getElementById("sidebarLegend");
    if (legendEl) {
      legendEl.innerHTML =
        '<span class="leg-chip done">✅ Done ' + completedCount + "</span>" +
        '<span class="leg-chip seen">👀 Started ' + seenCount + "</span>";
    }

    var hideBtn = document.getElementById("hideDoneBtn");
    if (hideBtn) {
      hideBtn.classList.toggle("on", st.hideCompleted);
      hideBtn.textContent = st.hideCompleted ? "Show All" : "Unfinished Only";
    }

    var visible = st.hideCompleted
      ? items.filter(function (it) { return !EWF.isItemCompleted(it); })
      : items;

    var listEl = document.getElementById("itemList");
    if (!items.length) {
      listEl.innerHTML = '<div style="padding:14px;font-size:13px;color:var(--muted);text-align:center;grid-column:1/-1;">No matching lessons found.<br/>Try selecting "All" grades or clearing search.</div>';
      return;
    }
    if (!visible.length) {
      listEl.innerHTML = '<div style="padding:14px;font-size:13px;color:#156d3b;font-weight:800;text-align:center;grid-column:1/-1;">🎉 All lessons in this view are mastered! Tap "Show All" to review.</div>';
      return;
    }

    listEl.innerHTML = visible.map(function (it) {
      var m = EWF.getModuleMeta(it.module);
      var meta = EWF.getItemStarMeta(it);
      var statusCls = meta.done ? "status-done" : (meta.partial ? "status-seen" : "");
      var statusBadge = meta.done
        ? '<span class="status-pill done">✅ Done</span>'
        : (meta.partial ? '<span class="status-pill seen">👀 In Progress</span>' : "");
      var starsHtml = "";
      for (var i = 0; i < meta.totalQ; i++) {
        starsHtml += '<span class="' + (i < meta.stars ? "star-on" : "star-off") + '">★</span>';
      }
      return (
        '<button type="button" class="list-item ' + statusCls + " " + (it.id === st.selectedId ? "active" : "") + '" style="--item-soft:' + m.soft + '" data-item-id="' + EWF.esc(it.id) + '">' +
          '<div class="list-icon-box" aria-hidden="true">' + EWF.esc(it.icon || m.icon) + "</div>" +
          '<div class="list-item-main">' +
            '<div class="list-item-top">' +
              '<div class="list-item-title">' + EWF.esc(it.title) + "</div>" +
              statusBadge +
            "</div>" +
            (it.preview ? '<div class="list-item-preview">' + EWF.esc(it.preview) + "</div>" : "") +
            '<div class="list-item-meta">' +
              '<div class="list-meta-left">' +
                (st.viewMode !== "skill" ? '<span class="mini-mod-tag">' + EWF.esc(m.short) + "</span>" : "") +
                "<span>P" + it.grade + "</span>" +
              "</div>" +
              '<div class="list-stars">' + starsHtml + "</div>" +
            "</div>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    listEl.querySelectorAll(".list-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.selectedId = btn.dataset.itemId;
        renderAll();
        if (window.innerWidth <= 960) {
          var mc = document.getElementById("mainCol");
          if (mc) mc.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  function renderSpeedControls() {
    return (
      '<div class="speed-group">' +
        "<span>UK Speed</span>" +
        EWF.SPEEDS.map(function (s) {
          return (
            '<button type="button" class="speed-btn ' + (st.speed === s.key ? "active" : "") + '" data-speed="' + s.key + '">' +
              EWF.esc(s.label) + " (" + EWF.esc(s.short) + ")" +
            "</button>"
          );
        }).join("") +
      "</div>"
    );
  }

  function renderMain(items) {
    var main = document.getElementById("mainCol");
    if (!items.length) {
      main.innerHTML =
        '<div class="card empty-box">' +
          '<div style="font-size:40px;margin-bottom:8px;">✏️</div>' +
          "<div>No lessons match your current filter.</div>" +
          '<div style="font-size:14px;margin-top:6px;">Select "All" grades or clear your search text.</div>' +
        "</div>";
      return;
    }

    var currentIndex = items.findIndex(function (it) { return it.id === st.selectedId; });
    if (currentIndex < 0) {
      currentIndex = 0;
      st.selectedId = items[0].id;
    }
    var item = items[currentIndex];
    EWF.applyThemeForItem(item);

    var mod = EWF.getModuleMeta(item.module);
    var prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
    var nextItem = currentIndex < items.length - 1 ? items[currentIndex + 1] : null;
    var isLabUpgraded = Boolean(st.labUpgraded[item.id]);
    var saved = EWF.isFav(item.id);
    var ba = item.beforeAfter || {};
    var ttsTitle = item.speakTitle || item.title;

    main.innerHTML =
      '<section class="card">' +
        '<div class="card-top-bar">' +
          '<div class="badge-group">' +
            '<span class="tag-pill">' + EWF.esc(mod.name) + "</span>" +
            '<span class="grade-pill">P' + item.grade + "</span>" +
            (item.grammarType ? '<span class="grade-pill" style="background:' + mod.soft + ';">🔧 ' + EWF.esc(item.grammarType) + "</span>" : "") +
            (item.essaySlot ? '<span class="grade-pill" style="background:#fff9db;">📝 ' + EWF.esc(item.essaySlot) + "</span>" : "") +
          "</div>" +
          '<div class="badge-group">' +
            '<button type="button" class="btn-tts-sm" id="saveCardImgBtn">🖼️ Study Card</button>' +
            '<button type="button" class="fav-btn ' + (saved ? "saved" : "") + '" id="toggleFavBtn">' +
              (saved ? "⭐ Saved" : "☆ Save to Vault") +
            "</button>" +
          "</div>" +
        "</div>" +
        '<div class="hero-box">' +
          '<h1 class="hero-title">' + EWF.esc(item.icon || mod.icon) + " " + EWF.esc(item.title) + "</h1>" +
          (item.preview ? '<div class="hero-preview-sub">' + EWF.esc(item.preview) + "</div>" : "") +
          (item.formula ? (
            '<div class="hero-formula">' +
              "<span>✨ Golden Formula: " + EWF.esc(item.formula) + "</span>" +
              EWF.ttsMini("Golden Formula: " + item.formula, "hero-formula") +
            "</div>"
          ) : "") +
        "</div>" +
        '<div class="audio-row">' +
          '<button type="button" class="btn-tts" data-tts-id="hero-uk" data-tts-text="' + EWF.esc(ttsTitle) + '">🔊 Listen (UK English)</button>' +
          renderSpeedControls() +
        "</div>" +
      "</section>" +

      '<section class="card decode-split">' +
        '<div class="decode-body">' +
          '<span class="section-pill">🔎 Key Idea · Crystal Clear</span>' +
          '<div class="decode-block">' +
            '<div class="decode-label">' +
              "<span>Core Rule</span>" +
              EWF.ttsMini(item.coreRule, "core-rule-tts") +
            "</div>" +
            '<div class="decode-text">' + EWF.esc(item.coreRule || "") + "</div>" +
            EWF.zhTipHtml(item.zhTip, "cls-core-" + item.id) +
          "</div>" +
          '<div class="decode-block main-mean">' +
            '<div class="decode-label">' +
              "<span>Why It Scores Higher</span>" +
              EWF.ttsMini(item.meaning, "mean-tts") +
            "</div>" +
            '<div class="decode-text">' + EWF.esc(item.meaning || "") + "</div>" +
          "</div>" +
          (item.teacherTip ? (
            '<div class="tone-note text-with-tts">' +
              '<span class="twt-body">💡 <b>Teacher Tip:</b> ' + EWF.esc(item.teacherTip) + "</span>" +
              EWF.ttsMini(item.teacherTip, "teacher-tip-tts") +
            "</div>"
          ) : "") +
        "</div>" +
        EWF.renderTheaterPanel(item) +
      "</section>" +

      '<section class="card lab-card">' +
        '<div class="lab-header">' +
          '<div class="lab-title">✨ Writing Upgrade Lab <span class="grade-pill" style="font-size:12px;">Before &amp; After</span></div>' +
          '<button type="button" class="magic-btn ' + (isLabUpgraded ? "upgraded" : "") + '" id="labMagicBtn">' +
            (isLabUpgraded ? "✅ Upgraded! Hide" : "🪄 Tap to Upgrade!") +
          "</button>" +
        "</div>" +
        '<div class="ba-grid">' +
          '<div class="ba-box before">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
              '<span class="ba-tag">📄 Plain Writing (Before)</span>' +
              EWF.ttsMini(ba.before || "", "ba-before-tts") +
            "</div>" +
            '<p class="ba-text">' + EWF.esc(ba.before || "") + "</p>" +
          "</div>" +
          (isLabUpgraded
            ? (
                '<div class="ba-box after">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">' +
                    '<span class="ba-tag">🌟 Top-Mark Upgrade (After)</span>' +
                    EWF.ttsBtnSm(ba.after || "", "ba-after-tts", "🔊 Hear") +
                  "</div>" +
                  '<p class="ba-text">' + EWF.highlightKeyword(ba.after || "", item) + "</p>" +
                "</div>"
              )
            : (
                '<div class="ba-box after locked" id="labUnlockBox" role="button" tabindex="0">' +
                  '<div style="font-size:28px;margin-bottom:4px;">🪄</div>' +
                  '<div style="font-size:15px;font-weight:900;">Tap to see how "' + EWF.esc(item.title) + '" upgrades this sentence!</div>' +
                "</div>"
              )) +
        "</div>" +
        '<div class="lab-footer">' +
          '<div class="writing-tip text-with-tts">' +
            '<span class="twt-body">📝 <b>Exam Tip:</b> ' + EWF.esc(ba.tip || "") + "</span>" +
            EWF.ttsMini(ba.tip || "", "ba-tip-tts") +
          "</div>" +
          '<div class="writing-tags">' +
            (item.themes || []).map(function (tk) {
              return '<button type="button" class="wtag-btn theme-tag" data-jump-theme="' + EWF.esc(tk) + '">' + EWF.esc(findThemeLabel(tk)) + "</button>";
            }).join("") +
            (item.erTags || []).map(function (ek) {
              return '<button type="button" class="wtag-btn" data-jump-er="' + EWF.esc(ek) + '">' + EWF.esc(findErLabel(ek)) + "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="card">' +
        '<span class="section-pill">🏫 School &amp; Home Examples · ⚠️ Chinglish Trap</span>' +
        '<div class="ex-grid">' +
          (item.examples || []).map(function (ex, ei) {
            var badgeIcon = /school/i.test(ex.ctx) ? "🏫" : "🏠";
            return (
              '<div class="ex-box">' +
                '<div class="ex-head">' +
                  '<span class="ctx-badge">' + badgeIcon + " " + EWF.esc(ex.ctx) + "</span>" +
                  EWF.ttsBtnSm(ex.s, "ex-" + ei + "-tts", "🔊 Listen") +
                "</div>" +
                '<p class="ex-sentence">' + EWF.highlightKeyword(ex.s, item) + "</p>" +
                '<div class="ex-explain text-with-tts">' +
                  '<span class="twt-body">💡 ' + EWF.esc(ex.e || "") + "</span>" +
                  EWF.ttsMini(ex.e || "", "ex-" + ei + "-exp-tts") +
                "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
        (item.misuse ? (
          '<div class="misuse-box">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<div class="misuse-title">⚠️ Common Mistake / Chinglish Trap (Do NOT write this!)</div>' +
              EWF.ttsMini("Watch out! " + item.misuse.why, "misuse-tts", "🔊 Tip") +
            "</div>" +
            '<div class="misuse-bad">❌ ' + EWF.esc(item.misuse.bad) + "</div>" +
            '<div class="misuse-why">👉 ' + EWF.esc(item.misuse.why) + "</div>" +
            EWF.zhTipHtml(item.misuse.zhTip, "cls-mis-" + item.id) +
          "</div>"
        ) : "") +
      "</section>" +

      EWF.renderClassicQuizCard(item) +

      '<div class="bottom-nav">' +
        '<button type="button" class="nav-step-btn" id="prevStepBtn" ' + (prevItem ? "" : "disabled") + ">" +
          "← Previous" + (prevItem ? ": " + EWF.esc(prevItem.title) : "") +
        "</button>" +
        '<button type="button" class="nav-step-btn primary" id="nextStepBtn" ' + (nextItem ? "" : "disabled") + ">" +
          "Next" + (nextItem ? ": " + EWF.esc(nextItem.title) : "") + " →" +
        "</button>" +
      "</div>";

    EWF.bindTheaterEvents(main, item, function () { renderMain(items); });
    EWF.bindClassicQuizEvents(main, item, function () { renderMain(items); }, function () {
      renderHeader();
      renderSidebar(items);
    });

    var toggleLab = function () {
      st.labUpgraded[item.id] = !st.labUpgraded[item.id];
      renderMain(items);
    };
    var lb = document.getElementById("labMagicBtn");
    var lu = document.getElementById("labUnlockBox");
    if (lb) lb.addEventListener("click", toggleLab);
    if (lu) lu.addEventListener("click", toggleLab);

    document.getElementById("saveCardImgBtn").addEventListener("click", function () {
      if (typeof EWF.openStudyCardPreview === "function") EWF.openStudyCardPreview(item);
      else EWF.showToast("🖼️ PNG Study Card requires engine-arena.js!");
    });
    document.getElementById("toggleFavBtn").addEventListener("click", function () {
      EWF.toggleFav(item.id);
      renderHeader();
      renderMain(items);
    });

    main.querySelectorAll("[data-jump-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.viewMode = "theme";
        st.themeKey = btn.dataset.jumpTheme;
        st.grade = 0;
        renderAll();
        EWF.showToast("🎒 Opened Theme Bank: " + findThemeLabel(st.themeKey));
      });
    });
    main.querySelectorAll("[data-jump-er]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        EWF.stopSpeech();
        st.viewMode = "er";
        st.erKey = btn.dataset.jumpEr;
        st.grade = 0;
        renderAll();
        EWF.showToast("🚑 Opened Chinglish ER: " + findErLabel(st.erKey));
      });
    });

    main.querySelectorAll("[data-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        st.speed = btn.dataset.speed;
        EWF.store.speed = st.speed;
        EWF.saveStore();
        main.querySelectorAll("[data-speed]").forEach(function (b) {
          b.classList.toggle("active", b.dataset.speed === st.speed);
        });
        EWF.showToast("🔊 UK Voice speed set to " + EWF.getSpeedObj().label + " (" + EWF.getSpeedObj().short + ")");
      });
    });

    if (prevItem) {
      document.getElementById("prevStepBtn").addEventListener("click", function () {
        EWF.stopSpeech();
        st.selectedId = prevItem.id;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (nextItem) {
      document.getElementById("nextStepBtn").addEventListener("click", function () {
        EWF.stopSpeech();
        st.selectedId = nextItem.id;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* =========================================================================
     5. PARENT & TEACHER TOOLBOX MODAL
     ========================================================================= */
  function openParentModal(bypassLock) {
    EWF.stopSpeech();
    var modal = document.getElementById("parentModal");
    var title = document.getElementById("parentModalTitle");
    var body = document.getElementById("parentContent");

    if (EWF.store.parentMathLock && !bypassLock) {
      var a = 6 + Math.floor(Math.random() * 6);
      var b = 5 + Math.floor(Math.random() * 6);
      var ans = a + b;
      var choices = EWF.shuffleArr([ans, ans + 2, ans - 1]);
      title.textContent = "🔒 Parent Check";
      body.innerHTML =
        '<div style="text-align:center;padding:10px 6px;">' +
          '<p style="font-size:15px;font-weight:700;color:var(--muted);margin-bottom:14px;">' +
            "Quick parent gate to prevent accidental setting changes:" +
          "</p>" +
          '<div style="font-size:32px;font-weight:900;margin-bottom:16px;">' + a + " ＋ " + b + " ＝ ?</div>" +
          '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
            choices.map(function (num) {
              return '<button type="button" class="tool-btn yellow" data-gate-ans="' + num + '" style="min-width:86px;min-height:50px;font-size:20px;">' + num + "</button>";
            }).join("") +
          "</div>" +
        "</div>";
      body.querySelectorAll("[data-gate-ans]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (Number(btn.dataset.gateAns) === ans) openParentModal(true);
          else EWF.showToast("Try again!");
        });
      });
      modal.classList.add("open");
      return;
    }

    var curLesson = st.kidScreen === "lesson" ? EWF.findItemById(st.kidLessonId) : null;
    title.textContent = "⚙️ Parent & Teacher Toolbox";
    body.innerHTML =
      '<div class="parent-section">' +
        '<div class="parent-section-title">🖥️ Interface Mode</div>' +
        '<div class="parent-choice-row">' +
          '<button type="button" class="p-pill-btn ' + (st.uiMode === "kid" ? "active" : "") + '" id="pModeKidBtn">🧸 Kids Adventure Mode (Storybook)</button>' +
          '<button type="button" class="p-pill-btn ' + (st.uiMode === "classic" ? "active" : "") + '" id="pModeClassicBtn">📚 Full Toolbox / Themes / ER</button>' +
        "</div>" +
      "</div>" +

      '<div class="parent-section">' +
        '<div class="parent-section-title">🎓 Filter Kids Mode by Hong Kong Primary Grade</div>' +
        '<div class="parent-choice-row">' +
          EWF.GRADES.map(function (g) {
            return (
              '<button type="button" class="p-pill-btn ' + (st.kidGrade === g.num ? "active" : "") + '" data-p-grade="' + g.num + '">' +
                (g.num === 0 ? ("All (" + EWF.getAllItems().length + " lessons)") : g.label) +
              "</button>"
            );
          }).join("") +
        "</div>" +
      "</div>" +

      '<div class="parent-section">' +
        '<div class="parent-section-title">🇬🇧 Language Immersion &amp; UK Voice Settings</div>' +
        '<div class="parent-choice-row" style="margin-bottom:10px;">' +
          '<button type="button" class="p-pill-btn ' + (st.lockEnglishOnly ? "active" : "") + '" id="pLockEnBtn">' +
            (st.lockEnglishOnly ? "🔒 100% English Locked (No 中文 tips / Translate)" : "💡 中文小貼士 &amp; Highlight Translate: ON") +
          "</button>" +
          '<button type="button" class="p-pill-btn ' + (st.autoRead ? "active" : "") + '" id="pAutoReadBtn">' +
            "🤖 Auto-Read: " + (st.autoRead ? "ON" : "OFF") +
          "</button>" +
        "</div>" +
        '<div class="parent-choice-row" style="margin-bottom:10px;align-items:center;">' +
          '<span style="font-size:13px;font-weight:800;color:var(--muted);">Default UK Voice Speed:</span>' +
          EWF.SPEEDS.map(function (s) {
            return '<button type="button" class="p-pill-btn ' + (st.speed === s.key ? "active" : "") + '" data-p-speed="' + s.key + '">' + EWF.esc(s.label) + " (" + EWF.esc(s.short) + ")</button>";
          }).join("") +
        "</div>" +
        '<label style="display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:800;cursor:pointer;">' +
          '<input type="checkbox" id="pLockCheck" ' + (EWF.store.parentMathLock ? "checked" : "") + " />" +
          "Keep simple maths gate before opening Parent Toolbox" +
        "</label>" +
      "</div>" +

      '<div class="parent-section">' +
        '<div class="parent-section-title">👧 Student Profile (Multi-User Progress)</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<input type="text" id="pNameInput" class="name-input" style="width:170px;" maxlength="16" placeholder="Student\'s name" value="' + EWF.esc(EWF.hasCustomName() ? st.playerName : "") + '" />' +
          '<button type="button" class="tool-btn yellow" id="pNameRenameBtn">✏️ Rename Current</button>' +
          '<button type="button" class="tool-btn" id="pNameSwitchBtn">➕ Switch / New</button>' +
        "</div>" +
      "</div>" +

      '<div class="parent-section">' +
        '<div class="parent-section-title">🧰 Quick Tools</div>' +
        '<div class="parent-choice-row">' +
          '<button type="button" class="tool-btn" id="pJumpThemeBtn">🎒 Theme Bank</button>' +
          '<button type="button" class="tool-btn" id="pJumpErBtn">🚑 Chinglish ER</button>' +
          '<button type="button" class="tool-btn" id="pJumpFavBtn">⭐ Writing Vault</button>' +
          '<button type="button" class="tool-btn yellow" id="pJumpRankBtn">🔊 UK Voice &amp; Progress</button>' +
          (curLesson ? '<button type="button" class="tool-btn" id="pSavePngBtn">🖼️ Save Study Card</button>' : "") +
        "</div>" +
      "</div>";

    body.querySelector("#pModeKidBtn").addEventListener("click", function () {
      st.uiMode = "kid"; EWF.store.uiMode = "kid"; EWF.saveStore();
      modal.classList.remove("open"); renderAll();
      EWF.showToast("🧸 Switched to Kids Adventure Mode");
    });
    body.querySelector("#pModeClassicBtn").addEventListener("click", function () {
      st.uiMode = "classic"; EWF.store.uiMode = "classic"; EWF.saveStore();
      modal.classList.remove("open"); renderAll();
      EWF.showToast("📚 Switched to Full Toolbox Mode");
    });
    body.querySelectorAll("[data-p-grade]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        st.kidGrade = Number(btn.dataset.pGrade);
        EWF.store.kidGrade = st.kidGrade;
        st.kidScreen = "home";
        EWF.saveStore();
        openParentModal(true);
        renderAll();
        EWF.showToast("🎓 Kids Mode Grade set to: " + EWF.getGradeLabel(st.kidGrade));
      });
    });
    body.querySelector("#pLockEnBtn").addEventListener("click", function () {
      st.lockEnglishOnly = !st.lockEnglishOnly;
      EWF.store.lockEnglishOnly = st.lockEnglishOnly;
      EWF.applyEnglishLockClass();
      EWF.saveStore();
      openParentModal(true);
      renderAll();
      EWF.showToast(st.lockEnglishOnly ? "🔒 100% English Mode Locked (Chinese tips & translate hidden)" : "💡 Chinese tips & highlight translate enabled");
    });
    body.querySelector("#pAutoReadBtn").addEventListener("click", function () {
      st.autoRead = !st.autoRead; EWF.store.autoRead = st.autoRead; EWF.saveStore();
      openParentModal(true); renderAll();
    });
    body.querySelectorAll("[data-p-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        st.speed = btn.dataset.pSpeed; EWF.store.speed = st.speed; EWF.saveStore();
        openParentModal(true); renderAll();
      });
    });
    body.querySelector("#pLockCheck").addEventListener("change", function (e) {
      EWF.store.parentMathLock = e.target.checked; EWF.saveStore();
    });
    body.querySelector("#pNameRenameBtn").addEventListener("click", function () {
      var val = body.querySelector("#pNameInput").value.trim();
      if (!val) { EWF.showToast("Please enter a name!"); return; }
      EWF.setPlayerName(val, true);
      syncTopNameInput();
      renderAll();
      EWF.showToast("✏️ Renamed profile to: " + val);
    });
    body.querySelector("#pNameSwitchBtn").addEventListener("click", function () {
      var val = body.querySelector("#pNameInput").value.trim();
      if (!val) { EWF.showToast("Please enter a name!"); return; }
      EWF.setPlayerName(val, false);
      syncTopNameInput();
      renderAll();
      EWF.showToast("👋 Switched profile to: " + val);
    });
    body.querySelector("#pJumpThemeBtn").addEventListener("click", function () {
      st.uiMode = "classic"; EWF.store.uiMode = "classic"; st.viewMode = "theme"; EWF.saveStore();
      modal.classList.remove("open"); renderAll();
    });
    body.querySelector("#pJumpErBtn").addEventListener("click", function () {
      st.uiMode = "classic"; EWF.store.uiMode = "classic"; st.viewMode = "er"; EWF.saveStore();
      modal.classList.remove("open"); renderAll();
    });
    body.querySelector("#pJumpFavBtn").addEventListener("click", function () {
      modal.classList.remove("open"); openFavModal();
    });
    body.querySelector("#pJumpRankBtn").addEventListener("click", function () {
      modal.classList.remove("open"); openRankModal(true);
    });
    var pngBtn = body.querySelector("#pSavePngBtn");
    if (pngBtn && curLesson) {
      pngBtn.addEventListener("click", function () {
        modal.classList.remove("open");
        if (typeof EWF.openStudyCardPreview === "function") EWF.openStudyCardPreview(curLesson);
        else EWF.showToast("🖼️ PNG Study Card requires engine-arena.js!");
      });
    }

    modal.classList.add("open");
  }

  /* =========================================================================
     6. PROGRESS, DATABASE STATUS & UK VOICE DIAGNOSTICS MODAL
     ========================================================================= */
  function openRankModal(focusVoice) {
    EWF.getPlayerRecord(st.playerName);
    var activeKey = EWF.getActivePlayerKey(st.playerName);
    var namedExist = EWF.getSavedPlayerNames().length > 0;

    var rows = Object.keys(EWF.store.players).filter(function (key) {
      if (key === EWF.DEFAULT_GUEST_KEY && namedExist && activeKey !== EWF.DEFAULT_GUEST_KEY) {
        var g = EWF.store.players[key] || {};
        if (!(g.points > 0)) return false;
      }
      return true;
    }).map(function (key) {
      var rec = EWF.store.players[key] || {};
      var stars = 0;
      Object.keys(rec.answers || {}).forEach(function (id) {
        var qMap = rec.answers[id] || {};
        stars += Object.keys(qMap).filter(function (k) { return Boolean(qMap[k]); }).length;
      });
      return {
        key: key,
        label: key === EWF.DEFAULT_GUEST_KEY ? "Guest (Tap Name to personalise)" : key,
        stars: stars,
        points: rec.points || 0,
        bestCombo: rec.bestCombo || 0,
        stickers: (rec.stickers || []).length,
        buddy: (rec.stickers || []).indexOf(rec.buddy) >= 0 ? EWF.findSticker(rec.buddy) : null
      };
    }).sort(function (a, b) { return (b.points - a.points) || (b.stars - a.stars); });

    var ukVoices = EWF.UKVoice.list();
    var pickedUk = EWF.UKVoice.pick();
    var savedUk = (EWF.store.voicePrefs && EWF.store.voicePrefs.ukVoice) || "";
    var hkVoices = EWF.HKVoice ? EWF.HKVoice.list() : [];
    var pickedHk = EWF.HKVoice ? EWF.HKVoice.pick() : null;
    var savedHk = (EWF.store.voicePrefs && EWF.store.voicePrefs.hkVoice) || "";
    var savedMode = (EWF.store.voicePrefs && EWF.store.voicePrefs.mode) || "smart";
    var medals = ["🥇", "🥈", "🥉"];

    document.getElementById("rankContent").innerHTML =
      '<div style="background:#e3fafc;border:2px solid var(--ink);border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;margin-bottom:14px;">' +
        "🔒 <b>Isolated Storage Active:</b> Progress is saved under <b>" + EWF.STORAGE_KEY + "</b> and will never overwrite your Chinese learning apps." +
      "</div>" +

      '<table class="rank-table">' +
        "<thead><tr><th>#</th><th>Name</th><th>Points</th><th>Stars</th><th>Stickers</th><th>Streak</th></tr></thead>" +
        "<tbody>" +
          rows.map(function (r, i) {
            var isCur = r.key === activeKey;
            return (
              '<tr style="' + (isCur ? "background:#fff7d6;font-weight:900;" : "") + '">' +
                "<td>" + (medals[i] || (i + 1)) + "</td>" +
                "<td>" + (r.buddy ? r.buddy.emoji + " " : "") + EWF.esc(r.label) + (isCur ? " (Active)" : "") + "</td>" +
                "<td>" + r.points + " pts</td>" +
                "<td>" + r.stars + " ★</td>" +
                "<td>" + r.stickers + "/" + EWF.STICKERS.length + "</td>" +
                "<td>" + (r.bestCombo > 0 ? "🔥 " + r.bestCombo : "—") + "</td>" +
              "</tr>"
            );
          }).join("") +
        "</tbody>" +
      "</table>" +

      '<div style="font-size:14px;font-weight:900;margin-bottom:6px;">📦 5-Unit Database Status (' + EWF.getAllItems().length + " lessons loaded)</div>" +
      '<div class="status-grid">' +
        EWF.MODULES.map(function (m) {
          var info = EWF.DB_META[m.key];
          return (
            '<div class="status-chip">' +
              "<span>" + EWF.esc(m.name) + "</span>" +
              '<span style="color:' + (info.external ? "#1b8a4b" : "#1971c2") + ';">' + info.count + " (" + (info.external ? "Full" : "Demo") + ")</span>" +
            "</div>"
          );
        }).join("") +
      "</div>" +

      '<div id="voiceDiagBox" class="voice-diag-box">' +
        '<div style="font-size:15.5px;font-weight:900;margin-bottom:8px;">🇬🇧 Pure British English (en-GB) Voice Engine</div>' +
        '<div style="font-size:13.5px;margin-bottom:10px;line-height:1.65;">' +
          "<div><strong>Locked UK Voice:</strong> " +
            (pickedUk
              ? '<span style="color:#156d3b;font-weight:900;">✓ ' + EWF.esc(pickedUk.name) + " (" + EWF.esc(pickedUk.lang) + ")</span>"
              : '<span style="color:#c92a3e;font-weight:900;">✗ No en-GB voice found (falling back to en-GB tag)</span>') +
          "</div>" +
          "<div><strong>Current Speed:</strong> " + EWF.esc(EWF.getSpeedObj().label) + " (" + EWF.esc(EWF.getSpeedObj().short) + " — Default 0.80x)</div>" +
        "</div>" +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px;">' +
          '<label style="font-size:12.5px;font-weight:800;">' +
            "Preferred UK Voice (Edge: Ryan/Sonia · iPad: Daniel/Arthur/Serena):" +
            '<select id="ukVoiceSelect" style="width:100%;margin-top:4px;padding:7px 9px;border:1.8px solid var(--ink);border-radius:8px;background:#fff;font-size:13px;">' +
              '<option value="">Auto-Pick Best UK Voice (Recommended)</option>' +
              ukVoices.map(function (v) {
                return '<option value="' + EWF.esc(v.name) + '" ' + (v.name === savedUk ? "selected" : "") + ">" + EWF.esc(v.name) + " (" + EWF.esc(v.lang) + ")</option>";
              }).join("") +
            "</select>" +
          "</label>" +
          '<label style="font-size:12.5px;font-weight:800;">' +
            "Safari / Browser Voice Strategy:" +
            '<select id="ukModeSelect" style="width:100%;margin-top:4px;padding:7px 9px;border:1.8px solid var(--ink);border-radius:8px;background:#fff;font-size:13px;">' +
              '<option value="smart" ' + (savedMode === "smart" ? "selected" : "") + ">Strategy A: Smart en-GB Voice Lock + 40ms Guard (Recommended)</option>" +
              '<option value="lang-only" ' + (savedMode === "lang-only" ? "selected" : "") + ">Strategy B: System en-GB Tag Only</option>" +
            "</select>" +
          "</label>" +
        "</div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn-tts-sm" id="testUkVoiceBtn" data-tts-id="diag-uk" data-tts-manual="1">🔊 Test UK Voice (0.8x Clear)</button>' +
        "</div>" +
        '<div style="margin-top:12px;padding-top:12px;border-top:2px dashed #bcd4ee;">' +
          '<div style="font-size:14.5px;font-weight:900;margin-bottom:6px;">🇭🇰 Cantonese Helper Voice (廣東話輔助朗讀)</div>' +
          '<div style="font-size:13px;margin-bottom:8px;"><strong>Active HK Cantonese Voice:</strong> ' +
            (pickedHk
              ? '<span style="color:#156d3b;font-weight:900;">✓ ' + EWF.esc(pickedHk.name) + " (" + EWF.esc(pickedHk.lang) + ")</span>"
              : '<span style="color:#b75a00;font-weight:900;">System zh-HK default</span>') +
          "</div>" +
          '<label style="display:block;font-size:12.5px;font-weight:800;margin-bottom:8px;">' +
            "Preferred Cantonese Voice (Edge: HiuGaai/WanLung · iPad: Sinji 善怡):" +
            '<select id="hkVoiceSelect" style="width:100%;margin-top:4px;padding:7px 9px;border:1.8px solid var(--ink);border-radius:8px;background:#fff;font-size:13px;">' +
              '<option value="">Auto-Pick Best HK Cantonese Voice (Recommended)</option>' +
              hkVoices.map(function (v) {
                return '<option value="' + EWF.esc(v.name) + '" ' + (v.name === savedHk ? "selected" : "") + ">" + EWF.esc(v.name) + " (" + EWF.esc(v.lang) + ")</option>";
              }).join("") +
            "</select>" +
          "</label>" +
          '<button type="button" class="tts-yue-btn" id="testHkVoiceBtn" data-tts-id="diag-hk" data-tts-manual="1">🔊 測試廣東話朗讀</button>' +
        "</div>" +
        '<div class="ipad-voice-tip">' +
          "📱 <b>iPad Safari Tip (家長貼士):</b> For the clearest British accent on iPad, open <b>Settings → Accessibility → Spoken Content → Voices → English (UK)</b> and download Enhanced <b>Daniel</b>, <b>Arthur</b> or <b>Serena</b>." +
          "<br/>（iPad 家長可到「設定 → 輔助使用 → 朗讀內容 → 聲音」分別下載 <b>英文（英國）</b>增強版 Daniel / Arthur，以及 <b>中文（香港）</b>增強版 <b>善怡 Sinji</b>，英式英語同廣東話都會超自然清晰！）" +
        "</div>" +
      "</div>";

    document.getElementById("ukVoiceSelect").addEventListener("change", function (e) {
      EWF.store.voicePrefs.ukVoice = e.target.value;
      EWF.saveStore();
      EWF.updateVoiceStatusBtn();
      EWF.showToast("Updated UK English voice preference");
    });
    document.getElementById("ukModeSelect").addEventListener("change", function (e) {
      EWF.store.voicePrefs.mode = e.target.value;
      EWF.saveStore();
      EWF.showToast("Updated voice strategy");
    });
    document.getElementById("testUkVoiceBtn").addEventListener("click", function () {
      var who = EWF.hasCustomName() ? (", " + EWF.getFriendlyName()) : "";
      EWF.speakUK("Welcome" + who + "! Let us upgrade boring words into brilliant British English sentences.", "diag-uk");
    });
    var hkSel = document.getElementById("hkVoiceSelect");
    if (hkSel) {
      hkSel.addEventListener("change", function (e) {
        EWF.store.voicePrefs.hkVoice = e.target.value;
        EWF.saveStore();
        EWF.showToast("已更新廣東話聲線設定");
      });
    }
    var testHk = document.getElementById("testHkVoiceBtn");
    if (testHk) {
      testHk.addEventListener("click", function () {
        if (typeof EWF.speakCantonese === "function") {
          EWF.speakCantonese("你好！反白選取英文生字翻譯做繁體中文之後，撳呢個掣就可以聽廣東話朗讀喇！", "diag-hk");
        }
      });
    }

    document.getElementById("rankModal").classList.add("open");
    if (focusVoice) {
      var box = document.getElementById("voiceDiagBox");
      if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  /* =========================================================================
     7. SAVED WRITING VAULT FALLBACK (UPGRADED AUTOMATICALLY BY engine-arena.js)
     ========================================================================= */
  function openFavModal() {
    if (typeof EWF.openArenaFavModal === "function") {
      EWF.openArenaFavModal();
      return;
    }
    var favIds = EWF.getPlayerRecord(st.playerName).favs || [];
    var items = favIds.map(EWF.findItemById).filter(Boolean);
    var box = document.getElementById("favContent");
    if (!items.length) {
      box.innerHTML = '<div class="empty-box" style="padding:26px 10px;">Your Writing Vault is empty!<br/>Tap "☆ Save to Vault" on any lesson to bookmark it here.</div>';
    } else {
      box.innerHTML = items.map(function (it, idx) {
        var m = EWF.getModuleMeta(it.module);
        return (
          '<div class="flip-card-wrap" style="cursor:default;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
              '<div><span class="tag-pill" style="background:' + m.color + ';font-size:11px;">' + EWF.esc(m.short) + '</span> <strong style="font-size:16px;margin-left:4px;">' + EWF.esc(it.title) + "</strong></div>" +
              '<div style="display:flex;gap:6px;">' +
                EWF.ttsMini((it.speakTitle || it.title) + ". " + (it.beforeAfter ? it.beforeAfter.after : ""), "fav-basic-" + idx, "🔊") +
                '<button type="button" class="btn-tts-sm" data-fav-jump="' + EWF.esc(it.id) + '">Open →</button>' +
              "</div>" +
            "</div>" +
            '<div style="font-size:13.5px;background:#fff9db;padding:8px 10px;border-radius:9px;font-weight:700;">🌟 ' + EWF.esc(it.beforeAfter ? it.beforeAfter.after : it.meaning) + "</div>" +
          "</div>"
        );
      }).join("");
      box.querySelectorAll("[data-fav-jump]").forEach(function (btn) {
        btn.addEventListener("click", function () { jumpToStudyItem(btn.dataset.favJump); });
      });
    }
    document.getElementById("favModal").classList.add("open");
  }

  /* =========================================================================
     8. MASTER RENDER ROUTER & STATIC EVENT BINDINGS
     ========================================================================= */
  function renderAll() {
    EWF.applyEnglishLockClass();
    var kidEl = document.getElementById("kidShell");
    var classicEl = document.getElementById("classicShell");
    if (st.uiMode === "kid") {
      classicEl.classList.add("hidden");
      kidEl.classList.remove("hidden");
      renderKidShell();
      return;
    }

    kidEl.classList.add("hidden");
    classicEl.classList.remove("hidden");
    renderHeader();

    var studyEl = document.getElementById("studyWorkspace");
    var stageEl = document.getElementById("fullStage");

    if (st.viewMode === "quiz") {
      studyEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      if (typeof EWF.renderQuizStage === "function") EWF.renderQuizStage();
      else renderStage2Placeholder(stageEl, "🎯 Quiz Arena", "Add engine-arena.js into this folder to unlock Quiz Arena!", false);
    } else if (st.viewMode === "stickers") {
      studyEl.classList.add("hidden");
      stageEl.classList.remove("hidden");
      if (typeof EWF.renderStickersStage === "function") EWF.renderStickersStage();
      else renderStage2Placeholder(stageEl, "🎨 Sticker Book", "Add engine-arena.js into this folder to unlock Stickers!", false);
    } else {
      stageEl.classList.add("hidden");
      studyEl.classList.remove("hidden");
      var items = getCurrentItems();
      if (!items.some(function (it) { return it.id === st.selectedId; })) {
        st.selectedId = items.length ? items[0].id : null;
      }
      renderSidebar(items);
      renderMain(items);
    }
  }

  function bindStaticControls() {
    ["viewSkillBtn", "viewThemeBtn", "viewErBtn", "viewQuizBtn", "viewStickersBtn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", function (e) {
        EWF.stopSpeech();
        var targetView = e.currentTarget.dataset.view;
        st.viewMode = targetView;
        if (targetView === "quiz" && st.qz.screen === "done") st.qz.screen = "hub";
        renderAll();
      });
    });

    var nameInput = document.getElementById("playerNameInput");
    if (nameInput) {
      syncTopNameInput();
      nameInput.addEventListener("change", function () {
        var val = nameInput.value.trim();
        if (!val) {
          syncTopNameInput();
          return;
        }
        EWF.setPlayerName(val, !EWF.hasCustomName());
        syncTopNameInput();
        renderAll();
        EWF.showToast("👋 Switched profile to: " + val);
      });
    }

    var searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        st.search = e.target.value;
        st.selectedId = null;
        renderAll();
      });
    }

    document.getElementById("rankBtn").addEventListener("click", function () { openRankModal(false); });
    document.getElementById("voiceStatusBtn").addEventListener("click", function () { openRankModal(true); });
    document.getElementById("favDrawerBtn").addEventListener("click", openFavModal);
    document.getElementById("classicParentBtn").addEventListener("click", function () { openParentModal(false); });

    document.getElementById("switchToKidBtn").addEventListener("click", function () {
      EWF.stopSpeech();
      st.uiMode = "kid";
      EWF.store.uiMode = "kid";
      st.kidScreen = "home";
      EWF.saveStore();
      renderAll();
      EWF.showToast("🧸 Switched to Kids Adventure Mode!");
    });

    document.getElementById("buddyBadge").addEventListener("click", function () {
      EWF.stopSpeech();
      st.viewMode = "stickers";
      renderAll();
    });

    document.getElementById("brandHome").addEventListener("click", function () {
      EWF.stopSpeech();
      st.viewMode = "skill";
      st.moduleKey = "mod1";
      st.grade = 0;
      st.search = "";
      if (searchInput) searchInput.value = "";
      st.selectedId = null;
      renderAll();
    });

    document.getElementById("sidebarToggleBtn").addEventListener("click", function () {
      st.sidebarOpen = !st.sidebarOpen;
      renderSidebar(getCurrentItems());
    });
    document.getElementById("hideDoneBtn").addEventListener("click", function () {
      st.hideCompleted = !st.hideCompleted;
      renderSidebar(getCurrentItems());
    });

    [
      ["closeRankBtn", "rankModal"],
      ["closeFavBtn", "favModal"],
      ["closePopBtn", "popModal"],
      ["closeParentBtn", "parentModal"]
    ].forEach(function (pair) {
      var btn = document.getElementById(pair[0]);
      var mod = document.getElementById(pair[1]);
      if (btn && mod) btn.addEventListener("click", function () { mod.classList.remove("open"); });
      if (mod) mod.addEventListener("click", function (e) { if (e.target.id === pair[1]) mod.classList.remove("open"); });
    });

    document.addEventListener("click", function (e) {
      var tipBtn = e.target.closest("[data-zhtip-key]");
      if (tipBtn) {
        e.stopPropagation();
        var key = tipBtn.dataset.zhtipKey;
        st.zhTipOpen[key] = !st.zhTipOpen[key];
        renderAll();
        return;
      }
      var ttsBtn = e.target.closest("[data-tts-id]");
      if (!ttsBtn || ttsBtn.dataset.ttsManual === "1") return;
      e.stopPropagation();
      var txt = ttsBtn.dataset.ttsText || "";
      if (!txt) return;
      if (ttsBtn.dataset.ttsLang === "zh-HK" && typeof EWF.speakCantonese === "function") {
        EWF.speakCantonese(txt, ttsBtn.dataset.ttsId);
      } else {
        EWF.speakUK(txt, ttsBtn.dataset.ttsId);
      }
    });
  }

  Object.assign(EWF, {
    renderAll: renderAll,
    renderHeader: renderHeader,
    renderKidTopbar: renderKidTopbar,
    bindKidTopbarEvents: bindKidTopbarEvents,
    openKidLesson: openKidLesson,
    openNameModal: openNameModal,
    openParentModal: openParentModal,
    openRankModal: openRankModal,
    openFavModal: openFavModal,
    jumpToStudyItem: jumpToStudyItem,
    closeAllModals: closeAllModals,
    booted: true
  });

  EWF.rebuildData();
  bindStaticControls();
  renderAll();

  /* Friendly First-Time Welcome Prompt so kids set their own name right away */
  if (!EWF.hasCustomName() && !EWF.store.namePromptDismissed) {
    setTimeout(function () {
      openNameModal(true);
    }, 220);
  }

  /* =========================================================================
     9. HIGHLIGHT-TO-READ & GOOGLE TRANSLATE (ZH-TW) FLOATING DOCK
     - Works cleanly on Desktop (Edge/Chrome/Safari) & iPad Safari (bottom dock
       avoids overlapping the native iPadOS black popover menu)
     - Uses pure UK English TTS (EWF.speakUK) for highlighted English words
     - Uses Google Translate (translate.googleapis.com, fallback translate.google.com)
       for instant Traditional Chinese (zh-TW) lookup
     - Respects Parent Toolbox "Lock 100% English Mode" (hides Translate button)
     ========================================================================= */
  var SEL_MAX_CHARS = 220;
  var selCache = {};
  var selState = {
    open: false,
    text: "",
    loading: false,
    translation: "",
    error: "",
    reqGen: 0
  };
  var selTimer = null;

  function ensureSelectionDock() {
    var dock = document.getElementById("selDockBar");
    if (dock) return dock;
    dock = document.createElement("aside");
    dock.id = "selDockBar";
    dock.className = "sel-dock";
    dock.setAttribute("aria-live", "polite");
    dock.setAttribute("aria-label", "Selected English word reader and translator");
    /* Prevent mousedown inside dock from wiping text selection on desktop */
    dock.addEventListener("mousedown", function (e) {
      if (!e.target.closest("a")) e.preventDefault();
    });
    document.body.appendChild(dock);
    return dock;
  }

  function closeSelectionDock() {
    selState.open = false;
    selState.loading = false;
    selState.translation = "";
    selState.error = "";
    selState.reqGen += 1;
    var dock = document.getElementById("selDockBar");
    if (dock) dock.classList.remove("open");
  }

  function buildGoogleTranslateWebUrl(text) {
    return "https://translate.google.com/?sl=en&tl=zh-TW&text=" + encodeURIComponent(text) + "&op=translate";
  }

  function renderSelectionDock() {
    var dock = ensureSelectionDock();
    if (!selState.open || !selState.text) {
      dock.classList.remove("open");
      return;
    }

    var preview = selState.text.length > 52 ? (selState.text.slice(0, 52) + "…") : selState.text;
    var showTransBtn = !st.lockEnglishOnly;
    var gWebUrl = buildGoogleTranslateWebUrl(selState.text);

    var resultHtml = "";
    if (showTransBtn) {
      if (selState.loading) {
        resultHtml =
          '<div class="sel-dock-result">' +
            '<div class="sel-dock-res-head"><span>🈶 Google 繁體中文翻譯</span><span>⏳ 查詢中…</span></div>' +
          "</div>";
      } else if (selState.error) {
        resultHtml =
          '<div class="sel-dock-result error">' +
            "<div>⚠️ " + EWF.esc(selState.error) + "</div>" +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px;">' +
              '<a class="sel-dock-ext-link" href="' + EWF.esc(gWebUrl) + '" target="_blank" rel="noopener noreferrer">🌐 開啟 Google 翻譯網頁 ↗</a>' +
            "</div>" +
          "</div>";
      } else if (selState.translation) {
        resultHtml =
          '<div class="sel-dock-result">' +
            '<div class="sel-dock-res-head">' +
              "<span>🈶 繁體中文翻譯（Google Translate）</span>" +
              '<a class="sel-dock-ext-link" href="' + EWF.esc(gWebUrl) + '" target="_blank" rel="noopener noreferrer">🌐 詳解 ↗</a>' +
            "</div>" +
            '<div class="sel-dock-res-row">' +
              '<div class="sel-dock-res-text">' + EWF.esc(selState.translation) + "</div>" +
              '<button type="button" class="tts-yue-btn lg" id="selDockYueBtn" data-tts-id="sel-dock-yue" data-tts-manual="1" title="用廣東話讀出翻譯">🔊 廣東話</button>' +
            "</div>" +
          "</div>";
      }
    }

    dock.innerHTML =
      '<div class="sel-dock-top">' +
        '<div class="sel-dock-quote" title="' + EWF.esc(selState.text) + '">✏️ "' + EWF.esc(preview) + '"</div>' +
        '<div class="sel-dock-actions">' +
          '<button type="button" class="sel-dock-btn speak" id="selDockSpeakBtn" data-tts-id="sel-dock-uk" data-tts-manual="1">🔊 讀英文</button>' +
          (showTransBtn
            ? '<button type="button" class="sel-dock-btn translate" id="selDockTransBtn">🈶 繁中翻譯</button>'
            : "") +
          '<button type="button" class="sel-dock-btn close" id="selDockCloseBtn" title="Close" aria-label="Close">✕</button>' +
        "</div>" +
      "</div>" +
      resultHtml;

    dock.classList.add("open");

    var speakBtn = dock.querySelector("#selDockSpeakBtn");
    if (speakBtn) {
      speakBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        EWF.speakUK(selState.text, "sel-dock-uk");
      });
    }

    var transBtn = dock.querySelector("#selDockTransBtn");
    if (transBtn) {
      transBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        translateSelectedText(selState.text);
      });
    }

    var yueBtn = dock.querySelector("#selDockYueBtn");
    if (yueBtn) {
      yueBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (typeof EWF.speakCantonese === "function") {
          EWF.speakCantonese(selState.translation, "sel-dock-yue");
        }
      });
    }

    var closeBtn = dock.querySelector("#selDockCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        closeSelectionDock();
        try {
          var s = window.getSelection();
          if (s && s.removeAllRanges) s.removeAllRanges();
        } catch (err) {}
      });
    }
  }

  function translateSelectedText(rawText) {
    var clean = String(rawText || "").trim();
    if (!clean || st.lockEnglishOnly) return;

    var cacheKey = clean.toLowerCase();
    if (selCache[cacheKey]) {
      selState.loading = false;
      selState.error = "";
      selState.translation = selCache[cacheKey];
      renderSelectionDock();
      return;
    }

    var myGen = ++selState.reqGen;
    selState.loading = true;
    selState.error = "";
    selState.translation = "";
    renderSelectionDock();

    var apiUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-TW&dt=t&q=" + encodeURIComponent(clean);

    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timeoutId = setTimeout(function () {
      if (controller) {
        try { controller.abort(); } catch (e) {}
      }
    }, 8000);

    fetch(apiUrl, controller ? { signal: controller.signal } : undefined)
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .then(function (data) {
        clearTimeout(timeoutId);
        if (myGen !== selState.reqGen) return;
        var out = "";
        if (Array.isArray(data) && Array.isArray(data[0])) {
          out = data[0].map(function (seg) { return (seg && seg[0]) ? seg[0] : ""; }).join("").trim();
        }
        if (!out) throw new Error("Empty translation");
        selCache[cacheKey] = out;
        selState.loading = false;
        selState.error = "";
        selState.translation = out;
        renderSelectionDock();
      })
      .catch(function () {
        clearTimeout(timeoutId);
        if (myGen !== selState.reqGen) return;
        selState.loading = false;
        selState.translation = "";
        selState.error = "未能即時連接 Google 翻譯（請檢查上網，或確認已在 iPad 白名單加入 translate.googleapis.com）。";
        renderSelectionDock();
      });
  }

  function readCurrentSelection() {
    if (!window.getSelection) return;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;

    var anchor = sel.anchorNode;
    var el = anchor && (anchor.nodeType === 1 ? anchor : anchor.parentElement);
    if (el) {
      if (el.closest("#selDockBar")) return;
      if (el.closest("input, textarea, select")) return;
    }

    var raw = String(sel.toString() || "").replace(/\s+/g, " ").trim();
    if (!raw || !/[A-Za-z]/.test(raw)) return;

    if (raw.length > SEL_MAX_CHARS) {
      raw = raw.slice(0, SEL_MAX_CHARS).trim();
    }

    if (selState.open && selState.text === raw) return;

    selState.open = true;
    selState.text = raw;
    selState.loading = false;
    selState.translation = "";
    selState.error = "";
    selState.reqGen += 1;
    renderSelectionDock();
  }

  function scheduleSelectionCheck() {
    clearTimeout(selTimer);
    selTimer = setTimeout(readCurrentSelection, 180);
  }

  function bindSelectionDockListeners() {
    document.addEventListener("selectionchange", scheduleSelectionCheck);
    document.addEventListener("mouseup", scheduleSelectionCheck);
    document.addEventListener("touchend", function () {
      clearTimeout(selTimer);
      selTimer = setTimeout(readCurrentSelection, 240);
    });

    /* Close dock gracefully when user clicks outside with no active selection */
    document.addEventListener("pointerdown", function (e) {
      if (!selState.open) return;
      if (e.target && e.target.closest && e.target.closest("#selDockBar")) return;
      setTimeout(function () {
        var sel = window.getSelection ? window.getSelection() : null;
        var hasText = sel && !sel.isCollapsed && /[A-Za-z]/.test(String(sel.toString() || ""));
        if (!hasText) closeSelectionDock();
      }, 120);
    });
  }

  bindSelectionDockListeners();
  EWF.closeSelectionDock = closeSelectionDock;
  EWF.translateSelectedText = translateSelectedText;

})();
