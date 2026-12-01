# EnterpriseDemo-CBPA — Cross-Border Performance Appraisal Workflow (MVP+)
# 跨境績效評核自動化工作流示範（零額外授權 MVP+ 架構）

[![Interactive Demo](https://img.shields.io/badge/Interactive%20Demo-GitHub%20Pages-0078D4.svg)](https://jackylawck.github.io/EnterpriseDemo-CBPA/)
[![Compliance](https://img.shields.io/badge/Compliance-HK%20PDPO%20%7C%20PRC%20PIPL%20Art.5(2)-green.svg)](docs/compliance_mapping.md)
[![Controls](https://img.shields.io/badge/Controls-ISO%2027001%20%7C%2027701%20Aligned-blue.svg)](docs/compliance_mapping.md)
[![AI Governance](https://img.shields.io/badge/AI%20Governance-Non--AI%20Deterministic-teal.svg)](docs/compliance_mapping.md)
[![M365 Stack](https://img.shields.io/badge/M365-Zero%20Extra%20License-orange.svg)](docs/sharepoint_schema.md)

> **Live Interactive Governance Simulator（線上互動展示與模擬器）**：  
> 👉 **[https://jackylawck.github.io/EnterpriseDemo-CBPA/](https://jackylawck.github.io/EnterpriseDemo-CBPA/)**

---

## 1. The Business Challenge: Cross-Border Operations with Asymmetric Licensing
## 一、 核心業務痛點：中港跨境營運下的「不對稱授權」難題

Many Hong Kong-headquartered enterprises operating alongside Mainland China branches or partner facilities face a structural governance gap: **Hong Kong HQ managers and HR hold licensed Microsoft 365 accounts, while Mainland administrative coordinators and frontline staff operate without M365 seats.**

在許多香港總部與內地營運團隊並行的企業中，往往存在結構性的授權與治理斷層：**香港總部的評審主管與 HR 擁有完整的 Microsoft 365 企業授權，但內地的行政協調人員與前線受評同事並未配置 M365 帳號。**

- **Why not buy full licenses for everyone?（為何不全員增購授權？）**  
  Procuring enterprise M365 seats solely for an annual performance appraisal cycle is cost-prohibitive for SMEs and regional operations.  
  僅為了每年一度的績效評核而為全體區域同事購買企業授權，在成本效益上並不符合中小企營運實際。
- **Why not circulate Excel files via email?（為何不沿用電郵傳送 Excel 表格？）**  
  Passing spreadsheets back and forth across regions creates version drift, broken formulas, accidental overwrites, and severe confidentiality risks (such as exposing HR calibration notes).  
  透過電郵或通訊工具來回傳送 Excel 評核表，極易衍生版本混亂、公式被誤改，以及機密評語外洩的合規風險。

**EnterpriseDemo-CBPA** bridges this cross-border divide using **100% standard Microsoft 365 connectors** (**1 SharePoint List + 4 Microsoft Forms + 5 Power Automate Flows + M365 Approvals**), applying **Compensating Architectural Controls** to achieve strong governance without extra licensing or fragile PDF conversion pipelines.

**EnterpriseDemo-CBPA** 透過 **100% 原生標準版 Microsoft 365 元件（1 個 SharePoint 清單 ＋ 4 張 Microsoft Forms ＋ 5 條 Power Automate 流程 ＋ M365 Approvals）**，以**補償性架構控制（Compensating Controls）**打通無授權內地團隊與有授權香港總部的協作閉環，並以內嵌 **HTML 總覽表批核**取代繁重的 Excel 轉 PDF 流程。

---

## 2. End-to-End Architecture & Seven-Stage State Machine
## 二、 端到端流程架構與七階段狀態機

```mermaid
flowchart TD
    F1["Demo-Form 1: Regional Admin Initiation<br/>(admin@partnerdemo.com | Anyone)"] --> FL1["Flow 1: Duplicate Check & Intake<br/>Assign DEMO-2026-XXXX + 8-char SubmissionKey"]
    FL1 --> S1(["1_SelfAppraisalPending"])

    S1 --> F2["Demo-Form 2: Employee Self-Appraisal<br/>(PICS + Mandatory Cross-Border Consent)"]
    F2 <-->|"Two-Way Return / Null-Safe Partial Edit"| FL2A["Flow 2A: Status Gate & Tenure Rule<br/>(Auto-exempt Q1.7 if joined after Jan 1, 2026)"]
    FL2A --> S2(["2_ManagerScoringPending"])

    S2 --> F3["Demo-Form 3: HQ Manager Scoring<br/>(Entra ID Auth + Responder Email Check)"]
    F3 --> FL2B["Flow 2B: Deterministic Scoring Engine<br/>Dual-Evidence Innovation Rule + Extreme Score Gate"]
    FL2B -->|"Return to Employee"| S1
    FL2B -->|"Pass Validation"| S3(["3_EmployeeConfirmPending"])

    S3 --> F4["Demo-Form 4: Employee Confirmation<br/>(Preview Email Hides HR Section D)"]
    F4 --> FL2C_1["Flow 2C (Scope 1): Employee Sign-Off<br/>Record Name & UTC+8 Date"]
    FL2C_1 -->|"Dispute / Return"| S2
    FL2C_1 --> S4(["4_ManagerSignOffPending"])

    S4 --> FL2C_2["Flow 2C (Scope 2): M365 Approvals<br/>Authenticated HQ Manager Sign-Off"]
    FL2C_2 -->|"Return"| S2
    FL2C_2 --> S5(["5_HRReviewPending"])

    S5 -->|"HR enters Section D & ticks HRApproved"| FL3["Flow 3 (Concurrency = 1)<br/>Batch Gate: All Non-Exempt Staff Ready?"]
    FL3 -->|"Yes: Build Inline HTML Summary Table"| S6(["6_ManagementApprovalPending"])
    S6 --> APP["M365 Approvals -> Executive Director<br/>(director@companydemo.com)"]
    APP -->|"Approved"| S7(["7_Archived<br/>Stop Sharing + Read-Only RBAC Lock"])
```

### State Machine Overview（七階段狀態機總覽）

| Status Code | Responsible Role | Gate & Action Summary |
| :--- | :--- | :--- |
| `1_SelfAppraisalPending` | Regional Employee (`employee@companydemo.com`) | Initiated by Regional Admin (`Demo-Form 1`) with attendance pre-filled; employee submits self-appraisal and affirmative cross-border consent (`Demo-Form 2`). |
| `2_ManagerScoringPending` | HQ Line Manager (`manager@companydemo.com`) | Authenticated Entra ID manager enters scores & remarks (`Demo-Form 3`); `Flow 2B` enforces dual-evidence innovation and extreme score rules. |
| `3_EmployeeConfirmPending` | Regional Employee (`employee@companydemo.com`) | Employee reviews Section A–C HTML preview (Section D hidden) and confirms or disputes (`Demo-Form 4`). |
| `4_ManagerSignOffPending` | HQ Line Manager (`manager@companydemo.com`) | Manager completes formal sign-off via M365 Approvals (`Flow 2C`). |
| `5_HRReviewPending` | HR Support & HR Approver (`hr-approver@companydemo.com`) | HR calibrates records in SharePoint, enters confidential Section D notes, and ticks `HRApproved`. |
| `6_ManagementApprovalPending` | Executive Approver (`director@companydemo.com`) | `Flow 3` (`Concurrency = 1`) verifies batch completion and sends an inline HTML summary table + SharePoint view link for executive sign-off. |
| `7_Archived` | System Automated Lock | `Flow 3` executes `Stop sharing` + `Grant access (Can view)` to lock records into read-only state. |

---

## 3. Governance, Risk & Compliance Controls
## 三、 治理、風險與合規控制機制

1. **Deliberate Non-AI Architecture（刻意採用非 AI 確定性規則）**  
   Zero machine learning or LLM inference is used. All ratings follow transparent arithmetic weights (`[2, 2, 2, 3, 3, 3, 3, 1, 1]`) and explicit human-in-the-loop sign-off, intentionally avoiding High-Risk AI classification under the **EU AI Act (Annex III)** and **ISO/IEC 42001**.  
   系統完全不引入機器學習或大語言模型進行自動評分，100% 採用透明的確定性算術規則與四級人工問責閉環，從源頭規避高風險 AI 法規監管負擔。
2. **Cross-Border Privacy & Consent Controls（跨境私隱告知與單獨同意閉環）**  
   Aligned with **Hong Kong PDPO (Cap. 486)** and **PRC PIPL / CAC Cross-Border Data Flow Provisions (2024, Art. 5(2) HR Exemption)**: embeds bilingual PICS headers across external forms, captures mandatory affirmative cross-border transfer consent (`CrossBorderConsent`) on `Demo-Form 2`, and provides an internal **PIPIA** retention template.  
   同時滿足香港 PDPO 六大原則與內地 PIPL 及網信辦 2024 跨境人事豁免要求：表單開頭嵌入雙語 PICS 聲明、員工自評表最末題強制勾選跨境傳輸同意，並附有內部 PIPIA 評估留底範本。
3. **Dual-Evidence Innovation Rule（第 8 項「追求創新」雙向實證計分規則）**  
   Permanently preserves the manager's raw score (`SupQ08`) for auditability while automatically setting the effective score (`SupQ08_Eff = 0`) if *either* the employee or manager fails to provide concrete innovation examples.  
   永久保留主管原始評分 `SupQ08` 作審計留痕；若員工或主管任一方欠缺具體創新事例，系統自動將有效計分 `SupQ08_Eff` 覆寫為 `0` 分。
4. **Honest Security Boundaries & RBAC（嚴格權限隔離與誠實控制邊界）**  
   SharePoint list inheritance is broken (`Full Control` for HR Approver, `Edit` for HR Support, `Read/View Only` for Executive Approver; zero backend access for staff/managers). External forms explicitly distinguish **Record Matching** (`AppraisalID + SubmissionKey + Email`) from Entra ID authentication, and **SharePoint Version History** provides field-level change traceability.  
   中斷 SharePoint 清單權限繼承，徹底隔離一般員工與主管對後台及 D 部 HR 建議的存取；明確區分外部表單的「記錄比對（Record Matching）」與內部 Entra ID 身分驗證，並以 Version History 提供變更追溯證據。

---

## 4. Repository Structure
## 四、 倉庫目錄結構

```text
EnterpriseDemo-CBPA/
├── index.html                           # Zero-trust CSP bilingual showcase & interactive rule simulator / 高資安雙語互動展示頁
├── assets/
│   ├── styles.css                       # Externalized responsive stylesheet (no unsafe-inline) / 獨立樣式表
│   └── app.js                           # Vanilla JS deterministic scoring & gate simulator / 原生互動規則模擬器
├── docs/
│   ├── compliance_mapping.md            # Global regulatory & ISO applicability scoping matrix / 法規與 ISO 適用性評估矩陣
│   ├── pics_notice_template.md          # Bilingual PICS & mandatory cross-border consent template / 雙語 PICS 與跨境同意範本
│   ├── pipia_template.md                # Internal PRC PIPL Art. 55 PIPIA assessment template / 跨境人事 PIPIA 評估表範本
│   ├── sharepoint_schema.md             # SharePoint list schema, 7-stage states & RBAC model / 清單欄位與權限隔離規格
│   └── forms_questionnaire.md           # 4 Microsoft Forms question & validation design / 四張問卷題目與校驗設計
├── flows/
│   ├── Flow1_AdminInitiation.json       # Regional admin intake, deduplication & TEMP-<ID> blueprint / 行政發起流程藍圖
│   ├── Flow2A_SelfAppraisal.json        # Self-appraisal, cross-border consent & tenure rule blueprint / 員工自評流程藍圖
│   ├── Flow2B_ScoringEngine.json        # HQ manager scoring, innovation check & extreme gate blueprint / 主管計分引擎藍圖
│   ├── Flow2C_DualConfirmation.json     # Employee confirmation & M365 Approvals sign-off blueprint / 雙向確認簽署藍圖
│   ├── Flow3_HTMLBatchApproval.json     # Concurrency=1 batch gate, HTML summary & read-only lock / 批次總表批核藍圖
│   └── expressions_and_formulas.md      # Production-tested Power Automate expressions / 實戰防呆表達式庫
├── schemas/
│   └── appraisal_record_schema.json     # JSON Schema data contract for appraisal records / 評核紀錄 JSON 數據契約
├── templates/
│   └── approval_summary_table.html      # Inline HTML executive batch summary table template / 管理層 HTML 審批總表範本
├── SECURITY.md                          # Threat boundaries, sanitization assurance & disclaimer / 安全邊界與法律免責聲明
└── LICENSE                              # MIT License
```
