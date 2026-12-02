// Single source for project cards (home) and detail pages (/projects/:slug).
// Section kinds: text | images | code | video | model

const T = '/projects/ticketing'
const F = '/projects/financial'
const K = '/projects/kpi'
const C = '/projects/cars'
const S = '/projects/sanad'
const O = '/projects/onboarding'
const P = '/projects/coach'

export const projects = [
  {
    slug: 'pl300-coach',
    title: 'PL-300 Study Coach',
    subtitle: 'Python · PySide6 · AI vision · Power BI practice',
    img: `${P}/check-close.png`,
    alt: 'PL-300 coach next to Power BI, judging a relationship step as close',
    problem: 'Studying for PL-300, I could do a step in Power BI but had no way to know if I did it right, and sample answers never said why.',
    points: [
      'A side window next to Power BI: one shortcut sends a screenshot to an AI model, which answers right, wrong or close, with the reason.',
      '38 lessons across all exam domains. Each starts with theory cards from Microsoft Learn and a quick question.',
      'Mistakes are saved and come back a day later, and a 291-question bank shows readiness per domain.',
    ],
    tags: ['Python', 'PySide6', 'OpenRouter', 'Power BI', 'DAX', 'Claude Code'],
    meta: [
      ['Role', 'Built it for my own exam prep'],
      ['Content', '38 lessons · 442 theory cards · 291 exam questions'],
      ['Checking', 'DeepSeek on OpenRouter, with Claude Sonnet and Gemini as fallbacks'],
      ['Cost', 'Under $0.001 per check, $0.50 daily cap'],
    ],
    sections: [
      {
        kind: 'video',
        title: 'Walkthrough',
        body: ['I answer a quick DAX question wrong and ask the coach to explain more. Then, in the relationships lesson, I build the relationship but forget to press Save, and the coach calls it close.'],
        src: `${P}/coach-demo.mp4`,
        poster: `${P}/coach-poster.png`,
      },
      {
        kind: 'text',
        title: 'How a check works',
        body: [
          'Each step shows only the goal, not the solution. I do it in Power BI and press Ctrl+Shift+Space.',
          'The coach captures the Power BI window and sends it with the step text and the matching Microsoft Learn passage. The answer comes back color-coded: what is wrong, the rule behind it, and an exam trap. Hint and solution stay behind buttons until I ask for them.',
        ],
      },
      {
        kind: 'images',
        title: 'Three verdicts on the same lesson',
        body: ['Right: one-to-many from Region to Sales. Wrong: many-to-many where one-to-many was needed. Close: the relationship was set up but not saved.'],
        cols: 3,
        images: [
          { src: `${P}/check-correct.png`, alt: 'Coach verdict: correct relationship' },
          { src: `${P}/check-wrong.png`, alt: 'Coach verdict: wrong, many-to-many instead of one-to-many' },
          { src: `${P}/check-close.png`, alt: 'Coach verdict: close, Save not pressed' },
        ],
      },
      {
        kind: 'images',
        title: 'Lessons',
        body: ['Lessons follow the four exam domains: prepare, model, visualize and manage. Progress is saved per lesson, and the coach reopens the last one.'],
        images: [{ src: `${P}/lessons.png`, alt: 'Part of the 38-lesson list next to Power BI' }],
      },
      {
        kind: 'text',
        title: 'Note',
        body: ['Built with Claude Code. Practice files are training data, not real company data.'],
      },
    ],
  },
  {
    slug: 'onboarding',
    title: 'Employee Onboarding & IT Access System',
    subtitle: 'Business Requirements · BPMN · ERD · Wireframes',
    img: `${O}/to-be.png`,
    alt: 'To-be BPMN process for onboarding a new employee',
    problem: 'New hires started work without a laptop or with incomplete access: requests were scattered across emails and no one saw the whole picture.',
    points: [
      'Mapped the as-is and to-be processes across six lanes and tied every pain point to the requirement that fixes it.',
      'Core rule: no access is granted before Information Security approves it, and every approval is logged.',
      'Targets: onboarding time from 7 days to 4, day-one readiness from 70% to 90%.',
    ],
    tags: ['BRD', 'BPMN', 'Use cases', 'ERD', 'Wireframes', 'Traceability', 'Jira', 'Figma'],
    meta: [
      ['Role', 'Business Analyst (solo)'],
      ['Domain', 'Corporate IT & HR operations (fictional company)'],
      ['Tools', 'Bizagi, Draw.io, Figma, Word, Jira'],
      ['Deliverables', 'BRD (10 pages), as-is / to-be BPMN, use case diagram, 8-entity ERD, 2 wireframes'],
    ],
    sections: [
      {
        kind: 'text',
        title: 'Problem',
        body: [
          'After a hire is approved, HR emails the department manager for the access list, IT chases missing details, Information Security reviews, and Finance and Facilities get separate emails. No one owns the process end to end.',
          'Baseline: 7 working days until a new hire is productive, about 12 emails per request, 30% start without a device or with incomplete access, and about 15% of requests get access without a documented approval. Figures are assumptions for a fictional company, stated as such in the BRD.',
        ],
      },
      {
        kind: 'images',
        title: 'As-is process',
        body: ['Six lanes: HR, department manager, IT service desk, Information Security, Finance, Facilities. Five pain points (PP-01 to PP-05) are marked on the steps where they occur, including the informal shortcut where access is added before security approval.'],
        images: [{ src: `${O}/as-is.png`, alt: 'As-is BPMN process' }],
      },
      {
        kind: 'images',
        title: 'To-be process',
        body: ['HR registers the hire once and the system creates the request. The manager picks a job title, access is pre-filled from the standard list for that role, Security approves or returns it, and tasks are distributed automatically. Finance and Facilities start in parallel, and IT is escalated after two working days.'],
        images: [{ src: `${O}/to-be.png`, alt: 'To-be BPMN process' }],
      },
      {
        kind: 'images',
        title: 'Use case diagram',
        body: ['Eleven use cases across six actors, with include and extend relationships: security review includes saving the approval to the audit log and distributing tasks, and can extend to returning the request for edits.'],
        images: [{ src: `${O}/use-cases.png`, alt: 'Use case diagram' }],
      },
      {
        kind: 'images',
        title: 'Entity-relationship diagram',
        body: ['Eight entities: department, job title, access profile, user, employee, onboarding request, task and audit log. The request links to two users (created by HR, assigned manager), and each task and audit entry points back to its request.'],
        images: [{ src: `${O}/erd.png`, alt: 'Entity-relationship diagram' }],
      },
      {
        kind: 'images',
        title: 'Wireframes',
        body: ['Two low-fidelity screens: the request form for the department manager, with access pre-filled from the job title, and the status board for HR and IT with a per-team progress column and a report export.'],
        images: [
          { src: `${O}/wireframe-1.png`, alt: 'Wireframe: new employee request form' },
          { src: `${O}/wireframe-2.png`, alt: 'Wireframe: request status board' },
        ],
        cols: 2,
      },
      {
        kind: 'text',
        title: 'Requirements and traceability',
        body: [
          'Five pain points map to six business requirements (BR-01 to BR-06), which map to ten functional requirements (FR-01 to FR-10) and eleven use cases (UC-01 to UC-11), plus six non-functional requirements covering security, audit, performance, availability, language and data privacy.',
          'Every functional requirement carries a priority and points to the business requirement it serves, so any item can be traced from the problem to the use case and back.',
        ],
        download: { href: `${O}/EOS-BRD.docx`, label: 'Download BRD (Word)' },
      },
      {
        kind: 'text',
        title: 'Status',
        body: ['Self-initiated portfolio project on a fictional company, built to practise the full BA lifecycle. The BRD is v0.2 (draft); the Jira backlog and UAT scenarios are still in progress, so this page covers the analysis and design phases only.'],
      },
    ],
  },
  {
    slug: 'ticketing',
    title: 'Inbound Ticketing System',
    subtitle: 'Business Requirements · Process Redesign · UI Mockups',
    img: '/img/ticketing-swimlane.png',
    alt: 'Swimlane diagram of the inbound ticketing process',
    problem: 'Support agents were repeating the same manual checks for issues already reported in their area.',
    points: [
      'Mapped the as-is workflow and elicited requirements from both support tiers.',
      'Core rule: auto-flag any area-wide issue reported in the previous 72 hours — no duplicate work.',
      'Target: 30% reduction in Average Handling Time.',
    ],
    tags: ['BRD', 'Use cases', 'BPMN', 'UI mockups', 'Figma', 'Draw.io', 'Jira'],
    meta: [
      ['Role', 'Business Analyst (solo)'],
      ['Domain', 'Telecom customer support'],
      ['Tools', 'Draw.io, Figma, Jira'],
      ['Deliverables', 'As-is / to-be maps, BRD (9 pages), use case diagram, 3 UI mockups'],
    ],
    sections: [
      {
        kind: 'text',
        title: 'Problem',
        body: [
          'When a customer calls about an internet outage, the frontline agent follows the standard protocol, then checks the city/district manually. If a ticket already exists for that area, the agent has no way to know — so the same issue gets diagnosed again, escalated again, and sometimes a duplicate ticket is opened.',
          'Result: inflated Average Handling Time (AHT) on issues that were already known, and duplicate tickets in the queue of advanced support.',
        ],
      },
      {
        kind: 'images',
        title: 'As-is process',
        body: ['Current flow across four lanes: customer, frontline service, reports system, advanced service. The manual city/district check and the transfer to advanced support are where time is lost.'],
        images: [{ src: `${T}/as-is.png`, alt: 'As-is swimlane diagram' }],
      },
      {
        kind: 'images',
        title: 'To-be process',
        body: ['One rule changes the flow: the system displays any ticket in the same area opened in the last 72 hours. If one exists, the agent apologizes and closes — no re-diagnosis, no transfer. Target: 30% reduction in AHT on area-wide issues.'],
        images: [{ src: `${T}/to-be.png`, alt: 'To-be swimlane diagram' }],
      },
      {
        kind: 'images',
        title: 'Business Requirements Document',
        body: ['Executive summary, scope, stakeholders, business objectives, 15+ functional requirements with priority, and non-functional requirements (performance, usability, security).'],
        images: Array.from({ length: 9 }, (_, i) => ({ src: `${T}/brd-0${i + 1}.png`, alt: `BRD page ${i + 1}` })),
        cols: 3,
        download: { href: `${T}/BRD.pdf`, label: 'Download BRD (PDF)' },
      },
      {
        kind: 'images',
        title: 'Use case diagram',
        body: ['Actors: customer service, technical support, admin. Includes open ticket → generate ticket ID, update ticket, close, reports.'],
        images: [{ src: `${T}/use-cases.png`, alt: 'Use case diagram', portrait: true }],
      },
      {
        kind: 'images',
        title: 'UI mockups — Complaints Hub',
        body: ['Low-fidelity screens for the designed solution: sign-in, add complaint, complaint status.'],
        images: [1, 2, 3].map(i => ({ src: `${T}/ui-${i}.png`, alt: `UI mockup ${i}` })),
        cols: 3,
      },
      {
        kind: 'text',
        title: 'Outcome',
        body: ['Submitted to management as a formal process-improvement proposal with the documented solution design. The 72-hour rule is the single highest-leverage change: it removes an entire diagnosis-and-transfer loop for every repeat caller in an affected area.'],
      },
    ],
  },
  {
    slug: 'financial',
    title: 'Financial Performance Analysis Dashboard',
    subtitle: 'Power BI · Star Schema · DAX Time Intelligence',
    img: '/img/financial-dashboard.png',
    alt: 'Financial performance dashboard in Power BI',
    problem: 'Three years of transactional data (2023–2025) with no executive view of revenue, expenses and profitability.',
    points: [
      'KPI cards, monthly trends, expense breakdown by category and department, customer-level revenue.',
      'Account-type filtering to isolate income or expense views.',
      'Built the star-schema model and all DAX measures: YTD, YoY growth, running totals.',
    ],
    tags: ['Power BI', 'DAX', 'Power Query', 'Star schema'],
    meta: [
      ['Role', 'Data modeler & report author'],
      ['Data', '7,960 transactions · 1,096 days (2023–2025) · 17 accounts · 6 departments · 14 vendors'],
      ['Model', '1 fact table, 4 dimensions, 4 many-to-one relationships'],
      ['Measures', '11 DAX measures'],
    ],
    sections: [
      {
        kind: 'images',
        title: 'Dashboard',
        body: ['Executive overview: revenue, expenses, net profit and margin as KPI cards; monthly trend; expenses by category and department; revenue by customer. Slicers for year, quarter and account type.'],
        images: [
          { src: `${F}/01-overview-2024.png`, alt: 'Overview, 2024' },
          { src: `${F}/02-filtered-q4-operations.png`, alt: 'Filtered: Q4, Operations department' },
          { src: `${F}/03-filtered-expense-only.png`, alt: 'Filtered: expense accounts only' },
        ],
      },
      {
        kind: 'model',
        title: 'Data model',
        body: ['Star schema. Every measure filters through Dim_Date, so time intelligence works on any visual without extra logic.'],
        fact: { name: 'Fact_Transactions', cols: ['TransactionID', 'DateKey', 'AccountID', 'DepartmentID', 'VendorID', 'Amount', 'TransactionType'] },
        dims: [
          { name: 'Dim_Date', key: 'DateKey', cols: ['Date', 'Year', 'Quarter', 'MonthNumber', 'MonthName', 'IsWeekend'] },
          { name: 'Dim_Account', key: 'AccountID', cols: ['AccountName', 'AccountCategory', 'AccountType'] },
          { name: 'Dim_Department', key: 'DepartmentID', cols: ['Department'] },
          { name: 'Dim_Vendor', key: 'VendorID', cols: ['VendorName', 'VendorType'] },
        ],
      },
      {
        kind: 'code',
        title: 'DAX measures',
        body: ['Base measures first, then time intelligence built on top of them. Arabic measure names are kept as authored in the report.'],
        code: `Total Revenue  = CALCULATE(SUM(Fact_Transactions[Amount]), Fact_Transactions[TransactionType] = "إيراد")
Total Expenses = CALCULATE(SUM(Fact_Transactions[Amount]), Fact_Transactions[TransactionType] = "مصروف")
Net Profit     = [Total Revenue] - [Total Expenses]
Profit Margin  = DIVIDE([Net Profit], [Total Revenue], 0)

YTD Revenue    = TOTALYTD([Total Revenue], Dim_Date[Date])
MTD Revenue    = TOTALMTD([Total Revenue], Dim_Date[Date])
QTD Revenue    = TOTALQTD([Total Revenue], Dim_Date[Date])
PY Revenue     = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(Dim_Date[Date]))
YoY Growth %   = DIVIDE([Total Revenue] - [PY Revenue], [PY Revenue], 0)

% of Total     = DIVIDE([Total Revenue] + [Total Expenses],
                        CALCULATE([Total Revenue] + [Total Expenses], ALL(Dim_Account)), 0)
Running Total  = CALCULATE([Total Revenue],
                        FILTER(ALLSELECTED(Dim_Date), Dim_Date[Date] <= MAX(Dim_Date[Date])))`,
        download: { href: `${F}/financial-analysis.pbix`, label: 'Download .pbix (training data)' },
      },
    ],
  },
  {
    slug: 'kpi',
    title: 'Customer Service KPI Dashboard',
    subtitle: 'Power BI · Contact Center Metrics · Prototype',
    img: '/img/kpi-dashboard.png',
    alt: 'Contact center KPI dashboard in Power BI',
    problem: 'Managers could not see where complaint bottlenecks cluster geographically or when demand peaks.',
    points: [
      'Executive KPI view tracking AHT, FCR and CSAT.',
      'Regional heat map of complaint density plus weekly trend analysis.',
      'Authored the DAX measures behind each KPI and the region-mapping logic.',
    ],
    tags: ['Power BI', 'DAX', 'Excel', 'Prototype'],
    meta: [
      ['Role', 'Report author'],
      ['Data', '189 conversations · service type, problem type, line system, handling time, contact count, customer city'],
      ['Measures', 'AHT, FCR, CSAT + 5 calculated columns'],
      ['Status', 'Prototype on a training sample — see data note'],
    ],
    sections: [
      {
        kind: 'video',
        title: 'Walkthrough',
        body: ['45-second recording of the interactive dashboard: KPI cards, map of complaint density by region, weekly trend, breakdown by service and problem type.'],
        src: `${K}/kpi-demo.mp4`,
        poster: `${K}/kpi-poster.png`,
      },
      {
        kind: 'images',
        title: 'Dashboard',
        images: [{ src: `${K}/kpi-dashboard.png`, alt: 'KPI dashboard overview' }],
      },
      {
        kind: 'code',
        title: 'DAX measures',
        body: ['Three KPI measures plus a SWITCH column that maps 20+ cities to the 13 administrative regions so the map aggregates correctly.'],
        code: `AHT (minutes) =
VAR AvgValue = AVERAGE(Conversations[HandlingTime])
RETURN FORMAT(AvgValue * 24, "0.0") & " min"

FCR =
VAR ResolvedFirstTime = COUNTROWS(FILTER(Conversations, Conversations[ContactCount] <= 2))
VAR TotalConversations = COUNTROWS(Conversations)
RETURN DIVIDE(ResolvedFirstTime, TotalConversations, 0)

CSAT =
VAR TotalResponses = COUNTROWS(Conversations)
VAR Satisfied = CALCULATE(COUNTROWS(Conversations), Conversations[Rating] >= 3)
RETURN DIVIDE(Satisfied, TotalResponses, 0)

Region = SWITCH(TRUE(),
  Conversations[City] IN {"الرياض", "الخرج", "الدرعية"}, "منطقة الرياض",
  Conversations[City] IN {"جدة", "مكة المكرمة", "الطائف", "القنفذة"}, "منطقة مكة المكرمة",
  ...)`,
      },
      {
        kind: 'text',
        title: 'Data note',
        body: [
          'This is a prototype built on a 189-row training sample. Service type, problem type, line system, handling time, contact count and city are from the sample. Customer rating and conversation date were simulated (RANDBETWEEN) to prototype the CSAT card and the weekly trend — those two visuals demonstrate the mechanics, not real performance.',
          'The model is a single flat table, which is adequate at this size. The Financial Analysis project shows the star-schema approach I use for larger datasets.',
        ],
      },
    ],
  },
  {
    slug: 'sanad',
    title: 'Sanad — Legal Consultation Platform',
    subtitle: 'Graduation Project · Full Requirements Lifecycle',
    img: `${S}/erd.jpg`,
    alt: 'Entity-relationship diagram for the Sanad legal consultation system',
    problem: 'Individuals and small businesses in Saudi Arabia had no direct channel to reach a lawyer for a legal consultation — no structured way to request one, track its status, or pay for it.',
    points: [
      'Surveyed 120 respondents to validate the problem and extract functional requirements before any design work.',
      'Full requirements-to-design lifecycle: context diagram, 3-level DFD, use case diagram, ERD, relational schema.',
      'Delivered under the Waterfall methodology as a BSc Management Information Systems graduation project, Taibah University.',
    ],
    tags: ['BRD', 'DFD', 'ERD', 'Use cases', 'Waterfall', 'Draw.io'],
    meta: [
      ['Role', 'Team project: requirements elicitation, Jira delivery tracking, relational data model'],
      ['Methodology', 'Waterfall — 5 phases, each gated on the previous'],
      ['Research', '120-respondent survey on legal-consultation habits and pain points'],
      ['Tools', 'Draw.io, Google Forms, Word, Discord, Laragon (local server), VS Code'],
    ],
    sections: [
      {
        kind: 'text',
        title: 'Problem',
        body: [
          "“Sanad” (سند, Arabic for “support/backing”) is a system designed to connect clients directly with lawyers and simplify requesting a legal consultation.",
          'Before any design work, the team surveyed 120 people: had they used a legal-consultation app before, how did it go, what channel did they prefer to reach a lawyer, how long did getting help usually take. 51.7% had never used a legal-consultation app, 42.5% asked whether such apps even exist, and 42.5% had needed legal advice at some point and never got it.',
        ],
      },
      {
        kind: 'images',
        title: 'Survey results',
        body: ['A sample of the 120 responses that shaped the functional requirements below — what services lawyers should list, what each service needs from the client, and the preferred contact method.'],
        images: [{ src: `${S}/survey-results.jpg`, alt: 'Survey results: prior use of legal consultation, and whether such an app existed' }],
      },
      {
        kind: 'images',
        title: 'Context diagram',
        body: ['Every external entity the system talks to — client, lawyer, administrator, accounting — and what data flows in and out. No internal processes shown at this level, only the system boundary.'],
        images: [{ src: `${S}/context-diagram.jpg`, alt: 'Context diagram (Diagram 0) for the Sanad system' }],
      },
      {
        kind: 'images',
        title: 'Data flow diagrams',
        body: ['Level 0 (seven core processes: create account, log in, create request, payment, process request, rating, manage permissions) and one Level 1 diagram detailing a single process — creating a consultation request — into its sub-steps.'],
        images: [
          { src: `${S}/dfd-level0.jpg`, alt: 'Level 0 data flow diagram' },
          { src: `${S}/dfd-level1.jpg`, alt: 'Level 1 data flow diagram: create-request process detail' },
        ],
      },
      {
        kind: 'images',
        title: 'Use case diagram',
        body: ['Two actors — client and lawyer — against shared and role-specific use cases: create account, log in, browse requests, submit a consultation, rate a lawyer, review a case.'],
        images: [{ src: `${S}/use-case.jpg`, alt: 'Use case diagram', portrait: true }],
      },
      {
        kind: 'images',
        title: 'Entity-relationship diagram',
        body: ['Six entities — Client, Lawyer, Administrator, Counseling, Appointment, Review, Invoice — with cardinality on every relationship (lawyers manage counseling requests, clients consult lawyers, invoices tie back to a counseling record).'],
        images: [{ src: `${S}/erd.jpg`, alt: 'Entity-relationship diagram' }],
      },
      {
        kind: 'images',
        title: 'Relational schema',
        body: ['The ERD translated into relational tables with primary and foreign keys, then the same design redrawn to show every FK reference explicitly before implementation.'],
        images: [
          { src: `${S}/relational-schema.jpg`, alt: 'Relational database tables' },
          { src: `${S}/db-schema.jpg`, alt: 'Database schema with primary/foreign key relationships' },
        ],
        cols: 2,
      },
      {
        kind: 'images',
        title: 'Customer journey',
        body: ['The full client path through the built application: landing page → account creation or login → submit a consultation request → track its status → rate the lawyer.'],
        images: [{ src: `${S}/customer-journey.jpg`, alt: 'Customer journey flowchart through the application' }],
      },
      {
        kind: 'text',
        title: 'Note',
        body: ['BSc graduation project, Taibah University, 2023 — older than the other projects on this site and built by a student team under the Waterfall model. The diagrams above are from the project team deck. No live demo: the deliverable was the design documentation and a local Laragon build, not a hosted product.'],
      },
    ],
  },
  {
    slug: 'cars',
    title: 'Used Cars Market Analysis',
    subtitle: 'Power BI · Star Schema · Market Insights',
    img: `${C}/dashboard.png`,
    alt: 'Used cars market dashboard for Saudi Arabia in Power BI',
    problem: 'Used-car listings for Saudi Arabia sat in a flat spreadsheet with no view of how price and mileage move by brand, region, or model year.',
    points: [
      'Interactive filters for year range, make, city, category and gear type, with a regional sales map.',
      'Price trend by model year, and average price and mileage compared across 10 brands.',
      'Modeled a star schema (1 fact + 7 dimensions) and wrote the DAX measures behind every KPI.',
    ],
    tags: ['Power BI', 'DAX', 'Power Query', 'Star schema'],
    meta: [
      ['Role', 'Data modeler & report author'],
      ['Data', '5,159 listings · 61 makes · 27 regions · years 1980–2021 (public dataset)'],
      ['Model', '1 fact table, 7 dimensions, 7 many-to-one relationships'],
      ['Measures', '4 DAX measures + 2 calculated columns'],
    ],
    sections: [
      {
        kind: 'video',
        title: 'Walkthrough',
        body: ['Recording of the interactive dashboard: filtering by year range and make, the regional sales map, and the price-by-year trend responding live.'],
        src: `${C}/cars-demo.mp4`,
        poster: `${C}/cars-poster.png`,
      },
      {
        kind: 'images',
        title: 'Dashboard',
        body: ['Slicers for year, make, city, category and gear type. KPI cards for listing count, top-selling make, average mileage and average price. Regional sales map, price-by-year trend, brand comparison table, and a stacked chart of sales by make and category.'],
        images: [{ src: `${C}/dashboard.png`, alt: 'Used cars market dashboard, full view' }],
      },
      {
        kind: 'model',
        title: 'Data model',
        body: ['Star schema: one fact table and seven single-column dimension tables, each joined directly to Cars (no dimension chains to other dimensions). Keeps every filter — make, region, color, fuel type, gear type, year, options — independent.'],
        fact: { name: 'Cars', cols: ['Make', 'Region', 'Color', 'Fuel_Type', 'Gear_Type', 'Year', 'Options', 'Price', 'Mileage'] },
        dims: [
          { name: 'Dim_Maker', key: 'Make', cols: ['61 makes'] },
          { name: 'Dim_Region', key: 'Region', cols: ['27 regions'] },
          { name: 'Dim_Year', key: 'Year', cols: ['1980–2021 (42 years used)'] },
          { name: 'Dim_Color', key: 'Color', cols: ['14 colors'] },
          { name: 'Dim_FuelType', key: 'Fuel_Type', cols: ['Petrol, Diesel, Hybrid'] },
          { name: 'Dim_GearType', key: 'Gear_Type', cols: ['Automatic, Manual'] },
          { name: 'Dim_Options', key: 'Options', cols: ['Full, Semi Full, Standard'] },
        ],
      },
      {
        kind: 'code',
        title: 'DAX measures',
        body: ['Core aggregates plus a ranking measure for "top-selling make," and two calculated columns that bin price and mileage into 10K brackets for the distribution visuals.'],
        code: `Avg Price    = AVERAGE(Cars[Price])
Avg Mileage  = AVERAGE(Cars[Mileage])
Listing Count = COUNTROWS(Cars)

Top Make =
VAR MakeCounts =
    ADDCOLUMNS(VALUES(Cars[Make]), "Count", CALCULATE(COUNTROWS(Cars)))
VAR MaxCount = MAXX(MakeCounts, [Count])
RETURN MAXX(FILTER(MakeCounts, [Count] = MaxCount), Cars[Make])

Price (bins)   = IF(ISBLANK(Cars[Price]), BLANK(), INT(Cars[Price] / 10000) * 10000)
Mileage (bins) = IF(ISBLANK(Cars[Mileage]), BLANK(), INT(Cars[Mileage] / 10000) * 10000)`,
      },
      {
        kind: 'text',
        title: 'Data note',
        body: ['Listings are a public used-car dataset for Saudi Arabia (Kaggle), used here for training. Not live market data or scraped from any specific platform.'],
      },
    ],
  },
]

export const bySlug = slug => projects.find(p => p.slug === slug)
