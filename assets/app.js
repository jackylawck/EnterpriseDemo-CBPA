(function () {
  "use strict";

  const BUNDLE = window.CBPA_I18N;
  if (!BUNDLE) return;

  const VALID_LANGS = new Set(["tc", "en"]);
  const VALID_CASES = new Set(["t1", "t2", "t3", "t4"]);
  const INVALID_WORDS = new Set(BUNDLE.invalidWords);

  const state = {
    lang: "tc",
    activeCase: "t1"
  };

  const simBody = document.getElementById("simBody");
  const langBtn = document.getElementById("langBtn");
  const presetBtns = Array.from(document.querySelectorAll(".preset-btn"));
  const joinDateSelect = document.getElementById("joinDateSelect");
  const consentSelect = document.getElementById("consentSelect");
  const empQ08Input = document.getElementById("empQ08Input");
  const supQ08Input = document.getElementById("supQ08Input");
  const extremeReasonInput = document.getElementById("extremeReasonInput");

  const consentBanner = document.getElementById("consentBanner");
  const innovationBanner = document.getElementById("innovationBanner");
  const extremeBanner = document.getElementById("extremeBanner");
  const tenureBanner = document.getElementById("tenureBanner");
  const metaDescEl = document.querySelector('meta[name="description"]');

  function parseQueryWhitelist() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").trim().toLowerCase();
      const qCase = (params.get("case") || "").trim().toLowerCase();
      if (VALID_LANGS.has(qLang)) state.lang = qLang;
      if (VALID_CASES.has(qCase)) state.activeCase = qCase;
    } catch (_err) {
      // Fallback cleanly to default state
    }
  }

  function syncUrlQuery() {
    try {
      const url = new URL(window.location.href);
      if (state.lang === "tc") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", state.lang);
      }

      if (state.activeCase === "t1") {
        url.searchParams.delete("case");
      } else {
        url.searchParams.set("case", state.activeCase);
      }
      window.history.replaceState(null, "", url.toString());
    } catch (_err) {
      // Ignore under restricted local file:// origins
    }
  }

  function isSubstantive(text) {
    const cleaned = (text || "").trim().toLowerCase();
    const compact = cleaned.replace(/\s+/g, "");
    if (compact.length < 4) return false;
    return !INVALID_WORDS.has(cleaned) && !INVALID_WORDS.has(compact);
  }

  function computeGrade(score) {
    if (score >= 5.0) return "A";
    if (score >= 4.0) return "B";
    if (score >= 3.0) return "C";
    if (score >= 2.0) return "D";
    if (score >= 1.0) return "E";
    return "F";
  }

  function setBanner(el, visible, text) {
    el.classList.toggle("is-visible", visible);
    el.textContent = visible ? text : "";
  }

  function buildScoreTable() {
    simBody.textContent = "";
    BUNDLE.criteria.forEach((item) => {
      const tr = document.createElement("tr");

      const tdCode = document.createElement("td");
      const codeEl = document.createElement("code");
      codeEl.textContent = `Q0${item.id}`;
      tdCode.appendChild(codeEl);

      const tdName = document.createElement("td");
      tdName.id = `cell-name-${item.id}`;
      tdName.textContent = item[state.lang];

      const tdWeight = document.createElement("td");
      tdWeight.textContent = `×${item.w}`;

      const tdInput = document.createElement("td");
      const input = document.createElement("input");
      input.type = "number";
      input.className = "score-input";
      input.min = "0";
      input.max = "5";
      input.step = "0.5";
      input.value = "4.0";
      input.dataset.id = String(item.id);
      input.dataset.w = String(item.w);
      input.setAttribute("aria-label", `Q0${item.id} Score`);
      input.addEventListener("input", () => {
        clearActivePresetHighlight();
        evaluateRules();
      });
      tdInput.appendChild(input);

      const tdEff = document.createElement("td");
      tdEff.id = `cell-eff-${item.id}`;

      const tdSub = document.createElement("td");
      tdSub.id = `cell-sub-${item.id}`;

      const tdGrade = document.createElement("td");
      tdGrade.id = `cell-grade-${item.id}`;

      tr.appendChild(tdCode);
      tr.appendChild(tdName);
      tr.appendChild(tdWeight);
      tr.appendChild(tdInput);
      tr.appendChild(tdEff);
      tr.appendChild(tdSub);
      tr.appendChild(tdGrade);
      simBody.appendChild(tr);
    });
  }

  function clearActivePresetHighlight() {
    presetBtns.forEach((btn) => btn.classList.remove("is-active"));
  }

  function applyLanguage() {
    const dict = BUNDLE.ui[state.lang];
    const meta = BUNDLE.meta[state.lang];

    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    if (metaDescEl) metaDescEl.setAttribute("content", meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    BUNDLE.criteria.forEach((item) => {
      const nameCell = document.getElementById(`cell-name-${item.id}`);
      if (nameCell) nameCell.textContent = item[state.lang];
    });

    joinDateSelect.options[0].text = dict.optJoinBefore;
    joinDateSelect.options[1].text = dict.optJoinAfter;
    consentSelect.options[0].text = dict.optConsentYes;
    consentSelect.options[1].text = dict.optConsentNo;

    empQ08Input.placeholder = dict.phQ08;
    supQ08Input.placeholder = dict.phQ08;
    extremeReasonInput.placeholder = dict.phExtreme;
  }

  function loadSandboxCase(caseKey, updateUrl) {
    if (!VALID_CASES.has(caseKey)) return;
    state.activeCase = caseKey;
    const preset = BUNDLE.sandboxCases[caseKey];

    joinDateSelect.value = preset.joinDate;
    consentSelect.value = preset.consent;
    empQ08Input.value = preset.empQ08[state.lang];
    supQ08Input.value = preset.supQ08[state.lang];
    extremeReasonInput.value = preset.extremeReason[state.lang];

    const inputs = document.querySelectorAll(".score-input");
    inputs.forEach((input, idx) => {
      if (typeof preset.scores[idx] === "number") {
        input.value = preset.scores[idx].toFixed(1);
      }
    });

    presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.case === caseKey);
    });

    if (updateUrl) syncUrlQuery();
    evaluateRules();
  }

  function evaluateRules() {
    const dict = BUNDLE.ui[state.lang];
    const consentGranted = consentSelect.value === "yes";
    const postJan1 = joinDateSelect.value > "2026-01-01";
    const dualEvidenceValid = isSubstantive(empQ08Input.value) && isSubstantive(supQ08Input.value);

    let totalScore = 0;
    let rawQ08 = 4.0;
    let effQ08 = 4.0;

    document.querySelectorAll(".score-input").forEach((input) => {
      const id = Number(input.dataset.id);
      const w = Number(input.dataset.w);
      let raw = parseFloat(input.value);
      if (Number.isNaN(raw)) raw = 0;
      raw = Math.min(5, Math.max(0, Math.round(raw * 10) / 10));

      let eff = raw;
      if (id === 8) {
        rawQ08 = raw;
        eff = dualEvidenceValid ? raw : 0.0;
        effQ08 = eff;
      }

      const sub = Math.round(eff * w * 10) / 10;
      totalScore = Math.round((totalScore + sub) * 10) / 10;

      const effCell = document.getElementById(`cell-eff-${id}`);
      const subCell = document.getElementById(`cell-sub-${id}`);
      const gradeCell = document.getElementById(`cell-grade-${id}`);

      if (effCell) effCell.textContent = eff.toFixed(1);
      if (subCell) subCell.textContent = sub.toFixed(1);
      if (gradeCell) gradeCell.textContent = computeGrade(eff);
    });

    const isExtreme = totalScore <= 50.0 || totalScore > 80.0;
    const hasExtremeReason = (extremeReasonInput.value || "").trim().length > 0;
    const extremeBlocked = isExtreme && !hasExtremeReason;

    setBanner(consentBanner, !consentGranted, dict.alertConsent);
    setBanner(
      innovationBanner,
      !dualEvidenceValid,
      dict.alertInnovation.replace("{raw}", rawQ08.toFixed(1))
    );
    setBanner(
      extremeBanner,
      extremeBlocked,
      dict.alertExtreme.replace("{total}", totalScore.toFixed(1))
    );
    setBanner(tenureBanner, postJan1, dict.alertTenure);

    document.getElementById("kpiQ08").textContent = `${rawQ08.toFixed(1)} / ${effQ08.toFixed(1)}`;
    document.getElementById("kpiTotal").textContent = `${totalScore.toFixed(1)} / 100.0`;

    const kpiExtreme = document.getElementById("kpiExtreme");
    if (!isExtreme) {
      kpiExtreme.textContent = dict.kpiExtremeNormal;
      kpiExtreme.className = "kpi-value status-pass";
    } else if (hasExtremeReason) {
      kpiExtreme.textContent = dict.kpiExtremePass;
      kpiExtreme.className = "kpi-value status-pass";
    } else {
      kpiExtreme.textContent = dict.kpiExtremeBlock;
      kpiExtreme.className = "kpi-value status-block";
    }

    const kpiGate = document.getElementById("kpiGate");
    if (!consentGranted || extremeBlocked) {
      kpiGate.textContent = dict.kpiGateBlock;
      kpiGate.className = "kpi-value status-block";
    } else {
      kpiGate.textContent = dict.kpiGatePass;
      kpiGate.className = "kpi-value status-pass";
    }
  }

  langBtn.addEventListener("click", () => {
    const prevLang = state.lang;
    state.lang = state.lang === "tc" ? "en" : "tc";

    // Sync preset input text seamlessly if untouched from preset value
    const activePreset = BUNDLE.sandboxCases[state.activeCase];
    if (activePreset) {
      if (empQ08Input.value === activePreset.empQ08[prevLang]) {
        empQ08Input.value = activePreset.empQ08[state.lang];
      }
      if (supQ08Input.value === activePreset.supQ08[prevLang]) {
        supQ08Input.value = activePreset.supQ08[state.lang];
      }
      if (extremeReasonInput.value === activePreset.extremeReason[prevLang]) {
        extremeReasonInput.value = activePreset.extremeReason[state.lang];
      }
    }

    applyLanguage();
    syncUrlQuery();
    evaluateRules();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      loadSandboxCase(btn.dataset.case, true);
    });
  });

  [joinDateSelect, consentSelect].forEach((el) => {
    el.addEventListener("change", () => {
      clearActivePresetHighlight();
      evaluateRules();
    });
  });

  [empQ08Input, supQ08Input, extremeReasonInput].forEach((el) => {
    el.addEventListener("input", () => {
      clearActivePresetHighlight();
      evaluateRules();
    });
  });

  parseQueryWhitelist();
  buildScoreTable();
  applyLanguage();
  loadSandboxCase(state.activeCase, false);
})();
