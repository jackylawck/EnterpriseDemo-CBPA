# Security Architecture, Threat Boundaries & Legal Disclaimer
# 安全架構、威脅邊界與法律免責聲明

---

## 1. Workflow Security Model & Honest Control Boundaries
## 一、 工作流安全模型與誠實控制邊界

`EnterpriseDemo-CBPA` is architected specifically for **asymmetric Microsoft 365 licensing** (unlicensed regional intake vs. licensed HQ governance). To maintain audit transparency and avoid compliance overclaiming, controls are classified strictly by their true assurance level:

`EnterpriseDemo-CBPA` 專為中港跨境營運下的**「不對稱 M365 授權」**場景設計（無授權區域團隊採集與確認 vs. 有授權香港總部評分與審批）。為維持審計透明度並避免過度宣稱，各項安全控制均按其實際保證等級嚴格劃界：

### A. Record Matching vs. Identity Authentication（記錄比對校驗 vs. 強身分驗證）
- **External Regional Forms (`Demo-Form 1, 2, 4` — `Anyone can respond`)**:
  - Uses a combination of `AppraisalID` (`DEMO-2026-XXXX`), a random 8-character `SubmissionKey`, and expected email validation (`admin@partnerdemo.com` or `AppraiseeEmail`).
  - **Classification**: **Risk-Based Record Matching / Validation（基於風險之記錄比對校驗）**. While this substantially raises the barrier against accidental overwrites or URL guessing, it **does not constitute cryptographic Identity Authentication** (any party possessing both the pre-filled URL and target email could submit).
  - **Compensating Controls**:
    1. **One-Way Status Gate**: Every flow validates `CurrentStatus == ExpectedStatus` prior to write operations, blocking duplicate webhook replays.
    2. **Affirmative Cross-Border Consent Gate (`Demo-Form 2`)**: `Flow 2A` verifies that the mandatory cross-border transfer consent option is selected (`CrossBorderConsent = true`) before persisting records to the Hong Kong tenant.
    3. **Dual-Confirmation Accountability**: Both the employee (`Demo-Form 4`) and line manager (`M365 Approvals`) independently verify records prior to HR calibration.
- **Internal HQ Manager Form & Approvals (`Demo-Form 3` & M365 Approvals)**:
  - **Classification**: **Authenticated Identity & Authorization Verification（Entra ID 強身分與授權驗證）**. Enforces `Only people in my organisation` plus Flow-level authorization validation (`toLower(responder) == toLower(AppraiserEmail)`).

### B. Change Traceability vs. Enterprise SIEM Audit Logging（變更追溯證據 vs. 企業級審計日誌）
- **SharePoint Version History** and **M365 Approvals UTC timestamps** provide operational **field-level change traceability evidence** suitable for SME annual appraisal governance.
- They are **not** presented as a standalone immutable SIEM or WORM (Write-Once-Read-Many) compliance archive. Enterprises requiring tamper-evident cryptographic log aggregation should forward Microsoft Purview Unified Audit Logs to an external SIEM.

### C. Access Control, Data Isolation & Concurrency Integrity（存取控制、機密隔離與併發完整性）
- **Backend RBAC Isolation**: SharePoint inheritance is broken on `Demo_Appraisal_2026`. Direct list access is restricted solely to HR Approver (`Full Control`), HR Support (`Edit`), and Executive Approver (`Read / View Only`), with zero list access for general staff or line managers.
- **Confidentiality of HR Calibration (Section D)**: Employee confirmation preview emails dynamically render Sections A–C only; HR recommendations (`HRDSuggestions`) remain isolated to the SharePoint backend and Executive Approval summary.
- **Post-Approval Read-Only Lock**: Upon Executive sign-off (`7_Archived`), `Flow 3` executes `Stop sharing an item or a file` followed by `Grant access (Can view)` to lock completed records against post-cycle modification.
- **Concurrency & Race-Condition Protection**: `Flow 1` initializes items with `TEMP-<ResponseID>` before assigning `DEMO-2026-XXXX` to prevent unique-key collisions. `Flow 3` enforces `Concurrency Control = On` (`Degree of Parallelism = 1`) paired with a Status Batch Gate to prevent duplicate executive batch approvals.

### D. Deterministic Non-AI Attack Surface Reduction（非 AI 確定性架構之攻擊面縮減）
- **Zero ML / LLM Inference**: By relying exclusively on deterministic arithmetic rules (`[2, 2, 2, 3, 3, 3, 3, 1, 1]`) and explicit human sign-off, the system avoids prompt injection, model hallucination, training-data leakage, and algorithmic bias vectors.
- **Null-Safe Expression Guards**: Nested `empty()` checks precede all `int()` and `float()` casts in Power Automate to prevent runtime failures during partial-edit return loops.

---

## 2. Static Showcase AppSec & GitHub Pages Platform Boundaries
## 二、 靜態展示頁應用安全與 GitHub Pages 平台邊界

The interactive governance simulator (`index.html`, `assets/css/styles.css`, `assets/js/i18n.js`, `assets/js/app.js`) is engineered under client-side zero-trust principles:

本專案之互動治理模擬器前端採用純客戶端零信任防護設計：

- **Zero-Egress Strict Content Security Policy (CSP)**: Enforces `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; media-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';` alongside `referrer="no-referrer"`. All status badges are rendered via local CSS, eliminating external third-party network requests.
- **DOM XSS & Runtime Tamper Prevention**:
  - Zero `innerHTML` usage; all dynamic text and alerts render via `textContent` and CSS class toggling (`.is-visible`).
  - Language bundles and sandbox test cases (`window.CBPA_I18N`) are sealed with recursive `deepFreeze` and non-writable property descriptors.
  - URL query parameters (`?lang=` and `?case=`) are validated against strict allowlists (`Set`) before state hydration.
- **Honest Platform Boundary Disclosure（平台標頭邊界誠實聲明）**:
  - Because GitHub Pages static hosting does not support custom HTTP response headers, directives valid **only** in HTTP headers—specifically CSP `frame-ancestors 'none'` and `Permissions-Policy`—are intentionally omitted from HTML `<meta>` tags in compliance with W3C specifications to avoid browser console warnings and "security theater".
  - **Production Reverse-Proxy Hardening**: When re-hosting this showcase behind an enterprise reverse proxy or CDN (e.g., Azure Front Door, Cloudflare, or Nginx), inject `Content-Security-Policy: frame-ancestors 'none'`, `Permissions-Policy`, `X-Content-Type-Options: nosniff`, and `Strict-Transport-Security` at the HTTP response header layer.

---

## 3. Sanitization & Zero-Production-Data Assurance
## 三、 脫殼清洗與零真實資料聲明

All artifacts in this repository have undergone strict de-identification:
- All organization names, internal form numbers, tenant URLs, user identities, and sample payloads have been replaced with generic placeholders (`Enterprise Demo`, `Demo-Form`, `user@companydemo.com`, `https://demo-tenant.sharepoint.com`).
- **No production data, employee PII, tenant IDs, Form GUIDs, or API credentials** exist in this repository or its commit history.

本儲存庫所有文件、藍圖與前端程式碼均已完成嚴格脫殼清洗，所有機構名稱、表單編號、租戶網址及人員電郵均已替換為通用佔位符，不含任何真實生產數據、個人資料、租戶識別碼或密鑰憑證。

---

## 4. Legal Disclaimer & Limitation of Liability
## 四、 法律免責與責任限制聲明

1. **Architectural Demonstration Only（僅供架構展示與技術參考）**: This repository is a Proof of Work illustrating M365 low-code governance patterns. It is provided **"AS IS"**, without warranty of any kind, express or implied, including merchantability, fitness for a particular purpose, or non-infringement.
2. **Not Legal Advice or ISO Certification（不構成法律意見或組織認證）**: References to Hong Kong PDPO (Cap. 486), PRC PIPL / CAC Cross-Border Data Flow Provisions (2024), ISO/IEC 27001, ISO/IEC 27701, EU AI Act, and GDPR reflect architectural scoping principles as of publication and **do not constitute formal legal advice or organizational ISO certification**. Organizations adopting these patterns must consult qualified legal counsel and complete their own internal **PIPIA / DPIA** tailored to their jurisdiction, labor policies, and M365 tenant configuration.
3. **Deployment & Tenant Responsibility（租戶部署責任歸屬）**: The maintainer accepts no liability for data loss, misconfigured SharePoint permissions, connector behavior changes, or regulatory non-compliance arising from third-party deployment or modification of these templates.

---

## 5. Reporting Security Concerns
## 五、 安全議題回報

If you identify any unintended placeholder leak or security issue in these demo specifications, please open a **GitHub Issue** (without posting sensitive information publicly) or contact the repository maintainer directly.
