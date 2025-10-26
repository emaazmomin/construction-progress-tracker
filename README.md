# 🏗️ Construction Site Layout Progress Tracker

**React + TypeScript + ShadCN UI Assessment**

This project is a **hierarchical progress tracker** for a construction site, built using **React**, **TypeScript**, **ShadCN UI**, **TailwindCSS**, and **Framer Motion**.  
It visually represents project completion across **Floors → Flats → Areas → Line Items**, where each level’s completion is derived from its children.

---

## 🧩 Project Context

The layout hierarchy follows this structure:
Floor → Flat → Area Unit → Line Items

Each **Line Item** represents a waterproofing task (e.g., _Primer Application_, _Geotextile Laying_, _PU Base Coat_).  
Every Line Item can be **Completed** or **Pending**, and completion rolls up through the hierarchy to show progress per section.

---

## 🎯 Goal

Recreate the given HTML wireframe in **React + TypeScript + ShadCN UI**,  
maintaining the same **UX flow**, **visual design**, and **interactions**, but with a **modular, reusable, and type-safe component architecture**.

---

## ⚙️ Functional Overview

### 1. View Mode (Default)

- All Floors load **collapsed** by default.
- Each node displays:
  - Entity name
  - Progress info (`Completed / Total`)
  - Status: ✅ Completed / ⏳ Pending
- No checkboxes in this mode.
- A fixed **“Update Details”** button appears at the bottom-right.

---

### 2. Edit Mode (after clicking “Update Details”)

- Layout becomes **editable**.
- Checkboxes appear beside every **Pending** node.
- Two fixed buttons appear:
  - ✅ **Save (Green)** — Marks selected items as completed
  - ❌ **Cancel (Gray)** — Discards changes and exits edit mode

#### Cascade Logic:

- Selecting a parent (Floor / Flat / Area) auto-selects all unmarked child Line Items.
- Unchecking clears all child selections.
- Only **Pending** items can be selected.

**On Save:**

- Selected Line Items are marked as Completed.
- Progress counters update instantly.
- UI returns to View Mode.
- A **toast notification** confirms successful save.

---

### 3. Filtering

- A dropdown labeled **“Filter Line Items”** filters visible hierarchy.
- Selecting a line item (e.g., “PU Base Coat”) shows only relevant Floors / Flats / Areas.
- Clearing restores the full layout.

---

## 🧠 Implementation Details

| Area          | Description                                                 |
| ------------- | ----------------------------------------------------------- |
| **Framework** | React + TypeScript                                          |
| **UI Kit**    | ShadCN UI + TailwindCSS                                     |
| **Animation** | Framer Motion (smooth accordion transitions)                |
| **Data**      | Mock hierarchical data (same as wireframe)                  |
| **Theme**     | Clean white UI, subtle shadows, 10–12px border-radius       |
| **Buttons**   | Update Details → Black <br> Save → Green <br> Cancel → Gray |

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git remote add origin https://github.com/emaazmomin/construction-progress-tracker.git
cd construction-progress-tracker
```

### 2. Install Dependencies

```terminal
 npm install
```

### 3. Run the App

```terminal
npm run dev
```

### App runs at: http://localhost:5173
