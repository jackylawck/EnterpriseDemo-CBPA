(function () {
  "use strict";

  function deepFreeze(obj) {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }
    Object.keys(obj).forEach((key) => {
      deepFreeze(obj[key]);
    });
    return Object.freeze(obj);
  }

  const I18N_BUNDLE = {
    meta: {
      tc: {
        htmlLang: "zh-HK",
        title: "跨境績效評核自動化系統 EnterpriseDemo-CBPA | Zero-License M365 Governance Demo",
        description: "EnterpriseDemo-CBPA 是一套零額外授權的跨境績效評核自動化工作流示範，解決香港總部（有 M365 授權）與內地營運團隊（無 M365 授權）之不對稱授權協作難題，落實香港 PDPO 第486章、中國 PIPL 跨境人事豁免及 ISO/IEC 27001/27701 治理規範。"
      },
      en: {
        htmlLang: "en",
        title: "EnterpriseDemo-CBPA | Zero-License Cross-Border M365 Performance Appraisal Demo",
        description: "Zero-extra-license M365 cross-border performance appraisal workflow bridging unlicensed regional operations and licensed Hong Kong HQ with RBAC, PDPO/PIPL controls, and HTML batch approval."
      }
    },

    criteria: [
      { id: 1, w: 2, tc: "個性與紀律", en: "Personality & Discipline" },
      { id: 2, w: 2, tc: "工作知識和技能", en: "Job Knowledge & Skills" },
      { id: 3, w: 2, tc: "人際交往能力", en: "Interpersonal Skills" },
      { id: 4, w: 3, tc: "工作質量", en: "Work Quality" },
      { id: 5, w: 3, tc: "工作方式", en: "Work Approach & Methods" },
      { id: 6, w: 3, tc: "處理目標和期限", en: "Managing Goals & Deadlines" },
      { id: 7, w: 3, tc: "工作績效", en: "Work Performance" },
      { id: 8, w: 1, tc: "追求創新（雙向實證規則約束）", en: "Pursuit of Innovation (Dual-Evidence Governed)" },
      { id: 9, w: 1, tc: "關愛精神", en: "Caring & Team Spirit" }
    ],

    invalidWords: [
      "", "無", "沒有", "冇", "n/a", "na", "nil", "none",
      "-", "0", "無事項", "未有", "無補充", "略", "正常", "一般", "暫無", "不適用"
    ],

    sandboxCases: {
      t1: {
        joinDate: "2025-06-15",
        consent: "yes",
        scores: [4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0],
        empQ08: {
          tc: "建立自動化點檢清單，減少人工核對時間",
          en: "Built an automated checklist to cut manual reconciliation time"
        },
        supQ08: {
          tc: "已核實該點檢表於第二季推行並提升準確率",
          en: "Verified checklist rollout in Q2 with measurable accuracy gains"
        },
        extremeReason: { tc: "", en: "" }
      },
      t2: {
        joinDate: "2025-06-15",
        consent: "yes",
        scores: [4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0],
        empQ08: {
          tc: "優化倉務標籤分類方式，加快盤點速度",
          en: "Reorganized inventory label taxonomy to accelerate stocktake"
        },
        supQ08: {
          tc: "無",
          en: "N/A"
        },
        extremeReason: { tc: "", en: "" }
      },
      t3: {
        joinDate: "2025-06-15",
        consent: "yes",
        scores: [4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5],
        empQ08: {
          tc: "主導跨境報表標準化，每月節省 12 小時工時",
          en: "Standardized cross-border reporting templates, saving 12 hours monthly"
        },
        supQ08: {
          tc: "已於第三季全面採用並獲部門經理確認成效",
          en: "Adopted across Q3 operations and verified by department head"
        },
        extremeReason: { tc: "", en: "" }
      },
      t4: {
        joinDate: "2026-03-01",
        consent: "no",
        scores: [3.5, 4.0, 3.5, 4.0, 3.5, 4.0, 4.0, 3.5, 4.0],
        empQ08: {
          tc: "提出新人入職檢查表改善建議",
          en: "Proposed improvements to the onboarding verification checklist"
        },
        supQ08: {
          tc: "已採納並於本季試用中",
          en: "Adopted and currently under pilot testing this quarter"
        },
        extremeReason: { tc: "", en: "" }
      }
    },

    ui: {
      tc: {
        langToggle: "Switch to English",
        corpBadge: "跨境企業管治・零額外授權開源示範",
        heroTitle: "EnterpriseDemo-CBPA：跨境績效評核自動化系統",
        heroSubtitle: "1 SharePoint 清單 ＋ 4 張 Forms ＋ 5 條 Power Automate 流程 ＋ HTML 總表批核（MVP+）",
        badgeRepo: "EnterpriseDemo-CBPA",
        badgeCompliance: "HK PDPO | PRC PIPL Art.5(2)",
        badgeControls: "ISO 27001 | 27701 Aligned",
        badgeNonAi: "Non-AI Deterministic",
        badgeZeroLic: "Zero Extra License",
        taglineTitle: "「破解中港跨境營運『不對稱授權』難題——零額外授權實現確定性評核與合規閉環」",
        taglineDesc: "無需為內地行政與受評同事增購 M365 授權，即可透過雙向實證規則、跨境同意閘門與權限隔離清單，將評核安全匯流至香港總部管理層審批歸檔。",
        sec1Heading: "📌 業務痛點與跨境合規定位",
        sec1P1: "在中港雙邊營運的企業中，香港總部主管與 HR 擁有完整 M365 企業授權，但內地行政協調人員與前線同事往往未配置 M365 帳號。若為每年一次的評核購買全員授權，成本不符合比例；若改用電郵傳送 Excel 表格，則極易引發版本錯亂、公式被篡改及機密評語外洩風險。",
        sec1P2: "EnterpriseDemo-CBPA 完全採用 M365 標準連接器（無 Dataverse、無付費 PDF 插件），以補償性控制填補不對稱授權缺口：前端採集嵌入雙語 PICS 聲明與強制跨境傳輸同意勾選，後端清單中斷權限繼承（僅授權 HR 批核者、HR 支援及管理層批核者存取），並刻意採用非 AI 確定性規則引擎，從源頭規避高風險 AI 法規負擔。",
        sec2Heading: "🏛️ 七階段狀態機與雙向退回閉環",
        step1Tag: "階段 01 • Form 1 → Flow 1",
        step1Title: "內地行政統一發起",
        step1Desc: "行政一次填入基本資料與出勤獎懲，防重複建檔並簽發 8 位 SubmissionKey。",
        step2Tag: "階段 02 • Form 2 → Flow 2A",
        step2Title: "員工自評與跨境同意",
        step2Desc: "入職日晚於 1/1 自動免答 1.7 題；最末題強制勾選跨境傳輸同意並支援空值局部修改。",
        step3Tag: "階段 03 • Form 3 → Flow 2B",
        step3Title: "香港主管評分與實證檢核",
        step3Desc: "Entra ID 驗證身分；執行創新雙向實證零分規則（保留原分）及異常分數門檻。",
        step4Tag: "階段 04 • Form 4 → Flow 2C",
        step4Title: "員工確認與主管簽署",
        step4Desc: "員工核對隱藏 D 部的 A–C 部摘要（有異議可退回），確認後觸發主管 Approvals 簽署。",
        step5Tag: "階段 05 • Flow 3 批次歸檔",
        step5Title: "HTML 總表批核與唯讀鎖定",
        step5Desc: "HR 填 D 部並勾選完成後，Concurrency=1 打包 HTML 總表送管理層批核並鎖定唯讀。",
        sec3Heading: "🧮 互動式「雙向實證計分」與合規閘門模擬器",
        sec3Intro: "點選下方 4 組沙盒實測案例（支援網址參數 ?case=t1 至 t4 與 ?lang=en），或自行調整 9 項評分、創新事例、入職日期與跨境同意狀態，即時驗證 Flow 2A / Flow 2B 規則引擎：",
        presetLabel: "沙盒實測情境：",
        btnT1: "T1：正常雙向實證放行",
        btnT2: "T2：創新單方無實證歸零",
        btnT3: "T3：異常高分無說明攔截",
        btnT4: "T4：缺跨境同意＋新入職免答",
        lblJoinDate: "員工入職日期（測試 Q1.7 免答規則）：",
        lblConsent: "Form 2 跨境個人資料傳輸確認（PIPL 單獨同意）：",
        lblEmpQ08: "Q08 員工創新具體事項（EmpRemark08）：",
        lblSupQ08: "Q08 主管核實創新事項（SupRemark08）：",
        lblExtremeReason: "異常分數原因說明（總分 ≤ 50.0 或高於 80.0 時必填）：",
        optJoinBefore: "2025-06-15（2026年1月1日或之前入職 — 需檢視去年目標）",
        optJoinAfter: "2026-03-01（2026年1月1日後入職 — 自動免答 Q1.7）",
        optConsentYes: "已勾選同意傳輸至香港總部 M365（放行寫入）",
        optConsentNo: "未勾選同意（觸發 Flow 2A 閘門攔截）",
        phQ08: "留空或填「無」測試雙向零分規則",
        phExtreme: "當總分 ≤ 50.0 或高於 80.0 時，輸入原因說明即可解除攔截",
        thCode: "#",
        thCriterion: "評估維度（B 部）",
        thWeight: "權重",
        thRaw: "主管原始分 (0–5)",
        thEff: "有效計算分",
        thSub: "小計",
        thGrade: "評級",
        kpiQ08Lbl: "Q08 原始分 / 有效分",
        kpiTotalLbl: "加權總分（滿分 100）",
        kpiExtremeLbl: "異常分數門檻狀態",
        kpiGateLbl: "流程狀態推進結果",
        kpiExtremeNormal: "正常區間 (50.1–80.0)",
        kpiExtremePass: "已補填原因（放行）",
        kpiExtremeBlock: "需補填原因（攔截）",
        kpiGatePass: "通過檢核（准予推進）",
        kpiGateBlock: "閘門攔截待處理",
        alertConsent: "⛔ Flow 2A 閘門攔截：員工未勾選「跨境個人資料傳輸與處理確認」（PIPL 第 39 條），系統依規終止寫入並拒絕傳輸至香港總部。",
        alertInnovation: "⚠️ 觸發「追求創新」雙向實證規則：系統永久保留主管原始分 SupQ08（{raw} 分）作審計留痕，但因員工或主管任一方欠缺具體創新事例，有效計算分 SupQ08_Eff 已自動覆寫為 0.0 分！",
        alertExtreme: "⛔ 觸發異常分數門檻攔截：加權總分（{total} 分）落入 ≤ 50.0 或高於 80.0 區間，主管必須填寫「異常分數原因說明」方可推進至員工確認階段！",
        alertTenure: "ℹ️ 入職日免答規則生效：受評員工於 2026 年 1 月 1 日後入職，A 部第 1.7 題（去年目標檢視）已自動寫入「不適用（本年1月1日後入職）」。",
        sec4Heading: "⚖️ 法規適用性劃界與內控矩陣",
        thReg: "法規 / 國際標準",
        thApp: "適用判定",
        thCtrl: "工程控制與法律依據說明",
        reg1Sub: "香港《個人資料（私隱）條例》",
        reg1App: "直接適用",
        reg1Desc: "落實六大保障資料原則：表單開頭嵌入雙語 PICS（DPP1）、確認前容許退回更正（DPP2/6）、中斷繼承 RBAC 隔離後台與 D 部（DPP4）。",
        reg2Sub: "中國《個人信息保護法》及網信辦跨境規定",
        reg2App: "適用（含人事豁免）",
        reg2Desc: "符合網信辦《促進和規範數據跨境流動規定》第 5(2) 條跨境人力資源管理豁免（免申報備案）；同時透過強制跨境同意勾選及內部 PIPIA 留檔滿足 PIPL 第 39/55 條要求。",
        reg3Sub: "資訊安全與私隱資訊管理控制項",
        reg3App: "控制項參考對齊",
        reg3Desc: "以 SharePoint Version History 提供欄位級變更追溯證據，配合 M365 Approvals 時間戳記與結案 Stop sharing 唯讀鎖定（嚴正區分工程控制對齊與組織正式認證）。",
        reg4Sub: "歐盟 AI 法案、ISO 42001 及 GDPR",
        reg4App: "明確不適用 (N/A)",
        reg4Desc: "系統零機器學習／零 LLM 推理，屬純確定性規則引擎，合法豁免高風險 AI 規範；業務與人員僅限中港兩地，不觸發 GDPR 域外管轄。",
        sec5Heading: "📂 倉庫架構文件、流程藍圖與合規範本",
        tech1Title: "1. 唯一佔位符防碰撞",
        tech1Desc: "Flow 1 先以 TEMP-ResponseID 建檔，取得 SharePoint 自增 ID 後立即更新為 DEMO-2026-0001，杜絕併發唯一鍵衝突。",
        tech2Title: "2. 雙層空值安全局部修改",
        tech2Desc: "針對 Power Automate if() 雙分支預先求值特性，以巢狀 empty() 防護避免退回留空欄位觸發 int('') 報錯。",
        tech3Title: "3. 併發安全 HTML 總表批核",
        tech3Desc: "Flow 3 開啟 Concurrency = 1 並比對全員進度，全員齊備後生成帶框線 HTML 總覽表送管理層一鍵批核並鎖定唯讀。",
        linkCompliance: "法規適用性評估矩陣",
        linkPics: "雙語 PICS 與跨境同意範本",
        linkPipia: "PIPIA 跨境影響評估表",
        linkSp: "SharePoint 欄位與 RBAC",
        linkForms: "4 張 Forms 問卷規格",
        linkF1: "Flow 1 行政發起藍圖",
        linkF2a: "Flow 2A 員工自評藍圖",
        linkF2b: "Flow 2B 計分引擎藍圖",
        linkF2c: "Flow 2C 雙向確認藍圖",
        linkF3: "Flow 3 批次批核藍圖",
        linkExpr: "Power Automate 表達式庫",
        linkSchema: "JSON Schema 數據契約",
        linkHtml: "HTML 審批總表範本",
        linkSec: "安全邊界與免責聲明",
        footerCopy: "© 2026 Enterprise Demo Framework. 採 MIT License 授權發佈。",
        footerDisclaimer: "免責聲明：本專案為企業管治與低代碼架構研究而設之通用示範（Enterprise Demo），文中所使用之數據、機構名稱、表單識別碼及端點網址均為脫敏佔位符，不構成正式法律意見。"
      },

      en: {
        langToggle: "切換至繁體中文",
        corpBadge: "Cross-Border Enterprise Governance • Zero-License Demo",
        heroTitle: "EnterpriseDemo-CBPA: Cross-Border Performance Appraisal Workflow",
        heroSubtitle: "1 SharePoint List + 4 Forms + 5 Power Automate Flows + Inline HTML Batch Approval (MVP+)",
        badgeRepo: "EnterpriseDemo-CBPA",
        badgeCompliance: "HK PDPO | PRC PIPL Art.5(2)",
        badgeControls: "ISO 27001 | 27701 Aligned",
        badgeNonAi: "Non-AI Deterministic",
        badgeZeroLic: "Zero Extra License",
        taglineTitle: "\"Bridging Asymmetric M365 Licensing Across Cross-Border Operations with Deterministic Governance\"",
        taglineDesc: "Enables unlicensed regional staff to initiate, self-assess, and confirm appraisals while routing scoring, HR calibration, and executive sign-off into a permission-isolated Hong Kong HQ M365 tenant.",
        sec1Heading: "📌 Cross-Border Challenge & Architectural Positioning",
        sec1P1: "In cross-border operations between Hong Kong HQ and Mainland branches, HQ managers and HR hold licensed M365 accounts, whereas regional admin coordinators and frontline staff operate without M365 seats. Circulating Excel files via email introduces version drift, broken formulas, and confidentiality leaks.",
        sec1P2: "EnterpriseDemo-CBPA uses 100% standard M365 connectors (no Dataverse, no paid PDF plugins) with Compensating Controls: external intake forms enforce bilingual PICS notices, mandatory cross-border consent, and Record Matching (AppraisalID + SubmissionKey + Email), while backend SharePoint permissions strictly isolate confidential HR recommendations (Section D).",
        sec2Heading: "🏛️ Seven-Stage State Machine & Two-Way Return Loop",
        step1Tag: "Stage 01 • Form 1 → Flow 1",
        step1Title: "Regional Admin Initiation",
        step1Desc: "Admin enters staff metadata & attendance once; prevents duplicates and issues an 8-char SubmissionKey.",
        step2Tag: "Stage 02 • Form 2 → Flow 2A",
        step2Title: "Self-Appraisal & Consent",
        step2Desc: "Auto-exempts Q1.7 if joined after Jan 1; enforces mandatory cross-border consent & null-safe partial edits.",
        step3Tag: "Stage 03 • Form 3 → Flow 2B",
        step3Title: "HQ Manager Scoring",
        step3Desc: "Entra ID authenticated; runs dual-evidence innovation check (preserving raw score) & extreme score gate.",
        step4Tag: "Stage 04 • Form 4 → Flow 2C",
        step4Title: "Dual Confirmation Loop",
        step4Desc: "Employee verifies A–C preview (Section D hidden), followed by authenticated manager Approvals sign-off.",
        step5Tag: "Stage 05 • Flow 3 Archive",
        step5Title: "HTML Batch Approval & Lock",
        step5Desc: "HR enters Section D; Concurrency=1 batch gate sends inline HTML table to Director & locks read-only.",
        sec3Heading: "🧮 Interactive Dual-Evidence Scoring & Governance Gate Simulator",
        sec3Intro: "Select any of the 4 sandbox test cases (supports URL query params ?case=t1..t4 and ?lang=en), or edit ratings, innovation examples, join date, and consent to test Flow 2A / Flow 2B rules in real time:",
        presetLabel: "Sandbox Test Cases:",
        btnT1: "T1: Standard Pass",
        btnT2: "T2: Missing Evidence (Q08=0)",
        btnT3: "T3: Extreme Score Blocked",
        btnT4: "T4: No Consent + Tenure Rule",
        lblJoinDate: "Employee Join Date (Tests Q1.7 Exemption):",
        lblConsent: "Form 2 Cross-Border Transfer Consent (PIPL Gate):",
        lblEmpQ08: "Q08 Employee Innovation Example (EmpRemark08):",
        lblSupQ08: "Q08 Manager Verified Example (SupRemark08):",
        lblExtremeReason: "Extreme Score Justification (Required if Total ≤ 50.0 or above 80.0):",
        optJoinBefore: "2025-06-15 (Joined on/before Jan 1, 2026 — Q1.7 Required)",
        optJoinAfter: "2026-03-01 (Joined after Jan 1, 2026 — Q1.7 Auto-Exempt)",
        optConsentYes: "Checked — Consent to Cross-Border Transfer to HK HQ (Gate Passed)",
        optConsentNo: "Unchecked — Missing Cross-Border Consent (Flow 2A Blocked)",
        phQ08: "Leave blank or enter \"N/A\" to test dual-evidence zero rule",
        phExtreme: "Enter written justification when Total ≤ 50.0 or above 80.0 to clear the gate",
        thCode: "#",
        thCriterion: "Competency Criterion (Section B)",
        thWeight: "Weight",
        thRaw: "Raw Score (0–5)",
        thEff: "Effective Score",
        thSub: "Subtotal",
        thGrade: "Grade",
        kpiQ08Lbl: "Q08 Raw / Effective",
        kpiTotalLbl: "Weighted Total (/100)",
        kpiExtremeLbl: "Extreme Score Gate",
        kpiGateLbl: "Workflow Gate Result",
        kpiExtremeNormal: "Normal Range (50.1–80.0)",
        kpiExtremePass: "Justified (Passed)",
        kpiExtremeBlock: "Justification Required",
        kpiGatePass: "Passed (Ready)",
        kpiGateBlock: "Blocked by Gate",
        alertConsent: "⛔ Flow 2A Gate Blocked: Employee did not check Cross-Border Personal Data Transfer Consent (PIPL Art. 39). Record ingestion terminated.",
        alertInnovation: "⚠️ Dual-Evidence Innovation Rule Triggered: Raw SupQ08 ({raw}) is preserved for audit, while SupQ08_Eff is overridden to 0.0 because either employee or manager omitted concrete examples.",
        alertExtreme: "⛔ Extreme Score Gate Blocked: Total Score ({total}) is ≤ 50.0 or above 80.0 without written justification (ExtremeScoreReason). Progression to employee confirmation is blocked.",
        alertTenure: "ℹ️ Tenure Rule Applied: Employee joined after 2026-01-01; Question 1.7 (Prior-Year Goal Review) is automatically populated as 'Not Applicable'.",
        sec4Heading: "⚖️ Regulatory Applicability Scoping & Control Matrix",
        thReg: "Regulation / Standard",
        thApp: "Applicability",
        thCtrl: "Control Implementation & Legal Scoping",
        reg1Sub: "Personal Data (Privacy) Ordinance",
        reg1App: "Applicable",
        reg1Desc: "Enforces DPPs 1–6 via upfront bilingual PICS, employee verification/return loop, and broken-inheritance RBAC isolating Section D.",
        reg2Sub: "PRC PIPL & Cross-Border Data Provisions",
        reg2App: "Applicable (HR Exempt)",
        reg2Desc: "Qualifies for CAC Art. 5(2) cross-border HR exemption while fulfilling PIPL Art. 39 notice/consent and Art. 55 internal PIPIA retention.",
        reg3Sub: "InfoSec & Privacy Control Alignment",
        reg3App: "Control-Aligned",
        reg3Desc: "Aligns with access control, segregation of duties, and change traceability via Version History and post-approval Stop sharing read-only lock (non-certified reference).",
        reg4Sub: "EU AI Act, ISO/IEC 42001 & GDPR",
        reg4App: "Not Applicable",
        reg4Desc: "Zero ML/LLM inference (pure deterministic rules) avoids High-Risk AI scope; regional scope confined to HK & Mainland China (outside GDPR territorial reach).",
        sec5Heading: "📂 Repository Artifacts, Flow Blueprints & Compliance Templates",
        tech1Title: "1. Collision-Free ID Placeholder",
        tech1Desc: "Creates items with TEMP-ResponseID before updating to DEMO-2026-0001 to prevent unique-key collisions under concurrency.",
        tech2Title: "2. Null-Safe Partial Edit Casting",
        tech2Desc: "Guards against eager if() evaluation so blank fields during partial edits preserve prior numeric values cleanly.",
        tech3Title: "3. Concurrency-Safe HTML Batch Gate",
        tech3Desc: "Enforces Concurrency = 1 batch gating to render an inline HTML executive table and lock records post-approval.",
        linkCompliance: "Compliance Mapping",
        linkPics: "PICS & Consent Template",
        linkPipia: "PIPIA Template",
        linkSp: "SharePoint Schema",
        linkForms: "Forms Questionnaire",
        linkF1: "Flow 1 JSON",
        linkF2a: "Flow 2A JSON",
        linkF2b: "Flow 2B JSON",
        linkF2c: "Flow 2C JSON",
        linkF3: "Flow 3 JSON",
        linkExpr: "PA Expressions",
        linkSchema: "JSON Schema",
        linkHtml: "HTML Table Template",
        linkSec: "Security & Disclaimer",
        footerCopy: "© 2026 Enterprise Demo Framework. Released under the MIT License.",
        footerDisclaimer: "Disclaimer: This project is a generic enterprise demo created for architectural and governance research. All data, organizational names, Form IDs, and endpoints used are sanitized placeholders and do not constitute formal legal advice."
      }
    }
  };

  Object.defineProperty(window, "CBPA_I18N", {
    value: deepFreeze(I18N_BUNDLE),
    writable: false,
    configurable: false,
    enumerable: true
  });
})();
