/* The Assessor's Desk — detective layer text: clues hidden in the evidence and suspects to confront.
   A clue is a line of an evidence card that contains `find`. `ask` is the question shown before it is found. Notes state facts only, never the rating. */
window.CASES = {
  T1: { title: "The Missing Department", goal: "Is the test centre real? Find who backs it, how it is organised and whether it works.",
    place: "Engineering floor",
    clues: [
      { id: "signed", ask: "Did anyone senior approve the test centre?", ev: "E1", find: "Approved and signed", note: "The charter carries the CTO's signature." },
      { id: "model", ask: "How are the testers organised?", ev: "E1", find: "Model:", note: "Testers sit in squads and also belong to a guild." },
      { id: "guild", ask: "Does a tester say it really works?", ev: "E3", find: "guild meeting", note: "A tester describes the guild and the coaching." }
    ],
    confront: { who: "Mert Aydın, Head of Engineering", face: "mert",
      claim: "That \"test center\"? Nothing official. It is a chat group with a nice name.",
      answer: ["signed"], win: "...The CTO signed it? With a budget? Fine. It is official." } },
  T2: { title: "The Perfect Number", goal: "\"100% trained\"? Find what the training records do not show.",
    place: "Town hall",
    clues: [
      { id: "waived", ask: "Did everyone really attend?", ev: "E4", find: "Waived", note: "2 testers waived. No reason written." },
      { id: "exams", ask: "Are all exam results there?", ev: "E4", find: "Exam results recorded", note: "Only 9 of 14 exam results recorded." },
      { id: "post", ask: "Did anyone check that the training changed their work?", ev: "E4", find: "Post-training assessment", note: "The post-training column is empty." }
    ],
    confront: { who: "Ece, Head of QA", face: "qa",
      claim: "Every single tester took the course. It says 100% right there on my slide!",
      answer: ["waived"], win: "Waived... yes. I may have rounded up." } },
  T3: { title: "The Silent Squad", goal: "Do the squads do what the lifecycle document says?",
    place: "Squad rooms",
    clues: [
      { id: "refine", ask: "What does the process promise about testers?", ev: "E7", find: "Testers take part", note: "The lifecycle puts testers in every refinement." },
      { id: "late", ask: "Which squad does something different?", ev: "E8", find: "after \"code complete\"", note: "Triage-AI's tester joins after code complete." },
      { id: "check", ask: "Who should have noticed, and when did they last look?", ev: "E8", find: "adherence check", note: "No waiver filed. No adherence check since January." }
    ],
    confront: { who: "Mert Aydın, Head of Engineering", face: "mert",
      claim: "All five squads work exactly the way the lifecycle says. I would know.",
      answer: ["late"], win: "Five of six sprints? Nobody told me." } },
  T4: { title: "Flu Monday",
    type: "timeline",
    /* listed in the correct order; shown shuffled */
    chain: ["Peak-booking performance is rated \"Low\" in the risk register.",
      "The release test plan load-tests only 50 virtual users.",
      "A campaign SMS goes out to 180,000 patients.",
      "3,200 users arrive at the same time.",
      "The database connection pool hits its limit.",
      "22% of bookings fail."],
    shuffle: [3, 0, 5, 2, 4, 1], goal: "Rebuild the chain of events that led to the outage, from first decision to final damage.",
    place: "Incident war room",
    clues: [
      { id: "low", ask: "How risky did they think peak load was?", ev: "E9", find: "Performance under peak", note: "Peak performance was rated Low: \"autoscaling handles it\"." },
      { id: "peak", ask: "How many users actually arrived?", ev: "E10", find: "3,200", note: "The real peak: 3,200 users at once." },
      { id: "smoke", ask: "How many users did they test with?", ev: "E11", find: "50 virtual users", note: "The load test used 50 users, with no exit criteria." }
    ],
    confront: { who: "Yiğit Yıldız, dev lead", face: "ozan",
      claim: "We did test performance before release. It passed. Flu Monday was pure bad luck.",
      answer: ["smoke"], win: "Fifty users. When you say it next to 3,200... yes." } },
  T5: { title: "The Ignored Warning",
    type: "interview",
    witnesses: [
      { who: "Ece, Head of QA", face: "qa", qs: [
        { q: "How are reviews going?", a: "Splendid. 96% of merged pull requests were approved by a reviewer.", clue: "rate" },
        { q: "Is there a written procedure?", a: "Of course. Version 1.4, on Confluence, with an issue log template." } ] },
      { who: "Ege, tester (Booking squad)", face: "ege", qs: [
        { q: "Do you review user stories?", a: "Yes, in refinement, with a checklist. We look at testability." },
        { q: "Was a warning of yours ever ignored?", a: "CQ-412. I asked \"what load?\". Still open, but the story was moved to Done.", clue: "cq" } ] },
      { who: "Yiğit Yıldız, dev lead", face: "ozan", qs: [
        { q: "Who picks how deep a review goes?", a: "It depends on the story's risk class." },
        { q: "What happens to review findings afterwards?", a: "Honestly? 6 of this quarter's 20 testability defects are open, with no owner.", clue: "open" } ] }
    ], goal: "Question the three witnesses. Reviews look great on the dashboard, but do the problems they find get fixed?",
    place: "Code review archive",
    clues: [
      { id: "rate", ask: "Which review number looks impressive?", ev: "E13", find: "96%", note: "96% of pull requests were approved." },
      { id: "cq", ask: "Which warning was ignored before Done?", ev: "E14", find: "Story moved", note: "CQ-412 asked \"what load?\" It went to Done unanswered." },
      { id: "open", ask: "How many problems have no owner?", ev: "E14", find: "6 open", note: "6 testability defects are open with no owner." }
    ],
    confront: { who: "Ece, Head of QA", face: "qa",
      claim: "Whatever a review finds, we fix before the story is called Done.",
      answer: ["cq", "open"], win: "That one slipped through. Apparently not only that one." } },

  /* ---------- Room 3: the board hearing ----------
     A witness gives testimony. The learner picks the false line and presents the rule (RULES) or a clue
     found in Rooms 1–2 ("c:T2.waived") that contradicts it. `contra` lists every accepted piece of evidence.
     Every false line can be broken by a rule, so the hearing can always be won even if a clue was skipped. */
  T6: { title: "The Shortcut", type: "hearing", place: "Boardroom",
    goal: "The CTO wants his certificate fast. Find the line in his plan that breaks the TAMAR rules.",
    witness: { who: "Cem Çelik, CTO", face: "cto" },
    testimony: [
      { text: "The hospital group wants a TMMi Level 3 certificate before the February tender.", press: "It is in the tender rules. No certificate, no contract." },
      { text: "So let's keep it light: one of your assessors, a quick informal check, and we get our level.", contra: ["r-formal"] },
      { text: "Selin Kaya will line up interviews with anyone you need.", press: "Testers, squad leads, product people. Just tell her who." },
      { text: "Our Level 2 certificate is from 2025, so you can skip those areas.", contra: ["r-levels"] }
    ],
    win: "A formal assessment, then. Two accredited assessors. Fine. Plan it properly." },
  T7: { title: "The Title Defence", type: "hearing", place: "Interview room",
    goal: "The Head of QA wants her word written into the report. Find the claim your records do not support.",
    witness: { who: "Ece, Head of QA", face: "qa" },
    testimony: [
      { text: "I have led QA at Pinecrest for six years.", press: "Since before the guild even existed." },
      { text: "All our testers are trained. You saw my slide.", contra: ["c:T2.waived", "c:T2.exams", "r-corrob"] },
      { text: "Every squad follows the lifecycle. I would know.", contra: ["c:T3.late", "c:T3.check", "r-corrob"] },
      { text: "Write it down as I said it. I am the Head of QA.", contra: ["r-corrob"] }
    ],
    win: "...So my slide is not enough. Fine. Check it against the records." },
  T8: { title: "The Average", type: "hearing", place: "Boardroom",
    goal: "The CTO has done his own maths on the wall chart. Find the step that breaks the rating rules.",
    witness: { who: "Cem Çelik, CTO", face: "cto" },
    testimony: [
      { text: "Look at the wall chart: most of our Level 3 goals are L or F.", press: "Green, green, green. That is what the board will see." },
      { text: "Average it out and we are Largely Achieved. That is Level 3.", contra: ["r-weak"] },
      { text: "The few P ratings can go into the report as exceptions.", contra: ["r-except"] },
      { text: "Nobody reads the small print on a certificate anyway.", press: "The hospital group only checks the number on it." }
    ],
    win: "The weakest link... So one P holds back the whole level." },
  T9: { title: "The Big Spend", type: "hearing", place: "Boardroom",
    goal: "The CTO has a spending plan. Find the item that will not help Pinecrest reach Level 3.",
    witness: { who: "Cem Çelik, CTO", face: "cto" },
    testimony: [
      { text: "I can give you 12 improvement points. Not one more.", press: "The tender is in February. Spend it where it counts." },
      { text: "First, 8 points for an independent test department. Level 3 demands one.", contra: ["r-org", "c:T1.signed", "c:T1.model"] },
      { text: "Then we start a Level 4 measurement dashboard, to get ahead.", contra: ["r-staged"] },
      { text: "Whatever is left goes to that AI test tool.", press: "Every vendor says it fixes testing." }
    ],
    win: "No department, no dashboard. Then show me where the money should go." }
};

/* Rulebook cards the learner can present in the Room 3 hearing. */
window.RULES = [
  { id: "r-formal", title: "Formal vs informal", text: "Only a formal assessment results in a maturity rating.", ref: "TAMAR p.6" },
  { id: "r-levels", title: "Levels build on levels", text: "Level 3 also needs every Level 2 goal. Earlier process areas must still be satisfied.", ref: "TAMAR p.8" },
  { id: "r-corrob", title: "Corroborated evidence", text: "Interviews must be backed by documents, and evidence must agree with other sources.", ref: "TAMAR p.8, p.13" },
  { id: "r-anon", title: "Confidential sources", text: "Data is confidential and never attributable to one person.", ref: "TAMAR p.12–13" },
  { id: "r-weak", title: "Weakest link", text: "Process area = lowest goal. Maturity level = lowest process area.", ref: "TAMAR p.15" },
  { id: "r-except", title: "Exceptions", text: "\"With exceptions\" is only for a process area rated Not Applicable.", ref: "TAMAR p.27" },
  { id: "r-org", title: "Forms of test organization", text: "An independent test department is one option. A competence center or a guild also complies.", ref: "TMMi p.73" },
  { id: "r-staged", title: "No skipping levels", text: "TMMi is staged. Working on a higher level before the current one is counter-productive.", ref: "TMMi p.16" }
];

/* Messages shown when a room opens. Leaked chats are fictional, like the rest of the case. */
window.CHATS = {
  1: [{ who: "Dr. Buse Morgan", face: "ada", text: "Morning. Pinecrest gave us desk access until 6 pm. Start with Engineering and QA." },
      { who: "Mert Aydın · #eng-leads", face: "mert", leak: true, text: "Assessors are in today. Just tell them the test centre is informal, nothing official." },
      { who: "Dr. Buse Morgan", face: "ada", text: "Rule one: a nice title is not evidence. Find it written down, or hear it from more than one person." }],
  2: [{ who: "Dr. Buse Morgan", face: "ada", text: "Good work upstairs. Now the room where Flu Monday happened." },
      { who: "Yiğit Yıldız · #carequeue-dev", face: "ozan", leak: true, text: "anyone remember why the R7 load test was only 50 users?" },
      { who: "Ege · #carequeue-dev", face: "ege", leak: true, text: "because nobody ever said what \"peak\" means 🙃" },
      { who: "Dr. Buse Morgan", face: "ada", text: "Rebuild what happened before someone tidies up the story." }],
  3: [{ who: "Cem Çelik, CTO", face: "cto", text: "Dr. Morgan, the board meets in an hour. I want a date for our Level 3 certificate." },
      { who: "Dr. Buse Morgan", face: "ada", text: "He will push. Check every claim against TAMAR, or against what you found in Rooms 1 and 2." },
      { who: "Dr. Buse Morgan", face: "ada", text: "Your 🗂️ Casebook holds every clue you found. In there, you present them as evidence." }]
};

/* The solved mystery. The third value is the clue ("case.clue") that reveals the entry in the Casebook;
   null means it is known from the start. The results screen shows every entry. */
window.TIMELINE = [
  ["2 May", "Peak-booking performance is rated \"Low\" in a draft register nobody reviews.", "T4.low"],
  ["Release 7", "The plan tests 50 virtual users and sets no performance exit criteria.", "T4.smoke"],
  ["2 Sep", "A tester writes on CQ-412: \"What load? What response time?\"", "T5.cq"],
  ["9 Sep", "CQ-412 is moved to Done. The question is still open.", "T5.cq"],
  ["13 Oct", "3,200 users arrive. 22% of bookings fail for 47 minutes.", null]
];
