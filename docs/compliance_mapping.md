# Regulatory Applicability Assessment & Governance Control Mapping
# 法規適用性評估與合規治理控制對照表

> **Project**: `EnterpriseDemo-CBPA` (Cross-Border Performance Appraisal Workflow — MVP+)  
> **System Classification**: **Non-AI, Deterministic Rule-Based Workflow** (Zero ML/LLM inference; 100% Human-in-the-Loop)  
> **Operational Scope**: Cross-border HR workflow bridging unlicensed regional operations (Mainland China) and licensed headquarters approvers (Hong Kong SAR) on native Microsoft 365 Standard Licensing.

---

## 1. Executive Governance Position: Why "Non-AI" Is a Deliberate Governance Choice
## 一、 治理核心立場：為何刻意採用「非 AI 確定性規則」

Under global AI regulations (most notably **EU AI Act Annex III, Point 4(b)**), AI systems used for evaluating employee performance, making promotion decisions, or monitoring worker behavior are classified as **High-Risk AI Systems**, triggering heavy conformity assessments, bias audits, and transparency obligations.

本專案在架構設計階段即貫徹 **「源頭風險規避（AI Risk Avoidance by Design）」** 原則：績效評核涉及員工薪酬與職業發展，屬高度敏感之人力資源場景。因此，系統**完全不引入機器學習（ML）或生成式 AI（LLM）進行自動打分或語意評斷**，而是 100% 採用透明、可驗證的**確定性規則引擎（Deterministic Logic）**與**四級人工問責閉環（Human-in-the-Loop）**。

---

## 2. Regulatory & Standards Applicability Matrix
## 二、 全球法規與國際標準適用性判定矩陣

> **Audit Honesty Principle (誠實劃界原則)**: This matrix strictly distinguishes between **Legally Applicable Regimes**, **Engineering Control Alignment (Non-Certified)**, and **Explicitly Not Applicable (N/A)** frameworks to avoid compliance overclaiming ("compliance theater").

### A. Directly Applicable Laws & Regulations（直接適用之法規）

| Jurisdiction / Framework | Applicability | Legal Basis & Operational Scope | Controls Implemented in `EnterpriseDemo-CBPA` |
| :--- | :---: | :--- | :--- |
| **Hong Kong PDPO**<br>《香港個人資料（私隱）條例》(Cap. 486) | **Applicable**<br>直接適用 | Hong Kong HQ acts as the **Data User (資料使用者)** collecting and retaining employee appraisal records. Governed by the 6 Data Protection Principles (DPPs). | • **DPP1 (Purpose & Notice)**: Bilingual PICS embedded at the top of all external forms.<br>• **DPP2 (Accuracy & Retention)**: Employee confirmation step (`Demo-Form 4`) + partial-edit correction flow; post-cycle archive lock.<br>• **DPP3 (Use Limitation)**: Data restricted strictly to annual performance appraisal.<br>• **DPP4 (Security)**: Broken-inheritance RBAC on `Demo_Appraisal_2026` restricting backend access to HR & Executive Approver only; Section D hidden from staff/manager preview emails.<br>• **DPP6 (Access & Correction)**: Employee receives full A–C preview and may dispute/return prior to sign-off. |
| **PRC PIPL & CAC Cross-Border Rules**<br>《中華人民共和國個人信息保護法》及國家網信辦《促進和規範數據跨境流動規定》(2024) | **Applicable (with HR Exemption)**<br>直接適用<br>（含跨境人事豁免） | Mainland regional staff submit personal appraisal data into a Hong Kong M365 tenant, constituting cross-border personal information transfer.<br>• **CAC Exemption**: Under **Article 5(2)** of the CAC *Provisions on Promoting and Regulating Cross-Border Data Flows* (effective Mar 2024), cross-border transfer genuinely necessary for **cross-border HR management** under legally formulated labor policies is **exempt** from CAC Security Assessment, Standard Contract (SCC), and Certification.<br>• **Remaining PIPL Duties**: Lawful basis, transparent notice (Art. 17/39), data minimization, and internal **PIPIA (個人信息保護影響評估)** remain mandatory. | • **Data Minimization**: Collects only job-related appraisal metrics; excludes national ID numbers, bank accounts, or sensitive medical records.<br>• **Cross-Border Notice**: PICS explicitly discloses the overseas recipient (Hong Kong HQ), purpose, and correction channels.<br>• **Governance Readiness**: Repository provides structured schema and access-control evidence to support the enterprise's internal PIPIA documentation. |
| **PRC Data Security Law (DSL) & Cybersecurity Law (CSL)**<br>《數據安全法》及《網絡安全法》 | **Baseline Applicable**<br>基礎適用 | General corporate data classification and security duties for Mainland operations. Standard SME employee appraisals do not constitute "Important Data (重要數據)" or "Core Data (核心數據)". | • Encrypted transit (HTTPS/TLS via native M365) and role-restricted storage.<br>• Strict separation between intake forms and backend repository. |

---

### B. Engineering Reference Standards（工程控制對齊標準 — 非正式認證）

> **Important Distinction (重要聲明)**: Adopting technical controls inspired by ISO standards **does not constitute organizational ISO certification**. Certification requires an audited corporate Management System (ISMS/PIMS) spanning policies, personnel, physical security, and periodic external audits.

| International Standard | Status | Aligned Controls in `EnterpriseDemo-CBPA` | Scope Limitation / Boundary |
| :--- | :---: | :--- | :--- |
| **ISO/IEC 27001:2022**<br>Information Security Management (ISMS) | **Control-Aligned (Reference Only)**<br>控制項參考對齊 | • **A.5.15 / A.8.3 (Access Control)**: SharePoint list broken inheritance; least-privilege RBAC (HR Approver: Full Control; HR Support: Edit; Executive: Read/View Only; Staff/Managers: No backend access).<br>• **A.5.3 (Segregation of Duties)**: Initiation (Admin), Scoring (Manager), Calibration (HR), and Final Sign-off (Executive) are separated across distinct roles.<br>• **A.8.15 (Logging & Traceability)**: Native **SharePoint Version History** + **M365 Approvals UTC timestamps** provide field-level change traceability.<br>• **Integrity Lock**: Post-approval `Stop sharing` + `Grant access (Can view)` prevents post-cycle tampering. | SharePoint Version History provides *workflow change traceability evidence*; it does not replace an enterprise-wide immutable SIEM or formal ISMS audit. |
| **ISO/IEC 27701:2019**<br>Privacy Information Management (PIMS) | **Control-Aligned (Reference Only)**<br>控制項參考對齊 | • **Privacy by Design**: Eliminated temporary OneDrive/PDF file copies to minimize personal data sprawl.<br>• **Transparency & Purpose Limitation**: Mandatory PICS statement on intake forms.<br>• **Data Accuracy**: Two-way return mechanism allows employees to dispute and correct attendance or rating records prior to closure. | Technical workflow controls only; organizational DPO appointment, RoPA, and breach response procedures sit at the corporate level. |

---

### C. Explicitly Out-of-Scope / Not Applicable Frameworks（明確不適用之規範 — 絕不畫蛇添足）

| Regulation / Standard | Applicability | Objective Legal & Technical Justification (不適用之客觀依據) | Future Trigger Condition (何時轉為適用) |
| :--- | :---: | :--- | :--- |
| **EU AI Act**<br>(Regulation (EU) 2024/1689) | **Not Applicable (N/A)**<br>不適用 | 1. **Material Scope (Art. 3(1))**: Contains **zero AI models**. All calculations use fixed arithmetic weights (`[2,2,2,3,3,3,3,1,1]`) and deterministic string checks. Does not infer outputs or adapt post-deployment.<br>2. **Territorial Scope (Art. 2)**: Confined to Hong Kong & Mainland China operations with no EU placement or EU-located workers. | Becomes **High-Risk (Annex III)** if future iterations deploy AI/LLM scoring or automated HR evaluation affecting EU-based personnel. |
| **ISO/IEC 42001:2023**<br>AI Management System (AIMS) | **Not Applicable (N/A)**<br>不適用 | No AI system is developed, provided, or operated within this workflow. | Triggered only if AI components (e.g., Copilot Studio / Azure OpenAI appraisal summarization) are integrated. |
| **CAC Generative AI & Algorithm Regulations**<br>網信辦《生成式人工智能服務管理暫行辦法》／《算法推薦管理規定》 | **Not Applicable (N/A)**<br>不適用 | Workflow does not generate synthetic content via foundation models and provides no public-facing algorithmic recommendation services. | Triggered only if public-facing GenAI or algorithmic management tools are introduced in Mainland China. |
| **EU GDPR**<br>(Regulation (EU) 2016/679) | **Not Applicable (N/A)**<br>不適用 | **Territorial Scope (Art. 3)**: Enterprise Demo has no EU establishment, does not offer goods/services to EU residents, and does not monitor behavior within the EU. *(Note: Principles such as data minimization and human oversight align conceptually with GDPR Art. 5 & Art. 22 as global best practices, but GDPR is not legally binding on this deployment.)* | Triggered only if the scope expands to appraise employees located within the EEA/EU. |
| **HK PCPD AI Model Framework**<br>香港私隱專員公署《人工智能（AI）：個人資料保障模範框架》 | **Not Applicable (N/A)**<br>不適用 | Designed for organizations procuring, implementing, and using AI systems handling personal data. Not triggered by non-AI deterministic M365 workflows. | Triggered if AI-assisted HR screening or performance drafting is adopted in Hong Kong. |

---

## 3. Deterministic Business Rules & Human Accountability Controls
## 三、 確定性業務規則與人工問責機制

1. **Dual-Evidence Innovation Rule (追求創新雙向實證規則)**:
   - The manager's raw input (`SupQ08`) is **permanently preserved** for auditability.
   - The deterministic engine computes `SupQ08_Eff = 0` if *either* the employee's remark (`EmpRemark08`) or manager's remark (`SupRemark08`) lacks concrete examples (`< 4 chars` or matches placeholder words like `N/A`, `無`, `沒有`).
   - Transparently documented to HR and Executives in the HTML summary table without black-box NLP guessing.
2. **Extreme Score Justification Gate (異常分數強制說明門檻)**:
   - Scores `<= 50.0` or `> 80.0` cannot advance without a non-empty written justification (`ExtremeScoreReason`).
3. **Human-in-the-Loop Manual Return SOP (人工覆核退回機制)**:
   - HR retains full override capability to return records to `2_ManagerScoringPending` with mandatory `ReturnReason` and manual Outlook notification.
