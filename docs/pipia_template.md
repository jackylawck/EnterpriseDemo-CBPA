# Personal Information Protection Impact Assessment (PIPIA) Template
# 個人信息保護影響評估（PIPIA）內部留底評估表範本

> **Compliance Context**: Under **Article 5(2)** of the CAC *Provisions on Promoting and Regulating Cross-Border Data Flows* (2024), cross-border transfers genuinely necessary for human resources management under legally established labor policies are exempt from government filing/SCC registration. However, **Articles 55 & 56 of the PRC Personal Information Protection Law (PIPL)** still require organizations to conduct an internal **PIPIA** prior to cross-border transfer and retain the assessment record for at least **3 years**.  
> *(Disclaimer: This template is provided as an operational governance reference for internal documentation and should be reviewed by qualified legal counsel prior to corporate adoption.)*

---

## Section 1: Assessment Metadata（評估基本資訊）

| Item | Details (Placeholder / Template) |
| :--- | :--- |
| **Assessment ID** | `PIPIA-HR-2026-001` |
| **Project / System Name** | Cross-Border Annual Performance Appraisal Workflow (`EnterpriseDemo-CBPA`) |
| **Personal Information Handler (境內處理者)** | Enterprise Demo — Mainland Regional Operations (`admin@partnerdemo.com`) |
| **Overseas Recipient (境外接收方)** | Enterprise Demo — Hong Kong Headquarters (`hr-approver@companydemo.com`) |
| **Assessment Date & Retention** | Conducted prior to launch; retained internally for a minimum of **3 years** |

---

## Section 2: Necessity & Lawfulness Evaluation（合法性與必要性評估）

1. **Lawful Basis (合法性基礎)**:
   - Necessary for implementing cross-border human resources management pursuant to legally formulated labor rules and employment contracts (**PIPL Art. 13(2)** & **CAC Cross-Border Provisions Art. 5(2)**).
   - Supplemented by upfront bilingual **PICS disclosure** and an affirmative **Cross-Border Transfer Confirmation** (`CrossBorderConsent`) prior to submission.
2. **Necessity of Cross-Border Transfer (出境必要性)**:
   - Functional reporting lines, HR calibration, and executive compensation/appraisal sign-off are centralized at Hong Kong HQ. Transmitting structured appraisal records into HQ's permission-restricted M365 environment prevents spreadsheet fragmentation and unauthorized local tampering.
3. **Data Minimization Check (最小必要原則核查)**:
   - **Included**: Work email, job title, department, join date, attendance counts (sick leave/no-pay leave/lateness counts & minutes), self-appraisal text, and competency scores.
   - **Strictly Excluded**: National ID numbers, bank account details, home addresses, biometric data, and medical certificates/diagnoses (sensitive personal information is not collected).

---

## Section 3: Technical & Organizational Safeguards（安全保護措施評估）

| Risk Dimension | Implemented Mitigation Control | Residual Risk Rating |
| :--- | :--- | :---: |
| **In-Transit Security** | Native Microsoft 365 TLS/HTTPS encryption between regional forms and Hong Kong M365 tenant. | Low |
| **Unauthorized Backend Access** | SharePoint list inheritance broken; access restricted solely to HR Approver, HR Support, and Executive Approver. | Low |
| **External Form Spoofing** | Record Matching (`AppraisalID + 8-char SubmissionKey + Email`) combined with one-way Status Gates (`CurrentStatus == ExpectedStatus`). | Low |
| **Data Proliferation / Leakage** | Eliminated temporary OneDrive/PDF file copies; executive review uses inline HTML tables; post-cycle records locked to read-only (`Stop sharing`). | Low |
| **Individual Rights Exercise** | Employees verify Sections A–C prior to sign-off and can trigger two-way return loops to correct inaccurate data. | Low |

---

## Section 4: Assessment Conclusion & Sign-Off（評估結論與簽署）

- **Conclusion**: The cross-border HR transfer meets the necessity, data minimization, and security safeguards required under PRC PIPL and qualifies for the cross-border HR management exemption without requiring CAC filing.
- **Prepared By (HR / Governance Lead)**: `______________________` **Date**: `YYYY-MM-DD`
- **Approved By (Management Representative)**: `______________________` **Date**: `YYYY-MM-DD`
