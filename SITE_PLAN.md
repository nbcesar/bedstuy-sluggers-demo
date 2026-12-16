# Bed-Stuy Sluggers: Master Site Architecture & Demo Build Plan

This document consolidates the **Master Site Architecture & Phased Build Plan** with the live **Winter Baseball Performance Academy (2026/2027)** and **Spring/Summer League Baseball (2027)** LeagueApps registration details for the `bedstuy-sluggers-demo` website.

---

## 1. Site Structure Designed Around the 4 Audiences

**Core principle — separation of concerns:** prospective parents need a calm, inspiring front door (`Programs & Join`), while current families, coaches, and donors each have a dedicated destination.

```mermaid
flowchart TD
    Nav["⚾ Bed-Stuy Sluggers Primary Navigation"]

    Nav --> Home["🏠 Programs & Join\n(Prospective Parents)"]
    Nav --> Families["📅 Game Day & Families\n(Current Parents)"]
    Nav --> Coaches["🧢 Coaches & Dev\n(Coaches & Players)"]
    Nav --> Support["🤝 Support Us\n(Donors & Sponsors)"]
    Nav --> Shop["👕 Merch Shop\n(Fundraising)"]

    Home --> H1["Seasonal Registration Banner (Winter + Spring/Summer Early Bird)"]
    Home --> H2["Hero + Mission & Philosophy"]
    Home --> H3["Spring/Summer 2027 Age Division Finder (4U–16U)"]
    Home --> H4["Evaluations, Travel Team Info & 'Ask a Coach'"]

    Families --> F1["Live Field Status (Von King Park)"]
    Families --> F2["GameChanger Live Scores & Schedules"]
    Families --> F3["Winter Performance Academy 2026/27 Hub + Schedule Planner"]
    Families --> F4["WhatsApp, Locations & New Facility Hub (Future)"]
    Families --> F5["Player Dev Articles & Slugger Trading Cards"]

    Coaches --> C1["Staff Bios + Pro Winter Instructors (NFL & MLB)"]
    Coaches --> C2["Equipment Lists, Rulebooks & Google Drive Drills"]
    Coaches --> C3["Action Photo/Video Gallery + Parent Upload"]
    Coaches --> C4["🔐 Coach Portal Login (Phase 4 Web App)"]

    Support --> S1["Our Story, Impact & Local Ties"]
    Support --> S2["Player & Alumni Success Stories"]
    Support --> S3["Donor / Sponsor Inquiry & 501(c)(3) Donate Links"]
```

### Visual Identity (Locked In)
- **Backgrounds:** Crisp White (`#FFFFFF`) & Soft Daylight Gray (`#F3F5F8`)
- **Brand Colors:** Sluggers Navy (`#0C2340`), Brooklyn Royal Blue (`#1559ED`), Baseball Red (`#D91B24`), Body Slate (`#324A6D`)
- **Typography:** Poppins
- **Photography:** Authentic Herbert Von King Park player and coach photography

---

## 2. Live 2026/2027 Registration Programs (Source of Truth: LeagueApps)

### A. Winter Baseball Performance Academy 2026/2027
- **Placement:** Dedicated hub inside **`Game Day & Families` → `Extra Training`** (and `/winter-academy/` on WordPress), promoted via a seasonal announcement bar on the Home page and cross-links inside the Division Finder.
- **Coaching Philosophy:** Players are **not expected to do all 5 programs**. **#1 Performance Academy** is strongly recommended as #1 in importance; families add skill clinics based on interest, time, and energy.
- **Zero-Conflict Weekly Design:** Because 7U–9U and 10U–14U clinics are staggered across Mon/Wed/Fri/Sat while #1 Conditioning runs Tue/Thu, players can combine Conditioning + Hitting + Pitching/Catching + Infield without schedule overlap.

| # | Program | Lead Instructor | Dates & Schedule | Location | Ages | Fee | LeagueApps Link |
|---|---|---|---|---|---|---|---|
| **1 (Core)** | **Winter Baseball Performance Academy** *(Conditioning, Speed, Power)* | **Wayne Morgan** *(Former NFL / Syracuse DB)* | **Tue & Thu, 6–8 PM**<br>Jan 7 – Feb 25, 2027<br>**+ 2 FREE Bonus Sessions: Thu Dec 10 & 17** | 911 Flatbush Ave *(near Church Ave)* | 6–16 | **\$399** *(34 hrs)* | [Register](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5253612-winter-baseball-performance-academy-20262027-----------view-program-details) |
| **2** | **Pitching Skill Clinic** | **Daniel Herrera** *(Former MLB / NY Mets)* + Sluggers coaches | **7U–9U:** Wed 6–8 PM or Sat 10 AM–12 PM<br>**10U–14U:** Mon 6–8 PM or Fri 6–8 PM<br>Jan 11 – Feb 27, 2027 | Troy Ave *(Crown Heights)* | 7–14\* | **\$199** / session | [Register](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball/5253645-winter-baseball-performance-academy---pitching-skill-training) |
| **3** | **Catching Skill Clinic** | Sluggers coaches | **7U–9U:** Wed 6–8 PM or Sat 10 AM–12 PM<br>**10U–14U:** Mon 6–8 PM or Fri 6–8 PM<br>Jan 11 – Feb 27, 2027 | Troy Ave *(Crown Heights)* | 7–14\* | **\$199** / session | [Register](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball/5253684-winter-baseball-performance-academy---catching-skill-training) |
| **4** | **Hitting Skill Clinic** | Sluggers coaches | **7U–9U:** Mon 6–8 PM or Fri 6–8 PM<br>**10U–14U:** Wed 6–8 PM or Sat 10 AM–12 PM<br>Jan 11 – Feb 27, 2027 | 106 Manhattan Ave *(Williamsburg)* | 7–14\* | **\$199** / session | [Register](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball/5253703-winter-baseball-performance-academy---hitting-skill-training) |
| **5** | **Infield Skill Clinic** | **Desi Relaford** *(11-yr MLB / NY Mets)* + Sluggers coaches | **Sat, 1–3 PM**<br>Jan 9 – Feb 27, 2027<br>**+ 2 FREE Bonus Sessions: Sat Dec 12 & 19** | MS 35, 272 Macdonough St *(Bed-Stuy)* | 7–16 | **\$199** | [Register](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5253717-winter-baseball-performance-academy---infield-skills-training) |

> **LeagueApps Copy Cleanup Notes for Admin:**
> - All 5 descriptions say `Beginning January [7/9/11], 2026` instead of `2027` (website displays **2027**).
> - Pitching/Catching/Hitting descriptions say `Ages 6 to 9`, while LeagueApps sub-sessions enforce **7U–9U (min age 7)** (age as of May 1, 2027).
> - Infield metadata lists `Jan 7 – Feb 25`, while the description lists **Saturdays, Jan 9 – Feb 27, 2027**.

---

### B. Spring/Summer Nike RBI League Baseball 2027
- **Placement:** Interactive **Age Division Finder** on **`Programs & Join` (Home)**, highlighted in the top seasonal announcement banner.
- **Main LeagueApps URL:** [Spring/Summer 2027 Program](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223624-bedstuy-sluggers-nike-rbi-springsummer-league-baseball-2027)
- **Season Timeline:**
  - **Team Practices Begin:** No later than **March 1, 2027**
  - **Spring Season:** April 15 – June 25, 2027
  - **Summer Season:** July 8 – August 20, 2027
- **Weekly Commitment & Locations:** Two (2) weekday practices (~2 hours each) at Bedford-Stuyvesant fields + one (1) weekend doubleheader (2 games) across Bed-Stuy and greater Brooklyn.
- **Early Bird Window:** **Now through January 31, 2027** (Regular pricing begins Feb 1, 2027 through Aug 1, 2027). All age cutoffs are **as of May 1, 2027**.

| Division | Age (as of May 1, 2027) | Early Bird *(thru Jan 31)* | Regular *(Feb 1+)* | Early Bird Savings | Direct LeagueApps Link |
|---|---|---|---|---|---|
| **Tee-Ball 4U** | 4 & under | **\$400** | \$450 | Save \$50 | [Register 4U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223636-tee-ball-4u) |
| **Tee-Ball 5U** | 5 & under | **\$400** | \$450 | Save \$50 | [Register 5U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223637-tee-ball-5u) |
| **6U** | Age 6 | **\$575** | \$650 | Save \$75 | [Register 6U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223638-6u) |
| **7U** | Age 7 | **\$875** | \$1,100 | Save \$225 | [Register 7U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223639-7u) |
| **8U** | Age 8 | **\$875** | \$1,100 | Save \$225 | [Register 8U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223644-8u) |
| **9U** | Age 9 | **\$875** | \$1,100 | Save \$225 | [Register 9U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223645-9u) |
| **10U** | Age 10 | **\$875** | \$1,100 | Save \$225 | [Register 10U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223646-10u) |
| **11U** | Age 11 | **\$875** | \$1,100 | Save \$225 | [Register 11U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223647-11u) |
| **12U** | Age 12 | **\$875** | \$1,100 | Save \$225 | [Register 12U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223648-12u) |
| **14U** | Ages 13–14 | **\$875** | \$1,100 | Save \$225 | [Register 14U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223649-14u) |
| **16U** | Ages 15–16 | **\$875** | \$1,100 | Save \$225 | [Register 16U](https://bedstuysluggersrbi.leagueapps.com/leagues/baseball_softball_tball/5223650-16u) |

- **Evaluations & Team Assignments:** All registered players participate in evaluations; placement is based on development, experience, and attendance commitment (friend/classmate placement is not guaranteed).
- **High Competitive Level Travel Team:** Available by tryout and head coach invitation. After registering, families email `admin@bedstuysluggers.org` with the player's full name, age division, and a brief note expressing interest in trying out.

---

## 3. "What Lives Where" — Integration & Hosting Strategy

- **Main Public Site (`bedstuysluggers.org`):** Managed WordPress (Blocksy theme + ACF/Pods structured fields for Divisions, Seasonal Clinics, Coaches, and Field Status). Non-technical volunteers update dates/fees/links without touching page builders.
- **Registrations & Payments:** **LeagueApps** (website links directly to exact division and clinic URLs).
- **Live Scores & Schedules:** **GameChanger** (`widgets.gc.com` embed + `.ics` feeds).
- **Day-of-Game Comms:** **WhatsApp** division groups.
- **Coach Drills & Playbooks:** **Google Drive** folders embedded/linked in `Coaches & Dev`.
- **Merchandise:** Existing **WooCommerce** store with cleaned-up titles and categories.
- **Future Coach Evaluation App (`coaches.bedstuysluggers.org`):** Lightweight Next.js/React web app on Vercel + Supabase (Phase 4).

---

## 4. Updated Phased Rollout

- **Phase 0 (Now — Demo & Admin Alignment):** Interactive demo in `bedstuy-sluggers-demo/index.html` showcasing **both** Spring/Summer 2027 Early Bird registration and the Winter Performance Academy 2026/27 interactive schedule planner; verify WP hosting + LeagueApps plan tier.
- **Phase 1 (Core Public Launch — Promoted Winter + Spring/Summer 2027):** Launch clean front door (`Programs & Join`), live **Spring/Summer 2027 Division Finder** (11 divisions with Early Bird pricing through Jan 31), live **Winter Performance Academy Hub** (with Dec 10/12 bonus session urgency), Coaches & Story (incl. NFL/MLB instructors), and Sponsors/Donors page.
- **Phase 2 (Active Families, GameChanger & Merch):** Von King Park Field Status toggle, GameChanger live widgets, cleaned-up WooCommerce shop, Player Dev blog & parent photo submission form.
- **Phase 3 (Coaches Resource Hub & New Facility):** Google Drive drill library, rulebooks, `/facility/` indoor space hub, optional Slugger of the Week trading cards.
- **Phase 4 (Coach Portal & Evaluation App):** `coaches.bedstuysluggers.org` logged-in mobile evaluation tool synced with LeagueApps rosters.

---

## 5. Merch Store Demo (`shop.html` + `data/merch.js`)

All catalog data, estimated demo prices, collection visibility, and checkout settings live in **`data/merch.js`** (`window.BSS_MERCH`), with 142 cropped WebP product images in **`assets/merch/`**:

- **Switch from Demo Pricing to Final Pricing:** Update each product's `price` in `data/merch.js` and set `config.showDemoPriceTag = false` (or set `price: null` to display `Price TBA`).
- **Switch Checkout Mode:** Change `config.checkoutMode` from `'demo'` to:
  - `'woocommerce'` or `'external'` (uses `config.checkoutUrl`)
  - `'inquiry'` (opens a prefilled pre-order email to `config.inquiryEmail` with sizes, colors, personalization, and scholarship add-on)
- **Hide/Show a Collection or Remove Current Fan Favorites:** Toggle `visible: false` on any collection in `collections`, or empty `legacyFavorites: []` once the new line replaces the existing 8 WooCommerce items.
- **Deep Links:** Every collection (`shop.html?collection=<id>`) and product (`shop.html?product=<id>`) is directly shareable and supports browser Back/Forward navigation.

