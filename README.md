<div align="center">
  <img src="assets/animated-banner.svg" width="100%" alt="Bajaj Dealership Inventory &amp; Billing" />
</div>

# 📱 Inventory & Billing Mobile Application — Automotive Dealership & Service ERP

<div align="center">

### **Cross-Platform Mobile App (Android & iOS): Workshop Job Card Telemetry, Barcode Spare Parts Depletion & POS Billing**

[![Platform](https://img.shields.io/badge/Platform-Capacitor_Mobile_App_(Android_%26_iOS)-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://capacitorjs.com)
[![Mobile Architecture](https://img.shields.io/badge/Mobile_Architecture-Offline_First_Mobile_ERP-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com)
[![Frontend](https://img.shields.io/badge/Frontend-React_19_%2B_TypeScript-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Backend](https://img.shields.io/badge/Backend-Node.js_Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Operations](https://img.shields.io/badge/Operations-Automotive_Service_Center-FF9900?style=for-the-badge)](https://rahaman1721.framer.website)
[![Confidentiality](https://img.shields.io/badge/Client_Confidentiality-NDA_Protected-red?style=for-the-badge)]()

<br/>

Designed & Engineered by **[Obaidhur Rahaman](https://rahaman1721.framer.website)** · Full Stack Developer & UI/UX Designer  
*Digitizing high-throughput authorized automotive dealerships, workshop service bays, parts ledgers, and customer ticket lifecycles.*

</div>

---

> [!NOTE]  
> **Enterprise NDA Notice:** This repository contains architectural documentation, system designs, and operational case study analysis. In compliance with client non-disclosure agreements, proprietary source code, database credentials, internal customer logs, and vehicle registration numbers have been strictly omitted.

---

## 📌 Executive Summary & Problem Context

Authorized automotive dealerships and multi-bay service workshops operate under extreme operational velocity. In traditional facilities across South India, operations suffered from critical operational fragmentation:

1. **Job Card Paper Loss & Bottlenecks:** Physical job sheets moving between Service Advisors and mechanics frequently went missing or suffered illegible handwriting, causing diagnosis mix-ups.
2. **Untracked Spare Parts Shrinkage:** High-value genuine spare parts (spark plugs, gaskets, brake pads, engine oils) were issued without automated ledger debits, causing end-of-month inventory deficits.
3. **Technician Idle Time & Lack of Telemetry:** Service Managers had zero live visibility into mechanic bay allocations, ongoing diagnosis stages, or reasons for repair delays.
4. **Unmanaged Re-Complaints:** When a customer returned with a recurring complaint, service staff lacked quick access to historical Job Card notes and parts replaced, leading to customer churn and warranty disputes.

This platform digitizes the entire dealership ecosystem into a **cross-platform mobile application and dealership operations architecture (Capacitor Android & iOS)** connecting Service Advisors, Workshop Mechanics on handheld mobile devices, Parts Inventory Managers, and Cashiers.

---

## 🏗️ High-Tech System Architecture & Workshop Data Flow

The platform is architected around an **event-driven Job Card state machine**, synchronizing field mechanics on mobile devices with the central parts store and invoicing terminals.

```mermaid
flowchart TD
    subgraph MultiRoleClients ["👥 Multi-Role Client Applications (Capacitor Mobile & Web)"]
        ServiceMgr["📋 Service Manager Portal\n• Customer Intake & Complaints\n• Job Card Creation & Assign\n• QC & Delivery Release"]
        TechnicianApp["🔧 Technician Mobile App (Capacitor)\n• Diagnostic Problem Updates\n• Parts Requisition\n• Task Clear & Mark Resolved"]
        CashierPOS["💳 Cashier & Store Counter\n• Over-The-Counter Billing\n• Barcode Parts Scanner\n• GST Thermal Print"]
    end

    subgraph APIGatewayLayer ["🔒 API Gateway & Role-Based Access Control"]
        Gateway["Express REST API Gateway"]
        RBAC["JWT Multi-Role Authenticator\n(Manager / Technician / Cashier / Admin)"]
        OfflineSync["Offline Delta Transaction Engine"]
    end

    subgraph ServiceOperationsCore ["⚙️ Core Workshop & Service Operations Engine"]
        JobCardEngine{"Job Card Lifecycle State Machine:\n• Open → In-Diagnosis\n• Parts-Requested → In-Repair\n• QC-Inspection → Resolved"}
        ReComplaintEngine["🔄 Re-Complaint & Escalation Engine\n• Original Job Card Traceability\n• Repeat-Defect Root Cause Tracking\n• Senior Supervisor Escalation"]
        PartsDepletionEngine["📦 Real-Time Parts Allocation & Stock Depletion"]
        BillingEngine["🧾 GST Labor & Parts Invoicing Calculator"]
    end

    subgraph PersistenceAndAnalytics ["💾 Data Persistence & Management Intelligence"]
        Database[("Transactional Database & Audit Ledger")]
        LowStockWatcher["Automated Low-Stock Reorder Triggers"]
        BusinessAnalytics["📊 Executive Analytics Console\n• First-Time-Right (FTR) Rate\n• Parts Turnover & Daily Revenue"]
    end

    ServiceMgr -->|"Create Job Card & Assign Tech"| Gateway
    TechnicianApp -->|"Diagnose Problem & Request Parts"| Gateway
    CashierPOS -->|"Counter Sales & Invoicing"| Gateway

    Gateway --> RBAC --> OfflineSync
    OfflineSync --> JobCardEngine

    JobCardEngine -->|"Parts Requisition"| PartsDepletionEngine
    PartsDepletionEngine --> LowStockWatcher
    
    TechnicianApp -->|"Clear Tasks & Mark Resolved"| JobCardEngine
    JobCardEngine -->|"Quality Check Passed"| BillingEngine
    
    BillingEngine --> Database
    PartsDepletionEngine --> Database

    ServiceMgr -.->|"Customer Returns / Re-Complaint"| ReComplaintEngine
    ReComplaintEngine ==>|"Reopen with High Priority"| JobCardEngine

    Database --> BusinessAnalytics
```

---

## 🔬 Multi-Role Operational Workflows

### 1. Service Advisor & Customer Intake Portal
- Customer and vehicle intake via registration number lookup with historical repair records.
- Primary complaint logging (e.g., engine knocking, brake slippage, cold start failure, scheduled periodic service).
- Automated Job Card generation with estimated delivery time and supervisor assignment to dedicated service bay technicians.

### 2. Technician Mobile App (Mechanic Workspace)
- **Assigned Queue**: Technicians receive mobile push notifications of newly assigned vehicles.
- **Diagnostic Telemetry**: Mechanic updates problem details, logs findings, and requests specific OEM parts (SKU/barcode matched) directly from the parts warehouse.
- **Progress Tracking**: Real-time status toggling (`In Progress` $\rightarrow$ `Awaiting Parts` $\rightarrow$ `Work Complete`).
- **Clear All & Mark Resolved**: Once mechanical and electrical repairs are completed, the technician signs off, automatically flagging the unit for Quality Control (QC) inspection.

### 3. Re-Complaint & Repeat-Defect Escalation Engine
- If a customer returns within 30 days reporting an unresolved problem, the system enforces a strict **Re-Complaint Protocol**.
- Links directly to the original Job Card, flagging the technician and parts previously utilized.
- Escalates directly to the Chief Workshop Foreman for mandatory secondary inspection, preventing repeat-defect oversights and tracking First-Time-Right (FTR) technician performance.

### 4. Spare Parts Inventory & Stock Depletion Ledger
- Centralized OEM parts catalog with barcode scanner integration.
- Two-way depletion triggers:
  1. **Workshop Consumption**: Parts issued directly to active Job Cards are debited from available inventory immediately.
  2. **Over-The-Counter Retail Sales**: Counter walk-ins purchase spare parts with instant receipt generation.
- Automated low-stock thresholds notify store managers before critical consumables (filters, oils, brake shoes) run out.

### 5. Point-of-Sale (POS) & GST Invoicing
- Automated invoice compilation combining:
  - Consumed spare parts (itemized with HSN codes and GST slab calculation).
  - Workshop labor charges (standard time rate matrix).
- One-click print bridge to Bluetooth 58mm/80mm thermal receipt printers.
- Split-payment reconciliation (UPI, Cash, Debit Card, Credit Ledger).

---

## 🛠️ Technology Stack & Engineering Architecture

| Layer | Technologies | Architectural Function |
|:---|:---|:---|
| **Mobile Runtime** | Capacitor (Android), HTML5, CSS3 | Low-latency mobile client for bay mechanics and floor supervisors. |
| **Frontend Framework** | React 19, TypeScript, Vite | High-density desktop portal for Service Managers, Parts Clerks, and Cashiers. |
| **Backend Engine** | Node.js, Express.js | Micro-service REST API handling multi-tenant concurrency and transactional locks. |
| **Data & Cache Layer** | IndexedDB (Client) + Encrypted SQL Ledger | Offline-first transactional synchronization during workshop Wi-Fi blindspots. |
| **Hardware Integrations** | Camera Barcode / QR Scanner, Bluetooth Thermal Printer | Instant part identification and customer invoice printing. |

---

## 📈 Verified Business Impact & Metrics

- **~50% Reduction in Administrative Overhead:** Replaced manual handwritten paper job cards with instantaneous digital updates.
- **99.4% Parts Reconciliation Accuracy:** Automated stock debits upon technician job-card allocation eliminated untracked spare parts shrinkage.
- **35% Drop in Customer Delivery Wait Times:** Real-time bay status tracking enabled proactive customer notifications as soon as vehicles passed QC inspection.
- **First-Time-Right (FTR) Quality Improvement:** Re-complaint loop pinpointed recurring failure modes, significantly elevating workshop customer satisfaction scores.

---
---

---

## 👨‍💻 Author, Engineering Scope & Hiring Availability

**Obaidhur Rahaman** — **Solo Full-Stack & Mobile SaaS Developer (React 19 · Vite · Node.js · Capacitor)**  
**Education:** B.E. ECE (Anna University Regional Campus Madurai) · Diploma CSE · Webflow & UI/UX Certified  
**Languages:** Tamil · English · Hindi  

- **Project Verified Impact (`bajaj-billing-inventory`):** Solo-engineered automotive dealership billing & live inventory SaaS (Balamuruga Bajaj, Madurai) from Figma through Android APK deployment, reducing manual billing data entry by ~50%.
- **Career Transition — Immediate Joining (Currently Working):** Seeking a stronger **career growth opportunity** and ready for an **immediate / fast-track transition** across full-time, hybrid, on-site, or remote roles:
  - **Priority 1 (India):** **Chennai · Madurai · Coimbatore · Tamil Nadu · Bengaluru**
  - **Priority 2 (APAC):** **Singapore** *(Open to relocation / remote)*
  - **Priority 3 (GCC):** **Dubai (UAE) · Abu Dhabi · Saudi Arabia (Riyadh / Jeddah / KSA)**

<div align="center">

[![Career Switch](https://img.shields.io/badge/Career_Switch-Immediate_Transition-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)](mailto:rahaman171920@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-rahaman1721.framer.website-6366F1?style=for-the-badge&logo=framer&logoColor=white)](https://rahaman1721.framer.website)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-obaidhur--rahaman--1721z-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/obaidhur-rahaman-1721z)
[![Email](https://img.shields.io/badge/Email-rahaman171920@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rahaman171920@gmail.com)

<br/>

[![GitHub Profile](https://img.shields.io/badge/Explore_All_Repositories-github.com%2Frahaman1721-0F172A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahaman1721)

</div>

### 🔍 ATS Search Tags & Hiring Hashtags
#FullStackDeveloper #SaaS #React19 #NodeJS #Capacitor #InventoryManagement #POS #MaduraiJobs #ChennaiJobs #IndiaTech #SingaporeJobs #DubaiJobs #SaudiArabiaJobs #ImmediateJoiner

<div align="center">
  <sub>Designed, Engineered & Security-Verified by Obaidhur Rahaman © 2026</sub>
</div>
