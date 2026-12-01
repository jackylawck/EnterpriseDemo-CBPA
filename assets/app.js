(function () {
  "use strict";

  const criteria = [
    { id: 1, tc: "個性與紀律", en: "Personality & Discipline", w: 2 },
    { id: 2, tc: "工作知識和技能", en: "Job Knowledge & Skills", w: 2 },
    { id: 3, tc: "人際交往能力", en: "Interpersonal Skills", w: 2 },
    { id: 4, tc: "工作質量", en: "Work Quality", w: 3 },
    { id: 5, tc: "工作方式", en: "Work Approach & Methods", w: 3 },
    { id: 6, tc: "處理目標和期限", en: "Managing Goals & Deadlines", w: 3 },
    { id: 7, tc: "工作績效", en: "Work Performance", w: 3 },
    { id: 8, tc: "追求創新（雙向實證規則約束）", en: "Pursuit of Innovation (Dual-Evidence Governed)", w: 1 },
    { id: 9, tc: "關愛精神", en: "Caring & Team Spirit", w: 1 }
  ];

  const invalidWords = new Set([
    "", "無", "沒有", "冇", "n/a", "na", "nil", "none",
    "-", "0", "無事項", "未有", "無補充", "略", "正常", "一般", "暫無", "不適用"
  ]);

  const samples = {
    empTc: "建立自動化點檢清單，減少人工核對時間",
    empEn: "Built an automated checklist to cut manual reconciliation time",
    supTc: "已核實該點檢表於第二季推行並提升準確率",
    supEn: "Verified checklist rollout in Q2 with measurable accuracy gains"
  };

  const simBody = document.getElementById("simBody");
  const joinDateSelect = document.getElementById("joinDateSelect");
  const consentSelect = document.getElementById("consentSelect");
  const empQ08Input = document.getElementById("empQ08Input");
  const supQ08Input = document.getElementById("supQ08Input");
  const extremeReasonInput = document.getElementById("extremeReasonInput");

  const consentBanner = document.getElementById("consentBanner");
  const innovationBanner = document.getElementById("innovationBanner");
  const extremeBanner = document.getElementById("extremeBanner");
  const tenureBanner = document.getElementById("tenureBanner");

  function isEnglish() {
    return document.body.classList.contains("lang-en");
  }

  function isSubstantive(text) {
    const cleaned = (text || "").trim().toLowerCase();
    const compact = cleaned.replace(/\s+/g, "");
    if (compact.length < 4) return false;
    return !invalidWords.has(cleaned) && !invalidWords.has(compact);
  }

  function computeGrade(score) {
    if (score >= 5.0) return "A";
    if (score >= 4.0) return "B";
    if (score >= 3.0) return "C";
    if (score >= 2.0) return "D";
    if (score >= 1.0) return "E";
    return "F";
  }

  function buildTable() {
    simBody.textContent = "";
    criteria.forEach((item) => {
      const tr = document.createElement("tr");

      const tdCode = document.createElement("td");
      const codeEl = document.createElement("code");
      codeEl.textContent = `Q0${item.id}`;
      tdCode.appendChild(codeEl);

      const tdName = document.createElement("td");
      const spanTc = document.createElement("span");
      spanTc.className = "tc";
      spanTc.textContent = item.tc;
      const spanEn = document.createElement("span");
      spanEn.className = "en";
      spanEn.textContent = item.en;
      tdName.appendChild(spanTc);
      tdName.appendChild(spanEn);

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
      input.addEventListener("input", evaluateRules);
      tdInput.appendChild(input);

      const tdEff = document.createElement("td");
      tdEff.id = `cell-eff-${item.id}`;
      tdEff.textContent = "4.0";

      const tdSub = document.createElement("td");
      tdSub.id = `cell-sub-${item.id}`;
      tdSub.textContent = (4.0 * item.w).toFixed(1);

      const tdGrade = document.createElement("td");
      tdGrade.id = `cell-grade-${item.id}`;
      tdGrade.textContent = "B";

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

  function syncLanguageControls() {
    const en = isEnglish();
    document.documentElement.lang = en ? "en" : "zh-HK";

    joinDateSelect.options[0].text = en
      ? "2025-06-15 (Joined on/before Jan 1, 2026 — Q1.7 Required)"
      : "2025-06-15（2026年1月1日或之前入職 — 需檢視去年目標）";
    joinDateSelect.options[1].text = en
      ? "2026-03-01 (Joined after Jan 1, 2026 — Q1.7 Auto-Exempt)"
      : "2026-03-01（2026年1月1日後入職 — 自動免答 Q1.7）";

    consentSelect.options[0].text = en
      ? "Checked — Consent to Cross-Border Transfer to HK HQ (Gate Passed)"
      : "已勾選同意傳輸至香港總部 M365（放行寫入）";
    consentSelect.options[1].text = en
      ? "Unchecked — Missing Cross-Border Consent (Flow 2A Blocked)"
      : "未勾選同意（觸發 Flow 2A 閘門攔截）";

    if (en && empQ08Input.value === samples.empTc) empQ08Input.value = samples.empEn;
    if (!en && empQ08Input.value === samples.empEn) empQ08Input.value = samples.empTc;

    if (en && supQ08Input.value === samples.supTc) supQ08Input.value = samples.supEn;
    if (!en && supQ08Input.value === samples.supEn) supQ08Input.value = samples.supTc;

    extremeReasonInput.placeholder = en
      ? "Raise any score to 4.5 so Total > 80.0 to test the mandatory justification gate"
      : "嘗試將任一題調高至 4.5 分使總分超過 80.0，觀察攔截提示";
  }

  function evaluateRules() {
    const en = isEnglish();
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

    // Banners (Safe textContent rendering)
    if (!consentGranted) {
      consentBanner.style.display = "block";
      consentBanner.textContent = en
        ? "⛔ Flow 2A Gate Blocked: Employee did not check Cross-Border Personal Data Transfer Consent (PIPL Art. 39). Record ingestion terminated."
        : "⛔ Flow 2A 閘門攔截：員工未勾選「跨境個人資料傳輸與處理確認」，系統依規終止寫入並拒絕傳輸至香港總部。";
    } else {
      consentBanner.style.display = "none";
    }

    if (!dualEvidenceValid) {
      innovationBanner.style.display = "block";
      innovationBanner.textContent = en
        ? `⚠️ Dual-Evidence Innovation Rule Triggered: Raw SupQ08 (${rawQ08.toFixed(1)}) is preserved for audit, while SupQ08_Eff is overridden to 0.0 because either employee or manager omitted concrete examples.`
        : `⚠️ 觸發「追求創新」雙向實證規則：系統已永久保留主管原始分 SupQ08（${rawQ08.toFixed(1)} 分）作審計留痕，但因員工或主管任一方欠缺具體創新事例，實際計算分 SupQ08_Eff 已自動覆寫為 0.0 分！`;
    } else {
      innovationBanner.style.display = "none";
    }

    if (extremeBlocked) {
      extremeBanner.style.display = "block";
      extremeBanner.textContent = en
        ? `⛔ Extreme Score Gate Blocked: Total Score (${totalScore.toFixed(1)}) is ≤ 50.0 or > 80.0 without written justification (ExtremeScoreReason). Progression to employee confirmation is blocked.`
        : `⛔ 觸發異常分數門檻攔截：加權總分（${totalScore.toFixed(1)} 分）落入 ≤ 50.0 或 > 80.0 區間，主管必須填寫「異常分數原因說明」方可推進至員工確認階段！`;
    } else {
      extremeBanner.style.display = "none";
    }

    if (postJan1) {
      tenureBanner.style.display = "block";
      tenureBanner.textContent = en
        ? "ℹ️ Tenure Rule Applied: Employee joined after 2026-01-01; Question 1.7 (Prior-Year Goal Review) is automatically populated as 'Not Applicable'."
        : "ℹ️ 入職日免答規則生效：受評員工於 2026 年 1 月 1 日後入職，A 部第 1.7 題（去年目標檢視）已自動寫入「不適用（本年1月1日後入職）」。";
    } else {
      tenureBanner.style.display = "none";
    }

    // KPI Cards
    document.getElementById("kpiQ08").textContent = `${rawQ08.toFixed(1)} / ${effQ08.toFixed(1)}`;
    document.getElementById("kpiTotal").textContent = `${totalScore.toFixed(1)} / 100.0`;

    const kpiExtreme = document.getElementById("kpiExtreme");
    if (!isExtreme) {
      kpiExtreme.textContent = en ? "Normal Range" : "正常區間 (50.1–80.0)";
      kpiExtreme.className = "kpi-value status-pass";
    } else if (hasExtremeReason) {
      kpiExtreme.textContent = en ? "Justified (Passed)" : "已補填原因（放行）";
      kpiExtreme.className = "kpi-value status-pass";
    } else {
      kpiExtreme.textContent = en ? "Justification Required" : "需補填原因（攔截）";
      kpiExtreme.className = "kpi-value status-block";
    }

    const kpiGate = document.getElementById("kpiGate");
    if (!consentGranted || extremeBlocked) {
      kpiGate.textContent = en ? "Blocked by Gate" : "閘門攔截待處理";
      kpiGate.className = "kpi-value status-block";
    } else {
      kpiGate.textContent = en ? "Passed (Ready)" : "通過檢核（准予推進）";
      kpiGate.className = "kpi-value status-pass";
    }
  }

  document.getElementById("langBtn").addEventListener("click", () => {
    document.body.classList.toggle("lang-en");
    syncLanguageControls();
    evaluateRules();
  });

  joinDateSelect.addEventListener("change", evaluateRules);
  consentSelect.addEventListener("change", evaluateRules);
  empQ08Input.addEventListener("input", evaluateRules);
  supQ08Input.addEventListener("input", evaluateRules);
  extremeReasonInput.addEventListener("input", evaluateRules);

  buildTable();
  syncLanguageControls();
  evaluateRules();
})();
