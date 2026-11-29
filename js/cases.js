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
      answer: ["cq", "open"], win: "That one slipped through. Apparently not only that one." } }
};

/* Shown on the results screen: the solved mystery. */
window.TIMELINE = [
  ["2 May", "Peak-booking performance is rated \"Low\" in a draft register nobody reviews."],
  ["Release 7", "The plan tests 50 virtual users and sets no performance exit criteria."],
  ["2 Sep", "A tester writes on CQ-412: \"What load? What response time?\""],
  ["9 Sep", "CQ-412 is moved to Done. The question is still open."],
  ["13 Oct", "3,200 users arrive. 22% of bookings fail for 47 minutes."]
];
