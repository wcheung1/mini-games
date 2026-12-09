/* =========================================================================
   English Writing Magic Factory — Interactive Toys & 3-Layer Quiz Engine
   (Stage 1C: engine-toys.js)
   - 5 Module-Exclusive Interactive Toys (Word Switcher, Sentence Stretcher,
     Logic Bridge, Collocation Lab, Punctuation Magic)
   - 3-Layer Quiz Engine for Full Toolbox Mode & 1-Question Kids Mode
     (Level 1 Concept / Level 2 Chinglish Spotter / Level 3 Builder or Punct)
   - Colour-Coded Grammar Blocks (Blue Noun / Red Verb / Orange Adj / Purple Conn)
   ========================================================================= */
(function () {
  "use strict";

  var EWF = (window.EWF = window.EWF || {});

  /* =========================================================================
     INTERNAL HELPERS
     ========================================================================= */
  function panelTtsBtn(text, id, label) {
    if (!text) return "";
    if (EWF.state.uiMode === "kid") {
      return EWF.ttsCircle(text, id, label || "🔊", !label);
    }
    return EWF.ttsMini(text, id, label || "🔊");
  }

  function panelListenRow(text, id, label) {
    if (!text) return "";
    if (EWF.state.uiMode === "kid") {
      return EWF.ttsCircle(text, id, label || "🔊 Listen", false);
    }
    return EWF.ttsBtnSm(text, id, label || "🔊 Listen (UK)");
  }

  function renderColoredParts(parts) {
    if (!Array.isArray(parts) || !parts.length) return "";
    var html = "";
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i] || {};
      var txt = String(p.t || p.text || "");
      if (!txt) continue;
      var cls = EWF.posClass(p.pos || "base");
      var needSpace = i > 0 && !/^[,.;:!?'"’”)\]]/.test(txt) && !/[("“‘\[]$/.test(String((parts[i - 1] && (parts[i - 1].t || parts[i - 1].text)) || ""));
      if (needSpace) html += " ";
      html += '<span class="ex-part ' + cls + '">' + EWF.esc(txt) + "</span>";
    }
    return html;
  }

  function partsToPlainText(parts) {
    if (!Array.isArray(parts)) return "";
    var texts = parts.map(function (p) { return String((p && (p.t || p.text)) || ""); });
    return EWF.joinEnglishChips(texts);
  }

  function highlightSinglePhrase(sentence, phrase) {
    var safeSent = EWF.esc(sentence || "");
    var cleanPhrase = String(phrase || "").trim();
    if (!cleanPhrase) return safeSent;
    var escPhrase = EWF.esc(cleanPhrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp("(" + escPhrase + ")", "gi");
    return safeSent.replace(re, '<span class="hl">$1</span>');
  }

  /* =========================================================================
     1. FIVE MODULE-EXCLUSIVE INTERACTIVE TOYS (CARD 2 / KID STEP 1)
     ========================================================================= */
  function renderTheaterPanel(item) {
    if (!item) return "";
    var st = EWF.state;
    var mod = EWF.getModuleMeta(item.module);

    /* ---------- TOY 1 (Mod 1): Plain -> Pro Word Switcher ---------- */
    if (item.wordUpgrade && Array.isArray(item.wordUpgrade.options) && item.wordUpgrade.options.length) {
      var opts = item.wordUpgrade.options;
      var wIdx = Math.min(opts.length - 1, st.wordPickIdx[item.id] || 0);
      var cur = opts[wIdx] || opts[0];
      var posCls = EWF.posClass(cur.pos || "adj");

      return (
        '<div class="theater-panel">' +
          '<div class="theater-interactive-box">' +
            '<div class="theater-head">' +
              '<span class="theater-badge">' + EWF.esc(item.wordUpgrade.badgeText || "🪄 Plain → Pro Word Switcher") + "</span>" +
              '<span style="font-size:12px;font-weight:800;color:var(--muted);">Tap to swap words</span>' +
            "</div>" +
            '<div class="word-upgrade-pills">' +
              opts.map(function (o, i) {
                return (
                  '<button type="button" class="up-word-btn ' + (i === wIdx ? "active" : "") + '" data-word-idx="' + i + '">' +
                    "✨ " + EWF.esc(o.word) +
                  "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="up-stage-card">' +
              '<div class="up-compare-row">' +
                '<span class="plain-pill">' + EWF.esc(item.wordUpgrade.plain) + "</span>" +
                '<span style="font-weight:900;font-size:18px;">➜</span>' +
                '<span class="pro-pill ' + posCls + '">' + EWF.esc(cur.word) + "</span>" +
                panelTtsBtn(cur.word, "toy-m1-word") +
                '<span style="font-size:24px;margin-left:auto;">' + EWF.esc(cur.sceneEmoji || "✨") + "</span>" +
              "</div>" +
              '<div class="text-with-tts" style="font-size:13.5px;font-weight:900;color:' + mod.color + ';margin-bottom:8px;">' +
                '<span class="twt-body">🎯 Best for: ' + EWF.esc(cur.mood) + "</span>" +
                panelTtsBtn(cur.word + ". " + cur.mood, "toy-m1-mood") +
              "</div>" +
              '<div style="font-size:15.5px;font-weight:800;line-height:1.68;background:#faf9fd;padding:10px 12px;border-radius:10px;border:1.5px solid #dcd6e8;">' +
                highlightSinglePhrase(cur.sample, cur.word) +
              "</div>" +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:9px;align-items:center;">' +
                panelListenRow(cur.sample, "toy-m1-sample", "🔊 Hear Example") +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="theater-caption">' +
            "<span>Tap each upgraded word to feel the difference!</span>" +
            '<span class="theater-toggle-pill">' + (wIdx + 1) + " / " + opts.length + "</span>" +
          "</div>" +
        "</div>"
      );
    }

    /* ---------- TOY 2 (Mod 2): Layer-by-Layer Sentence Stretcher ---------- */
    if (Array.isArray(item.expandSteps) && item.expandSteps.length) {
      var steps = item.expandSteps;
      var sIdx = Math.min(steps.length - 1, st.expandStepIdx[item.id] || 0);
      var curStep = steps[sIdx];
      var plainSent = partsToPlainText(curStep.parts);
      var wordCount = plainSent ? plainSent.split(/\s+/).filter(Boolean).length : 0;
      var isMax = sIdx >= steps.length - 1;

      return (
        '<div class="theater-panel">' +
          '<div class="theater-interactive-box">' +
            '<div class="theater-head">' +
              '<span class="theater-badge">' + EWF.esc(item.stepTitle || "🧱 Sentence Stretcher Machine") + "</span>" +
              '<span style="font-size:12px;font-weight:900;color:' + mod.color + ';">Layer ' + (sIdx + 1) + " / " + steps.length + "</span>" +
            "</div>" +
            EWF.renderPosLegend() +
            '<div class="expand-steps-bar">' +
              steps.map(function (stepObj, i) {
                var cls = i === sIdx ? "active" : (i < sIdx ? "done" : "");
                return (
                  '<button type="button" class="step-chip ' + cls + '" data-expand-to="' + i + '">' +
                    (i + 1) + ". " + EWF.esc(stepObj.label) +
                  "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="expand-display">' +
              renderColoredParts(curStep.parts) +
            "</div>" +
            '<div class="text-with-tts" style="font-size:13.5px;font-weight:800;color:var(--muted);background:#fff;padding:8px 11px;border-radius:10px;border:1.5px solid #dcd6e8;">' +
              '<span class="twt-body">💡 What changed: ' + EWF.esc(curStep.addDesc) + "</span>" +
              panelTtsBtn(curStep.addDesc, "toy-m2-desc") +
            "</div>" +
            '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
              panelListenRow(plainSent, "toy-m2-sent", "🔊 Hear Sentence") +
              '<button type="button" class="tool-btn yellow" id="expandNextBtn">' +
                (isMax ? "↺ Reset to Short Core" : "➕ Stretch Next Layer!") +
              "</button>" +
            "</div>" +
          "</div>" +
          '<div class="theater-caption">' +
            "<span>Watch a tiny sentence grow into a top-mark sentence!</span>" +
            '<span class="theater-toggle-pill">' + wordCount + " words</span>" +
          "</div>" +
        "</div>"
      );
    }

    /* ---------- TOY 3 (Mod 3): Logic Bridge & Starter Transformer ---------- */
    if (item.structureBridge) {
      var br = item.structureBridge;
      var flipped = Boolean(st.bridgeFlipped[item.id]);
      var joinedHtml = (Array.isArray(br.joinedParts) && br.joinedParts.length)
        ? renderColoredParts(br.joinedParts)
        : EWF.highlightKeyword(br.joined || "", item);
      var rawBefore = [br.shortA, br.shortB].filter(Boolean).join(" ");

      return (
        '<div class="theater-panel">' +
          '<div class="theater-interactive-box">' +
            '<div class="theater-head">' +
              '<span class="theater-badge">' + EWF.esc(br.badgeText || "🌉 Logic Bridge Transformer") + "</span>" +
              '<button type="button" class="tool-btn yellow" id="bridgeFlipBtn" style="min-height:36px;padding:4px 12px;font-size:12.5px;">' +
                (flipped ? "↺ View Short Sentences" : "🪄 Connect Now!") +
              "</button>" +
            "</div>" +
            '<div class="bridge-stage">' +
              (!flipped ? (
                '<div class="bridge-short-pair">' +
                  '<div class="bridge-card">📄 ' + EWF.esc(br.shortA || "") + "</div>" +
                  (br.shortB ? '<div class="bridge-plus">＋  🔗 ' + EWF.esc(br.connector || "Bridge") + "  ＋</div>" : "") +
                  (br.shortB ? '<div class="bridge-card">📄 ' + EWF.esc(br.shortB) + "</div>" : "") +
                "</div>" +
                '<div style="font-size:13.5px;font-weight:800;color:var(--muted);">👉 Tap <b>Connect Now!</b> to upgrade into a smooth, high-mark sentence.</div>' +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                  panelListenRow(rawBefore, "toy-m3-raw", "🔊 Hear Choppy Version") +
                "</div>"
              ) : (
                '<div style="font-size:12.5px;font-weight:900;color:' + mod.color + ';">🌟 Upgraded Smart Structure (' + EWF.esc(br.connector || item.title) + ")</div>" +
                '<div class="bridge-result-box">' + joinedHtml + "</div>" +
                (br.ruleNote ? (
                  '<div class="text-with-tts" style="font-size:13.5px;font-weight:800;color:#495057;background:#fff9db;padding:8px 11px;border-radius:10px;border:1.5px solid #ffd84d;">' +
                    '<span class="twt-body">💡 ' + EWF.esc(br.ruleNote) + "</span>" +
                    panelTtsBtn(br.ruleNote, "toy-m3-note") +
                  "</div>"
                ) : "") +
                '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                  panelListenRow(br.joined || "", "toy-m3-joined", "🔊 Hear Upgraded Sentence") +
                "</div>"
              )) +
            "</div>" +
          "</div>" +
          '<div class="theater-caption">' +
            "<span>" + (flipped ? "Smooth, natural flow — no more choppy 'I... Then I...'!" : "Compare choppy sentences with a smart bridge") + "</span>" +
            '<span class="theater-toggle-pill">' + (flipped ? "Connected ✓" : "Ready") + "</span>" +
          "</div>" +
        "</div>"
      );
    }

    /* ---------- TOY 4 (Mod 4): Collocation & Phrasal Verb Lab ---------- */
    if (item.collocationLab && Array.isArray(item.collocationLab.options) && item.collocationLab.options.length) {
      var lab = item.collocationLab;
      var cOpts = lab.options;
      var cIdx = Math.min(cOpts.length - 1, st.collocPickIdx[item.id] || 0);
      var cCur = cOpts[cIdx] || cOpts[0];

      return (
        '<div class="theater-panel">' +
          '<div class="theater-interactive-box">' +
            '<div class="theater-head">' +
              '<span class="theater-badge">' + EWF.esc(lab.badgeText || "🧪 Natural Collocation Lab") + "</span>" +
              '<span style="font-size:12px;font-weight:800;color:var(--muted);">Tap to compare phrases</span>' +
            "</div>" +
            (lab.chinglish ? (
              '<div class="chinglish-trap-bar">' +
                "<div>🚫 Chinglish Trap: <s>" + EWF.esc(lab.chinglish.replace(/❌/g, "").trim()) + "</s></div>" +
                (lab.literalJoke ? '<div class="literal-joke-box">😜 ' + EWF.esc(lab.literalJoke) + "</div>" : "") +
              "</div>"
            ) : "") +
            '<div class="colloc-tabs">' +
              cOpts.map(function (o, i) {
                return (
                  '<button type="button" class="colloc-tab-btn ' + (i === cIdx ? "active" : "") + '" data-colloc-idx="' + i + '">' +
                    "✅ " + EWF.esc(o.phrase) +
                  "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="colloc-stage">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span class="natural-phrase-pill">' + EWF.esc(cCur.phrase) + "</span>" +
                panelTtsBtn(cCur.phrase, "toy-m4-phrase") +
              "</div>" +
              '<div class="text-with-tts" style="font-size:13.5px;font-weight:800;color:' + mod.color + ';">' +
                '<span class="twt-body">🎯 Meaning: ' + EWF.esc(cCur.meaning) + "</span>" +
                panelTtsBtn(cCur.meaning, "toy-m4-mean") +
              "</div>" +
              '<div style="font-size:15.5px;font-weight:800;line-height:1.68;background:#faf9fd;padding:10px 12px;border-radius:10px;border:1.5px solid #dcd6e8;">' +
                highlightSinglePhrase(cCur.sample, cCur.phrase) +
              "</div>" +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                panelListenRow(cCur.sample, "toy-m4-sample", "🔊 Hear Example") +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="theater-caption">' +
            "<span>Learn word partners together to sound naturally British!</span>" +
            '<span class="theater-toggle-pill">' + (cIdx + 1) + " / " + cOpts.length + "</span>" +
          "</div>" +
        "</div>"
      );
    }

    /* ---------- TOY 5 (Mod 5): Punctuation Magic Switcher ---------- */
    if (item.punctMagic && Array.isArray(item.punctMagic.variants) && item.punctMagic.variants.length) {
      var pm = item.punctMagic;
      var vars = pm.variants;
      var vIdx = Math.min(vars.length - 1, st.punctVariantIdx[item.id] || 0);
      var curV = vars[vIdx] || vars[0];
      var plainV = (curV.segments || []).map(function (s) { return s.t; }).join("");

      return (
        '<div class="theater-panel">' +
          '<div class="theater-interactive-box">' +
            '<div class="theater-head">' +
              '<span class="theater-badge">🎩 Punctuation Magic Switcher</span>' +
            "</div>" +
            (pm.intro ? (
              '<div class="text-with-tts" style="font-size:13.5px;font-weight:800;color:var(--muted);">' +
                '<span class="twt-body">' + EWF.esc(pm.intro) + "</span>" +
                panelTtsBtn(pm.intro, "toy-m5-intro") +
              "</div>"
            ) : "") +
            '<div class="punct-tabs">' +
              vars.map(function (v, i) {
                return (
                  '<button type="button" class="punct-tab-btn ' + (i === vIdx ? "active" : "") + '" data-punct-var="' + i + '">' +
                    EWF.esc(v.label) +
                  "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="punct-stage">' +
              '<div style="font-size:18px;font-weight:900;line-height:1.85;margin-bottom:10px;overflow-wrap:break-word;">' +
                (curV.segments || []).map(function (s) {
                  return s.hl ? '<span class="punct-mark-hl">' + EWF.esc(s.t) + "</span>" : EWF.esc(s.t);
                }).join("") +
              "</div>" +
              '<div class="text-with-tts" style="font-size:13.5px;font-weight:800;color:#495057;background:#fff9db;padding:8px 11px;border-radius:10px;border:1.5px solid #ffd84d;">' +
                '<span class="twt-body">💡 ' + EWF.esc(curV.mood) + "</span>" +
                panelTtsBtn(curV.mood, "toy-m5-mood") +
              "</div>" +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:9px;">' +
                panelListenRow(plainV, "toy-m5-sent", "🔊 Hear Sentence") +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="theater-caption">' +
            "<span>Watch the highlighted marks carefully!</span>" +
            '<span class="theater-toggle-pill">' + (vIdx + 1) + " / " + vars.length + "</span>" +
          "</div>" +
        "</div>"
      );
    }

    /* Fallback Panel */
    return (
      '<div class="theater-panel">' +
        '<div class="theater-interactive-box" style="justify-content:center;text-align:center;">' +
          '<div style="font-size:44px;">' + EWF.esc(item.icon || mod.icon) + "</div>" +
          '<div style="font-size:18px;font-weight:900;">' + EWF.esc(item.title) + "</div>" +
          '<div style="font-size:14px;font-weight:700;color:var(--muted);">' + EWF.esc(item.formula || item.meaning) + "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* Bind Interactive Events for All 5 Toys */
  function bindTheaterEvents(container, item, onUpdate) {
    if (!container || !item) return;
    var st = EWF.state;

    container.querySelectorAll("[data-word-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.wordIdx);
        st.wordPickIdx[item.id] = idx;
        onUpdate();
        var opt = item.wordUpgrade && item.wordUpgrade.options[idx];
        if (opt) EWF.autoSpeakKid(opt.word + ". " + opt.sample, "toy-m1-sample");
      });
    });

    container.querySelectorAll("[data-expand-to]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.expandTo);
        st.expandStepIdx[item.id] = idx;
        onUpdate();
        var stepObj = item.expandSteps && item.expandSteps[idx];
        if (stepObj) EWF.autoSpeakKid(partsToPlainText(stepObj.parts), "toy-m2-sent");
      });
    });

    var expNext = container.querySelector("#expandNextBtn");
    if (expNext && item.expandSteps) {
      expNext.addEventListener("click", function () {
        var nextIdx = ((st.expandStepIdx[item.id] || 0) + 1) % item.expandSteps.length;
        st.expandStepIdx[item.id] = nextIdx;
        onUpdate();
        EWF.autoSpeakKid(partsToPlainText(item.expandSteps[nextIdx].parts), "toy-m2-sent");
      });
    }

    var bridgeBtn = container.querySelector("#bridgeFlipBtn");
    if (bridgeBtn && item.structureBridge) {
      bridgeBtn.addEventListener("click", function () {
        st.bridgeFlipped[item.id] = !st.bridgeFlipped[item.id];
        onUpdate();
        var speakTxt = st.bridgeFlipped[item.id]
          ? item.structureBridge.joined
          : [item.structureBridge.shortA, item.structureBridge.shortB].filter(Boolean).join(" ");
        EWF.autoSpeakKid(speakTxt, "toy-m3-joined");
      });
    }

    container.querySelectorAll("[data-colloc-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.collocIdx);
        st.collocPickIdx[item.id] = idx;
        onUpdate();
        var opt = item.collocationLab && item.collocationLab.options[idx];
        if (opt) EWF.autoSpeakKid(opt.phrase + ". " + opt.sample, "toy-m4-sample");
      });
    });

    container.querySelectorAll("[data-punct-var]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.punctVar);
        st.punctVariantIdx[item.id] = idx;
        onUpdate();
        var v = item.punctMagic && item.punctMagic.variants[idx];
        if (v) EWF.autoSpeakKid((v.segments || []).map(function (s) { return s.t; }).join(""), "toy-m5-sent");
      });
    });
  }

  /* =========================================================================
     2. FULL TOOLBOX MODE: 3-LAYER QUIZ CARD (CARD 5)
     ========================================================================= */
  function buildPunctSpokenSentence(parts, vals) {
    var k = 0;
    return (parts || []).map(function (p) {
      if (p !== null) return p;
      return vals[k++] || "";
    }).join("");
  }

  function renderClassicQuizCard(item) {
    var quizzes = item.quiz || [];
    if (!quizzes.length) return "";
    var st = EWF.state;
    var earned = EWF.getItemStars(item.id);
    var letters = ["A", "B", "C", "D"];

    var qHtml = quizzes.map(function (q, qi) {
      var solved = EWF.isQuestionSolved(item.id, qi);

      /* --- Type A: Punctuation Slot-Filler (Mod 5 Level 3) --- */
      if (q.type === "punct") {
        var slotCount = (q.answer || []).length;
        if (!st.punctSlots[item.id] || st.punctSlots[item.id].length !== slotCount) {
          st.punctSlots[item.id] = Array(slotCount).fill(null);
        }
        var vals = solved ? q.answer.slice() : st.punctSlots[item.id];
        var activeSlot = typeof st.punctActiveSlot[item.id] === "number" ? st.punctActiveSlot[item.id] : 0;

        var sIdx = 0;
        var sentenceHtml = (q.parts || []).map(function (part) {
          if (part !== null) return "<span>" + EWF.esc(part) + "</span>";
          var mySlot = sIdx++;
          var val = vals[mySlot];
          var isAct = !solved && mySlot === activeSlot;
          var cls = solved ? "ok-slot" : (isAct ? "active-slot" : (val ? "filled" : ""));
          return (
            '<button type="button" class="punct-slot ' + cls + '" data-pslot="' + mySlot + '" ' +
              (solved ? "disabled" : "") + ' title="Tap to select slot">' +
              (val ? EWF.esc(val) : (mySlot + 1)) +
            "</button>"
          );
        }).join("");

        var spokenSent = buildPunctSpokenSentence(q.parts, solved ? q.answer : vals);
        var palette = q.palette || ["\"", ",", ".", "?", "!", "'", ":"];

        return (
          '<div class="q-box" data-q-index="' + qi + '">' +
            '<div class="q-header"><span class="q-pill">Level ' + (qi + 1) + " · 🎯 " + EWF.esc(q.label || "Punctuation Fixer") + "</span></div>" +
            '<div class="q-text-row">' +
              '<span class="q-text">' + EWF.esc(q.prompt) + "</span>" +
              EWF.ttsMini(q.prompt, "cq-" + qi + "-prompt", "🔊 Hear") +
            "</div>" +
            (q.hint ? (
              '<div class="builder-hint text-with-tts">' +
                '<span class="twt-body">💡 ' + EWF.esc(q.hint) + "</span>" +
                EWF.ttsMini(q.hint, "cq-" + qi + "-hint") +
              "</div>"
            ) : "") +
            '<div class="punct-sentence-box">' +
              "<div>" + sentenceHtml + "</div>" +
              '<div style="margin-top:8px;">' + EWF.ttsBtnSm(spokenSent, "cq-" + qi + "-psent", "🔊 Hear Sentence") + "</div>" +
            "</div>" +
            '<div class="punct-palette">' +
              palette.map(function (sym) {
                return (
                  '<button type="button" class="punct-key-btn" data-pkey="' + EWF.esc(sym) + '" ' +
                    (solved ? "disabled" : "") + ">" + EWF.esc(sym) + "</button>"
                );
              }).join("") +
            "</div>" +
            '<div class="builder-actions">' +
              '<button type="button" class="tool-btn yellow" id="punctCheckBtn" data-qi="' + qi + '" ' + (solved ? "disabled" : "") + ">✅ Check</button>" +
              '<button type="button" class="tool-btn" id="punctResetBtn" ' + (solved ? "disabled" : "") + ">↺ Clear</button>" +
            "</div>" +
            '<div class="q-feedback ' + (solved ? "show ok" : "") + '" id="fb-' + qi + '">' +
              (solved ? (
                '<div class="text-with-tts">' +
                  '<span class="twt-body">✅ Spot on! ' + EWF.esc(q.explain || "") + "</span>" +
                  EWF.ttsMini("Spot on! " + (q.explain || ""), "cq-" + qi + "-fb") +
                "</div>"
              ) : "") +
            "</div>" +
          "</div>"
        );
      }

      /* --- Type B: Colour-Coded Sentence Builder (Mod 1–4 Level 3) --- */
      if (q.type === "build") {
        var chips = EWF.getShuffledChips(item, q);
        var picked = solved
          ? q.answer.map(function (_, idx) { return chips.findIndex(function (c) { return c.origIdx === idx; }); })
          : (st.builderPicked[item.id] || []);

        var assembledText = EWF.joinEnglishChips(picked.map(function (p) { return chips[p] ? chips[p].text : ""; }));

        var trayHtml = picked.length
          ? picked.map(function (chipPos, slotIdx) {
              var cObj = chips[chipPos];
              return (
                '<span class="chip-unit picked-unit">' +
                  '<button type="button" class="chip-btn picked ' + EWF.posClass(cObj.pos) + '" data-remove-slot="' + slotIdx + '" ' + (solved ? "disabled" : "") + ">" +
                    EWF.esc(cObj.text) +
                  "</button>" +
                  EWF.ttsMini(cObj.text, "cq-" + qi + "-tray-" + slotIdx) +
                "</span>"
              );
            }).join("")
          : '<span class="builder-placeholder">Tap the colour-coded word blocks below in order to build a high-score sentence 👇</span>';

        var bankHtml = chips.map(function (c, chipPos) {
          var isUsed = picked.indexOf(chipPos) >= 0;
          return (
            '<span class="chip-unit ' + (isUsed ? "used" : "") + '">' +
              '<button type="button" class="chip-btn ' + EWF.posClass(c.pos) + " " + (isUsed ? "used" : "") + '" data-pick-chip="' + chipPos + '" ' + (solved ? "disabled" : "") + ">" +
                EWF.esc(c.text) +
              "</button>" +
              EWF.ttsMini(c.text, "cq-" + qi + "-chip-" + chipPos) +
            "</span>"
          );
        }).join("");

        return (
          '<div class="q-box" data-q-index="' + qi + '">' +
            '<div class="q-header">' +
              '<span class="q-pill">Level ' + (qi + 1) + " · ✍️ " + EWF.esc(q.label || "Sentence Builder") + "</span>" +
            "</div>" +
            '<div class="q-text-row">' +
              '<span class="q-text">' + EWF.esc(q.prompt) + "</span>" +
              EWF.ttsMini(q.prompt, "cq-" + qi + "-prompt", "🔊 Hear") +
            "</div>" +
            '<div style="margin-bottom:8px;">' + EWF.renderPosLegend() + "</div>" +
            (q.hint ? (
              '<div class="builder-hint text-with-tts">' +
                '<span class="twt-body">💡 ' + EWF.esc(q.hint) + "</span>" +
                EWF.ttsMini(q.hint, "cq-" + qi + "-hint") +
              "</div>"
            ) : "") +
            '<div class="builder-tray">' + trayHtml + "</div>" +
            '<div class="builder-bank">' + bankHtml + "</div>" +
            '<div class="builder-actions">' +
              '<button type="button" class="tool-btn yellow" id="builderCheckBtn" data-qi="' + qi + '" ' + (solved ? "disabled" : "") + ">✅ Check Sentence</button>" +
              '<button type="button" class="tool-btn" id="builderResetBtn" ' + (solved ? "disabled" : "") + ">↺ Reset</button>" +
              (assembledText ? EWF.ttsBtnSm(assembledText, "cq-" + qi + "-built", "🔊 Hear My Sentence") : "") +
            "</div>" +
            '<div class="q-feedback ' + (solved ? "show ok" : "") + '" id="fb-' + qi + '">' +
              (solved ? (
                '<div class="text-with-tts">' +
                  '<span class="twt-body">✅ Brilliant sentence! ' + EWF.esc(q.explain || "") + "</span>" +
                  EWF.ttsMini("Brilliant sentence! " + (q.explain || ""), "cq-" + qi + "-fb") +
                "</div>"
              ) : "") +
            "</div>" +
          "</div>"
        );
      }

      /* --- Type C: Multiple Choice (Level 1 Concept / Level 2 Chinglish Spotter) --- */
      return (
        '<div class="q-box" data-q-index="' + qi + '">' +
          '<div class="q-header"><span class="q-pill">Level ' + (qi + 1) + " · " + EWF.esc(q.label || "Check") + "</span></div>" +
          '<div class="q-text-row">' +
            '<span class="q-text">' + EWF.esc(q.question) + "</span>" +
            EWF.ttsMini(q.question, "cq-" + qi + "-prompt", "🔊 Hear") +
          "</div>" +
          '<div class="options-list">' +
            (q.options || []).map(function (opt, oi) {
              var isCorrectSolved = solved && oi === q.answer;
              return (
                '<div class="opt-row">' +
                  '<button type="button" class="opt-btn ' + (isCorrectSolved ? "correct" : "") + '" data-qi="' + qi + '" data-oi="' + oi + '">' +
                    '<span class="opt-letter">' + (letters[oi] || (oi + 1)) + "</span>" +
                    "<span>" + EWF.esc(opt) + "</span>" +
                  "</button>" +
                  '<div class="opt-tts-col">' +
                    EWF.ttsMini(opt, "cq-" + qi + "-opt-" + oi) +
                  "</div>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
          '<div class="q-feedback ' + (solved ? "show ok" : "") + '" id="fb-' + qi + '">' +
            (solved ? (
              '<div class="text-with-tts">' +
                '<span class="twt-body">✅ Well done! ' + EWF.esc(q.explain || "") + "</span>" +
                EWF.ttsMini("Well done! " + (q.explain || ""), "cq-" + qi + "-fb") +
              "</div>"
            ) : "") +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="card quiz-card">' +
        '<div class="quiz-mascot">' +
          EWF.renderOwlSVG() +
          '<div class="quiz-title">3-Level Quest</div>' +
          '<div class="quiz-score-pill" id="quizScoreBadge">' + earned + "/" + quizzes.length + " ★</div>" +
          '<div style="font-size:12px;font-weight:800;color:var(--muted);">Earn stars &amp; points!</div>' +
        "</div>" +
        '<div class="quiz-questions">' + qHtml + "</div>" +
      "</section>"
    );
  }

  function bindClassicQuizEvents(container, item, onUpdate, onScoreChange) {
    if (!container || !item) return;
    var st = EWF.state;

    /* Multiple Choice */
    container.querySelectorAll(".opt-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = Number(btn.dataset.qi);
        var oi = Number(btn.dataset.oi);
        var q = item.quiz[qi];
        if (!q) return;
        var qBox = btn.closest(".q-box");
        var fb = qBox ? qBox.querySelector("#fb-" + qi) : null;
        if (qBox) {
          qBox.querySelectorAll(".opt-btn").forEach(function (b) { b.classList.remove("wrong"); });
        }
        if (oi === q.answer) {
          btn.classList.add("correct");
          if (fb) {
            fb.className = "q-feedback show ok";
            fb.innerHTML =
              '<div class="text-with-tts">' +
                '<span class="twt-body">✅ Well done! ' + EWF.esc(q.explain || "") + "</span>" +
                EWF.ttsMini("Well done! " + (q.explain || ""), "cq-" + qi + "-fb") +
              "</div>";
          }
          EWF.markQuestionSolved(item.id, qi);
          var badge = document.getElementById("quizScoreBadge");
          if (badge) badge.textContent = EWF.getItemStars(item.id) + "/" + item.quiz.length + " ★";
          if (onScoreChange) onScoreChange();
        } else {
          btn.classList.add("wrong");
          EWF.recordMemoryResult(item.id, false);
          if (fb) {
            fb.className = "q-feedback show no";
            fb.innerHTML =
              '<div class="text-with-tts">' +
                '<span class="twt-body">💡 Almost! Give it another try.</span>' +
                EWF.ttsMini("Almost! Give it another try.", "cq-" + qi + "-fb-no") +
              "</div>";
          }
        }
      });
    });

    /* Sentence Builder */
    container.querySelectorAll("[data-pick-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pos = Number(btn.dataset.pickChip);
        var arr = (st.builderPicked[item.id] || []).slice();
        if (arr.indexOf(pos) < 0) {
          arr.push(pos);
          st.builderPicked[item.id] = arr;
          onUpdate();
        }
      });
    });

    container.querySelectorAll("[data-remove-slot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slot = Number(btn.dataset.removeSlot);
        var arr = (st.builderPicked[item.id] || []).slice();
        arr.splice(slot, 1);
        st.builderPicked[item.id] = arr;
        onUpdate();
      });
    });

    var resetBtn = container.querySelector("#builderResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        st.builderPicked[item.id] = [];
        onUpdate();
      });
    }

    var checkBtn = container.querySelector("#builderCheckBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", function () {
        var qi = Number(checkBtn.dataset.qi);
        var q = item.quiz[qi];
        var chips = EWF.getShuffledChips(item, q);
        var picked = st.builderPicked[item.id] || [];
        var fb = container.querySelector("#fb-" + qi);
        if (picked.length < q.answer.length) {
          if (fb) {
            fb.className = "q-feedback show no";
            fb.textContent = "💡 Please tap all the word blocks before checking!";
          }
          return;
        }
        var built = EWF.joinEnglishChips(picked.map(function (p) { return chips[p].text; }));
        var expected = EWF.joinEnglishChips(q.answer.map(function (a) { return EWF.normalizeChip(a).text; }));
        if (built === expected) {
          EWF.markQuestionSolved(item.id, qi);
          if (onScoreChange) onScoreChange();
          onUpdate();
        } else {
          EWF.recordMemoryResult(item.id, false);
          if (fb) {
            fb.className = "q-feedback show no";
            fb.textContent = "💡 Check the word order! Tap any block in the box above to move it back.";
          }
        }
      });
    }

    /* Punctuation Slot-Filler */
    container.querySelectorAll("[data-pslot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.pslot);
        var vals = st.punctSlots[item.id] || [];
        if (st.punctActiveSlot[item.id] === idx && vals[idx]) {
          vals[idx] = null;
        } else {
          st.punctActiveSlot[item.id] = idx;
        }
        onUpdate();
      });
    });

    container.querySelectorAll("[data-pkey]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sym = btn.dataset.pkey;
        var vals = st.punctSlots[item.id] || [];
        var cur = typeof st.punctActiveSlot[item.id] === "number" ? st.punctActiveSlot[item.id] : 0;
        if (cur >= vals.length) cur = 0;
        vals[cur] = sym;
        var nextEmpty = vals.findIndex(function (v, i) { return i > cur && !v; });
        if (nextEmpty < 0) nextEmpty = vals.findIndex(function (v) { return !v; });
        st.punctActiveSlot[item.id] = nextEmpty >= 0 ? nextEmpty : Math.min(vals.length - 1, cur + 1);
        onUpdate();
      });
    });

    var pResetBtn = container.querySelector("#punctResetBtn");
    if (pResetBtn) {
      pResetBtn.addEventListener("click", function () {
        var len = (st.punctSlots[item.id] || []).length;
        st.punctSlots[item.id] = Array(len).fill(null);
        st.punctActiveSlot[item.id] = 0;
        onUpdate();
      });
    }

    var pCheckBtn = container.querySelector("#punctCheckBtn");
    if (pCheckBtn) {
      pCheckBtn.addEventListener("click", function () {
        var qi = Number(pCheckBtn.dataset.qi);
        var q = item.quiz[qi];
        var vals = st.punctSlots[item.id] || [];
        var fb = container.querySelector("#fb-" + qi);
        if (vals.some(function (v) { return !v; })) {
          if (fb) {
            fb.className = "q-feedback show no";
            fb.textContent = "💡 Fill in every punctuation slot before checking!";
          }
          return;
        }
        var allMatch = q.answer.every(function (ans, i) { return vals[i] === ans; });
        if (allMatch) {
          EWF.markQuestionSolved(item.id, qi);
          if (onScoreChange) onScoreChange();
          onUpdate();
        } else {
          container.querySelectorAll("[data-pslot]").forEach(function (el) {
            var idx = Number(el.dataset.pslot);
            el.classList.remove("ok-slot", "err-slot");
            el.classList.add(vals[idx] === q.answer[idx] ? "ok-slot" : "err-slot");
          });
          EWF.recordMemoryResult(item.id, false);
          if (fb) {
            fb.className = "q-feedback show no";
            fb.textContent = "💡 Check the red slots! Tap a red slot to swap the punctuation mark.";
          }
        }
      });
    }
  }

  /* =========================================================================
     3. KIDS ADVENTURE MODE: 1-QUESTION-AT-A-TIME GAME (STEP 3)
     ========================================================================= */
  function renderKidQuizGame(item) {
    var quizzes = item.quiz || [];
    if (!quizzes.length) return '<div class="empty-box">No quiz questions for this lesson yet.</div>';

    var st = EWF.state;
    var qi = Math.min(quizzes.length - 1, Math.max(0, st.kidQuizIdx));
    var q = quizzes[qi];
    var replaying = Boolean(st.kidReplayQ[item.id + ":" + qi]);
    var solved = EWF.isQuestionSolved(item.id, qi) && !replaying;
    var letters = ["A", "B", "C", "D"];
    var earned = EWF.getItemStars(item.id);

    var bigStarsHtml = "";
    for (var i = 0; i < quizzes.length; i++) {
      bigStarsHtml += '<span class="' + (i < earned ? "star-on" : "star-off") + '">★</span>';
    }

    var bodyHtml = "";

    if (q.type === "mc") {
      bodyHtml =
        '<div class="kid-q-prompt-card">' +
          '<div class="kid-q-prompt">' + EWF.esc(q.question) + "</div>" +
          EWF.ttsCircle(q.question, "kid-q-" + qi + "-prompt") +
        "</div>" +
        '<div class="options-list" style="gap:10px;">' +
          (q.options || []).map(function (opt, oi) {
            var isCorrect = solved && oi === q.answer;
            var isWrong = !solved && st.kidQuizJustWrongOpt === oi;
            return (
              '<div class="kid-opt-row">' +
                '<button type="button" class="kid-opt-btn ' + (isCorrect ? "correct" : (isWrong ? "wrong" : "")) + '" data-kid-mc="' + oi + '" ' + (solved ? "disabled" : "") + ">" +
                  '<span class="opt-letter">' + (letters[oi] || (oi + 1)) + "</span>" +
                  "<span>" + EWF.esc(opt) + "</span>" +
                "</button>" +
                EWF.ttsCircle(opt, "kid-q-" + qi + "-opt-" + oi) +
              "</div>"
            );
          }).join("") +
        "</div>";
    } else if (q.type === "build") {
      var chips = EWF.getShuffledChips(item, q);
      var picked = solved
        ? q.answer.map(function (_, idx) { return chips.findIndex(function (c) { return c.origIdx === idx; }); })
        : (st.builderPicked[item.id] || []);
      var assembled = EWF.joinEnglishChips(picked.map(function (p) { return chips[p] ? chips[p].text : ""; }));

      bodyHtml =
        '<div class="kid-q-prompt-card">' +
          '<div class="kid-q-prompt">' + EWF.esc(q.prompt) + "</div>" +
          EWF.ttsCircle(q.prompt, "kid-q-" + qi + "-prompt") +
        "</div>" +
        '<div>' + EWF.renderPosLegend() + "</div>" +
        (q.hint ? (
          '<div class="builder-hint text-with-tts" style="font-size:14.5px;">' +
            '<span class="twt-body">💡 ' + EWF.esc(q.hint) + "</span>" +
            EWF.ttsCircle(q.hint, "kid-q-" + qi + "-hint", "🔊", true) +
          "</div>"
        ) : "") +
        '<div class="builder-tray">' +
          (picked.length
            ? picked.map(function (chipPos, slotIdx) {
                var cObj = chips[chipPos];
                return (
                  '<span class="chip-unit picked-unit">' +
                    '<button type="button" class="chip-btn picked ' + EWF.posClass(cObj.pos) + '" data-kid-remove-slot="' + slotIdx + '" ' + (solved ? "disabled" : "") + ">" +
                      EWF.esc(cObj.text) +
                    "</button>" +
                    EWF.ttsCircle(cObj.text, "kid-tray-" + slotIdx, "🔊", true) +
                  "</span>"
                );
              }).join("")
            : '<span class="builder-placeholder" style="font-size:14.5px;">Tap the colour-coded blocks below in order! Tap 🔊 to hear any block 👇</span>'
          ) +
        "</div>" +
        '<div class="builder-bank">' +
          chips.map(function (c, chipPos) {
            var isUsed = picked.indexOf(chipPos) >= 0;
            return (
              '<span class="chip-unit ' + (isUsed ? "used" : "") + '">' +
                '<button type="button" class="chip-btn ' + EWF.posClass(c.pos) + " " + (isUsed ? "used" : "") + '" data-kid-pick-chip="' + chipPos + '" ' + (solved ? "disabled" : "") + ">" +
                  EWF.esc(c.text) +
                "</button>" +
                EWF.ttsCircle(c.text, "kid-chip-" + chipPos, "🔊", true) +
              "</span>"
            );
          }).join("") +
        "</div>" +
        '<div class="builder-actions">' +
          '<button type="button" class="tool-btn yellow" id="kidBuildCheckBtn" ' + (solved ? "disabled" : "") + ' style="min-height:48px;padding:9px 20px;font-size:16px;">✅ Check</button>' +
          '<button type="button" class="tool-btn" id="kidBuildResetBtn" ' + (solved ? "disabled" : "") + ' style="min-height:48px;padding:9px 16px;font-size:15px;">↺ Reset</button>' +
          (assembled ? EWF.ttsCircle(assembled, "kid-built-sent", "🔊 Hear Sentence", false) : "") +
        "</div>";
    } else if (q.type === "punct") {
      var slotCount = (q.answer || []).length;
      if (!st.punctSlots[item.id] || st.punctSlots[item.id].length !== slotCount) {
        st.punctSlots[item.id] = Array(slotCount).fill(null);
      }
      var vals = solved ? q.answer.slice() : st.punctSlots[item.id];
      var activeSlot = typeof st.punctActiveSlot[item.id] === "number" ? st.punctActiveSlot[item.id] : 0;
      var sIdx = 0;
      var sentenceHtml = (q.parts || []).map(function (part) {
        if (part !== null) return "<span>" + EWF.esc(part) + "</span>";
        var mySlot = sIdx++;
        var val = vals[mySlot];
        var isAct = !solved && mySlot === activeSlot;
        var cls = solved ? "ok-slot" : (isAct ? "active-slot" : (val ? "filled" : ""));
        return (
          '<button type="button" class="punct-slot ' + cls + '" data-kid-pslot="' + mySlot + '" ' + (solved ? "disabled" : "") + ">" +
            (val ? EWF.esc(val) : (mySlot + 1)) +
          "</button>"
        );
      }).join("");
      var curSent = buildPunctSpokenSentence(q.parts, solved ? q.answer : vals);
      var palette = q.palette || ["\"", ",", ".", "?", "!", "'", ":"];

      bodyHtml =
        '<div class="kid-q-prompt-card">' +
          '<div class="kid-q-prompt">' + EWF.esc(q.prompt) + "</div>" +
          EWF.ttsCircle(q.prompt, "kid-q-" + qi + "-prompt") +
        "</div>" +
        (q.hint ? (
          '<div class="builder-hint text-with-tts" style="font-size:14.5px;">' +
            '<span class="twt-body">💡 ' + EWF.esc(q.hint) + "</span>" +
            EWF.ttsCircle(q.hint, "kid-q-" + qi + "-hint", "🔊", true) +
          "</div>"
        ) : "") +
        '<div class="punct-sentence-box" style="font-size:19.5px;">' +
          "<div>" + sentenceHtml + "</div>" +
          '<div style="margin-top:8px;">' + EWF.ttsCircle(curSent, "kid-psent", "🔊 Hear Sentence", false) + "</div>" +
        "</div>" +
        '<div class="punct-palette">' +
          palette.map(function (sym) {
            return (
              '<button type="button" class="punct-key-btn" data-kid-pkey="' + EWF.esc(sym) + '" ' + (solved ? "disabled" : "") + ">" +
                EWF.esc(sym) +
              "</button>"
            );
          }).join("") +
        "</div>" +
        '<div class="builder-actions">' +
          '<button type="button" class="tool-btn yellow" id="kidPunctCheckBtn" ' + (solved ? "disabled" : "") + ' style="min-height:48px;padding:9px 20px;font-size:16px;">✅ Check</button>' +
          '<button type="button" class="tool-btn" id="kidPunctResetBtn" ' + (solved ? "disabled" : "") + ' style="min-height:48px;padding:9px 16px;font-size:15px;">↺ Clear</button>' +
        "</div>";
    }

    var isLastQ = qi >= quizzes.length - 1;

    return (
      '<div class="kid-quiz-progress">' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="tag-pill" style="font-size:13.5px;">🎮 Question ' + (qi + 1) + " / " + quizzes.length + " · " + EWF.esc(q.label || "Challenge") + "</span>" +
          (solved ? '<button type="button" class="btn-tts-sm" id="kidReplayQBtn">↺ Play Again</button>' : "") +
        "</div>" +
        '<div class="kid-big-stars">' + bigStarsHtml + "</div>" +
      "</div>" +
      bodyHtml +
      (solved ? (
        '<div class="kid-fb-box ok">' +
          '<div style="flex:1;min-width:0;">🎉 Awesome! ' + EWF.esc(q.explain || "") + "</div>" +
          EWF.ttsCircle("Awesome! " + (q.explain || ""), "kid-q-" + qi + "-ok") +
        "</div>"
      ) : (st.kidQuizWrongMsg ? (
        '<div class="kid-fb-box try">' +
          '<div style="flex:1;min-width:0;">🦉 ' + EWF.esc(st.kidQuizWrongMsg) + "</div>" +
          EWF.ttsCircle(st.kidQuizWrongMsg, "kid-q-" + qi + "-try") +
        "</div>"
      ) : "")) +
      '<div class="kid-step-footer">' +
        '<button type="button" class="kid-back-step-btn" id="kidQBackBtn">⬅️ ' + (qi > 0 ? "Previous" : "Back to Lab") + "</button>" +
        (solved ? (
          '<button type="button" class="kid-big-cta green" id="kidQNextBtn" style="flex:1;min-width:210px;">' +
            (isLastQ ? "🎉 Finish & Celebrate! ➡️" : "Next Question ➡️") +
          "</button>"
        ) : (
          '<div style="font-size:14px;font-weight:800;color:var(--muted);">Get it right to earn a star ⭐</div>'
        )) +
      "</div>"
    );
  }

  function bindKidQuizEvents(container, item, hooks) {
    if (!container || !item) return;
    var st = EWF.state;
    var qi = st.kidQuizIdx;
    var curQ = (item.quiz || [])[qi];
    if (!curQ) return;

    var onUpdate = hooks.onUpdate;

    var replayBtn = container.querySelector("#kidReplayQBtn");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        st.kidReplayQ[item.id + ":" + qi] = true;
        st.builderPicked[item.id] = [];
        if (curQ.type === "punct") {
          st.punctSlots[item.id] = Array((curQ.answer || []).length).fill(null);
          st.punctActiveSlot[item.id] = 0;
        }
        st.kidQuizWrongMsg = "";
        st.kidQuizJustWrongOpt = -1;
        onUpdate();
      });
    }

    /* MC in Kid Mode */
    container.querySelectorAll("[data-kid-mc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var oi = Number(btn.dataset.kidMc);
        if (oi === curQ.answer) {
          delete st.kidReplayQ[item.id + ":" + qi];
          st.kidQuizWrongMsg = "";
          st.kidQuizJustWrongOpt = -1;
          EWF.markQuestionSolved(item.id, qi);
          onUpdate();
          EWF.autoSpeakKid("Awesome! " + (curQ.explain || ""), "kid-q-" + qi + "-ok");
        } else {
          st.kidQuizJustWrongOpt = oi;
          st.kidQuizWrongMsg = "So close! Have another go — you can do it!";
          EWF.recordMemoryResult(item.id, false);
          onUpdate();
          EWF.autoSpeakKid(st.kidQuizWrongMsg, "kid-q-" + qi + "-try");
        }
      });
    });

    /* Builder in Kid Mode */
    container.querySelectorAll("[data-kid-pick-chip]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pos = Number(btn.dataset.kidPickChip);
        var arr = (st.builderPicked[item.id] || []).slice();
        if (arr.indexOf(pos) < 0) {
          arr.push(pos);
          st.builderPicked[item.id] = arr;
          st.kidQuizWrongMsg = "";
          onUpdate();
        }
      });
    });

    container.querySelectorAll("[data-kid-remove-slot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slot = Number(btn.dataset.kidRemoveSlot);
        var arr = (st.builderPicked[item.id] || []).slice();
        arr.splice(slot, 1);
        st.builderPicked[item.id] = arr;
        st.kidQuizWrongMsg = "";
        onUpdate();
      });
    });

    var kbReset = container.querySelector("#kidBuildResetBtn");
    if (kbReset) {
      kbReset.addEventListener("click", function () {
        st.builderPicked[item.id] = [];
        st.kidQuizWrongMsg = "";
        onUpdate();
      });
    }

    var kbCheck = container.querySelector("#kidBuildCheckBtn");
    if (kbCheck) {
      kbCheck.addEventListener("click", function () {
        var chips = EWF.getShuffledChips(item, curQ);
        var picked = st.builderPicked[item.id] || [];
        if (picked.length < curQ.answer.length) {
          st.kidQuizWrongMsg = "Tap all the word blocks first, then check!";
          onUpdate();
          EWF.autoSpeakKid(st.kidQuizWrongMsg, "kid-q-" + qi + "-try");
          return;
        }
        var built = EWF.joinEnglishChips(picked.map(function (p) { return chips[p].text; }));
        var expected = EWF.joinEnglishChips(curQ.answer.map(function (a) { return EWF.normalizeChip(a).text; }));
        if (built === expected) {
          delete st.kidReplayQ[item.id + ":" + qi];
          st.kidQuizWrongMsg = "";
          EWF.markQuestionSolved(item.id, qi);
          onUpdate();
          EWF.autoSpeakKid("Brilliant sentence! " + (curQ.explain || ""), "kid-q-" + qi + "-ok");
        } else {
          EWF.recordMemoryResult(item.id, false);
          st.kidQuizWrongMsg = "Almost! Check the word order and tap any block to move it back.";
          onUpdate();
          EWF.autoSpeakKid(st.kidQuizWrongMsg, "kid-q-" + qi + "-try");
        }
      });
    }

    /* Punctuation Slot-Filler in Kid Mode */
    container.querySelectorAll("[data-kid-pslot]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.dataset.kidPslot);
        var vals = st.punctSlots[item.id] || [];
        if (st.punctActiveSlot[item.id] === idx && vals[idx]) vals[idx] = null;
        else st.punctActiveSlot[item.id] = idx;
        onUpdate();
      });
    });

    container.querySelectorAll("[data-kid-pkey]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sym = btn.dataset.kidPkey;
        var vals = st.punctSlots[item.id] || [];
        var cur = typeof st.punctActiveSlot[item.id] === "number" ? st.punctActiveSlot[item.id] : 0;
        if (cur >= vals.length) cur = 0;
        vals[cur] = sym;
        var nextEmpty = vals.findIndex(function (v, i) { return i > cur && !v; });
        if (nextEmpty < 0) nextEmpty = vals.findIndex(function (v) { return !v; });
        st.punctActiveSlot[item.id] = nextEmpty >= 0 ? nextEmpty : Math.min(vals.length - 1, cur + 1);
        st.kidQuizWrongMsg = "";
        onUpdate();
      });
    });

    var kpReset = container.querySelector("#kidPunctResetBtn");
    if (kpReset) {
      kpReset.addEventListener("click", function () {
        var len = (st.punctSlots[item.id] || []).length;
        st.punctSlots[item.id] = Array(len).fill(null);
        st.punctActiveSlot[item.id] = 0;
        st.kidQuizWrongMsg = "";
        onUpdate();
      });
    }

    var kpCheck = container.querySelector("#kidPunctCheckBtn");
    if (kpCheck) {
      kpCheck.addEventListener("click", function () {
        var vals = st.punctSlots[item.id] || [];
        if (vals.some(function (v) { return !v; })) {
          st.kidQuizWrongMsg = "Fill in every punctuation slot before checking!";
          onUpdate();
          EWF.autoSpeakKid(st.kidQuizWrongMsg, "kid-q-" + qi + "-try");
          return;
        }
        if (curQ.answer.every(function (ans, i) { return vals[i] === ans; })) {
          delete st.kidReplayQ[item.id + ":" + qi];
          st.kidQuizWrongMsg = "";
          EWF.markQuestionSolved(item.id, qi);
          onUpdate();
          EWF.autoSpeakKid("Spot on! " + (curQ.explain || ""), "kid-q-" + qi + "-ok");
        } else {
          EWF.recordMemoryResult(item.id, false);
          st.kidQuizWrongMsg = "Almost! Look carefully at each slot and try again.";
          onUpdate();
          EWF.autoSpeakKid(st.kidQuizWrongMsg, "kid-q-" + qi + "-try");
        }
      });
    }

    /* Navigation between questions */
    var qBack = container.querySelector("#kidQBackBtn");
    if (qBack) {
      qBack.addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidQuizWrongMsg = "";
        st.kidQuizJustWrongOpt = -1;
        if (st.kidQuizIdx > 0) {
          st.kidQuizIdx -= 1;
          onUpdate();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (hooks.onBackToDemo) {
          hooks.onBackToDemo();
        }
      });
    }

    var qNext = container.querySelector("#kidQNextBtn");
    if (qNext) {
      qNext.addEventListener("click", function () {
        EWF.stopSpeech();
        st.kidQuizWrongMsg = "";
        st.kidQuizJustWrongOpt = -1;
        if (st.kidQuizIdx + 1 < (item.quiz || []).length) {
          st.kidQuizIdx += 1;
          onUpdate();
          window.scrollTo({ top: 0, behavior: "smooth" });
          var nq = (item.quiz || [])[st.kidQuizIdx];
          if (nq) EWF.autoSpeakKid(nq.question || nq.prompt, "kid-q-" + st.kidQuizIdx + "-prompt");
        } else if (hooks.onFinishLesson) {
          hooks.onFinishLesson();
        }
      });
    }
  }

  /* Export Toys & Quiz API onto window.EWF */
  Object.assign(EWF, {
    renderTheaterPanel: renderTheaterPanel,
    bindTheaterEvents: bindTheaterEvents,
    renderClassicQuizCard: renderClassicQuizCard,
    bindClassicQuizEvents: bindClassicQuizEvents,
    renderKidQuizGame: renderKidQuizGame,
    bindKidQuizEvents: bindKidQuizEvents
  });
})();
