/* =====================================================================
   The Assessor's Desk — content file
   SENG 440 TMMi Learning Material Project — CO1 / G05
   Scope units: K4, K5, K6
   All TMMi references: "TMMi Framework model V2.0" (TMMi Foundation, ©2026)
   All TAMAR references: "TMMi Assessment Method Application Requirements
   (TAMAR) Release 1.3" (aligned with TMMi v2.0, see TAMAR p.4)
   Page numbers are the printed page numbers in those PDFs.
   The case (company, people, documents) is fictional.
   ===================================================================== */
window.CONTENT = {
  meta: {
    title: "The Assessor's Desk",
    subtitle: "A TMMi Level 3 assessment puzzle at Pinecrest Health Tech",
    version: "1.0",
    team: "CO1 · G05",
    minutes: "35–45",
    instructorPin: "440"
  },

  /* ------------------------------------------------------------------ */
  /* Game layer text. Hints must point the way without giving the answer. */
  game: {
    hints: 3, hintCost: 30,
    ranks: [ { xp: 0, title: "Trainee" }, { xp: 300, title: "Junior Assessor" }, { xp: 700, title: "Assessor" },
             { xp: 1150, title: "Senior Assessor" }, { xp: 1550, title: "Lead Assessor" } ],
    badges: {
      first: { icon: "🖋️", name: "First Stamp", how: "Close your first task" },
      perfect: { icon: "🎯", name: "Perfect File", how: "Get 3 stars on a task" },
      reader: { icon: "🔎", name: "Sharp Eye", how: "Find every clue without the torch in 4 cases" },
      streak: { icon: "🔥", name: "On a Roll", how: "3 strong answers in a row" },
      myth: { icon: "🛡️", name: "Myth Buster", how: "Finish a room with no misconception" },
      budget: { icon: "💰", name: "Budget Boss", how: "Spend the improvement budget perfectly" },
      solo: { icon: "🦉", name: "No Help Needed", how: "Finish all tasks without hints" }
    },
    ada: {
      3: ["Outstanding. I would sign that rating myself.", "Clean, corroborated, defensible. Well done."],
      2: ["Good work. One or two details to tighten.", "You are close. Check the points you missed."],
      1: ["Some of this holds up. Let us look at the rest.", "The sponsor would challenge that. Read on."],
      0: ["Every assessor gets one like this. Here is what happened.", "Not this time. The reasoning below will help."]
    },
    hint: {
      T1: "Look at what the model asks for, not at the org chart you expected. Is each practice backed by a document AND by people?",
      T2: "Delivering a course is only one practice. What else must exist after the course ends?",
      T3: "Ask of each finding: is it about writing the process, agreeing it, or checking that people use it?",
      T4: "Separate spotting a risk from analysing it. Then compare the test load with the real load in the incident.",
      T5: "A review that finds a problem is only half of the job. Follow CQ-412 to the end.",
      T6: "Think about what a public certificate demands. For the sample, add the three factor counts and log10 of the projects.",
      T7: "Check each item against the other records. Also check whether anyone can be identified.",
      T8: "Do not average. Take the weakest link at every step.",
      T9: "Which goals stop Level 3 today? Spend there first."
    },
    roomIcon: { 1: "🏢", 2: "🔬", 3: "⚖️" },
    /* "What you need to know" before each task: the rule, not the answer. */
    lesson: {
      T1: ["In TMMi, <b>goals are required</b>. Practices are the expected way to reach them, and an acceptable alternative is allowed.",
           "A test organization is the group that owns test competence. It can take several forms: an independent test department, a test competence center or a test guild.",
           "Goal 1 expects three things: the organization is <b>defined</b>, management is <b>committed</b> to it, and it is really <b>implemented</b>."],
      T2: ["Providing test training has three practices: <b>deliver</b> the training, keep <b>records</b> (attendance, exam results, reasons for waivers, available to those who assign work) and <b>assess its effectiveness</b>.",
           "A goal is Partially Achieved when its practices show significant weaknesses."],
      T3: ["Three different things: <b>building</b> the standard process and its tailoring rules (Goal 1), <b>integrating</b> testing into the development lifecycle and getting commitment (Goal 2), and <b>deploying</b> it: monitoring use and checking adherence (Goal 3)."],
      T4: ["Non-functional testing starts with risks: first <b>identify</b> them, then <b>analyze</b> them (likelihood, impact, priority, agreement with stakeholders, link to requirements).",
           "The test approach and the exit criteria must follow those risks."],
      T5: ["Peer Reviews has two goals: set up a review <b>approach</b>, and <b>perform</b> reviews. Performing means reviewing, testers checking the test basis, and <b>resolving</b> the issues found.",
           "Largely Achieved is only allowed if the weaknesses do not seriously harm the purpose of the goal."],
      T6: ["An <b>informal</b> assessment gives no maturity rating; only a <b>formal</b> one does. A formal assessment needs an accredited Lead Assessor plus at least one more accredited assessor, and staff interviews backed up by documents.",
           "A higher maturity level includes all the lower levels.",
           "Minimum number of sample projects = the larger of 2 or [domains + development methods + project sizes + log10(number of projects)], rounded normally. Here log10(18) ≈ 1.26."],
      T7: ["Evidence must be <b>objective</b> and agree with other sources. Interviews need support from documents.",
           "Sources are confidential: a finding must never point to an individual person."],
      T8: ["A process area gets the rating of its <b>lowest goal</b>. A maturity level gets the rating of its <b>lowest process area</b>.",
           "A level is achieved only if every process area in scope is Largely or Fully Achieved."],
      T9: ["Prioritize improvements by: business goals, the staged order of the model (no skipping levels), clear benefit, cost and effort, and risk reduction."]
    }
  },

  /* ------------------------------------------------------------------ */
  learningOutcomes: [
    { id: "LO1", level: "Understand",
      text: "Explain the purpose of the five TMMi Level 3 process areas (TO, TTP, TPI, NFT, PR) and the difference between a goal (required) and a practice (expected)." },
    { id: "LO2", level: "Analyze",
      text: "Map evidence from a case (documents, interview notes, metrics) to the correct TMMi v2.0 process area, goal and practice." },
    { id: "LO3", level: "Evaluate",
      text: "Rate a goal on the TAMAR N/P/L/F scale from evidence, tell partial from full achievement, and justify the rating." },
    { id: "LO4", level: "Apply",
      text: "Plan a formal TAMAR assessment (type, team, evidence, sample size) and derive process area and maturity level ratings with the weakest-link rule." },
    { id: "LO5", level: "Evaluate",
      text: "Recommend and prioritize improvements within a budget so that they target the goals that block the maturity level." }
  ],

  /* ------------------------------------------------------------------ */
  intro: {
    story: `
      <p>You are a <b>junior assessor</b> at <b>Northgate Assurance</b>, an accredited TMMi assessment provider.
      Your Lead Assessor, <b>Dr. Buse Morgan</b>, has asked you to help with a new client.</p>
      <p><b>Pinecrest Health Tech</b> builds <b>CareQueue</b>, an AI-assisted appointment and triage app used by
      40 clinics. Pinecrest was formally assessed at <b>TMMi Level 2</b> in November 2025.
      Now the CTO wants a <b>Level 3</b> certificate, because a large hospital group requires it in a tender.</p>
      <p>One month ago, something went wrong. On <b>"Flu Monday"</b> (13 October 2026), a vaccine campaign sent SMS
      messages to 180,000 patients. CareQueue slowed to 14 seconds per page and 22% of bookings failed.</p>
      <p>Your job: read the evidence on your desk, map it to TMMi, rate goals, plan the assessment, decide the
      maturity level and recommend improvements. Buse will show you her expert answer after every task.</p>`,
    howToPlay: [
      "There are 3 rooms: Room 1 (K4 Organization), Room 2 (K5 Reviews & Non-functional), Room 3 (K6 Assessment).",
      "Each room plays differently: <b>search</b> desks, <b>rebuild</b> what happened and question witnesses, then <b>face the board</b>.",
      "Some suspects stretch the truth. <b>Present the clue</b> that breaks their story.",
      "Then make your deductions and close the case. After you submit, you see the expert answer and the reason. Everything you need is inside the game.",
      "The <b>Field Guide</b> button opens a short TMMi reference card at any time.",
      "First a short test (8 questions, about 4 minutes). The same test comes again at the end, so you can see what you learned.",
      "Total time: about 35–45 minutes. Your progress is saved in this browser."
    ]
  },

  /* ------------------------------------------------------------------ */
  fieldGuide: `
    <h3>Words used in this game</h3>
    <p><b>TMMi</b> is a model that measures how mature an organization's testing is. <b>TAMAR</b> is the rule book for assessing it.
    A <b>process area</b> is one topic of testing (for example Peer Reviews). Each has <b>goals</b> (what must be achieved), and each goal has <b>practices</b> (the usual activities that achieve it).</p>
    <h3>TMMi in one minute</h3>
    <p>TMMi has 5 maturity levels. Level 1 has no process areas. Each higher level has process areas (PAs).
    A higher level contains the lower ones: to reach Level 3, Level 2 must also be achieved (TAMAR p.8, 2.2.2.2).
    Levels 4 and 5 are outside this material.</p>
    <p><b>Goals are the only required component.</b> Practices are expected components: a goal is achieved when the
    practices, or acceptable alternatives, are in place. Subpractices and example work products are only informative
    (TMMi p.21; "TMMi is not a checklist", p.15).</p>

    <h3>Level 3 "Defined" process areas (TMMi p.72)</h3>
    <div class="fg-pa"><b>3.1 Test Organization (TO)</b> — p.73–81<br>
      Purpose: organize a group of skilled test professionals who build test competence across the organization and manage test process improvement.<br>
      G1 Establish a Test Organization · G2 Establish Test Functions for Test Specialists · G3 Establish Test Career Paths · G4 Determine, Plan and Implement Test Process Improvements</div>
    <div class="fg-pa"><b>3.2 Test Training Program (TTP)</b> — p.82–86<br>
      Purpose: a training program so people can perform test tasks and roles effectively and efficiently.<br>
      G1 Establish a Test Training Capability and Organizational Test Training Plan · G2 Provide Test Training</div>
    <div class="fg-pa"><b>3.3 Test Process and Integration (TPI)</b> — p.87–94<br>
      Purpose: establish, maintain and deploy organizational test processes and assets, and integrate testing with the development lifecycle (early involvement).<br>
      G1 Develop the Organizational Test Process and Test Process Assets · G2 Integrate the Organizational Test Process with the Development Lifecycle Model · G3 Deploy the Organizational Test Process and Test Process Assets</div>
    <div class="fg-pa"><b>3.4 Non-Functional Testing (NFT)</b> — p.95–102<br>
      Purpose: include non-functional testing in planning, design and execution, based on non-functional product risks.<br>
      G1 Perform a Non-functional Product Risk Assessment · G2 Establish a Non-functional Test Approach · G3 Perform Non-functional Test Analysis and Design · G4 Perform Non-functional Test Implementation · G5 Perform Non-functional Test Execution</div>
    <div class="fg-pa"><b>3.5 Peer Reviews (PR)</b> — p.103–106<br>
      Purpose: identify and resolve defects in selected work products early and efficiently.<br>
      G1 Establish a Peer Review Approach · G2 Perform Peer Reviews</div>

    <h3>TAMAR rating scale (TAMAR p.13–15)</h3>
    <table class="fg-table">
      <tr><th>N</th><td>Not Achieved</td><td>little or no evidence; practice 0–15%</td></tr>
      <tr><th>P</th><td>Partially Achieved</td><td>some evidence; incomplete, not widespread or inconsistent; &gt;15–50%</td></tr>
      <tr><th>L</th><td>Largely Achieved</td><td>significant evidence; systematic and widespread, only minor weaknesses; &gt;50–85%</td></tr>
      <tr><th>F</th><td>Fully Achieved</td><td>consistent convincing evidence; no obvious weaknesses; &gt;85–100%</td></tr>
    </table>
    <p>Percentages apply to practices only. A goal is rated from its practices by judgement, not by averaging.
    If a goal is rated <i>higher</i> than its lowest practice, an explicit rationale must be written (p.14–15).
    <b>Process area = lowest goal. Maturity level = lowest process area.</b> A level is achieved when all PAs in scope are L or F (p.15).</p>`,

  /* ------------------------------------------------------------------ */
  evidence: [
    /* ---------------- Room 1: K4 ---------------- */
    { id: "E1", room: 1, type: "Document", title: "Test Competence Center Charter v1.2",
      body: `<p><b>Pinecrest Health Tech — Test Competence Center (TCC) Charter v1.2</b><br>
      Approved and signed: Cem Çelik, CTO — 14 March 2025</p>
      <ul>
        <li><b>Model:</b> Test competence center + test guild. Testers work day-to-day inside the product squads and also belong to the TCC guild.</li>
        <li><b>Tasks:</b> own the standard test process and templates; define the test automation strategy; coach squads; run test process improvement.</li>
        <li><b>Reporting line:</b> TCC Manager (Selin Kaya) reports directly to the CTO.</li>
        <li><b>Staffing:</b> 3 FTE (manager, test architect, automation lead). Annual budget approved.</li>
      </ul>
      <p><i>Attachment:</i> TCC implementation status reports Q1–Q3 2026. 11 of 12 implementation actions closed; open action ("career path framework") has an owner and due date.</p>` },
    { id: "E2", room: 1, type: "Email", title: "Email — Head of Engineering",
      body: `<p><b>From:</b> Mert Aydın, Head of Engineering<br><b>To:</b> Assessment team<br><b>Date:</b> 2 Nov 2026</p>
      <p>"Honestly, I think we will fail Test Organization. We never built an independent test department —
      our testers sit inside the squads. Should we quickly create a separate test department before you start?"</p>` },
    { id: "E3", room: 1, type: "Interview note", title: "Interview — tester (T-2, Booking squad)",
      body: `<p><b>Interviewee code:</b> T-2 (tester, Booking squad). Names are not recorded.</p>
      <p>"I work in my squad every day. Every two weeks the TCC runs the guild meeting. The TCC gave us the test
      plan template and the automation guidelines, and the architect coached our squad last spring. When I proposed
      a new regression checklist, the TCC reviewed it and added it to the asset library."</p>` },
    { id: "E4", room: 1, type: "Record", title: "Training log — Risk-Based Testing course 2026",
      body: `<p><b>TrainingLog_2026.xlsx</b> (kept on the trainer's personal drive)</p>
      <table class="ev-table">
        <tr><th>Item</th><th>Value</th></tr>
        <tr><td>Course</td><td>Risk-Based Testing (Mar–Jun 2026), from the organizational training plan</td></tr>
        <tr><td>Testers targeted</td><td>16</td></tr>
        <tr><td>Attended</td><td>14</td></tr>
        <tr><td>Waived</td><td>2 — column says "waived", no reason given</td></tr>
        <tr><td>Exam results recorded</td><td>9 of 14 ("5 not uploaded yet")</td></tr>
        <tr><td>Course evaluation forms</td><td>14 collected, average 4.6 / 5</td></tr>
        <tr><td>Post-training assessment</td><td><i>(empty column)</i></td></tr>
        <tr><td>Shared with squad leads / skill matrix</td><td>No</td></tr>
      </table>` },
    { id: "E5", room: 1, type: "Slide", title: "Town-hall slide — Head of QA",
      body: `<div class="slide"><div class="slide-h">Quality in Q3 ⭐</div>
      <div class="slide-b">Training: <b>100% of testers trained!</b><br>Satisfaction 4.6 / 5 🎉</div></div>
      <p class="muted">Presented at the Q3 2026 town hall.</p>` },
    { id: "E6", room: 1, type: "Document", title: "Organizational Test Training Plan 2026",
      body: `<p>Owner: TCC. Reviewed with HR and squad leads, January 2026.</p>
      <ul><li>Q1–Q2: Risk-Based Testing (all testers)</li>
      <li>Q3: Exploratory testing charters (all testers + product owners)</li>
      <li>Q4: Performance testing basics (testers + backend developers) — <i>planned, not delivered yet</i></li></ul>
      <p>Data to collect: attendance, exam result, evaluation form, post-training check by squad lead after 6 weeks.</p>` },
    { id: "E7", room: 1, type: "Document", title: "Integrated Delivery Lifecycle (IDL) v2.0",
      body: `<p><b>Approved:</b> Head of Engineering and both Product Directors. Review log dated 12 Feb 2026, comments closed.</p>
      <ul>
        <li>Testers take part in every backlog refinement session.</li>
        <li>Definition of Ready: acceptance criteria are reviewed by a tester.</li>
        <li>Entry and exit criteria are defined for each stage (refinement → build → test → release).</li>
        <li>Tailoring: a squad that needs to deviate files a <b>waiver form</b>, approved by the TCC.</li>
      </ul>` },
    { id: "E8", room: 1, type: "Record", title: "Refinement attendance & waiver log (Jul–Oct 2026)",
      body: `<table class="ev-table">
        <tr><th>Squad</th><th>Tester present in refinement</th></tr>
        <tr><td>Booking</td><td>11 of 12 sessions</td></tr>
        <tr><td>Payments</td><td>12 of 12</td></tr>
        <tr><td>Mobile</td><td>11 of 12</td></tr>
        <tr><td>Clinic Admin</td><td>12 of 12</td></tr>
        <tr><td>Triage-AI</td><td>Tester joins after "code complete" in 5 of 6 sprints</td></tr>
      </table>
      <p>Waiver log: no waiver filed by Triage-AI.<br>
      TCC process-adherence check: last run January 2026. None since.</p>` },

    /* ---------------- Room 2: K5 ---------------- */
    { id: "E9", room: 2, type: "Document", title: "Non-functional product risk register v0.3",
      body: `<p><b>CareQueue — non-functional risks.</b> Author: Yiğit Yıldız (dev lead), 2 May 2026. Status: <i>draft, not reviewed</i>.</p>
      <table class="ev-table">
        <tr><th>Risk</th><th>Level</th><th>Note</th></tr>
        <tr><td>Security of patient data</td><td>High</td><td>health data, regulation</td></tr>
        <tr><td>Usability for elderly patients</td><td>Medium</td><td>—</td></tr>
        <tr><td>Performance under peak booking</td><td>Low</td><td>"cloud autoscaling handles it"</td></tr>
      </table>
      <p>No likelihood or impact columns. No link to requirements. Clinic operations and a performance specialist were not consulted.</p>` },
    { id: "E10", room: 2, type: "Incident report", title: "INC-2291 — \"Flu Monday\"",
      body: `<p><b>Date:</b> 13 Oct 2026, 09:00–09:47</p>
      <ul><li>Campaign SMS to 180,000 patients → 3,200 concurrent users.</li>
      <li>p95 response time 14.2 s; 22% of bookings failed for 47 minutes.</li>
      <li>Root cause: database connection pool limit and no rate limiting. Autoscaling added app servers, but the database was the bottleneck.</li></ul>` },
    { id: "E11", room: 2, type: "Document", title: "Test plan CareQueue R7 — non-functional section",
      body: `<ul>
        <li><b>Security:</b> static analysis (SAST) in the CI pipeline; yearly external penetration test. Exit criterion: zero open critical/high vulnerabilities.</li>
        <li><b>Performance:</b> "smoke load test with 50 virtual users before release". Exit criteria: <i>none defined</i>.</li>
        <li><b>Usability:</b> not in scope (no reason given).</li>
      </ul>` },
    { id: "E12", room: 2, type: "Document", title: "Peer review procedure v1.4 (Confluence)",
      body: `<ul>
        <li>Every pull request needs at least one approving code review.</li>
        <li>User stories are reviewed in backlog refinement with an INVEST checklist; testers check testability.</li>
        <li>Review type and depth are chosen per story risk class (from the product risk register). Where a review covers a risk, the dynamic test approach is adjusted.</li>
        <li>Steps: planning, preparation, meeting, rework, follow-up. Issue log template provided.</li>
      </ul>` },
    { id: "E13", room: 2, type: "Metric", title: "Review dashboard Q3 2026",
      body: `<ul><li>1,240 merged pull requests — <b>96%</b> approved by ≥ 1 reviewer; median review time 4 h.</li>
      <li>58 user stories reviewed in refinement.</li>
      <li>20 testability defects logged by testers.</li></ul>` },
    { id: "E14", room: 2, type: "Record", title: "Review issue log extract",
      body: `<p><b>CQ-412 "Booking API rate limit"</b> — tester comment, 2 Sep 2026:<br>
      "Acceptance criterion 'system must handle peak load' is not testable. What load? What response time?"<br>
      Status: <b>Open</b>, no owner. Story moved to <b>Done</b> on 9 Sep 2026.</p>
      <p>Summary of the 20 testability defects in Q3: 14 resolved, <b>6 open with no owner</b> (including CQ-412).</p>` },

    /* ---------------- Room 3: K6 ---------------- */
    { id: "E15", room: 3, type: "Email", title: "Assessment request — CTO",
      body: `<p><b>From:</b> Cem Çelik, CTO (Assessment Sponsor)</p>
      <p>"We need a public TMMi Level 3 certificate before the hospital tender in February 2027.
      Our Level 2 certificate is from November 2025. Please plan the assessment. Selin Kaya will organize interviews."</p>` },
    { id: "E16", room: 3, type: "Fact sheet", title: "Organizational unit facts",
      body: `<table class="ev-table">
        <tr><th>Factor</th><th>Value</th></tr>
        <tr><td>Domains</td><td>2 (Patient apps, Clinic back-office)</td></tr>
        <tr><td>Development methods</td><td>2 (Scrum, Kanban)</td></tr>
        <tr><td>Project sizes</td><td>2 (Small, Medium)</td></tr>
        <tr><td>Projects delivered in last 12 months</td><td>18</td></tr>
        <tr><td>Locations</td><td>1</td></tr>
      </table>` },
    { id: "E17", room: 3, type: "Interview note", title: "Interview — Head of QA (Q-1)",
      body: `<p><b>Interviewee code:</b> Q-1.</p>
      <p>"All our testers are trained and every squad follows the lifecycle. You can write that down — I am the Head of QA."</p>` }
  ],

  /* ------------------------------------------------------------------ */
  /* Rooms and tasks. Scoring: single 2, rating exact 2 / adjacent 1,
     match 1 per item, multi proportional (max 2), number 2, budget by value. */
  rooms: [
    { id: 1, code: "K4", title: "Room 1 — Organization and test process infrastructure",
      intro: `<p>Level 3 builds an organization-wide way of testing. In this room you look at three process areas:
      <b>Test Organization</b> (who owns test competence), <b>Test Training Program</b> (how people learn) and
      <b>Test Process and Integration</b> (one standard process, integrated with the lifecycle and actually deployed).</p>` },
    { id: 2, code: "K5", title: "Room 2 — Reviews and non-functional testing",
      intro: `<p>Level 3 also means <b>early defect detection</b> and testing <b>how</b> the product works, not only <b>what</b> it does.
      In this room you look at <b>Non-Functional Testing</b> and <b>Peer Reviews</b> — and you find out why Flu Monday happened.</p>` },
    { id: 3, code: "K6", title: "Room 3 — Assessment and improvement (TAMAR)",
      intro: `<p>Now you work like an assessor. You plan a formal assessment, check if evidence is good enough,
      roll up the ratings into a maturity level and choose improvements within a budget.
      All rules come from <b>TAMAR Release 1.3</b>.</p>` }
  ],

  tasks: [
    /* ================= T1 ================= */
    { id: "T1", room: 1, owner: "Member A",
      title: "Does Pinecrest have a test organization?",
      outcomes: ["LO1", "LO3"],
      tmmi: { pa: "3.1 Test Organization", goal: "G1 Establish a Test Organization", practices: "P1.1, P1.2, P1.3", pages: "73–75" },
      evidence: ["E1", "E2", "E3"],
      brief: `Read <b>E1</b>, <b>E2</b> and <b>E3</b>. The Head of Engineering thinks Pinecrest will fail Test Organization. Rate the goal <b>"Establish a Test Organization"</b> and choose the best reason.`,
      parts: [
        { type: "rating", id: "t1r", label: 'Test Organization, Goal 1: "Establish a Test Organization"', desc: "Is there a group that owns testing skills, and does it really work?", correct: "F", partial: ["L"],
          misOn: { N: "M1" },
          explain: "F — the test organization is defined (P1.1), committed by senior management (P1.2) and implemented with status reports (P1.3)." },
        { type: "single", id: "t1w", prompt: "Which reason fits your rating best?",
          options: [
            { id: "a", text: "TMMi Level 3 requires an independent test department. Pinecrest has none, so G1 is Not Achieved.", mis: "M1" },
            { id: "b", text: "The charter exists, but testers report to their squads, so the test organization is not real." , mis: "M1"},
            { id: "c", text: "A test competence center with a guild is an accepted model. It is defined, signed by the CTO and implemented (status reports, guild meetings, coaching)." },
            { id: "d", text: "The charter is fine, but Pinecrest should still build a separate test department to be safe." , mis: "M1"}
          ], correct: "c",
          explain: "TMMi says this process area is often misunderstood: an independent test department is only one option. A test competence center or guild is also compliant." }
      ],
      why: `<p>TMMi warns that many people misread Test Organization as "you need an independent test department".
      That is only one option. A <b>test competence center</b> or a <b>test guild</b> also complies, and in Agile it is often preferred.
      Testers can sit in squads every day and still belong to the test organization (p.73).</p>
      <p>The evidence covers all three practices of G1: the charter defines type, tasks, reporting line and staffing (<b>P1.1</b>, p.74–75);
      the CTO signed it and approved a budget (<b>P1.2</b>, p.75); status reports and the guild show it is working (<b>P1.3</b>, p.75).
      E3 corroborates E1 from a different role. One open action with an owner is a trivial weakness, so <b>F</b> is the best rating.</p>`,
      refs: ["TMMi v2.0 p.73 — Introductory notes: 'often misunderstood … independent test group … other organizational models … test competence center'",
             "TMMi v2.0 p.74–75 — G1, P1.1 (types incl. test competence center, test guild), P1.2, P1.3"]
    },

    /* ================= T2 ================= */
    { id: "T2", room: 1, owner: "Member A",
      title: "\"100% trained\" — is training really provided?",
      outcomes: ["LO2", "LO3"],
      tmmi: { pa: "3.2 Test Training Program", goal: "G2 Provide Test Training", practices: "P2.1, P2.2, P2.3", pages: "85–86" },
      evidence: ["E4", "E5", "E6"],
      brief: `Read <b>E4</b>, <b>E5</b> and <b>E6</b>. Rate each practice of the goal <b>"Provide Test Training"</b>, then rate the goal as a whole.`,
      parts: [
        { type: "rating", id: "t2p1", label: "P2.1 Deliver test training", correct: "F", partial: ["L"],
          explain: "F — the course was delivered as planned to the selected people; evaluation forms were gathered; waivers are allowed (p.85)." },
        { type: "rating", id: "t2p2", label: "P2.2 Establish test training records", correct: "P", partial: ["L"],
          misOn: { F: "M2" },
          explain: "P — attendance is recorded, but exam results are missing for 5 people, waivers have no rationale, and records are on a personal drive, not available for assignments (p.86, subpractices 2, 3, 5)." },
        { type: "rating", id: "t2p3", label: "P2.3 Assess test training effectiveness", correct: "P", partial: ["N"],
          misOn: { F: "M2", L: "M2" },
          explain: "P — only satisfaction forms and some exams exist. The planned post-training check is empty and the program's effectiveness is never assessed (p.86)." },
        { type: "rating", id: "t2g", label: 'Test Training Program, Goal 2: "Provide Test Training" (overall rating)', desc: "Taking the three practices together, is training really provided?", correct: "P", partial: ["L"],
          misOn: { F: "M2" },
          explain: "P — one practice is strong, two have significant weaknesses. Most supporting practices are P, so the goal is Partially Achieved (TAMAR p.14)." }
      ],
      why: `<p>Delivering a course is only one of three practices. G2 also needs <b>records</b> (who attended, exam results,
      waivers <i>with rationale</i>, available to the people who make assignments — p.86) and an <b>assessment of effectiveness</b>
      (did the training improve people's work? is the program effective? — p.86).</p>
      <p>The slide in E5 says "100% trained", but the records say 14 of 16 attended and 2 were waived without a reason.
      A satisfaction score of 4.6 says people liked the course, not that it worked. The plan in E6 even promised a post-training
      check after 6 weeks — that column is empty.</p>
      <p>TAMAR: a goal is <b>P</b> when its supporting practices show significant weaknesses, typically mostly P or L (p.14).
      Here: F, P, P → <b>P</b>.</p>`,
      refs: ["TMMi v2.0 p.85 — G2, P2.1 Deliver test training (waivers allowed)",
             "TMMi v2.0 p.86 — P2.2 records: exam results, waivers incl. rationale, make records available (skill matrix)",
             "TMMi v2.0 p.86 — P2.3 Assess test training effectiveness: course and program level",
             "TAMAR R1.3 p.14 — 3.4.2.3.2 goal rated P"]
    },

    /* ================= T3 ================= */
    { id: "T3", room: 1, owner: "Member A",
      title: "A great lifecycle document — but is it used?",
      outcomes: ["LO2", "LO1"],
      tmmi: { pa: "3.3 Test Process and Integration", goal: "G2 Integrate … with the Development Lifecycle Model; G3 Deploy …", practices: "P1.3, P2.1, P2.2, P3.2, P3.3", pages: "90–93" },
      evidence: ["E7", "E8"],
      brief: `Read <b>E7</b> and <b>E8</b>. Match each finding to the TPI goal and practice it is evidence for. Then decide where the weakness is.`,
      parts: [
        { type: "match", id: "t3m", prompt: "Match each finding to a practice",
          items: [
            { id: "f1", text: "IDL v2.0 says testers join backlog refinement and defines entry/exit criteria per stage." },
            { id: "f2", text: "The IDL review log is signed by the Head of Engineering and both Product Directors." },
            { id: "f3", text: "The IDL has a tailoring rule: deviations need a waiver form approved by the TCC." },
            { id: "f4", text: "Triage-AI's late tester involvement went unnoticed for 5 sprints." },
            { id: "f5", text: "The last TCC process-adherence check was in January 2026." }
          ],
          targets: [
            { id: "g1p13", text: "G1 · P1.3 Develop and use tailoring criteria and guidelines (p.89–90)" },
            { id: "g2p21", text: "G2 · P2.1 Develop an integrated lifecycle model (p.91)" },
            { id: "g2p22", text: "G2 · P2.2 Review integrated lifecycle model and obtain commitments (p.91)" },
            { id: "g3p32", text: "G3 · P3.2 Monitor deployment (p.92–93)" },
            { id: "g3p33", text: "G3 · P3.3 Evaluate process adherence (p.93)" }
          ],
          correct: { f1: "g2p21", f2: "g2p22", f3: "g1p13", f4: "g3p32", f5: "g3p33" },
          explain: "f1→P2.1, f2→P2.2, f3→P1.3, f4→P3.2, f5→P3.3." },
        { type: "single", id: "t3w", prompt: "Where is the weakness?",
          options: [
            { id: "a", text: "G2 is Not Achieved, because one squad ignores the lifecycle model.", mis: "M3" },
            { id: "b", text: "G2 is well supported (model defined and committed). The weakness is in G3: deployment is not monitored and adherence is not evaluated." },
            { id: "c", text: "G2 and G3 are both Fully Achieved, because the lifecycle document is approved.", mis: "M3" },
            { id: "d", text: "No weakness — lifecycle integration is a Level 2 topic, so it is out of scope." }
          ], correct: "b",
          explain: "Having and committing to the model is G2. Making sure squads actually use it is G3." }
      ],
      why: `<p>TPI separates three things. <b>G1</b> builds the standard process and assets, including tailoring rules and waivers (P1.3, p.89–90).
      <b>G2</b> integrates testing into the lifecycle and gets commitment (P2.1, P2.2, p.91). <b>G3</b> deploys it and checks
      that people really use it: monitor deployment, including the use of tailoring to justify deviations (P3.2, p.92–93), and evaluate process adherence (P3.3, p.93).</p>
      <p>An approved document is evidence for G2, not for G3. One of five squads deviates without a waiver and nobody noticed,
      because the adherence check has not run since January. So the finding belongs to <b>G3</b>. It is a weakness in
      distribution (1 of 5 squads), so Buse later rates TPI G3 as <b>L</b>, not N.</p>`,
      refs: ["TMMi v2.0 p.89–90 — G1, P1.3 tailoring criteria and waiver procedures",
             "TMMi v2.0 p.91 — G2, P2.1 integrated lifecycle model, P2.2 review and commitments",
             "TMMi v2.0 p.92–93 — G3, P3.2 monitor deployment (incl. use of tailoring), P3.3 evaluate process adherence"]
    },

    /* ================= T4 ================= */
    { id: "T4", room: 2, owner: "Member B",
      title: "Why did Flu Monday happen?",
      outcomes: ["LO2", "LO3"],
      tmmi: { pa: "3.4 Non-Functional Testing", goal: "G1 Perform a Non-functional Product Risk Assessment; G2 Establish a Non-functional Test Approach", practices: "P1.1, P1.2, P2.2, P2.3", pages: "96–98" },
      evidence: ["E9", "E10", "E11"],
      brief: `Read <b>E9</b>, <b>E10</b> and <b>E11</b>. Select the practices that show a real weakness. Then rate the first two goals of Non-Functional Testing (risk assessment, and test approach).`,
      parts: [
        { type: "multi", id: "t4m", prompt: "Which practices show a weakness? (select all that apply)",
          options: [
            { id: "p11", text: "P1.1 Identify non-functional product risks" },
            { id: "p12", text: "P1.2 Analyze non-functional product risks (likelihood, impact, priority, stakeholder agreement)" },
            { id: "p22", text: "P2.2 Define the non-functional test approach" },
            { id: "p23", text: "P2.3 Define non-functional exit criteria" },
            { id: "p52", text: "P5.2 Report non-functional test incidents" }
          ],
          correct: ["p12", "p22", "p23"],
          misIfMissing: { p12: "M4" },
          explain: "P1.2, P2.2 and P2.3. The risk was identified (P1.1 is in place) but badly analyzed; the approach and exit criteria do not cover peak load. INC-2291 is a production incident, not evidence against P5.2." },
        { type: "rating", id: "t4g1", label: 'Non-Functional Testing, Goal 1: "Assess non-functional product risks"', desc: "Did they find the risks (speed, security, usability) and judge properly how serious they are?", correct: "P", partial: ["L"],
          misOn: { F: "M4" },
          explain: "P — risks are listed (P1.1 largely), but not analyzed for likelihood and impact, not traced to requirements and not agreed with stakeholders (P1.2 weak)." },
        { type: "rating", id: "t4g2", label: 'Non-Functional Testing, Goal 2: "Establish a non-functional test approach"', desc: "Did they decide how to test those risks and when the testing is good enough?", correct: "P", partial: ["L", "N"],
          explain: "P — security has a good approach and exit criterion, but performance has only a 50-user smoke test and no exit criteria." }
      ],
      why: `<p>Performance <i>was</i> on the risk list, so identification happened (P1.1, p.96). The failure is in <b>analysis</b> (P1.2, p.97):
      one developer rated it "Low" because of the cloud, with no likelihood or impact, no link to requirements and no review with stakeholders such as clinic
      operations or a performance specialist. The register is still a draft.</p>
      <p>Because the risk was rated low, the <b>approach</b> (P2.2, p.97–98) only has a 50-user smoke test, while real peaks are 3,200 users.
      TMMi lists load, stress and volume testing for performance efficiency. And there are <b>no performance exit criteria</b> (P2.3, p.98),
      for example mean response time. Security, on the other hand, is handled well — so both goals are <b>P</b>, not N.</p>`,
      refs: ["TMMi v2.0 p.96 — G1, P1.1 identify non-functional risks (stakeholders, specialists)",
             "TMMi v2.0 p.97 — P1.2 analyze: likelihood/impact, categorize, prioritize, traceability, agreement with stakeholders",
             "TMMi v2.0 p.97–98 — G2, P2.2 techniques (load, stress, volume), P2.3 exit criteria (e.g., mean response time)"]
    },

    /* ================= T5 ================= */
    { id: "T5", room: 2, owner: "Member B",
      title: "96% of pull requests reviewed — job done?",
      outcomes: ["LO2", "LO3"],
      tmmi: { pa: "3.5 Peer Reviews", goal: "G1 Establish a Peer Review Approach; G2 Perform Peer Reviews", practices: "P1.1, P1.2, P2.1, P2.2, P2.3", pages: "104–106" },
      evidence: ["E12", "E13", "E14"],
      brief: `Read <b>E12</b>, <b>E13</b> and <b>E14</b>. Rate the two goals of Peer Reviews (having a review approach, and performing reviews), then pick the strongest finding.`,
      parts: [
        { type: "rating", id: "t5g1", label: 'Peer Reviews, Goal 1: "Establish a peer review approach"', desc: "Have they decided and written down how reviews are done?", correct: "F", partial: ["L"],
          explain: "F — procedures, checklists, steps, risk-based selection of work products and review types, and coordination with the dynamic test approach are all in place." },
        { type: "rating", id: "t5g2", label: 'Peer Reviews, Goal 2: "Perform peer reviews"', desc: "Do reviews really happen, and are the problems they find fixed?", correct: "P", partial: ["L"],
          misOn: { F: "M5" },
          explain: "P — reviews are done (P2.1) and testers review the test basis (P2.2), but issues are not resolved (P2.3). The unresolved CQ-412 led straight to Flu Monday, so the weakness hits the intent of the goal." },
        { type: "single", id: "t5w", prompt: "Which finding is strongest for the report?",
          options: [
            { id: "a", text: "Strength: 96% of pull requests are approved, so peer reviews are fully institutionalized.", mis: "M5" },
            { id: "b", text: "Weakness: issues found in reviews are not resolved before work moves on (6 of 20 testability defects open; CQ-412 closed as Done with an open issue)." },
            { id: "c", text: "Weakness: there is no peer review procedure." },
            { id: "d", text: "Weakness: testers do not review user stories." }
          ], correct: "b",
          explain: "Finding issues is only half of G2. P2.3 requires resolving them and verifying that all issues and action items are addressed." }
      ],
      why: `<p>G1 is strong: E12 has procedures and supporting materials (P1.1, p.104), selection of work products and review type by risk, and coordination
      with the dynamic test approach (P1.2, p.104–105).</p>
      <p>For G2, reviews happen (P2.1, p.105) and testers do review user stories for testability — they even found the exact problem (P2.2, p.105–106).
      But <b>P2.3 "Resolve issues identified in peer reviews"</b> (p.106) is weak: 30% of testability defects are open with no owner, and CQ-412 was closed
      while its issue was open. The purpose of peer reviews is to <i>identify and resolve</i> defects early (p.103).</p>
      <p>Practices F, F, P could look like "L". But TAMAR allows L only if weaknesses have <b>no significant negative impact on the intent of the goal</b> (p.14).
      Here the unresolved issue caused a production outage, so the assessors judge it significant → <b>P</b>. This is judgement, not maths (TAMAR p.34).</p>`,
      refs: ["TMMi v2.0 p.103 — Purpose: identify and resolve defects early",
             "TMMi v2.0 p.104–105 — G1, P1.1, P1.2 (risk-based selection; coordinate with dynamic test approach)",
             "TMMi v2.0 p.105–106 — G2, P2.1, P2.2, P2.3 resolve issues and verify all are addressed",
             "TAMAR R1.3 p.14 — L requires 'no significant negative impact on the intent of the goal'; p.34 — 'not a mathematical exercise'"]
    },

    /* ================= T6 ================= */
    { id: "T6", room: 3, owner: "Member C",
      title: "Plan the assessment",
      outcomes: ["LO4"],
      tmmi: { pa: "TAMAR — Planning & Annex 1", goal: "Assessment type, team, evidence, scope, sample size", practices: "2.1.1, 2.2.2.2, 2.2.3, 3.2, Annex 1", pages: "6–11, 25–26" },
      evidence: ["E15", "E16"],
      brief: `Read <b>E15</b> and <b>E16</b>. Answer the five planning questions.`,
      parts: [
        { type: "single", id: "t6a", prompt: "1. Which type of assessment?",
          options: [
            { id: "a", text: "Informal — it is faster and cheaper, and still gives a maturity level.", mis: "M6" },
            { id: "b", text: "Formal — only a formal assessment can give a maturity rating against TMMi." }
          ], correct: "b",
          explain: "The sponsor needs a public certificate. Only a formal assessment gives a maturity rating (TAMAR p.6–7)." },
        { type: "single", id: "t6b", prompt: "2. Minimum assessment team?",
          options: [
            { id: "a", text: "One experienced assessor", mis: "M6" },
            { id: "b", text: "An accredited Lead Assessor alone" },
            { id: "c", text: "An accredited Lead Assessor + at least one other accredited assessor" },
            { id: "d", text: "Three people from Pinecrest's own QA team" }
          ], correct: "c",
          explain: "Formal: accredited Lead Assessor plus at least one other accredited assessor; team size at least 2 (TAMAR p.7–8)." },
        { type: "single", id: "t6c", prompt: "3. Which evidence is mandatory?",
          options: [
            { id: "a", text: "An online questionnaire sent to all testers", mis: "M6" },
            { id: "b", text: "Documents only" },
            { id: "c", text: "Staff interviews, corroborated by documents" },
            { id: "d", text: "A customer survey" }
          ], correct: "c",
          explain: "Formal assessments must collect staff interviews and corroborate them with documents. Other evidence can be added (TAMAR p.7–8, p.13)." },
        { type: "number", id: "t6d", prompt: "4. Minimum number of projects in the sample? (use the formula in Buse's briefing and the facts in E16)",
          correct: 7, tolerance: 0,
          explain: "max(2, domains + methods + sizes + log10(projects)) = max(2, 2 + 2 + 2 + log10(18)) = 6 + 1.26 = 7.26 → 7 (TAMAR p.26)." },
        { type: "single", id: "t6e", prompt: "5. Which process areas are in scope?",
          options: [
            { id: "a", text: "Only the five Level 3 process areas — Level 2 is already certified." },
            { id: "b", text: "The Level 2 and Level 3 process areas — Level 3 needs Level 2, and the assessor must show Level 2 is still satisfied." }
          ], correct: "b",
          explain: "Higher levels contain lower levels. When moving up a level, previously assessed PAs must be taken into account (TAMAR p.8)." }
      ],
      why: `<p>The purpose decides everything (TAMAR p.10, 3.2.2.2). A public certificate needs a <b>formal</b> assessment, because an informal one
      "will not result in a formal maturity rating" (p.6). A formal assessment needs an <b>accredited Lead Assessor and at least one other accredited
      assessor</b> (p.8, 2.2.3.2) and <b>staff interviews corroborated by documents</b> (p.8, 2.2.3.5.1).</p>
      <p>Sample size (Annex 1, p.26): the greater of 2 or [domains + development methods + project sizes + log10(number of projects)].
      2 + 2 + 2 + log10(18) = 7.26, normal rounding → <b>7 projects</b>.</p>
      <p>Scope: "to obtain a Level 3 achievement, all Level 2 practices and goals must also be fulfilled" (p.8, 2.2.2.2), and when moving to the next level the
      Lead Assessor must show earlier PAs are still satisfied (p.8, 2.2.3.7.4). So all <b>11</b> PAs of Levels 2 and 3 are in scope.</p>`,
      refs: ["TAMAR R1.3 p.6 — 1.3.1.1 formal vs informal", "TAMAR R1.3 p.7 — Tables 1 and 2",
             "TAMAR R1.3 p.8 — 2.2.2.2, 2.2.3.2, 2.2.3.5, 2.2.3.7.4", "TAMAR R1.3 p.10–11 — 3.2 plan inputs",
             "TAMAR R1.3 p.26 — Annex 1 sample size formula"]
    },

    /* ================= T7 ================= */
    { id: "T7", room: 3, owner: "Member C",
      title: "Is this evidence good enough?",
      outcomes: ["LO4", "LO3"],
      tmmi: { pa: "TAMAR — Data management", goal: "Data collection and validation", practices: "3.3.1, 3.3.2, 2.2.3.7", pages: "8, 12–13" },
      evidence: ["E17", "E4", "E5", "E8", "E3"],
      brief: `You are collecting data for TTP and TPI. Sort each item into the right category.`,
      parts: [
        { type: "match", id: "t7m", prompt: "Sort the evidence",
          items: [
            { id: "i1", text: "Q-1's interview: \"All testers are trained and every squad follows the lifecycle.\" (E17)" },
            { id: "i2", text: "Training log (E4), and tester T-2 confirms in interview that she took the course and the exam." },
            { id: "i3", text: "Town-hall slide: \"100% of testers trained!\" (E5)" },
            { id: "i4", text: "Refinement attendance log (E8), confirmed by two squad testers in interviews." },
            { id: "i5", text: "A draft finding: \"Beyza Demir from Triage-AI said her manager skips refinement.\" — to copy into the final report." }
          ],
          targets: [
            { id: "use", text: "Use — objective and corroborated" },
            { id: "check", text: "Do not rely on it yet — uncorroborated or conflicts with other data" },
            { id: "fix", text: "Not acceptable as written — breaks confidentiality (must be non-attributable)" }
          ],
          correct: { i1: "check", i2: "use", i3: "check", i4: "use", i5: "fix" },
          misOn: { i1: { use: "M7" }, i3: { use: "M7" } },
          explain: "i1 and i3 conflict with E4 and E8; i2 and i4 are corroborated across sources; i5 names a person." }
      ],
      why: `<p>TAMAR wants <b>objective evidence</b> that is <b>consistent with the other sources</b> (p.13, 3.3.2.1 and 3.3.2.3). In a formal assessment,
      interviews must be corroborated by documents (p.8). The Head of QA's claim and the town-hall slide are not just uncorroborated —
      they <b>conflict</b> with the training log (2 waived) and the attendance log (Triage-AI). A senior title does not make a claim true.</p>
      <p>Records confirmed by interviews with other roles are good evidence (p.8, 2.2.3.6).</p>
      <p>All data must be collected so that sources are <b>confidential</b> and <b>non-attributable to any individual</b> (p.12–13, 3.3.1.1).
      The finding can stay, but without the name: "In one squad, testers are not involved in refinement."</p>`,
      refs: ["TAMAR R1.3 p.8 — 2.2.3.5.1 interviews corroborated by documents; 2.2.3.6 different roles",
             "TAMAR R1.3 p.12–13 — 3.3.1.1 confidential and non-attributable",
             "TAMAR R1.3 p.13 — 3.3.2 objective evidence, consistent with other sources"]
    },

    /* ================= T8 ================= */
    { id: "T8", room: 3, owner: "Member C",
      title: "Decide the maturity level",
      outcomes: ["LO4"],
      tmmi: { pa: "TAMAR — Rating", goal: "Process area and maturity level rating", practices: "3.4.3.4, 3.4.3.5, Annex 2", pages: "15, 28–30" },
      evidence: [],
      brief: `Buse's team has agreed all goal ratings (your earlier answers are in here). Roll them up.<div class="board">
        <table class="ev-table">
          <tr><th colspan="2">Level 2 (re-confirmed)</th></tr>
          <tr><td>2.1 TPS · 2.3 TMC · 2.4 TDE · 2.5 TEV</td><td>F</td></tr>
          <tr><td>2.2 TPL · 2.6 IH</td><td>L</td></tr>
          <tr><th colspan="2">Level 3 goal ratings</th></tr>
          <tr><td>TO</td><td>G1 F · G2 L · G3 L · G4 F</td></tr>
          <tr><td>TTP</td><td>G1 L · G2 P</td></tr>
          <tr><td>TPI</td><td>G1 F · G2 F · G3 L</td></tr>
          <tr><td>NFT</td><td>G1 P · G2 P · G3 L · G4 L · G5 F</td></tr>
          <tr><td>PR</td><td>G1 F · G2 P</td></tr>
        </table></div>`,
      parts: [
        { type: "rating", id: "t8to", label: "PA rating — TO", correct: "L", partial: [], explain: "Lowest goal is L → L." },
        { type: "rating", id: "t8tpi", label: "PA rating — TPI", correct: "L", partial: [], misOn: { F: "M8" }, explain: "Lowest goal is L (G3) → L." },
        { type: "rating", id: "t8nft", label: "PA rating — NFT", correct: "P", partial: [], misOn: { L: "M8", F: "M8" }, explain: "Lowest goals are P → P, even though G3–G5 are L or F." },
        { type: "rating", id: "t8ml2", label: "Maturity Level 2 rating", correct: "L", partial: [], explain: "Lowest Level 2 PA is L → L. Level 2 is achieved." },
        { type: "single", id: "t8c", prompt: "What is Pinecrest's TMMi maturity level?",
          options: [
            { id: "a", text: "Level 3 — most Level 3 process areas are L or F, so on average it is Largely Achieved.", mis: "M8" },
            { id: "b", text: "Level 3 with exceptions — the P ratings can be listed as exceptions.", mis: "M8" },
            { id: "c", text: "Level 2 — Level 3 is rated P because TTP, NFT and PR are P. A level needs all PAs in scope at L or F." },
            { id: "d", text: "Level 1 — any P rating anywhere drops the organization to Level 1." }
          ], correct: "c",
          explain: "ML3 = lowest Level 3 PA = P → not achieved. ML2 = L → achieved. Pinecrest stays at Level 2." }
      ],
      why: `<p>TAMAR: "The rating for each Process Area shall be equivalent to the <b>lowest rating</b> of the Goals" and "the rating for each Maturity Level
      shall be equivalent to the lowest rating of the Process Areas" (p.15, 3.4.3.4–3.4.3.5). Annex 2 calls this "only as strong as the weakest link" (p.28–29).</p>
      <p>Level 3 PAs: TO L, TTP P, TPI L, NFT P, PR P → <b>ML3 = P, not achieved</b>. Level 2 PAs are all L or F → <b>ML2 = L, achieved</b>.
      "With exceptions" is only for a process area rated <i>Not Applicable</i> (Annex 1, p.27) — not for weak ratings.</p>`,
      refs: ["TAMAR R1.3 p.15 — 3.4.3.4, 3.4.3.5 lowest rating; level achieved if all PAs L or F",
             "TAMAR R1.3 p.27 — 'attained with Exceptions' only for NA",
             "TAMAR R1.3 p.28–30 — Annex 2 examples"]
    },

    /* ================= T9 ================= */
    { id: "T9", room: 3, owner: "Member C",
      title: "Recommend improvements (budget: 12 points)",
      outcomes: ["LO5"],
      tmmi: { pa: "3.1 Test Organization G4 + TAMAR reporting", goal: "Identify and prioritize test process improvements", practices: "TO P4.3; TAMAR 3.5 / Annex 4.5", pages: "14–16, 79 (TMMi); 35 (TAMAR)" },
      evidence: [],
      brief: `The sponsor still wants Level 3 by February 2027. You have <b>12 improvement points</b>. Choose the actions you recommend. You cannot go over budget.`,
      parts: [
        { type: "budget", id: "t9b", budget: 12,
          cards: [
            { id: "A", cost: 3, value: 3, title: "Non-functional risk workshop",
              desc: "Workshop with clinic operations and a performance specialist; add likelihood/impact, link to requirements, sign-off.",
              fb: "High value — fixes NFT G1 (P1.2), which is rated P." },
            { id: "B", cost: 4, value: 3, title: "Real peak-load testing + exit criteria",
              desc: "Load/stress test at a realistic peak (3,500 users) in CI; exit criterion e.g. p95 < 2 s.",
              fb: "High value — fixes NFT G2 (P2.2, P2.3), which is rated P, and the cause of Flu Monday." },
            { id: "C", cost: 2, value: 3, title: "Resolve review issues before Done",
              desc: "Definition of Done: no story is Done with an open testability defect; weekly triage of the review issue list.",
              fb: "High value — fixes PR G2 (P2.3), which is rated P." },
            { id: "D", cost: 2, value: 3, title: "Training effectiveness and records",
              desc: "Post-training check after 6 weeks; shared skill matrix; waiver rationale recorded.",
              fb: "High value — fixes TTP G2 (P2.2, P2.3), which is rated P." },
            { id: "E", cost: 2, value: 1, title: "Restart TCC adherence checks",
              desc: "Quarterly process-adherence checks in all squads, including Triage-AI.",
              fb: "Useful (TPI G3 is L), but L already passes. Good to do after the P goals." },
            { id: "F", cost: 8, value: 0, title: "Create an independent test department",
              desc: "Move all testers into a new department of 8 people.", mis: "M1",
              fb: "No value for the rating — TO G1 is already F. An independent department is not required (TMMi p.73)." },
            { id: "G", cost: 5, value: 0, title: "Buy an AI test-generation tool",
              desc: "Licence and rollout of a new tool.",
              fb: "Not linked to any weak goal. Tools do not fix missing risk analysis or unresolved issues." },
            { id: "H", cost: 4, value: 0, title: "Level 4 test measurement dashboard",
              desc: "Build a quantitative measurement program now.",
              fb: "Level 4 work. TMMi is staged; skipping levels is usually counter-productive (TMMi p.16)." },
            { id: "I", cost: 6, value: 1, title: "ISTQB Advanced for all 16 testers",
              desc: "External certification program.",
              fb: "Some training value, but expensive and does not fix the missing effectiveness check (TTP P2.3)." }
          ],
          best: ["A", "B", "C", "D"], maxValue: 12,
          explain: "Best set: A + B + C + D = 11 points. Every P-rated goal is addressed. E is the next priority if more budget appears." }
      ],
      why: `<p>Maturity level = weakest process area. Level 3 is blocked only by the <b>P-rated goals</b>: TTP G2, NFT G1, NFT G2 and PR G2.
      Raising them to at least L is the shortest path to the business goal (the tender).</p>
      <p>TMMi lists factors for prioritizing improvements (TO P4.3, p.79): alignment with business goals, the staged priorities of the model,
      clear business benefit, cost and effort, and risk mitigation. Option H skips a level; option F is based on a misconception;
      option G is a tool without a process problem to solve. The TAMAR case study also ends with recommendations to address the weaknesses (p.35).
      Next, the improvements follow IDEAL: establish a plan, act (pilot, train, deploy), learn (TMMi p.14–15).</p>`,
      refs: ["TMMi v2.0 p.79 — TO P4.3 prioritization factors",
             "TMMi v2.0 p.14–15 — IDEAL improvement cycle", "TMMi v2.0 p.16 — skipping levels is counter-productive",
             "TAMAR R1.3 p.35 — report includes recommendations to address weaknesses"]
    }
  ],

  /* ------------------------------------------------------------------ */
  misconceptions: [
    { id: "M1", task: "T1, T9",
      belief: "TMMi Level 3 requires an independent test department.",
      truth: "An independent test group is only one option. A test competence center or test guild also complies, and testers can work inside agile squads.",
      ref: "TMMi v2.0 p.73 (introductory notes), p.74–75 (P1.1 types)" },
    { id: "M2", task: "T2",
      belief: "If (almost) everyone attended the training and liked it, the training goal is fully achieved.",
      truth: "Provide Test Training also needs complete records (incl. waiver rationale, available for assignments) and an assessment of training effectiveness.",
      ref: "TMMi v2.0 p.86 (P2.2, P2.3)" },
    { id: "M3", task: "T3",
      belief: "An approved process document proves the process is deployed and followed.",
      truth: "Defining and committing to the lifecycle (G2) is different from deploying it, monitoring it and checking adherence (G3).",
      ref: "TMMi v2.0 p.91–93 (TPI G2, G3)" },
    { id: "M4", task: "T4",
      belief: "The risk is on the risk list, so the non-functional risk assessment is done (and the cloud makes performance risk low).",
      truth: "Risks must be analyzed for likelihood and impact, prioritized, traced to requirements and agreed with stakeholders. A one-person guess is not an analysis.",
      ref: "TMMi v2.0 p.97 (NFT P1.2)" },
    { id: "M5", task: "T5",
      belief: "A high number of reviews (96% of pull requests approved) means peer reviews are fully achieved.",
      truth: "Peer reviews must identify AND resolve issues. Activity counts do not show that issues are resolved.",
      ref: "TMMi v2.0 p.103, p.106 (PR P2.3)" },
    { id: "M6", task: "T6",
      belief: "A quick informal check (one assessor, one type of evidence) can give a maturity level.",
      truth: "Only a formal assessment gives a maturity rating. It needs an accredited Lead Assessor plus another accredited assessor, and interviews corroborated by documents.",
      ref: "TAMAR R1.3 p.6–9" },
    { id: "M7", task: "T7",
      belief: "A statement from a senior manager is enough evidence.",
      truth: "Evidence must be objective and consistent with other sources. A claim that conflicts with records cannot be used.",
      ref: "TAMAR R1.3 p.8, p.13 (3.3.2)" },
    { id: "M8", task: "T8",
      belief: "Ratings can be averaged: if most process areas are good, the level is achieved.",
      truth: "Process area = lowest goal; maturity level = lowest process area. All PAs in scope must be L or F.",
      ref: "TAMAR R1.3 p.15, p.28–29" }
  ],

  /* ------------------------------------------------------------------ */
  test: [
    { id: "Q1", lo: "LO1", ref: "TMMi p.73–75",
      q: "Testers work in product teams and also belong to a funded test guild. Can this count as a test organization?",
      options: ["No, only a separate test department counts.",
                "Yes, if the guild is defined, supported and really working.",
                "Yes, any regular meeting of testers is enough.",
                "No, agile companies do not need one."], a: 1 },
    { id: "Q2", lo: "LO2", ref: "TMMi p.105",
      q: "In refinement, a tester says: \"'Checkout must be fast' cannot be tested.\" This is mainly evidence for…",
      options: ["Test Training Program",
                "Non-Functional Testing: test execution",
                "Test Organization",
                "Peer Reviews: testers review the test basis"], a: 3 },
    { id: "Q3", lo: "LO2", ref: "TMMi p.98",
      q: "\"Testing ends only when pages load in under 2 seconds with 5,000 users.\" This is…",
      options: ["a product risk",
                "a non-functional exit criterion",
                "an entry criterion",
                "a review checklist item"], a: 1 },
    { id: "Q4", lo: "LO3", ref: "TMMi p.86",
      q: "All testers passed a course and liked it. Nobody knows if they now test differently. What is missing?",
      options: ["Delivery of the training",
                "Attendance records",
                "A check of the training's effect",
                "A higher satisfaction score"], a: 2 },
    { id: "Q5", lo: "LO3", ref: "TAMAR p.14",
      q: "Evidence for a goal is strong and widespread. A few small weaknesses do no real harm. Your rating?",
      options: ["Not Achieved",
                "Partially Achieved",
                "Largely Achieved",
                "Fully Achieved"], a: 2 },
    { id: "Q6", lo: "LO4", ref: "TAMAR p.6–8",
      q: "A company needs an official maturity rating. Who can deliver it?",
      options: ["One accredited Lead Assessor, reading documents only",
                "The internal quality team, using a questionnaire",
                "Two consultants without accreditation",
                "An accredited Lead Assessor plus another accredited assessor"], a: 3 },
    { id: "Q7", lo: "LO4", ref: "TAMAR p.15, p.29–30",
      q: "All Level 2 areas pass. In Level 3, four areas pass and one is Partially Achieved. The company's level is…",
      options: ["Level 3",
                "Level 3 with one exception",
                "Level 2",
                "Level 1"], a: 2 },
    { id: "Q8", lo: "LO5", ref: "TMMi p.16, p.79",
      q: "Two goals block Level 3 and money is limited. What do you fund first?",
      options: ["A new test tool",
                "Fixes for the two blocking goals",
                "Polish for goals that already pass",
                "A Level 4 measurement program"], a: 1 }
  ]
};
