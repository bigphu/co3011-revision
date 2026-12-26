// All course content lives in this file. The app (js/app.js) only reads it.
// How to add questions, cards and drills: see README.md. Check your edits with: node tools/check.mjs
window.CONTENT = {
"meta": {
 "course": "Software Project Management",
 "code": "CO3011",
 "examQuestions": 60,
 "secondsPerQuestion": 90,
 "examNote": "60 multiple-choice questions, open book (printed and written material)."
},

"chapters": [
{
 "id": "1",
 "short": "Introduction",
 "title": "Introduction to Project Management",
 "intro": "What makes work a \"project\", why software is harder to manage, and how you know a project succeeded. Expect definition questions, SMART, the project triangle and the list of management activities."
},
{
 "id": "2",
 "short": "Evaluation",
 "title": "Project Evaluation and Programme Management",
 "intro": "Is the project worth doing, and how does it fit with other projects? Expect calculations (net profit, payback, ROI, NPV, decision tree) plus terms from portfolio, programme and benefits management."
},
{
 "id": "3",
 "short": "Step Wise",
 "title": "Step Wise Project Planning",
 "intro": "Step Wise is an ordered checklist (steps 0–10) for planning any project. Expect \"which step does this belong to?\" and questions on products, product descriptions and activity networks."
},
{
 "id": "4",
 "short": "Approach",
 "title": "Selecting a Project Approach",
 "intro": "Which way of building suits this project? Expect scenarios where you pick waterfall, incremental or evolutionary, plus V/C ratios, DSDM time-boxing, MoSCoW and XP practices."
},
{
 "id": "5",
 "short": "Estimation",
 "title": "Software Effort Estimation",
 "intro": "How big is the software and how much effort will it take? Expect counting questions: IFPUG, Mark II and COSMIC function points, COCOMO 81 and COCOMO II, plus the laws and estimating methods."
},
{
 "id": "6",
 "short": "Activities",
 "title": "Activity Planning",
 "intro": "When does each activity start and finish, and which ones cannot slip? Expect forward/backward pass calculations, float, critical path, and types of link."
},
{
 "id": "7",
 "short": "Risk",
 "title": "Risk Management",
 "intro": "What could go wrong, how bad is it and what do we do? Expect risk exposure, risk reduction leverage, PERT with z values, critical chain buffers and naming the right risk strategy."
},
{
 "id": "8",
 "short": "Resources",
 "title": "Resource Allocation",
 "intro": "Who and what is needed, when, and what happens when two activities need the same person? Expect histogram/smoothing questions, Burman's priority list and ways to resolve clashes."
},
{
 "id": "9",
 "short": "Control",
 "title": "Monitoring and Control",
 "intro": "Are we on time and on budget, and how do we get back on track? Earned value analysis is the main calculation; also RAG reporting, charts, exception planning and change control."
},
{
 "id": "10",
 "short": "Contracts",
 "title": "Managing Contracts",
 "intro": "How to buy software from someone else: which contract, which tendering route and what goes in the contract. Expect \"who carries the risk?\" questions and the price-per-function-point calculation."
},
{
 "id": "11",
 "short": "People",
 "title": "Managing People",
 "intro": "How to choose, motivate and protect staff. Expect \"who said this?\" questions (Taylor, Maslow, Herzberg, Vroom, Belbin, Oldham–Hackman) and scenarios on hygiene factors, stress and ethics."
},
{
 "id": "12",
 "short": "Teams",
 "title": "Working in Teams",
 "intro": "How groups form, decide, communicate and are led. Expect matching questions: Tuckman's stages, Belbin's roles, types of group task, co-ordination dependencies, communication by time/place, types of power."
},
{
 "id": "13",
 "short": "Quality",
 "title": "Software Quality",
 "intro": "Quality of the product (ISO 9126), of the process (ISO 9001, CMMI, ISO 15504) and the techniques that improve it. Expect matching qualities to sub-characteristics, maturity levels with KPAs, the V model and error estimates."
},
{
 "id": "A",
 "short": "Agile",
 "title": "Agile and Scrum",
 "intro": "Why agile exists and how Scrum works: roles, events, artifacts, estimation. The deck ends with a self-check quiz, so expect \"who does it?\", \"how long is it?\" and \"what is the result?\" questions."
},
{
 "id": "L",
 "short": "Lookup",
 "title": "Lookup Tables",
 "intro": "Find a clue word, a formula, a name or a number, then go to the topic."
}
],

"papers": [
{
 "id": "A",
 "questions": [
  "q1-01",
  "q1-05",
  "q1-06",
  "q2-04",
  "q2-08",
  "q2-09",
  "q2-10",
  "q3-02",
  "q3-06",
  "q3-07",
  "q4-01",
  "q4-04",
  "q4-06",
  "q4-09",
  "q5-05",
  "q5-06",
  "q5-09",
  "q5-12",
  "q5-13",
  "q5-14",
  "q6-01",
  "q6-02",
  "q6-03",
  "q6-09",
  "q7-02",
  "q7-06",
  "q7-08",
  "q7-09",
  "q8-04",
  "q8-05",
  "q9-01",
  "q9-07",
  "q9-09",
  "q9-10",
  "q10-04",
  "q10-05",
  "q10-07",
  "q11-02",
  "q11-03",
  "q11-06",
  "q12-02",
  "q12-04",
  "q12-05",
  "q12-08",
  "q13-01",
  "q13-04",
  "q13-08",
  "q13-09",
  "q13-10",
  "qa-02",
  "qa-03",
  "qa-10",
  "qa-11",
  "qa-13",
  "qa-14",
  "qa-19",
  "qa-20",
  "qa-22",
  "qa-23",
  "qa-24"
 ]
},
{
 "id": "B",
 "questions": [
  "q1-02",
  "q1-07",
  "q1-08",
  "q2-02",
  "q2-03",
  "q2-05",
  "q2-06",
  "q3-01",
  "q3-03",
  "q3-04",
  "q4-03",
  "q4-05",
  "q4-07",
  "q4-08",
  "q5-01",
  "q5-03",
  "q5-04",
  "q5-07",
  "q5-08",
  "q5-10",
  "q6-04",
  "q6-06",
  "q6-07",
  "q6-08",
  "q7-03",
  "q7-04",
  "q7-05",
  "q7-07",
  "q8-01",
  "q8-06",
  "q9-02",
  "q9-04",
  "q9-05",
  "q9-06",
  "q10-01",
  "q10-02",
  "q10-06",
  "q11-01",
  "q11-05",
  "q11-07",
  "q12-01",
  "q12-03",
  "q12-07",
  "q12-09",
  "q13-02",
  "q13-05",
  "q13-07",
  "q13-12",
  "q13-13",
  "qa-01",
  "qa-05",
  "qa-06",
  "qa-07",
  "qa-08",
  "qa-09",
  "qa-15",
  "qa-16",
  "qa-17",
  "qa-18",
  "qa-25"
 ]
}
],

"questions": [
{
 "id": "q1-01",
 "topic": "1.1",
 "type": "concept",
 "level": "easy",
 "question": "Which of these makes a task **less** project-like?",
 "options": [
  "It is repeated often in the same well-understood way",
  "It is carried out by a temporary work group",
  "It is made up of several phases over some months",
  "It is constrained by time and by resources"
 ],
 "answer": 0,
 "why": [
  "Repetition of well-defined tasks makes it a job. Projects are non-routine.",
  "A temporary group is on the slide's list of project characteristics.",
  "Several phases make a task more project-like.",
  "These constraints are typical of projects."
 ],
 "hint": "Think of the scale job → project → exploration."
},
{
 "id": "q1-02",
 "topic": "1.1",
 "type": "method",
 "level": "medium",
 "question": "A research group searches for a cure for a disease. Nobody can say whether a result will come. Where does this sit on the slide's scale?",
 "options": [
  "Job",
  "Exploration",
  "Project",
  "Programme"
 ],
 "answer": 1,
 "why": [
  "A job has very little uncertainty.",
  "The outcome is very uncertain, which is the slide's description of exploration.",
  "A project lies between jobs and exploration; it has a planned target.",
  "A programme is a group of related projects, not a point on this scale."
 ],
 "hint": "How certain is the outcome?"
},
{
 "id": "q1-03",
 "topic": "1.2",
 "type": "concept",
 "level": "medium",
 "question": "\"Software has to fit the rules of people and organizations, and these can be inconsistent.\" Which special characteristic of software is this?",
 "options": [
  "Complexity",
  "Flexibility",
  "Conformity",
  "Invisibility"
 ],
 "answer": 2,
 "why": [
  "Complexity is about how much is packed in per unit of money spent.",
  "Flexibility is about software being easy to change, so change is expected.",
  "Physical laws are consistent; human rules are not, and software has to conform to them.",
  "Invisibility means progress cannot be seen."
 ],
 "hint": "It is not about size and not about seeing progress."
},
{
 "id": "q1-04",
 "topic": "1.3",
 "type": "concept",
 "level": "medium",
 "question": "Loading standing data, setting system parameters and training users belong to which ISO 12207 stage?",
 "options": [
  "Acceptance support",
  "Qualification testing",
  "Integration",
  "Installation"
 ],
 "answer": 3,
 "why": [
  "This comes after installation and includes maintenance and enhancement.",
  "This tests the system; it does not set it up for users.",
  "Integration puts the individual components together.",
  "Installation makes the system operational: data, parameters, hardware and user training."
 ],
 "hint": "The goal is to make the system operational."
},
{
 "id": "q1-05",
 "topic": "1.5",
 "type": "spot",
 "level": "medium",
 "question": "A student writes: \"SMART = Specific, Measurable, Achievable, **Realistic**, Time constrained.\" What should be corrected, according to the slides?",
 "options": [
  "R should be Relevant",
  "S should be Strategic",
  "A should be Agreed",
  "T should be Testable"
 ],
 "answer": 0,
 "why": [
  "The slides say relevant to the true purpose of the project.",
  "S is Specific: concrete and well-defined.",
  "A is Achievable: within the power of the individual or group.",
  "T is Time constrained: a defined point in time."
 ],
 "hint": "Four letters are right. Which one links to the true purpose of the project?"
},
{
 "id": "q1-06",
 "topic": "1.6",
 "type": "method",
 "level": "easy",
 "question": "A project is late. The delivery date and the budget are both fixed. What can the manager still change?",
 "options": [
  "The number of paid developers",
  "The delivery date for users",
  "The scope of the deliverables",
  "The amount of paid overtime"
 ],
 "answer": 2,
 "why": [
  "More developers raise the cost, which is fixed.",
  "Time is fixed in the question.",
  "The project triangle has three corners: scope, time and cost. Only scope is left.",
  "Overtime costs money, and cost is fixed."
 ],
 "hint": "Name the three corners of the project triangle."
},
{
 "id": "q1-07",
 "topic": "1.7",
 "type": "concept",
 "level": "easy",
 "question": "\"Giving instructions\" is the slide's definition of which management activity?",
 "options": [
  "Organizing",
  "Directing",
  "Controlling",
  "Representing"
 ],
 "answer": 1,
 "why": [
  "Organizing is making arrangements.",
  "Directing is giving instructions.",
  "Controlling is taking action to remedy hold-ups.",
  "Representing is liaising with clients, users and other stakeholders."
 ],
 "hint": "Not \"making arrangements\"."
},
{
 "id": "q1-08",
 "topic": "1.7",
 "type": "idea",
 "level": "hard",
 "question": "Location X has processed 6,000 documents in 60 days. A total of 10,000 must be done by the end of day 80. At what rate must the remaining documents be processed?",
 "options": [
  "125 a day",
  "100 a day",
  "50 a day",
  "200 a day"
 ],
 "answer": 3,
 "why": [
  "This is 10,000 ÷ 80: the average over the whole period, not for the remaining work.",
  "This is the rate so far, 6,000 ÷ 60. At this rate only 8,000 would be done by day 80.",
  "This is 4,000 ÷ 80. It spreads the remaining work over days that are already gone.",
  "4,000 documents remain and 20 days remain, so 4,000 ÷ 20 = 200 a day. Turning raw counts into this rate is what \"information\" means."
 ],
 "hint": "How many documents and how many days are left?",
 "checks": [
  [
   "(10000-6000)/(80-60)",
   200
  ],
  [
   "10000/80",
   125
  ],
  [
   "6000/60",
   100
  ],
  [
   "4000/80",
   50
  ]
 ]
},
{
 "id": "q2-01",
 "topic": "2.1",
 "type": "concept",
 "level": "medium",
 "question": "In a business case, who finally assesses the benefits of the proposed project?",
 "options": [
  "The client, who pays for the development",
  "The developer, who builds the application",
  "The programme director, who plans the budget",
  "The configuration librarian, who keeps records"
 ],
 "answer": 0,
 "why": [
  "The client pays, so the client judges whether the benefits are worth it.",
  "Developers can estimate costs, but they do not decide what the benefits are worth.",
  "The programme director is a champion for a programme; this is not the slide's answer.",
  "The librarian controls versions of products."
 ],
 "hint": "Who is paying?"
},
{
 "id": "q2-02",
 "topic": "2.2",
 "type": "concept",
 "level": "medium",
 "question": "A company creates a central record of all its projects and decides whether to include only ICT projects. Which element of portfolio management is this?",
 "options": [
  "Portfolio optimization",
  "Portfolio definition",
  "Portfolio evaluation",
  "Benefits management"
 ],
 "answer": 1,
 "why": [
  "Optimization uses performance information to get a better balance of projects.",
  "Definition creates the central record and decides what is covered.",
  "This is not one of the slide's three elements.",
  "This makes sure that expected benefits are achieved after delivery."
 ],
 "hint": "Record first, assess second, balance third."
},
{
 "id": "q2-03",
 "topic": "2.4",
 "type": "calc",
 "level": "medium",
 "question": "A project costs £100,000 at the start (year 0). Cash-flows in years 1–5 are £10,000, £10,000, £10,000, £20,000 and £100,000. What is the ROI?",
 "options": [
  "50%",
  "30%",
  "10%",
  "8.3%"
 ],
 "answer": 2,
 "why": [
  "This uses the total net profit instead of the average annual profit.",
  "This averages the cash-flows (150,000 ÷ 5) and forgets to subtract the investment.",
  "Net profit = 150,000 − 100,000 = 50,000. Average annual profit = 50,000 ÷ 5 = 10,000. ROI = 10,000 ÷ 100,000 × 100 = 10%.",
  "This divides the net profit by 6 because year 0 was counted as a year."
 ],
 "hint": "ROI uses the average *annual* profit.",
 "checks": [
  [
   "(150000-100000)/5/100000*100",
   10
  ],
  [
   "50000/100000*100",
   50
  ],
  [
   "150000/5/100000*100",
   30
  ],
  [
   "50000/6/100000*100",
   8.3
  ]
 ]
},
{
 "id": "q2-04",
 "topic": "2.4",
 "type": "calc",
 "level": "easy",
 "question": "Investment in year 0: £60,000. Cash-flows: £15,000, £20,000, £20,000, £10,000 in years 1–4. In which year is the payback point reached?",
 "options": [
  "Year 3",
  "Year 2",
  "It is never reached",
  "Year 4"
 ],
 "answer": 3,
 "why": [
  "After year 3 the total is still −5,000.",
  "After year 2 the total is −25,000.",
  "The cash-flows add up to 65,000, which is more than 60,000.",
  "Running total: −45,000, −25,000, −5,000, +5,000. It first becomes positive in year 4."
 ],
 "hint": "Write the running total after each year.",
 "checks": [
  [
   "-60000+15000+20000+20000",
   -5000
  ],
  [
   "-60000+15000+20000+20000+10000",
   5000
  ]
 ]
},
{
 "id": "q2-05",
 "topic": "2.5",
 "type": "calc",
 "level": "medium",
 "question": "What is the present value of £5,000 that you will receive in 2 years, at a discount rate of 10%?",
 "options": [
  "£4,545",
  "£4,000",
  "£4,132",
  "£6,050"
 ],
 "answer": 2,
 "why": [
  "This discounts for only one year (factor 0.9091).",
  "This subtracts 2 × 10% = 20%; discounting is compound, not simple subtraction.",
  "Discount factor = 1 ÷ 1.10² = 0.8264. 5,000 × 0.8264 = 4,132.",
  "This multiplies by 1.10². It moves the money forward in time instead of back."
 ],
 "hint": "The factor is $1/(1+r)^t$ with $t=2$.",
 "checks": [
  [
   "5000*Math.round(1e4/1.21)/1e4",
   4132
  ],
  [
   "5000/1.1",
   4545
  ],
  [
   "5000*0.8",
   4000
  ],
  [
   "5000*1.21",
   6050
  ]
 ]
},
{
 "id": "q2-06",
 "topic": "2.5",
 "type": "idea",
 "level": "hard",
 "question": "Two projects have the same investment and the same net profit. Project P earns most of its money in year 1, project Q in year 5. The discount rate is above 0. What is true?",
 "options": [
  "Q has the higher NPV",
  "P has the higher NPV",
  "Both have the same NPV",
  "P has the lower ROI"
 ],
 "answer": 1,
 "why": [
  "Late money is discounted more, so it loses more value.",
  "Early money is multiplied by a larger discount factor, so P keeps more of its value.",
  "This is only true at a discount rate of 0.",
  "ROI ignores timing. With equal profit, years and investment the ROI is equal."
 ],
 "hint": "What happens to the discount factor when $t$ grows?"
},
{
 "id": "q2-07",
 "topic": "2.6",
 "type": "concept",
 "level": "easy",
 "question": "What is the internal rate of return (IRR)?",
 "options": [
  "The discount rate that gives an NPV of 0",
  "The discount rate that gives an ROI of 0",
  "The interest rate that the bank offers",
  "The yearly profit divided by the investment"
 ],
 "answer": 0,
 "why": [
  "This is the definition. It allows investment opportunities to be compared.",
  "ROI does not depend on a discount rate.",
  "The bank rate is something you compare the IRR with.",
  "This is ROI."
 ],
 "hint": "It is defined through NPV."
},
{
 "id": "q2-08",
 "topic": "2.7",
 "type": "calc",
 "level": "medium",
 "question": "**Extend** the system: 0.2 chance of −£100,000 and 0.8 chance of £75,000. **Replace** it: 0.2 chance of £250,000 and 0.8 chance of −£50,000. Which decision has the better expected value?",
 "options": [
  "Replace, with £250,000",
  "Replace, with £90,000",
  "Extend, with £80,000",
  "Extend, with £40,000"
 ],
 "answer": 3,
 "why": [
  "This is the best single outcome, not the expected value.",
  "This ignores the minus sign: 50,000 + 40,000.",
  "This ignores the minus sign: 20,000 + 60,000.",
  "Extend: −20,000 + 60,000 = 40,000. Replace: 50,000 − 40,000 = 10,000."
 ],
 "hint": "Multiply each outcome by its probability and keep the signs.",
 "checks": [
  [
   "0.2*-100000+0.8*75000",
   40000
  ],
  [
   "0.2*250000+0.8*-50000",
   10000
  ],
  [
   "50000+40000",
   90000
  ],
  [
   "20000+60000",
   80000
  ]
 ]
},
{
 "id": "q2-09",
 "topic": "2.8",
 "type": "false",
 "level": "medium",
 "question": "Which statement about programme managers is **FALSE**?",
 "options": [
  "They have a personal relationship with skilled resources",
  "They look after many simultaneous projects",
  "They aim at optimization of resource use",
  "They see each of their projects as unique"
 ],
 "answer": 3,
 "why": [
  "True on the slide; project managers have an impersonal one.",
  "True. A project manager looks after one project at a time.",
  "True. Project managers aim at minimization of demand.",
  "Project managers see projects as unique. Programme managers see them as similar."
 ],
 "hint": "Three options are in the programme manager's column of the slide."
},
{
 "id": "q2-10",
 "topic": "2.8",
 "type": "concept",
 "level": "medium",
 "question": "Which programme document explains the **changes** that must be made to obtain the new capability?",
 "options": [
  "Vision statement",
  "Programme brief",
  "Blueprint",
  "Programme mandate"
 ],
 "answer": 2,
 "why": [
  "It explains the new capability that the organization will have.",
  "It is the equivalent of a feasibility study, with emphasis on costs and benefits.",
  "The blueprint explains the changes; the vision statement explains the capability itself.",
  "It describes the new services and how the organization will be improved."
 ],
 "hint": "The builder's drawing."
},
{
 "id": "q2-11",
 "topic": "2.9",
 "type": "concept",
 "level": "medium",
 "question": "\"Customer complaints fall by 15%\", with no money amount stated. How is this benefit measured?",
 "options": [
  "Quantified and valued",
  "Quantified but not valued",
  "Identified but not easily quantified",
  "Valued but not quantified"
 ],
 "answer": 1,
 "why": [
  "That needs an amount of money, e.g. savings of £60,000 a year.",
  "There is a number, but no financial value.",
  "It is quantified here: 15%.",
  "This category does not exist on the slide."
 ],
 "hint": "Is there a number? Is there a price?"
},
{
 "id": "q3-01",
 "topic": "3.1",
 "type": "method",
 "level": "medium",
 "question": "\"The test engineer is not available in May, so we move two activities to June.\" To which Step Wise step does this belong?",
 "options": [
  "Step 7: allocate resources",
  "Step 5: estimate effort for activities",
  "Step 6: identify activity risks",
  "Step 3: analyse project characteristics"
 ],
 "answer": 0,
 "why": [
  "Step 7 includes revising the plan to take account of resource constraints.",
  "The effort does not change; only the dates move.",
  "The absence is already known, so it is a constraint and not a risk.",
  "Step 3 is about the whole project, such as the life-cycle approach."
 ],
 "hint": "The problem is about who is available."
},
{
 "id": "q3-02",
 "topic": "3.2",
 "type": "concept",
 "level": "easy",
 "question": "Which question belongs to the step \"establish a project authority\"?",
 "options": [
  "Who is the boss?",
  "Where do I fit in?",
  "Why did they want the project?",
  "Who will be affected or involved?"
 ],
 "answer": 0,
 "why": [
  "This is the slide's short question for step 1.2.",
  "This belongs to 2.3, project team organization.",
  "This belongs to 2.1, the link to a strategic plan.",
  "This belongs to 1.3, identifying the stakeholders."
 ],
 "hint": "The authority sets scope and allocates costs."
},
{
 "id": "q3-03",
 "topic": "3.3",
 "type": "concept",
 "level": "easy",
 "question": "Which of these is normally a **product** in Step Wise planning?",
 "options": [
  "Training",
  "A trained user",
  "Interviews completed",
  "A software developer"
 ],
 "answer": 1,
 "why": [
  "This is an activity.",
  "A person can be a product: \"we now have a trained user\".",
  "This is an event.",
  "This is a resource or actor."
 ],
 "hint": "A product is the result of an activity."
},
{
 "id": "q3-04",
 "topic": "3.3",
 "type": "false",
 "level": "medium",
 "question": "Which statement about planning documents is **FALSE**?",
 "options": [
  "A PD states what the product is based on",
  "A PD contains the quality criteria for the product",
  "A PBS shows the order in which products are created",
  "A PFD can include intermediate products"
 ],
 "answer": 2,
 "why": [
  "True: this is the \"derivation\" part.",
  "True: they are part of the product description.",
  "The product flow diagram shows the order. The PBS only shows which products there are.",
  "True: it shows deliverable and intermediate products."
 ],
 "hint": "B = breakdown, F = flow."
},
{
 "id": "q3-05",
 "topic": "3.4",
 "type": "concept",
 "level": "medium",
 "question": "Why is the activity network of step 4 called **ideal**?",
 "options": [
  "It contains no errors or risks",
  "It has been agreed by all stakeholders",
  "It shows the shortest possible activities",
  "It ignores limits on resources"
 ],
 "answer": 3,
 "why": [
  "Risks are handled in step 6 and may change the plan.",
  "Agreement is obtained in step 8.",
  "Durations are not even estimated yet; that is step 5.",
  "\"Ideal\" means drawn as if resources were unlimited; step 7 deals with the constraints."
 ],
 "hint": "What is added only in step 7?"
},
{
 "id": "q3-06",
 "topic": "3.5",
 "type": "method",
 "level": "medium",
 "question": "\"If the main server fails, we will rent one within a day.\" What kind of measure is this?",
 "options": [
  "Risk reduction",
  "Contingency",
  "Risk identification",
  "Check-point"
 ],
 "answer": 1,
 "why": [
  "Reduction lowers the chance beforehand.",
  "The action takes place if the risk does occur.",
  "The risk is already identified; this is what to do about it.",
  "A check-point is a place in the network where earlier work must be consistent."
 ],
 "hint": "Does the action happen before or after the failure?"
},
{
 "id": "q3-07",
 "topic": "3.5",
 "type": "calc",
 "level": "easy",
 "question": "A task needs 12 person-days of **effort**. One person works on it half-time. What is the **elapsed time**?",
 "options": [
  "12 working days",
  "6 working days",
  "18 working days",
  "24 working days"
 ],
 "answer": 3,
 "why": [
  "This would need one person full-time.",
  "This multiplies by 0.5; it would need two people full-time.",
  "This adds half of 12 instead of dividing by one half.",
  "Half a person-day of work is done per day: 12 ÷ 0.5 = 24."
 ],
 "hint": "How much effort is done on each day?",
 "checks": [
  [
   "12/0.5",
   24
  ],
  [
   "12*0.5",
   6
  ],
  [
   "12*1.5",
   18
  ]
 ]
},
{
 "id": "q4-01",
 "topic": "4.1",
 "type": "false",
 "level": "medium",
 "question": "Which is **NOT** an advantage of off-the-shelf software for the customer?",
 "options": [
  "The development cost is spread over many customers",
  "The software already exists and can be trialled",
  "The customer can change the code when needed",
  "Other users have probably found many of the bugs"
 ],
 "answer": 2,
 "why": [
  "True advantage: this makes it cheaper.",
  "True advantage: there is no delay.",
  "The customer does not own the code and cannot change it; this is a disadvantage.",
  "True advantage: bugs are likely to have been removed."
 ],
 "hint": "Who owns the source code?"
},
{
 "id": "q4-02",
 "topic": "4.2",
 "type": "concept",
 "level": "easy",
 "question": "Requirements are identified and agreed in **intensive workshops with users**. What is this called?",
 "options": [
  "Joint application development (JAD)",
  "Rapid application development (RAD)",
  "Model-driven architecture (MDA)",
  "Test-first development in XP"
 ],
 "answer": 0,
 "why": [
  "These are the slide's words for JAD.",
  "RAD is about quickly developed prototypes.",
  "MDA generates code from UML and OCL.",
  "Here test cases are written before the software design."
 ],
 "hint": "J stands for \"joint\"."
},
{
 "id": "q4-03",
 "topic": "4.4",
 "type": "concept",
 "level": "medium",
 "question": "A prototype shows all 10 functions of a system, but each one only in outline. What is it?",
 "options": [
  "A vertical prototype",
  "An evolutionary prototype",
  "A horizontal prototype",
  "An experimental prototype"
 ],
 "answer": 2,
 "why": [
  "Vertical: some features in full detail.",
  "This says that the prototype becomes the final system, which is a different classification.",
  "Horizontal: all features in outline.",
  "This says that hardware or software is being learnt about."
 ],
 "hint": "Wide and shallow, or narrow and deep?"
},
{
 "id": "q4-04",
 "topic": "4.5",
 "type": "calc",
 "level": "easy",
 "question": "Four increments have these scores for value to customer / cost: P 8/2, Q 9/6, R 3/1, S 5/5. There are no physical dependencies. Which one is delivered first?",
 "options": [
  "P",
  "Q",
  "R",
  "S"
 ],
 "answer": 0,
 "why": [
  "V/C ratios: P 4, Q 1.5, R 3, S 1. The highest ratio goes first.",
  "Q has the highest value but also the highest cost, so its ratio is only 1.5.",
  "R is the cheapest, but its ratio is 3 and P has 4.",
  "S has the lowest ratio, 1, so it comes last."
 ],
 "hint": "Divide value by cost.",
 "checks": [
  [
   "8/2",
   4
  ],
  [
   "9/6",
   1.5
  ],
  [
   "3/1",
   3
  ]
 ]
},
{
 "id": "q4-05",
 "topic": "4.5",
 "type": "spot",
 "level": "medium",
 "question": "\"Our increments: each is about 3% of the project, takes four months, and gives users something useful.\" Which part breaks the slide's rules?",
 "options": [
  "Being 3% of the project",
  "Giving users something useful",
  "Being planned in advance",
  "Taking four months"
 ],
 "answer": 3,
 "why": [
  "Steps should ideally be 1% to 5% of the total project, so this is fine.",
  "Each step should deliver some benefit to the user, so this is right.",
  "Planning the increments is part of the process.",
  "Ideally one month or less, and never more than three months."
 ],
 "hint": "Check the size rule and the time rule."
},
{
 "id": "q4-06",
 "topic": "4.6",
 "type": "method",
 "level": "medium",
 "question": "Two days before the end of a DSDM time-box, not everything can be finished. What gives way?",
 "options": [
  "The deadline of the time-box",
  "Some of the \"could have\" functions",
  "The quality of the finished parts",
  "Some of the \"must have\" functions"
 ],
 "answer": 1,
 "why": [
  "A time-box is a fixed deadline.",
  "The deadline and the quality are protected; the scope is reduced from the bottom of MoSCoW.",
  "\"Never compromise quality\" is a core principle.",
  "These are essential, so they go last."
 ],
 "hint": "In a time-box, scope is flexible."
},
{
 "id": "q4-07",
 "topic": "4.7",
 "type": "false",
 "level": "medium",
 "question": "Which statement about extreme programming (XP) is **FALSE**?",
 "options": [
  "Increments take one to three weeks",
  "Tests are written before the software is designed",
  "Requirements are frozen during each increment",
  "Code is developed to meet current needs only"
 ],
 "answer": 2,
 "why": [
  "True on the slide.",
  "True: test cases and expected results are devised first.",
  "This is Scrum. In XP the customer can suggest improvements at any point.",
  "True: the code is kept simple and re-factored."
 ],
 "hint": "One statement describes Scrum."
},
{
 "id": "q4-08",
 "topic": "4.8",
 "type": "method",
 "level": "medium",
 "question": "The requirements are clear and stable, but the system is very large and complex. Which approach do the rules of thumb suggest?",
 "options": [
  "Evolutionary",
  "Incremental",
  "One-shot",
  "Throw-away prototyping"
 ],
 "answer": 1,
 "why": [
  "This is for high uncertainty.",
  "IF complexity is high but uncertainty is not, THEN use an incremental approach.",
  "This is for low uncertainty and low complexity.",
  "Prototypes help when something must be learnt; here the requirements are clear."
 ],
 "hint": "Judge uncertainty first, then complexity."
},
{
 "id": "q4-09",
 "topic": "4.8",
 "type": "idea",
 "level": "hard",
 "question": "Which combination of construction and installation does **not** work, according to the slide?",
 "options": [
  "Evolutionary construction, one-shot installation",
  "One-shot construction, incremental installation",
  "Evolutionary construction, incremental installation",
  "Incremental construction, evolutionary installation"
 ],
 "answer": 3,
 "why": [
  "Possible: build by learning, install once.",
  "Possible: build everything, then hand it over in parts.",
  "Possible: any installation works with evolutionary construction.",
  "Evolutionary installation implies evolutionary construction."
 ],
 "hint": "What does an evolving installation need?"
},
{
 "id": "q5-01",
 "topic": "5.1",
 "type": "concept",
 "level": "easy",
 "question": "A task was estimated at 15 days but really needed 10. It was finished on day 15. Which law explains this?",
 "options": [
  "Parkinson's Law",
  "Weinberg's Zeroth Law",
  "Boehm's Law",
  "Humphrey's Law"
 ],
 "answer": 0,
 "why": [
  "\"Work expands to fill the time available.\"",
  "This says that without a reliability requirement any other requirement can be met.",
  "Boehm is linked to COCOMO and the cost of late errors, not to this effect.",
  "This says that users do not know what they want until they see it working."
 ],
 "hint": "The work filled the available time."
},
{
 "id": "q5-02",
 "topic": "5.2",
 "type": "method",
 "level": "easy",
 "question": "A company has **no past project data**. Which estimating approach fits?",
 "options": [
  "Top-down",
  "COCOMO",
  "Bottom-up",
  "Analogy"
 ],
 "answer": 2,
 "why": [
  "It needs past data to connect effort drivers with effort.",
  "It is parametric: it is built on productivity data.",
  "Break the work into small tasks and add up their estimates. It needs no past data.",
  "It compares the new project with finished ones, so it needs past cases."
 ],
 "hint": "Three of the four rely on earlier projects."
},
{
 "id": "q5-03",
 "topic": "5.2",
 "type": "spot",
 "level": "medium",
 "question": "\"In bottom-up estimating I split the work until each piece takes one team about two months.\" What is wrong?",
 "options": [
  "Bottom-up estimating does not split the work",
  "Pieces should take one person one or two weeks",
  "Pieces should each take the same number of days",
  "Splitting should stop at the level of whole phases"
 ],
 "answer": 1,
 "why": [
  "Splitting the work is exactly what it does.",
  "Stop when you get to what one person can do in one or two weeks.",
  "The pieces do not have to be equal.",
  "Phases are far too big for a reliable estimate."
 ],
 "hint": "What is the stopping rule on the slide?"
},
{
 "id": "q5-04",
 "topic": "5.3",
 "type": "calc",
 "level": "medium",
 "question": "Target project: 7 inputs, 15 outputs. Source A: 8 inputs, 17 outputs. Source B: 5 inputs, 10 outputs. What is the Euclidean distance to the **closer** source?",
 "options": [
  "3.00",
  "5.39",
  "5.00",
  "2.24"
 ],
 "answer": 3,
 "why": [
  "This adds 1 + 2 without squaring and taking the root.",
  "This is the distance to B, which is farther away.",
  "This is 1² + 2² without the square root.",
  "Source A: √(1² + 2²) = √5 = 2.24. Source B is at 5.39."
 ],
 "hint": "Square the differences, add them, take the root.",
 "checks": [
  [
   "Math.sqrt(1+4)",
   2.24
  ],
  [
   "Math.sqrt(4+25)",
   5.39
  ]
 ]
},
{
 "id": "q5-05",
 "topic": "5.4",
 "type": "concept",
 "level": "easy",
 "question": "A user asks for an account balance and sees it on the screen. No file is updated. Which IFPUG function type is this?",
 "options": [
  "External inquiry (EQ)",
  "External input (EI)",
  "External output (EO)",
  "External interface file (EIF)"
 ],
 "answer": 0,
 "why": [
  "User-initiated, provides information and does not update files.",
  "Input transactions update internal computer files.",
  "These extract data and generally create reports.",
  "This is a datastore of another application, not a transaction."
 ],
 "hint": "Does it update? Is it a report?"
},
{
 "id": "q5-06",
 "topic": "5.4",
 "type": "calc",
 "level": "medium",
 "question": "Use the IFPUG weights: EI medium 4, EO high 7, EQ low 3, LIF medium 10, EIF low 5. A system has 3 medium EI, 2 high EO, 4 low EQ, 2 medium LIF and 1 low EIF. How many function points?",
 "options": [
  "12",
  "58",
  "43",
  "63"
 ],
 "answer": 3,
 "why": [
  "This only counts the functions and ignores the weights.",
  "This leaves out the external interface file.",
  "This leaves out the internal files (20 points).",
  "12 + 14 + 12 + 20 + 5 = 63."
 ],
 "hint": "Multiply each count by its weight, then add.",
 "checks": [
  [
   "3*4+2*7+4*3+2*10+1*5",
   63
  ],
  [
   "3+2+4+2+1",
   12
  ],
  [
   "63-5",
   58
  ],
  [
   "63-20",
   43
  ]
 ]
},
{
 "id": "q5-07",
 "topic": "5.4",
 "type": "idea",
 "level": "hard",
 "question": "Your payroll program **reads** a personnel file that is maintained by the personnel system. How do you count this file?",
 "options": [
  "As a logical internal file",
  "As an external inquiry",
  "As an external interface file",
  "Not at all, because it is only read"
 ],
 "answer": 2,
 "why": [
  "That is a datastore created and accessed by the target system itself.",
  "An inquiry is a transaction started by a user, not a datastore.",
  "The datastore is maintained by a different application.",
  "Files of other applications are counted, as EIF."
 ],
 "hint": "Whose file is it?"
},
{
 "id": "q5-08",
 "topic": "5.5",
 "type": "calc",
 "level": "medium",
 "question": "Mark II weights are 0.58 (input), 1.66 (entity types) and 0.26 (output). A transaction has 10 input items, accesses 2 entity types and has 20 output items. What is its size?",
 "options": [
  "17.52 FP",
  "14.32 FP",
  "32.00 FP",
  "11.00 FP"
 ],
 "answer": 1,
 "why": [
  "This swaps the weights of input and output.",
  "5.80 + 3.32 + 5.20 = 14.32.",
  "This adds the counts without weights.",
  "This leaves out the entity types."
 ],
 "hint": "Entities get the biggest weight.",
 "checks": [
  [
   "10*.58+2*1.66+20*.26",
   14.32
  ],
  [
   "20*.58+2*1.66+10*.26",
   17.52
  ],
  [
   "10*.58+20*.26",
   11
  ]
 ]
},
{
 "id": "q5-09",
 "topic": "5.6",
 "type": "calc",
 "level": "medium",
 "question": "A car-park gate component receives a sensor signal, reads the free-space count from storage, writes the new count to storage, commands the barrier and updates a display. What is its COSMIC size?",
 "options": [
  "5 Cfsu",
  "4 Cfsu",
  "3 Cfsu",
  "2 Cfsu"
 ],
 "answer": 0,
 "why": [
  "1 entry, 1 read, 1 write and 2 exits; each counts 1.",
  "This misses one of the two exits (barrier and display).",
  "This leaves out the read and the write, which also count.",
  "This counts only the storage movements."
 ],
 "hint": "Count every movement in, out, from storage and to storage.",
 "checks": [
  [
   "1+1+1+2",
   5
  ]
 ]
},
{
 "id": "q5-10",
 "topic": "5.7",
 "type": "calc",
 "level": "medium",
 "question": "COCOMO 81, organic system: c = 2.4, k = 1.05. The program has 12,000 lines of code, and 12^1.05^ = 13.59. What is the nominal effort?",
 "options": [
  "28.8 person-months",
  "32.6 person-months",
  "30.2 person-months",
  "13.6 person-months"
 ],
 "answer": 1,
 "why": [
  "This is 2.4 × 12 and ignores the exponent.",
  "Size = 12 kloc. 2.4 × 13.59 = 32.6.",
  "This multiplies 2.4 × 12 × 1.05: the exponent was used as a factor.",
  "This forgets to multiply by c."
 ],
 "hint": "Size is in thousands of lines. Compute the power first.",
 "checks": [
  [
   "2.4*Math.pow(12,1.05)",
   32.6
  ],
  [
   "2.4*12",
   28.8
  ],
  [
   "2.4*12*1.05",
   30.2
  ],
  [
   "Math.pow(12,1.05)",
   13.6
  ]
 ]
},
{
 "id": "q5-11",
 "topic": "5.7",
 "type": "idea",
 "level": "medium",
 "question": "Why is the exponent k in COCOMO 81 larger than 1?",
 "options": [
  "Larger projects reuse a larger share of old code",
  "Smaller projects always have less able developers",
  "Larger projects need disproportionately more effort",
  "It converts lines of code into thousands of lines"
 ],
 "answer": 2,
 "why": [
  "Reuse would lower the effort per line.",
  "Capability is handled by the multipliers, not by k.",
  "Bigger projects have larger management overheads.",
  "Size is converted by dividing by 1,000."
 ],
 "hint": "What happens to effort per kloc when the size doubles?"
},
{
 "id": "q5-12",
 "topic": "5.8",
 "type": "calc",
 "level": "hard",
 "question": "COCOMO II: the five scale factor values are 1.24, 5.07, 2.83, 2.19 and 6.24. With $sf = 0.91 + 0.01\\times\\sum$, what is the exponent sf?",
 "options": [
  "18.4800",
  "0.1757",
  "2.6670",
  "1.0857"
 ],
 "answer": 3,
 "why": [
  "This adds 17.57 to 0.91 without the factor 0.01.",
  "This leaves out the constant 0.91.",
  "This multiplies the sum by 0.1 instead of 0.01.",
  "The sum is 17.57. 0.91 + 0.1757 = 1.0857."
 ],
 "hint": "Add the five values first.",
 "checks": [
  [
   "0.91+0.01*(1.24+5.07+2.83+2.19+6.24)",
   1.0857
  ],
  [
   "0.91+17.57",
   18.48
  ],
  [
   "0.91+1.757",
   2.667
  ]
 ]
},
{
 "id": "q5-13",
 "topic": "5.8",
 "type": "spot",
 "level": "hard",
 "question": "\"In COCOMO II, I multiplied the effort by all five scale factors.\" What is the mistake?",
 "options": [
  "Scale factors are added and used in the exponent",
  "Scale factors belong to COCOMO 81 and not to this",
  "Scale factors must be multiplied by 2.94 one by one",
  "Scale factors are used only when they are nominal"
 ],
 "answer": 0,
 "why": [
  "Only the effort multipliers are multiplied with the effort.",
  "COCOMO 81 has a fixed k; scale factors are part of COCOMO II.",
  "2.94 is the constant A and is used once.",
  "All five are used, whatever their rating."
 ],
 "hint": "Two kinds of drivers: one goes up, one goes beside."
},
{
 "id": "q5-14",
 "topic": "5.9",
 "type": "method",
 "level": "medium",
 "question": "You must size **embedded real-time** software whose components exchange data with peers and with other layers. Which counting technique was designed for this?",
 "options": [
  "Mark II function points",
  "IFPUG function points",
  "COSMIC function points",
  "COCOMO 81 multipliers"
 ],
 "answer": 2,
 "why": [
  "These were designed for information systems and are mainly used in the UK.",
  "These were designed for information systems.",
  "It extends function points to embedded systems with layers and peer components.",
  "These adjust effort; they do not count size."
 ],
 "hint": "Entries, exits, reads and writes."
},
{
 "id": "q6-01",
 "topic": "6.1",
 "type": "concept",
 "level": "easy",
 "question": "When is a project complete, according to the assumptions behind activity networks?",
 "options": [
  "When the critical activities are completed",
  "When all its activities are completed",
  "When its last milestone has started",
  "When at least one activity is completed"
 ],
 "answer": 1,
 "why": [
  "Non-critical activities have to be done too.",
  "The project ends only when every activity has ended.",
  "Milestones have zero duration; completion depends on all activities.",
  "At least one activity *ready to start* is the condition for starting."
 ],
 "hint": "Start needs one, finish needs …"
},
{
 "id": "q6-02",
 "topic": "6.2",
 "type": "concept",
 "level": "medium",
 "question": "Boxes at the top of a diagram are products such as \"User manuals\". Below them are activities such as \"write text\". What is this structure?",
 "options": [
  "A work breakdown structure",
  "A product breakdown structure",
  "A resource breakdown chart",
  "A hybrid approach"
 ],
 "answer": 3,
 "why": [
  "A pure WBS lists only work items.",
  "A pure PBS lists only products.",
  "This would show people and equipment.",
  "Products at the top level, activities under each product."
 ],
 "hint": "Nouns on top, verbs below."
},
{
 "id": "q6-03",
 "topic": "6.3",
 "type": "concept",
 "level": "medium",
 "question": "A temporary system can stop only when the cutover to the new system **starts**. Which type of link is this?",
 "options": [
  "Start to finish",
  "Finish to start",
  "Start to start",
  "Finish to finish"
 ],
 "answer": 0,
 "why": [
  "One activity cannot finish until the other one starts.",
  "This is the usual link: B starts after A finishes.",
  "Both ends in the link would be starts.",
  "Both ends in the link would be finishes."
 ],
 "hint": "Which end of each activity is mentioned?"
},
{
 "id": "q6-04",
 "topic": "6.4",
 "type": "calc",
 "level": "easy",
 "question": "Three activities must finish before activity X can start. Their earliest finish days are 9, 12 and 7. What is the earliest start of X?",
 "options": [
  "Day 7",
  "Day 9",
  "Day 28",
  "Day 12"
 ],
 "answer": 3,
 "why": [
  "The smallest value is used in the backward pass, for LS values.",
  "The activity that finishes on day 12 would not be finished.",
  "The activities run in parallel, so their times are not added.",
  "In the forward pass take the largest EF of the previous activities."
 ],
 "hint": "X has to wait for the slowest one.",
 "checks": [
  [
   "Math.max(9,12,7)",
   12
  ],
  [
   "9+12+7",
   28
  ]
 ]
},
{
 "id": "q6-05",
 "topic": "6.4",
 "type": "calc",
 "level": "medium",
 "question": "Activity M is followed by N (LS = 14) and P (LS = 11). M takes 4 days. What are LF and LS of M?",
 "options": [
  "LF = 14, LS = 10",
  "LF = 11, LS = 15",
  "LF = 11, LS = 7",
  "LF = 25, LS = 21"
 ],
 "answer": 2,
 "why": [
  "This uses the largest LS, so P would start late.",
  "LS is LF minus the duration, not plus.",
  "Backward pass: take the smallest LS of the following activities, 11. LS = 11 − 4 = 7.",
  "The two LS values must not be added."
 ],
 "hint": "Going backwards, take the smallest.",
 "checks": [
  [
   "Math.min(14,11)-4",
   7
  ],
  [
   "14-4",
   10
  ]
 ]
},
{
 "id": "q6-06",
 "topic": "6.5",
 "type": "calc",
 "level": "easy",
 "question": "An activity has ES = 5, LF = 30 and a duration of 10 days. What is its float?",
 "options": [
  "25 days",
  "15 days",
  "20 days",
  "35 days"
 ],
 "answer": 1,
 "why": [
  "This is LF − ES and forgets the duration.",
  "Float = LF − ES − duration = 30 − 5 − 10 = 15.",
  "This is the latest start, 30 − 10.",
  "This adds the duration instead of subtracting it."
 ],
 "hint": "Time window minus the time needed.",
 "checks": [
  [
   "30-5-10",
   15
  ],
  [
   "30-5",
   25
  ],
  [
   "30-10",
   20
  ],
  [
   "30-5+10",
   35
  ]
 ]
},
{
 "id": "q6-07",
 "topic": "6.5",
 "type": "calc",
 "level": "hard",
 "question": "Activity B has EF = 4 and LF = 9. The next activity has ES = 7. What are the free float and the interfering float of B?",
 "options": [
  "Free 3, interfering 2",
  "Free 5, interfering 3",
  "Free 2, interfering 3",
  "Free 3, interfering 5"
 ],
 "answer": 0,
 "why": [
  "Free float = 7 − 4 = 3. Total float = 9 − 4 = 5. Interfering float = 5 − 3 = 2.",
  "5 is the total float, not the free float.",
  "The two values are swapped.",
  "5 is the total float; interfering = total − free."
 ],
 "hint": "Free float compares with the next earliest start.",
 "checks": [
  [
   "7-4",
   3
  ],
  [
   "(9-4)-(7-4)",
   2
  ]
 ]
},
{
 "id": "q6-08",
 "topic": "6.5",
 "type": "false",
 "level": "medium",
 "question": "Which statement about the critical path is **FALSE**?",
 "options": [
  "There can be more than one critical path",
  "Its activities have zero float",
  "A delay on it delays the whole project",
  "It is the path with the most activities"
 ],
 "answer": 3,
 "why": [
  "True: two paths can have the same longest length.",
  "True when the end date is the calculated earliest finish.",
  "True: there is no spare time on it.",
  "It is the path that takes the longest time. The number of activities does not matter."
 ],
 "hint": "Length is measured in time."
},
{
 "id": "q6-09",
 "topic": "6.6",
 "type": "idea",
 "level": "hard",
 "question": "The critical path takes 13 weeks. The next longest path takes 11 weeks and does **not** contain activity F. F is on the critical path and is shortened by 4 weeks. How long is the project now?",
 "options": [
  "9 weeks",
  "13 weeks",
  "11 weeks",
  "7 weeks"
 ],
 "answer": 2,
 "why": [
  "This looks only at the old critical path; the other path still takes 11 weeks.",
  "F was critical, so shortening it does help.",
  "The old path now takes 9 weeks, so the 11-week path becomes critical.",
  "This subtracts 4 from the other path, which does not contain F."
 ],
 "hint": "After a change, look for a new critical path.",
 "checks": [
  [
   "Math.max(13-4,11)",
   11
  ]
 ]
},
{
 "id": "q7-01",
 "topic": "7.1",
 "type": "concept",
 "level": "medium",
 "question": "Which definition says that a risk can also have a **positive** effect?",
 "options": [
  "PRINCE2",
  "PM-BOK",
  "ISO 12207",
  "Step Wise"
 ],
 "answer": 1,
 "why": [
  "It speaks of exposure to the adverse consequences of future events.",
  "\"… has a positive or negative effect on a project's objectives.\"",
  "This standard describes life-cycle processes.",
  "This is a planning approach and does not give this definition."
 ],
 "hint": "The other well-known definition uses the word \"adverse\"."
},
{
 "id": "q7-02",
 "topic": "7.2",
 "type": "method",
 "level": "medium",
 "question": "Users keep asking for small extras that nobody really needs (\"gold plating\"). Which risk reduction technique from Boehm's list fits best?",
 "options": [
  "Requirements scrubbing",
  "Job matching and training",
  "Benchmarking of products",
  "Simulation and tuning"
 ],
 "answer": 0,
 "why": [
  "Scrubbing removes features that are not needed.",
  "This is for personnel shortfalls.",
  "This is for externally supplied components.",
  "This is for real-time performance problems."
 ],
 "hint": "Clean the list of requirements."
},
{
 "id": "q7-03",
 "topic": "7.3",
 "type": "calc",
 "level": "easy",
 "question": "Risk A: damage £50,000, probability 0.1. Risk B: damage £8,000, probability 0.7. Which statement is right?",
 "options": [
  "A has the higher exposure, £50,000",
  "A has the higher exposure, £5,000",
  "B has the higher exposure, £5,600",
  "B has the higher exposure, £8,700"
 ],
 "answer": 2,
 "why": [
  "This is the damage without the probability.",
  "£5,000 is correct for A, but B has £5,600.",
  "Risk exposure: A = 5,000; B = 5,600.",
  "8,000 must be multiplied by 0.7, not increased by 700."
 ],
 "hint": "Exposure = damage × probability.",
 "checks": [
  [
   "50000*0.1",
   5000
  ],
  [
   "8000*0.7",
   5600
  ]
 ]
},
{
 "id": "q7-04",
 "topic": "7.4",
 "type": "calc",
 "level": "medium",
 "question": "A risk of £60,000 has a probability of 25%. A measure that costs £3,000 lowers the probability to 10%. What is the risk reduction leverage?",
 "options": [
  "3",
  "5",
  "2",
  "0.33"
 ],
 "answer": 0,
 "why": [
  "(15,000 − 6,000) ÷ 3,000 = 3. It is above 1, so the measure is worth doing.",
  "This is 15,000 ÷ 3,000 and forgets the exposure that remains.",
  "This is 6,000 ÷ 3,000: only the exposure that remains.",
  "The fraction is upside down."
 ],
 "hint": "Subtract the exposures, then divide by the cost of the measure.",
 "checks": [
  [
   "(60000*.25-60000*.1)/3000",
   3
  ],
  [
   "60000*.25/3000",
   5
  ],
  [
   "60000*.1/3000",
   2
  ],
  [
   "3000/9000",
   0.33
  ]
 ]
},
{
 "id": "q7-05",
 "topic": "7.4",
 "type": "method",
 "level": "medium",
 "question": "A company buys insurance against fire damage. Which risk strategy is this?",
 "options": [
  "Risk avoidance",
  "Risk transfer",
  "Risk acceptance",
  "Risk reduction"
 ],
 "answer": 1,
 "why": [
  "Avoidance means not doing the risky thing at all.",
  "The financial consequence is passed to somebody else.",
  "Acceptance means doing nothing because the damage costs less than the action.",
  "The probability of a fire stays the same."
 ],
 "hint": "Who pays after the fire?"
},
{
 "id": "q7-06",
 "topic": "7.5",
 "type": "calc",
 "level": "easy",
 "question": "An activity has the estimates a = 6, m = 9 and b = 18 days. What are the expected duration and the standard deviation?",
 "options": [
  "11 days and 2 days",
  "10 days and 12 days",
  "9 days and 4 days",
  "10 days and 2 days"
 ],
 "answer": 3,
 "why": [
  "11 is the simple average (6 + 9 + 18) ÷ 3.",
  "12 is b − a without dividing by 6.",
  "9 is the most likely value, and 4 divides b − a by 3.",
  "(6 + 36 + 18) ÷ 6 = 10 and (18 − 6) ÷ 6 = 2."
 ],
 "hint": "The most likely value counts four times.",
 "checks": [
  [
   "(6+4*9+18)/6",
   10
  ],
  [
   "(18-6)/6",
   2
  ],
  [
   "(6+9+18)/3",
   11
  ],
  [
   "12/3",
   4
  ]
 ]
},
{
 "id": "q7-07",
 "topic": "7.5",
 "type": "calc",
 "level": "medium",
 "question": "Three activities follow each other. Their standard deviations are 1, 1 and 3 days. What is the standard deviation of the chain?",
 "options": [
  "3.32 days",
  "5.00 days",
  "11.00 days",
  "1.67 days"
 ],
 "answer": 0,
 "why": [
  "√(1² + 1² + 3²) = √11 = 3.32.",
  "Standard deviations must not be added directly.",
  "This is the sum of the squares without the root.",
  "This is the average of the three values."
 ],
 "hint": "Square, add, take the root.",
 "checks": [
  [
   "Math.sqrt(11)",
   3.32
  ],
  [
   "5/3",
   1.67
  ]
 ]
},
{
 "id": "q7-08",
 "topic": "7.6",
 "type": "calc",
 "level": "hard",
 "question": "A chain has $t_e$ = 40 days and $s$ = 5 days. The target is 45 days. What is the probability of **meeting** the target?",
 "options": [
  "About 16%",
  "About 50%",
  "About 98%",
  "About 84%"
 ],
 "answer": 3,
 "why": [
  "This is the probability of **not** meeting the target.",
  "This would be right for a target of 40 days (z = 0).",
  "This belongs to z = 2.",
  "z = (45 − 40) ÷ 5 = 1. The risk of missing the target is about 16%, so 84% is the chance of meeting it."
 ],
 "hint": "Compute z, then check which probability is asked for.",
 "checks": [
  [
   "(45-40)/5",
   1
  ]
 ]
},
{
 "id": "q7-09",
 "topic": "7.7",
 "type": "calc",
 "level": "medium",
 "question": "The critical chain has two activities with comfort zones of 5 weeks and 1 week. How long is the project buffer?",
 "options": [
  "6 weeks",
  "3 weeks",
  "5 weeks",
  "2.5 weeks"
 ],
 "answer": 1,
 "why": [
  "This uses the whole sum; pooled safety is cut to 50%.",
  "50% of the sum of the comfort zones: 0.5 × 6 = 3.",
  "This takes the largest comfort zone.",
  "This takes half of only the largest comfort zone."
 ],
 "hint": "Add, then halve.",
 "checks": [
  [
   "0.5*(5+1)",
   3
  ],
  [
   "0.5*5",
   2.5
  ]
 ]
},
{
 "id": "q7-10",
 "topic": "7.7",
 "type": "method",
 "level": "medium",
 "question": "The team has used 45% of the project buffer. What should it do now?",
 "options": [
  "Execute a plan",
  "Take no action",
  "Formulate a plan",
  "Increase the buffer"
 ],
 "answer": 2,
 "why": [
  "This is for the red zone, the last 33%.",
  "This is for the green zone, the first 33%.",
  "45% lies in the amber zone (33–66%): the plan is formulated but not yet executed.",
  "This is not one of the actions on the slide."
 ],
 "hint": "Green, amber or red?"
},
{
 "id": "q8-01",
 "topic": "8.1",
 "type": "spot",
 "level": "medium",
 "question": "In a resource list a planner writes the resource type \"software developers\". Why is this a poor choice?",
 "options": [
  "The members are not interchangeable",
  "People are not counted as a resource",
  "The type should name one single person",
  "Only equipment can have a resource type"
 ],
 "answer": 0,
 "why": [
  "Members of a type should be able to replace each other, as \"VB programmers\" can.",
  "Labour is the first resource on the list.",
  "Individuals are chosen later; first you plan with types.",
  "Any resource can be grouped into types."
 ],
 "hint": "Can any member of the group do the work of any other?"
},
{
 "id": "q8-02",
 "topic": "8.2",
 "type": "calc",
 "level": "medium",
 "question": "The need for analysts per week is 2, 3, 2, 4, 2, 5, 3. After smoothing, 3 analysts are employed and the work lasts 8 weeks. What percentage of the paid time is used after smoothing?",
 "options": [
  "60.0%",
  "87.5%",
  "100.0%",
  "70.0%"
 ],
 "answer": 1,
 "why": [
  "This is the value before smoothing: 21 ÷ (5 × 7).",
  "The work is 21 analyst-weeks. Paid: 3 × 8 = 24. 21 ÷ 24 = 87.5%.",
  "24 analyst-weeks are paid but only 21 are needed.",
  "This is 21 ÷ 30 and does not match 3 people for 8 weeks."
 ],
 "hint": "Add up the work, then divide by people × weeks.",
 "checks": [
  [
   "(2+3+2+4+2+5+3)/(3*8)*100",
   87.5
  ],
  [
   "21/35*100",
   60
  ],
  [
   "21/30*100",
   70
  ]
 ]
},
{
 "id": "q8-03",
 "topic": "8.2",
 "type": "false",
 "level": "medium",
 "question": "Which statement about smoothing a resource histogram is **FALSE**?",
 "options": [
  "It moves activities within their float",
  "It aims at a constant number of staff",
  "It reduces the total amount of work",
  "It may extend the length of the project"
 ],
 "answer": 2,
 "why": [
  "True: this lowers the peaks without changing the end date.",
  "True: staff are usually employed for a continuous block of time.",
  "The work is the same; it is only spread more evenly.",
  "True when the float is not enough."
 ],
 "hint": "What stays the same in the before and after chart?"
},
{
 "id": "q8-04",
 "topic": "8.3",
 "type": "method",
 "level": "hard",
 "question": "Use Burman's priority list. P: 5 days, float 0. Q: 2 days, float 0. R: 1 day, float 6. S: 4 days, float 2. In which order do they get the scarce resource?",
 "options": [
  "Q, P, S, R",
  "P, Q, R, S",
  "R, Q, S, P",
  "Q, P, R, S"
 ],
 "answer": 3,
 "why": [
  "This orders the non-critical ones by float; in Burman's list the shortest non-critical activity comes first.",
  "The shortest critical activity comes first, and Q is shorter than P.",
  "This orders only by duration and forgets the critical activities.",
  "Shortest critical (Q), other critical (P), shortest non-critical (R), then the non-critical one with least float (S)."
 ],
 "hint": "Critical before non-critical, short before long."
},
{
 "id": "q8-05",
 "topic": "8.4",
 "type": "method",
 "level": "medium",
 "question": "Two activities need the same tester, so one must wait. What does the slide recommend?",
 "options": [
  "Add a new link to the activity network",
  "Delete one of the two activities",
  "Amend the dates on the schedule",
  "Change the logic of the critical path"
 ],
 "answer": 2,
 "why": [
  "The slide says it is best not to add resource constraints to the network.",
  "Both activities are still needed.",
  "Extra links make the network messy and remain when the constraint has gone.",
  "The critical path follows from durations and dependencies."
 ],
 "hint": "Where should a temporary constraint be recorded?"
},
{
 "id": "q8-06",
 "topic": "8.5",
 "type": "concept",
 "level": "easy",
 "question": "Which chart can never go down from one week to the next?",
 "options": [
  "The weekly cost profile",
  "The resource histogram",
  "The sprint burndown chart",
  "The cumulative cost chart"
 ],
 "answer": 3,
 "why": [
  "It rises and falls with the number of staff.",
  "It rises and falls with the need for staff.",
  "It is meant to go down as work is finished.",
  "It shows the total spent so far, which only grows."
 ],
 "hint": "Think of a running total."
},
{
 "id": "q9-01",
 "topic": "9.1",
 "type": "concept",
 "level": "medium",
 "question": "Through whom does the project manager **formally** report to the client?",
 "options": [
  "The steering committee",
  "The team leaders",
  "The quality control section",
  "Nobody, the line is direct"
 ],
 "answer": 0,
 "why": [
  "The formal line is project manager → steering committee → client.",
  "They report to the project manager.",
  "This is section staff below the team leaders.",
  "The direct line on the slide is dotted: an informal link."
 ],
 "hint": "Look at the reporting structure from the bottom to the top."
},
{
 "id": "q9-02",
 "topic": "9.2",
 "type": "concept",
 "level": "easy",
 "question": "In RAG reporting, what does **amber** mean?",
 "options": [
  "Not on target, recoverable only with difficulty",
  "Not on target but recoverable",
  "On target with some small risks",
  "Not on target and not recoverable"
 ],
 "answer": 1,
 "why": [
  "This is red.",
  "These are the slide's words for amber.",
  "\"On target\" is green.",
  "This is not one of the three definitions."
 ],
 "hint": "Red is the one \"with difficulty\"."
},
{
 "id": "q9-03",
 "topic": "9.3",
 "type": "method",
 "level": "medium",
 "question": "Which chart shows how the **forecast** completion dates have changed over the life of the project?",
 "options": [
  "Gantt chart",
  "Slip chart",
  "Cost profile",
  "Timeline"
 ],
 "answer": 3,
 "why": [
  "It shows progress at one moment.",
  "It adds a line to the Gantt chart, also for one moment.",
  "It shows spending per week.",
  "It records planned time across and actual time down, so changes of the forecast can be seen."
 ],
 "hint": "Which one has two time axes?"
},
{
 "id": "q9-04",
 "topic": "9.4",
 "type": "calc",
 "level": "easy",
 "question": "Today EV = £80,000, PV = £100,000 and AC = £70,000. What is the state of the project?",
 "options": [
  "Behind schedule and over budget",
  "Ahead of schedule and within budget",
  "Behind schedule and within budget",
  "Ahead of schedule and over budget"
 ],
 "answer": 2,
 "why": [
  "EV is larger than AC, so the work cost less than budgeted.",
  "EV is smaller than PV, so less has been done than planned.",
  "SV = 80 − 100 = −20 (behind). CV = 80 − 70 = +10 (within budget).",
  "Both signs are the wrong way round."
 ],
 "hint": "Every formula starts with EV.",
 "checks": [
  [
   "80-100",
   -20
  ],
  [
   "80-70",
   10
  ]
 ]
},
{
 "id": "q9-05",
 "topic": "9.4",
 "type": "calc",
 "level": "medium",
 "question": "The total budget (BAC) is £200,000. So far EV = £80,000 and AC = £100,000. What is the estimate at completion (EAC)?",
 "options": [
  "£160,000",
  "£250,000",
  "£220,000",
  "£200,000"
 ],
 "answer": 1,
 "why": [
  "This multiplies by CPI. An over-spending project cannot become cheaper.",
  "CPI = 80 ÷ 100 = 0.8. EAC = BAC ÷ CPI = 200,000 ÷ 0.8 = 250,000.",
  "This adds only the present overspend of £20,000.",
  "This is the old budget; CPI shows that costs are higher."
 ],
 "hint": "Find CPI first, then divide.",
 "checks": [
  [
   "200000/(80/100)",
   250000
  ],
  [
   "200000*.8",
   160000
  ],
  [
   "200000+20000",
   220000
  ]
 ]
},
{
 "id": "q9-06",
 "topic": "9.4",
 "type": "calc",
 "level": "hard",
 "question": "A project was planned as: specify 5 days, code 8 days, test 6 days. Today everything should be finished. Testing has not started. Specifying really took 3 days and coding 4 days. What is the CPI?",
 "options": [
  "1.86",
  "0.68",
  "0.54",
  "2.71"
 ],
 "answer": 0,
 "why": [
  "EV = 5 + 8 = 13. AC = 3 + 4 = 7. CPI = 13 ÷ 7 = 1.86.",
  "This is SPI = 13 ÷ 19.",
  "This is 7 ÷ 13: the fraction is upside down.",
  "This is 19 ÷ 7 and uses PV instead of EV."
 ],
 "hint": "EV uses the *budgets* of the finished work.",
 "checks": [
  [
   "13/7",
   1.86
  ],
  [
   "13/19",
   0.68
  ],
  [
   "7/13",
   0.54
  ],
  [
   "19/7",
   2.71
  ]
 ]
},
{
 "id": "q9-07",
 "topic": "9.4",
 "type": "calc",
 "level": "medium",
 "question": "The 50/50 rule is used. Two tasks each have a budget of £8,000. One is finished; the other one was started yesterday. What is the earned value?",
 "options": [
  "£8,000",
  "£16,000",
  "£4,000",
  "£12,000"
 ],
 "answer": 3,
 "why": [
  "This is the 0/100 rule: nothing until completion.",
  "This gives full value to a task that is not finished.",
  "This counts only the started task.",
  "8,000 for the finished task and 50% of 8,000 for the started one."
 ],
 "hint": "Half at the start, half on completion.",
 "checks": [
  [
   "8000+0.5*8000",
   12000
  ]
 ]
},
{
 "id": "q9-08",
 "topic": "9.5",
 "type": "idea",
 "level": "hard",
 "question": "A manager says: \"We planned to spend £40,000 by today and spent only £36,000, so we are doing well.\" The work completed is worth £30,000. What is the best reply?",
 "options": [
  "We are behind schedule but within budget",
  "We are on schedule and under budget",
  "We are behind schedule and over budget",
  "We cannot say anything without the BAC"
 ],
 "answer": 2,
 "why": [
  "CV = 30 − 36 is negative, so the completed work cost too much.",
  "EV is £10,000 below PV.",
  "SV = 30 − 40 = −10 and CV = 30 − 36 = −6. Spending must be compared with EV.",
  "SV and CV need only EV, PV and AC. BAC is needed for EAC."
 ],
 "hint": "What was *earned*?",
 "checks": [
  [
   "30-40",
   -10
  ],
  [
   "30-36",
   -6
  ]
 ]
},
{
 "id": "q9-09",
 "topic": "9.6",
 "type": "method",
 "level": "medium",
 "question": "A project is late. The deadline cannot be renegotiated. What should the manager try next?",
 "options": [
  "Shorten the activities with most float",
  "Shorten the critical path",
  "Write a new business case for sponsors",
  "Lower the quality of the final testing"
 ],
 "answer": 1,
 "why": [
  "Work on non-critical activities does not bring the end forward.",
  "This is the second step on the slide: overtime, re-allocated staff or more staff.",
  "This is not a step for getting back on track.",
  "This is not on the slide's list."
 ],
 "hint": "Which activities decide the end date?"
},
{
 "id": "q9-10",
 "topic": "9.7",
 "type": "concept",
 "level": "medium",
 "question": "A requested change has been assessed and its cost is known. Who decides whether to go ahead?",
 "options": [
  "User management",
  "The developer who assessed it",
  "The configuration librarian",
  "Development management"
 ],
 "answer": 0,
 "why": [
  "Development management reports the cost; user management decides.",
  "The developer only assesses practicality and cost.",
  "The librarian administers procedures and master copies.",
  "It passes on the cost and authorizes the developers after the decision."
 ],
 "hint": "Who benefits and pays?"
},
{
 "id": "q10-01",
 "topic": "10.1",
 "type": "false",
 "level": "easy",
 "question": "Which is **NOT** one of the five processes that ISO 12207 identifies on the slide?",
 "options": [
  "Acquisition",
  "Maintenance",
  "Operation",
  "Procurement"
 ],
 "answer": 3,
 "why": [
  "This is one of the five: the customer's side.",
  "This is one of the five.",
  "This is one of the five.",
  "The five are acquisition, supply, operation, maintenance and development."
 ],
 "hint": "The customer's process has another name."
},
{
 "id": "q10-02",
 "topic": "10.2",
 "type": "method",
 "level": "medium",
 "question": "Requirements are vague and will change often. Which contract is easiest to change, although the customer carries the risk?",
 "options": [
  "Time and materials",
  "Fixed price",
  "Fixed price per delivered unit",
  "Negotiated tendering"
 ],
 "answer": 0,
 "why": [
  "Changes are easy, but the customer absorbs the risk of poorly defined or changing requirements.",
  "Requirements are hard to modify and the supplier carries the estimating risk.",
  "It handles new requirements, but how to charge *changed* ones is a problem.",
  "This is a way to choose a supplier, not a type of payment."
 ],
 "hint": "The customer pays for the hours that are used."
},
{
 "id": "q10-03",
 "topic": "10.3",
 "type": "calc",
 "level": "hard",
 "question": "Prices per FP: the first 2,000 cost \\$967 each, FPs 2,001–2,500 cost \\$1,019 each. What is the price of 2,300 FPs?",
 "options": [
  "\\$2,343,700",
  "\\$2,224,100",
  "\\$2,239,700",
  "\\$1,934,000"
 ],
 "answer": 2,
 "why": [
  "This charges all 2,300 at \\$1,019; the higher price applies only inside its band.",
  "This charges all 2,300 at \\$967.",
  "2,000 × 967 = 1,934,000 and 300 × 1,019 = 305,700. Together 2,239,700.",
  "This leaves out the last 300 FPs."
 ],
 "hint": "It works like income tax bands.",
 "checks": [
  [
   "2000*967+300*1019",
   2239700
  ],
  [
   "2300*1019",
   2343700
  ],
  [
   "2300*967",
   2224100
  ]
 ]
},
{
 "id": "q10-04",
 "topic": "10.4",
 "type": "concept",
 "level": "easy",
 "question": "A company invites five known suppliers to bid; nobody else may take part. What type of tendering is this?",
 "options": [
  "Open tendering",
  "Restricted tendering",
  "Negotiated procedure",
  "Selective outsourcing"
 ],
 "answer": 1,
 "why": [
  "Any supplier may respond to the invitation.",
  "Only suppliers who are specifically invited may bid.",
  "This is with one supplier, e.g. for an extension.",
  "This is not a tendering type on the slide."
 ],
 "hint": "Not everyone, but more than one."
},
{
 "id": "q10-05",
 "topic": "10.5",
 "type": "calc",
 "level": "medium",
 "question": "A feature costs £2,000. It saves 3 hours a month at £25 an hour. The system will be used for 4 years. Is the feature worth it?",
 "options": [
  "Yes, it saves £3,600",
  "No, it saves £900",
  "No, it saves £300",
  "Yes, it saves £14,400"
 ],
 "answer": 0,
 "why": [
  "3 × 25 × 12 × 4 = 3,600, which is more than 2,000.",
  "This is the saving of one year only.",
  "This is 3 × 25 × 4 and forgets the 12 months.",
  "This multiplies by 4 twice (4 × 4 years)."
 ],
 "hint": "Months per year × years of use.",
 "checks": [
  [
   "3*25*12*4",
   3600
  ],
  [
   "3*25*12",
   900
  ],
  [
   "3*25*4",
   300
  ],
  [
   "3600*4",
   14400
  ]
 ]
},
{
 "id": "q10-06",
 "topic": "10.6",
 "type": "spot",
 "level": "medium",
 "question": "\"The invitation to tender is the offer. When a supplier sends a bid, the contract exists.\" What is wrong?",
 "options": [
  "The ITT is the contract",
  "The bid must come before the ITT",
  "The MoA replaces the contract",
  "The bid is the offer"
 ],
 "answer": 3,
 "why": [
  "The ITT only invites suppliers to make an offer.",
  "The bid is an answer to the ITT.",
  "The memorandum only records the agreed technical solution before price bids.",
  "The bidder makes the offer in response to the ITT; acceptance of the offer creates the contract."
 ],
 "hint": "Who offers, and who accepts?"
},
{
 "id": "q10-07",
 "topic": "10.7",
 "type": "concept",
 "level": "medium",
 "question": "Why is a copy of the source code placed with an **escrow** service?",
 "options": [
  "To protect the supplier against late payment",
  "To protect the customer if the supplier closes",
  "To let the customer sell the code to others",
  "To let users test the code before acceptance"
 ],
 "answer": 1,
 "why": [
  "Payment is controlled by the payment arrangements.",
  "If the supplier goes out of business, the customer can still get the code.",
  "Ownership is a separate contract term.",
  "Acceptance testing does not need the source code."
 ],
 "hint": "What if nobody can maintain the software any more?"
},
{
 "id": "q11-01",
 "topic": "11.1",
 "type": "concept",
 "level": "easy",
 "question": "The lighting for a group of workers is changed and output rises. The lighting is changed back and output rises again. What explains this?",
 "options": [
  "Scientific management",
  "Theory X management",
  "The Hawthorne effect",
  "Self-actualization"
 ],
 "answer": 2,
 "why": [
  "Taylor used best methods and financial incentives, not attention.",
  "This is a belief that people need coercion, direction and control.",
  "Simply showing an interest in a group increases its productivity.",
  "This is the highest need in Maslow's hierarchy."
 ],
 "hint": "The change itself did not matter. What did?"
},
{
 "id": "q11-02",
 "topic": "11.2",
 "type": "concept",
 "level": "medium",
 "question": "According to Belbin, which candidate is it **best** to employ?",
 "options": [
  "Eligible but not suitable",
  "Eligible and very expensive",
  "Suitable but not eligible",
  "Neither eligible nor suitable"
 ],
 "answer": 2,
 "why": [
  "This is the danger: the right CV but not the ability.",
  "Price is not what Belbin recommends to look for.",
  "This person can do the job, is likely to be cheaper and is likely to stay.",
  "This person cannot do the job."
 ],
 "hint": "Eligible = paper; suitable = ability."
},
{
 "id": "q11-03",
 "topic": "11.2",
 "type": "spot",
 "level": "medium",
 "question": "\"The **job specification** lists the characteristics that the person should have.\" What is wrong?",
 "options": [
  "That is the work portfolio",
  "That is the job holder profile",
  "That is the aptitude test",
  "That is the induction plan"
 ],
 "answer": 1,
 "why": [
  "A portfolio shows the applicant's earlier work.",
  "The job specification describes the types of task to be carried out.",
  "A test checks abilities; it is not a list of requirements.",
  "Induction happens after the person is hired."
 ],
 "hint": "Tasks or person?"
},
{
 "id": "q11-04",
 "topic": "11.3",
 "type": "concept",
 "level": "easy",
 "question": "In Herzberg's theory, what kind of factor is **pay**?",
 "options": [
  "A motivator",
  "An expectancy factor",
  "A self-actualization need",
  "A hygiene factor"
 ],
 "answer": 3,
 "why": [
  "Motivators are things like a sense of achievement.",
  "Expectancy belongs to Vroom's theory.",
  "This belongs to Maslow's hierarchy.",
  "It causes dissatisfaction when it is not right, but it does not make the job feel worthwhile."
 ],
 "hint": "Does good pay make the work itself worthwhile?"
},
{
 "id": "q11-05",
 "topic": "11.3",
 "type": "method",
 "level": "hard",
 "question": "\"I am sure I could reach the target, but last year nobody got the promised bonus.\" Which part of Vroom's model is low?",
 "options": [
  "Instrumentality",
  "Expectancy",
  "Perceived value",
  "Motivator factor"
 ],
 "answer": 0,
 "why": [
  "The person does not believe that better performance will be rewarded.",
  "Expectancy is fine: working harder would lead to better performance.",
  "The person does not say that the bonus is worthless.",
  "This term belongs to Herzberg."
 ],
 "hint": "Effort → performance → reward. Which arrow is broken?"
},
{
 "id": "q11-06",
 "topic": "11.4",
 "type": "concept",
 "level": "medium",
 "question": "A tester is now allowed to plan her own work and to approve releases. What kind of job redesign is this?",
 "options": [
  "Job enrichment",
  "Job enlargement",
  "Job matching",
  "Job rotation"
 ],
 "answer": 0,
 "why": [
  "She gets more responsibility.",
  "This adds more tasks of a similar level.",
  "This is putting the right person on the right job.",
  "This is swapping jobs; it is not on the slide."
 ],
 "hint": "More tasks or more responsibility?"
},
{
 "id": "q11-07",
 "topic": "11.5",
 "type": "concept",
 "level": "medium",
 "question": "Mai has two managers. Both want her to work on their project on the same day. What is this source of stress called?",
 "options": [
  "Role ambiguity",
  "Social loafing",
  "Risky shift",
  "Role conflict"
 ],
 "answer": 3,
 "why": [
  "This means not knowing what is expected.",
  "This means letting others do the work.",
  "This is about risky group decisions.",
  "She is torn between conflicting responsibilities."
 ],
 "hint": "She knows exactly what each manager wants."
},
{
 "id": "q11-08",
 "topic": "11.6",
 "type": "false",
 "level": "medium",
 "question": "Which statement about ethics is **FALSE**, according to the slides?",
 "options": [
  "Experts should warn lay people of the risks",
  "Obeying the law is all that ethics asks for",
  "Many professions have codes of conduct",
  "Friedman puts the duty to owners above all others"
 ],
 "answer": 1,
 "why": [
  "True: this is part of professional ethics.",
  "Ethics goes beyond strictly legal responsibilities.",
  "True on the slide.",
  "True: this is stockholder theory."
 ],
 "hint": "Compare ethics with the law."
},
{
 "id": "q12-01",
 "topic": "12.1",
 "type": "concept",
 "level": "easy",
 "question": "A new team argues about who should lead and which method to use. Which Tuckman stage is this?",
 "options": [
  "Forming",
  "Norming",
  "Storming",
  "Performing"
 ],
 "answer": 2,
 "why": [
  "In this stage people get to know each other and the rules.",
  "Here conflicts are settled and group norms appear.",
  "Conflicts about leadership and methods are typical of storming.",
  "Here the energy goes into the task."
 ],
 "hint": "The name sounds like the mood."
},
{
 "id": "q12-02",
 "topic": "12.2",
 "type": "concept",
 "level": "easy",
 "question": "Which Belbin role is an **idea generator**?",
 "options": [
  "Shaper",
  "Monitor-evaluator",
  "Plant",
  "Specialist"
 ],
 "answer": 2,
 "why": [
  "The shaper helps to direct the team's efforts.",
  "This role is good at evaluating ideas.",
  "The plant creates ideas.",
  "This is the \"techie\" who likes knowledge for its own sake."
 ],
 "hint": "Ideas grow from it."
},
{
 "id": "q12-03",
 "topic": "12.2",
 "type": "concept",
 "level": "medium",
 "question": "What happened to Belbin's \"**Apollo**\" teams, made up of the \"best\" people?",
 "options": [
  "They worked well until the task became hard",
  "They almost invariably did badly",
  "They did better than all the balanced teams",
  "They generated ideas but refused to lead"
 ],
 "answer": 1,
 "why": [
  "The slide says that they did badly almost every time.",
  "A successful team needs a balance of roles, not only the most able people.",
  "The balanced teams did better.",
  "This is not what the slide reports."
 ],
 "hint": "Why does Belbin stress balance?"
},
{
 "id": "q12-04",
 "topic": "12.3",
 "type": "concept",
 "level": "medium",
 "question": "A task is finished only when **all components** are completed. What kind of group task is it?",
 "options": [
  "Conjunctive",
  "Disjunctive",
  "Additive",
  "Compensatory"
 ],
 "answer": 0,
 "why": [
  "The group is only as fast as its slowest part.",
  "There is only one correct answer, and one person can find it.",
  "The efforts of the members are summed, as when clearing snow.",
  "The errors of some are compensated by others."
 ],
 "hint": "\"Con-\" means together."
},
{
 "id": "q12-05",
 "topic": "12.3",
 "type": "concept",
 "level": "medium",
 "question": "In the Delphi approach, how do experts exchange their opinions?",
 "options": [
  "In an open discussion around a table",
  "By showing estimate cards at the same time",
  "By voting once on a single proposal",
  "Through a moderator, without meeting"
 ],
 "answer": 3,
 "why": [
  "Then strong personalities could dominate.",
  "This is planning poker.",
  "Delphi has several rounds of comments.",
  "This avoids the influence of dominant personalities."
 ],
 "hint": "Delphi avoids dominant personalities."
},
{
 "id": "q12-06",
 "topic": "12.4",
 "type": "concept",
 "level": "easy",
 "question": "Who is linked to **egoless programming**, where code is communal and not personal property?",
 "options": [
  "Gerry Weinberg",
  "Fred Brooks",
  "Harlan Mills",
  "Watts Humphrey"
 ],
 "answer": 0,
 "why": [
  "He proposed that programmers read each other's code.",
  "He is linked to chief programmer teams.",
  "He is linked to clean-room development.",
  "He is linked to the capability maturity model."
 ],
 "hint": "The same person formulated the zeroth law of reliability."
},
{
 "id": "q12-07",
 "topic": "12.5",
 "type": "method",
 "level": "hard",
 "question": "Coding cannot start because the design document has not been delivered yet. Which type of dependency is this?",
 "options": [
  "Accessibility (\"right place\")",
  "Producer–customer (\"right time\")",
  "Usability (\"right thing\")",
  "Fit between the components"
 ],
 "answer": 1,
 "why": [
  "This is about moving things to where they are needed.",
  "One activity needs a product that another one must deliver first.",
  "This is about fitness for purpose.",
  "This is about parts that must work together."
 ],
 "hint": "The problem is *when* it arrives."
},
{
 "id": "q12-08",
 "topic": "12.7",
 "type": "method",
 "level": "medium",
 "question": "Which kind of communication does the slide recommend for the **early** stages of a project?",
 "options": [
  "Same time, different place",
  "Different time, different place",
  "Different time, same place",
  "Same time, same place"
 ],
 "answer": 3,
 "why": [
  "This suits the intermediate design stages.",
  "This suits implementation, when the design is clear.",
  "Notice boards are not recommended for this.",
  "Team members need to build trust and establish context."
 ],
 "hint": "Trust is built face to face."
},
{
 "id": "q12-09",
 "topic": "12.8",
 "type": "concept",
 "level": "hard",
 "question": "Tuan has influence because he has access to people who hold power. What type of power is this?",
 "options": [
  "Legitimate power",
  "Referent power",
  "Connection power",
  "Information power"
 ],
 "answer": 2,
 "why": [
  "This is based on a title or special status.",
  "This is based on personal attractiveness or charisma.",
  "It is based on access to those who do have power; it is position power.",
  "This is based on having access to needed information."
 ],
 "hint": "It is not about what he knows, but whom."
},
{
 "id": "q13-01",
 "topic": "13.1",
 "type": "concept",
 "level": "medium",
 "question": "In a quality specification, what does the **scale** describe?",
 "options": [
  "The best value that is desirable",
  "The practical check of the quality",
  "The unit of measurement",
  "The value that applies today"
 ],
 "answer": 2,
 "why": [
  "This is the target range.",
  "This is the test.",
  "For example \"seconds\" for response time.",
  "This is \"now\"."
 ],
 "hint": "Is it a number or a unit?"
},
{
 "id": "q13-02",
 "topic": "13.2",
 "type": "concept",
 "level": "medium",
 "question": "In ISO 9126, **security** is a sub-characteristic of which quality?",
 "options": [
  "Functionality",
  "Reliability",
  "Portability",
  "Maintainability"
 ],
 "answer": 0,
 "why": [
  "Functionality covers suitability, accuracy, interoperability, compliance and security.",
  "Its sub-characteristics are maturity, fault-tolerance and recoverability.",
  "Its sub-characteristics include installability and co-existence.",
  "Its sub-characteristics include analysability and changeability."
 ],
 "hint": "Many people guess reliability."
},
{
 "id": "q13-03",
 "topic": "13.2",
 "type": "method",
 "level": "hard",
 "question": "A new program must share a server with two other products without causing problems. Which ISO 9126 sub-characteristic is this?",
 "options": [
  "Interoperability",
  "Replaceability",
  "Fault-tolerance",
  "Co-existence"
 ],
 "answer": 3,
 "why": [
  "This is about exchanging data with other components; it belongs to functionality.",
  "This is about taking the place of an older component.",
  "This is about keeping a level of performance in spite of faults.",
  "The program lives beside other products; this belongs to portability."
 ],
 "hint": "Do they talk to each other or only live together?"
},
{
 "id": "q13-04",
 "topic": "13.3",
 "type": "calc",
 "level": "medium",
 "question": "Importance: usability 3, efficiency 4, maintainability 2. Product A scores 1, 2, 3 and product B scores 3, 2, 1 (same order). Which product wins, and with what weighted total?",
 "options": [
  "A, with 17",
  "B, with 19",
  "B, with 6",
  "A, with 19"
 ],
 "answer": 1,
 "why": [
  "17 is correct for A, but B has more.",
  "B: 9 + 8 + 2 = 19. A: 3 + 8 + 6 = 17.",
  "This adds the scores without the weights; then A and B are equal.",
  "The totals of the two products are swapped."
 ],
 "hint": "Score × importance, then add.",
 "checks": [
  [
   "3*3+4*2+2*1",
   19
  ],
  [
   "3*1+4*2+2*3",
   17
  ]
 ]
},
{
 "id": "q13-05",
 "topic": "13.4",
 "type": "concept",
 "level": "medium",
 "question": "\"Whenever an error is found and corrected, all test runs must be completed again.\" What kind of process requirement is this?",
 "options": [
  "Implementation requirement",
  "Entry requirement",
  "Exit requirement",
  "User requirement"
 ],
 "answer": 0,
 "why": [
  "It says how the activity must be carried out.",
  "This must be satisfied before the activity can start.",
  "This must be satisfied before the activity counts as finished.",
  "This describes what the system should do for its users."
 ],
 "hint": "Before, during or at the end?"
},
{
 "id": "q13-06",
 "topic": "13.5",
 "type": "spot",
 "level": "medium",
 "question": "\"This product is ISO 9001 certified, so it has almost no bugs.\" What is wrong with this?",
 "options": [
  "The standard applies only to manufacturing",
  "The standard covers the management system",
  "The standard allows a fixed number of bugs",
  "The standard is only about programmer skill"
 ],
 "answer": 1,
 "why": [
  "It applies to any type of product or service.",
  "ISO 9001 specifies how standards are established and monitored; it sets no product standards.",
  "It sets no limits for products.",
  "It is about the quality management system of the organization."
 ],
 "hint": "What exactly is certified?"
},
{
 "id": "q13-07",
 "topic": "13.6",
 "type": "concept",
 "level": "medium",
 "question": "Each project in a firm is planned and tracked well, but every team works in its own way. Which CMMI level fits best?",
 "options": [
  "Level 1, initial",
  "Level 3, defined",
  "Level 2, repeatable",
  "Level 4, managed"
 ],
 "answer": 2,
 "why": [
  "At this level even basic project management is missing.",
  "This needs a process that is defined for the whole organization.",
  "Basic management control exists, but there is no common defined process.",
  "This needs processes that are measured."
 ],
 "hint": "Projects are under control, but the organization has no standard process."
},
{
 "id": "q13-08",
 "topic": "13.7",
 "type": "idea",
 "level": "hard",
 "question": "An assessor finds that 17 of 20 criteria for a process attribute are met. How is it rated in ISO 15504?",
 "options": [
  "F, fully achieved",
  "P, partially achieved",
  "N, not achieved",
  "L, largely achieved"
 ],
 "answer": 3,
 "why": [
  "F needs **more** than 85%.",
  "P ends at 50%.",
  "N ends at 15%.",
  "17 ÷ 20 = 85%. L is above 50% up to and including 85%."
 ],
 "hint": "Compute the percentage and look at the limit.",
 "checks": [
  [
   "17/20*100",
   85
  ]
 ]
},
{
 "id": "q13-09",
 "topic": "13.8",
 "type": "concept",
 "level": "medium",
 "question": "In clean-room development, who tests the code?",
 "options": [
  "The development team",
  "The certification team",
  "The specification team",
  "The co-pilot programmer"
 ],
 "answer": 1,
 "why": [
  "It writes the code but does not test it.",
  "It tests the code and uses a statistical model to decide when to stop.",
  "It documents the user requirements and usage profiles.",
  "This role belongs to chief programmer teams."
 ],
 "hint": "The authors never test."
},
{
 "id": "q13-10",
 "topic": "13.9",
 "type": "method",
 "level": "medium",
 "question": "In the V-process model, which test checks the **system design**?",
 "options": [
  "User acceptance",
  "Program testing",
  "Feasibility review",
  "System testing"
 ],
 "answer": 3,
 "why": [
  "This checks the user requirements.",
  "This checks the program design.",
  "This checks whether the project was worthwhile.",
  "It checks that the components work together correctly."
 ],
 "hint": "Read across the V."
},
{
 "id": "q13-11",
 "topic": "13.10",
 "type": "calc",
 "level": "medium",
 "question": "Tester A finds 40 errors and tester B finds 30. They found 24 of the same errors. How many errors are there likely to be **in total**?",
 "options": [
  "50",
  "46",
  "70",
  "94"
 ],
 "answer": 0,
 "why": [
  "40 × 30 ÷ 24 = 50.",
  "This is the number of different errors found so far: 40 + 30 − 24.",
  "This adds both results and counts the common errors twice.",
  "This adds the common errors instead of dividing by them."
 ],
 "hint": "Product divided by the overlap.",
 "checks": [
  [
   "40*30/24",
   50
  ],
  [
   "40+30-24",
   46
  ],
  [
   "40+30+24",
   94
  ]
 ]
},
{
 "id": "q13-12",
 "topic": "13.10",
 "type": "idea",
 "level": "hard",
 "question": "Two independent testers each find 20 errors. In which case are the **most** errors probably still hidden?",
 "options": [
  "They have 10 errors in common",
  "They have 16 errors in common",
  "They have only 2 errors in common",
  "They have all 20 errors in common"
 ],
 "answer": 2,
 "why": [
  "Estimated total = 400 ÷ 10 = 40.",
  "Estimated total = 400 ÷ 16 = 25.",
  "Estimated total = 400 ÷ 2 = 200. A small overlap means much is still unseen.",
  "Estimated total = 400 ÷ 20 = 20, so nothing is left."
 ],
 "hint": "The overlap is in the denominator.",
 "checks": [
  [
   "400/2",
   200
  ],
  [
   "400/10",
   40
  ],
  [
   "400/16",
   25
  ]
 ]
},
{
 "id": "q13-13",
 "topic": "13.10",
 "type": "calc",
 "level": "medium",
 "question": "20 known errors are seeded in a program. The tests find 48 errors, and 16 of them are seeded ones. What does the bug seeding formula give?",
 "options": [
  "38",
  "28",
  "60",
  "7"
 ],
 "answer": 2,
 "why": [
  "This is 48 × 16 ÷ 20: the two last numbers are swapped.",
  "This only subtracts the seeded errors: 48 − 20.",
  "48 ÷ 16 × 20 = 60.",
  "This is 16 × 20 ÷ 48: the ratio is upside down."
 ],
 "hint": "Total found ÷ seeded found × total seeded.",
 "checks": [
  [
   "48/16*20",
   60
  ],
  [
   "48*16/20",
   38
  ],
  [
   "48-20",
   28
  ],
  [
   "16*20/48",
   7
  ]
 ]
},
{
 "id": "qa-01",
 "topic": "A.1",
 "type": "concept",
 "level": "medium",
 "question": "In agile projects, what is **fixed** and what is **estimated**?",
 "options": [
  "Features are fixed, time is estimated",
  "Requirements are fixed, cost is estimated",
  "Features and time are both kept fixed",
  "Time is fixed, features are estimated"
 ],
 "answer": 3,
 "why": [
  "This is waterfall: requirements are fixed.",
  "This is also the plan-driven view.",
  "Then nothing could move when things change.",
  "Resources and time are fixed; features are what can move."
 ],
 "hint": "Turn the waterfall triangle upside down."
},
{
 "id": "qa-02",
 "topic": "A.2",
 "type": "false",
 "level": "medium",
 "question": "Which is **NOT** one of the four values of the Agile Manifesto?",
 "options": [
  "Working software over comprehensive documentation",
  "Individual ownership over shared code",
  "Customer collaboration over contract negotiation",
  "Responding to change over following a plan"
 ],
 "answer": 1,
 "why": [
  "This is the second value.",
  "This is not in the manifesto; agile teams share responsibility.",
  "This is the third value.",
  "This is the fourth value."
 ],
 "hint": "The first value is about individuals and *interactions*."
},
{
 "id": "qa-03",
 "topic": "A.2",
 "type": "concept",
 "level": "easy",
 "question": "What is the **primary measure of progress** in the agile principles?",
 "options": [
  "Working software",
  "Hours worked by the team",
  "Completed documents",
  "Number of closed tasks"
 ],
 "answer": 0,
 "why": [
  "Principle 7.",
  "Principle 8 only asks for a constant, sustainable pace.",
  "Working software is valued over comprehensive documentation.",
  "Closing tasks does not mean that something works for the user."
 ],
 "hint": "What can the customer actually use?"
},
{
 "id": "qa-04",
 "topic": "A.3",
 "type": "concept",
 "level": "medium",
 "question": "Which set contains the three pillars of Scrum?",
 "options": [
  "Courage, focus, commitment",
  "Transparency, inspection, adaptation",
  "Planning, review, retrospective",
  "Product Owner, Scrum Master, team"
 ],
 "answer": 1,
 "why": [
  "These are three of the five Scrum values.",
  "These are the pillars of empirical process control.",
  "These are Scrum events.",
  "These are the Scrum roles."
 ],
 "hint": "Pillars are about learning from facts."
},
{
 "id": "qa-05",
 "topic": "A.4",
 "type": "concept",
 "level": "easy",
 "question": "Who has the last say on the order of the Product Backlog?",
 "options": [
  "The Scrum Master",
  "The Stakeholders",
  "The Product Owner",
  "The Development Team"
 ],
 "answer": 2,
 "why": [
  "The Scrum Master can help with techniques, but does not decide the order.",
  "They give input through the Product Owner.",
  "The Product Owner orders the backlog. (The tick on the slide sits beside \"Scrum Master\", but slide 50 and the next quiz question give this to the Product Owner.)",
  "It estimates the items and decides how much it can take."
 ],
 "hint": "Who is responsible for the value of the product?",
 "source": "Slide quiz, slide 227"
},
{
 "id": "qa-06",
 "topic": "A.4",
 "type": "method",
 "level": "medium",
 "question": "The CEO asks the Development Team to add a \"very important\" item to the current Sprint. What should the Development Team do?",
 "options": [
  "Inform the Product Owner so he/she can work with the CEO",
  "Add the item to the current Sprint and drop an item of equal size.",
  "Add the item to the current Sprint without any adjustments.",
  "Add the item to the next Sprint."
 ],
 "answer": 0,
 "why": [
  "Requests from outside always go through the Product Owner.",
  "The team does not change the sprint on the word of an outsider.",
  "This breaks the commitment and overloads the team.",
  "The team does not decide the order of the backlog either."
 ],
 "hint": "Nobody gives the team work directly.",
 "source": "Slide quiz"
},
{
 "id": "qa-07",
 "topic": "A.4",
 "type": "concept",
 "level": "medium",
 "question": "The Scrum Master is responsible for what?",
 "options": [
  "Ensuring that the Development Team is managed",
  "Tracking the status of the Development Team",
  "Running the Daily Scrum for the whole team",
  "Ensuring that Scrum is understood and enacted"
 ],
 "answer": 3,
 "why": [
  "The team is self-organizing and manages itself.",
  "The Scrum Master is a servant-leader, not a status tracker.",
  "The team runs its own daily scrum; the Scrum Master facilitates.",
  "The slide quiz ticks \"enacted\" and \"understood\"."
 ],
 "hint": "Coach, not boss.",
 "source": "Slide quiz (adapted to one answer)"
},
{
 "id": "qa-08",
 "topic": "A.4",
 "type": "method",
 "level": "hard",
 "question": "The Scrum Master's list of open impediments keeps growing. Which reaction is **NOT** helpful?",
 "options": [
  "Prioritize the list and work on them in order",
  "Alert management to the impediments and their impact",
  "Tell the Product Owner that Scrum isn't working",
  "Consult with the Development Team"
 ],
 "answer": 2,
 "why": [
  "This is one of the three correct techniques in the slide quiz.",
  "This is one of the three correct techniques in the slide quiz.",
  "This solves nothing. The quiz does not tick this option.",
  "This is one of the three correct techniques in the slide quiz."
 ],
 "hint": "Three options are active steps to solve the problem.",
 "source": "Slide quiz (adapted to one answer)"
},
{
 "id": "qa-09",
 "topic": "A.4",
 "type": "concept",
 "level": "medium",
 "question": "What is the primary way a Scrum Master keeps a Development Team working at its highest level of productivity?",
 "options": [
  "By preventing changes to the Backlog once the Sprint begins.",
  "By facilitating Development Team decisions and removing impediments.",
  "By keeping high value features high in the Product Backlog.",
  "By ensuring the meetings start and end at the proper time."
 ],
 "answer": 1,
 "why": [
  "The product backlog may change at any time.",
  "This is the core service of the Scrum Master to the team.",
  "Ordering the backlog is the Product Owner's job.",
  "Time-boxes matter, but they are not the primary way."
 ],
 "hint": "Think of the servant-leader.",
 "source": "Slide quiz"
},
{
 "id": "qa-10",
 "topic": "A.4",
 "type": "concept",
 "level": "medium",
 "question": "Development Team membership should change:",
 "options": [
  "Every Sprint to promote shared learning.",
  "Never, because it reduces productivity.",
  "Just as it would on any development team, with no special allowance for changes in productivity.",
  "As needed, while taking into account the short term reduction in productivity."
 ],
 "answer": 3,
 "why": [
  "Constant change would destroy productivity.",
  "Sometimes a change is necessary.",
  "The loss of productivity has to be considered.",
  "Changes are possible but have a cost, so they are weighed."
 ],
 "hint": "Not always, not never.",
 "source": "Slide quiz"
},
{
 "id": "qa-11",
 "topic": "A.5",
 "type": "concept",
 "level": "medium",
 "question": "Which statement best describes the Sprint Review?",
 "options": [
  "It is when the Scrum Team and stakeholders inspect the outcome of the Sprint and figure out what to do in the upcoming Sprint.",
  "It is a demo at the end of the Sprint for everyone in the organization to provide feedback on the work done.",
  "It is used to congratulate the Development Team if it did what it committed to doing, or to punish the Development Team if it failed to meet its commitments.",
  "It is a review of the team's activities during the Sprint."
 ],
 "answer": 0,
 "why": [
  "The review inspects the increment and adapts the product backlog.",
  "The demo is only one part of the review.",
  "The review inspects the product and does not judge people.",
  "Looking at the way of working is the retrospective."
 ],
 "hint": "Inspect the product and look ahead.",
 "source": "Slide quiz"
},
{
 "id": "qa-12",
 "topic": "A.5",
 "type": "concept",
 "level": "easy",
 "question": "When is a Sprint over?",
 "options": [
  "When all the tasks are completed.",
  "When the Product Owner says it is done.",
  "When the timebox expires",
  "When all Product Backlog items meet their definition of done."
 ],
 "answer": 2,
 "why": [
  "The sprint does not end early or late because of tasks.",
  "The Product Owner accepts items, but the time-box ends the sprint.",
  "Time is fixed; unfinished items go back to the product backlog.",
  "Items may be unfinished when the time is up."
 ],
 "hint": "What is fixed in Scrum?",
 "source": "Slide quiz"
},
{
 "id": "qa-13",
 "topic": "A.5",
 "type": "concept",
 "level": "medium",
 "question": "What is the result of the Sprint Review?",
 "options": [
  "A completed Sprint Backlog",
  "A revised Product Backlog",
  "Critique on the Development Team",
  "The Scrum Master's documentation on the Sprint statistics"
 ],
 "answer": 1,
 "why": [
  "This is what the team hopes for at the end of the sprint, before the review.",
  "The feedback changes what comes next.",
  "The review is not about judging people.",
  "This is not a purpose of the review."
 ],
 "hint": "Which artifact is adapted?",
 "source": "Slide quiz (one wrong option removed)"
},
{
 "id": "qa-14",
 "topic": "A.5",
 "type": "concept",
 "level": "medium",
 "question": "An abnormal termination of a Sprint is called when?",
 "options": [
  "When the Product Owner determines that it makes no sense to finish it.",
  "When it is clear at the end of a Sprint that everything won't be finished.",
  "When the Team feels that the work is too hard.",
  "When Sales has an important opportunity."
 ],
 "answer": 0,
 "why": [
  "The sprint goal has become obsolete, and only the Product Owner can cancel.",
  "Then the sprint simply ends, and open items return to the backlog.",
  "The team can renegotiate scope with the Product Owner.",
  "New wishes go to the Product Owner and the backlog."
 ],
 "hint": "Only one role may cancel.",
 "source": "Slide quiz"
},
{
 "id": "qa-15",
 "topic": "A.5",
 "type": "false",
 "level": "medium",
 "question": "Which statement about Scrum events is **FALSE**?",
 "options": [
  "The daily scrum has a time-box of 15 minutes",
  "Sprint planning has a time-box of 8 hours",
  "The sprint length stays the same in a project",
  "The retrospective inspects the increment with stakeholders"
 ],
 "answer": 3,
 "why": [
  "True on the slides.",
  "True on the slides.",
  "True: a constant length gives a rhythm.",
  "This is the sprint review. The retrospective looks at the team's way of working."
 ],
 "hint": "Product or process?"
},
{
 "id": "qa-16",
 "topic": "A.6",
 "type": "concept",
 "level": "medium",
 "question": "The Product Backlog is ordered by:",
 "options": [
  "Small items at the top to large items at the bottom.",
  "Safer items at the top to riskier items at the bottom.",
  "Whatever is deemed most appropriate by the Product Owner.",
  "Least valuable items at the top to most valuable at the bottom."
 ],
 "answer": 2,
 "why": [
  "Top items are often small because they are refined, but size is not the rule.",
  "Risky items are often done early.",
  "There is no fixed rule; the Product Owner decides.",
  "This would delay the value."
 ],
 "hint": "Who decides?",
 "source": "Slide quiz"
},
{
 "id": "qa-17",
 "topic": "A.6",
 "type": "method",
 "level": "medium",
 "question": "\"As a student, I want the system to be fast.\" Which INVEST letter does this story fail most clearly?",
 "options": [
  "S, because the story is too short",
  "V, because students get no benefit",
  "I, because it needs a database",
  "T, because \"fast\" cannot be tested"
 ],
 "answer": 3,
 "why": [
  "S means small enough for one sprint, not short text.",
  "Speed is valuable to the user.",
  "Independent means not depending on other stories.",
  "Without a number nobody can write a pass/fail test."
 ],
 "hint": "How would you check that it is done?"
},
{
 "id": "qa-18",
 "topic": "A.8",
 "type": "concept",
 "level": "medium",
 "question": "Who is responsible for updating the work estimates during a Sprint?",
 "options": [
  "The Development Team.",
  "The Scrum Master.",
  "The Product Owner.",
  "The most junior member of the Team."
 ],
 "answer": 0,
 "why": [
  "The people who do the work make the estimates.",
  "The Scrum Master facilitates but does not estimate.",
  "The Product Owner explains the items but does not estimate.",
  "Estimates belong to the whole team."
 ],
 "hint": "Who does the work?",
 "source": "Slide quiz"
},
{
 "id": "qa-19",
 "topic": "A.8",
 "type": "method",
 "level": "medium",
 "question": "In planning poker the cards show 3, 5, 5 and 13. What happens next?",
 "options": [
  "The average of 6.5 is written on the story",
  "Those who chose 3 and 13 explain their reasons",
  "The most frequent value, 5, is taken at once",
  "The Product Owner decides between 5 and 13"
 ],
 "answer": 1,
 "why": [
  "Planning poker does not average the numbers.",
  "The highest and the lowest explain, then everybody estimates again.",
  "First the differences are discussed.",
  "The Product Owner does not estimate."
 ],
 "hint": "The outliers may know something.",
 "checks": [
  [
   "(3+5+5+13)/4",
   6.5
  ]
 ]
},
{
 "id": "qa-20",
 "topic": "A.9",
 "type": "calc",
 "level": "easy",
 "question": "A sprint had stories of 8, 5, 5, 3 and 5 points. The first three are done, the fourth is almost done and the last was not started. What is the velocity?",
 "options": [
  "21",
  "26",
  "18",
  "20"
 ],
 "answer": 2,
 "why": [
  "This gives points for the story that is \"almost done\".",
  "This adds everything that was planned.",
  "Only finished stories count: 8 + 5 + 5.",
  "This gives partial credit for the unfinished story."
 ],
 "hint": "Done or not done; there is nothing in between.",
 "checks": [
  [
   "8+5+5",
   18
  ],
  [
   "8+5+5+3",
   21
  ],
  [
   "8+5+5+3+5",
   26
  ]
 ]
},
{
 "id": "qa-21",
 "topic": "A.9",
 "type": "calc",
 "level": "hard",
 "question": "Must and Should items add up to 144 points; the velocity is 24. Buffers of 15%, 10% and 10% are **multiplied** as on the slide, and one pre-release sprint is added. How many sprints are planned?",
 "options": [
  "9",
  "10",
  "7",
  "6"
 ],
 "answer": 1,
 "why": [
  "This rounds 9.3 down or forgets the pre-release sprint.",
  "6 × 1.15 × 1.10 × 1.10 = 8.3. 8.3 + 1 = 9.3, rounded up to 10.",
  "This adds the pre-release sprint but no buffers.",
  "This is only 144 ÷ 24."
 ],
 "hint": "Four steps: divide, multiply, add, round up.",
 "checks": [
  [
   "Math.ceil(144/24*1.15*1.1*1.1+1)",
   10
  ],
  [
   "144/24",
   6
  ]
 ]
},
{
 "id": "qa-22",
 "topic": "A.9",
 "type": "idea",
 "level": "medium",
 "question": "On day 5 of a 20-day sprint, 24 of 28 points remain. What does the burndown chart show?",
 "options": [
  "The line is below the ideal line: ahead",
  "The line is on the ideal line: on time",
  "The line is above the ideal line: ahead",
  "The line is above the ideal line: behind"
 ],
 "answer": 3,
 "why": [
  "Below the ideal would need fewer than 21 points.",
  "The ideal value is 21, not 24.",
  "More work remaining than planned is bad news.",
  "Ideal: 28 − 5 × 1.4 = 21 points. 24 is more, so the team is behind."
 ],
 "hint": "How many points should remain on day 5?",
 "checks": [
  [
   "28-5*28/20",
   21
  ]
 ]
},
{
 "id": "qa-23",
 "topic": "A.10",
 "type": "concept",
 "level": "medium",
 "question": "What does **limiting work in process** mean on a Kanban board?",
 "options": [
  "Only a fixed number of items may be in a column",
  "Only a fixed number of people may join a team",
  "Only a fixed number of hours may be worked a day",
  "Only a fixed number of items may be in the backlog"
 ],
 "answer": 0,
 "why": [
  "When the limit is reached, people help to finish items first.",
  "This is about team size.",
  "This is about sustainable pace.",
  "The limit is for items that are being worked on."
 ],
 "hint": "WIP counts cards, not people."
},
{
 "id": "qa-24",
 "topic": "A.5",
 "type": "concept",
 "level": "easy",
 "question": "When is the Sprint Goal devised?",
 "options": [
  "After the sprint backlog is complete",
  "During the first daily scrum meeting",
  "Before the sprint backlog is made",
  "At the sprint review with stakeholders"
 ],
 "answer": 2,
 "why": [
  "The goal guides the choice of items, so it cannot come last.",
  "Work has already started then.",
  "The quiz statement \"The Sprint Goal is devised before the sprint-backlog\" is true: first *what*, then *how*.",
  "The review looks at the result of the finished sprint."
 ],
 "hint": "Part 1 of planning is *what*, part 2 is *how*.",
 "source": "Slide quiz (adapted to 4 options)"
},
{
 "id": "qa-25",
 "topic": "A.5",
 "type": "false",
 "level": "hard",
 "question": "What does the Development Team **NOT** do during the first Sprint?",
 "options": [
  "Deliver an increment of potentially shippable functionality.",
  "Nail down the complete architecture and infrastructure.",
  "Develop and deliver at least one piece of functionality.",
  "Meet for 15 minutes a day to synchronize the work."
 ],
 "answer": 1,
 "why": [
  "Every sprint, even the first, delivers an increment.",
  "Architecture grows with the product. The quiz also ticks \"develop a plan for the rest of the project\" as something it does not do.",
  "Every sprint delivers something of value.",
  "The daily scrum takes place in every sprint."
 ],
 "hint": "The first sprint is a normal sprint.",
 "source": "Slide quiz (adapted to one answer)"
},
{
 "id": "qa-26",
 "topic": "A.6",
 "type": "concept",
 "level": "medium",
 "question": "Must the product increment be released to customers at the end of each Sprint?",
 "options": [
  "No, because increments are only prototypes",
  "Yes, because otherwise the sprint has failed",
  "Yes, unless the Scrum Master postpones it",
  "No, it only has to be potentially shippable"
 ],
 "answer": 3,
 "why": [
  "An increment is finished, usable work that meets the Definition of Done.",
  "A sprint without a release can be a complete success.",
  "The Scrum Master does not decide about releases.",
  "The Product Owner decides when to release. The quiz statement that it must be released is false."
 ],
 "hint": "Think of the word \"potentially\".",
 "source": "Slide quiz (adapted to 4 options)"
}
],

"cards": [
{
 "id": "c1-01",
 "topic": "1.1",
 "front": "Job, project, exploration: how do they differ?",
 "back": "Job = very little uncertainty. Exploration = very uncertain outcome. A **project** lies in between.",
 "why": "Payroll run = job; new payroll system = project; cure for cancer = exploration."
},
{
 "id": "c1-02",
 "topic": "1.1",
 "front": "Two key points in the dictionary definitions of a project",
 "back": "**Planning** and **size of task**.",
 "why": "A project is a planned undertaking."
},
{
 "id": "c1-03",
 "topic": "1.2",
 "front": "Four characteristics that make software projects different",
 "back": "**Invisibility, complexity, conformity, flexibility**",
 "why": "Conformity: human rules are inconsistent, physical laws are not."
},
{
 "id": "c1-04",
 "topic": "1.2",
 "front": "Standish figures: successful, late, over budget",
 "back": "A **third** successful, **82%** late, **43%** over budget",
 "why": "Do not swap 82 and 43."
},
{
 "id": "c1-05",
 "topic": "1.3",
 "front": "Three activities covered by project management, in order",
 "back": "Feasibility study → planning → execution",
 "why": "Plan only if the project is feasible."
},
{
 "id": "c1-06",
 "topic": "1.3",
 "front": "ISO 12207 development life cycle, in order",
 "back": "Requirements analysis → architecture design → code and test → integration → qualification testing → installation → acceptance support",
 "why": "Training is in installation; maintenance is in acceptance support."
},
{
 "id": "c1-07",
 "topic": "1.4",
 "front": "Method, methodology, plan",
 "back": "Method = way of working. Methodology = set of methods. Plan = methods + start and end dates, staffing, tools.",
 "why": "No dates means it is not a plan yet."
},
{
 "id": "c1-08",
 "topic": "1.5",
 "front": "SMART",
 "back": "Specific, Measurable, Achievable, **Relevant**, Time constrained",
 "why": "R is not \"realistic\" on the slides."
},
{
 "id": "c1-09",
 "topic": "1.5",
 "front": "How do you start the sentence of an objective?",
 "back": "\"The project will be regarded as a success if…\"",
 "why": "Objectives say *what*, not *how*."
},
{
 "id": "c1-10",
 "topic": "1.6",
 "front": "Corners of the project triangle",
 "back": "**Scope, time, cost**",
 "why": "Running out of time? Reduce scope or increase cost."
},
{
 "id": "c1-11",
 "topic": "1.7",
 "front": "Eight management activities",
 "back": "Planning, organizing, staffing, directing, monitoring, controlling, innovating, representing",
 "why": "Monitoring checks; controlling acts."
},
{
 "id": "c1-12",
 "topic": "1.7",
 "front": "Data or information? \"6,000 documents processed\"",
 "back": "**Data**. Information = processed data, e.g. \"100 a day\".",
 "why": "6,000 ÷ 60 days = 100 a day."
},
{
 "id": "c2-01",
 "topic": "2.2",
 "front": "Three elements of portfolio management",
 "back": "Definition, management, optimization",
 "why": "Record → assess → balance."
},
{
 "id": "c2-02",
 "topic": "2.3",
 "front": "Three types of cost in a cost–benefit analysis",
 "back": "Development, set-up, operational",
 "why": "Decommissioning comes at the end of life."
},
{
 "id": "c2-03",
 "topic": "2.4",
 "front": "Formula: ROI",
 "back": "$$\\text{ROI}=\\frac{\\text{average annual profit}}{\\text{total investment}}\\times 100$$",
 "why": "Profit 50,000 over 5 years, investment 100,000: 10%."
},
{
 "id": "c2-04",
 "topic": "2.4",
 "front": "What is the payback period?",
 "back": "The time it takes to start generating a **surplus** of income over outgoings",
 "why": "Keep a running total; stop when it becomes positive."
},
{
 "id": "c2-05",
 "topic": "2.5",
 "front": "Formula: discount factor and NPV",
 "back": "$$DF=\\frac{1}{(1+r)^t}\\quad NPV=\\sum \\frac{C_t}{(1+r)^t}$$",
 "why": "10%, 2 years: 0.8264. Year 0 has factor 1."
},
{
 "id": "c2-06",
 "topic": "2.5",
 "front": "NPV of the slide project at 10%",
 "back": "**£618**",
 "why": "Positive, so better than investing at 10%."
},
{
 "id": "c2-07",
 "topic": "2.6",
 "front": "What is IRR?",
 "back": "The discount rate that produces an **NPV of 0**",
 "why": "No simple formula; Excel has a function."
},
{
 "id": "c2-08",
 "topic": "2.7",
 "front": "Formula: expected value in a decision tree",
 "back": "$$EV=\\sum p_i\\times \\text{value}_i$$",
 "why": "0.2 × (−100,000) + 0.8 × 75,000 = 40,000."
},
{
 "id": "c2-09",
 "topic": "2.8",
 "front": "Programme (Ferns)",
 "back": "A group of projects managed in a co-ordinated way to gain **benefits that would not be possible were the projects to be managed independently**",
 "why": "Think: benefit of the whole."
},
{
 "id": "c2-10",
 "topic": "2.8",
 "front": "Programme manager or project manager: minimization of demand for resources?",
 "back": "**Project** manager. The programme manager aims at **optimization** of resource use.",
 "why": "Programme: many projects, seen as similar."
},
{
 "id": "c2-11",
 "topic": "2.8",
 "front": "Mandate, brief, vision statement, blueprint",
 "back": "Mandate = new services and fit with goals. Brief = feasibility study. Vision = new **capability**. Blueprint = **changes** needed.",
 "why": "In this order."
},
{
 "id": "c2-12",
 "topic": "2.9",
 "front": "Three ways to measure benefits",
 "back": "Quantified and valued · quantified but not valued · identified but not easily quantified",
 "why": "\"Complaints −15%\" is quantified, not valued."
},
{
 "id": "c3-01",
 "topic": "3.1",
 "front": "Step Wise, steps 0–4",
 "back": "0 Select project · 1 Scope and objectives · 2 Infrastructure · 3 Characteristics · 4 Products and activities",
 "why": "Whole-project steps."
},
{
 "id": "c3-02",
 "topic": "3.1",
 "front": "Step Wise, steps 5–10",
 "back": "5 Estimate effort · 6 Activity risks · 7 Allocate resources · 8 Review/publicize · 9 Execute · 10 Lower level planning",
 "why": "5 and 6 repeat for each activity."
},
{
 "id": "c3-03",
 "topic": "3.2",
 "front": "In which step are high-level **project** risks identified? And activity risks?",
 "back": "Project risks in step **3**, activity risks in step **6**",
 "why": "Big picture first."
},
{
 "id": "c3-04",
 "topic": "3.3",
 "front": "What is a product in Step Wise?",
 "back": "The **result of an activity**: a thing, document, person or new version",
 "why": "\"Trained user\" yes, \"training\" no."
},
{
 "id": "c3-05",
 "topic": "3.3",
 "front": "PBS or PFD?",
 "back": "PBS = **which** products (hierarchy). PFD = the **order** in which they are created.",
 "why": "Breakdown, flow."
},
{
 "id": "c3-06",
 "topic": "3.3",
 "front": "Parts of a product description",
 "back": "Identity, description, derivation, composition, format, relevant standards, quality criteria",
 "why": "Derivation = what it is based on."
},
{
 "id": "c3-07",
 "topic": "3.4",
 "front": "Why is the first activity network \"ideal\"?",
 "back": "It **ignores resource limits**",
 "why": "Constraints come in step 7."
},
{
 "id": "c3-08",
 "topic": "3.5",
 "front": "Risk reduction or contingency?",
 "back": "Reduction **stops** the risk occurring. Contingency is action **if it does** occur.",
 "why": "Before versus after."
},
{
 "id": "c4-01",
 "topic": "4.1",
 "front": "Two disadvantages of off-the-shelf software",
 "back": "No competitive advantage (same as others); the customer cannot change the code",
 "why": "Also: over-reliance on one supplier."
},
{
 "id": "c4-02",
 "topic": "4.2",
 "front": "RAD and JAD",
 "back": "RAD = quickly developed **prototypes**. JAD = requirements agreed in **intensive workshops** with users.",
 "why": "J = joint."
},
{
 "id": "c4-03",
 "topic": "4.3",
 "front": "Waterfall: other names and main limit",
 "back": "\"One-shot\" or \"once-through\"; **limited scope for iteration**",
 "why": "The V model extends it with matching tests."
},
{
 "id": "c4-04",
 "topic": "4.4",
 "front": "Throw-away or evolutionary prototype?",
 "back": "Throw-away: learn, then discard. Evolutionary: becomes the final system.",
 "why": "Will the code be kept?"
},
{
 "id": "c4-05",
 "topic": "4.4",
 "front": "Vertical or horizontal prototype?",
 "back": "Vertical = some features in full. Horizontal = all features in outline.",
 "why": "Deep versus wide."
},
{
 "id": "c4-06",
 "topic": "4.5",
 "front": "V/C ratio: which increment first?",
 "back": "The **highest** V/C, after physical prerequisites",
 "why": "V = value to customer, C = cost to developers."
},
{
 "id": "c4-07",
 "topic": "4.5",
 "front": "Size rules for an increment",
 "back": "1% to 5% of the project; one month or less, **never more than three**",
 "why": "And each step gives some benefit."
},
{
 "id": "c4-08",
 "topic": "4.6",
 "front": "MoSCoW",
 "back": "**M**ust, **S**hould, **C**ould, **W**ant (but probably won't get)",
 "why": "Drop from the bottom when the time-box runs out."
},
{
 "id": "c4-09",
 "topic": "4.6",
 "front": "Six Atern/DSDM principles",
 "back": "Business need, delivery on time, collaborate, **never compromise quality**, deliver iteratively, build incrementally",
 "why": "Time-box: two to six weeks."
},
{
 "id": "c4-10",
 "topic": "4.7",
 "front": "Four XP practices",
 "back": "Increments of 1–3 weeks, pair programming, test first, re-factoring",
 "why": "Code meets current needs only."
},
{
 "id": "c4-11",
 "topic": "4.8",
 "front": "Rules of thumb for the approach",
 "back": "Uncertainty high → **evolutionary**. Complexity high, uncertainty low → **incremental**. Both low → **one-shot**.",
 "why": "Check uncertainty first."
},
{
 "id": "c5-01",
 "topic": "5.1",
 "front": "Parkinson's Law and Weinberg's Zeroth Law",
 "back": "Parkinson: work expands to fill the time available. Weinberg: without a reliability requirement, any other requirement can be met.",
 "why": "Over-estimate; under-estimate."
},
{
 "id": "c5-02",
 "topic": "5.2",
 "front": "When do you use bottom-up estimating?",
 "back": "When there is **no past project data**",
 "why": "Split until one person can do a piece in 1–2 weeks."
},
{
 "id": "c5-03",
 "topic": "5.3",
 "front": "Formula: distance in estimating by analogy",
 "back": "$$d=\\sqrt{(I_t-I_s)^2+(O_t-O_s)^2}$$",
 "why": "Choose the source case with the **smallest** $d$."
},
{
 "id": "c5-04",
 "topic": "5.4",
 "front": "Five IFPUG function types",
 "back": "EI external input · EO external output · EQ external inquiry · LIF logical internal file · EIF external interface file",
 "why": "EI updates, EO reports, EQ answers."
},
{
 "id": "c5-05",
 "topic": "5.4",
 "front": "IFPUG weights for low / medium / high",
 "back": "EI 3 4 6 · EO 4 5 7 · EQ 3 4 6 · LIF 7 10 15 · EIF 5 7 10",
 "why": "EI and EQ have the same weights."
},
{
 "id": "c5-06",
 "topic": "5.4",
 "front": "Formula: effort from function points",
 "back": "$$\\text{effort}=\\frac{\\text{size}}{\\text{productivity}}$$",
 "why": "30 FP at 5 FP a day = 6 days."
},
{
 "id": "c5-07",
 "topic": "5.5",
 "front": "Formula: Mark II function points",
 "back": "$$FP=0.58N_i+1.66N_e+0.26N_o$$",
 "why": "$N_e$ = entity **types**. Entities weigh most."
},
{
 "id": "c5-08",
 "topic": "5.6",
 "front": "Four COSMIC data movements",
 "back": "Entry, exit, read, write; each counts **1 Cfsu**",
 "why": "Read and write are for persistent storage only."
},
{
 "id": "c5-09",
 "topic": "5.7",
 "front": "Formula: COCOMO 81",
 "back": "$$\\text{effort}=c\\times\\text{size}^k$$",
 "why": "Size in kloc. 2.4 × 12^1.05^ = 32.6 person-months."
},
{
 "id": "c5-10",
 "topic": "5.7",
 "front": "COCOMO 81 values of c and k",
 "back": "Organic 2.4 / 1.05 · semi-detached 3.0 / 1.12 · embedded 3.6 / 1.20",
 "why": "Harder systems have larger values."
},
{
 "id": "c5-11",
 "topic": "5.8",
 "front": "Formula: COCOMO II exponent",
 "back": "$$sf=0.91+0.01\\times\\sum(\\text{scale factor values})$$",
 "why": "Sum 17.57 → 1.0857."
},
{
 "id": "c5-12",
 "topic": "5.8",
 "front": "Formula: COCOMO II effort",
 "back": "$$pm=2.94\\times\\text{size}^{sf}\\times em_1\\times em_2\\times\\dots$$",
 "why": "Scale factors add up in the exponent; multipliers multiply."
},
{
 "id": "c5-13",
 "topic": "5.8",
 "front": "Five COCOMO II scale drivers",
 "back": "PREC, FLEX, RESL, TEAM, PMAT",
 "why": "High rating → small number → less effort."
},
{
 "id": "c6-01",
 "topic": "6.1",
 "front": "When may a project start, and when is it complete?",
 "back": "Start: at least **one** activity is ready. Complete: **all** activities are completed.",
 "why": "One to start, all to finish."
},
{
 "id": "c6-02",
 "topic": "6.2",
 "front": "WBS, PBS, hybrid",
 "back": "WBS lists work. PBS lists products. Hybrid: products on top, activities below.",
 "why": "With a WBS it is easy to forget items."
},
{
 "id": "c6-03",
 "topic": "6.3",
 "front": "PERT or CPM: where is the activity?",
 "back": "PERT: in the **box** (node). CPM: on the **arrow**.",
 "why": "Milestones have zero duration."
},
{
 "id": "c6-04",
 "topic": "6.4",
 "front": "Forward pass rules",
 "back": "EF = ES + duration. ES = **largest** EF of the predecessors.",
 "why": "You wait for the slowest one."
},
{
 "id": "c6-05",
 "topic": "6.4",
 "front": "Backward pass rules",
 "back": "LS = LF − duration. LF = **smallest** LS of the successors.",
 "why": "Do not delay the most urgent one."
},
{
 "id": "c6-06",
 "topic": "6.5",
 "front": "Formula: total float",
 "back": "$$\\text{float}=LF-ES-\\text{duration}$$",
 "why": "30 − 5 − 10 = 15."
},
{
 "id": "c6-07",
 "topic": "6.5",
 "front": "Formula: free and interfering float",
 "back": "$$\\text{free}=\\min(ES_{next})-EF\\qquad \\text{interfering}=\\text{float}-\\text{free}$$",
 "why": "Free float disturbs no other activity."
},
{
 "id": "c6-08",
 "topic": "6.5",
 "front": "What is the critical path?",
 "back": "The path with **zero float**, which is the **longest** in time",
 "why": "There can be more than one."
},
{
 "id": "c6-09",
 "topic": "6.6",
 "front": "Trap: you shorten the critical path by 4 weeks. Does the project end 4 weeks earlier?",
 "back": "Not always. Look for a **new critical path**.",
 "why": "13 → 11, when another path takes 11."
},
{
 "id": "c7-01",
 "topic": "7.1",
 "front": "Risk: PRINCE2 and PM-BOK",
 "back": "PRINCE2: adverse consequences. PM-BOK: positive **or** negative effect.",
 "why": "Risks are possible future problems."
},
{
 "id": "c7-02",
 "topic": "7.1",
 "front": "Four categories of risk",
 "back": "Actors, technology, structure, tasks",
 "why": "Each one affects the others."
},
{
 "id": "c7-03",
 "topic": "7.2",
 "front": "Steps of risk management",
 "back": "Identification → analysis and prioritization → planning → monitoring",
 "why": "Find, rank, act, watch."
},
{
 "id": "c7-04",
 "topic": "7.2",
 "front": "Boehm: reduction for \"late changes to requirements\" and \"gold plating\"",
 "back": "Late changes: change control, incremental development. Gold plating: requirements scrubbing, prototyping, design to cost.",
 "why": "Scrubbing = cleaning the list."
},
{
 "id": "c7-05",
 "topic": "7.3",
 "front": "Formula: risk exposure",
 "back": "$$RE=\\text{potential damage}\\times\\text{probability}$$",
 "why": "£0.5m × 0.01 = £5,000. Like an insurance premium."
},
{
 "id": "c7-06",
 "topic": "7.4",
 "front": "Five risk strategies",
 "back": "Acceptance, avoidance, reduction, transfer, mitigation/contingency",
 "why": "Insurance = transfer."
},
{
 "id": "c7-07",
 "topic": "7.4",
 "front": "Formula: risk reduction leverage",
 "back": "$$RRL=\\frac{RE_{before}-RE_{after}}{\\text{cost of reduction}}$$",
 "why": "Above 1.00 → worth doing."
},
{
 "id": "c7-08",
 "topic": "7.5",
 "front": "Formula: expected duration",
 "back": "$$t_e=\\frac{a+4m+b}{6}$$",
 "why": "a optimistic, m most likely, b pessimistic."
},
{
 "id": "c7-09",
 "topic": "7.5",
 "front": "Formula: standard deviation, activity and chain",
 "back": "$$s=\\frac{b-a}{6}\\qquad s_{chain}=\\sqrt{\\sum s^2}$$",
 "why": "Never add the standard deviations."
},
{
 "id": "c7-10",
 "topic": "7.6",
 "front": "Formula: z value",
 "back": "$$z=\\frac{T-t_e}{s}$$",
 "why": "z = 1: about 16% risk of **not** meeting the target."
},
{
 "id": "c7-11",
 "topic": "7.7",
 "front": "Formula: buffer in critical chain planning",
 "back": "$$\\text{buffer}=50\\%\\times\\sum\\text{comfort zones}$$",
 "why": "Zones 5 and 1 → 3 weeks."
},
{
 "id": "c7-12",
 "topic": "7.7",
 "front": "Buffer zones and actions",
 "back": "Green: no action. Amber: **formulate** a plan. Red: **execute** it.",
 "why": "Each zone is 33% of the buffer."
},
{
 "id": "c8-01",
 "topic": "8.1",
 "front": "Seven kinds of resources",
 "back": "Labour, equipment, materials, space, services, time, money",
 "why": "Money buys the other resources."
},
{
 "id": "c8-02",
 "topic": "8.2",
 "front": "Why smooth a resource histogram?",
 "back": "Staff are employed for continuous blocks of time, so a **constant** number is best",
 "why": "The total work stays the same."
},
{
 "id": "c8-03",
 "topic": "8.3",
 "front": "Burman's priority list",
 "back": "1 shortest critical · 2 other critical · 3 shortest non-critical · 4 non-critical with least float · 5 other non-critical",
 "why": "Total float priority: smallest float first."
},
{
 "id": "c8-04",
 "topic": "8.4",
 "front": "Resource constraint found: new link in the network?",
 "back": "No. **Amend the dates on the schedule**.",
 "why": "Links make the network messy and may outlive the constraint."
},
{
 "id": "c8-05",
 "topic": "8.5",
 "front": "Three kinds of cost in a cost schedule",
 "back": "Staff costs, overheads, usage charges",
 "why": "A cumulative line never falls."
},
{
 "id": "c9-01",
 "topic": "9.2",
 "front": "Event driven or time driven checkpoint?",
 "back": "Event driven: a particular event has been achieved. Time driven: a pre-determined date arrives.",
 "why": "\"Every Monday\" is time driven."
},
{
 "id": "c9-02",
 "topic": "9.2",
 "front": "RAG",
 "back": "Green: on target. Amber: not on target but recoverable. Red: recoverable **only with difficulty**.",
 "why": "Red is not \"impossible\"."
},
{
 "id": "c9-03",
 "topic": "9.3",
 "front": "Gantt, slip chart, timeline",
 "back": "Gantt: progress now. Slip chart: line that bends. Timeline: how **forecasts** moved over time.",
 "why": "Only the timeline shows history."
},
{
 "id": "c9-04",
 "topic": "9.4",
 "front": "PV, EV, AC",
 "back": "PV = budget of work **scheduled**. EV = budget of work **completed**. AC = real cost of completed work.",
 "why": "Old names: BCWS, BCWP, ACWP."
},
{
 "id": "c9-05",
 "topic": "9.4",
 "front": "Formula: SV and SPI",
 "back": "$$SV=EV-PV\\qquad SPI=\\frac{EV}{PV}$$",
 "why": "Negative, or below 1: **behind** schedule."
},
{
 "id": "c9-06",
 "topic": "9.4",
 "front": "Formula: CV and CPI",
 "back": "$$CV=EV-AC\\qquad CPI=\\frac{EV}{AC}$$",
 "why": "Negative, or below 1: **over** budget."
},
{
 "id": "c9-07",
 "topic": "9.4",
 "front": "Formula: estimate at completion",
 "back": "$$EAC=\\frac{BAC}{CPI}$$",
 "why": "19,000 ÷ 1.86 = 10,215. Divide, do not multiply."
},
{
 "id": "c9-08",
 "topic": "9.6",
 "front": "Getting back on track, in order",
 "back": "1 Renegotiate the deadline · 2 shorten the critical path · 3 reconsider activity dependencies",
 "why": "Overtime, re-allocation, more staff belong to 2."
},
{
 "id": "c9-09",
 "topic": "9.7",
 "front": "Exception report or exception plan?",
 "back": "Report: problems and **options**. Plan: how the **chosen** option is implemented.",
 "why": "Report first."
},
{
 "id": "c9-10",
 "topic": "9.7",
 "front": "Who decides about a change after the cost is known?",
 "back": "**User management**",
 "why": "The developer only assesses practicality and cost."
},
{
 "id": "c10-01",
 "topic": "10.1",
 "front": "Five ISO 12207 processes",
 "back": "Acquisition, supply, operation, maintenance, development",
 "why": "Acquisition = customer; supply = supplier."
},
{
 "id": "c10-02",
 "topic": "10.2",
 "front": "Who carries the risk? Fixed price; time and materials",
 "back": "Fixed price: the **supplier**. Time and materials: the **customer**.",
 "why": "Fixed price is a threat to quality."
},
{
 "id": "c10-03",
 "topic": "10.3",
 "front": "How do you compute a price per FP with bands?",
 "back": "Each band is charged at **its own** price, then add",
 "why": "2,600 FP = 2,000 + 500 + 100."
},
{
 "id": "c10-04",
 "topic": "10.4",
 "front": "Open, restricted, negotiated",
 "back": "Open: any supplier. Restricted: only those invited. Negotiated: one supplier.",
 "why": "Negotiated fits extensions."
},
{
 "id": "c10-05",
 "topic": "10.5",
 "front": "Formula: value for money of a feature",
 "back": "$$\\text{value}=\\text{saving per month}\\times 12\\times\\text{years}$$",
 "why": "4 h × £20 × 12 × 4 = £3,840."
},
{
 "id": "c10-06",
 "topic": "10.6",
 "front": "When does a contract exist?",
 "back": "When the customer **accepts** the bidder's offer",
 "why": "The ITT is only an invitation."
},
{
 "id": "c10-07",
 "topic": "10.7",
 "front": "Escrow",
 "back": "A copy of the source code is kept by an independent service in case the supplier goes out of business",
 "why": "Protects the customer."
},
{
 "id": "c11-01",
 "topic": "11.1",
 "front": "Taylor and Hawthorne",
 "back": "Taylor: scientific management, best methods, financial incentives. Hawthorne: **showing an interest** in a group raises productivity.",
 "why": "Taylor's problem: group norms."
},
{
 "id": "c11-02",
 "topic": "11.1",
 "front": "Theory X and Theory Y",
 "back": "X: people need coercion, direction and control. Y: work is as natural as rest or play.",
 "why": "They are the manager's assumptions."
},
{
 "id": "c11-03",
 "topic": "11.2",
 "front": "Eligible or suitable?",
 "back": "Eligible: right qualifications. Suitable: can do the job.",
 "why": "Belbin: best is suitable but not eligible."
},
{
 "id": "c11-04",
 "topic": "11.3",
 "front": "Herzberg's two kinds of factor",
 "back": "Hygiene: dissatisfied if not right (pay). Motivators: the job feels worthwhile (achievement).",
 "why": "Pay is hygiene."
},
{
 "id": "c11-05",
 "topic": "11.3",
 "front": "Vroom's three influences",
 "back": "Expectancy: effort → performance. Instrumentality: performance → reward. Perceived value of the reward.",
 "why": "One at zero kills motivation."
},
{
 "id": "c11-06",
 "topic": "11.4",
 "front": "Oldham–Hackman characteristics",
 "back": "Skill variety, task identity, task significance; plus autonomy and feedback",
 "why": "The first three make a job meaningful."
},
{
 "id": "c11-07",
 "topic": "11.4",
 "front": "Job enlargement or enrichment?",
 "back": "Enlargement: more tasks. Enrichment: more **responsibility**.",
 "why": "Wider versus deeper."
},
{
 "id": "c11-08",
 "topic": "11.5",
 "front": "Role ambiguity or role conflict?",
 "back": "Ambiguity: you do not know what is expected. Conflict: torn between responsibilities.",
 "why": "Two bosses = conflict."
},
{
 "id": "c11-09",
 "topic": "11.6",
 "front": "Stockholder theory (Friedman)",
 "back": "The employee's duty is to the **owners** of the business above all others",
 "why": "The law must still be obeyed."
},
{
 "id": "c12-01",
 "topic": "12.1",
 "front": "Tuckman and Jensen's stages",
 "back": "Forming → storming → norming → performing → adjourning",
 "why": "Storming comes before norming."
},
{
 "id": "c12-02",
 "topic": "12.2",
 "front": "Belbin: plant, monitor-evaluator, shaper, co-ordinator",
 "back": "Plant: ideas. Monitor-evaluator: judges ideas. Shaper: directs efforts. Co-ordinator: chairs meetings.",
 "why": "Balance beats an \"Apollo\" team."
},
{
 "id": "c12-03",
 "topic": "12.2",
 "front": "Belbin: implementer, completer-finisher, resource investigator, team worker, specialist",
 "back": "Less attractive tasks · gets tasks completed · finds resources · good working environment · the \"techie\"",
 "why": "Finisher closes, implementer does the dull work."
},
{
 "id": "c12-04",
 "topic": "12.3",
 "front": "Additive, compensatory, disjunctive, conjunctive",
 "back": "Summed · pooled judgements · one correct answer · all components needed",
 "why": "Snow, estimates, a bug, modules."
},
{
 "id": "c12-05",
 "topic": "12.3",
 "front": "What is risky shift?",
 "back": "Groups are **more likely to make risky decisions** than individuals",
 "why": "Social loafing = letting others work."
},
{
 "id": "c12-06",
 "topic": "12.4",
 "front": "Weinberg, Brooks, Mills",
 "back": "Weinberg: egoless programming. Brooks: chief programmer teams. Mills: clean-room.",
 "why": "Three names that are often swapped."
},
{
 "id": "c12-07",
 "topic": "12.5",
 "front": "\"Right time\", \"right place\", \"right thing\"",
 "back": "Producer–customer · accessibility · usability",
 "why": "Usability here = fitness for purpose."
},
{
 "id": "c12-08",
 "topic": "12.7",
 "front": "Communication for early, intermediate and implementation stages",
 "back": "Same time/same place → same time/different place → different time/different place",
 "why": "Trust first, routine data last."
},
{
 "id": "c12-09",
 "topic": "12.8",
 "front": "Position power and personal power",
 "back": "Position: coercive, connection, legitimate, reward. Personal: expert, information, referent.",
 "why": "Connection = position; information = personal."
},
{
 "id": "c13-01",
 "topic": "13.2",
 "front": "Six ISO 9126 qualities",
 "back": "Functionality, reliability, usability, efficiency, maintainability, portability",
 "why": "Security is functionality."
},
{
 "id": "c13-02",
 "topic": "13.2",
 "front": "Interoperability or co-existence?",
 "back": "Interoperability: exchange with other systems (functionality). Co-existence: live beside others (portability).",
 "why": "Talk versus share a room."
},
{
 "id": "c13-03",
 "topic": "13.4",
 "front": "Entry, implementation, exit requirement",
 "back": "Before it can start · how it must be done · before it is finished",
 "why": "\"All tests re-run after a fix\" = implementation."
},
{
 "id": "c13-04",
 "topic": "13.4",
 "front": "Boehm: cost of correcting an error at coding and at maintenance",
 "back": "**10 times** and **100 times** the cost at requirements",
 "why": "£50 → £500 → £5,000."
},
{
 "id": "c13-05",
 "topic": "13.5",
 "front": "What does ISO 9001 certify?",
 "back": "The **quality management system**, not the product",
 "why": "It sets no product standards."
},
{
 "id": "c13-06",
 "topic": "13.6",
 "front": "CMMI levels 1–5",
 "back": "Initial, repeatable, defined, managed, optimizing",
 "why": "There is no level zero. Risk management is level 3."
},
{
 "id": "c13-07",
 "topic": "13.7",
 "front": "ISO 15504 ratings",
 "back": "N 0–15% · P >15–50% · L >50–85% · F >85%",
 "why": "85% exactly is still L."
},
{
 "id": "c13-08",
 "topic": "13.8",
 "front": "Three clean-room teams",
 "back": "Specification, development, certification",
 "why": "Developers do not test their code."
},
{
 "id": "c13-09",
 "topic": "13.9",
 "front": "V model pairs",
 "back": "Requirements ↔ user acceptance · system design ↔ system testing · program design ↔ program testing · feasibility ↔ review",
 "why": "Read across the V."
},
{
 "id": "c13-10",
 "topic": "13.9",
 "front": "Black box or glass box?",
 "back": "Glass box: tester knows the internal structure. Black box: tester does not.",
 "why": "Coverage of paths is glass box."
},
{
 "id": "c13-11",
 "topic": "13.10",
 "front": "Formula: errors estimated from two testers",
 "back": "$$\\frac{N_1\\times N_2}{N_{12}}$$",
 "why": "30 × 20 ÷ 15 = 40 in total."
},
{
 "id": "c13-12",
 "topic": "13.10",
 "front": "Formula: bug seeding",
 "back": "$$\\frac{\\text{total errors found}}{\\text{seeded errors found}}\\times\\text{total seeded}$$",
 "why": "40 ÷ 5 × 10 = 80."
},
{
 "id": "c13-13",
 "topic": "13.11",
 "front": "Quality manual or quality plan?",
 "back": "Manual: the whole organization. Plan: one project.",
 "why": "One manual, many plans."
},
{
 "id": "ca-01",
 "topic": "A.1",
 "front": "What is fixed in waterfall and in agile?",
 "back": "Waterfall: requirements. Agile: **time and resources**.",
 "why": "The other one is estimated."
},
{
 "id": "ca-02",
 "topic": "A.2",
 "front": "Four values of the Agile Manifesto",
 "back": "Individuals and interactions · working software · customer collaboration · responding to change",
 "why": "… over processes, documentation, contracts, plans."
},
{
 "id": "ca-03",
 "topic": "A.3",
 "front": "Three pillars and five values of Scrum",
 "back": "Pillars: transparency, inspection, adaptation. Values: courage, focus, commitment, respect, openness.",
 "why": "\"Trust\" is not on the list."
},
{
 "id": "ca-04",
 "topic": "A.4",
 "front": "Product Owner, Scrum Master, Development Team: who does what?",
 "back": "PO: value and **order** of the backlog. SM: Scrum understood and enacted, impediments. Team: how much and how.",
 "why": "No project manager."
},
{
 "id": "ca-05",
 "topic": "A.4",
 "front": "Size of a Development Team",
 "back": "**3 to 9** people, cross-functional and self-organizing",
 "why": "Accountable as a whole."
},
{
 "id": "ca-06",
 "topic": "A.5",
 "front": "Time-boxes: planning, daily scrum, review, retrospective",
 "back": "**8 h, 15 min, 4 h, 3 h**",
 "why": "Sprint: 1–4 weeks."
},
{
 "id": "ca-07",
 "topic": "A.5",
 "front": "Sprint review or retrospective?",
 "back": "Review: the **increment**. Retrospective: the **way of working**.",
 "why": "Review → revised product backlog."
},
{
 "id": "ca-08",
 "topic": "A.5",
 "front": "Who can cancel a sprint, and when?",
 "back": "Only the **Product Owner**, when the sprint goal is obsolete",
 "why": "Unfinished work is no reason."
},
{
 "id": "ca-09",
 "topic": "A.6",
 "front": "INVEST",
 "back": "Independent, Negotiable, Valuable, Estimable, Small, Testable",
 "why": "S is small, not specific."
},
{
 "id": "ca-10",
 "topic": "A.6",
 "front": "Form of a user story",
 "back": "As a <type of user>, I want <some goal> so that <some reason>.",
 "why": "Card, conversation, confirmation."
},
{
 "id": "ca-11",
 "topic": "A.7",
 "front": "Definition of Ready or Definition of Done?",
 "back": "Ready: may enter a sprint. Done: may leave it.",
 "why": "90% done = not done."
},
{
 "id": "ca-12",
 "topic": "A.8",
 "front": "Planning poker: what happens after the cards are shown?",
 "back": "The **highest and lowest** explain, then everybody estimates again",
 "why": "No averaging."
},
{
 "id": "ca-13",
 "topic": "A.9",
 "front": "Formula: velocity and number of sprints",
 "back": "$$\\text{sprints}=\\frac{\\text{total points}}{\\text{velocity}}\\ \\text{(round up)}$$",
 "why": "Velocity counts finished stories only."
},
{
 "id": "ca-14",
 "topic": "A.9",
 "front": "Burndown line above the ideal line",
 "back": "**Behind** schedule: more work remains than planned",
 "why": "Below = ahead."
},
{
 "id": "ca-15",
 "topic": "A.10",
 "front": "Four Kanban principles",
 "back": "Visualize work, limit work in process, manage flow, make policies explicit",
 "why": "WIP limit: finish before you start."
},
{
 "id": "ca-16",
 "topic": "A.12",
 "front": "Agile testing pyramid",
 "back": "Many **unit tests** (about 70%), few UI tests (about 1%)",
 "why": "Aim: prevent bugs."
},
{
 "id": "ca-17",
 "topic": "A.12",
 "front": "Several teams, one product: how many product backlogs?",
 "back": "**One**",
 "why": "Scrum of Scrums co-ordinates the teams."
}
],

"drills": [
{
 "id": "d1-02",
 "topic": "1.5",
 "title": "Write a SMART objective",
 "source": "New variant",
 "question": [
  "A manager writes: \"The new help desk system should make our customers happier.\" Say which SMART letters fail and write a better objective."
 ],
 "steps": [
  [
   "**S** fails: \"happier\" is not concrete. **M** fails: there is no number. **T** fails: there is no date."
  ],
  [
   "**A** and **R** cannot be judged until the objective is concrete."
  ],
  [
   "Better: \"By 30 June, the help desk answers 90% of all customer questions within 4 working hours (today: 60%).\""
  ],
  [
   "Check: specific (help desk answers), measurable (90%, 4 hours), achievable (from 60%), relevant (serves the customers), time constrained (30 June)."
  ]
 ],
 "markScheme": [
  "Writing an activity (\"train the staff\") instead of a result.",
  "R explained as \"realistic\": the slides say **relevant**.",
  "A number without a date, or a date without a number."
 ]
},
{
 "id": "d1-01",
 "topic": "1.7",
 "title": "From data to a decision",
 "source": "New variant",
 "question": [
  "A team must enter 24,000 customer records in 60 working days. After 20 days, 6,000 records are done.",
  "(a) Turn the data into information. (b) Compare it with the objective. (c) When will the work be finished at this speed? (d) Which rate is needed from now on?"
 ],
 "steps": [
  [
   "(a) Rate so far = 6,000 ÷ 20 = **300 records a day**."
  ],
  [
   "(b) The plan needs 24,000 ÷ 60 = 400 records a day. 300 is less than 400, so the team is **behind**."
  ],
  [
   "(c) 24,000 ÷ 300 = **day 80**, which is 20 days late."
  ],
  [
   "(d) Remaining: 24,000 − 6,000 = 18,000 records in 60 − 20 = 40 days = **450 records a day**."
  ]
 ],
 "markScheme": [
  "Calling \"6,000 records\" information: it is only data until it is compared.",
  "Dividing by 60 days instead of the 20 days that have passed.",
  "Forgetting that the needed rate uses the *remaining* work and the *remaining* days."
 ]
},
{
 "id": "d2-01",
 "topic": "2.4",
 "title": "Net profit, payback and ROI",
 "source": "Slide example · Chapter 2, slides 14–16",
 "question": [
  "A project needs an investment of £100,000 in year 0. The cash-flows in years 1–5 are £10,000, £10,000, £10,000, £20,000, £100,000.",
  "(a) What is the net profit? (b) In which year is the payback point? (c) What is the ROI?"
 ],
 "steps": [
  [
   "Write the running total after each year.",
   "| Year | Cash-flow | Running total |",
   "| 0 | −100,000 | −100,000 |",
   "| 1 | 10,000 | −90,000 |",
   "| 2 | 10,000 | −80,000 |",
   "| 3 | 10,000 | −70,000 |",
   "| 4 | 20,000 | −50,000 |",
   "| 5 | 100,000 | 50,000 |"
  ],
  [
   "(a) Net profit = last running total = **£50,000**."
  ],
  [
   "(b) The running total first becomes positive **in year 5**."
  ],
  [
   "(c) Average annual profit = 50,000 ÷ 5 = £10,000.",
   "ROI = 10,000 ÷ 100,000 × 100 = **10%**."
  ]
 ],
 "markScheme": [
  "Net profit without subtracting the investment: (a) is lost.",
  "Payback read from the yearly cash-flow instead of the running total: (b) is lost.",
  "Total profit used in ROI gives 50%: (c) is lost.",
  "Dividing by 6 years because year 0 was counted: (c) is lost."
 ]
},
{
 "id": "d2-02",
 "topic": "2.4",
 "title": "Net profit, payback and ROI",
 "source": "New variant",
 "question": [
  "A project needs an investment of £80,000 in year 0. The cash-flows in years 1–4 are £20,000, £30,000, £35,000, £20,000.",
  "(a) What is the net profit? (b) In which year is the payback point? (c) What is the ROI?"
 ],
 "steps": [
  [
   "Write the running total after each year.",
   "| Year | Cash-flow | Running total |",
   "| 0 | −80,000 | −80,000 |",
   "| 1 | 20,000 | −60,000 |",
   "| 2 | 30,000 | −30,000 |",
   "| 3 | 35,000 | 5,000 |",
   "| 4 | 20,000 | 25,000 |"
  ],
  [
   "(a) Net profit = last running total = **£25,000**."
  ],
  [
   "(b) The running total first becomes positive **in year 3**."
  ],
  [
   "(c) Average annual profit = 25,000 ÷ 4 = £6,250.",
   "ROI = 6,250 ÷ 80,000 × 100 = **7.8%**."
  ]
 ],
 "markScheme": [
  "Net profit without subtracting the investment: (a) is lost.",
  "Payback read from the yearly cash-flow instead of the running total: (b) is lost.",
  "Total profit used in ROI gives 31.3%: (c) is lost.",
  "Dividing by 5 years because year 0 was counted: (c) is lost."
 ]
},
{
 "id": "d2-03",
 "topic": "2.5",
 "title": "Net present value",
 "source": "Slide example · Chapter 2, slides 18–19",
 "question": [
  "Investment in year 0: £100,000. Cash-flows in years 1–5: £10,000, £10,000, £10,000, £20,000, £100,000. The discount rate is 10%.",
  "(a) Compute the NPV. (b) Is the project better than investing the money at this rate?"
 ],
 "steps": [
  [
   "Write the discount factor of each year with $DF=\\frac{1}{(1+r)^t}$.",
   "Year 1: 1 ÷ 1.10 = 0.9091. Year 2: 1 ÷ 1.10² = 0.8264, and so on."
  ],
  [
   "Multiply each cash-flow by its factor.",
   "| Year | Cash-flow | DF | Discounted |",
   "| 0 | −100,000 | 1.0000 | −100,000 |",
   "| 1 | 10,000 | 0.9091 | 9,091 |",
   "| 2 | 10,000 | 0.8264 | 8,264 |",
   "| 3 | 10,000 | 0.7513 | 7,513 |",
   "| 4 | 20,000 | 0.6830 | 13,660 |",
   "| 5 | 100,000 | 0.6209 | 62,090 |"
  ],
  [
   "(a) Add everything: 100,618 − 100,000 = **£618**."
  ],
  [
   "(b) The NPV is positive, so **yes**: the project is better than investing at 10%."
  ]
 ],
 "markScheme": [
  "Year 0 forgotten: the NPV becomes far too large.",
  "Year 0 discounted as if it were year 1: all factors shift by one year.",
  "Multiplying by $(1+r)^t$ instead of dividing.",
  "No conclusion written: the sign of the NPV must be interpreted."
 ]
},
{
 "id": "d2-04",
 "topic": "2.5",
 "title": "Net present value",
 "source": "New variant",
 "question": [
  "Investment in year 0: £50,000. Cash-flows in years 1–3: £15,000, £20,000, £25,000. The discount rate is 8%.",
  "(a) Compute the NPV. (b) Is the project better than investing the money at this rate?"
 ],
 "steps": [
  [
   "Write the discount factor of each year with $DF=\\frac{1}{(1+r)^t}$.",
   "Year 1: 1 ÷ 1.08 = 0.9259. Year 2: 1 ÷ 1.08² = 0.8573, and so on."
  ],
  [
   "Multiply each cash-flow by its factor.",
   "| Year | Cash-flow | DF | Discounted |",
   "| 0 | −50,000 | 1.0000 | −50,000 |",
   "| 1 | 15,000 | 0.9259 | 13,889 |",
   "| 2 | 20,000 | 0.8573 | 17,146 |",
   "| 3 | 25,000 | 0.7938 | 19,845 |"
  ],
  [
   "(a) Add everything: 50,880 − 50,000 = **£880**."
  ],
  [
   "(b) The NPV is positive, so **yes**: the project is better than investing at 8%."
  ]
 ],
 "markScheme": [
  "Year 0 forgotten: the NPV becomes far too large.",
  "Year 0 discounted as if it were year 1: all factors shift by one year.",
  "Multiplying by $(1+r)^t$ instead of dividing.",
  "No conclusion written: the sign of the NPV must be interpreted."
 ]
},
{
 "id": "d2-05",
 "topic": "2.7",
 "title": "Decision tree",
 "source": "Slide example · Chapter 2, slide 23",
 "question": [
  "A company can **extend the old system** or **replace the system**. The market expands with probability 0.2.",
  "| Choice | Expansion | No expansion |",
  "| extend the old system | −100,000 | 75,000 |",
  "| replace the system | 250,000 | −50,000 |",
  "The numbers are NPVs in £. Which choice has the better expected value?"
 ],
 "steps": [
  [
   "Probability of no expansion = 1 − 0.2 = 0.8."
  ],
  [
   "extend the old system: 0.2 × (−100,000) + 0.8 × 75,000 = −20,000 + 60,000 = **£40,000**."
  ],
  [
   "replace the system: 0.2 × 250,000 + 0.8 × (−50,000) = 50,000 − 40,000 = **£10,000**."
  ],
  [
   "Choose the higher expected value: **extend the old system**."
  ]
 ],
 "markScheme": [
  "Minus sign lost in one of the products.",
  "Probabilities of the two choices mixed.",
  "Choosing the biggest single outcome instead of the expected value.",
  "Correct numbers, but no decision written."
 ]
},
{
 "id": "d2-06",
 "topic": "2.7",
 "title": "Decision tree",
 "source": "New variant",
 "question": [
  "A company can **build a new product** or **improve the old product**. The market expands with probability 0.3.",
  "| Choice | Expansion | No expansion |",
  "| build a new product | 300,000 | −60,000 |",
  "| improve the old product | 80,000 | 40,000 |",
  "The numbers are NPVs in £. Which choice has the better expected value?"
 ],
 "steps": [
  [
   "Probability of no expansion = 1 − 0.3 = 0.7."
  ],
  [
   "build a new product: 0.3 × 300,000 + 0.7 × (−60,000) = 90,000 − 42,000 = **£48,000**."
  ],
  [
   "improve the old product: 0.3 × 80,000 + 0.7 × 40,000 = 24,000 + 28,000 = **£52,000**."
  ],
  [
   "Choose the higher expected value: **improve the old product**."
  ]
 ],
 "markScheme": [
  "Minus sign lost in one of the products.",
  "Probabilities of the two choices mixed.",
  "Choosing the biggest single outcome instead of the expected value.",
  "Correct numbers, but no decision written."
 ]
},
{
 "id": "d3-01",
 "topic": "3.3",
 "title": "Write a product description",
 "source": "Slide exercise · Chapter 3",
 "question": [
  "Write a **product description** (PD) for the product \"test data\". Use the headings from the slide."
 ],
 "steps": [
  [
   "**Identity and description:** test data TD-1: input values together with the expected results."
  ],
  [
   "**Derivation** (what is it based on?): the requirements specification."
  ],
  [
   "**Composition** (what does it contain?): for each record an identifier, the input values, the expected output and the requirement that it tests."
  ],
  [
   "**Format:** a spreadsheet with one row per record. **Relevant standards:** the test standard of the organization."
  ],
  [
   "**Quality criteria:** every requirement is covered by at least one record, and somebody other than the author has checked the expected results."
  ]
 ],
 "markScheme": [
  "Describing the *activity* \"testing\" instead of the *product*.",
  "Derivation and composition swapped: based on / contains.",
  "A quality criterion that cannot be checked, such as \"good data\".",
  "A heading left out."
 ]
},
{
 "id": "d4-01",
 "topic": "4.5",
 "title": "Order increments by V/C ratio",
 "source": "Slide example · Chapter 4, slide 22",
 "question": [
  "Value to the customer (V) and cost to the developers (C) of each increment are:",
  "| Increment | V | C |",
  "| Profit reports | 9 | 1 |",
  "| Online database | 1 | 9 |",
  "| Ad hoc enquiry | 5 | 5 |",
  "| Purchasing plans | 9 | 4 |",
  "| Profit-based pay | 9 | 0 |",
  "There are no physical prerequisites. In which order should the increments be delivered?"
 ],
 "steps": [
  [
   "Compute V ÷ C for each increment. If C is 0, the ratio is infinite.",
   "| Increment | V ÷ C |",
   "| Profit reports | 9 |",
   "| Online database | 0.11 |",
   "| Ad hoc enquiry | 1 |",
   "| Purchasing plans | 2.25 |",
   "| Profit-based pay | ∞ |"
  ],
  [
   "Sort from the **highest** ratio to the lowest."
  ],
  [
   "Order: Profit-based pay → Profit reports → Purchasing plans → Ad hoc enquiry → Online database."
  ]
 ],
 "markScheme": [
  "Sorting by value only and ignoring the cost.",
  "Computing C ÷ V: the order is reversed.",
  "Placing the increment with C = 0 last instead of first.",
  "Ignoring a physical prerequisite, if the question gives one."
 ]
},
{
 "id": "d4-02",
 "topic": "4.5",
 "title": "Order increments by V/C ratio",
 "source": "New variant",
 "question": [
  "Value to the customer (V) and cost to the developers (C) of each increment are:",
  "| Increment | V | C |",
  "| Online booking | 8 | 5 |",
  "| Price list | 6 | 2 |",
  "| Loyalty points | 4 | 8 |",
  "| Email reminders | 7 | 2 |",
  "There are no physical prerequisites. In which order should the increments be delivered?"
 ],
 "steps": [
  [
   "Compute V ÷ C for each increment. If C is 0, the ratio is infinite.",
   "| Increment | V ÷ C |",
   "| Online booking | 1.60 |",
   "| Price list | 3 |",
   "| Loyalty points | 0.50 |",
   "| Email reminders | 3.50 |"
  ],
  [
   "Sort from the **highest** ratio to the lowest."
  ],
  [
   "Order: Email reminders → Price list → Online booking → Loyalty points."
  ]
 ],
 "markScheme": [
  "Sorting by value only and ignoring the cost.",
  "Computing C ÷ V: the order is reversed.",
  "Placing the increment with C = 0 last instead of first.",
  "Ignoring a physical prerequisite, if the question gives one."
 ]
},
{
 "id": "d4-03",
 "topic": "4.8",
 "title": "Choose the project approach",
 "source": "New variant (long answer)",
 "question": [
  "Choose an approach for each project and give the reason. (a) A bank replaces a large payment system; the rules are fixed by law and well known. (b) A start-up builds an app for a new idea; nobody knows what users want. (c) A team converts 40 reports to a new format, as it did last year."
 ],
 "steps": [
  [
   "Judge **uncertainty** first, then **complexity**.",
   "| Project | Uncertainty | Complexity |",
   "| (a) | low | high |",
   "| (b) | high | open |",
   "| (c) | low | low |"
  ],
  [
   "(a) Complexity is high but uncertainty is not → **incremental**."
  ],
  [
   "(b) Uncertainty is high → **evolutionary**."
  ],
  [
   "(c) Both are low → **one-shot**."
  ]
 ],
 "markScheme": [
  "Choosing evolutionary for (a) because the project is big.",
  "Naming an approach without the reason.",
  "Checking complexity before uncertainty."
 ]
},
{
 "id": "d5-01",
 "topic": "5.3",
 "title": "Estimating by analogy",
 "source": "New example",
 "question": [
  "The new project has 7 inputs and 15 outputs. Two finished projects are known:",
  "| Project | Inputs | Outputs | Effort (days) |",
  "| A | 8 | 17 | 40 |",
  "| B | 5 | 10 | 25 |",
  "Estimate the effort of the new project with the Euclidean distance."
 ],
 "steps": [
  [
   "Use $d=\\sqrt{(I_t-I_s)^2+(O_t-O_s)^2}$."
  ],
  [
   "A: differences 1 and 2. $d=\\sqrt{1^2+2^2}=2.24$."
  ],
  [
   "B: differences 2 and 5. $d=\\sqrt{2^2+5^2}=5.39$."
  ],
  [
   "The smallest distance is A, so the estimate is **40 days**."
  ]
 ],
 "markScheme": [
  "Adding the differences without squaring.",
  "Choosing the largest distance.",
  "Giving the distance as the answer instead of the effort."
 ]
},
{
 "id": "d5-02",
 "topic": "5.3",
 "title": "Estimating by analogy",
 "source": "New variant",
 "question": [
  "The new project has 12 inputs and 20 outputs. Two finished projects are known:",
  "| Project | Inputs | Outputs | Effort (days) |",
  "| A | 9 | 16 | 55 |",
  "| B | 14 | 23 | 70 |",
  "Estimate the effort of the new project with the Euclidean distance."
 ],
 "steps": [
  [
   "Use $d=\\sqrt{(I_t-I_s)^2+(O_t-O_s)^2}$."
  ],
  [
   "A: differences 3 and 4. $d=\\sqrt{3^2+4^2}=5$."
  ],
  [
   "B: differences 2 and 3. $d=\\sqrt{2^2+3^2}=3.61$."
  ],
  [
   "The smallest distance is B, so the estimate is **70 days**."
  ]
 ],
 "markScheme": [
  "Adding the differences without squaring.",
  "Choosing the largest distance.",
  "Giving the distance as the answer instead of the effort."
 ]
},
{
 "id": "d5-03",
 "topic": "5.4",
 "title": "IFPUG function points and effort",
 "source": "Slide example · Chapter 5, slides 23–25",
 "question": [
  "Classify each item and count the function points.",
  "| Item | Complexity |",
  "| Transaction to input, amend and delete employee details | medium |",
  "| Transaction that calculates pay from timesheet data that is input | high |",
  "| Transaction that prints pay-to-date details of each employee | medium |",
  "| Payroll file of this system | medium |",
  "| Personnel file maintained by another system | low |",
  "The team delivers 5 FP a day. How long does the work take?"
 ],
 "steps": [
  [
   "Name the type of each item. Does it update files (EI), print a report (EO) or only answer (EQ)? Is the file our own (LIF) or from another system (EIF)?",
   "| Item | Type |",
   "| Transaction to input, amend and delete employee details | EI |",
   "| Transaction that calculates pay from timesheet data that is input | EI |",
   "| Transaction that prints pay-to-date details of each employee | EO |",
   "| Payroll file of this system | LIF |",
   "| Personnel file maintained by another system | EIF |"
  ],
  [
   "Read the weight for the type and the complexity.",
   "| Item | FP |",
   "| Transaction to input, amend and delete employee details | 4 |",
   "| Transaction that calculates pay from timesheet data that is input | 6 |",
   "| Transaction that prints pay-to-date details of each employee | 5 |",
   "| Payroll file of this system | 10 |",
   "| Personnel file maintained by another system | 5 |"
  ],
  [
   "Add: 4 + 6 + 5 + 10 + 5 = **30 FP**."
  ],
  [
   "Effort = size ÷ productivity = 30 ÷ 5 = **6 days**."
  ]
 ],
 "markScheme": [
  "A file of another application counted as LIF instead of EIF.",
  "One transaction (input, amend, delete) counted three times.",
  "A calculation from data that is input counted as an output: it is an EI.",
  "Multiplying by the productivity instead of dividing."
 ]
},
{
 "id": "d5-04",
 "topic": "5.4",
 "title": "IFPUG function points and effort",
 "source": "New variant",
 "question": [
  "Classify each item and count the function points.",
  "| Item | Complexity |",
  "| Transaction to record a book loan | medium |",
  "| Monthly report of overdue books | high |",
  "| Screen where a reader checks the return date | low |",
  "| Loan file of this system | medium |",
  "| Book catalogue file of this system | low |",
  "| Student file maintained by the student office | medium |",
  "The team delivers 4 FP a day. How long does the work take?"
 ],
 "steps": [
  [
   "Name the type of each item. Does it update files (EI), print a report (EO) or only answer (EQ)? Is the file our own (LIF) or from another system (EIF)?",
   "| Item | Type |",
   "| Transaction to record a book loan | EI |",
   "| Monthly report of overdue books | EO |",
   "| Screen where a reader checks the return date | EQ |",
   "| Loan file of this system | LIF |",
   "| Book catalogue file of this system | LIF |",
   "| Student file maintained by the student office | EIF |"
  ],
  [
   "Read the weight for the type and the complexity.",
   "| Item | FP |",
   "| Transaction to record a book loan | 4 |",
   "| Monthly report of overdue books | 7 |",
   "| Screen where a reader checks the return date | 3 |",
   "| Loan file of this system | 10 |",
   "| Book catalogue file of this system | 7 |",
   "| Student file maintained by the student office | 7 |"
  ],
  [
   "Add: 4 + 7 + 3 + 10 + 7 + 7 = **38 FP**."
  ],
  [
   "Effort = size ÷ productivity = 38 ÷ 4 = **9.5 days**."
  ]
 ],
 "markScheme": [
  "A file of another application counted as LIF instead of EIF.",
  "One transaction (input, amend, delete) counted three times.",
  "A calculation from data that is input counted as an output: it is an EI.",
  "Multiplying by the productivity instead of dividing."
 ]
},
{
 "id": "d5-06",
 "topic": "5.5",
 "title": "Mark II function points",
 "source": "New variant",
 "question": [
  "Compute the size with Mark II function points.",
  "| Transaction | Input items | Entity types | Output items |",
  "| Record a loan | 8 | 3 | 5 |",
  "| Show a reader | 1 | 2 | 12 |"
 ],
 "steps": [
  [
   "Formula for each transaction: $FP=0.58N_i+1.66N_e+0.26N_o$."
  ],
  [
   "Record a loan: 4.64 + 4.98 + 1.30 = **10.92**."
  ],
  [
   "Show a reader: 0.58 + 3.32 + 3.12 = **7.02**."
  ],
  [
   "Total: 10.92 + 7.02 = **17.94 FP**."
  ]
 ],
 "markScheme": [
  "Swapping 0.58 (input) and 0.26 (output).",
  "Counting records instead of entity **types**.",
  "Computing one transaction and forgetting to add the others."
 ]
},
{
 "id": "d5-05",
 "topic": "5.6",
 "title": "COSMIC function points",
 "source": "New variant",
 "question": [
  "A heating controller receives a temperature value from a sensor. It reads the wished temperature from storage. It sends a command to the boiler, updates the display and writes a log record to storage. A user can also send a new wished temperature, which is written to storage.",
  "What is the size in Cfsu?"
 ],
 "steps": [
  [
   "List every data movement.",
   "| Movement | Type |",
   "| Temperature from the sensor | Entry |",
   "| Wished temperature from storage | Read |",
   "| Command to the boiler | Exit |",
   "| Update of the display | Exit |",
   "| Log record to storage | Write |",
   "| New wished temperature from the user | Entry |",
   "| New wished temperature to storage | Write |"
  ],
  [
   "Count: 2 entries + 1 read + 2 exits + 2 writes."
  ],
  [
   "Each movement counts 1: 2 + 1 + 2 + 2 = **7 Cfsu**."
  ]
 ],
 "markScheme": [
  "Using weights: COSMIC has none.",
  "Calling a message from a sensor a \"read\": reads come from persistent storage only.",
  "Missing one of several exits."
 ]
},
{
 "id": "d5-07",
 "topic": "5.7",
 "title": "COCOMO 81 effort",
 "source": "Slide example · Chapter 5, slide 33",
 "question": [
  "An organic system will have 12,000 lines of code. Use c = 2.4 and k = 1.05.",
  "(a) Compute the nominal effort. (b) The multiplier for high analyst capability is 0.80. Compute the adjusted effort."
 ],
 "steps": [
  [
   "Size in thousands: 12,000 ÷ 1,000 = 12 kloc."
  ],
  [
   "Power first: 12^1.05^ = 13.59."
  ],
  [
   "(a) Effort = 2.4 × 13.59 = **32.6 person-months**."
  ],
  [
   "(b) Adjusted effort = 32.6 × 0.80 = **26.1 person-months**."
  ]
 ],
 "markScheme": [
  "Lines of code used instead of kloc.",
  "Multiplying c by the size before taking the power.",
  "Dividing by the multiplier.",
  "A capable team that makes the effort larger: a sign that something is wrong."
 ]
},
{
 "id": "d5-08",
 "topic": "5.7",
 "title": "COCOMO 81 effort",
 "source": "New variant",
 "question": [
  "An embedded system will have 8,000 lines of code. Use c = 3.6 and k = 1.2.",
  "(a) Compute the nominal effort. (b) The multiplier for low analyst capability is 1.19. Compute the adjusted effort."
 ],
 "steps": [
  [
   "Size in thousands: 8,000 ÷ 1,000 = 8 kloc."
  ],
  [
   "Power first: 8^1.2^ = 12.13."
  ],
  [
   "(a) Effort = 3.6 × 12.13 = **43.7 person-months**."
  ],
  [
   "(b) Adjusted effort = 43.7 × 1.19 = **52.0 person-months**."
  ]
 ],
 "markScheme": [
  "Lines of code used instead of kloc.",
  "Multiplying c by the size before taking the power.",
  "Dividing by the multiplier.",
  "A capable team that makes the effort larger: a sign that something is wrong."
 ]
},
{
 "id": "d5-09",
 "topic": "5.8",
 "title": "COCOMO II early design",
 "source": "Slide example · Chapter 5, slides 37–42",
 "question": [
  "Size: 10 kloc. The scale factors are rated and valued as follows:",
  "| Driver | Rating | Value |",
  "| PREC | very high | 1.24 |",
  "| FLEX | very low | 5.07 |",
  "| RESL | high | 2.83 |",
  "| TEAM | high | 2.19 |",
  "| PMAT | low | 6.24 |",
  "Effort multipliers that are not nominal: RCPX very high = 1.91; PDIF very high = 1.81; PERS extra high = 0.50.",
  "(a) Compute the exponent sf. (b) Compute the nominal effort. (c) Compute the adjusted effort. (A = 2.94, B = 0.91)"
 ],
 "steps": [
  [
   "Add the scale factor values: 1.24 + 5.07 + 2.83 + 2.19 + 6.24 = 17.57."
  ],
  [
   "(a) sf = 0.91 + 0.01 × 17.57 = **1.0857**."
  ],
  [
   "10^1.0857^ = 12.18.",
   "(b) Effort = 2.94 × 12.18 = **35.8 person-months**."
  ],
  [
   "(c) 35.8 × 1.91 × 1.81 × 0.50 = **61.9 person-months**."
  ]
 ],
 "markScheme": [
  "Multiplying the effort by the scale factors.",
  "Forgetting the factor 0.01 in the exponent.",
  "Forgetting the constant 0.91.",
  "Adding the effort multipliers instead of multiplying them."
 ]
},
{
 "id": "d5-10",
 "topic": "5.8",
 "title": "COCOMO II early design",
 "source": "New variant",
 "question": [
  "Size: 25 kloc. The scale factors are rated and valued as follows:",
  "| Driver | Rating | Value |",
  "| PREC | high | 2.48 |",
  "| FLEX | nominal | 3.04 |",
  "| RESL | low | 5.65 |",
  "| TEAM | very high | 1.10 |",
  "| PMAT | nominal | 4.68 |",
  "Effort multipliers that are not nominal: RCPX high = 1.33; PERS high = 0.83.",
  "(a) Compute the exponent sf. (b) Compute the nominal effort. (c) Compute the adjusted effort. (A = 2.94, B = 0.91)"
 ],
 "steps": [
  [
   "Add the scale factor values: 2.48 + 3.04 + 5.65 + 1.10 + 4.68 = 16.95."
  ],
  [
   "(a) sf = 0.91 + 0.01 × 16.95 = **1.0795**."
  ],
  [
   "25^1.0795^ = 32.29.",
   "(b) Effort = 2.94 × 32.29 = **94.9 person-months**."
  ],
  [
   "(c) 94.9 × 1.33 × 0.83 = **104.8 person-months**."
  ]
 ],
 "markScheme": [
  "Multiplying the effort by the scale factors.",
  "Forgetting the factor 0.01 in the exponent.",
  "Forgetting the constant 0.91.",
  "Adding the effort multipliers instead of multiplying them."
 ]
},
{
 "id": "d6-01",
 "topic": "6.4",
 "title": "Critical path, float and delay",
 "source": "Slide example · Chapter 6, slide 20",
 "question": [
  "| Activity | Duration (weeks) | Predecessors |",
  "| A | 6 | – |",
  "| B | 4 | – |",
  "| C | 3 | A |",
  "| D | 4 | B |",
  "| E | 3 | B |",
  "| F | 10 | – |",
  "| G | 3 | E, F |",
  "| H | 2 | C, D |",
  "(a) Find ES, EF, LS and LF. (b) How long is the project? (c) What is the critical path? (d) A takes 5 weeks longer. What is the new project end?"
 ],
 "steps": [
  [
   "**Forward pass.** ES = largest EF of the predecessors; EF = ES + duration.",
   "| Act. | ES | EF |",
   "| A | 0 | 6 |",
   "| B | 0 | 4 |",
   "| C | 6 | 9 |",
   "| D | 4 | 8 |",
   "| E | 4 | 7 |",
   "| F | 0 | 10 |",
   "| G | 10 | 13 |",
   "| H | 9 | 11 |"
  ],
  [
   "(b) The largest EF is **13 weeks**."
  ],
  [
   "**Backward pass.** LF = smallest LS of the successors; LS = LF − duration.",
   "| Act. | LS | LF | Float |",
   "| A | 2 | 8 | 2 |",
   "| B | 3 | 7 | 3 |",
   "| C | 8 | 11 | 2 |",
   "| D | 7 | 11 | 3 |",
   "| E | 7 | 10 | 3 |",
   "| F | 0 | 10 | 0 |",
   "| G | 10 | 13 | 0 |",
   "| H | 11 | 13 | 2 |"
  ],
  [
   "(c) The activities with float 0 form the critical path: **F → G**."
  ],
  [
   "(d) A has a float of 2. Delay of the project = 5 − 2 = 3 → new end **16 weeks**."
  ]
 ],
 "markScheme": [
  "Taking the smallest EF in the forward pass.",
  "Taking the largest LS in the backward pass.",
  "LF of a last activity set to its own EF instead of the project end.",
  "Adding the whole delay and ignoring the float."
 ]
},
{
 "id": "d6-02",
 "topic": "6.4",
 "title": "Critical path, float and delay",
 "source": "New variant",
 "question": [
  "| Activity | Duration (weeks) | Predecessors |",
  "| A | 4 | – |",
  "| B | 3 | – |",
  "| C | 5 | A |",
  "| D | 5 | B |",
  "| E | 2 | B |",
  "| F | 3 | C, D |",
  "| G | 4 | E |",
  "(a) Find ES, EF, LS and LF. (b) How long is the project? (c) What is the critical path? (d) E takes 5 weeks longer. What is the new project end?"
 ],
 "steps": [
  [
   "**Forward pass.** ES = largest EF of the predecessors; EF = ES + duration.",
   "| Act. | ES | EF |",
   "| A | 0 | 4 |",
   "| B | 0 | 3 |",
   "| C | 4 | 9 |",
   "| D | 3 | 8 |",
   "| E | 3 | 5 |",
   "| F | 9 | 12 |",
   "| G | 5 | 9 |"
  ],
  [
   "(b) The largest EF is **12 weeks**."
  ],
  [
   "**Backward pass.** LF = smallest LS of the successors; LS = LF − duration.",
   "| Act. | LS | LF | Float |",
   "| A | 0 | 4 | 0 |",
   "| B | 1 | 4 | 1 |",
   "| C | 4 | 9 | 0 |",
   "| D | 4 | 9 | 1 |",
   "| E | 6 | 8 | 3 |",
   "| F | 9 | 12 | 0 |",
   "| G | 8 | 12 | 3 |"
  ],
  [
   "(c) The activities with float 0 form the critical path: **A → C → F**."
  ],
  [
   "(d) E has a float of 3. Delay of the project = 5 − 3 = 2 → new end **14 weeks**."
  ]
 ],
 "markScheme": [
  "Taking the smallest EF in the forward pass.",
  "Taking the largest LS in the backward pass.",
  "LF of a last activity set to its own EF instead of the project end.",
  "Adding the whole delay and ignoring the float."
 ]
},
{
 "id": "d6-03",
 "topic": "6.5",
 "title": "One activity: EF, LS and float",
 "source": "Slide example · Chapter 6, slide 15",
 "question": [
  "An activity has an earliest start of day 5, a latest finish of day 30 and a duration of 10 days.",
  "Find the earliest finish, the latest start and the float."
 ],
 "steps": [
  [
   "EF = ES + duration = 5 + 10 = **15**."
  ],
  [
   "LS = LF − duration = 30 − 10 = **20**."
  ],
  [
   "Float = LF − ES − duration = 30 − 5 − 10 = **15 days**. Check: LS − ES = 20 − 5 = 15."
  ]
 ],
 "markScheme": [
  "Float computed as LF − ES = 25: the duration is forgotten.",
  "EF and LS mixed up."
 ]
},
{
 "id": "d6-04",
 "topic": "6.5",
 "title": "Free and interfering float",
 "source": "Slide example · Chapter 6, slide 28",
 "question": [
  "Activity B starts on day 0, takes 4 days and has a latest finish of 9. The next activity D has an earliest start of 7.",
  "Find the total, free and interfering float of B."
 ],
 "steps": [
  [
   "EF of B = 0 + 4 = 4."
  ],
  [
   "Total float = LF − ES − duration = 9 − 0 − 4 = **5**."
  ],
  [
   "Free float = ES of the next − EF = 7 − 4 = **3**."
  ],
  [
   "Interfering float = total − free = 5 − 3 = **2**."
  ]
 ],
 "markScheme": [
  "Free float compared with the LS instead of the ES of the next activity.",
  "Free and interfering float swapped."
 ]
},
{
 "id": "d7-01",
 "topic": "7.4",
 "title": "Risk exposure and leverage",
 "source": "Slide example · Chapter 7, slide 17",
 "question": [
  "Fire: the damage would be £200,000 with a probability of 1%. A fire alarm costs £500 and lowers the probability to 0.5%.",
  "(a) Compute the risk exposure before and after. (b) Compute the RRL. (c) Is the action worth doing?"
 ],
 "steps": [
  [
   "(a) Before: 200,000 × 0.01 = **£2,000**.",
   "After: 200,000 × 0.005 = **£1,000**."
  ],
  [
   "(b) RRL = (2,000 − 1,000) ÷ 500 = **2**."
  ],
  [
   "(c) RRL is above 1.00, so **yes**, it is worth doing."
  ]
 ],
 "markScheme": [
  "Percent not changed into a decimal number.",
  "Exposure after the action forgotten in the numerator.",
  "Dividing by the damage instead of the cost of the action.",
  "No conclusion written."
 ]
},
{
 "id": "d7-02",
 "topic": "7.4",
 "title": "Risk exposure and leverage",
 "source": "New variant",
 "question": [
  "A key developer leaves: the damage would be £40,000 with a probability of 30%. A training programme for a second person costs £10,000 and lowers the probability to 10%.",
  "(a) Compute the risk exposure before and after. (b) Compute the RRL. (c) Is the action worth doing?"
 ],
 "steps": [
  [
   "(a) Before: 40,000 × 0.3 = **£12,000**.",
   "After: 40,000 × 0.1 = **£4,000**."
  ],
  [
   "(b) RRL = (12,000 − 4,000) ÷ 10,000 = **0.80**."
  ],
  [
   "(c) RRL is below 1.00, so **no**: the action costs more than it saves."
  ]
 ],
 "markScheme": [
  "Percent not changed into a decimal number.",
  "Exposure after the action forgotten in the numerator.",
  "Dividing by the damage instead of the cost of the action.",
  "No conclusion written."
 ]
},
{
 "id": "d7-03",
 "topic": "7.6",
 "title": "PERT chain and target date",
 "source": "Slide example · Chapter 7, slides 19–21",
 "question": [
  "The activities follow each other (days):",
  "| Task | Optimistic a | Most likely m | Pessimistic b |",
  "| A | 10 | 12 | 16 |",
  "| B | 8 | 10 | 14 |",
  "| C | 20 | 24 | 38 |",
  "(a) Find $t_e$ and $s$ of each task and of the chain. (b) What is the risk of **not** meeting a target of 52 days?"
 ],
 "steps": [
  [
   "$t_e=\\frac{a+4m+b}{6}$ and $s=\\frac{b-a}{6}$.",
   "| Task | $t_e$ | $s$ |",
   "| A | 12.33 | 1 |",
   "| B | 10.33 | 1 |",
   "| C | 25.67 | 3 |"
  ],
  [
   "(a) Chain: $t_e$ = 12.33 + 10.33 + 25.67 = **48.33 days**."
  ],
  [
   "$s=\\sqrt{1^2+1^2+3^2}=\\sqrt{11}$ = **3.32 days**."
  ],
  [
   "(b) z = (52 − 48.33) ÷ 3.32 = **1.11**."
  ],
  [
   "Risk of not meeting the target: about **13%**. Chance of meeting it: about 87%.",
   "Note: the slide prints z = 1.01. Its own numbers, (52 − 48.33) ÷ 3.32, give 1.11."
  ]
 ],
 "markScheme": [
  "Dividing by 3 (simple average) instead of using the weight 4.",
  "Adding the standard deviations of the tasks.",
  "z computed with $s$ of one task instead of the chain.",
  "Giving the chance of meeting the target when the question asks for the risk of missing it."
 ]
},
{
 "id": "d7-04",
 "topic": "7.6",
 "title": "PERT chain and target date",
 "source": "New variant",
 "question": [
  "The activities follow each other (days):",
  "| Task | Optimistic a | Most likely m | Pessimistic b |",
  "| A | 4 | 6 | 8 |",
  "| B | 5 | 8 | 17 |",
  "| C | 9 | 12 | 15 |",
  "(a) Find $t_e$ and $s$ of each task and of the chain. (b) What is the risk of **not** meeting a target of 30 days?"
 ],
 "steps": [
  [
   "$t_e=\\frac{a+4m+b}{6}$ and $s=\\frac{b-a}{6}$.",
   "| Task | $t_e$ | $s$ |",
   "| A | 6 | 0.67 |",
   "| B | 9 | 2 |",
   "| C | 12 | 1 |"
  ],
  [
   "(a) Chain: $t_e$ = 6 + 9 + 12 = **27 days**."
  ],
  [
   "$s=\\sqrt{0.67^2+2^2+1^2}=\\sqrt{5.44}$ = **2.33 days**."
  ],
  [
   "(b) z = (30 − 27) ÷ 2.33 = **1.29**."
  ],
  [
   "Risk of not meeting the target: about **10%**. Chance of meeting it: about 90%."
  ]
 ],
 "markScheme": [
  "Dividing by 3 (simple average) instead of using the weight 4.",
  "Adding the standard deviations of the tasks.",
  "z computed with $s$ of one task instead of the chain.",
  "Giving the chance of meeting the target when the question asks for the risk of missing it."
 ]
},
{
 "id": "d7-05",
 "topic": "7.7",
 "title": "Critical chain buffers",
 "source": "Slide example · Chapter 7, critical chain",
 "question": [
  "| Activity | Most likely (weeks) | With comfort zone |",
  "| A | 6 | 8 |",
  "| B | 4 | 5 |",
  "| C | 3 | 3 |",
  "| D | 4 | 5 |",
  "| E | 3 | 4 |",
  "| F | 10 | 15 |",
  "| G | 3 | 4 |",
  "| H | 2 | 2.5 |",
  "The critical chain is F → G. The chain B → E feeds into it.",
  "(a) How long is the project buffer? (b) How long is the feeding buffer? (c) When does the project end with its buffer?"
 ],
 "steps": [
  [
   "Comfort zone = estimate with comfort − most likely estimate.",
   "| Activity | Comfort zone |",
   "| A | 2 |",
   "| B | 1 |",
   "| C | 0 |",
   "| D | 1 |",
   "| E | 1 |",
   "| F | 5 |",
   "| G | 1 |",
   "| H | 0.5 |"
  ],
  [
   "(a) Project buffer = 50% × (5 + 1) = **3 weeks**."
  ],
  [
   "(b) Feeding buffer = 50% × (1 + 1) = **1 week**."
  ],
  [
   "(c) Critical chain = 10 + 3 = 13 weeks. With the buffer: 13 + 3 = **16 weeks**."
  ]
 ],
 "markScheme": [
  "Half of the durations taken instead of half of the comfort zones.",
  "Comfort zones of activities outside the chain added.",
  "Using the estimates *with* comfort for the schedule: safety is counted twice."
 ]
},
{
 "id": "d7-06",
 "topic": "7.7",
 "title": "Critical chain buffers",
 "source": "New variant",
 "question": [
  "| Activity | Most likely (weeks) | With comfort zone |",
  "| P | 5 | 8 |",
  "| Q | 6 | 9 |",
  "| R | 4 | 6 |",
  "| S | 3 | 4 |",
  "The critical chain is P → Q → R. The chain S feeds into it.",
  "(a) How long is the project buffer? (b) How long is the feeding buffer? (c) When does the project end with its buffer?"
 ],
 "steps": [
  [
   "Comfort zone = estimate with comfort − most likely estimate.",
   "| Activity | Comfort zone |",
   "| P | 3 |",
   "| Q | 3 |",
   "| R | 2 |",
   "| S | 1 |"
  ],
  [
   "(a) Project buffer = 50% × (3 + 3 + 2) = **4 weeks**."
  ],
  [
   "(b) Feeding buffer = 50% × (1) = **0.5 weeks**."
  ],
  [
   "(c) Critical chain = 5 + 6 + 4 = 15 weeks. With the buffer: 15 + 4 = **19 weeks**."
  ]
 ],
 "markScheme": [
  "Half of the durations taken instead of half of the comfort zones.",
  "Comfort zones of activities outside the chain added.",
  "Using the estimates *with* comfort for the schedule: safety is counted twice."
 ]
},
{
 "id": "d8-01",
 "topic": "8.2",
 "title": "Smoothing a histogram",
 "source": "Slide example · Chapter 8, histograms",
 "question": [
  "The weekly need for one type of specialist is 2, 3, 2, 4, 2, 5, 3. After smoothing it is 2, 2, 3, 3, 3, 2, 3, 3. The same number of people is paid in every week of the plan.",
  "(a) How much work is there? (b) How many people are employed before and after? (c) What percentage of the paid time is used?"
 ],
 "steps": [
  [
   "(a) 2 + 3 + 2 + 4 + 2 + 5 + 3 = **21 person-weeks**. After smoothing the sum is also 21."
  ],
  [
   "(b) The highest need decides: **5** people before, **3** after."
  ],
  [
   "(c) Before: 21 ÷ (5 × 7) = **60%**. After: 21 ÷ (3 × 8) = **87.5%**."
  ],
  [
   "The price: the work takes 8 weeks instead of 7."
  ]
 ],
 "markScheme": [
  "Saying that smoothing reduces the work.",
  "Using the average need instead of the peak for the number of people.",
  "Forgetting that the smoothed plan may be longer."
 ]
},
{
 "id": "d8-02",
 "topic": "8.2",
 "title": "Smoothing a histogram",
 "source": "New variant",
 "question": [
  "The weekly need for one type of specialist is 1, 4, 2, 6, 2, 3. After smoothing it is 3, 3, 3, 3, 3, 3. The same number of people is paid in every week of the plan.",
  "(a) How much work is there? (b) How many people are employed before and after? (c) What percentage of the paid time is used?"
 ],
 "steps": [
  [
   "(a) 1 + 4 + 2 + 6 + 2 + 3 = **18 person-weeks**. After smoothing the sum is also 18."
  ],
  [
   "(b) The highest need decides: **6** people before, **3** after."
  ],
  [
   "(c) Before: 18 ÷ (6 × 6) = **50%**. After: 18 ÷ (3 × 6) = **100%**."
  ],
  [
   "The work still takes 6 weeks: only activities with float were moved."
  ]
 ],
 "markScheme": [
  "Saying that smoothing reduces the work.",
  "Using the average need instead of the peak for the number of people.",
  "Forgetting that the smoothed plan may be longer."
 ]
},
{
 "id": "d9-01",
 "topic": "9.4",
 "title": "Earned value analysis",
 "source": "Slide example · Chapter 9, slides 13–15",
 "question": [
  "Specify module 5 days, code module 8 days, test module 6 days. At the beginning of day 20 everything but testing is complete.",
  "Specifying really took 3 days and coding 4 days.",
  "(a) PV, EV, AC? (b) SV and SPI? (c) CV and CPI? (d) EAC for a total budget of £19,000?"
 ],
 "steps": [
  [
   "PV = budget of all work that should be done by today = 5 + 8 + 6 = **19 days**."
  ],
  [
   "EV = budget of the work that **is** done = 5 + 8 = **13 days**."
  ],
  [
   "AC = real cost = 3 + 4 = **7 days**."
  ],
  [
   "(b) SV = 13 − 19 = **−6**. SPI = 13 ÷ 19 = **0.68** → behind schedule."
  ],
  [
   "(c) CV = 13 − 7 = **6**. CPI = 13 ÷ 7 = **1.86** → within budget."
  ],
  [
   "(d) EAC = BAC ÷ CPI = 19,000 ÷ 1.86 = **£10,215** (£10,231 if CPI is not rounded)."
  ]
 ],
 "markScheme": [
  "EV taken from the real cost instead of the budget.",
  "SV computed with AC, or CV with PV.",
  "EAC multiplied by CPI or divided by SPI.",
  "Numbers without the words \"behind schedule\" or \"within budget\"."
 ]
},
{
 "id": "d9-02",
 "topic": "9.4",
 "title": "Earned value analysis",
 "source": "New variant",
 "question": [
  "By today three tasks should be finished. The 50/50 rule is used for tasks that have started.",
  "| Task | Budget (£) | Status | Real cost (£) |",
  "| Design | 12,000 | finished | 14,000 |",
  "| Build | 20,000 | finished | 23,000 |",
  "| Test | 8,000 | started | 5,000 |",
  "(a) PV, EV, AC? (b) SV and SPI? (c) CV and CPI? (d) EAC for a total budget of £90,000?"
 ],
 "steps": [
  [
   "PV = budget of all work that should be done by today = 12,000 + 20,000 + 8,000 = **£40,000**."
  ],
  [
   "EV = budget of the work that **is** done = 12,000 + 20,000 + 0.5 × 8,000 = **£36,000**."
  ],
  [
   "AC = real cost = 14,000 + 23,000 + 5,000 = **£42,000**."
  ],
  [
   "(b) SV = 36,000 − 40,000 = **−4,000**. SPI = 36,000 ÷ 40,000 = **0.90** → behind schedule."
  ],
  [
   "(c) CV = 36,000 − 42,000 = **−6,000**. CPI = 36,000 ÷ 42,000 = **0.86** → over budget."
  ],
  [
   "(d) EAC = BAC ÷ CPI = 90,000 ÷ (36,000 ÷ 42,000) = **£105,000**. Do not round CPI in between."
  ]
 ],
 "markScheme": [
  "EV taken from the real cost instead of the budget.",
  "SV computed with AC, or CV with PV.",
  "EAC multiplied by CPI or divided by SPI.",
  "Numbers without the words \"behind schedule\" or \"within budget\"."
 ]
},
{
 "id": "d10-01",
 "topic": "10.3",
 "title": "Price per function point",
 "source": "Slide example · Chapter 10, slide 16",
 "question": [
  "| FP count | Price per FP (US\\$) |",
  "| To 2,000 | 967 |",
  "| 2,001–2,500 | 1,019 |",
  "| 2,501–3,000 | 1,058 |",
  "| 3,001–3,500 | 1,094 |",
  "| 3,501–4,000 | 1,134 |",
  "What is the price of a system of 2,600 function points?"
 ],
 "steps": [
  [
   "Split into bands: 2,600 = 2,000 + 500 + 100."
  ],
  [
   "Multiply each part by the price of its own band.",
   "2,000 × 967 = 1,934,000",
   "500 × 1,019 = 509,500",
   "100 × 1,058 = 105,800"
  ],
  [
   "Add: **US\\$ 2,549,300**."
  ]
 ],
 "markScheme": [
  "All 2,600 FP multiplied by 1,058: this gives 2,750,800.",
  "One band skipped.",
  "Last band filled completely instead of using only the FPs that remain."
 ]
},
{
 "id": "d10-02",
 "topic": "10.3",
 "title": "Price per function point",
 "source": "New variant",
 "question": [
  "| FP count | Price per FP (US\\$) |",
  "| To 2,000 | 967 |",
  "| 2,001–2,500 | 1,019 |",
  "| 2,501–3,000 | 1,058 |",
  "| 3,001–3,500 | 1,094 |",
  "| 3,501–4,000 | 1,134 |",
  "What is the price of a system of 3,200 function points?"
 ],
 "steps": [
  [
   "Split into bands: 3,200 = 2,000 + 500 + 500 + 200."
  ],
  [
   "Multiply each part by the price of its own band.",
   "2,000 × 967 = 1,934,000",
   "500 × 1,019 = 509,500",
   "500 × 1,058 = 529,000",
   "200 × 1,094 = 218,800"
  ],
  [
   "Add: **US\\$ 3,191,300**."
  ]
 ],
 "markScheme": [
  "All 3,200 FP multiplied by 1,094: this gives 3,500,800.",
  "One band skipped.",
  "Last band filled completely instead of using only the FPs that remain."
 ]
},
{
 "id": "d10-03",
 "topic": "10.5",
 "title": "Value for money of a feature",
 "source": "Slide example · Chapter 10, slide 28",
 "question": [
  "A feature saves 4 hours of work a month. An hour costs £20. The system will be used for 4 years. The feature costs £1,000.",
  "Is it worth paying for?"
 ],
 "steps": [
  [
   "Saving per month = 4 × 20 = £80."
  ],
  [
   "Saving over the life = 80 × 12 × 4 = **£3,840**."
  ],
  [
   "£3,840 is more than £1,000, so **yes, it is worth it**."
  ]
 ],
 "markScheme": [
  "Forgetting the 12 months.",
  "Using one year instead of the whole life of the system.",
  "No comparison with the cost."
 ]
},
{
 "id": "d10-04",
 "topic": "10.5",
 "title": "Value for money of a feature",
 "source": "New variant",
 "question": [
  "A feature saves 2 hours of work a month. An hour costs £18. The system will be used for 5 years. The feature costs £2,500.",
  "Is it worth paying for?"
 ],
 "steps": [
  [
   "Saving per month = 2 × 18 = £36."
  ],
  [
   "Saving over the life = 36 × 12 × 5 = **£2,160**."
  ],
  [
   "£2,160 is less than £2,500, so **no, it is not worth it**."
  ]
 ],
 "markScheme": [
  "Forgetting the 12 months.",
  "Using one year instead of the whole life of the system.",
  "No comparison with the cost."
 ]
},
{
 "id": "d11-01",
 "topic": "11.6",
 "title": "Objections to the stockholder model",
 "source": "Slide exercise · Chapter 11, slide 22",
 "question": [
  "Stockholder theory (Friedman) says that an employee's duty is to the owners of the business above all others. What objections can you make?"
 ],
 "steps": [
  [
   "State the theory first: duty to the **owners**, although legal requirements must be met."
  ],
  [
   "**Objection 1, other stakeholders:** decisions also affect staff, customers and the community, who have rights and interests."
  ],
  [
   "**Objection 2, the law is not enough:** ethics goes beyond legal responsibilities, and laws are often slow to cover new technology."
  ],
  [
   "**Objection 3, professional duty:** experts must warn lay people of risks, even when the owners would prefer silence."
  ],
  [
   "**Objection 4, long-term view:** a short-term profit can destroy trust, and that hurts the owners too."
  ]
 ],
 "markScheme": [
  "Listing objections without saying what the theory claims.",
  "Claiming that the theory allows breaking the law: it does not.",
  "Only one group of stakeholders named.",
  "No example."
 ]
},
{
 "id": "d12-01",
 "topic": "12.3",
 "title": "Run a Delphi estimate",
 "source": "New variant",
 "question": [
  "Five experts must agree on the effort for a new system. Two of them are very dominant in meetings. Describe the steps of the Delphi approach and say why it fits here."
 ],
 "steps": [
  [
   "**Why:** the experts never discuss face to face, so dominant personalities cannot push the others."
  ],
  [
   "Get the co-operation of the experts. The **moderator** presents the problem to them."
  ],
  [
   "Each expert sends a recommendation **to the moderator only**."
  ],
  [
   "The moderator collates all recommendations and circulates them to all experts."
  ],
  [
   "The experts comment on the ideas of the others and may modify their own."
  ],
  [
   "Consensus reached → stop. Otherwise circulate the comments again and repeat."
  ]
 ],
 "markScheme": [
  "Letting the experts meet: that is no longer Delphi.",
  "Forgetting the moderator.",
  "Stopping after one round without checking for consensus.",
  "Confusing it with planning poker, where people discuss openly."
 ]
},
{
 "id": "d12-02",
 "topic": "12.7",
 "title": "Choose the way to communicate",
 "source": "New variant",
 "question": [
  "Choose time and place (same or different) and one channel for each situation. (a) The project starts and the members do not know each other. (b) Two teams in different cities design their modules in parallel and must clarify an interface today. (c) During implementation, a daily list of finished modules is sent to teams in three time zones."
 ],
 "steps": [
  [
   "(a) Early stage: trust and context are needed → **same time, same place**: a meeting."
  ],
  [
   "(b) Intermediate stage → **same time, different place**: telephone or instant messaging."
  ],
  [
   "(c) Implementation stage: small amounts of operational data → **different time, different place**: email."
  ]
 ],
 "markScheme": [
  "Calling instant messaging \"different time\".",
  "Choosing email for (a): trust is built face to face.",
  "Naming a channel without time and place."
 ]
},
{
 "id": "d13-01",
 "topic": "13.3",
 "title": "Compare two products",
 "source": "Slide example · Chapter 13",
 "question": [
  "| Quality | Importance | Score A | Score B |",
  "| Usability | 3 | 1 | 3 |",
  "| Efficiency | 4 | 2 | 2 |",
  "| Maintainability | 2 | 3 | 1 |",
  "Which product should be chosen?"
 ],
 "steps": [
  [
   "Product A: 1 × 3 + 2 × 4 + 3 × 2 = 3 + 8 + 6 = **17**."
  ],
  [
   "Product B: 3 × 3 + 2 × 4 + 1 × 2 = 9 + 8 + 2 = **19**."
  ],
  [
   "Choose the higher total: **B**."
  ]
 ],
 "markScheme": [
  "Scores added without the importance.",
  "Columns A and B mixed.",
  "No decision written."
 ]
},
{
 "id": "d13-02",
 "topic": "13.3",
 "title": "Compare two products",
 "source": "New variant",
 "question": [
  "| Quality | Importance | Score A | Score B |",
  "| Usability | 2 | 4 | 3 |",
  "| Efficiency | 5 | 2 | 4 |",
  "| Maintainability | 3 | 3 | 1 |",
  "Which product should be chosen?"
 ],
 "steps": [
  [
   "Product A: 4 × 2 + 2 × 5 + 3 × 3 = 8 + 10 + 9 = **27**."
  ],
  [
   "Product B: 3 × 2 + 4 × 5 + 1 × 3 = 6 + 20 + 3 = **29**."
  ],
  [
   "Choose the higher total: **B**."
  ]
 ],
 "markScheme": [
  "Scores added without the importance.",
  "Columns A and B mixed.",
  "No decision written."
 ]
},
{
 "id": "d13-03",
 "topic": "13.10",
 "title": "Errors left: two testers",
 "source": "Slide example · Chapter 13, slide 38",
 "question": [
  "Tester A finds 30 errors and tester B finds 20. 15 errors were found by both.",
  "(a) How many errors are there likely to be? (b) How many are probably still undiscovered?"
 ],
 "steps": [
  [
   "(a) Total = $\\frac{N_1\\times N_2}{N_{12}}$ = 30 × 20 ÷ 15 = **40**."
  ],
  [
   "Different errors found so far = 30 + 20 − 15 = 35."
  ],
  [
   "(b) Undiscovered = 40 − 35 = **5**."
  ]
 ],
 "markScheme": [
  "Adding the results of A and B: the common errors are counted twice.",
  "Giving the total as the answer to (b).",
  "Multiplying by the overlap instead of dividing."
 ]
},
{
 "id": "d13-04",
 "topic": "13.10",
 "title": "Errors left: two testers",
 "source": "New variant",
 "question": [
  "Tester A finds 24 errors and tester B finds 18. 12 errors were found by both.",
  "(a) How many errors are there likely to be? (b) How many are probably still undiscovered?"
 ],
 "steps": [
  [
   "(a) Total = $\\frac{N_1\\times N_2}{N_{12}}$ = 24 × 18 ÷ 12 = **36**."
  ],
  [
   "Different errors found so far = 24 + 18 − 12 = 30."
  ],
  [
   "(b) Undiscovered = 36 − 30 = **6**."
  ]
 ],
 "markScheme": [
  "Adding the results of A and B: the common errors are counted twice.",
  "Giving the total as the answer to (b).",
  "Multiplying by the overlap instead of dividing."
 ]
},
{
 "id": "d13-05",
 "topic": "13.10",
 "title": "Errors left: bug seeding",
 "source": "New variant",
 "question": [
  "20 known errors are put into a program. The tests find 48 errors, and 16 of them are seeded ones.",
  "Use the bug seeding formula from the slide."
 ],
 "steps": [
  [
   "Formula: total errors found ÷ seeded errors found × total seeded."
  ],
  [
   "48 ÷ 16 × 20 = **60**."
  ],
  [
   "The slide calls the result \"bugs left\". Logically it is the estimated **total** (seeded errors included), so read carefully what the question asks."
  ]
 ],
 "markScheme": [
  "Ratio upside down.",
  "Total seeded (20) and seeded found (16) swapped."
 ]
},
{
 "id": "da-01",
 "topic": "A.9",
 "title": "Velocity and release plan",
 "source": "Slide example · Agile deck, release planning",
 "question": [
  "The last sprints had velocities of 24, 22, 25. The Must and Should items add up to 144 story points.",
  "Buffers of 15%, 10%, 10% are applied one after the other. 1 pre-release sprint is added.",
  "How many sprints must be planned?"
 ],
 "steps": [
  [
   "Average velocity = (24 + 22 + 25) ÷ 3 = 23.7 ≈ **24**."
  ],
  [
   "Sprints without buffers = 144 ÷ 24 = 6."
  ],
  [
   "With buffers: 6 × 1.15 × 1.10 × 1.10 = 8.3."
  ],
  [
   "Plus the pre-release sprint: 9.3. Round **up** → **10 sprints**."
  ]
 ],
 "markScheme": [
  "Adding the percentages instead of multiplying the factors.",
  "Forgetting the pre-release sprint.",
  "Rounding down: the work does not fit.",
  "Including the Could items although the plan covers Must and Should."
 ]
},
{
 "id": "da-02",
 "topic": "A.9",
 "title": "Velocity and release plan",
 "source": "New variant",
 "question": [
  "The last sprints had velocities of 19, 23, 21. The Must and Should items add up to 189 story points.",
  "Buffers of 10%, 10% are applied one after the other. 1 pre-release sprint is added.",
  "How many sprints must be planned?"
 ],
 "steps": [
  [
   "Average velocity = (19 + 23 + 21) ÷ 3 = **21**."
  ],
  [
   "Sprints without buffers = 189 ÷ 21 = 9."
  ],
  [
   "With buffers: 9 × 1.10 × 1.10 = 10.9."
  ],
  [
   "Plus the pre-release sprint: 11.9. Round **up** → **12 sprints**."
  ]
 ],
 "markScheme": [
  "Adding the percentages instead of multiplying the factors.",
  "Forgetting the pre-release sprint.",
  "Rounding down: the work does not fit.",
  "Including the Could items although the plan covers Must and Should."
 ]
},
{
 "id": "da-03",
 "topic": "A.9",
 "title": "Velocity of a sprint",
 "source": "New variant",
 "question": [
  "A sprint backlog has stories of 5, 8, 3, 5, 2 and 3 points. At the end of the sprint the stories of 5, 8, 3 and 2 points meet the Definition of Done. The second story of 5 points is coded but not tested. The last story was not started.",
  "(a) What is the velocity? (b) 150 points remain. How many sprints are needed at this velocity?"
 ],
 "steps": [
  [
   "Only stories that are **done** count. \"Coded but not tested\" is not done."
  ],
  [
   "(a) 5 + 8 + 3 + 2 = **18 points**."
  ],
  [
   "(b) 150 ÷ 18 = 8.33 → **9 sprints**."
  ]
 ],
 "markScheme": [
  "Partial credit for the untested story.",
  "Adding all planned points (26).",
  "Rounding 8.33 down to 8."
 ]
},
{
 "id": "da-04",
 "topic": "A.9",
 "title": "Read a burndown chart",
 "source": "Slide example · Agile deck, burndown",
 "question": [
  "A sprint starts with 28 points and lasts 20 days. On day 5, 24 points remain.",
  "Is the team ahead or behind?"
 ],
 "steps": [
  [
   "Ideal burn = 28 ÷ 20 = 1.40 points a day."
  ],
  [
   "Ideal remaining work on day 5 = 28 − 5 × 1.40 = 21."
  ],
  [
   "24 is more than 21: the line is above the ideal → **behind** by 3 points."
  ]
 ],
 "markScheme": [
  "Reading \"above the line\" as good news: the chart shows work that is *left*.",
  "Comparing with the points at the start instead of the ideal line."
 ]
},
{
 "id": "da-05",
 "topic": "A.9",
 "title": "Read a burndown chart",
 "source": "New variant",
 "question": [
  "A sprint starts with 40 points and lasts 10 days. On day 6, 12 points remain.",
  "Is the team ahead or behind?"
 ],
 "steps": [
  [
   "Ideal burn = 40 ÷ 10 = 4 points a day."
  ],
  [
   "Ideal remaining work on day 6 = 40 − 6 × 4 = 16."
  ],
  [
   "12 is less than 16: the line is below the ideal → **ahead** by 4 points."
  ]
 ],
 "markScheme": [
  "Reading \"above the line\" as good news: the chart shows work that is *left*.",
  "Comparing with the points at the start instead of the ideal line."
 ]
}
],

"notes": [
{
 "topic": "1.1",
 "title": "What is a project?",
 "body": [
  "@@fig:scale",
  "",
  "A project is a **planned undertaking**: work that is non-routine, aims at a target and must be finished within time and resource limits. The dictionary definitions stress two key points: **planning** and **size of task**.",
  "",
  "| Type of work | Uncertainty | Example |",
  "| Job | Very little: repetition of well-defined, well understood tasks | Run the monthly payroll |",
  "| Project | In the middle | Build a new payroll system |",
  "| Exploration | Very uncertain outcome | Find a cure for cancer |",
  "",
  "A task is **more project-like** if it is: non-routine · planned · aiming at a specific target · carried out for a customer · carried out by a **temporary** work group · involving several specialisms · made up of several phases · constrained by time and resources · large and/or complex.",
  "",
  "How to decide:",
  "1. Has it been done many times the same way? Then it is a job.",
  "2. Is the outcome itself unknown? Then it is exploration.",
  "3. Otherwise count the characteristics above. More matches = more project-like.",
  "",
  "e.g. \"Six people from three departments have 4 months and £50,000 to replace the library system.\" Temporary group, several specialisms, a target, limits on time and money: a project. \"Back up the server every night\" (365 times a year): a job.",
  "",
  "! \"Repetitive\", \"routine\" and \"permanent team\" are wrong options for a project. Projects sit **between** jobs and exploration, not at the uncertain end."
 ]
},
{
 "topic": "1.2",
 "title": "Why software projects are different",
 "body": [
  "Are they really different from other projects? \"Not really … but\" four properties make software more problematic to build than other engineered artefacts.",
  "",
  "| Property | Plain meaning |",
  "| Invisibility | Progress cannot be seen, unlike a half-built bridge |",
  "| Complexity | More complexity per unit of money spent than other products |",
  "| Conformity | Must fit the rules of people and organizations, which are inconsistent; physical laws are not |",
  "| Flexibility | Easy to change, so everybody expects it to change |",
  "",
  "How to answer:",
  "1. Find what the scenario complains about.",
  "2. Match it: can't see → invisibility; too many parts → complexity; must fit human rules → conformity; keeps changing → flexibility.",
  "",
  "e.g. After 10 of 20 weeks the client asks \"what have I got for my money?\" and nothing can be shown: **invisibility**.",
  "",
  "**Why project management matters (slide figures):** the Standish Group claims only **a third** of ICT projects are successful; **82%** were late; **43%** exceeded their budget. UK government spent £2.3 billion on ICT contracts against £1.4 billion on road building. Poor project management is a major factor in failure.",
  "",
  "! Do not swap the figures: 82% is **late**, 43% is **over budget**. The four properties are nouns ending in -ity; \"reliability\" and \"portability\" are qualities, not one of the four."
 ]
},
{
 "topic": "1.3",
 "title": "Project activities and the ISO 12207 life cycle",
 "body": [
  "Three activities are covered by project management, in this order:",
  "",
  "| Activity | Question it answers |",
  "| Feasibility study | Is it worth doing? Technically feasible and worthwhile from a business point of view |",
  "| Planning | How do we do it? Only done **if the project is feasible** |",
  "| Execution | Do it! Implement the plan, but the plan may change as we go |",
  "",
  "Development life cycle (ISO 12207), in order:",
  "1. **Requirements analysis**: *elicitation* (what does the client need?) then *analysis* (convert customer-facing requirements into equivalents developers understand). Covers functions, quality, resource constraints.",
  "2. **Architecture design**: components of the system (hardware, software, organizational). Software requirements come out of this.",
  "3. **Code and test** of individual components.",
  "4. **Integration**: putting the components together.",
  "5. **Qualification testing**: testing the **system**, not just the software.",
  "6. **Installation**: making the system operational: standing data, system parameters, operational hardware, user training.",
  "7. **Acceptance support**: includes maintenance and enhancement.",
  "",
  "How to answer:",
  "1. Underline the verb in the question (elicit, convert, combine, train).",
  "2. Find it in the list above; the stage name is the answer.",
  "",
  "e.g. Loading 5,000 customer records and training 12 clerks before going live belongs to **installation**, not to acceptance support.",
  "",
  "! User training is in **installation**. Maintenance is in **acceptance support**. \"Integration\" joins components; \"qualification testing\" tests the whole system."
 ]
},
{
 "topic": "1.4",
 "title": "Methods, plans, project types and stakeholders",
 "body": [
  "| Term | Meaning |",
  "| Method | A way of working |",
  "| Methodology | A **set of methods** |",
  "| Plan | Methods + context: adds start and end dates for each activity, staffing, tools and materials |",
  "| In-house | Clients and developers employed by the **same** organization |",
  "| Out-sourced | Clients and developers employed by **different** organizations |",
  "| Contract manager | \"Project manager\" in the **client** organization |",
  "| Technical project manager | \"Project manager\" in the **supplier** organization |",
  "",
  "**Ways of categorizing projects** (different types need different approaches): voluntary systems (computer games) versus compulsory systems (order processing); information systems versus embedded systems; **objective-based** (meet a goal, any product that does it) versus **product-based** (build a specified product).",
  "",
  "**Stakeholders** are people who have a stake or interest in the project: users/clients or developers/implementers. They may be (a) within the project team, (b) outside the team but in the same organization, (c) outside both. They may have different objectives, so common project objectives must be defined.",
  "",
  "How to classify a stakeholder:",
  "1. On the project team? Type (a).",
  "2. If not, on the same payroll? Type (b).",
  "3. If neither, type (c).",
  "",
  "e.g. A bank builds its own app with 8 staff developers. The developers are (a), the bank's 200 branch clerks are (b), the 50,000 customers are (c). The project is in-house.",
  "",
  "! A method alone has no dates. Once dates and staff are added, it is a **plan**."
 ]
},
{
 "topic": "1.5",
 "title": "Objectives: SMART, goals and measures",
 "body": [
  "An objective completes the sentence \"**The project will be regarded as a success if…**\". It works like a post-condition: focus on **what** will be put in place, not **how** activities are carried out.",
  "",
  "| Letter | Slide meaning |",
  "| S | Specific: concrete and well-defined |",
  "| M | Measurable: satisfaction can be **objectively judged** |",
  "| A | Achievable: within the power of the individual or group concerned |",
  "| R | Relevant to the **true purpose** of the project |",
  "| T | Time constrained: a defined point in time by which it should be achieved |",
  "",
  "**Goals / sub-objectives** are steps on the way: \"To reach objective X, the following must be in place: A, B, C\". A goal can often be allocated to an individual, who can achieve the goal but not the overall objective alone. A **measure of effectiveness** is a practical test that can be objectively assessed.",
  "",
  "**Project authority** sets the project scope and allocates/approves costs. It can be one person or a group: Project Board, Project Management Board or Steering committee.",
  "",
  "How to check an objective:",
  "1. Underline the number and the date. No number → fails **M**. No date → fails **T**.",
  "2. Ask who can make it happen. If not this team → fails **A**.",
  "3. Ask whether it serves the project's purpose. If not → fails **R**.",
  "",
  "e.g. \"Improve customer service\" fails S, M and T. SMART version: \"Cut the average reply time from 48 to 24 hours by 30 June.\"",
  "Objective: user satisfaction with the product. Analyst's goal: accurate requirements. Developer's goal: reliable software. Measures: repeat business, number of complaints.",
  "",
  "! Wrong expansions in options: A = \"agreed\" or \"ambitious\", R = \"realistic\". The slides use **achievable** and **relevant**."
 ]
},
{
 "topic": "1.6",
 "title": "Business case and project success",
 "body": [
  "@@fig:triangle",
  "",
  "Benefits of the delivered project must outweigh costs. Costs include **development and operation**. Benefits are **quantifiable or non-quantifiable**.",
  "",
  "**Success** is the degree to which objectives are met. The **project triangle** has three corners: **scope** (of deliverables), **time**, **cost**. If one is under threat, adjust another.",
  "",
  "| Problem | What you can give up |",
  "| Running out of time | Reduce scope or increase cost |",
  "| Cost must be protected | Reduce scope or extend time |",
  "| Scope must be protected | Extend time or increase cost |",
  "",
  "**Other success criteria** are longer term and less tangible: improved skill and knowledge; assets for future projects (e.g. software libraries); customer relationships that lead to repeat business.",
  "",
  "How to answer a triangle question:",
  "1. Name the corner that is fixed.",
  "2. Name the corner that is slipping.",
  "3. The answer changes one of the corners that is left.",
  "",
  "e.g. A project with 20 features is 4 weeks late and the date is fixed. Options: deliver 16 features now (scope) or pay two extra developers (cost).",
  "",
  "! The corners are scope, time, cost. **Quality is not a corner** on the slide."
 ],
 "why": "The three corners share one amount of work. If the time shrinks and the scope stays, more people must do the same work, so the cost rises. If cost and time are both fixed, the only thing left to shrink is the scope."
},
{
 "topic": "1.7",
 "title": "Management activities and the control loop",
 "body": [
  "| Activity | Slide meaning |",
  "| Planning | Deciding what is to be done |",
  "| Organizing | Making arrangements |",
  "| Staffing | Selecting the right people for the job |",
  "| Directing | Giving instructions |",
  "| Monitoring | Checking on progress |",
  "| Controlling | Taking action to remedy hold-ups |",
  "| Innovating | Coming up with solutions when problems emerge |",
  "| Representing | Liaising with clients, users, developers and other stakeholders |",
  "",
  "Control loop, in order:",
  "1. The real world → **data collection** gives **data** (raw details).",
  "2. **Data processing** gives **information** (meaningful and useful).",
  "3. **Compare** with the defined objectives and make decisions/plans.",
  "4. **Modelling**: work out the probable outcomes of various decisions.",
  "5. **Implementation**: carry out the remedial actions. Actions change the real world.",
  "",
  "@@fig:loop",
  "",
  "e.g. *Data*: \"6,000 documents processed at location X\". *Information*: 6,000 in 60 days = 100 a day. *Comparison*: 10,000 are needed in 80 days = 125 a day, so the target will be missed. *Modelling*: \"if we employ two more staff, how quickly can we finish?\" *Implementation*: hire them.",
  "",
  "! Monitoring only **checks**; controlling **acts**. A raw count is data; a rate or comparison is information."
 ],
 "why": "You can only control what you can compare. Data alone say nothing until they are turned into a rate or a percentage and set beside the objective. Modelling lets you test a remedy on paper before you pay for it."
},
{
 "topic": "2.1",
 "title": "The business case",
 "body": [
  "A feasibility study can also act as a business case: the **justification for starting the project**. It should show that benefits will exceed development, implementation **and operational** costs, and it must take account of business risks.",
  "",
  "| Section | What it says |",
  "| Introduction / background | Problem to be solved or opportunity to be exploited |",
  "| The proposed project | Brief outline of the project scope |",
  "| The market | Likely demand, if the project develops a new product |",
  "| Organizational and operational infrastructure | How the organization would need to change |",
  "| The benefits | In financial terms where possible; **the client** assesses these, as they pay |",
  "| Outline implementation plan | How it will be implemented, and the disruption it might cause |",
  "| Costs | Established from the implementation plan |",
  "| The financial case | Combines cost and benefit data to establish the project's value |",
  "| Risks, management plan | What could go wrong; how it will be managed |",
  "",
  "How to answer:",
  "1. Ask what the sentence talks about: demand, change, money, scope or disruption.",
  "2. Pick the section with that word in the table.",
  "",
  "e.g. \"Moving to the new system will close two offices and retrain 30 staff\" belongs in *organizational and operational infrastructure*. \"We expect to sell 20,000 copies\" belongs in *the market*.",
  "",
  "! It is the **client**, not the developer, who finally assesses the benefits."
 ]
},
{
 "topic": "2.2",
 "title": "Project portfolio management",
 "body": [
  "A portfolio is all the projects an organization runs or considers. The aim is a good **overall** set, not one good project.",
  "",
  "| Element | What happens |",
  "| Portfolio definition | Create a **central record** of all projects. Decide: ALL projects or only ICT projects. Separate new product development (NPD) from renewal projects (e.g. process improvement) |",
  "| Portfolio management | Actual costing and performance of projects are **recorded and assessed** |",
  "| Portfolio optimization | Use that information for a **better balance**: risky but valuable projects against safer, less valuable ones |",
  "",
  "Concerns: evaluating proposals · assessing risk · sharing resources between projects · dependencies between projects · removing duplication · checking for gaps.",
  "",
  "How to answer:",
  "1. \"Record / list / repository\" → definition.",
  "2. \"Track cost and performance\" → management.",
  "3. \"Balance / mix of risk\" → optimization.",
  "",
  "e.g. A firm lists 40 projects and finds two teams building the same report tool (duplication). It stops one and moves 3 people to a high-risk, high-value project: that is optimization.",
  "",
  "! Some work may be done **outside** the portfolio, e.g. quick fixes."
 ]
},
{
 "topic": "2.3",
 "title": "Cost–benefit analysis and cash flow",
 "body": [
  "@@fig:cashflow",
  "",
  "CBA relates to **an individual project**:",
  "1. Identify all costs: **development**, **set-up**, **operational**.",
  "2. Identify the value of the benefits.",
  "3. Check that benefits are greater than costs.",
  "",
  "**Cash-flow** = income less outgoings in a period. **Year 0** represents all the costs before the system is in operation. The life-cycle curve goes negative during development, positive after release, and may dip again at the end because of **decommissioning** costs (think of demolishing a nuclear power station).",
  "",
  "e.g. In year 3 a system earns £45,000 and costs £15,000 to run. Cash-flow = 45,000 − 15,000 = **£30,000**.",
  "",
  "! Decommissioning is a cost at the **end** of life. Set-up cost is neither development nor operational cost."
 ]
},
{
 "topic": "2.4",
 "title": "Net profit, payback period and ROI",
 "body": [
  "Net profit is the sum of all cash-flows over the lifetime. The **payback period** is the time taken to start generating a surplus of income over outgoings. **ROI** compares yearly profit with the investment.",
  "",
  "$$ \\text{ROI}=\\frac{\\text{average annual profit}}{\\text{total investment}}\\times 100 $$",
  "",
  "Average annual profit = net profit ÷ number of years (do not count year 0). Total investment = the money put in at year 0.",
  "",
  "{{",
  "e.g. Slide project, £:",
  "",
  "| Year | Cash-flow | Accumulated |",
  "| 0 | −100,000 | −100,000 |",
  "| 1 | 10,000 | −90,000 |",
  "| 2 | 10,000 | −80,000 |",
  "| 3 | 10,000 | −70,000 |",
  "| 4 | 20,000 | −50,000 |",
  "| 5 | 100,000 | **50,000** |",
  "",
  "Net profit = £50,000. Payback: the total first becomes positive **in year 5**. ROI = (50,000 ÷ 5) ÷ 100,000 × 100 = **10%**.",
  "}}",
  "",
  "Steps:",
  "1. Write the running total after each year.",
  "2. Last total = net profit. First year with total ≥ 0 = payback.",
  "3. Divide net profit by the number of years, then by the investment.",
  "",
  "| Method | Strength | Limit |",
  "| Net profit | Simple | Ignores timing and size of investment |",
  "| Payback | Shows how soon money returns | Ignores everything after payback |",
  "| ROI | A percentage, easy to compare | Ignores timing; not the same as bank interest |",
  "",
  "! ROI uses **average annual** profit. Using total net profit gives 50%, a typical wrong option. Dividing by 6 instead of 5 years is the other one."
 ]
},
{
 "topic": "2.5",
 "title": "Net present value (NPV)",
 "body": [
  "@@fig:discount",
  "",
  "£100 today is worth more than £100 next year, because today's money can earn interest. The **present value** is what you would have to invest now to get that amount later.",
  "",
  "$$ \\text{DF}=\\frac{1}{(1+r)^t}\\qquad \\text{NPV}=\\sum_{t}\\frac{C_t}{(1+r)^t} $$",
  "",
  "$r$ = discount rate as a decimal (10% = 0.10); $t$ = number of years; $C_t$ = cash-flow in year $t$; DF = discount factor.",
  "",
  "Steps:",
  "1. Write the DF for each year (year 0 has DF = 1).",
  "2. Multiply each cash-flow by its DF.",
  "3. Add everything, including the negative year 0.",
  "4. NPV > 0: better than investing at rate $r$. Several projects: prefer the highest NPV.",
  "",
  "{{",
  "e.g. Same project at 10%:",
  "",
  "| Year | Cash-flow | DF | Discounted |",
  "| 0 | −100,000 | 1.0000 | −100,000 |",
  "| 1 | 10,000 | 0.9091 | 9,091 |",
  "| 2 | 10,000 | 0.8264 | 8,264 |",
  "| 3 | 10,000 | 0.7513 | 7,513 |",
  "| 4 | 20,000 | 0.6830 | 13,660 |",
  "| 5 | 100,000 | 0.6209 | 62,090 |",
  "| NPV | | | **618** |",
  "",
  "£100 in one year at 10% is worth 100 ÷ 1.10 = **£90.91** today.",
  "}}",
  "",
  "**Discount factors** for other rates:",
  "",
  "| Year | 5% | 8% | 10% | 12% | 15% |",
  "| 1 | 0.9524 | 0.9259 | 0.9091 | 0.8929 | 0.8696 |",
  "| 2 | 0.9070 | 0.8573 | 0.8264 | 0.7972 | 0.7561 |",
  "| 3 | 0.8638 | 0.7938 | 0.7513 | 0.7118 | 0.6575 |",
  "| 4 | 0.8227 | 0.7350 | 0.6830 | 0.6355 | 0.5718 |",
  "| 5 | 0.7835 | 0.6806 | 0.6209 | 0.5674 | 0.4972 |",
  "",
  "! One slide prints 1/(1.10 × 1.10) = 0.82**9**4. The correct value is 0.82**6**4, as in the slide's own NPV table. For riskier projects use a **higher** discount rate, which makes NPV **lower**."
 ],
 "why": "Money you have today can earn interest. At 10%, £90.91 today grows to exactly £100 in one year, so £100 in one year is worth £90.91 now. Dividing by $(1+r)$ once per year undoes the interest of each year."
},
{
 "topic": "2.6",
 "title": "IRR and choosing the method",
 "body": [
  "The **internal rate of return** is the discount rate that would produce an **NPV of 0**. It is used to compare investment opportunities. It has no simple formula; Excel has a function for it.",
  "",
  "How to find IRR from options:",
  "1. Compute NPV at one offered rate.",
  "2. NPV positive → IRR is higher. NPV negative → IRR is lower.",
  "",
  "e.g. The slide project has NPV = £618 at 10%, just above 0, so its IRR is just above 10% (computed: 10.17%).",
  "",
  "**Which formula when**",
  "",
  "| The question gives / asks | Use |",
  "| \"How long until the money is recovered?\" | Payback: running total |",
  "| \"Percentage return per year\" with no interest rate | ROI |",
  "| An interest or discount rate | NPV |",
  "| \"Rate at which NPV is zero\" | IRR |",
  "| Probabilities on branches | Expected value (decision tree) |",
  "",
  "{{",
  "**Self-test.** Project Q costs £100,000 and returns 40, 40, 30, 20 and 10 (£000) in years 1–5. (a) Net profit? (b) Payback? (c) ROI? (d) NPV at 10%? (e) Is Q better than the slide project?",
  "",
  "**Answers.** (a) 140 − 100 = £40,000. (b) Totals −60, −20, +10: in year 3. (c) 8,000 ÷ 100,000 = 8%. (d) 36,364 + 33,056 + 22,539 + 13,660 + 6,209 − 100,000 = **£11,828**. (e) Yes on NPV and payback, although net profit and ROI are lower. **Why:** its money comes back earlier.",
  "}}",
  "",
  "! Net profit and NPV can rank projects **differently**. If a rate is given, trust NPV."
 ]
},
{
 "topic": "2.7",
 "title": "Risk matrix and decision trees",
 "body": [
  "A project that seems to give a better return may be riskier. A **project risk matrix** lists each risk with its **importance** and **likelihood** (H / M / L). Example rows (e-commerce): client rejects look and feel: H, –; competitors undercut prices: H, M; online payment has security problems: M, M; maintenance costs higher than estimated: L, L.",
  "",
  "A **decision tree** compares choices whose results depend on chance.",
  "",
  "$$ \\text{EV}=\\sum_i p_i\\times \\text{NPV}_i $$",
  "",
  "EV = expected value of one choice; $p_i$ = probability of outcome $i$; the $p_i$ of one choice add up to 1.",
  "",
  "Steps:",
  "1. For each choice, multiply every outcome by its probability.",
  "2. Add the products inside that choice only.",
  "3. Choose the highest expected value.",
  "",
  "{{",
  "e.g. Extend the old system or replace it? The market expands with probability 0.2.",
  "",
  "@@fig:decision",
  "",
  "Extend = 0.2 × (−100,000) + 0.8 × 75,000 = **£40,000**. Replace = 0.2 × 250,000 + 0.8 × (−50,000) = **£10,000**. Choose **extend**.",
  "}}",
  "",
  "! Do not pick the branch with the biggest single number (250,000). Keep the minus signs."
 ],
 "why": "If you made the same decision many times, the average result would approach the expected value. Weighting by probability stops one very large but unlikely outcome from dominating the choice."
},
{
 "topic": "2.8",
 "title": "Programme management",
 "body": [
  "A programme is \"a group of projects that are managed in a co-ordinated way to gain **benefits that would not be possible were the projects to be managed independently**\" (Ferns).",
  "",
  "**Types:** strategic · business cycle · infrastructure · research and development · innovative partnerships.",
  "",
  "| Programme manager | Project manager |",
  "| Many simultaneous projects | One project at a time |",
  "| **Personal** relationship with skilled resources | **Impersonal** relationship with resources |",
  "| **Optimization** of resource use | **Minimization** of demand for resources |",
  "| Projects seen as **similar** | Projects seen as **unique** |",
  "",
  "Documents of a strategic programme (OGC), in order:",
  "1. **Programme mandate**: new services/capabilities, how the organization will be improved, fit with existing goals. A **programme director** is appointed: a champion for the scheme.",
  "2. **Programme brief**: equivalent of a feasibility study; emphasis on costs and benefits.",
  "3. **Vision statement**: explains the new **capability** the organization will have.",
  "4. **Blueprint**: explains the **changes** to be made to obtain the capability.",
  "",
  "e.g. A hospital runs 5 projects (records, booking, payments, network, training). Only together do they give paperless care, so one programme manager shares 12 specialists among them.",
  "",
  "! Vision = *what* we will be able to do. Blueprint = *what must change* to get there. Brief = *is it worth it*."
 ]
},
{
 "topic": "2.9",
 "title": "Benefits management",
 "body": [
  "Providing a capability does not guarantee the benefits. Developers build the application; users use it; the **organization** gains the benefits. This must be managed **outside the project**, at **programme level**, because the project will already have been completed.",
  "",
  "Steps:",
  "1. Define expected benefits.",
  "2. Analyse the balance between costs and benefits.",
  "3. Plan how benefits will be achieved.",
  "4. Allocate responsibilities for their achievement.",
  "5. Monitor achievement of benefits.",
  "",
  "**Types of benefit:** mandatory requirement · improved quality of service · increased productivity · more motivated workforce · internal management benefits · risk reduction · economies · revenue enhancement/acceleration · strategic fit.",
  "",
  "| Kind of measurement | Example |",
  "| Quantified **and valued** | 3 fewer staff save £60,000 a year |",
  "| Quantified but **not valued** | Complaints fall by 15% |",
  "| Identified but not easily quantified | Public approval in the locality |",
  "",
  "How to classify:",
  "1. Money stated? Valued.",
  "2. Only a count or percentage? Quantified, not valued.",
  "3. No number? Not easily quantified.",
  "",
  "e.g. \"Complaints drop from 200 to 170 a month\" has a number but no money: quantified but **not valued**.",
  "",
  "! **Remember (slide):** a project may fail because it should never have been started; a profitable project may still be worse than an alternative; projects with the highest potential returns are often the most risky."
 ]
},
{
 "topic": "3.1",
 "title": "Step Wise overview",
 "body": [
  "@@fig:stepwise",
  "",
  "Aims: **practicality** (\"what do I do now?\"), **scalability** (small and large projects), a wide **range of application**, and **accepted techniques** (e.g. borrowed from PRINCE).",
  "",
  "| Step | Name | Key question |",
  "| 0 | Select project | Is it worth doing? (Ch 2) |",
  "| 1 | Identify project scope and objectives | How do we know if we have succeeded? |",
  "| 2 | Identify project infrastructure | What standards do we follow? |",
  "| 3 | Analyse project characteristics | What is different about this project? |",
  "| 4 | Identify products and activities | What do we have to produce? |",
  "| 5 | Estimate effort for each activity | How much work? |",
  "| 6 | Identify activity risks | What could go wrong here? |",
  "| 7 | Allocate resources | Who does it? |",
  "| 8 | Review / publicize plan | Does everybody agree? |",
  "| 9 | Execute plan | Do it |",
  "| 10 | Lower level planning | Detail the next stage, then review |",
  "",
  "How to answer \"which step?\":",
  "1. Whole project or one activity? Whole project = steps 1–4; each activity = steps 5–6.",
  "2. Match the key question.",
  "",
  "e.g. \"The tester is on leave for 2 weeks, so we move the dates\": a resource constraint, **step 7** (7.2).",
  "",
  "! Steps **1 and 2** can run side by side after step 0; both feed step 3. Steps **5 and 6** repeat **for each activity**. Step 10 loops back to review. (The slide's diagram prints \"3\" on the objectives box; it is step 1.)"
 ]
},
{
 "topic": "3.2",
 "title": "Steps 1–3: scope, infrastructure, characteristics",
 "body": [
  "| Sub-step | Slide question |",
  "| 1.1 Objectives and measures of effectiveness | \"how do we know if we have succeeded?\" |",
  "| 1.2 Establish a project authority | \"who is the boss?\" |",
  "| 1.3 Identify all stakeholders and their interests | \"who will be affected/involved?\" |",
  "| 1.4 Modify objectives in the light of stakeholder analysis | \"do we need to do things to win over stakeholders?\" |",
  "| 1.5 Methods of communication with all parties | \"how do we keep in contact?\" |",
  "| 2.1 Link between project and any strategic plan | \"why did they want the project?\" |",
  "| 2.2 Installation standards and procedures | \"what standards do we have to follow?\" |",
  "| 2.3 Project team organization | \"where do I fit in?\" |",
  "",
  "**Step 3** in order:",
  "1. Objective-based or product-based? (\"Is there more than one way of achieving success?\")",
  "2. Other characteristics, including quality-based ones.",
  "3. **High-level project risks**: \"what could go wrong?\", \"what can we do to stop it?\"",
  "4. User requirements concerning implementation.",
  "5. Select the general life-cycle approach: waterfall? increments? prototypes?",
  "6. Review overall resource estimates: \"does all this increase the cost?\"",
  "",
  "{{",
  "e.g. **Brightmouth College payroll** (manager: **Brigette**). Payroll is done by a services company; it is expensive and gives no detailed analysis, so the college brings it in-house with an **off-the-shelf** package plus add-ons.",
  "- **1.2** Two clients (finance and personnel), so a vice principal becomes official client and chairs **monthly** meetings.",
  "- **1.4** The new system also produces reports useful to personnel, to win their co-operation.",
  "- **3** An **objective-based** approach. Risk: no package fits. Answer: study the main packages early; agree to change processes if necessary.",
  "}}",
  "",
  "! High-level **project** risks are in step 3. **Activity** risks are in step 6."
 ]
},
{
 "topic": "3.3",
 "title": "Step 4: products",
 "body": [
  "A **product** is the **result of an activity**. It can be a **deliverable** (goes to the client) or **intermediate** (used on the way).",
  "",
  "| A product | NOT normally a product |",
  "| Physical thing: \"installed pc\" | Activity: \"training\" |",
  "| Document: \"logical data structure\" | Event: \"interviews completed\" |",
  "| Person: \"trained user\" | Resource or actor: \"software developer\" |",
  "| New version: \"updated software\" | |",
  "",
  "| Tool | Shows |",
  "| PBS: product breakdown structure (4.1) | Which products, as a hierarchy. **No order** |",
  "| PD: product description | One product: **identity, description** (what is it?), **derivation** (based on?), **composition** (contains?), **format, relevant standards, quality criteria** |",
  "| PFD: product flow diagram (4.2) | The **order** in which products are created |",
  "| Product instances (4.3) | Generic \"software modules\" → \"module A\", \"module B\"; often left until later |",
  "",
  "How to test \"is it a product?\":",
  "1. Try \"we now have a … \". \"We now have a *trained user*\" works.",
  "2. \"We now have a *training*\" does not: it is an activity.",
  "",
  "{{",
  "e.g. PD for \"test data\" (slide exercise). *Description*: input values with expected results. *Derivation*: from the requirements specification. *Composition*: 50 records, each with an id, input values and expected output. *Format*: spreadsheet. *Quality criterion*: every requirement is covered by at least one record.",
  "",
  "PFD for the invitation to tender: existing system description → users' modified requirements → office layouts, volume figures (and test examples) → **invitation to tender**, which also needs the list of potential suppliers.",
  "}}",
  "",
  "! \"Trained user\" **is** a product; \"training\" is not. PBS = what; PFD = in what order."
 ],
 "why": "Listing products first is safer than listing activities, because a product can be checked: it exists or it does not. Each product then points to the activities that create it, so fewer activities are forgotten."
},
{
 "topic": "3.4",
 "title": "Step 4: activity network and check-points",
 "body": [
  "**4.4 Produce ideal activity network**:",
  "1. Identify the activities needed to create each product in the PFD. One product may need several activities.",
  "2. Name each one **verb + noun**, but avoid \"produce…\" (too vague).",
  "3. Draw the network in order. \"**Ideal**\" = resource limits are ignored.",
  "4. **4.5** Add **check-points** where all earlier work must be consistent before going on.",
  "",
  "@@fig:checkpoint",
  "",
  "e.g. Three modules A, B, C are each designed and then coded. Without a check-point, coding A can start while B is still being designed. With a check-point after the three designs, all 3 designs are checked together before **any** coding starts.",
  "",
  "! A check-point can **delay** work: every path must wait for it. The gain is consistency."
 ]
},
{
 "topic": "3.5",
 "title": "Steps 5–10",
 "body": [
  "| Step | What you do |",
  "| 5.1 | Bottom-up estimates. Distinguish **effort** from **elapsed time** |",
  "| 5.2 | Revise the plan for controllable activities: **break up** very long ones, **bundle up** very short ones |",
  "| 6.1 | Quantify risks: **damage** (time lost or money) and **likelihood** |",
  "| 6.2 | **Risk reduction**: stop the risk occurring. **Contingency**: action if it does occur |",
  "| 6.3 | Adjust plans, e.g. add training, pilot trials, information gathering |",
  "| 7.1–7.2 | Allocate resources, then revise for resource constraints. Result: Gantt chart |",
  "| 8.1–8.2 | Review quality aspects; document the plan and obtain agreement |",
  "| 9, 10 | Execute; create lower level plans |",
  "",
  "How to separate effort and elapsed time:",
  "1. Effort = people × time worked (person-days).",
  "2. Elapsed time = calendar time from start to finish.",
  "",
  "e.g. A task needs 10 person-days of effort. One person working half-time takes 20 working days elapsed; two people full-time take 5 days.",
  "",
  "! \"Hire a backup supplier if the first one fails\" is **contingency**. \"Check the supplier's finances first\" is **risk reduction**."
 ]
},
{
 "topic": "4.1",
 "title": "Build or buy",
 "body": [
  "Choosing the approach is also called **technical planning, project analysis, methods engineering** or **methods tailoring**. In-house, methods are often dictated by organizational standards; suppliers must tailor because customers differ.",
  "",
  "| Off-the-shelf (OTS): advantages | OTS: disadvantages |",
  "| Cheaper: supplier spreads development cost over many customers | Same application as everyone else: no competitive advantage (but may come from the **way it is used**) |",
  "| Already exists: can be trialled, no delay | Customer may have to change the way they work |",
  "| Existing users: bugs likely found and removed | Customer does not own the code and cannot change it |",
  "| | Over-reliance on a single supplier |",
  "",
  "How to choose:",
  "1. Standard need shared by many organizations → buy.",
  "2. Need gives a competitive edge or is unusual → build (in-house or outsourced).",
  "",
  "e.g. A package costs £5,000 a year; building costs £80,000 plus £4,000 a year. Over 5 years: buy = £25,000, build = £100,000. For ordinary payroll, buy.",
  "",
  "! \"Customer owns the source code\" is **not** an OTS advantage."
 ]
},
{
 "topic": "4.2",
 "title": "Structured versus agile",
 "body": [
  "To choose an approach, look at: **risks and uncertainties** (are requirements and technologies well understood?); **type of application** (information or embedded? criticality? different target and development environments?); **the client's own requirements** (must use a particular method?).",
  "",
  "| Structured (\"heavyweight\") | Agile |",
  "| Step-by-step; each step and intermediate product carefully defined | Emphasis on **speed of delivery** rather than documentation |",
  "| **Quality right first time** | Quickly developed prototypes, increments |",
  "| UML and USDP; future: MDA (UML + Object Constraint Language generates code) | RAD, JAD, DSDM, XP, Scrum |",
  "",
  "**RAD** (rapid application development): quickly developed **prototypes**. **JAD** (joint application development): requirements identified and agreed in **intensive workshops with users**.",
  "",
  "**Complaints about structured methods:** large amounts of documentation, which can be unread and must be kept up to date; division into specialist groups stifles communication; users can be excluded from decisions; long lead times.",
  "",
  "How to answer:",
  "1. Workshop → JAD. Prototype → RAD. Generated code → MDA.",
  "2. \"Defined steps, documents\" → structured.",
  "",
  "e.g. 15 users and 4 analysts agree the requirements in a 3-day workshop: **JAD**.",
  "",
  "! The Ch 4 slide lists these complaints under the word \"Advantages\". They are **disadvantages** of structured methods."
 ]
},
{
 "topic": "4.3",
 "title": "Waterfall and V model",
 "body": [
  "@@fig:waterfall",
  "",
  "**Waterfall** is also called **one-shot** or **once-through**. Order: feasibility study → user requirements → analysis → system design → program design → coding → testing → operation.",
  "",
  "| Strength | Limit |",
  "| The \"classical\" model; imposes structure | **Limited scope for iteration** |",
  "| Every stage is checked and signed off | Errors found late are expensive |",
  "| Easy to see progress by stage | User sees the result only at the end |",
  "",
  "The **V model** is an **extension of waterfall**: testing phases check the quality of matching development phases (pairs in 13.9).",
  "",
  "When to pick it:",
  "1. Requirements clear and stable?",
  "2. Technology known?",
  "3. Two yes answers → waterfall (one-shot).",
  "",
  "e.g. Convert 200 fixed reports to a new file format, rules unchanged for 6 years, done before by the team: low uncertainty and low complexity → one-shot.",
  "",
  "! Waterfall does allow going back a stage; the slide says **limited** scope for iteration, not none."
 ]
},
{
 "topic": "4.4",
 "title": "Prototyping",
 "body": [
  "@@fig:proto",
  "",
  "\"An iterative process of creating **quickly and inexpensively** live and working models to test out requirements and assumptions\" (Sprague and McNurlin).",
  "",
  "| Classify by | Kinds |",
  "| Main types | **Throw-away** (learn, then discard) · **evolutionary** (becomes the final system) |",
  "| What is prototyped | Human-computer interface · functionality |",
  "| What is being learnt | Organizational · hardware/software (\"**experimental**\") · application (\"**exploratory**\") |",
  "| To what extent | Mock-ups · simulated interaction · partial working models: **vertical** (some features in full) or **horizontal** (all features in outline) |",
  "",
  "**Reasons:** learning by doing; improved communication; improved user involvement; a feedback loop; reduces the need for documentation; reduces maintenance costs (changes after going live); can be used for producing expected results.",
  "",
  "**Dangers:** users may misunderstand its role; lack of project control and standards; additional expense; user-friendly interface at the expense of machine efficiency.",
  "",
  "How to answer:",
  "1. Will the code be kept? Yes → evolutionary; no → throw-away.",
  "2. Some functions complete? Vertical. All functions shallow? Horizontal.",
  "",
  "e.g. Of 10 functions, a prototype has 2 that work end to end: **vertical**. If it shows screens for all 10 with no database: **horizontal**.",
  "",
  "! \"Experimental\" = testing hardware/software. \"Exploratory\" = exploring the application."
 ]
},
{
 "topic": "4.5",
 "title": "Incremental delivery and V/C ratio",
 "body": [
  "The system is delivered in pieces; users get and use each increment.",
  "",
  "| Benefits | Possible disadvantages |",
  "| Feedback from early stages improves later ones | Loss of economy of scale |",
  "| Shorter development thresholds | \"**Software breakage**\": later increments force changes to earlier ones |",
  "| User gets some benefits earlier | |",
  "| Project may be put aside temporarily | |",
  "| Reduces \"**gold-plating**\" (unneeded extras) | |",
  "",
  "**Outline plan rules:** each step ideally **1% to 5%** of the project; **one month or less, never more than three**; each step delivers some benefit to the user; include non-computer steps; some steps depend physically on others.",
  "",
  "Process: identify system objectives → create open technology plan → plan increments; then for each increment **design → build → implement → evaluate**, with feedback.",
  "",
  "$$ \\text{ratio}=\\frac{V}{C} $$",
  "",
  "$V$ = value to customer (1–10); $C$ = cost to developers (0–10).",
  "",
  "Which step first:",
  "1. Put physical prerequisites first.",
  "2. Compute V/C for the rest.",
  "3. Highest ratio first. $C=0$ gives infinity: first.",
  "",
  "{{",
  "e.g. Slide data:",
  "",
  "| Step | V | C | V/C | Order |",
  "| Profit-based pay | 9 | 0 | ∞ | 1st |",
  "| Profit reports | 9 | 1 | 9 | 2nd |",
  "| Purchasing plans | 9 | 4 | 2.25 | 3rd |",
  "| Ad hoc enquiry | 5 | 5 | 1 | 4th |",
  "| Online database | 1 | 9 | 0.11 | 5th |",
  "}}",
  "",
  "! The slide says C is \"value to developers\"; it is the **cost**. Prerequisites beat a high ratio."
 ],
 "why": "A high V/C ratio gives the user a lot of value for little cost. Delivering these increments first means that, if the project is stopped early, most of the value has already been delivered."
},
{
 "topic": "4.6",
 "title": "Atern / DSDM, time-boxing and MoSCoW",
 "body": [
  "DSDM (Dynamic Systems Development Method) comes from a UK-based consortium; its update is badged **Atern**. It is more a **project management approach** than a development approach, arguably replacing SSADM; DFDs etc. can still be used.",
  "",
  "**Six core principles:** 1 focus on business need · 2 delivery on time (time-boxing) · 3 collaborate · 4 **never compromise quality** · 5 deliver iteratively · 6 build incrementally.",
  "",
  "**Framework:** pre-project → feasibility → foundations → exploration ⇄ engineering → deployment → post-project.",
  "",
  "A **time-box** is a fixed deadline by which something has to be delivered, typically **two to six weeks**. The date is fixed, so **scope** gives way:",
  "",
  "| MoSCoW | Meaning |",
  "| **M**ust have | Essential |",
  "| **S**hould have | Very important, but the system could operate without |",
  "| **C**ould have | Nice, not critical |",
  "| **W**ant | \"But probably won't get!\" (Agile deck: \"Won't have the time to do it now, but maybe later\") |",
  "",
  "How to answer:",
  "1. Without it the system is useless or illegal → Must.",
  "2. Important, a workaround exists → Should. Minor → Could. Not this time → W.",
  "3. Time-box is running out → drop from the bottom: W, C, then S.",
  "",
  "e.g. A 4-week time-box has 20 days of work: Must 10, Should 6, Could 4. After a 3-day illness only 17 days remain: do Must + Should (16) and drop the Could items.",
  "",
  "! In a time-box the **deadline and quality** never move; **scope** does. The vowels in MoSCoW mean nothing."
 ]
},
{
 "topic": "4.7",
 "title": "Extreme programming (XP)",
 "body": [
  "| Practice | Detail |",
  "| Increments | **One to three weeks**; customer can suggest improvement **at any point** |",
  "| No design/build split | The distinction is argued to be artificial |",
  "| Simple code | Code developed to meet **current needs only** |",
  "| Re-factoring | Frequent, to keep code structured |",
  "| Pair programming | Developers work in pairs |",
  "| Test first | Test cases and expected results devised **before** software design; then added to a consolidated set |",
  "",
  "**Limitations:** relies on high quality developers; depends on personal knowledge, which may decay; rationale for decisions may be lost (e.g. which test checks a requirement); reuse of existing code less likely.",
  "",
  "**Booch's concern:** requirements-driven projects may lose **conceptual integrity**: little motivation for scalability, extensibility, portability or reusability beyond what a vague requirement implies. **Macro and micro processes:** a controlled macro process has a stop/checkpoint after each stage; inside it, a micro process iterates as required.",
  "",
  "How to answer:",
  "1. Requirements can change inside the iteration → XP.",
  "2. Requirements frozen inside the iteration → Scrum.",
  "",
  "e.g. A pair writes 12 tests, then the code, in week 1 of a 2-week increment; in week 2 the customer changes a rule: allowed in XP.",
  "",
  "! XP increments: 1–3 weeks. DSDM time-box: 2–6 weeks. Scrum sprint: 1–4 weeks."
 ]
},
{
 "topic": "4.8",
 "title": "Combinations and rules of thumb",
 "body": [
  "**Construction** = how it is built. **Installation** = how users receive it.",
  "",
  "| Construction ↓ / Installation → | One-shot | Incremental | Evolutionary |",
  "| One-shot | Yes | Yes | **No** |",
  "| Incremental | Yes | Yes | **No** |",
  "| Evolutionary | Yes | Yes | Yes |",
  "",
  "**Why:** evolutionary installation implies evolutionary construction. One-shot or incremental installation works with any construction.",
  "",
  "**Which approach when**",
  "",
  "| IF | THEN use |",
  "| Uncertainty is high | **Evolutionary** |",
  "| Complexity is high but uncertainty is not | **Incremental** |",
  "| Uncertainty and complexity both low | **One-shot** |",
  "| Schedule is tight | **Evolutionary or incremental** |",
  "",
  "@@fig:approach",
  "",
  "Steps:",
  "1. Judge uncertainty **first**. High → evolutionary, whatever the complexity.",
  "2. Then complexity.",
  "3. Then check the schedule.",
  "",
  "e.g. A 60,000-line banking system with clear rules: complexity high, uncertainty low → **incremental**. A new app with 3 unclear ideas → **evolutionary**. A 2-week report conversion → **one-shot**.",
  "",
  "! High uncertainty **and** high complexity: evolutionary, not incremental."
 ],
 "why": "High uncertainty means you will learn the requirements on the way, so the product must be able to evolve. If you know the requirements but the system is large, you only need to cut the work into manageable pieces."
},
{
 "topic": "5.1",
 "title": "Why estimating is hard",
 "body": [
  "A successful project delivers agreed **functionality, on time, at the agreed cost, with the required quality**. That only works if the targets are achievable.",
  "",
  "| Problem | Meaning |",
  "| Subjective nature | Hard to produce evidence for a precise target |",
  "| Political pressures | Managers may reduce estimates to get a proposal accepted |",
  "| Changing technologies | Uncertainty in the early \"learning curve\" |",
  "| Projects differ | Experience on one may not apply to another |",
  "",
  "**Parkinson's Law:** \"Work expands to fill the time available\". So an **over-estimate** is likely to make the project take longer than it would otherwise.",
  "**Weinberg's Zeroth Law of reliability:** \"a software project that does not have to meet a reliability requirement can meet **any other** requirement\". So an **under-estimate** damages quality.",
  "",
  "How to answer:",
  "1. Too much time given → Parkinson.",
  "2. Quality sacrificed to hit a target → Weinberg.",
  "",
  "e.g. A 10-day task is estimated at 15 days and finishes on day 15: Parkinson. The same task is forced into 6 days and ships full of bugs: Weinberg.",
  "",
  "! **Basis for estimating:** information about **past projects** plus a way to **measure the amount of work**. Lines of code is the traditional measure, \"but this can have problems\"."
 ]
},
{
 "topic": "5.2",
 "title": "Estimating methods; bottom-up versus top-down",
 "body": [
  "| Method | Idea | Use when |",
  "| Bottom-up | Activity based, analytical: add up small tasks | **No past project data**; time-consuming |",
  "| Parametric (algorithmic) | Formula from size or productivity, e.g. FP, COCOMO | You have drivers and past data |",
  "| Expert opinion | Ask someone who knows the application area and technology | **Existing code is to be modified** |",
  "| Analogy | Case-based, comparative | Similar past projects exist |",
  "",
  "**Bottom-up steps:**",
  "1. Break the project into smaller and smaller components.",
  "2. Stop at what **one person can do in one/two weeks**.",
  "3. Estimate the lowest level activities.",
  "4. At each higher level add the estimates of the lower level.",
  "",
  "**Top-down steps:**",
  "1. Produce an overall estimate from effort driver(s) and past data.",
  "2. Divide it between the jobs in proportion.",
  "",
  "@@fig:updown",
  "",
  "e.g. *Top-down*: total 100 days; design 30%, code 30%, test 40% → 30, 30 and 40 days. *Bottom-up*: screens 6 + database 8 + tests 5 = 19 days.",
  "",
  "! No past data → **bottom-up**, never top-down. Research shows expert judgement in practice tends to be based on **analogy**."
 ]
},
{
 "topic": "5.3",
 "title": "Estimating by analogy (ANGEL)",
 "body": [
  "Compare the **target** case (new project) with **source** cases (finished projects); use the effort of the closest one. ANGEL is the software tool that finds it, using Euclidean distance.",
  "",
  "$$ d=\\sqrt{(I_t-I_s)^2+(O_t-O_s)^2} $$",
  "",
  "$I$ = number of inputs, $O$ = number of outputs; $t$ = target, $s$ = source.",
  "",
  "Steps:",
  "1. Identify significant features of the current project and previous projects with similar features.",
  "2. Compute $d$ to each source. **Smallest** $d$ wins.",
  "3. Take that project's effort as the estimate.",
  "4. Look at the differences, possible reasons for error (risk) and measures to reduce uncertainty.",
  "",
  "{{",
  "e.g. Target: 7 inputs, 15 outputs. Source A: 8 inputs, 17 outputs, 40 days. Source B: 5 inputs, 10 outputs, 25 days.",
  "$d_A=\\sqrt{1^2+2^2}=2.24$ and $d_B=\\sqrt{2^2+5^2}=5.39$. A is closer → estimate **40 days**.",
  "}}",
  "",
  "! Choose the **smallest** distance. Square before adding: 1 + 2 = 3 is a wrong option."
 ],
 "why": "Each project is a point on a map whose axes are its attributes. Projects that lie close together are similar, so their effort should be similar too. The distance formula is Pythagoras."
},
{
 "topic": "5.4",
 "title": "IFPUG (Albrecht) function points",
 "body": [
  "Albrecht at **IBM** wanted to compare the productivity of programming languages without counting lines of code. Count five function types, weight each by complexity, and add.",
  "",
  "| Type | How to recognize it |",
  "| EI: external input | Transaction that **updates** internal files |",
  "| EO: external output | Extracts and displays data from internal files; usually **reports** |",
  "| EQ: external inquiry | User asks, gets information, **no update** |",
  "| LIF: logical internal file | Datastore created and accessed by **the target system** |",
  "| EIF: external interface file | Datastore maintained by a **different application** |",
  "",
  "{{",
  "**Complexity multipliers**",
  "",
  "| Type | Low | Medium | High |",
  "| EI | 3 | 4 | 6 |",
  "| EO | 4 | 5 | 7 |",
  "| EQ | 3 | 4 | 6 |",
  "| LIF | 7 | 10 | 15 |",
  "| EIF | 5 | 7 | 10 |",
  "}}",
  "",
  "$$ \\text{FP}=\\sum(\\text{count}\\times\\text{weight})\\qquad \\text{effort}=\\frac{\\text{size}}{\\text{productivity}} $$",
  "",
  "Steps:",
  "1. Name the type: does it change data (EI), print (EO), only answer (EQ)? Whose file is it (LIF / EIF)?",
  "2. Read the weight (\"simple\" = low).",
  "3. Multiply, add. Divide by FP per day for effort.",
  "",
  "{{",
  "e.g. Payroll application (slide):",
  "",
  "| Item | Type | FP |",
  "| Input, amend, delete employee: medium | EI | 4 |",
  "| Calculate pay from timesheets that are input: high | EI | 6 |",
  "| Print pay-to-date details: medium | EO | 5 |",
  "| Payroll file: medium | LIF | 10 |",
  "| Personnel file of another system: simple | EIF | 5 |",
  "| Total | | **30** |",
  "",
  "At 5 FP a day: 30 ÷ 5 = **6 days**.",
  "}}",
  "",
  "! Input + amend + delete described as **one** transaction counts **once**. A file owned by another system is **EIF**. The slide prints \"logical interface file\"; elsewhere it is ILF, *internal* logical file."
 ],
 "why": "Users see inputs, outputs, inquiries and files, not lines of code. Counting these gives a size that does not depend on the programming language, and it can be done before any code exists."
},
{
 "topic": "5.5",
 "title": "Mark II (Symons) function points",
 "body": [
  "Developed by **Charles R. Symons**; work originally for CCTA, compatible with SSADM; mainly used in the UK; a **simpler** method. Count per **transaction**:",
  "",
  "$$ \\text{FP}=0.58\\,N_i+1.66\\,N_e+0.26\\,N_o $$",
  "",
  "$N_i$ = data items input; $N_e$ = **entity types accessed**; $N_o$ = data items output.",
  "",
  "Steps:",
  "1. For each transaction count input fields, entity types, output fields.",
  "2. Apply the weights. The biggest weight goes to **entities**.",
  "3. Add all transactions.",
  "",
  "e.g. \"Record a loan\": 8 input items, 3 entity types (member, book, loan), 5 output items. FP = 8 × 0.58 + 3 × 1.66 + 5 × 0.26 = 4.64 + 4.98 + 1.30 = **10.92**.",
  "",
  "! Entity **types**, not records: reading 500 member rows is still 1. Do not swap 0.58 (input) and 0.26 (output)."
 ]
},
{
 "topic": "5.6",
 "title": "COSMIC function points",
 "body": [
  "@@fig:cosmic",
  "",
  "IFPUG and Mark II were designed for **information systems**. COSMIC extends the idea to **embedded / real-time systems**, where software is a component in a *layer* that talks to higher and lower layers and to peer components.",
  "",
  "| Data movement | Direction |",
  "| Entry (E) | Into the component from a higher layer or a peer |",
  "| Exit (X) | Out of the component |",
  "| Read (R) | From **persistent storage** |",
  "| Write (W) | To **persistent storage** |",
  "",
  "$$ \\text{size}=E+X+R+W\\quad(\\text{1 Cfsu each}) $$",
  "",
  "Cfsu = COSMIC functional size unit.",
  "",
  "Steps:",
  "1. List every data movement.",
  "2. Storage involved? Read or Write. Otherwise Entry or Exit.",
  "3. Count 1 for each. No weights.",
  "",
  "e.g. Car-park gate: sensor signal arrives (E), read free-space count (R), write new count (W), command the barrier (X), update the display (X) = **5 Cfsu**.",
  "",
  "! There is **no complexity weight** in COSMIC. Read/Write are for storage only; a message from a peer is an Entry."
 ]
},
{
 "topic": "5.7",
 "title": "COCOMO 81",
 "body": [
  "@@fig:cocomo",
  "",
  "Based on industry productivity data; lets an organization benchmark its productivity. Input is size in **kloc** (thousands of lines of code), output is effort in person-months.",
  "",
  "$$ \\text{effort}=c\\times \\text{size}^{\\,k} $$",
  "",
  "| System type | c | k | 10 kloc gives |",
  "| Organic (broadly, information systems) | 2.4 | 1.05 | 26.9 pm |",
  "| Semi-detached | 3.0 | 1.12 | 39.5 pm |",
  "| Embedded (broadly, real-time) | 3.6 | 1.20 | 57.1 pm |",
  "",
  "**Why $k>1$:** it adds **disproportionately more effort to larger projects**, because of bigger management overheads.",
  "",
  "**Development effort multipliers (dem)** adjust the nominal estimate: $\\text{effort}\\times\\text{dem}$.",
  "",
  "| Attribute group | Drivers |",
  "| Product | Required reliability, database size, product complexity |",
  "| Computer | Execution time and storage constraints, virtual machine volatility |",
  "| Personnel | Analyst capability; application, VM and language experience |",
  "| Project | Modern programming practices, software tools, schedule constraints |",
  "",
  "Analyst capability: very low 1.46 · low 1.19 · nominal 1.00 · high 0.80 · very high 0.71.",
  "",
  "Steps:",
  "1. Convert to kloc: 12,000 lines = 12.",
  "2. Pick the type, get c and k. Compute the power **first**, then multiply by c.",
  "3. Multiply by each dem.",
  "",
  "e.g. Organic, 12 kloc: 2.4 × 12^1.05^ = 2.4 × 13.59 = **32.6** person-months. With high analyst capability: 32.6 × 0.80 = **26.1**.",
  "",
  "! The slide prints 26.8 for 32.6 × 0.80; the correct product is 26.08. Better people → multiplier **below 1**. Size is in **thousands**: never put 12,000 into the formula."
 ],
 "why": "An exponent above 1 means that doubling the size more than doubles the effort. Larger teams spend more time on communication, integration and management."
},
{
 "topic": "5.8",
 "title": "COCOMO II (early design model)",
 "body": [
  "An updated version with different models for the \"early design\" and \"post architecture\" stages.",
  "",
  "$$ pm=A\\times \\text{size}^{\\,sf}\\times em_1\\times em_2\\times\\dots $$",
  "$$ sf=B+0.01\\times\\sum(\\text{scale factor values}) $$",
  "",
  "$pm$ = person-months; $A=2.94$; $B=0.91$; size in kloc; $sf$ = scale factor (**exponent**); $em$ = effort multipliers.",
  "",
  "{{",
  "**Scale factor values** (five drivers)",
  "",
  "| Driver | VL | L | Nom | H | VH | XH |",
  "| PREC precedentedness | 6.20 | 4.92 | 3.72 | 2.48 | 1.24 | 0 |",
  "| FLEX development flexibility | 5.07 | 4.05 | 3.04 | 2.03 | 1.01 | 0 |",
  "| RESL architecture / risk resolution | 7.07 | 5.65 | 4.24 | 2.83 | 1.41 | 0 |",
  "| TEAM team cohesion | 5.48 | 4.38 | 3.29 | 2.19 | 1.10 | 0 |",
  "| PMAT process maturity | 7.80 | 6.24 | 4.68 | 3.12 | 1.56 | 0 |",
  "}}",
  "",
  "{{",
  "**Effort multipliers**",
  "",
  "| Driver | XL | VL | L | Nom | H | VH | XH |",
  "| RCPX reliability, complexity | .49 | .60 | .83 | 1 | 1.33 | 1.91 | 2.72 |",
  "| RUSE reuse required | | | .95 | 1 | 1.07 | 1.15 | 1.24 |",
  "| PDIF platform difficulty | | | .87 | 1 | 1.29 | 1.81 | 2.61 |",
  "| PERS personnel capability | 2.12 | 1.62 | 1.26 | 1 | .83 | .63 | .50 |",
  "| PREX personnel experience | 1.59 | 1.33 | 1.12 | 1 | .87 | .74 | .62 |",
  "| FCIL facilities available | 1.43 | 1.30 | 1.10 | 1 | .87 | .73 | .62 |",
  "| SCED schedule pressure | | 1.43 | 1.14 | 1 | 1 | 1 | |",
  "}}",
  "",
  "Steps:",
  "1. Rate the 5 scale drivers, add the values.",
  "2. $sf=0.91+0.01\\times$ sum.",
  "3. Compute size to the power $sf$, multiply by 2.94.",
  "4. Multiply by the effort multipliers that are not nominal.",
  "",
  "{{",
  "e.g. PREC very high 1.24; FLEX very low 5.07; RESL high 2.83; TEAM high 2.19; PMAT low 6.24. Sum = 17.57, so $sf=0.91+0.1757=1.0857$.",
  "10 kloc: 2.94 × 10^1.0857^ = 2.94 × 12.18 = **35.8 pm**.",
  "Then RCPX very high 1.91, PDIF very high 1.81, PERS extra high 0.50, rest nominal: 35.8 × 1.91 × 1.81 × 0.50 = **61.9 pm**.",
  "}}",
  "",
  "! Scale factors are **added and go in the exponent**; effort multipliers are **multiplied**. High scale rating = small number = less effort. The slide prints \"0/91\" (it is 0.91)."
 ],
 "why": "The scale factors describe the whole project, and their effect grows with size, so they sit in the exponent. The effort multipliers describe product, platform and people, and raise the effort by the same percentage at any size."
},
{
 "topic": "5.9",
 "title": "Which formula when, self-test, reviewing an estimate",
 "body": [
  "| The question gives you | Use |",
  "| Input, output, inquiry, files with complexity | IFPUG: count × weight |",
  "| Input items, entity types, output items | Mark II: 0.58 / 1.66 / 0.26 |",
  "| Embedded software; entries, exits, reads, writes | COSMIC: count 1 each |",
  "| Lines of code + organic / semi-detached / embedded | COCOMO 81: $c\\times\\text{size}^k$ |",
  "| Scale factors, \"early design\" | COCOMO II |",
  "| Size and \"FP per day\" | effort = size ÷ productivity |",
  "| Past projects with attributes | Analogy: smallest distance |",
  "| No past data | Bottom-up |",
  "",
  "{{",
  "**Self-test.** (a) IFPUG: 3 medium EI, 2 high EO, 4 low EQ, 2 medium LIF, 1 simple EIF. (b) Mark II: 5 inputs, 2 entities, 10 outputs. (c) COSMIC: 3 entries, 2 reads, 1 write, 2 exits. (d) Semi-detached, 10 kloc. (e) Past project: 200 FP in 40 days. How long for 63 FP?",
  "",
  "**Answers.** (a) 12 + 14 + 12 + 20 + 5 = **63 FP**. (b) 2.90 + 3.32 + 2.60 = **8.82 FP**. (c) **8 Cfsu**. (d) 3.0 × 13.18 = **39.5 pm**. (e) 200 ÷ 40 = 5 FP/day → 63 ÷ 5 = **12.6 days**.",
  "}}",
  "",
  "To review an estimate, ask:",
  "1. What are the task size drivers?",
  "2. What productivity rates have been used?",
  "3. Is there an example of a previous project of about the same size?",
  "4. Are there examples where those productivity rates have actually been found?",
  "",
  "! Problem with parametric models: \"guess → algorithm → estimate\". What is desired: \"**system characteristic** → algorithm → estimate\". Function Points measure **size**; COCOMO turns size into **effort**. FPs were originally used to estimate **lines of code**, not effort."
 ]
},
{
 "topic": "6.1",
 "title": "Activity networks and their assumptions",
 "body": [
  "Scheduling = giving dates to activities after you have a method, a list of tasks and the time for each. \"Time is nature's way of stopping everything happening at once.\"",
  "",
  "**Activity networks help to:** assess the feasibility of the planned completion date · identify when resources will be needed · calculate when costs will be incurred · co-ordinate and motivate the team.",
  "",
  "| Assumption about | Rule |",
  "| A project | Composed of activities; may **start** when at least one activity is ready to start; **completed** when **all** are completed |",
  "| An activity | Clearly defined start and end-points; resource requirements that can be forecast and are **constant**; a duration that can be forecast; may depend on others |",
  "",
  "How to check an activity:",
  "1. Does it have a clear start and a clear end?",
  "2. Can you forecast its duration and resources? If not, split or redefine it.",
  "",
  "e.g. \"Test module A, 4 days, 1 tester\" is a valid activity. \"Improve quality\" is not: no end-point and no duration.",
  "",
  "! Resources are assumed **constant** through the activity. A project starts when **one** activity can start, but ends when **all** have ended."
 ]
},
{
 "topic": "6.2",
 "title": "Identifying activities",
 "body": [
  "| Approach | How | Weakness / strength |",
  "| Work-based | Work Breakdown Structure (**WBS**): list the work items | Easy to forget items |",
  "| Product-based | List deliverable and intermediate products (**PBS**), find the order, then the activities | Less likely to miss a product |",
  "| Hybrid | Products at the top level, activities under each | Combines both |",
  "",
  "How to tell them apart:",
  "1. Boxes are nouns → PBS. Boxes are verbs → WBS.",
  "2. Noun boxes on top with verb boxes under them → hybrid.",
  "",
  "e.g. Hybrid slide example: Project → *Installed system, Software components, User manuals, Training course* (4 products). Under \"User manuals\": analyse requirements, design manual, write text, capture screens, do page layout, print manuals (6 activities).",
  "",
  "! The final outcome of planning is a **project plan as a bar chart** (Gantt)."
 ]
},
{
 "topic": "6.3",
 "title": "PERT versus CPM, drawing rules, links",
 "body": [
  "| PERT (activity-on-node) | CPM (activity-on-arrow) |",
  "| Activity = **box** (node) | Activity = **arrow** |",
  "| Arrows show dependencies | Circles are events |",
  "",
  "**Rules:** no looping back (hide an iteration inside a single activity). **Milestones** are \"activities\" such as the start and end of the project: **zero duration**. **Lagged activity:** a fixed delay between two activities.",
  "",
  "| Link | Meaning | Slide example |",
  "| Finish to start | B starts after A finishes (the usual link) | Software development → acceptance testing |",
  "| Start to start | B starts (some time) after A starts | Document amendments starts 1 day after \"test prototype\" starts |",
  "| Finish to finish | B finishes (some time) after A finishes | … and ends 2 days after it finishes |",
  "| Start to finish | A cannot finish until B **starts** | Temporary system can stop only when cutover to the new system starts |",
  "",
  "@@fig:links",
  "",
  "How to pick the link:",
  "1. Which end of the first activity is mentioned, start or finish?",
  "2. Which end of the second one? Join the two words.",
  "",
  "e.g. Acceptance testing takes 20 days, then 7 days' notice to users, then install (1 day). Total = 20 + 7 + 1 = **28 days**. The 7 days are a lag, not work.",
  "",
  "! A lag uses time but **no resources**. Start-to-finish is the rare one."
 ]
},
{
 "topic": "6.4",
 "title": "Forward and backward pass",
 "body": [
  "| Symbol | Meaning |",
  "| ES, EF | Earliest start, earliest finish |",
  "| LS, LF | Latest start, latest finish **without delaying the project end** |",
  "",
  "{{",
  "Node layout on the slides:",
  "",
  "| ES | Duration | EF |",
  "| Activity label | and | description |",
  "| LS | Float | LF |",
  "}}",
  "",
  "$$ EF=ES+\\text{duration}\\qquad LS=LF-\\text{duration} $$",
  "",
  "**Forward pass** (left to right):",
  "1. First activities start at **day 0**.",
  "2. EF = ES + duration.",
  "3. ES of the next = EF of the previous. Several previous → take the **largest** EF.",
  "4. The largest EF at the end = project duration.",
  "",
  "**Backward pass** (right to left):",
  "1. LF of the last activities = project duration.",
  "2. LS = LF − duration.",
  "3. LF of the previous = LS of the next. Several next → take the **smallest** LS.",
  "",
  "{{",
  "e.g. Slide network (weeks):",
  "",
  "@@fig:network",
  "",
  "| Act. | Dur | ES | EF | LS | LF | Float |",
  "| A | 6 | 0 | 6 | 2 | 8 | 2 |",
  "| B | 4 | 0 | 4 | 3 | 7 | 3 |",
  "| C | 3 | 6 | 9 | 8 | 11 | 2 |",
  "| D | 4 | 4 | 8 | 7 | 11 | 3 |",
  "| E | 3 | 4 | 7 | 7 | 10 | 3 |",
  "| F | 10 | 0 | 10 | 0 | 10 | **0** |",
  "| G | 3 | 10 | 13 | 10 | 13 | **0** |",
  "| H | 2 | 9 | 11 | 11 | 13 | 2 |",
  "",
  "Project = **13 weeks**. Critical path = **F → G**. G waits for E (7) and F (10) → ES 10. H waits for C (9) and D (8) → ES 9. B feeds D (LS 7) and E (LS 7) → LF 7.",
  "}}",
  "",
  "! **Day numbers mean the END of the day.** Start \"day 0\" = end of day 0 = start of day 1. H ends at 11 but its LF is **13**, because LF comes from the project end, not from its own EF."
 ],
 "why": "An activity can start only when its **slowest** predecessor has finished, so the forward pass takes the maximum. It must finish early enough for its **most urgent** successor, so the backward pass takes the minimum."
},
{
 "topic": "6.5",
 "title": "Float and the critical path",
 "body": [
  "Float is the **spare time** of an activity: how late it can be before somebody notices.",
  "",
  "$$ \\text{float}=LF-ES-\\text{duration} $$",
  "$$ \\text{free float}=\\min(ES_{\\text{next}})-EF $$",
  "$$ \\text{interfering float}=\\text{float}-\\text{free float} $$",
  "",
  "| Kind | How late can the activity be… |",
  "| Total float | … without delaying the **project** |",
  "| Free float | … without affecting **any other activity** |",
  "| Interfering float | … affecting later activities but **not the project end** |",
  "",
  "**Critical path** = the path with **zero float**. Any delay on it delays the whole project. It is also the **longest** path.",
  "",
  "@@fig:floatbar",
  "",
  "Steps:",
  "1. Compute float for each activity.",
  "2. Join the activities with float 0.",
  "3. A delay of $x$ on an activity delays the project by $\\max(0,\\;x-\\text{float})$.",
  "",
  "e.g. ES = 5, LF = 30, duration 10: EF = 15, LS = 20, float = 30 − 5 − 10 = **15 days**.",
  "",
  "e.g. Slide: B has EF 4 and LF 9, and the next activity D has ES 7. Total float = 9 − 0 − 4 = 5; free = 7 − 4 = **3**; interfering = 5 − 3 = **2**.",
  "",
  "**Slide questions.** Can there be more than one critical path? **Yes**: two paths of equal longest length. Can there be none? **No**, when the end date is the calculated earliest finish; if the deadline is later, every activity has some float. **Sub-critical paths** have very small float: watch them too.",
  "",
  "! Float is shared along a path: if B uses its 3 weeks, D has none left. The critical path is the **longest**, not the shortest; it is not the path with most activities."
 ],
 "why": "The longest path decides the end date. Every other path is shorter, and the difference is its spare time. If the longest path is delayed by one day, nothing can absorb it."
},
{
 "topic": "6.6",
 "title": "Which formula when, self-test",
 "body": [
  "| The question asks | Do this |",
  "| \"Earliest the project can finish\" | Forward pass, largest EF |",
  "| \"Latest X can start\" | Backward pass, LS |",
  "| \"How long can X be delayed without delaying the project?\" | Total float |",
  "| \"… without affecting any other activity?\" | Free float |",
  "| \"Effect of X being 5 weeks late?\" | 5 − float, if positive |",
  "| \"Which activities to shorten?\" | Those on the critical path |",
  "",
  "{{",
  "**Self-test** (slide network). (a) D takes 2 weeks longer: new end? (b) A takes 5 weeks longer? (c) F is cut from 10 to 6 weeks: new end? (d) Free float of E and of A?",
  "",
  "**Answers.** (a) Float 3 ≥ 2: still **13**. (b) 5 − 2 = 3 late: **16**. (c) F–G = 6 + 3 = 9; B–E–G = 10; A–C–H = 11; B–D–H = 10 → **11**, new critical path A–C–H. (d) E: 10 − 7 = **3**. A: 6 − 6 = **0**.",
  "}}",
  "",
  "! After shortening the critical path, **look for a new critical path**. Cutting F by 4 weeks saves only 2."
 ]
},
{
 "topic": "7.1",
 "title": "Risk: definition and categories",
 "body": [
  "PRINCE2: \"the chance of exposure to the **adverse** consequences of future events\". PM-BOK: \"an uncertain event or condition that, if it occurs, has a **positive or negative** effect on a project's objectives\". Risks relate to possible **future** problems, not current ones. They involve a possible **cause** and its **effect(s)**: developer leaves → task delayed.",
  "",
  "| Category | Risk comes from |",
  "| Actors | People: skills, turnover, motivation |",
  "| Technology | Hardware, software, tools: new, faulty, unsuitable |",
  "| Structure | Management and organization: responsibilities, communication |",
  "| Tasks | The work itself: size, complexity |",
  "",
  "All four are linked to each other (a change in one affects the rest).",
  "",
  "How to answer:",
  "1. Has it already happened? Then it is an **issue/problem**, not a risk.",
  "2. Find the source: who (actors), what with (technology), how organized (structure), what work (tasks).",
  "",
  "e.g. \"There is a 20% chance that 1 of our 5 programmers resigns before May\": a risk, category **actors**. \"The programmer resigned yesterday\": a current problem.",
  "",
  "! Only PM-BOK includes **positive** effects. PRINCE2 speaks of adverse consequences."
 ]
},
{
 "topic": "7.2",
 "title": "The framework and risk identification",
 "body": [
  "1. **Risk identification**: what risks might there be?",
  "2. **Risk analysis and prioritization**: which are the most serious?",
  "3. **Risk planning**: what are we going to do about them?",
  "4. **Risk monitoring**: what is the current state of the risk?",
  "",
  "| Identification approach | How it works |",
  "| Checklists | Usually based on the experience of **past projects** (e.g. Boehm) |",
  "| Brainstorming | Knowledgeable stakeholders pool concerns |",
  "| Causal mapping | Identify possible chains of **cause and effect** |",
  "",
  "**Boehm's top 10 development risks**",
  "",
  "| Risk | Reduction techniques |",
  "| Personnel shortfalls | Top talent; job matching; teambuilding; training; early scheduling of key personnel |",
  "| Unrealistic time and cost estimates | Multiple estimation techniques; design to cost; incremental development; analysis of past projects; standardized methods |",
  "| Developing the wrong software functions | Improved software evaluation; formal specification; user surveys; prototyping; early user manuals |",
  "| Developing the wrong user interface | Prototyping; task analysis; user involvement |",
  "| Gold plating | Requirements scrubbing; prototyping; design to cost |",
  "",
  "**Top 10, continued**",
  "| Risk | Reduction techniques |",
  "| Late changes to requirements | Change control; incremental development |",
  "| Shortfalls in externally supplied **components** | Benchmarking; inspections; formal specifications; contracts; quality controls |",
  "| Shortfalls in externally performed **tasks** | Quality assurance procedures; competitive design |",
  "| Real-time performance problems | Simulation; prototyping; tuning |",
  "| Development technically too difficult | Technical analysis; cost-benefit analysis; prototyping; training |",
  "",
  "How to answer:",
  "1. Name the risk in the scenario.",
  "2. Look for the option in its row. Prototyping fits four product-related rows and the difficulty row, so check that a more specific option is not offered.",
  "",
  "e.g. A bought graphics library may be too slow for 60 frames a second: *externally supplied component* → **benchmarking**.",
  "",
  "! Requirements **scrubbing** (cutting unneeded features) goes with **gold plating**; change control goes with **late changes**."
 ]
},
{
 "topic": "7.3",
 "title": "Risk exposure and the probability–impact matrix",
 "body": [
  "$$ RE=\\text{potential damage}\\times\\text{probability of occurrence} $$",
  "",
  "Damage is ideally money; probability runs from 0.00 (absolutely no chance) to 1.00 (absolutely certain). RE is crudely like the amount needed for an **insurance premium**.",
  "",
  "| Level | Probability | Impact on cost |",
  "| High | Greater than 50% | Greater than 30% above budget |",
  "| Significant | 30–50% | 20 to 29% above budget |",
  "| Moderate | 10–29% | 10 to 19% above budget |",
  "| Low | Less than 10% | Within 10% of budget |",
  "",
  "@@fig:matrix",
  "",
  "Steps:",
  "1. RE = damage × probability for each risk.",
  "2. Rank from the highest RE.",
  "3. With words instead of numbers, use the matrix: risks beyond the **tolerance line** (high impact and high probability corner) need action first.",
  "",
  "e.g. Flood: £0.5 million × 0.01 = **£5,000**. Key person leaves: £20,000 × 0.4 = **£8,000**. The second risk ranks higher although its damage is far smaller.",
  "",
  "! \"Significant\" probability stops at 50%, but \"significant\" cost impact stops at **29%**. On the slide's matrix the probability axis is printed High → Low from left to right; the shaded corner (R1) is meant as high impact **and high** probability."
 ],
 "why": "Exposure is the average loss if you faced the same risk many times. That is why an insurer uses it to set a premium, and why a small but likely risk can rank above a huge but unlikely one."
},
{
 "topic": "7.4",
 "title": "Risk planning and risk reduction leverage",
 "body": [
  "| Strategy | Meaning | Example |",
  "| Acceptance | Do nothing; damage costs less than the action | Ignore a £100 risk |",
  "| Avoidance | Do not do the risky thing | Buy a package instead of building |",
  "| Reduction | Lower the **probability** beforehand | Prototype, training |",
  "| Transfer | Give the risk to somebody else | Insurance, fixed price contract |",
  "| Mitigation / contingency | Lower the **damage** or act if it occurs | Backups, stand-by server |",
  "",
  "$$ RRL=\\frac{RE_{\\text{before}}-RE_{\\text{after}}}{\\text{cost of risk reduction}} $$",
  "",
  "Steps:",
  "1. Compute RE before and after.",
  "2. Subtract, divide by the cost of the action.",
  "3. **RRL > 1.00 → worth doing**. Compare actions: take the highest RRL.",
  "",
  "{{",
  "e.g. Fire: 1% chance of £200,000 damage. A £500 alarm lowers the probability to 0.5%. RRL = (2,000 − 1,000) ÷ 500 = **2** → worth doing.",
  "Training for £10,000 cuts a £40,000 risk from 30% to 10%: (12,000 − 4,000) ÷ 10,000 = **0.8** → not worth it.",
  "}}",
  "",
  "! RRL divides by the **cost of the action**, not by the damage. RRL below 1 means the action costs more than it saves."
 ],
 "why": "RRL compares what you gain (less exposure) with what you pay. At exactly 1, each pound spent saves one pound of exposure, so above 1 the action pays for itself."
},
{
 "topic": "7.5",
 "title": "PERT: expected time and standard deviation",
 "body": [
  "Three estimates per activity: **optimistic** (a), **most likely** (m), **pessimistic** (b).",
  "",
  "$$ t_e=\\frac{a+4m+b}{6}\\qquad s=\\frac{b-a}{6} $$",
  "",
  "For a chain of activities:",
  "",
  "$$ t_e(\\text{chain})=\\sum t_e\\qquad s(\\text{chain})=\\sqrt{\\sum s^2} $$",
  "",
  "Steps:",
  "1. Compute $t_e$ and $s$ for each activity.",
  "2. Add the $t_e$ values.",
  "3. **Square** each $s$, add, take the root.",
  "",
  "{{",
  "e.g. Slide chain A → B → C (days):",
  "",
  "| Task | a | m | b | t<sub>e</sub> | s |",
  "| A | 10 | 12 | 16 | 12.33 | 1 |",
  "| B | 8 | 10 | 14 | 10.33 | 1 |",
  "| C | 20 | 24 | 38 | 25.67 | 3 |",
  "| Chain | | | | **48.33** | **3.32** |",
  "",
  "$s=\\sqrt{1^2+1^2+3^2}=\\sqrt{11}=3.32$",
  "}}",
  "",
  "! Never add standard deviations (1 + 1 + 3 = 5 is a wrong option). One slide prints A as 12.66 and the total as 48.65; the formula gives 12.33 and **48.33**, and the next slide itself uses 48.33."
 ],
 "why": "Delays are usually longer than early finishes, so the pessimistic value lies far from the most likely one. Giving m the weight 4 keeps the estimate near the likely value but still moves it towards the risk."
},
{
 "topic": "7.6",
 "title": "Probability of meeting a target (z value)",
 "body": [
  "$$ z=\\frac{T-t_e}{s} $$",
  "",
  "$T$ = target; $t_e$, $s$ = values of the **chain**. $z$ says how many standard deviations the target is after (+) or before (−) the expected date.",
  "",
  "| z | % **not** meeting | % meeting |",
  "| −1.0 | 84.1 | 15.9 |",
  "| −0.5 | 69.1 | 30.9 |",
  "| 0 | 50.0 | 50.0 |",
  "| 0.5 | 30.9 | 69.1 |",
  "| 1.0 | 15.9 | 84.1 |",
  "| 1.1 | 13.6 | 86.4 |",
  "| 1.25 | 10.6 | 89.4 |",
  "| 1.5 | 6.7 | 93.3 |",
  "| 2.0 | 2.3 | 97.7 |",
  "| 3.0 | 0.1 | 99.9 |",
  "",
  "@@fig:normal",
  "",
  "Steps:",
  "1. $t_e$ and $s$ of the chain.",
  "2. $z$.",
  "3. Read the row. Check whether the question asks for **meeting** or **missing** the target.",
  "",
  "e.g. Target 52 days: z = (52 − 48.33) ÷ 3.32 = **1.11** → about 13% risk of missing, 87% chance of meeting it.",
  "",
  "! The slide's graph shows the probability of **NOT** meeting the target. The slide writes this z as **1.01**; its own numbers give 1.11. If the options contain only 1.01, choose it; if both are there, 1.11 is the correct calculation."
 ],
 "why": "Independent delays partly cancel each other: some activities finish early, others late. That is why the variances ($s^2$) are added and not the standard deviations, and why the chain varies less than you might fear."
},
{
 "topic": "7.7",
 "title": "Critical chain",
 "body": [
  "**Problem:** estimators add a safety zone; developers work to estimate + safety, so time is lost; early finishes are not used.",
  "**Answer:** ask for two estimates: **most likely** (50% chance of meeting it) and the **comfort zone** (extra time needed for a 95% chance). Schedule with most likely values, start activities on their **latest** start dates, and pool the safety in buffers.",
  "",
  "$$ \\text{buffer}=50\\%\\times\\sum(\\text{comfort zones of the chain}) $$",
  "",
  "@@fig:chain",
  "",
  "Steps:",
  "1. **Critical chain** = critical path that also takes **resource constraints** into account.",
  "2. **Project buffer** at the end of the critical chain.",
  "3. **Feeding buffer** where a subsidiary chain joins the critical chain. Parallel chains feeding in: take the longest.",
  "4. Execute: do not start a chain earlier than scheduled; once started, finish as soon as possible and hand over at once (**relay race** principle).",
  "",
  "{{",
  "e.g. Slide data (weeks); network as in Chapter 6:",
  "",
  "| Act. | Most likely | With comfort | Comfort zone |",
  "| A | 6 | 8 | 2 |",
  "| B | 4 | 5 | 1 |",
  "| C | 3 | 3 | 0 |",
  "| D | 4 | 5 | 1 |",
  "| E | 3 | 4 | 1 |",
  "| F | 10 | 15 | 5 |",
  "| G | 3 | 4 | 1 |",
  "| H | 2 | 2.5 | 0.5 |",
  "",
  "Critical chain F–G: buffer = 50% × (5 + 1) = **3 weeks** → 13 + 3 = 16 weeks. Feeding chain B–E: 50% × (1 + 1) = **1 week**. Chain A–C–H: 50% × 2.5 = **1.25 weeks**.",
  "}}",
  "",
  "| Buffer zone used | Action |",
  "| Green: first 33% | No action required |",
  "| Amber: next 33% | Plan is **formulated** |",
  "| Red: last 33% | Plan is **executed** |",
  "",
  "e.g. 1.5 of the 3 buffer weeks are used: 50% → **amber**: write the plan, do not run it yet.",
  "",
  "! Buffer = half of the **comfort zones**, not half of the durations. Critical chain starts tasks **late**; the classic plan starts them early."
 ],
 "why": "If every activity keeps its own safety, the safety is wasted: work expands to fill the time. One shared buffer can be smaller because not every activity will be late."
},
{
 "topic": "7.8",
 "title": "Which formula when, self-test",
 "body": [
  "| The question gives you | Use |",
  "| Damage and probability | RE = damage × probability |",
  "| Cost of an action, probability before and after | RRL |",
  "| Optimistic, most likely, pessimistic | $t_e$ and $s$ |",
  "| A target date with $t_e$ and $s$ | $z$, then the table |",
  "| 50% and 95% estimates, comfort zones | Critical chain buffer |",
  "",
  "{{",
  "**Self-test.** (a) a = 4, m = 7, b = 16: $t_e$, $s$? (b) A chain has $s$ values 3 and 4: $s$ of the chain? (c) $t_e$ = 40, $s$ = 5, target 45: chance of meeting it? (d) Damage £30,000, probability 0.2, cut to 0.05 for £1,500: RRL? (e) Comfort zones 4, 2, 2: project buffer?",
  "",
  "**Answers.** (a) (4 + 28 + 16) ÷ 6 = **8**; 12 ÷ 6 = **2**. (b) $\\sqrt{9+16}$ = **5**. (c) z = 1 → **84%**. (d) (6,000 − 1,500) ÷ 1,500 = **3**, do it. (e) 50% × 8 = **4**.",
  "}}",
  "",
  "! Read \"probability of **not** meeting\" twice: 16% and 84% are both offered as options."
 ]
},
{
 "topic": "8.1",
 "title": "Schedules and resource types",
 "body": [
  "| Schedule | Shows |",
  "| Activity schedule | Start and completion dates for each activity |",
  "| Resource schedule | Dates when resources are needed + level of resources |",
  "| Cost schedule | **Accumulative** expenditure |",
  "",
  "**Resources:** labour · equipment (e.g. workstations) · materials · space · services · **time** (elapsed time can often be reduced by adding staff) · **money** (used to buy the other resources).",
  "",
  "Allocation steps:",
  "1. Identify the resources needed for each activity → **resource requirement list**.",
  "2. Identify resource **types**: individuals inside a type are **interchangeable** (\"VB programmers\", not \"software developers\").",
  "3. Allocate types to activities and examine the **resource histogram**.",
  "",
  "e.g. Activity \"code module A\" needs 2 VB programmers for 10 days, 2 workstations and 1 room: labour, equipment, space.",
  "",
  "! \"Software developers\" is **too broad** to be a resource type, because its members cannot replace each other. Money is a secondary resource."
 ]
},
{
 "topic": "8.2",
 "title": "Resource histogram and smoothing",
 "body": [
  "@@fig:histo",
  "",
  "A **resource histogram** shows how many of one resource type are needed in each week. Peaks mean extra hiring; gaps mean idle staff who are still paid.",
  "",
  "**Why smooth:** specialists rarely work odd days to fill gaps; staff must learn the application; they are usually employed for a **continuous block of time**. So aim for a **constant number** of staff who are as fully employed as possible.",
  "",
  "Steps:",
  "1. Add the staff needed in each week.",
  "2. Compare with the number available.",
  "3. Move non-critical activities inside their **float** from peaks to gaps.",
  "4. If float is not enough, extend the project or add staff.",
  "",
  "{{",
  "e.g. Systems analysts, 3 available (slide histograms):",
  "",
  "| Week | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | Sum |",
  "| Before | 2 | 3 | 2 | **4** | 2 | **5** | 3 | – | 21 |",
  "| After | 2 | 2 | 3 | 3 | 3 | 2 | 3 | 3 | 21 |",
  "",
  "Work is the same (21 analyst-weeks), the peak falls from 5 to 3, and the project takes 8 weeks instead of 7. Usage of paid staff: before 21 ÷ (5 × 7) = **60%**; after 21 ÷ (3 × 8) = **87.5%**.",
  "}}",
  "",
  "! Smoothing does **not** change the total work. It may delay the end if float runs out."
 ],
 "why": "Moving an activity inside its float changes when people are needed but not how much work there is. Peaks fall and gaps fill, so the people you pay are busy for more of the time."
},
{
 "topic": "8.3",
 "title": "Resource clashes and priorities",
 "body": [
  "A clash = the same resource needed in more than one place at the same time.",
  "",
  "| Way to resolve | Effect |",
  "| Delay one activity using its **float** | No change to the end date |",
  "| Delay an activity until the other finishes with the resource | May put back project completion |",
  "| Move a resource from a **non-critical** activity | Uses up that activity's float |",
  "| Bring in additional resource | **Increases costs** |",
  "",
  "**Two ways of prioritizing:** *total float priority*: smallest float first. *Ordered list priority*: also considers duration, e.g. **Burman's priority list**:",
  "1. Shortest critical activities",
  "2. Other critical activities",
  "3. Shortest non-critical activities",
  "4. Non-critical activities with least float",
  "5. Non-critical activities",
  "",
  "{{",
  "e.g. Four activities want the one database expert:",
  "",
  "| Activity | Duration | Float |",
  "| P | 5 | 0 |",
  "| Q | 2 | 0 |",
  "| R | 1 | 6 |",
  "| S | 4 | 2 |",
  "",
  "Burman: Q (shortest critical), P (other critical), R (shortest non-critical), S. Total float: P and Q first (0), then S (2), then R (6).",
  "}}",
  "",
  "! In Burman's list a **short non-critical** activity comes before one with **less float**. In total float priority it is the other way round."
 ]
},
{
 "topic": "8.4",
 "title": "Critical path, usage and choosing individuals",
 "body": [
  "**Resource usage:** maximise % usage (reduce idle periods between tasks) · balance costs against early completion · allow for contingency.",
  "",
  "Resource scheduling can create new dependencies (recall critical chains). It is **best not to add them to the activity network**, because the network becomes messy and the constraint may disappear while the link remains. **Amend the dates on the schedule instead.**",
  "",
  "| Factor when choosing a person | Question |",
  "| Availability | Free at that time? |",
  "| Criticality | Critical task → more experienced person |",
  "| Risk | Riskiest tasks → most able staff |",
  "| Training | Can a junior learn on a non-critical task? |",
  "| Team building and motivation | Will they work well together? |",
  "",
  "How to choose:",
  "1. Critical or risky task → strongest available person.",
  "2. Non-critical task with float → a chance for training.",
  "",
  "e.g. Activity G (float 0) goes to Ann, 8 years' experience. Activity E (float 3 weeks) goes to Ben, 1 year: he can be 3 weeks late without harm.",
  "",
  "! \"Draw an extra arrow in the network\" is the **wrong** answer to a resource clash."
 ]
},
{
 "topic": "8.5",
 "title": "Cost schedule and balancing concerns",
 "body": [
  "**Costs include:** staff costs · overheads · usage charges. Two charts:",
  "",
  "| Chart | Shape |",
  "| Cost profile | Cost **per week**; goes up and down with staffing |",
  "| Cumulative cost | Total so far; only rises, S-shaped |",
  "",
  "Four plans must be balanced, and a change in one affects the others: **activity plan ↔ risk assessment ↔ resource allocation ↔ cost schedule**.",
  "",
  "Steps for a cost schedule:",
  "1. Weekly cost = staff × rate + overheads + usage charges.",
  "2. Add week by week for the cumulative figure.",
  "",
  "@@fig:costs",
  "",
  "e.g. Overheads £1,000 a week; staff £1,300 per person per week. Week 1: 2 staff = £3,600. Week 2: 3 staff = £4,900. Cumulative after week 2 = **£8,500**.",
  "",
  "! A falling line can only be the weekly cost profile. A **cumulative** line never falls."
 ]
},
{
 "topic": "9.1",
 "title": "The control cycle and reporting lines",
 "body": [
  "Loop: real world → data collection → **data** → data processing → **information** → making decisions/plans (with defined objectives and modelling) → **decisions** → implementation → **actions** → real world.",
  "",
  "**Reporting lines** go upwards: section staff (analysis/design, programming, quality control, user documentation) → **team leader** → **project manager** → **steering committee** → **client**. There is also a dotted, informal link from project manager to client.",
  "",
  "@@fig:report",
  "",
  "How to use the loop:",
  "1. Raw numbers collected → \"data\".",
  "2. Numbers turned into meaning → \"information\".",
  "3. Choice made → \"decision\"; work done to correct → \"action\".",
  "",
  "e.g. 4 team leaders each send one report a week to the project manager, who sends 1 summary a month to the steering committee.",
  "",
  "! The formal route to the client goes **through the steering committee**."
 ]
},
{
 "topic": "9.2",
 "title": "Checkpoints, partial completion, RAG",
 "body": [
  "**Checkpoints** are predetermined times when progress is checked.",
  "",
  "| Kind | Check takes place when… |",
  "| Event driven | a **particular event** has been achieved |",
  "| Time driven | a **pre-determined date** arrives |",
  "",
  "The **higher** the management level, generally the **longer** the gaps between checkpoints.",
  "",
  "Collect data about **achievements and costs**. Big problem: partial completions, the **99% completion syndrome** (a task stays \"almost finished\" for weeks). Solutions: control of **products, not activities**; subdivide into lots of sub-activities.",
  "",
  "| RAG | Slide wording |",
  "| Green | \"on target\" |",
  "| Amber | \"not on target but recoverable\" |",
  "| Red | \"not on target and recoverable **only with difficulty**\" |",
  "",
  "RAG steps:",
  "1. Identify key tasks.",
  "2. Break down into sub-tasks.",
  "3. Assess each sub-task as red, amber or green. The status of **critical** tasks matters most.",
  "",
  "e.g. \"Code and test module C\" over weeks 13–16 was G, A, A, R. In week 16 \"compilation\" and \"program documentation\" were red, so the summary is red.",
  "",
  "! Red is **not** \"impossible\". \"Every Monday\" = time driven; \"when the design is signed off\" = event driven."
 ]
},
{
 "topic": "9.3",
 "title": "Visualizing progress",
 "body": [
  "| Chart | Shows | Look for |",
  "| Gantt chart | Planned bars, shaded for completed work, with a **today** cursor | Shading left of the cursor = behind |",
  "| Slip chart | Gantt chart + a **line** joining the progress points | The more the line **bends**, the more the plan varies |",
  "| Timeline | Planned time across, **actual** time down | How the **forecast finish** has moved each week; a line that turns away = slipping |",
  "",
  "@@fig:slip",
  "",
  "How to choose:",
  "1. Snapshot now → Gantt or slip chart.",
  "2. History of changing forecasts → timeline.",
  "",
  "e.g. Today is the end of week 17. A bar shaded to the end of week 16 is 1 week behind; a bar shaded to the end of week 18 is 1 week ahead.",
  "",
  "! Only the **timeline** shows slippage **over the life** of the project. A very jagged slip line suggests rescheduling."
 ]
},
{
 "topic": "9.4",
 "title": "Cost monitoring and earned value analysis",
 "body": [
  "Time and cost must **both** be monitored: a late project can be **under** budget because staff were never deployed; an on-time project can be **over** budget because resources were added.",
  "",
  "| Term | Also called | Meaning |",
  "| PV planned value | BCWS | Budgeted cost of the work **scheduled** by now |",
  "| EV earned value | BCWP | Total of the PVs of the work **completed** by now |",
  "| AC actual cost | ACWP | What the completed work really cost |",
  "| BAC | | Budget at completion: total budget |",
  "| EAC | | Estimate at completion: updated estimate |",
  "",
  "$$ SV=EV-PV\\qquad SPI=\\frac{EV}{PV} $$",
  "$$ CV=EV-AC\\qquad CPI=\\frac{EV}{AC} $$",
  "$$ EAC=\\frac{BAC}{CPI} $$",
  "",
  "| Result | Meaning |",
  "| SV < 0 or SPI < 1 | **Behind** schedule |",
  "| SV > 0 or SPI > 1 | Ahead of schedule |",
  "| CV > 0 or CPI > 1 | **Within** budget |",
  "| CV < 0 or CPI < 1 | Over budget |",
  "",
  "**Accounting conventions** for unfinished work: **50/50** (half at the start, half on completion), also 0/100 or 75/25 · **milestone** · **units processed**. Values can be money or staff effort as a surrogate.",
  "",
  "Steps:",
  "1. PV: add the budgets of everything that should be done by today.",
  "2. EV: add the **budgets** (not real costs) of what is really done.",
  "3. AC: add the real costs.",
  "4. SV, CV first: the sign gives the answer. Then SPI, CPI, EAC.",
  "",
  "{{",
  "e.g. Slide: specify 5 days, code 8, test 6. At the beginning of day 20, everything but testing is complete. Specify really took 3 days, code 4.",
  "",
  "@@fig:eva",
  "",
  "PV = 5 + 8 + 6 = 19; EV = 5 + 8 = 13; AC = 3 + 4 = 7.",
  "SV = 13 − 19 = **−6**; SPI = 13 ÷ 19 = **0.68** → behind schedule.",
  "CV = 13 − 7 = **6**; CPI = 13 ÷ 7 = **1.86** → within budget.",
  "BAC = £19,000: EAC = 19,000 ÷ 1.86 = **£10,215**.",
  "}}",
  "",
  "**Time variance (TV)** = difference between when an EV **should** have been reached and when it **was**. e.g. £19,000 planned for 1 April, reached on 1 July → TV = **−3 months**.",
  "",
  "! Every formula **starts with EV**; minus or divided by PV = schedule, AC = cost. EAC divides by **CPI**, not SPI. With CPI unrounded, EAC = £10,231: choose the closest option."
 ],
 "why": "PV and EV both use the **budget**, so their difference shows only progress. EV and AC describe the same finished work, so their difference shows only cost. Comparing AC with PV mixes the two and proves nothing."
},
{
 "topic": "9.5",
 "title": "Which formula when, self-test",
 "body": [
  "| The question asks | Use |",
  "| Ahead or behind schedule? | SV or SPI |",
  "| Over or under budget? | CV or CPI |",
  "| New total cost? | EAC = BAC ÷ CPI |",
  "| How many months late? | TV |",
  "| Value of half-finished work? | 50/50 rule (or the convention given) |",
  "",
  "{{",
  "**Self-test.** Budget £100,000. Today £40,000 of work should be done; £30,000 is done; £36,000 has been spent. (a) SV, SPI? (b) CV, CPI? (c) EAC? (d) Two tasks of £8,000: one finished, one started. EV with 50/50? With 0/100?",
  "",
  "**Answers.** (a) **−£10,000**, **0.75**: behind. (b) **−£6,000**, **0.83**: over budget. (c) 100,000 ÷ 0.8333 = **£120,000**. (d) 8,000 + 4,000 = **£12,000**; with 0/100 **£8,000**.",
  "}}",
  "",
  "! \"Under-spent\" does not mean good: check EV. Spending £36,000 against a plan of £40,000 looks cheap, but only £30,000 of work was earned."
 ]
},
{
 "topic": "9.6",
 "title": "Prioritizing monitoring and getting back on track",
 "body": [
  "**Monitor most closely:** critical path activities · activities with **no free float** · activities with less than a specified float · high risk activities · activities using **critical resources**.",
  "",
  "Getting back on track:",
  "1. **Renegotiate the deadline.** If not possible then",
  "2. try to **shorten the critical path**: work overtime · re-allocate staff from less pressing work · buy in more staff.",
  "3. **Reconsider activity dependencies**: overlap activities so one does not have to wait for the completion of another · split activities.",
  "",
  "e.g. The project is 2 weeks late. H has 2 weeks of float and G is critical. Move a trainer from H to G. Adding people to H gives **0** weeks.",
  "",
  "! Speeding up a **non-critical** activity does not shorten the project."
 ]
},
{
 "topic": "9.7",
 "title": "Exception planning and change control",
 "body": [
  "Some changes affect **users** or the **business case**: changes to delivery date, scope or cost. Then an **exception report** is needed.",
  "",
  "1. Project manager writes an **exception report** for sponsors: explains problems, sets out options.",
  "2. **Sponsor** selects an option (or identifies another).",
  "3. Project manager produces an **exception plan** implementing it.",
  "4. Sponsors / Project Board review and accept or reject the plan.",
  "",
  "**Change control process:**",
  "1. Users perceive the need for a change.",
  "2. **User management** decides it is valid and worthwhile, passes it to development management.",
  "3. A developer assesses practicality and cost.",
  "4. Development management reports the cost; **user management decides** whether to go ahead.",
  "5. Developers are authorized to **copy** the components to be modified.",
  "6. Copies modified, tested; test version may go to users for acceptance testing.",
  "7. Users satisfied → operational release authorized; **master** configuration items updated.",
  "",
  "**Configuration librarian:** identifies items subject to change control · manages the central repository of master copies · administers change procedures · maintains access records.",
  "",
  "e.g. A user wants a new report. The developer estimates 5 days and £2,000. User management compares this with the benefit and says yes or no.",
  "",
  "! **User** management gives the go-ahead, not the developer and not the librarian. Exception **report** = problem + options (first); exception **plan** = chosen option (second)."
 ]
},
{
 "topic": "10.1",
 "title": "ISO 12207: acquisition and supply",
 "body": [
  "ISO 12207 identifies **five processes**: **acquisition · supply · operation · maintenance · development**.",
  "",
  "| Acquirer's steps | Supplier's steps |",
  "| Initiation | Initiation (after the request for proposal) |",
  "| Request for proposal (RFP) | Preparation of a response |",
  "| Contract preparation and update | Contract |",
  "| Monitor supplier | Planning; execution and control; review and evaluation |",
  "| Accept completed contract | Delivery and completion |",
  "",
  "How to answer:",
  "1. Who acts, customer or supplier?",
  "2. Go to that column; the steps mirror each other.",
  "",
  "e.g. A college sends an RFP to 4 firms (acquisition); each firm writes a proposal within 30 days (supply: preparation of a response).",
  "",
  "! \"Testing\" and \"design\" are not among the five processes; they are inside *development*."
 ]
},
{
 "topic": "10.2",
 "title": "What can be bought; three contract types",
 "body": [
  "**Resources can be:** services (e.g. temporary staff on short-term contracts), or a completed software package. A contractor may also **operate** the system for the customer.",
  "",
  "| Kind of software | Meaning |",
  "| Bespoke | Created specially for the customer |",
  "| Off-the-shelf | Bought \"as is\" |",
  "| COTS (customized off-the-shelf) | A core system **customized** to meet the needs of a particular customer |",
  "",
  "{{",
  "| Contract | Advantages to customer | Disadvantages |",
  "| **Fixed price** | Known expenditure; supplier motivated to be cost-effective | Supplier raises price for contingencies; hard to modify requirements; changes cost more; **threat to quality** |",
  "| **Time and materials** | Easy to change requirements; lack of price pressure can help quality | **Customer** absorbs the risk; no incentive for supplier to be cost-effective |",
  "| **Fixed price per delivered unit** | Customer understands the price; pricing schedules can be compared; supplier incentive to be cost-effective | Size is hard to measure (may need an independent FP counter); how to charge **changed** requirements? |",
  "}}",
  "",
  "How to choose:",
  "1. Requirements clear and stable → **fixed price**.",
  "2. Requirements vague or changing → **time and materials**.",
  "3. Size uncertain, work countable → **per unit**.",
  "",
  "e.g. A job is quoted at £50,000 fixed. The real cost is £65,000: the **supplier** loses £15,000. Under time and materials the **customer** pays £65,000.",
  "",
  "! Fixed price: the **supplier** carries the estimating risk. Time and materials: the **customer** does. \"COTS\" here means **customized** off-the-shelf."
 ],
 "why": "Whoever carries the risk wants to be paid for it. With a fixed price the supplier adds a margin for surprises. With time and materials the customer pays only for real hours, but pays for the surprises too."
},
{
 "topic": "10.3",
 "title": "Fixed price per unit: the calculation",
 "body": [
  "@@fig:bands",
  "",
  "{{",
  "| FP count | Design | Implementation | Total per FP (US&#36;) |",
  "| To 2,000 | 242 | 725 | **967** |",
  "| 2,001–2,500 | 255 | 764 | **1,019** |",
  "| 2,501–3,000 | 265 | 793 | **1,058** |",
  "| 3,001–3,500 | 274 | 820 | **1,094** |",
  "| 3,501–4,000 | 284 | 850 | **1,134** |",
  "}}",
  "",
  "Steps:",
  "1. Split the size into bands, like income tax: first 2,000, next 500, next 500…",
  "2. Multiply each part by the price of **its own** band.",
  "3. Add.",
  "",
  "{{",
  "e.g. 2,600 FP = 2,000 + 500 + 100.",
  "2,000 × 967 + 500 × 1,019 + 100 × 1,058 = 1,934,000 + 509,500 + 105,800 = **2,549,300**.",
  "Second example, 3,200 FP = 2,000 + 500 + 500 + 200: 1,934,000 + 509,500 + 529,000 + 218,800 = **3,191,300**.",
  "}}",
  "",
  "! Wrong option: 2,600 × 1,058 = 2,750,800. The high price applies only to the units **inside** the band. The price per FP goes **up** with size."
 ]
},
{
 "topic": "10.4",
 "title": "Tendering types",
 "body": [
  "| Type | Who can bid | Typical use |",
  "| Open | **Any** supplier in response to the invitation; all tenders evaluated in the **same way** | Government bodies, required by law (EU, WTO) |",
  "| Restricted | Only those **specifically invited**; can reduce the suppliers considered at any stage | Known list of capable suppliers |",
  "| Negotiated | Negotiate with **one** supplier | Extensions to software already supplied |",
  "",
  "How to answer:",
  "1. Anybody may bid → **open**.",
  "2. Only invited suppliers → **restricted**.",
  "3. One supplier → **negotiated**.",
  "",
  "e.g. A ministry publishes a call and gets 23 bids: open. A firm invites 5 suppliers: restricted. The firm that wrote version 1 is asked for version 2: negotiated.",
  "",
  "! Restricted still means **competition** between several bidders. Negotiated does not."
 ]
},
{
 "topic": "10.5",
 "title": "Contract placement and evaluating proposals",
 "body": [
  "**Stages:** requirements analysis → evaluation (plan) → invitation to tender → evaluation of proposals.",
  "",
  "**Requirements document sections:** introduction · existing system and current environment · future strategy or plans · system requirements (**mandatory / desirable**) · deadlines · additional information required from bidders. Requirements include functions with inputs and outputs, standards, compatible applications and quality requirements (e.g. response times).",
  "",
  "**Value for money (VFM)** is assessed for each **desirable** feature. This is better than simply accepting the lowest bid.",
  "",
  "$$ \\text{value}=\\text{saving per month}\\times 12\\times\\text{years of use} $$",
  "",
  "Steps:",
  "1. Mandatory requirement missing → reject the proposal.",
  "2. Desirable feature: compute the value over the life of the system.",
  "3. Value > cost → worth paying for.",
  "",
  "e.g. A feeder file saves 4 hours a month at £20 an hour for 4 years: 4 × 20 × 12 × 4 = **£3,840**. The feature costs £1,000, so **yes**, worth it.",
  "",
  "**Ways to evaluate:** reading proposals · interviews · demonstrations · site visits · practical tests.",
  "",
  "! Compare costs over the **whole lifetime** of the system, not only acquisition cost. The evaluation plan is made **before** the invitation goes out."
 ]
},
{
 "topic": "10.6",
 "title": "Invitation to tender and memorandum of agreement",
 "body": [
  "@@fig:contract",
  "",
  "**ITT:** the **bidder makes an offer** in response to the ITT; **acceptance of the offer creates a contract**. Difficulty: different technical solutions to the same problem are hard to compare.",
  "",
  "**Memoranda of agreement (MoA)** solve it:",
  "1. Customer asks for **technical proposals** (a fee may be paid for them).",
  "2. Proposals are examined and discussed.",
  "3. The agreed technical solution is written in the MoA.",
  "4. Tenders are requested, based on the MoA.",
  "5. Tenders are now judged on **price**.",
  "",
  "e.g. 3 firms offer 3 different designs. After the MoA all three quote for the same design: £90,000, £84,000 and £97,000. The £84,000 bid wins.",
  "",
  "! The ITT is **not** the offer. ITT → bid = offer → acceptance = contract."
 ]
},
{
 "topic": "10.7",
 "title": "Contract terms, management and acceptance",
 "body": [
  "| Checklist item | Question it answers |",
  "| Definitions | What do words such as \"supplier\", \"user\", \"application\" mean precisely? |",
  "| Form of agreement | Sale, lease or licence? Can the licence be transferred? |",
  "| Goods and services | What exactly is supplied (specification)? |",
  "| Ownership of software | Who can sell it? Who keeps the copyright? \"Exclusive use\"? |",
  "| Environment | Who prepares the site, e.g. electricity supply? |",
  "| Customer commitments | Providing access, supplying information |",
  "| Timetable, payment arrangements | When? Payments tied to completion of tasks |",
  "| Standards; project and quality management | Which rules apply? |",
  "",
  "**Escrow:** if the supplier keeps the source code and goes out of business, the customer is stuck. So a copy of the code is deposited with an independent **escrow service**.",
  "",
  "**Managing the contract:** progress reporting · decision points (can be linked to payment) · quality reviews · variations (how changes to requirements are dealt with) · acceptance criteria.",
  "",
  "How to answer:",
  "1. Find the thing in dispute (code, site, money, words).",
  "2. Match it to the row.",
  "",
  "e.g. Contract of £100,000: 30% at design sign-off, 50% at delivery, 20% (£20,000) only after **acceptance testing** is passed. Part or all of the payment should depend on it.",
  "",
  "! Acceptance testing is the **customer's** action. A contract places obligations on the customer **as well as** the supplier."
 ]
},
{
 "topic": "11.1",
 "title": "Taylor, Hawthorne, Theory X and Y",
 "body": [
  "**Frederick Taylor**, \"the father of **scientific management**\": select the best people for the job; instruct them in the best methods; give **financial incentives** as piece work. One problem: **group norms** (the group sets an informal limit on output).",
  "",
  "**Hawthorne effect** (1920s, Western Electric, Chicago): simply **showing an interest in a group** increased productivity.",
  "",
  "| Theory X | Theory Y |",
  "| There is a need for **coercion, direction and control** of people at work | Work is **as natural as rest or play** |",
  "",
  "How to answer:",
  "1. Money per piece, best method → Taylor.",
  "2. Output rises because people are observed or noticed → Hawthorne.",
  "3. The manager's *belief* about people → X (distrust) or Y (trust).",
  "",
  "e.g. Lights are changed for 20 workers and output rises; lights are changed back and it rises **again**: Hawthorne. A manager checks each login 5 times a day: Theory X.",
  "",
  "! X and Y are the **manager's assumptions**, not two types of worker."
 ]
},
{
 "topic": "11.2",
 "title": "Selecting the best people",
 "body": [
  "| | Right qualifications | Can do the job |",
  "| Eligible | Yes | Not necessarily |",
  "| Suitable | Not necessarily | **Yes** |",
  "",
  "**Belbin:** the danger is to employ someone eligible but not suitable. The best situation is someone **suitable but not eligible**: likely to be cheaper and to stay in the job.",
  "",
  "**Are good developers born?** 1968 study: difference of **1:25** in time taken by programmers. **Experience** is a better guide than maths skills. Later surveys found no significant social differences between IT workers and others.",
  "",
  "Selection process:",
  "1. Create a **job specification** (types of task to be carried out).",
  "2. Create a **job holder profile** (characteristics of the person).",
  "3. Obtain applicants (right media, elicit CVs).",
  "4. Select potential candidates **from CVs**.",
  "5. Further selection including interview, aptitude tests, work portfolios; map these to the job holder profile.",
  "6. Other procedures: references, medicals.",
  "",
  "**Induction** should be carefully planned: good induction makes the recruit productive more quickly. Review progress frequently, give feedback, identify training.",
  "",
  "e.g. Candidate P: degree and 3 certificates but cannot debug a 50-line program → eligible, not suitable. Candidate Q: no degree, 4 years of working code → suitable, not eligible: Belbin prefers Q.",
  "",
  "! Job **specification** = tasks. Job **holder profile** = person."
 ]
},
{
 "topic": "11.3",
 "title": "Motivation: Maslow, Herzberg, Vroom",
 "body": [
  "@@fig:maslow",
  "",
  "**Maslow, hierarchy of needs:** as lower needs are fulfilled, higher ones emerge. Lowest: food, shelter. Highest: **self-actualization**. Motivations vary from individual to individual.",
  "",
  "| Herzberg's factors | Effect | Examples |",
  "| **Hygiene** (maintenance) | Make you **dissatisfied** if not right | Pay, working conditions |",
  "| **Motivators** | Make you feel the job is **worthwhile** | A sense of achievement |",
  "",
  "| Vroom's influence | Belief |",
  "| Expectancy | Working harder leads to **better performance** |",
  "| Instrumentality | Better performance will be **rewarded** |",
  "| Perceived value | The reward is worth having |",
  "",
  "@@fig:vroom",
  "",
  "How to answer a Vroom question:",
  "1. Effort → performance link broken? Expectancy.",
  "2. Performance → reward link broken? Instrumentality.",
  "3. Reward exists but nobody wants it? Perceived value.",
  "",
  "e.g. A bonus of £500 is promised. \"However hard I work, this tool keeps crashing\": low **expectancy**. \"They promised it last year and paid 0\": low **instrumentality**. \"I'd rather have 2 days off\": low **perceived value**.",
  "",
  "! In Herzberg, **pay is a hygiene factor**. Fixing it removes dissatisfaction but does not motivate. In Vroom, all three must be high: one at zero kills motivation."
 ],
 "why": "Herzberg separates two scales. Bad pay makes people unhappy, but good pay only brings them to neutral. To make them **want** to do the work, the work itself has to give a sense of achievement."
},
{
 "topic": "11.4",
 "title": "Job characteristics and job design",
 "body": [
  "**Oldham–Hackman:** three characteristics make a job more **meaningful**; two more contribute to **satisfaction**.",
  "",
  "| Characteristic | Plain meaning |",
  "| Skill variety | Uses several different skills |",
  "| Task identity | You see a whole piece of work as yours |",
  "| Task significance | It matters to other people |",
  "| *Autonomy* | You decide how to do it |",
  "| *Feedback* | You learn how well you did |",
  "",
  "**To improve satisfaction:** set specific goals; provide feedback on progress towards them; consider **job redesign**.",
  "",
  "| Redesign | Meaning |",
  "| Job enlargement | **More tasks** of a similar level (wider) |",
  "| Job enrichment | **More responsibility**, e.g. planning own work (deeper) |",
  "",
  "How to answer:",
  "1. New duties at the same level → enlargement.",
  "2. New decisions or control → enrichment.",
  "",
  "e.g. A tester who ran 20 scripts a day now also writes user guides: enlargement. She now decides which tests to run and signs off the release: enrichment.",
  "",
  "! The three \"meaningful\" ones are variety, identity, significance. Autonomy and feedback are the \"two other factors\"."
 ]
},
{
 "topic": "11.5",
 "title": "Stress, health and safety",
 "body": [
  "A 1960 US study: people under 45 working more than **48 hours** a week had **twice** the risk of death from coronary heart disease. XP practice: maximum **40-hour** week. Yourdon quotes a manager expecting at least 60 hours.",
  "",
  "**Good project management reduces stress:** reasonable estimates of effort; good control so fewer unexpected crises; clear expectations.",
  "",
  "| Term | Meaning |",
  "| Role **ambiguity** | You do not know what is expected of you |",
  "| Role **conflict** | You are torn between conflicting responsibilities |",
  "",
  "**Health and safety:** UK law: organizations employing **over 5 staff** should have a **written safety policy**. Safety should be embedded in project management. Top management must be committed; delegation of responsibilities clear; job descriptions include them and holders understand and accept them; a designated **safety officer**; staff consulted; an adequate budget.",
  "",
  "How to answer:",
  "1. \"Nobody told me what to do\" → ambiguity.",
  "2. \"Two bosses want different things\" → conflict.",
  "",
  "e.g. Lan works 50% for project A and 50% for B; both want her on Monday: role **conflict**.",
  "",
  "! Bullying tactics are \"a symptom of **incompetent project management**\", not a motivation technique."
 ]
},
{
 "topic": "11.6",
 "title": "Ethical and professional concerns",
 "body": [
  "**Ethics** = the moral obligation to respect the rights and interests of others; it **goes beyond strictly legal responsibilities**.",
  "",
  "Three groups of responsibilities: those **everyone** has · those people **in organizations** have · those relating to your **profession** or calling.",
  "",
  "**Limits argued for organizational ethics:** *stockholder theory* (**Milton Friedman**): an employee's duty is to the **owners** of the business above all others, although legal requirements must be met. *Competitive relationships*: competition may harm rivals' owners or employees.",
  "",
  "**Professional ethics:** experts know things the public does not, so they have a duty to **warn lay people of the risks**. Many professions have codes of conduct.",
  "",
  "**Slide exercise: objections to the stockholder model.** Other groups (staff, customers, community) are affected too; the law lags behind new technology; short-term profit can destroy long-term trust; owners themselves may have ethical wishes.",
  "",
  "How to answer:",
  "1. \"Legal but harmful\" → an ethics question.",
  "2. Special knowledge involved → professional ethics.",
  "",
  "e.g. A developer knows that 1 in 100 medical readings is wrong and the client has not noticed. Warning the client is a **professional** duty, even if no law demands it.",
  "",
  "! Ethics is not the same as law. Friedman's theory still requires legal behaviour."
 ]
},
{
 "topic": "12.1",
 "title": "Becoming a team: Tuckman and Jensen",
 "body": [
  "| Stage | What you see |",
  "| 1 Forming | People get to know each other and the rules |",
  "| 2 Storming | Conflicts about leadership and methods |",
  "| 3 Norming | Conflicts settle; group norms and identity appear |",
  "| 4 Performing | Energy goes into the task |",
  "| 5 Adjourning | The group disbands |",
  "",
  "@@fig:tuckman",
  "",
  "How to answer:",
  "1. Polite and unsure → forming; arguing → storming.",
  "2. Agreeing rules → norming; producing → performing.",
  "3. Leaving → adjourning.",
  "",
  "e.g. In week 3 six people argue about whose coding standard to use: **storming**. In week 5 they all follow one standard: **norming**.",
  "",
  "! Order matters: storming comes **before** norming. There are **five** stages; a list that ends at performing is incomplete."
 ]
},
{
 "topic": "12.2",
 "title": "Belbin's team roles",
 "body": [
  "Belbin (Hendon Management Centre) put the \"best\" people together in \"**Apollo**\" teams: they almost invariably did **badly**. A successful team needs a **balance** of skills and management roles.",
  "",
  "| Role | Slide clue |",
  "| Co-ordinator | Good at chairing meetings |",
  "| Plant | An **idea generator** |",
  "| Monitor-evaluator | Good at **evaluating** ideas |",
  "| Shaper | Helps **direct** the team's efforts |",
  "| Team worker | Creates a good working environment |",
  "| Resource investigator | Adept at **finding resources**, including information |",
  "| Completer-finisher | Concerned with getting tasks **completed** |",
  "| Implementer | Good team player, willing to undertake **less attractive tasks** |",
  "| Specialist | The \"techie\" who likes knowledge **for its own sake** |",
  "",
  "How to answer:",
  "1. Underline the verb: *invents, judges, directs, chairs, finds, finishes, comforts*.",
  "2. Match it to the bold clue.",
  "",
  "e.g. A team of 6 \"plants\" produces 30 ideas and 0 finished features. It lacks a monitor-evaluator and a completer-finisher.",
  "",
  "! Plant **creates** ideas; monitor-evaluator **judges** them. Co-ordinator chairs; shaper drives. Completer-finisher finishes; implementer does the dull work."
 ],
 "why": "A team of people with the same strength repeats that strength and shares its gaps. Ideas need to be judged, organized and finished, and these are different talents."
},
{
 "topic": "12.3",
 "title": "Group tasks, loafing, barriers, Delphi",
 "body": [
  "| Task type | Rule | Example |",
  "| Additive | Efforts are **summed** | Clearing snow |",
  "| Compensatory | Judgements are pooled; errors of some are compensated by others | Averaging estimates |",
  "| Disjunctive | Only **one correct answer**: someone must find it and persuade the others | Finding a bug |",
  "| Conjunctive | Finished only when **all components** are completed | Modules of one system |",
  "",
  "**Social loafing:** some participants \"coast\" and let others work. Counter-measures: make individual contributions **identifiable**; consciously involve group members (a \"loafer\" may just be shy); **reward team players**.",
  "",
  "**Barriers to good decisions:** inter-personal conflicts; group norms; **risky shift**: people in groups are **more likely to make risky decisions** than they would as individuals.",
  "",
  "**Delphi approach** avoids dominant personalities:",
  "1. Enlist co-operation of experts.",
  "2. Moderator presents the problem.",
  "3. Experts send recommendations **to the moderator**.",
  "4. Recommendations are collated and circulated to all experts.",
  "5. Experts comment and modify their own.",
  "6. Consensus → stop; otherwise back to 4.",
  "",
  "@@fig:delphi",
  "",
  "e.g. Three experts estimate 20, 30 and 70 days. After seeing the list, round 2 gives 28, 32 and 36: near consensus. Pooling the first round (average 40) would be a compensatory task.",
  "",
  "! In Delphi the experts do **not** meet face to face. Planning poker does the opposite: open discussion."
 ]
},
{
 "topic": "12.4",
 "title": "Team heedfulness",
 "body": [
  "**Heedfulness**: members are aware of the activities of others that contribute to overall group success: a \"collective mind\".",
  "",
  "| Attempt | Idea |",
  "| **Egoless programming** (Gerry Weinberg) | Programmers read each other's code; software is **communal**, not personal |",
  "| **Chief programmer teams** (Fred Brooks) | Keep design consistency: one chief defines, designs, writes and tests; helped by co-pilot, editor, program clerk, tester. Problem: **finding** such people |",
  "| **XP** | Shorter communication paths: self-documenting code, refactoring, tests before code, pair programming (from the co-pilot idea) |",
  "| **Scrum** | Sprints of one to four weeks; daily stand-up of about **15 minutes** |",
  "",
  "**Scrum versus XP:** in Scrum, requirements are **frozen during a sprint**; they are prioritized in the planning meeting at the start and may change in the review at the end.",
  "",
  "How to answer:",
  "1. Shared code, no ego → Weinberg. One star with support → Brooks.",
  "2. Short daily meeting, frozen requirements → Scrum.",
  "",
  "e.g. A 5-person team: 1 designs and codes the core, 1 co-pilot, 1 editor, 1 program clerk, 1 tester = chief programmer team.",
  "",
  "! Names are often swapped: **Weinberg** = egoless; **Brooks** = chief programmer."
 ]
},
{
 "topic": "12.5",
 "title": "Co-ordination of dependencies",
 "body": [
  "| Dependency | Meaning | Example |",
  "| Shared resources | Several projects need the same scarce people | 1 database expert, 3 projects |",
  "| Producer–customer (\"**right time**\") | An activity depends on a product being delivered first | Coding waits for the design |",
  "| Task–subtask | A task needs a **sequence** of subtasks | Release = build, test, install |",
  "| Accessibility (\"**right place**\") | Things must be moved to where they are needed | Deliver 40 PCs to 5 offices |",
  "| Usability (\"**right thing**\") | Fitness for purpose | Meets business requirements |",
  "| Fit | System components **work together** | Two modules share an interface |",
  "",
  "How to answer:",
  "1. *When?* → producer–customer. *Where?* → accessibility.",
  "2. *Is it useful?* → usability. *Do parts match?* → fit.",
  "3. *Who else needs it?* → shared resources.",
  "",
  "e.g. The API is delivered on day 12, but the app team needs it on day 10: a producer–customer problem of 2 days.",
  "",
  "! Usability here is **broader** than user-interface design."
 ]
},
{
 "topic": "12.6",
 "title": "Virtual projects",
 "body": [
  "**Why:** an IBM report says developers need **100 sq ft** of floor space, **30 sq ft** of work surface and dividers at least **6 ft** high. DeMarco and Lister found clear statistical links between **noise and coding error rates**. One answer: send the developers home.",
  "",
  "| Advantages | Challenges |",
  "| Lower costs: staff from developing countries, short-term contracts, fewer overheads | Requirements carefully specified; procedures formally documented |",
  "| Specialist staff for specific jobs | Co-ordination can be difficult; possible **lack of trust** |",
  "| Home workers can be more productive: fewer distractions | Payment: **piece-rates or fixed price** rather than day-rates |",
  "| Time zones: overnight system testing | Time zones: communication problems; rigorous quality assessment needed |",
  "",
  "How to answer:",
  "1. Cost, focus, specialists → advantage. Trust, co-ordination, documents → challenge.",
  "2. Time zones are on **both** sides: overnight testing = advantage; meetings = challenge.",
  "",
  "e.g. Code finished at 18:00 in London is tested in Ho Chi Minh City (7 hours ahead in winter) and results are ready before 09:00 London time.",
  "",
  "! Day-rates are the **wrong** payment method for dispersed workers."
 ]
},
{
 "topic": "12.7",
 "title": "Communication genres and plans",
 "body": [
  "| | Same place | Different place |",
  "| Same time | Meetings, interviews | Telephone, instant messaging |",
  "| Different times | Notice boards, pigeon-holes | Email, voicemail, documents |",
  "",
  "| Project stage | Favours | Why |",
  "| Early | **Same time / same place** | Build trust, establish context, make global decisions |",
  "| Intermediate | **Same time / different place** | Parallel detailed design; clarify interfaces |",
  "| Implementation | **Different time / different place** | Design clear; small amounts of operational data |",
  "",
  "Regular face-to-face co-ordination meetings are the \"**heartbeat**\" of the project. Large, complex information → documents. Unfamiliar context → two-way communication. Personally sensitive → **face-to-face**.",
  "",
  "**Communication plan**, content for each event or channel: **what · who/target · purpose · when/frequency · type/method · responsibility**.",
  "",
  "Creating the plan:",
  "1. Identify the major stakeholders.",
  "2. Create a plan for the project.",
  "3. Identify stakeholder and communication needs for each stage.",
  "4. Document them in the communication plan.",
  "",
  "{{",
  "e.g. One row of a plan: *What*: progress meeting. *Who*: 4 team leaders. *Purpose*: check milestones. *When*: every Monday, 30 minutes. *Method*: video call. *Responsibility*: project manager.",
  "}}",
  "",
  "! Instant messaging is **same time**; email is **different time**."
 ]
},
{
 "topic": "12.8",
 "title": "Leadership: power and style",
 "body": [
  "| **Position power** | Based on |",
  "| Coercive | Ability to threaten **punishment** |",
  "| Connection | Access to those who **do have power** |",
  "| Legitimate | A person's **title**, special status |",
  "| Reward | Ability to **reward** those who comply |",
  "",
  "| **Personal power** | Based on |",
  "| Expert | Can carry out **specialist tasks** in demand |",
  "| Information | Has access to **needed information** |",
  "| Referent | Personal attractiveness or **charisma** |",
  "",
  "{{",
  "**Styles** on two axes: who decides (autocrat / democrat) and how closely implementation is supervised (directive / permissive).",
  "",
  "| | Autocrat | Democrat |",
  "| Directive | Decides alone; close supervision | Decides with the team; close supervision |",
  "| Permissive | Decides alone; team chooses how | Decides with the team; team chooses how |",
  "}}",
  "",
  "**Task orientation** = focus on the work in hand. **People orientation** = focus on relationships. Uncertain job or inexperienced staff → they welcome **task-oriented** supervision. Uncertainty reduced → people orientation more important.",
  "",
  "How to answer:",
  "1. Does the power come from the *job* (position) or the *person* (personal)?",
  "2. For style: who decides? then who controls the doing?",
  "",
  "e.g. 3 new graduates start on an unknown system: be task oriented. After 6 months, move to people orientation.",
  "",
  "! **Connection** and **information** are the confusing pair: connection = position power; information = personal power. Risk: as uncertainty falls, managers have time and start **interfering**."
 ]
},
{
 "topic": "13.1",
 "title": "Why quality matters; quality specifications",
 "body": [
  "Reasons: increasing **criticality** of software; **intangibility** of software; project control: errors **accumulate** with each stage, become **more expensive** to remove the later they are found, and the removal process is difficult to control.",
  "",
  "| Part of a quality specification | Meaning |",
  "| Definition / description | What the quality is |",
  "| Scale | The unit of measurement |",
  "| Test | Practical test of the extent of the quality |",
  "| Minimally acceptable | Lowest value, if compensated by higher quality elsewhere |",
  "| Target range | Desirable value |",
  "| Now | Value that currently applies |",
  "",
  "How to write one:",
  "1. Name the quality, choose a scale, say how to test it.",
  "2. Give the three values: minimum, target, now.",
  "",
  "{{",
  "e.g. *Definition*: speed of the search page. *Scale*: seconds. *Test*: time 50 searches with 100 users logged in. *Minimally acceptable*: 8 s. *Target range*: 2–5 s. *Now*: 12 s.",
  "}}",
  "",
  "! \"Scale\" is the **unit**, not the value. A worst value below \"minimally acceptable\" is rejected whatever the other qualities."
 ]
},
{
 "topic": "13.2",
 "title": "ISO 9126: six qualities and sub-characteristics",
 "body": [
  "| Quality | Question | Sub-characteristics |",
  "| Functionality | Does it satisfy user needs? | Suitability, accuracy, **interoperability**, compliance, **security** |",
  "| Reliability | Can it maintain its level of performance? | **Maturity**, fault-tolerance, **recoverability**, compliance |",
  "| Usability | How easy is it to use? | Understandability, learnability, operability, attractiveness, compliance |",
  "| Efficiency | Physical resources used during execution | Time behaviour, resource utilization, compliance |",
  "| Maintainability | Effort needed to make changes | Analysability, changeability, **stability**, testability, conformance |",
  "| Portability | How easily can it be moved to a new environment? | Adaptability, installability, **co-existence**, **replaceability**, conformance |",
  "",
  "**Chain:** process quality → **internal** quality attributes (seen by developers) → **external** (apparent to the user) → **quality in use**. Arrows mean \"influences\"; backwards \"depends on\".",
  "",
  "**Quality in use:** effectiveness · productivity · safety · satisfaction. \"Users\" include those who **maintain** the software.",
  "",
  "**Types of assessment:** during development (developers) · during acquisition (customers compare products) · independent evaluation (for a community of users).",
  "",
  "How to answer:",
  "1. Find the sub-characteristic word in the scenario.",
  "2. Read the quality at the start of its row.",
  "",
  "e.g. After a crash the data is restored in 3 minutes: **recoverability → reliability**. The program shares a server with 2 other products: **co-existence → portability**. A change in one module breaks nothing else: **stability → maintainability**.",
  "",
  "! **Security is functionality**, recoverability is **reliability**. **Interoperability** (exchange with other components) is functionality; **co-existence** (live side by side) is portability. Replaceability means **upwards** compatibility only. \"Stability\" is not reliability."
 ]
},
{
 "topic": "13.3",
 "title": "Using ISO 9126: ratings and weighted scores",
 "body": [
  "1. Judge the **importance** of each quality (safety critical → reliability; real-time → efficiency).",
  "2. Select external measurements (mean time between failures; response time).",
  "3. Map each measurement to a **rating** (development) or a **score** (choosing software).",
  "4. Identify **internal** measurements in intermediate products (e.g. estimated execution time at design stage).",
  "5. For selection: multiply score by importance (1–5), add, choose the **highest** total.",
  "",
  "| Response (secs) | Rating |",
  "| <2 | Exceeds requirement |",
  "| 2–5 | Target range |",
  "| 6–10 | Minimally acceptable |",
  "| >10 | Unacceptable |",
  "",
  "{{",
  "Scores for selection: <2 s = 5 · 2–3 = 4 · 4–5 = 3 · 6–7 = 2 · 8–9 = 1 · >9 = 0.",
  "",
  "e.g. Slide comparison:",
  "",
  "| Quality | Importance | A: score → weighted | B: score → weighted |",
  "| Usability | 3 | 1 → 3 | 3 → 9 |",
  "| Efficiency | 4 | 2 → 8 | 2 → 8 |",
  "| Maintainability | 2 | 3 → 6 | 1 → 2 |",
  "| Total | | **17** | **19** |",
  "",
  "Choose **B**.",
  "}}",
  "",
  "! Unweighted, A and B tie at 6 : 6. Importance decides. A 7-second response is \"minimally acceptable\" as a rating and **2** as a score."
 ]
},
{
 "topic": "13.4",
 "title": "Building quality in: process requirements",
 "body": [
  "Quality attributes tend to be measurable only **afterwards**, so we examine the **process** beforehand. The production process is a network of sub-processes: the output of one is the input to the next, and errors can enter at any stage.",
  "",
  "| Define for each activity | Slide example |",
  "| **Entry** requirements | Test data and expected results prepared and reviewed **before** program testing can commence |",
  "| **Implementation** requirements | Whenever an error is found and corrected, **all** test runs must be completed, including those already passed |",
  "| **Exit** requirements | Testing is finished only when all tests have run in succession with **no outstanding errors** |",
  "",
  "**Boehm:** an error is typically **10 times** more expensive to correct at coding than at requirements, and **100 times** at maintenance. **Why:** more stages to rework; later stages are more detailed and absorb change badly.",
  "",
  "How to answer:",
  "1. \"Before … can start\" → **entry**.",
  "2. \"Whenever …\", \"during …\" → **implementation**.",
  "3. \"Finished only when …\" → **exit**.",
  "",
  "e.g. An error costing £50 to fix at requirements costs about £500 at coding and £5,000 at maintenance.",
  "",
  "! Re-running **old** tests after a fix (regression) is an *implementation* requirement."
 ],
 "why": "An error made in the requirements is copied into the design, the code and the tests. The later it is found, the more finished work must be redone."
},
{
 "topic": "13.5",
 "title": "ISO 9001:2000 and quality management systems",
 "body": [
  "ISO 9001 specifies the characteristics of a good **quality management system (QMS)**. It applies to **any** type of product or service. It does **NOT** set universal product/service standards; it **DOES** specify the way standards are established and monitored.",
  "",
  "**Principles:** understanding the customer's requirements · leadership · involvement of staff at all levels · focus on the individual processes · focus on the **interrelation** of processes · continuous process improvement · decisions based on factual evidence · mutually beneficial supplier relationships.",
  "",
  "**Cycle:** establish requirements, acceptance criteria and quality levels → design product → design production and quality process → build → quality control → customer; results feed **process improvement**.",
  "",
  "How to answer:",
  "1. \"The product must reach X\" → not ISO 9001.",
  "2. \"The organization must have a way to define and check X\" → ISO 9001.",
  "",
  "e.g. A firm with an ISO 9001 certificate sells an app with 40 bugs. No contradiction: the certificate covers the **management system**, not the bug count.",
  "",
  "! Problems of improvement: it takes time and money, and may simply be more **bureaucracy**. Not everything can be improved at once: tackle the most important first."
 ]
},
{
 "topic": "13.6",
 "title": "Capability maturity model (CMM / CMMI)",
 "body": [
  "Created by the **Software Engineering Institute (SEI)**, Carnegie Mellon University, for the US government to help **procurement**; Watts Humphrey. Assessment by **questionnaire and interview**. **CMMI** is a generic model that can be populated differently for different environments.",
  "",
  "| Level | Plain meaning | KPAs to reach it |",
  "| 1 Initial | Default; ad hoc | None: **there is no level zero** |",
  "| 2 Repeatable | **Basic management control** (inputs, budget, schedule) | Configuration management; quality assurance; sub-contract management; project planning; tracking and oversight; measurement and analysis |",
  "| 3 Defined | **Process definition**: each stage is defined | Requirements development and technical solution; verification and validation; product integration; **risk management**; organizational training; process focus; decision analysis; process definition; integrated project management |",
  "| 4 Managed | **Process management**: products and processes measured | Organizational process **performance**; **quantitative** project management |",
  "| 5 Optimizing | **Process control**: improve the process itself | **Causal analysis** and resolution; organizational innovation and deployment |",
  "",
  "@@fig:cmmi",
  "",
  "How to answer:",
  "1. Single projects under control → **level 2**.",
  "2. The whole organization has a standard process → **level 3**.",
  "3. Processes measured with numbers → **level 4**.",
  "4. Finding causes, innovating → **level 5**.",
  "",
  "e.g. A firm plans and tracks each project, but its 6 teams all work differently: level **2**. After one common process and training: level **3**.",
  "",
  "! **Risk management** is level **3**; configuration management and project planning are level **2**. Questions about CMMI: only for large organizations? can you jump levels? is it easier in maintenance?"
 ]
},
{
 "topic": "13.7",
 "title": "ISO/IEC 15504 process assessment",
 "body": [
  "Guidance on assessing software development processes against a **Process Reference Model**: a defined set of processes that represent good practice. **ISO 12207 is the default** model.",
  "",
  "| CMMI level | ISO 15504 attributes |",
  "| – | 0 Incomplete |",
  "| Initial | 1.1 Process performance (achieves defined outcome) |",
  "| Repeatable | 2.1 Process management; 2.2 Work product management |",
  "| Defined | 3.1 Process definition; 3.2 Process deployment |",
  "| Managed | 4.1 Process measurement; 4.2 Process control |",
  "| Optimizing | 5.1 Process innovation; 5.2 Process optimization |",
  "",
  "| Rating | Achieved |",
  "| **N** not | 0–15% |",
  "| **P** partially | >15–50% |",
  "| **L** largely | >50–85% |",
  "| **F** fully | >85% |",
  "",
  "How to rate:",
  "1. Take one process and one attribute.",
  "2. Look for evidence (indicators): plan exists → 2.1; review minutes → 2.2; written procedure → 3.1; signed control document → 3.2; \"lessons learnt\" report → 5.1.",
  "3. Turn the percentage into N, P, L or F.",
  "",
  "e.g. 17 of 20 criteria are met = 85% → **L**. 18 of 20 = 90% → **F**.",
  "",
  "! ISO 15504 **has** a level 0 (incomplete); CMMI does not. Exactly 85% is still L; exactly 50% is still P."
 ]
},
{
 "topic": "13.8",
 "title": "Inspections, clean-room, formal methods",
 "body": [
  "**Inspection:** copies go to co-workers → individuals note defects → a meeting discusses the work → a **list of defects requiring re-work** is produced. Advantages: removes superficial errors; motivates better structured, self-descriptive code; spreads good practice; enhances team spirit. Main problem: **maintaining the commitment of participants**.",
  "",
  "| Clean-room team (Harlan Mills, IBM) | Job |",
  "| Specification team | Documents user requirements and **usage profiles** |",
  "| Development team | Develops code but **does not test it**; uses mathematical verification |",
  "| Certification team | **Tests** the code; a statistical model decides when to stop |",
  "",
  "**Formal methods:** mathematical notations (**VDM, Z**) give unambiguous specifications; correctness can be proved. **OCL** adds detail to UML; the aspiration is to generate applications from UML + OCL without manual coding: **MDA**.",
  "",
  "How to answer:",
  "1. People reading work → inspection.",
  "2. Three separate teams → clean-room.",
  "3. Mathematical notation → formal methods.",
  "",
  "e.g. 4 co-workers read 200 lines alone for an hour, then meet and list 9 defects: inspection.",
  "",
  "! In an inspection the meeting **lists** defects; the author fixes them later. In clean-room the developers never test."
 ]
},
{
 "topic": "13.9",
 "title": "Testing: V-process model, black box, glass box",
 "body": [
  "@@fig:vmodel",
  "",
  "The V-process model is an **extension of the waterfall**: for each development stage there is a testing stage.",
  "",
  "| Development stage | Checked by | Tests that… |",
  "| Feasibility study | **Review** | the project was worthwhile |",
  "| User requirements | **User acceptance** | users can carry out their work |",
  "| System design | **System testing** | components work together correctly |",
  "| Program design | **Program testing** | each program works |",
  "| Code | (bottom of the V) | |",
  "",
  "| Glass box | Black box |",
  "| Tester **is aware** of the internal structure | Tester is **not aware** of it |",
  "| Can test each path, measure **coverage** | Concerned with meeting **user requirements** |",
  "",
  "**Test plan:** specify the test environment (special system for equipment control); **usage profile**: test heavily used components more thoroughly, which tends to reduce operational failures.",
  "",
  "**Issue** = discrepancy between actual and expected result. Its resolution:",
  "",
  "| Outcome | Action |",
  "| Mistake by the tester | None to the software |",
  "| A fault | Correct it |",
  "| A fault, decided not to correct | \"**Off-specification**\" |",
  "| Software as specified, but specification wrong | A **change** → change control |",
  "",
  "How to answer:",
  "1. Name the development stage in the question; read across the table.",
  "2. Code structure mentioned → glass box.",
  "",
  "e.g. 80 of 100 statements have been executed by the tests: coverage 80%, a **glass box** measure.",
  "",
  "! System testing ↔ **system design**, not user requirements. An issue is not always a fault."
 ]
},
{
 "topic": "13.10",
 "title": "When to stop testing: error estimates",
 "body": [
  "It is impossible to know there are no more errors, so estimate how many are left.",
  "",
  "$$ \\text{bug seeding}=\\frac{\\text{total errors found}}{\\text{seeded errors found}}\\times\\text{total seeded} $$",
  "$$ \\text{two testers}=\\frac{N_1\\times N_2}{N_{12}} $$",
  "",
  "$N_1$, $N_2$ = valid errors found by A and by B; $N_{12}$ = number of cases where the **same** error was found by both.",
  "",
  "| The question gives you | Use |",
  "| Known bugs inserted in the code | Bug seeding |",
  "| Two **independent** testers and common errors | $N_1N_2/N_{12}$ |",
  "",
  "@@fig:venn",
  "",
  "Steps:",
  "1. Pick the formula from the table.",
  "2. Compute the estimate of the **total**.",
  "3. If asked \"how many still undiscovered?\", subtract the **different** errors already found.",
  "",
  "{{",
  "e.g. Slide: A finds 30, B finds 20, 15 in common: 30 × 20 ÷ 15 = **40** errors in total. Different errors found: 30 + 20 − 15 = 35, so about **5** remain.",
  "Seeding: 10 bugs seeded; tests find 40 errors, 5 of them seeded: 40 ÷ 5 × 10 = **80**.",
  "}}",
  "",
  "{{",
  "**Self-test.** (a) N₁ = 24, N₂ = 18, common 12? (b) 20 seeded, 16 of them found, 48 errors found in all?",
  "**Answers.** (a) **36** in total; found 24 + 18 − 12 = 30, so 6 remain. (b) 48 ÷ 16 × 20 = **60**.",
  "}}",
  "",
  "! The slide labels the seeding result \"bugs left\"; the formula really gives an estimated **total** (seeded bugs included). Use the formula as printed unless the question says \"remaining\". If $N_{12}$ is **small**, many errors are still hidden."
 ],
 "why": "If tester B finds half of the errors that A found, B probably finds about half of **all** errors. So the total is about B's number divided by one half. That is $N_2 \\div (N_{12}/N_1)$, which is the formula."
},
{
 "topic": "13.11",
 "title": "Quality plans",
 "body": [
  "Standards and procedures are documented in the organization's **quality manual**. For each project the quality needs are assessed; the level of quality assurance is selected and documented in a **quality plan**.",
  "",
  "**Contents:** scope · references to other documents · quality management (organization, tasks, responsibilities) · documentation to be produced · standards, practices and conventions · reviews and audits · testing · problem reporting and corrective action · tools, techniques and methodologies · code, media and supplier control · records collection, maintenance and retention · training · risk management.",
  "",
  "How to answer:",
  "1. Whole organization → quality **manual**.",
  "2. One project → quality **plan**.",
  "",
  "e.g. A firm has 1 quality manual and 12 projects, so it has 12 quality plans.",
  "",
  "! Budget and staffing details belong in the project plan, not in this list."
 ]
},
{
 "topic": "A.1",
 "title": "Waterfall versus agile",
 "body": [
  "@@fig:trianglea",
  "",
  "| Waterfall | Agile |",
  "| **Defined** (predictive) process | **Empirical** process |",
  "| **Plan driven** | **Value driven** |",
  "| Fixed: requirements. Estimated: resources, time | Fixed: resources, time. Estimated: **features** |",
  "| \"Cannonball\": customer knows what he wants, team knows how, nothing changes | \"Homing missile\": customer **discovers**, team discovers, many things change |",
  "",
  "**Slide figures:** over **65%** of requirements change during development; 65% of features give little or no value, are rarely used; **80% of value is in 20% of features** (deliver there at the latest; the **MVP** = minimum viable product comes even earlier). **Humphrey's Law:** users don't know what they want until they see working product.",
  "",
  "**Change for free:** new high-priority work goes into the **next** sprint; cut the lowest priority items of equal size. **Money for nothing:** stop when the next feature costs more than the value it delivers.",
  "",
  "How to choose the process:",
  "1. Mechanism well understood → defined (waterfall).",
  "2. Too complicated for that → empirical (agile).",
  "",
  "e.g. A backlog has 100 points. An urgent 8-point item arrives: put it in the next sprint and remove 8 points from the bottom. Total stays 100, so budget and date hold.",
  "",
  "! In agile the **time** is fixed and **features** move; in waterfall it is the reverse."
 ]
},
{
 "topic": "A.2",
 "title": "Manifesto, 12 principles, myths",
 "body": [
  "\"We value the items on the **left** more\", while there is value in the items on the right:",
  "",
  "| Left (more) | over | Right |",
  "| **Individuals and interactions** | over | processes and tools |",
  "| **Working software** | over | comprehensive documentation |",
  "| **Customer collaboration** | over | contract negotiation |",
  "| **Responding to change** | over | following a plan |",
  "",
  "**Principles in short:** 1 satisfy the customer through early and continuous delivery · 2 welcome changing requirements, even late · 3 deliver frequently (couple of weeks to couple of months) · 4 business people and developers work together **daily** · 5 motivated individuals, trust them · 6 **face-to-face** conversation · 7 **working software is the primary measure of progress** · 8 sustainable, constant pace · 9 technical excellence · 10 **simplicity**: maximizing the amount of work **not** done · 11 self-organizing teams · 12 regular reflection and adjustment.",
  "",
  "**Myths (all false):** agile is a silver bullet, anti-documentation, anti-planning, undisciplined, anti-architecture, requires a lot of rework, doesn't scale.",
  "",
  "**Layers (inside out):** need to respond to change → values → principles → practices. You cannot \"**do**\" agile; you can \"**be**\" agile. Teams can do Scrum or XP.",
  "",
  "How to answer:",
  "1. An option with \"no documentation\" or \"no plan\" is a **myth**.",
  "2. \"Over\" means *more than*, not *instead of*.",
  "",
  "e.g. After 3 sprints a manager asks for progress. \"120 pages of design are finished\" is not the answer; \"14 of 40 stories are working\" is (principle 7).",
  "",
  "! The manifesto has **4 values** and **12 principles**, signed in **2001** by 17 people."
 ]
},
{
 "topic": "A.3",
 "title": "Scrum in one view",
 "body": [
  "Scrum is \"**not a process or a technique** for building products\" but a **framework** within which you can employ various processes and techniques. Formalized in the 1990s by **Ken Schwaber and Jeff Sutherland**.",
  "",
  "| Set | Members |",
  "| 3 pillars | **Transparency, inspection, adaptation** |",
  "| 5 values | **Courage, focus, commitment, respect, openness** |",
  "| 6 principles | Empirical process control, self-organization, collaboration, value-based prioritization, time-boxing, iterative development |",
  "| 3 roles | Product Owner, Scrum Master, Development Team |",
  "| 3 artifacts | Product backlog, sprint backlog, potentially shippable increment |",
  "| 5 events | Sprint, sprint planning, daily scrum, sprint review, retrospective |",
  "",
  "Flow:",
  "1. Vision → **product backlog** (ordered by the PO).",
  "2. **Sprint planning** → sprint goal + **sprint backlog**.",
  "3. **Sprint** (1–4 weeks) with a **daily scrum** every 24 hours.",
  "4. **Increment** → **sprint review** (product) → **retrospective** (process) → next sprint, no gap.",
  "",
  "@@fig:scrum",
  "",
  "e.g. A 12-week project with 2-week sprints has 6 sprints: 6 plannings, 6 reviews, 6 retrospectives.",
  "",
  "! \"Trust\", \"simplicity\" and \"communication\" are not among the 5 Scrum values. There is **no project manager** role."
 ],
 "why": "Scrum assumes that nobody can plan everything in advance. Short cycles make the real state visible (transparency), let people check it often (inspection) and correct the course cheaply (adaptation)."
},
{
 "topic": "A.4",
 "title": "Roles: who does what",
 "body": [
  "| Role | Responsible for |",
  "| **Product Owner** (PO) | Voice of the customer; **maximizing the value** of the product; managing and **ordering the product backlog**; clear items; may cancel a sprint. One person |",
  "| **Scrum Master** (SM) | Ensuring Scrum is **understood and enacted**; **removing impediments**; coaching, facilitating; protecting the team. **Servant-leader**, not a project manager, **no authority** over the team |",
  "| **Development Team** | Delivering a potentially shippable increment; **estimates**; how much work to take; how to do it. **3 to 9** people, cross-functional, self-organizing; no titles, no sub-teams; **accountable as a whole** |",
  "",
  "The SM serves the PO (backlog techniques), the team (coaching, impediments) and the organization (Scrum adoption). As the team matures, the SM's support **decreases**.",
  "",
  "How to answer \"who?\":",
  "1. *What* and in *which order* → PO.",
  "2. *How much* and *how* → Development Team.",
  "3. Rules, obstacles, coaching → SM.",
  "4. An outsider wants something added → send them to the **PO**.",
  "",
  "e.g. A team of 7 is told by the CEO to add an 8-point item now. The team does not add it; they **inform the Product Owner**, who works with the CEO.",
  "",
  "! Wrong options: \"SM assigns tasks\", \"SM runs/manages the team\", \"PO decides how many items fit\", \"PO specifies the solution\". The slides also call the PO's role one person even when a PO team exists (led by a **Chief** Product Owner)."
 ]
},
{
 "topic": "A.5",
 "title": "Events: purpose, time-box, attendance",
 "body": [
  "All events are **time-boxed**.",
  "",
  "| Event | Time-box | Purpose → result |",
  "| Sprint | 1–4 weeks, constant | Produce an increment |",
  "| Sprint planning | **8 hours** | Part 1: **what** → sprint goal, PBIs. Part 2: **how** → tasks |",
  "| Daily scrum | **15 minutes** | Synchronize, find impediments |",
  "| Sprint review | **4 hours** | Inspect the **increment** → **revised product backlog** |",
  "| Retrospective | **3 hours** | Improve the **way of working** → actions |",
  "",
  "| Event | Must attend | Optional |",
  "| Daily scrum | Team | SM, PO |",
  "| Sprint review | Team, SM, PO | Stakeholders |",
  "| Retrospective | Team, SM | PO |",
  "",
  "**Three daily questions:** What have you done since yesterday? What are you planning to do today? Any impediments?",
  "",
  "**Sprint rules:** same length for the whole project; no down-time between sprints; **no change** to the commitment or end date. **Only the PO** can cancel, when the **sprint goal is obsolete**; next step is a new sprint planning. A sprint is over **when the time-box expires**.",
  "",
  "**Retrospective steps:** set the stage → gather data → generate insights → decide what to do → close. Two questions: what went well? what could be improved?",
  "",
  "How to answer:",
  "1. Product inspected → review. Team's process inspected → retrospective.",
  "2. Before work → planning. Every day → daily scrum.",
  "",
  "e.g. The deck also gives the review as \"one hour per week of sprint\": a 2-week sprint → 2 hours; a 4-week sprint → 4 hours, the maximum.",
  "",
  "! The review is **not just a demo** and not a status meeting. The daily scrum is **not a status report** and not for solving problems: discuss after it. One slide says management can cancel a sprint; the rule to answer with is **only the PO**."
 ]
},
{
 "topic": "A.6",
 "title": "Artifacts and backlog items",
 "body": [
  "| Product backlog | Sprint backlog |",
  "| Ordered list of **everything** that might be needed | Items for **this sprint** + the tasks to do them |",
  "| Owned and ordered by the **PO** | Owned by the **Development Team** |",
  "| Changes **at any time**; never complete | Commitment does not change in the sprint |",
  "| Top items small and detailed, bottom items large and rough | Tasks of no more than **16 hours** |",
  "",
  "**User story:** `As a <type of user>, I want <some goal> so that <some reason>`. Card, conversation, confirmation.",
  "",
  "| INVEST | A good story is… |",
  "| **I**ndependent | self-contained |",
  "| **N**egotiable | not an explicit contract |",
  "| **V**aluable | gives value to stakeholders |",
  "| **E**stimable | its size can be estimated |",
  "| **S**mall | fits into a sprint |",
  "| **T**estable | has enough information to write tests |",
  "",
  "**Epic** = large story, takes more than one or two sprints, must be split. **Theme** = collection of related stories. **Task** = piece of work to complete a PBI.",
  "",
  "How to check a story:",
  "1. Role, goal and reason all present?",
  "2. Go through INVEST letter by letter; name the first letter that fails.",
  "",
  "e.g. \"As a student, I want to renew a loan online so that I avoid a fine.\" 3 points: good. \"Improve performance\" fails **E** and **T**. \"Build the whole library portal\", 100 points: fails **S**, it is an epic.",
  "",
  "! **Anyone** may suggest an item, but only the **PO** orders the backlog. PBIs say *what*, not *how*. \"S\" is **small**, not \"specific\"."
 ]
},
{
 "topic": "A.7",
 "title": "Grooming, Definition of Ready, Definition of Done",
 "body": [
  "**Grooming (refinement):** PO + team keep looking ahead: split large items, add acceptance criteria, light estimates, re-order, remove. About **10%** of the team's time.",
  "",
  "| Ready (DoR): may enter a sprint | Done (DoD): may leave it |",
  "| Clear enough for the whole team | Developed, tested **AND** meets all acceptance tests |",
  "| Business value stated | Ideally could be shipped |",
  "| Enabling specs, wire frames included | PO officially **accepts** it at the sprint review |",
  "| Meets INVEST; fits in a sprint | DoD agreed **beforehand** |",
  "| **Free from external dependencies** | **Not static**: it changes over time |",
  "",
  "**Acceptance criteria** (one story) are identified before implementation, are independently testable and give a clear pass/fail. They say *what*, not *how*. The **DoD** applies to all stories.",
  "",
  "How to answer:",
  "1. Before the sprint → Ready. End of work → Done.",
  "2. One story's rule → acceptance criterion. Every story's rule → DoD.",
  "",
  "e.g. In a 100-hour sprint, about 10 hours go to grooming. A story of 5 points is coded but untested on the last day: it is **not done** and earns **0** points.",
  "",
  "! \"90% done\" = not done. No partial credit for velocity."
 ]
},
{
 "topic": "A.8",
 "title": "Estimation: story points and planning poker",
 "body": [
  "A **story point** is an arbitrary, **unit-less** measure of effort: how hard it is and how much there is. Estimates are **relative**: compare with a **reference story**. Scale based on Fibonacci: 0, 1, 2, 3, 5, 8, 13, 20, 40, 100, \"?\" (need more information). No reliable relation to man-hours.",
  "",
  "**Why points, not hours:** more accurate; hours differ from developer to developer; hours in a day are fixed, so a velocity in hours can't increase.",
  "",
  "Planning poker:",
  "1. PO reads a story; short discussion.",
  "2. Each estimator chooses a card **privately**.",
  "3. All cards are shown **at the same time**.",
  "4. **Highest and lowest** explain their reasons.",
  "5. Re-estimate until the numbers are close.",
  "",
  "Other methods: T-shirt size; expert opinion; analogy; **disaggregation** (split a big story).",
  "",
  "e.g. Cards 3, 5, 5, 13: the \"3\" and the \"13\" explain; second round 5, 5, 5, 8 → take **5**.",
  "",
  "! The numbers are **not averaged**. The PO and SM do not estimate; those who **do the work** do. During a sprint the **Development Team** updates the estimates."
 ],
 "why": "People are poor at judging absolute effort but good at comparing. \"Twice as big as this story\" is easier than \"17 hours\". The team's velocity then turns points into time."
},
{
 "topic": "A.9",
 "title": "Velocity, release planning, burndown",
 "body": [
  "$$ \\text{velocity}=\\sum\\text{story points completed in a sprint} $$",
  "$$ \\text{sprints needed}=\\frac{\\text{total points}}{\\text{velocity}}\\quad(\\text{round up}) $$",
  "",
  "Estimated velocity = average of the last sprints (\"yesterday's weather\"), or the median. It becomes stable after **five or six** sprints.",
  "",
  "Steps for a release plan:",
  "1. Add the points of Must + Should.",
  "2. Divide by the velocity.",
  "3. Multiply by each buffer. Add the pre-release sprint. Round **up**.",
  "",
  "{{",
  "e.g. Velocities 24, 22, 25 → average 23.7 ≈ **24**. Must + Should = 144 points: 144 ÷ 24 = 6 sprints. Buffers: estimation 15%, rework 10%, additions 10%: 6 × 1.15 × 1.10 × 1.10 = **8.3**. Plus 1 pre-release sprint = 9.3 → **10 sprints**.",
  "",
  "Median of 27, 34, 35, 38, 39, 40, 40, 41, 45 = **39**.",
  "}}",
  "",
  "| Chart | Reads |",
  "| Burndown | Work **remaining** (vertical) against time. Line **above** the ideal = **behind**; below = ahead |",
  "| Burn-up | Work completed and total scope; shows when scope is **added** |",
  "",
  "Three burndown types: sprint, release, product.",
  "",
  "{{",
  "@@fig:burndown",
  "",
  "e.g. 28 points in 20 days: ideal burn 1.4 a day. On day 5, 24 remain; ideal is 28 − 7 = 21 → **behind** by 3 points.",
  "}}",
  "",
  "**Which formula when**",
  "",
  "| The question gives you | Do |",
  "| Finished and unfinished stories | Add only the **finished** ones |",
  "| Total points and velocity | Divide, round up |",
  "| Buffers in % | Multiply one after the other |",
  "| Remaining points and day number | Compare with the ideal line |",
  "",
  "{{",
  "**Self-test.** (a) Sprint backlog 8, 5, 5, 3, 5: the first three are done, \"3\" is almost done. Velocity? (b) 450 points, velocity 15? (c) 5 stories of 3 points, all done? (d) 100 points, velocity 24, no buffers?",
  "",
  "**Answers.** (a) **18**, not 21 or 26. (b) **30** sprints. (c) **15**. (d) 4.17 → **5** sprints.",
  "}}",
  "",
  "! Adding the buffers (35%) gives 8.1; the slide **multiplies** them: 8.3. Behind schedule → remove the lowest priority stories (talk to the PO), not quality."
 ],
 "why": "Velocity already contains the team's real working conditions: meetings, interruptions, sickness. That is why it predicts better than adding up ideal hours."
},
{
 "topic": "A.10",
 "title": "Board, Kanban, impediments",
 "body": [
  "**Scrum board columns:** not checked out → checked out → done. **Kanban** emphasizes flow and continuous delivery: 1 visualize your work · 2 **limit work in process** · 3 manage flow · 4 make process policies explicit.",
  "",
  "An **impediment** is anything that keeps the team from being productive. The **team identifies** it in the daily scrum; the **Scrum Master is responsible for removing** it. When the list grows: prioritize it and work in order; alert management to the impact; consult the Development Team.",
  "",
  "| Warning sign on the board | Problem |",
  "| Low priority stories started or done before the top ones | Priorities ignored |",
  "| Many \"unplanned items\", stories not moving | **Interrupts** from outside |",
  "| Everything checked out, nothing done | Too much work in process |",
  "",
  "How to read a board:",
  "1. Is the top story moving to Done first?",
  "2. How many cards are in progress at once?",
  "",
  "e.g. A column has a WIP limit of 3 and holds 3 cards. A fourth cannot enter; the free person helps to finish one of the three.",
  "",
  "! The SM **facilitates** the daily scrum but does **not** assign stories. The meeting happens even without the SM."
 ]
},
{
 "topic": "A.11",
 "title": "Common pitfalls and cures",
 "body": [
  "**Ownership, teamwork, stories**",
  "| Pitfall | Typical symptom | Cure |",
  "| PO role undefined or under-resourced | PO can't answer in time; conflicting messages | One PO per team; all work flows through the PO |",
  "| Insufficient cross-team co-ordination | Duplicate work, outputs don't integrate | **Scrum of Scrums**; single product backlog |",
  "| Team working individually | \"My stories\"; one hero; high WIP | **Pair, cross-train**, swarm |",
  "| Stories not ready before planning | Planning takes a full day | Regular refinement; INVEST |",
  "| Items not vertical slices | Several stories needed before any value | Write user stories with customer value |",
  "",
  "**Workload and measurement**",
  "| Pitfall | Typical symptom | Cure |",
  "| Team over-commits | Unfinished stories in most sprints | Track velocity; **yesterday's weather** |",
  "| Found work interrupts the sprint | Flat burndown, > 20% failures | **Interrupt buffer**; PO filters requests |",
  "| Velocity not tracked or in hours | Team doesn't know its velocity | Story points, total them each sprint |",
  "| Stand-ups and retros ineffective | \"Status meeting\"; no impediments named | SM follows up; happiness metric |",
  "",
  "How to answer:",
  "1. Match the symptom.",
  "2. Choose the cure that acts on the **cause**, never \"work overtime\".",
  "",
  "e.g. **Interrupt pattern:** velocity 26, buffer 5 points: plan 21. If surprise requests exceed 5 points: **abort, replan**, dates slip.",
  "",
  "! Low quality to \"finish\" stories and stretch goals are listed as pitfalls."
 ]
},
{
 "topic": "A.12",
 "title": "Agile testing and scaling",
 "body": [
  "@@fig:pyramid",
  "",
  "| | Traditional | Agile |",
  "| Aim | **Find** bugs | **Prevent** bugs |",
  "| Largest layer | Manual tests through the UI | **Unit tests** (about 70%) |",
  "| Smallest layer | Unit tests | UI tests (about 1%), plus exploratory testing |",
  "",
  "**Scaling:** *Scrum of Scrums* co-ordinates teams; *Nexus*: 3–9 Scrum teams, one product backlog, a Nexus integration team, one integrated increment; *LeSS* = large-scale Scrum. Also SAFe, DAD.",
  "",
  "**Five levels of planning:** product vision → product roadmap → release → iteration (sprint) → daily.",
  "",
  "How to answer:",
  "1. Wide base of unit tests → agile pyramid. Upside-down cone → traditional.",
  "2. Several teams on one product → one product backlog.",
  "",
  "e.g. Of 1,000 automated tests, about 700 should be unit tests and only about 10 should run through the user interface.",
  "",
  "! Several teams on one product share **one** product backlog, not one each."
 ]
},
{
 "topic": "L.1",
 "title": "Every formula",
 "body": [
  "**Chapters 2–5**",
  "| Need | Formula | Topic |",
  "| ROI | average annual profit ÷ investment × 100 | 2.4 |",
  "| Discount factor | $1/(1+r)^t$ | 2.5 |",
  "| Expected value | $\\sum p\\times\\text{value}$ | 2.7 |",
  "| V/C ratio | value ÷ cost, highest first | 4.5 |",
  "| Distance (analogy) | $\\sqrt{\\Delta I^2+\\Delta O^2}$, smallest | 5.3 |",
  "| IFPUG | $\\sum\\text{count}\\times\\text{weight}$ | 5.4 |",
  "| Mark II | $0.58N_i+1.66N_e+0.26N_o$ | 5.5 |",
  "| COSMIC | $E+X+R+W$ | 5.6 |",
  "| COCOMO 81 | $c\\times\\text{kloc}^{k}$ | 5.7 |",
  "| COCOMO II | $2.94\\times\\text{kloc}^{sf}\\times\\prod em$ | 5.8 |",
  "",
  "**Chapters 6–8**",
  "| Need | Formula | Topic |",
  "| EF, LS | ES + duration; LF − duration | 6.4 |",
  "| Float | LF − ES − duration | 6.5 |",
  "| Free float | next ES − EF | 6.5 |",
  "| Risk exposure | damage × probability | 7.3 |",
  "| RRL | (RE before − RE after) ÷ cost | 7.4 |",
  "| PERT | $t_e=(a+4m+b)/6$; $s=(b-a)/6$ | 7.5 |",
  "| z | $(T-t_e)/s$ | 7.6 |",
  "| Buffer | 50% × sum of comfort zones | 7.7 |",
  "",
  "**Chapters 9–13 and Agile**",
  "| Need | Formula | Topic |",
  "| SV, CV | EV − PV; EV − AC | 9.4 |",
  "| SPI, CPI | EV ÷ PV; EV ÷ AC | 9.4 |",
  "| EAC | BAC ÷ CPI | 9.4 |",
  "| VFM | monthly saving × 12 × years | 10.5 |",
  "| Two testers | $N_1N_2/N_{12}$ | 13.10 |",
  "| Bug seeding | found ÷ seeded found × seeded | 13.10 |",
  "| Sprints | points ÷ velocity, round up | A.9 |",
  "",
  "e.g. The question says \"comfort zone\": go to 7.7. With zones 4 and 2, the buffer is 50% × 6 = **3**."
 ]
},
{
 "topic": "L.2",
 "title": "Clue word → answer",
 "body": [
  "**Chapters 1–5**",
  "| You read… | Think of | Topic |",
  "| \"post-condition\", \"success if…\" | Objective | 1.5 |",
  "| \"champion for the scheme\" | Programme director | 2.8 |",
  "| \"central record of all projects\" | Portfolio definition | 2.2 |",
  "| \"verb + noun\" | Naming an activity | 3.4 |",
  "| \"intensive workshops\" | JAD | 4.2 |",
  "| \"limited scope for iteration\" | Waterfall | 4.3 |",
  "| \"software breakage\", \"gold-plating\" | Incremental delivery | 4.5 |",
  "| \"work expands\" | Parkinson's Law | 5.1 |",
  "| \"layer\", \"peer component\" | COSMIC | 5.6 |",
  "",
  "**Chapters 6–10**",
  "| You read… | Think of | Topic |",
  "| \"zero duration\" | Milestone | 6.3 |",
  "| \"insurance premium\" | Risk exposure | 7.3 |",
  "| \"relay race\" | Critical chain | 7.7 |",
  "| \"interchangeable\" | Resource type | 8.1 |",
  "| \"99% complete\" | Partial completion | 9.2 |",
  "| \"bends\" | Slip chart | 9.3 |",
  "| \"any supplier can bid\" | Open tendering | 10.4 |",
  "| \"source code\", \"goes out of business\" | Escrow | 10.7 |",
  "",
  "**Chapters 11–13 and Agile**",
  "| You read… | Think of | Topic |",
  "| \"piece work\" | Taylor | 11.1 |",
  "| \"suitable but not eligible\" | Belbin's best hire | 11.2 |",
  "| \"self-actualization\" | Maslow, top | 11.3 |",
  "| \"Apollo\" | Belbin: best people did badly | 12.2 |",
  "| \"communal, not personal\" | Egoless programming | 12.4 |",
  "| \"heartbeat\" | Face-to-face co-ordination meetings | 12.7 |",
  "| \"off-specification\" | Known fault, not corrected | 13.9 |",
  "| \"lessons learnt\" | ISO 15504, 5.1 | 13.7 |",
  "| \"voice of the customer\" | Product Owner | A.4 |",
  "| \"servant-leader\" | Scrum Master | A.4 |",
  "",
  "e.g. \"A copy of the source code is held by a third party in case the supplier closes\" → escrow, 10.7."
 ]
},
{
 "topic": "L.3",
 "title": "Names and standards",
 "body": [
  "**Estimating, planning**",
  "| Name | Known for |",
  "| Albrecht (IBM) | IFPUG function points |",
  "| Symons | Mark II function points |",
  "| Boehm | COCOMO; top 10 risks; cost of late errors |",
  "| Booch | Conceptual integrity concern |",
  "| Weinberg | Zeroth law; egoless programming |",
  "| Brooks | Chief programmer teams |",
  "| Parkinson | Work expands |",
  "| Burman | Priority list for resources |",
  "",
  "**People, teams, quality, Agile**",
  "| Name | Known for |",
  "| Taylor | Scientific management |",
  "| Maslow · Herzberg · Vroom | Needs · hygiene and motivators · expectancy |",
  "| Oldham–Hackman | Job characteristics |",
  "| Belbin | Team roles; eligible / suitable |",
  "| Tuckman and Jensen | Team stages |",
  "| DeMarco and Lister | Noise and coding errors |",
  "| Friedman | Stockholder theory |",
  "| Harlan Mills | Clean-room |",
  "| Watts Humphrey | CMM; users don't know until they see it |",
  "| Schwaber, Sutherland | Scrum |",
  "",
  "| Standard | About |",
  "| ISO 12207 | Software life-cycle **processes** |",
  "| ISO 9126 | Software **product** quality |",
  "| ISO 9001 | Quality **management system**, any industry |",
  "| ISO 15504 | **Assessment** of processes |",
  "| CMMI | Process **maturity** levels 1–5 |",
  "",
  "e.g. \"Which standard helps you compare two packages for reliability and usability?\" Product qualities → **ISO 9126**.",
  "",
  "! The word \"Weinberg\" appears twice: Chapter 5 (reliability) and Chapter 12 (egoless)."
 ]
},
{
 "topic": "L.4",
 "title": "Numbers to remember",
 "body": [
  "**Success figures, iterations, Scrum**",
  "| Number | What |",
  "| 1/3 · 82% · 43% | ICT projects successful · late · over budget |",
  "| 1–5% ; ≤ 1 month, max 3 | Size of an increment step |",
  "| 2–6 weeks | DSDM time-box |",
  "| 1–3 weeks | XP increment |",
  "| 1–4 weeks | Scrum sprint |",
  "| 8 h · 15 min · 4 h · 3 h | Planning · daily · review · retrospective |",
  "| 3 to 9 | Scrum team size |",
  "| 16 hours | Longest sprint task |",
  "",
  "**Other numbers**",
  "| Number | What |",
  "| 1–2 weeks | Smallest task in bottom-up estimating |",
  "| 33% / 33% / 33% | Green / amber / red buffer zones |",
  "| 50% / 95% | Most likely / with comfort zone |",
  "| 10× / 100× | Error cost at coding / maintenance |",
  "| 1:25 | Fastest to slowest programmer |",
  "| 48 h · 40 h | Heart risk limit · XP week |",
  "| 5 staff | Written safety policy needed above this |",
  "| 15 / 50 / 85% | ISO 15504 limits N, P, L, F |",
  "| 80 / 20 | Value / features |",
  "",
  "e.g. \"An iteration of 5 weeks\" can be a DSDM time-box (2–6) but not a Scrum sprint (1–4) or an XP increment (1–3)."
 ]
},
{
 "topic": "L.5",
 "title": "Look-alike terms",
 "body": [
  "**Planning, risk, size**",
  "| This | Not this |",
  "| **Effort** = person-days of work | **Elapsed time** = calendar days |",
  "| **Risk reduction**: before it occurs | **Contingency**: after it occurs |",
  "| **Free float**: no effect on any activity | **Total float**: no effect on project end |",
  "| **EO**: report produced | **EQ**: user asks, no update |",
  "| **LIF**: own file | **EIF**: file of another system |",
  "| **Incremental**: known needs, delivered in parts | **Evolutionary**: needs discovered on the way |",
  "| **Monitoring**: checking | **Controlling**: acting |",
  "| **Programme**: related projects for a common benefit | **Portfolio**: all projects of the organization |",
  "",
  "**Contracts, quality, people, Agile**",
  "| This | Not this |",
  "| **ITT**: invitation | **Bid**: the offer |",
  "| **Recoverability**: reliability | **Security**: functionality |",
  "| **Interoperability**: functionality | **Co-existence**: portability |",
  "| **Hygiene**: prevents dissatisfaction | **Motivator**: creates satisfaction |",
  "| **Quality manual**: organization | **Quality plan**: one project |",
  "| **Exception report**: options | **Exception plan**: chosen option |",
  "| **Review**: product | **Retrospective**: process |",
  "| **DoD**: all stories | **Acceptance criteria**: one story |",
  "",
  "e.g. \"The server crashed; the stand-by was switched on within 5 minutes\": the risk has occurred → **contingency**."
 ]
},
{
 "topic": "L.6",
 "title": "Where the slides disagree with the maths",
 "body": [
  "The exam may be built from the slides. If only the slide's number is offered, choose it; if both are offered, choose the correct one.",
  "",
  "| Slide | Printed | Correct |",
  "| 2, slide 18: DF 2 years, 10% | 0.8294 | **0.8264** |",
  "| 3, slide 3: objectives box | Step 3 | **Step 1** |",
  "| 4, slide 21: C in V/C | value to developers | **cost** to developers |",
  "| 4, slide 23: list title | Advantages | **disadvantages** of structured methods |",
  "| 5, slide 33: 32.6 × 0.80 | 26.8 | **26.08** |",
  "| 5, slide 38: constant B | 0/91 | **0.91** |",
  "| 5, slide 36: PREC low | 4.92 | 4.96 in the published model (steps of 1.24); use the value the question gives |",
  "| 7, slide 14: probability axis | High → Low | shaded corner = **high** probability |",
  "| 7, slide 20: A and the sum | 12.66; 48.65 | **12.33; 48.33** |",
  "| 7, slide 21: z | 1.01 | **1.11** |",
  "| 9, slide 15: EAC | £10,215 (CPI 1.86) | £10,231 unrounded |",
  "| Agile, slide 227: last say on backlog order | tick on Scrum Master | **Product Owner** (slide 50 and the next quiz question) |",
  "",
  "e.g. Options 1.01, 1.11, 3.67, 0.90 for z: both appear, so choose **1.11**. (52 − 48.33 = 3.67 is the undivided trap.)"
 ]
}
],

"strategy": [
{
 "title": "Working a calculation question",
 "body": [
  "The exam is multiple choice only, so there is no written answer to plan. Calculation questions still need written working: do it in this order.",
  "1. Write what is **asked** and its unit.",
  "2. List the given numbers with symbols.",
  "3. Pick the technique from the table.",
  "4. Write the formula, put in the numbers, compute.",
  "5. Check the size: does the sign, unit and rough value make sense?",
  "6. Find your number in the options; if it is missing, look for rounding.",
  "",
  "| The question gives you… | Technique | Topic |",
  "| Cash-flows (+ a rate) | Payback, ROI (NPV) | 2.4–2.5 |",
  "| Activities with predecessors | Forward/backward pass | 6.4 |",
  "| a, m, b (+ a target date) | PERT (z) | 7.5–7.6 |",
  "| Planned, done, spent | Earned value | 9.4 |",
  "| Transactions and files | Function points | 5.4–5.6 |",
  "| Lines of code | COCOMO | 5.7–5.8 |",
  "| Bands with prices | Price per unit | 10.3 |",
  "| Points and past sprints | Velocity | A.9 |",
  "",
  "{{",
  "**Fully worked example (sample question).** A project has tasks P (4 days), Q (6, after P), R (3, after P), S (5, after Q and R). Budget £1,000 per day of work. After day 10, P, Q and R are complete and have cost £15,000. Which is true?",
  "(a) ahead, within budget · (b) ahead, over budget · (c) on schedule, over budget · (d) behind, over budget",
  "",
  "**Asked:** schedule and cost status.",
  "**Network:** P 0–4; Q 4–10; R 4–7; S 10–15. Duration 15; critical path P–Q–S; R has float 10 − 4 − 3 = 3.",
  "**PV** (due by day 10: P, Q, R) = 4 + 6 + 3 = 13 days = £13,000.",
  "**EV** (done: P, Q, R) = £13,000. **AC** = £15,000.",
  "**SV** = 13,000 − 13,000 = 0 → on schedule. **CV** = 13,000 − 15,000 = −£2,000 → over budget.",
  "**Answer: (c)**. Extra: CPI = 0.867; EAC = 18,000 ÷ 0.867 = **£20,769**.",
  "}}",
  "",
  "{{",
  "**Template to copy**",
  "`Asked: ______ (unit)`",
  "`Given: PV=__ EV=__ AC=__ BAC=__`",
  "`Formula: ______ = ______`",
  "`Value: ______ Sign/size OK? ___`",
  "`Option: ___`",
  "}}",
  "",
  "! **Common ways to lose marks:** using real cost instead of budget for EV · forgetting year 0 · size in lines instead of kloc · adding standard deviations · taking the smallest EF in the forward pass · \"meeting\" read as \"not meeting\" · rounding **down** the number of sprints."
 ]
},
{
 "title": "Answer habits for 60 multiple-choice questions",
 "body": [
  "1. **First pass:** answer what you know at once. Mark calculations and doubtful ones.",
  "2. **Second pass:** calculations. **Third pass:** doubtful ones, with the clue table.",
  "3. Underline **NOT, EXCEPT, BEST, FIRST** and \"which **two**\".",
  "4. Remove options with *always, never, only, all*, unless it is a rule you know (e.g. **only** the PO cancels a sprint).",
  "5. Two options say the opposite? One of them is often the answer.",
  "6. \"What should the Scrum Master do?\" → coach, facilitate, remove. \"First step?\" → identify or analyse before acting.",
  "7. Leave nothing blank unless the paper says wrong answers cost marks.",
  "",
  "e.g. In a 90-minute exam, 60 questions give **1.5 minutes** each. If the 12 calculations take 3 minutes each (36 min), 54 minutes remain for 48 questions: about **1 minute** each. (Check your real duration; it was not given.)",
  "",
  "! Open book is slow: look up **numbers and lists**, not ideas. Put a tab on the pages of 5.8, 6.4, 7.6 and 9.4."
 ]
}
],

"sheet": [
{
 "chapter": "1",
 "title": "Project or not?",
 "main": "job → **project** → exploration",
 "from": "uncertainty grows from left to right",
 "watch": "Projects sit in the middle, not at the uncertain end.",
 "example": "payroll run · new payroll system · cure for cancer"
},
{
 "chapter": "1",
 "title": "Special about software",
 "main": "**invisibility · complexity · conformity · flexibility**",
 "watch": "Reliability and portability are not on this list.",
 "example": "\"What have I got for my money?\" = invisibility"
},
{
 "chapter": "1",
 "title": "Three project activities",
 "main": "feasibility study → planning → execution",
 "watch": "Plan only if the project is feasible."
},
{
 "chapter": "1",
 "title": "ISO 12207 life cycle",
 "main": "requirements → architecture → code and test → integration → qualification testing → installation → acceptance support",
 "watch": "Training = installation. Maintenance = acceptance support."
},
{
 "chapter": "1",
 "title": "SMART",
 "main": "Specific · Measurable · Achievable · Relevant · Time constrained",
 "watch": "R is **relevant**, not realistic.",
 "example": "\"Cut the reply time from 48 to 24 hours by 30 June.\""
},
{
 "chapter": "1",
 "title": "Project triangle",
 "main": "scope · time · cost",
 "from": "fix one, one slips, change the third",
 "watch": "Quality is not a corner.",
 "example": "date fixed and late → cut scope or add cost"
},
{
 "chapter": "1",
 "title": "Management activities",
 "main": "plan · organize · staff · direct · monitor · control · innovate · represent",
 "watch": "Monitoring checks. Controlling acts."
},
{
 "chapter": "1",
 "title": "Slide figures",
 "main": "⅓ successful · 82% late · 43% over budget",
 "from": "Standish Group",
 "watch": "Do not swap 82 and 43."
},
{
 "chapter": "2",
 "title": "Net profit",
 "main": "$\\text{net profit}=\\sum \\text{cash-flows}$",
 "symbols": "include the negative year 0",
 "watch": "Ignores when the money arrives.",
 "example": "−100 + 10 + 10 + 10 + 20 + 100 = 50"
},
{
 "chapter": "2",
 "title": "Payback period",
 "main": "first year with running total ≥ 0",
 "watch": "Read the **running total**, not the yearly amount.",
 "example": "slide project: year 5"
},
{
 "chapter": "2",
 "title": "ROI",
 "main": "$\\dfrac{\\text{average annual profit}}{\\text{total investment}}\\times 100$",
 "symbols": "average annual profit = net profit ÷ years",
 "watch": "Do not count year 0 as a year.",
 "example": "(50,000 ÷ 5) ÷ 100,000 = 10%"
},
{
 "chapter": "2",
 "title": "Discount factor",
 "main": "$\\dfrac{1}{(1+r)^t}$",
 "symbols": "r = rate as a decimal, t = years",
 "from": "undoing the interest of t years",
 "watch": "Year 0 has factor 1.",
 "example": "10%, 2 years: 0.8264"
},
{
 "chapter": "2",
 "title": "NPV",
 "main": "$\\sum \\dfrac{C_t}{(1+r)^t}$",
 "symbols": "$C_t$ = cash-flow in year t",
 "watch": "Positive = better than investing at rate r.",
 "example": "slide project at 10%: £618"
},
{
 "chapter": "2",
 "title": "IRR",
 "main": "the rate at which NPV = 0",
 "watch": "NPV positive at your rate → IRR is higher.",
 "example": "slide project: just above 10%"
},
{
 "chapter": "2",
 "title": "Decision tree",
 "main": "$EV=\\sum p_i\\times \\text{value}_i$",
 "symbols": "p = probability of an outcome",
 "watch": "Keep the minus signs. Add only inside one choice.",
 "example": "0.2 × (−100,000) + 0.8 × 75,000 = 40,000"
},
{
 "chapter": "2",
 "title": "Programme documents",
 "main": "mandate → brief → vision statement → blueprint",
 "watch": "Vision = new capability. Blueprint = changes needed."
},
{
 "chapter": "2",
 "title": "Portfolio",
 "main": "definition → management → optimization",
 "from": "record → assess → balance"
},
{
 "chapter": "2",
 "title": "Benefits",
 "main": "valued · quantified · not easily quantified",
 "watch": "A percentage without money is **not valued**.",
 "example": "\"complaints −15%\""
},
{
 "chapter": "3",
 "title": "Steps 0–4",
 "main": "0 select · 1 scope and objectives · 2 infrastructure · 3 characteristics · 4 products and activities",
 "watch": "Steps 1 and 2 can run in parallel."
},
{
 "chapter": "3",
 "title": "Steps 5–10",
 "main": "5 effort · 6 risks · 7 resources · 8 review · 9 execute · 10 lower level plans",
 "watch": "Steps 5 and 6 repeat for each activity."
},
{
 "chapter": "3",
 "title": "Step 1 questions",
 "main": "1.2 who is the boss? · 1.3 who is affected? · 1.5 how do we keep in contact?",
 "watch": "2.3 is \"where do I fit in?\""
},
{
 "chapter": "3",
 "title": "Product test",
 "main": "\"We now have a … \"",
 "from": "a product is the **result** of an activity",
 "watch": "Training, events and people's jobs are not products.",
 "example": "trained user ✓ · training ✗"
},
{
 "chapter": "3",
 "title": "PBS and PFD",
 "main": "PBS = which products · PFD = in which order",
 "watch": "A PBS shows no order."
},
{
 "chapter": "3",
 "title": "Product description",
 "main": "identity · description · derivation · composition · format · standards · quality criteria",
 "watch": "Derivation = based on. Composition = contains."
},
{
 "chapter": "3",
 "title": "Effort and elapsed time",
 "main": "elapsed = effort ÷ (people × share of time)",
 "watch": "Effort does not change when more people help.",
 "example": "12 person-days, half-time: 24 days"
},
{
 "chapter": "3",
 "title": "Risk words",
 "main": "reduction = before · contingency = after",
 "example": "\"If the server fails, we rent one\" = contingency"
},
{
 "chapter": "4",
 "title": "Rules of thumb",
 "main": "uncertainty high → **evolutionary** · complexity high → **incremental** · both low → **one-shot**",
 "watch": "Judge uncertainty first.",
 "example": "tight schedule: evolutionary or incremental"
},
{
 "chapter": "4",
 "title": "V/C ratio",
 "main": "$\\dfrac{V}{C}$, highest first",
 "symbols": "V = value to customer, C = cost to developers",
 "watch": "C = 0 goes first. Physical prerequisites come before ratios.",
 "example": "9 ÷ 4 = 2.25"
},
{
 "chapter": "4",
 "title": "Increment size",
 "main": "1%–5% of the project · 1 month, never more than 3",
 "watch": "Every step must give some benefit."
},
{
 "chapter": "4",
 "title": "MoSCoW",
 "main": "Must · Should · Could · Want",
 "watch": "Time-box is fixed: drop scope from the bottom."
},
{
 "chapter": "4",
 "title": "Time-box lengths",
 "main": "DSDM 2–6 weeks · XP 1–3 weeks · Scrum 1–4 weeks"
},
{
 "chapter": "4",
 "title": "RAD and JAD",
 "main": "RAD = prototypes · JAD = workshops with users",
 "watch": "J = joint."
},
{
 "chapter": "4",
 "title": "Prototypes",
 "main": "throw-away or evolutionary · vertical or horizontal",
 "watch": "Vertical = some features in full.",
 "example": "screens for all 10 functions = horizontal"
},
{
 "chapter": "4",
 "title": "Impossible combination",
 "main": "evolutionary installation needs evolutionary construction",
 "watch": "One-shot and incremental installation work with everything."
},
{
 "chapter": "4",
 "title": "Off-the-shelf",
 "main": "+ cheaper, exists, tested · − same as others, no code, one supplier",
 "watch": "You cannot change the code."
},
{
 "chapter": "5",
 "title": "Analogy distance",
 "main": "$d=\\sqrt{\\Delta I^2+\\Delta O^2}$",
 "symbols": "ΔI, ΔO = differences in inputs and outputs",
 "from": "Pythagoras",
 "watch": "**Smallest** distance wins.",
 "example": "differences 1 and 2: 2.24"
},
{
 "chapter": "5",
 "title": "IFPUG",
 "main": "$FP=\\sum \\text{count}\\times\\text{weight}$",
 "symbols": "EI 3/4/6 · EO 4/5/7 · EQ 3/4/6 · LIF 7/10/15 · EIF 5/7/10",
 "watch": "Other system's file = EIF.",
 "example": "slide payroll: 30 FP"
},
{
 "chapter": "5",
 "title": "Mark II",
 "main": "$0.58N_i+1.66N_e+0.26N_o$",
 "symbols": "inputs, entity types, outputs",
 "watch": "Entity **types**, not records.",
 "example": "8, 3, 5 → 10.92"
},
{
 "chapter": "5",
 "title": "COSMIC",
 "main": "$E+X+R+W$",
 "symbols": "entry, exit, read, write",
 "watch": "No weights. Read and write are storage only.",
 "example": "gate: 5 Cfsu"
},
{
 "chapter": "5",
 "title": "Effort from size",
 "main": "$\\text{effort}=\\dfrac{\\text{size}}{\\text{productivity}}$",
 "symbols": "productivity = FP per day",
 "watch": "Divide, do not multiply.",
 "example": "30 ÷ 5 = 6 days"
},
{
 "chapter": "5",
 "title": "COCOMO 81",
 "main": "$\\text{effort}=c\\times\\text{size}^k$",
 "symbols": "organic 2.4 / 1.05 · semi-detached 3.0 / 1.12 · embedded 3.6 / 1.20",
 "watch": "Size in **kloc**. Power first.",
 "example": "2.4 × 12^1.05^ = 32.6 pm"
},
{
 "chapter": "5",
 "title": "COCOMO II exponent",
 "main": "$sf=0.91+0.01\\sum SF$",
 "symbols": "PREC, FLEX, RESL, TEAM, PMAT",
 "watch": "Do not forget 0.01.",
 "example": "sum 17.57 → 1.0857"
},
{
 "chapter": "5",
 "title": "COCOMO II effort",
 "main": "$pm=2.94\\times\\text{size}^{sf}\\times\\prod em$",
 "symbols": "em = effort multipliers",
 "watch": "Scale factors are never multiplied.",
 "example": "10 kloc: 35.8 pm"
},
{
 "chapter": "5",
 "title": "Laws",
 "main": "Parkinson: work expands · Weinberg: quality suffers",
 "from": "over-estimate · under-estimate"
},
{
 "chapter": "5",
 "title": "No past data",
 "main": "→ **bottom-up**",
 "watch": "Top-down, analogy and COCOMO need past data.",
 "example": "stop at 1–2 weeks for one person"
},
{
 "chapter": "6",
 "title": "Forward pass",
 "main": "$EF=ES+\\text{duration}$",
 "symbols": "ES = **largest** EF before it",
 "from": "wait for the slowest",
 "watch": "First activities start at day 0.",
 "example": "EF 9, 12, 7 → ES 12"
},
{
 "chapter": "6",
 "title": "Backward pass",
 "main": "$LS=LF-\\text{duration}$",
 "symbols": "LF = **smallest** LS after it",
 "from": "serve the most urgent",
 "watch": "Last activities: LF = project end.",
 "example": "LS 14 and 11 → LF 11"
},
{
 "chapter": "6",
 "title": "Total float",
 "main": "$LF-ES-\\text{duration}$",
 "symbols": "delay without moving the project end",
 "watch": "Shared by the whole path.",
 "example": "30 − 5 − 10 = 15"
},
{
 "chapter": "6",
 "title": "Free float",
 "main": "$\\min(ES_{\\text{next}})-EF$",
 "symbols": "delay without moving any other activity",
 "example": "7 − 4 = 3"
},
{
 "chapter": "6",
 "title": "Interfering float",
 "main": "total float − free float",
 "example": "5 − 3 = 2"
},
{
 "chapter": "6",
 "title": "Critical path",
 "main": "float = 0 = longest path",
 "watch": "There can be more than one.",
 "example": "slide network: F → G, 13 weeks"
},
{
 "chapter": "6",
 "title": "Delay of the project",
 "main": "$\\max(0,\\;\\text{delay}-\\text{float})$",
 "watch": "After shortening, look for a new critical path.",
 "example": "5 late, float 2 → 3"
},
{
 "chapter": "6",
 "title": "Links",
 "main": "finish–start · start–start · finish–finish · start–finish",
 "watch": "Lag uses time, no resources.",
 "example": "20 + 7 + 1 = 28 days"
},
{
 "chapter": "6",
 "title": "PERT and CPM",
 "main": "PERT: activity in the box · CPM: activity on the arrow",
 "watch": "Milestones have zero duration."
},
{
 "chapter": "7",
 "title": "Risk exposure",
 "main": "$RE=\\text{damage}\\times\\text{probability}$",
 "from": "like an insurance premium",
 "watch": "A likely small risk can beat a rare big one.",
 "example": "£0.5m × 0.01 = £5,000"
},
{
 "chapter": "7",
 "title": "Risk reduction leverage",
 "main": "$\\dfrac{RE_{before}-RE_{after}}{\\text{cost of action}}$",
 "watch": "Above 1.00 = worth doing.",
 "example": "(2,000 − 1,000) ÷ 500 = 2"
},
{
 "chapter": "7",
 "title": "Expected time",
 "main": "$t_e=\\dfrac{a+4m+b}{6}$",
 "symbols": "a optimistic, m most likely, b pessimistic",
 "watch": "Not the simple average.",
 "example": "10, 12, 16 → 12.33"
},
{
 "chapter": "7",
 "title": "Standard deviation",
 "main": "$s=\\dfrac{b-a}{6}$",
 "example": "20 to 38 → 3"
},
{
 "chapter": "7",
 "title": "Chain",
 "main": "$\\sum t_e\\qquad \\sqrt{\\sum s^2}$",
 "from": "variances add up",
 "watch": "Never add the s values.",
 "example": "1, 1, 3 → 3.32"
},
{
 "chapter": "7",
 "title": "z value",
 "main": "$z=\\dfrac{T-t_e}{s}$",
 "symbols": "T = target",
 "watch": "The graph gives the risk of **missing** the target.",
 "example": "z = 1: 16% late, 84% on time"
},
{
 "chapter": "7",
 "title": "Buffer",
 "main": "$50\\%\\times\\sum \\text{comfort zones}$",
 "symbols": "comfort zone = safe estimate − most likely",
 "watch": "Not 50% of the durations.",
 "example": "5 and 1 → 3 weeks"
},
{
 "chapter": "7",
 "title": "Buffer zones",
 "main": "green: nothing · amber: formulate · red: execute",
 "from": "thirds of the buffer",
 "example": "45% used = amber"
},
{
 "chapter": "7",
 "title": "Strategies",
 "main": "accept · avoid · reduce · transfer · mitigate",
 "watch": "Insurance = transfer."
},
{
 "chapter": "7",
 "title": "Boehm pairs",
 "main": "gold plating → scrubbing · late changes → change control · real time → simulation"
},
{
 "chapter": "8",
 "title": "Smoothing",
 "main": "same work, lower peaks",
 "from": "move activities inside their float",
 "watch": "It does not reduce the work.",
 "example": "peak 5 → 3"
},
{
 "chapter": "8",
 "title": "Staff usage",
 "main": "$\\dfrac{\\text{work}}{\\text{people}\\times\\text{weeks}}$",
 "watch": "People are paid for the peak.",
 "example": "21 ÷ (3 × 8) = 87.5%"
},
{
 "chapter": "8",
 "title": "Burman",
 "main": "short critical · critical · short non-critical · least float · rest",
 "watch": "Short non-critical beats least float."
},
{
 "chapter": "8",
 "title": "Resolve a clash",
 "main": "use float · delay · move a resource · buy more",
 "watch": "Do not add links to the network: amend the dates."
},
{
 "chapter": "8",
 "title": "Resource type",
 "main": "members are interchangeable",
 "watch": "\"Software developers\" is too broad.",
 "example": "\"VB programmers\""
},
{
 "chapter": "8",
 "title": "Cost schedule",
 "main": "staff + overheads + usage charges",
 "watch": "A cumulative line never falls.",
 "example": "1,000 + 2 × 1,300 = 3,600"
},
{
 "chapter": "9",
 "title": "Schedule",
 "main": "$SV=EV-PV\\qquad SPI=\\dfrac{EV}{PV}$",
 "symbols": "EV = budget of work done, PV = budget of work due",
 "watch": "Negative or < 1 = **behind**.",
 "example": "13 − 19 = −6; 0.68"
},
{
 "chapter": "9",
 "title": "Cost",
 "main": "$CV=EV-AC\\qquad CPI=\\dfrac{EV}{AC}$",
 "symbols": "AC = real cost",
 "watch": "Negative or < 1 = **over** budget.",
 "example": "13 − 7 = 6; 1.86"
},
{
 "chapter": "9",
 "title": "Estimate at completion",
 "main": "$EAC=\\dfrac{BAC}{CPI}$",
 "symbols": "BAC = total budget",
 "watch": "Divide by CPI, not SPI.",
 "example": "19,000 ÷ 1.86 = 10,215"
},
{
 "chapter": "9",
 "title": "Unfinished work",
 "main": "50/50 · 0/100 · milestone · units",
 "watch": "50/50 = half at the start, half at the end.",
 "example": "two tasks of 8,000, one started: 12,000"
},
{
 "chapter": "9",
 "title": "Time variance",
 "main": "planned date − real date of the same EV",
 "example": "April → July = −3 months"
},
{
 "chapter": "9",
 "title": "RAG",
 "main": "green on target · amber recoverable · red only with difficulty",
 "watch": "Red is not \"impossible\"."
},
{
 "chapter": "9",
 "title": "Charts",
 "main": "Gantt = now · slip = line that bends · timeline = history of forecasts"
},
{
 "chapter": "9",
 "title": "Back on track",
 "main": "1 renegotiate · 2 shorten the critical path · 3 reconsider dependencies",
 "watch": "Non-critical work does not help."
},
{
 "chapter": "9",
 "title": "Exceptions",
 "main": "report (options) → sponsor chooses → plan → approval",
 "watch": "Report first, plan second."
},
{
 "chapter": "9",
 "title": "Change control",
 "main": "**user management** decides",
 "watch": "The developer only assesses cost and practicality."
},
{
 "chapter": "10",
 "title": "Contract types",
 "main": "fixed price · time and materials · price per unit",
 "watch": "Fixed: **supplier** carries the risk. T&M: **customer**."
},
{
 "chapter": "10",
 "title": "Price bands",
 "main": "each band at its own price, then add",
 "from": "like income tax",
 "watch": "Never price all units at the last band.",
 "example": "2,600 FP: 2,549,300"
},
{
 "chapter": "10",
 "title": "Value for money",
 "main": "$\\text{saving per month}\\times 12\\times\\text{years}$",
 "watch": "Compare with the cost of the feature.",
 "example": "4 h × 20 × 12 × 4 = 3,840"
},
{
 "chapter": "10",
 "title": "Tendering",
 "main": "open = any · restricted = invited · negotiated = one",
 "watch": "Negotiated suits extensions."
},
{
 "chapter": "10",
 "title": "Offer and acceptance",
 "main": "ITT → bid = offer → acceptance = contract",
 "watch": "The ITT is not the offer."
},
{
 "chapter": "10",
 "title": "MoA",
 "main": "agree the technical solution, then compare on price"
},
{
 "chapter": "10",
 "title": "Escrow",
 "main": "source code kept by a third party",
 "from": "supplier may go out of business",
 "watch": "Protects the customer."
},
{
 "chapter": "10",
 "title": "ISO 12207 processes",
 "main": "acquisition · supply · operation · maintenance · development"
},
{
 "chapter": "11",
 "title": "Taylor and Hawthorne",
 "main": "Taylor: best method + piece work · Hawthorne: attention",
 "watch": "Taylor's problem: group norms."
},
{
 "chapter": "11",
 "title": "Theory X and Y",
 "main": "X = control · Y = work is natural",
 "watch": "Beliefs of the **manager**."
},
{
 "chapter": "11",
 "title": "Eligible, suitable",
 "main": "eligible = qualifications · suitable = can do it",
 "watch": "Best hire: suitable, not eligible."
},
{
 "chapter": "11",
 "title": "Herzberg",
 "main": "hygiene (pay, conditions) · motivators (achievement)",
 "watch": "Pay is hygiene."
},
{
 "chapter": "11",
 "title": "Vroom",
 "main": "expectancy · instrumentality · perceived value",
 "from": "effort → performance → reward",
 "watch": "One at zero kills motivation."
},
{
 "chapter": "11",
 "title": "Oldham–Hackman",
 "main": "variety · identity · significance + autonomy · feedback",
 "watch": "The first three make work meaningful."
},
{
 "chapter": "11",
 "title": "Redesign",
 "main": "enlargement = more tasks · enrichment = more responsibility"
},
{
 "chapter": "11",
 "title": "Stress",
 "main": "ambiguity = unclear · conflict = torn",
 "watch": "Two bosses = conflict.",
 "example": "48 h limit · XP 40 h"
},
{
 "chapter": "11",
 "title": "Ethics",
 "main": "goes beyond the law",
 "watch": "Friedman: duty to the owners, within the law."
},
{
 "chapter": "12",
 "title": "Tuckman",
 "main": "forming · storming · norming · performing · adjourning",
 "watch": "Storming comes before norming."
},
{
 "chapter": "12",
 "title": "Belbin clues",
 "main": "plant = ideas · monitor-evaluator = judges · shaper = directs · co-ordinator = chairs",
 "watch": "Best people only (\"Apollo\") did badly."
},
{
 "chapter": "12",
 "title": "More Belbin",
 "main": "completer-finisher = finishes · implementer = dull work · resource investigator = finds"
},
{
 "chapter": "12",
 "title": "Group tasks",
 "main": "additive · compensatory · disjunctive · conjunctive",
 "from": "sum · average · one right answer · all parts"
},
{
 "chapter": "12",
 "title": "Delphi",
 "main": "experts → moderator → all, repeat",
 "from": "avoids dominant personalities",
 "watch": "They do not meet."
},
{
 "chapter": "12",
 "title": "Names",
 "main": "Weinberg = egoless · Brooks = chief programmer",
 "watch": "Often swapped."
},
{
 "chapter": "12",
 "title": "Dependencies",
 "main": "right time · right place · right thing",
 "symbols": "producer–customer · accessibility · usability"
},
{
 "chapter": "12",
 "title": "Communication",
 "main": "early: same time/same place · middle: same time/different place · late: different/different",
 "watch": "Chat = same time. Email = different time."
},
{
 "chapter": "12",
 "title": "Power",
 "main": "position: coercive, connection, legitimate, reward · personal: expert, information, referent",
 "watch": "Connection = position, information = personal."
},
{
 "chapter": "13",
 "title": "ISO 9126",
 "main": "functionality · reliability · usability · efficiency · maintainability · portability",
 "watch": "Security = functionality. Recoverability = reliability."
},
{
 "chapter": "13",
 "title": "Weighted score",
 "main": "$\\sum \\text{score}\\times\\text{importance}$",
 "watch": "Highest total wins.",
 "example": "A 17, B 19"
},
{
 "chapter": "13",
 "title": "Requirements for a process",
 "main": "entry · implementation · exit",
 "symbols": "before · during · to finish"
},
{
 "chapter": "13",
 "title": "Error cost",
 "main": "× 10 at coding · × 100 at maintenance",
 "example": "£50 → £500 → £5,000"
},
{
 "chapter": "13",
 "title": "CMMI",
 "main": "initial · repeatable · defined · managed · optimizing",
 "watch": "Risk management is level 3."
},
{
 "chapter": "13",
 "title": "ISO 15504 rating",
 "main": "N ≤ 15% · P ≤ 50% · L ≤ 85% · F > 85%",
 "watch": "It has a level 0; CMMI does not.",
 "example": "85% = L"
},
{
 "chapter": "13",
 "title": "V model",
 "main": "requirements ↔ acceptance · system design ↔ system test · program design ↔ program test"
},
{
 "chapter": "13",
 "title": "Two testers",
 "main": "$\\dfrac{N_1\\times N_2}{N_{12}}$",
 "symbols": "$N_{12}$ = found by both",
 "watch": "Subtract what is already found if asked \"how many remain\".",
 "example": "30 × 20 ÷ 15 = 40"
},
{
 "chapter": "13",
 "title": "Bug seeding",
 "main": "$\\dfrac{\\text{found}}{\\text{seeded found}}\\times\\text{seeded}$",
 "watch": "The result is an estimated total.",
 "example": "40 ÷ 5 × 10 = 80"
},
{
 "chapter": "13",
 "title": "Standards",
 "main": "9126 product · 9001 management system · 15504 assessment · 12207 processes"
},
{
 "chapter": "A",
 "title": "Roles",
 "main": "PO: what and order · Team: how much and how · SM: rules and impediments",
 "watch": "No project manager."
},
{
 "chapter": "A",
 "title": "Time-boxes",
 "main": "planning 8 h · daily 15 min · review 4 h · retrospective 3 h",
 "from": "sprint 1–4 weeks"
},
{
 "chapter": "A",
 "title": "Review or retrospective",
 "main": "review = product · retrospective = way of working",
 "watch": "Result of the review: a revised product backlog."
},
{
 "chapter": "A",
 "title": "Cancel a sprint",
 "main": "only the Product Owner",
 "from": "sprint goal is obsolete",
 "watch": "Unfinished work is no reason."
},
{
 "chapter": "A",
 "title": "Pillars and values",
 "main": "transparency, inspection, adaptation · courage, focus, commitment, respect, openness"
},
{
 "chapter": "A",
 "title": "Velocity",
 "main": "$\\sum \\text{points of finished stories}$",
 "watch": "No partial credit.",
 "example": "8 + 5 + 5 = 18"
},
{
 "chapter": "A",
 "title": "Sprints needed",
 "main": "$\\left\\lceil \\dfrac{\\text{points}}{\\text{velocity}}\\right\\rceil$",
 "watch": "Round **up**.",
 "example": "130 ÷ 20 = 6.5 → 7"
},
{
 "chapter": "A",
 "title": "Release plan",
 "main": "sprints × buffer × buffer + pre-release",
 "watch": "Multiply the buffers.",
 "example": "6 × 1.15 × 1.1 × 1.1 + 1 → 10"
},
{
 "chapter": "A",
 "title": "Burndown",
 "main": "above the ideal line = behind",
 "symbols": "$\\text{ideal}=P-d\\cdot P/D$",
 "example": "day 5: 24 left, ideal 21"
},
{
 "chapter": "A",
 "title": "INVEST",
 "main": "independent · negotiable · valuable · estimable · small · testable",
 "watch": "S = small, not specific."
},
{
 "chapter": "A",
 "title": "Ready and Done",
 "main": "DoR = may enter a sprint · DoD = may leave it",
 "watch": "90% done = not done."
},
{
 "chapter": "A",
 "title": "Planning poker",
 "main": "highest and lowest explain, then vote again",
 "watch": "Never average."
}
],

"which": [
{
 "chapter": "1",
 "title": "Which term?",
 "head": [
  "The question says …",
  "Answer"
 ],
 "rows": [
  [
   "Repeated, well understood work",
   "Job, not a project"
  ],
  [
   "Nobody knows whether it can work at all",
   "Exploration"
  ],
  [
   "\"I cannot see any progress\"",
   "Invisibility"
  ],
  [
   "Must fit the rules of people and organizations",
   "Conformity"
  ],
  [
   "Set of methods",
   "Methodology"
  ],
  [
   "Methods + dates + staff",
   "Plan"
  ],
  [
   "Checking on progress",
   "Monitoring"
  ],
  [
   "Acting to remedy a hold-up",
   "Controlling"
  ],
  [
   "Late, and the date is fixed",
   "Cut the scope or add cost"
  ]
 ]
},
{
 "chapter": "2",
 "title": "Which method?",
 "head": [
  "The question gives …",
  "Use"
 ],
 "rows": [
  [
   "\"How fast do we get the money back?\"",
   "Payback period"
  ],
  [
   "Profit compared with the investment, no timing",
   "ROI"
  ],
  [
   "A discount rate",
   "NPV"
  ],
  [
   "\"Which rate makes NPV zero?\"",
   "IRR"
  ],
  [
   "Probabilities and outcomes",
   "Expected value, decision tree"
  ],
  [
   "A group of projects with one common goal",
   "Programme"
  ],
  [
   "All current and planned projects of the organization",
   "Portfolio"
  ]
 ]
},
{
 "chapter": "3",
 "title": "Which step or tool?",
 "head": [
  "The question says …",
  "Answer"
 ],
 "rows": [
  [
   "\"Who is the boss of the project?\"",
   "Step 1"
  ],
  [
   "\"Where does this project fit in?\"",
   "Step 2"
  ],
  [
   "Hierarchy of products without order",
   "PBS"
  ],
  [
   "Order in which products are created",
   "PFD"
  ],
  [
   "\"What does it contain?\"",
   "Composition in a product description"
  ],
  [
   "All modules must be checked together first",
   "Check-point"
  ],
  [
   "Action **before** the risk happens",
   "Risk reduction"
  ],
  [
   "Action **after** the risk happens",
   "Contingency"
  ]
 ]
},
{
 "chapter": "4",
 "title": "Which approach?",
 "head": [
  "The situation",
  "Choose"
 ],
 "rows": [
  [
   "Requirements or technology uncertain",
   "Evolutionary"
  ],
  [
   "Complex, but well understood",
   "Incremental"
  ],
  [
   "Simple and well understood",
   "One-shot (waterfall)"
  ],
  [
   "Tight schedule",
   "Evolutionary or incremental"
  ],
  [
   "Code is thrown away after learning",
   "Throw-away prototype"
  ],
  [
   "Users and developers agree requirements in workshops",
   "JAD"
  ],
  [
   "Date fixed, features may drop",
   "Time-box with MoSCoW"
  ],
  [
   "Value and cost of each increment are given",
   "V/C ratio"
  ]
 ]
},
{
 "chapter": "5",
 "title": "Which formula?",
 "head": [
  "The question gives …",
  "Use"
 ],
 "rows": [
  [
   "Counts with low, medium, high complexity",
   "IFPUG weights"
  ],
  [
   "Input items, entity types, output items",
   "Mark II"
  ],
  [
   "Entry, exit, read, write",
   "COSMIC"
  ],
  [
   "Lines of code and \"organic / embedded\"",
   "COCOMO 81"
  ],
  [
   "Scale factors (PREC, FLEX …)",
   "COCOMO II"
  ],
  [
   "Old projects with inputs, outputs and effort",
   "Analogy: smallest distance"
  ],
  [
   "No data from past projects",
   "Bottom-up"
  ]
 ]
},
{
 "chapter": "6",
 "title": "Which calculation?",
 "head": [
  "The question asks …",
  "Use"
 ],
 "rows": [
  [
   "Earliest end of the project",
   "Forward pass, largest EF"
  ],
  [
   "Latest start of an activity",
   "Backward pass, LF − duration"
  ],
  [
   "Delay without moving the project end",
   "Total float"
  ],
  [
   "Delay without moving another activity",
   "Free float"
  ],
  [
   "New project end after a delay",
   "Old end + max(0, delay − float)"
  ],
  [
   "Which activity to shorten",
   "One on the critical path"
  ]
 ]
},
{
 "chapter": "7",
 "title": "Which formula?",
 "head": [
  "The question gives …",
  "Use"
 ],
 "rows": [
  [
   "Damage and probability",
   "Risk exposure"
  ],
  [
   "Exposure before and after, cost of the action",
   "RRL"
  ],
  [
   "Optimistic, most likely, pessimistic",
   "PERT: $t_e$ and $s$"
  ],
  [
   "A target date",
   "z value"
  ],
  [
   "Most likely and comfort estimates",
   "Critical chain, 50% buffer"
  ],
  [
   "\"We bought insurance\"",
   "Risk transfer"
  ]
 ]
},
{
 "chapter": "8",
 "title": "Which priority?",
 "head": [
  "The situation",
  "Answer"
 ],
 "rows": [
  [
   "\"Total float priority\"",
   "Smallest float first"
  ],
  [
   "\"Burman\"",
   "Shortest critical activities first"
  ],
  [
   "Peaks and gaps in the histogram",
   "Smoothing with float"
  ],
  [
   "A clash, end date fixed, no float left",
   "Additional resource: higher cost"
  ],
  [
   "Cost per week and running total",
   "Cost schedule"
  ]
 ]
},
{
 "chapter": "9",
 "title": "Which measure?",
 "head": [
  "The question asks …",
  "Use"
 ],
 "rows": [
  [
   "Ahead of or behind schedule?",
   "SV or SPI"
  ],
  [
   "Over or within budget?",
   "CV or CPI"
  ],
  [
   "What will it cost in the end?",
   "EAC = BAC ÷ CPI"
  ],
  [
   "Tasks that are half finished",
   "50/50 or 0/100 rule"
  ],
  [
   "Which chart shows the history of forecasts?",
   "Timeline chart"
  ],
  [
   "Which chart bends at late activities?",
   "Slip chart"
  ],
  [
   "Change of requirements after sign-off",
   "Change control procedure"
  ]
 ]
},
{
 "chapter": "10",
 "title": "Which contract or tender?",
 "head": [
  "The situation",
  "Choose"
 ],
 "rows": [
  [
   "Requirements clear and stable",
   "Fixed price"
  ],
  [
   "Requirements vague or changing",
   "Time and materials"
  ],
  [
   "Work can be counted, size uncertain",
   "Fixed price per unit"
  ],
  [
   "Any supplier may bid",
   "Open tendering"
  ],
  [
   "Only invited suppliers",
   "Restricted tendering"
  ],
  [
   "Extension by the same supplier",
   "Negotiated procedure"
  ],
  [
   "Technical solution agreed first, price later",
   "Memorandum of agreement"
  ],
  [
   "Supplier might go out of business",
   "Escrow"
  ]
 ]
},
{
 "chapter": "11",
 "title": "Which theory?",
 "head": [
  "The clue",
  "Answer"
 ],
 "rows": [
  [
   "Piece work, best method",
   "Taylor"
  ],
  [
   "Output rises because people get attention",
   "Hawthorne effect"
  ],
  [
   "\"People must be forced to work\"",
   "Theory X"
  ],
  [
   "Pay and working conditions",
   "Herzberg: hygiene factors"
  ],
  [
   "Sense of achievement",
   "Herzberg: motivators"
  ],
  [
   "\"Effort will not lead to results\"",
   "Vroom: low expectancy"
  ],
  [
   "\"Results will not be rewarded\"",
   "Vroom: low instrumentality"
  ],
  [
   "More tasks of the same level",
   "Job enlargement"
  ],
  [
   "More responsibility",
   "Job enrichment"
  ]
 ]
},
{
 "chapter": "12",
 "title": "Which term?",
 "head": [
  "The clue",
  "Answer"
 ],
 "rows": [
  [
   "Arguments about leadership",
   "Storming"
  ],
  [
   "Group rules appear",
   "Norming"
  ],
  [
   "One correct answer must be found",
   "Disjunctive task"
  ],
  [
   "All parts must be finished",
   "Conjunctive task"
  ],
  [
   "Somebody lets the others work",
   "Social loafing"
  ],
  [
   "Experts never meet",
   "Delphi"
  ],
  [
   "Power from a title",
   "Legitimate power"
  ],
  [
   "Power from special skills",
   "Expert power"
  ],
  [
   "Inexperienced staff, uncertain job",
   "Task-oriented leadership"
  ]
 ]
},
{
 "chapter": "13",
 "title": "Which quality or standard?",
 "head": [
  "The clue",
  "Answer"
 ],
 "rows": [
  [
   "Restoring data after a crash",
   "Recoverability → reliability"
  ],
  [
   "Unauthorized access",
   "Security → functionality"
  ],
  [
   "Runs next to other products on one server",
   "Co-existence → portability"
  ],
  [
   "Change here breaks nothing there",
   "Stability → maintainability"
  ],
  [
   "Quality of the **product**",
   "ISO 9126"
  ],
  [
   "Quality management **system**",
   "ISO 9001"
  ],
  [
   "**Assessing** processes",
   "ISO 15504 or CMMI"
  ],
  [
   "Known bugs inserted on purpose",
   "Bug seeding"
  ],
  [
   "Two testers with common errors",
   "$N_1N_2/N_{12}$"
  ]
 ]
},
{
 "chapter": "A",
 "title": "Which role, event or number?",
 "head": [
  "The question says …",
  "Answer"
 ],
 "rows": [
  [
   "Orders the backlog, cancels a sprint",
   "Product Owner"
  ],
  [
   "Removes impediments",
   "Scrum Master"
  ],
  [
   "Estimates, decides how much work to take",
   "Development Team"
  ],
  [
   "Inspects the increment",
   "Sprint review"
  ],
  [
   "Improves the way of working",
   "Retrospective"
  ],
  [
   "Points of the finished stories",
   "Velocity"
  ],
  [
   "Points ÷ velocity",
   "Sprints needed, round up"
  ],
  [
   "Story too big for one sprint",
   "Epic: split it"
  ]
 ]
}
],

"figures": {
 "scale": {
  "no": "1.1",
  "size": "md",
  "caption": "The more uncertain the outcome, the further to the right. Projects sit in the middle.",
  "svg": "<svg viewBox=\"0 0 700 170\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Job, project, exploration</title><defs><marker id=\"scale-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"24\" width=\"200\" height=\"66\" rx=\"8\" class=\"sv-box\"/><text x=\"120\" y=\"53\" text-anchor=\"middle\" class=\"sv-txb\">Job</text><text x=\"120\" y=\"70\" text-anchor=\"middle\" class=\"sv-mut\">well understood, repeated</text><rect x=\"250\" y=\"24\" width=\"200\" height=\"66\" rx=\"8\" class=\"sv-acc\"/><text x=\"350\" y=\"53\" text-anchor=\"middle\" class=\"sv-txb\">Project</text><text x=\"350\" y=\"70\" text-anchor=\"middle\" class=\"sv-mut\">planned, has a target</text><rect x=\"480\" y=\"24\" width=\"200\" height=\"66\" rx=\"8\" class=\"sv-gold\"/><text x=\"580\" y=\"53\" text-anchor=\"middle\" class=\"sv-txb\">Exploration</text><text x=\"580\" y=\"70\" text-anchor=\"middle\" class=\"sv-mut\">outcome very uncertain</text><line x1=\"30\" y1=\"120\" x2=\"670\" y2=\"120\" class=\"sv-ln\" marker-end=\"url(#scale-a)\"/><text x=\"350\" y=\"146\" text-anchor=\"middle\" class=\"sv-mut\">uncertainty of the outcome increases</text></svg>"
 },
 "triangle": {
  "no": "1.2",
  "size": "sm",
  "caption": "If one corner is under threat, one of the other two has to give.",
  "svg": "<svg viewBox=\"0 0 560 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Project triangle</title><defs><marker id=\"triangle-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M280,50 L110,220 L450,220 Z\" class=\"sv-dom\"/><circle cx=\"280\" cy=\"50\" r=\"7\" class=\"sv-pt\"/><circle cx=\"110\" cy=\"220\" r=\"7\" class=\"sv-pt\"/><circle cx=\"450\" cy=\"220\" r=\"7\" class=\"sv-pt\"/><text x=\"280\" y=\"32\" text-anchor=\"middle\" class=\"sv-txb\">Scope (of deliverables)</text><text x=\"110\" y=\"248\" text-anchor=\"middle\" class=\"sv-txb\">Time</text><text x=\"450\" y=\"248\" text-anchor=\"middle\" class=\"sv-txb\">Cost</text><text x=\"280\" y=\"165\" text-anchor=\"middle\" class=\"sv-mut\">success = objectives met</text></svg>"
 },
 "loop": {
  "no": "1.3",
  "size": "lg",
  "caption": "The control cycle. Data become information, information leads to decisions, decisions become actions.",
  "svg": "<svg viewBox=\"0 0 800 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Project control cycle</title><defs><marker id=\"loop-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"30\" width=\"175\" height=\"62\" rx=\"8\" class=\"sv-grey\"/><text x=\"107.5\" y=\"57\" text-anchor=\"middle\" class=\"sv-txb\">Real world</text><text x=\"107.5\" y=\"74\" text-anchor=\"middle\" class=\"sv-mut\">the project</text><rect x=\"215\" y=\"30\" width=\"175\" height=\"62\" rx=\"8\" class=\"sv-box\"/><text x=\"302.5\" y=\"57\" text-anchor=\"middle\" class=\"sv-txb\">Data</text><text x=\"302.5\" y=\"74\" text-anchor=\"middle\" class=\"sv-mut\">raw details</text><rect x=\"410\" y=\"30\" width=\"175\" height=\"62\" rx=\"8\" class=\"sv-acc\"/><text x=\"497.5\" y=\"57\" text-anchor=\"middle\" class=\"sv-txb\">Information</text><text x=\"497.5\" y=\"74\" text-anchor=\"middle\" class=\"sv-mut\">meaningful, useful</text><rect x=\"605\" y=\"30\" width=\"175\" height=\"62\" rx=\"8\" class=\"sv-gold\"/><text x=\"692.5\" y=\"57\" text-anchor=\"middle\" class=\"sv-txb\">Decisions / plans</text><text x=\"692.5\" y=\"74\" text-anchor=\"middle\" class=\"sv-mut\">compared with objectives</text><line x1=\"195\" y1=\"61\" x2=\"213\" y2=\"61\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><line x1=\"390\" y1=\"61\" x2=\"408\" y2=\"61\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><line x1=\"585\" y1=\"61\" x2=\"603\" y2=\"61\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><text x=\"205\" y=\"22\" text-anchor=\"middle\" class=\"sv-mut\">data collection</text><text x=\"400\" y=\"22\" text-anchor=\"middle\" class=\"sv-mut\">data processing</text><rect x=\"605\" y=\"150\" width=\"175\" height=\"52\" rx=\"8\" class=\"sv-box\"/><text x=\"692.5\" y=\"172\" text-anchor=\"middle\" class=\"sv-txb\">Modelling</text><text x=\"692.5\" y=\"189\" text-anchor=\"middle\" class=\"sv-mut\">“what if…?”</text><line x1=\"660\" y1=\"150\" x2=\"660\" y2=\"94\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><line x1=\"725\" y1=\"94\" x2=\"725\" y2=\"148\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><rect x=\"215\" y=\"150\" width=\"175\" height=\"52\" rx=\"8\" class=\"sv-okb\"/><text x=\"302.5\" y=\"172\" text-anchor=\"middle\" class=\"sv-txb\">Actions</text><text x=\"302.5\" y=\"189\" text-anchor=\"middle\" class=\"sv-mut\">implementation</text><path d=\"M605,80 L595,80 L595,176 L392,176\" class=\"sv-ln\" marker-end=\"url(#loop-a)\"/><path d=\"M215,176 L107,176 L107,94\" class=\"sv-ln2\" marker-end=\"url(#loop-a)\"/></svg>"
 },
 "cashflow": {
  "no": "2.1",
  "size": "md",
  "caption": "Cash-flow is negative during development, positive in operation, and may dip again at decommissioning.",
  "svg": "<svg viewBox=\"0 0 760 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Life-cycle cash flow</title><defs><marker id=\"cashflow-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"50\" y1=\"130\" x2=\"730\" y2=\"130\" class=\"sv-ln\" marker-end=\"url(#cashflow-a)\"/><line x1=\"50\" y1=\"225\" x2=\"50\" y2=\"25\" class=\"sv-ln\" marker-end=\"url(#cashflow-a)\"/><path d=\"M50,130 C90,130 110,205 170,205 C230,205 240,150 280,110 C330,55 380,50 450,50 C540,50 580,90 630,130 C655,155 675,170 700,165\" class=\"sv-ln2\"/><text x=\"165\" y=\"224\" text-anchor=\"middle\" class=\"sv-bad-t\">development costs</text><text x=\"450\" y=\"40\" text-anchor=\"middle\" class=\"sv-ok-t\">income from the system</text><text x=\"690\" y=\"190\" text-anchor=\"middle\" class=\"sv-bad-t\">decommissioning</text><text x=\"735\" y=\"120\" text-anchor=\"end\" class=\"sv-mut\">time</text><text x=\"58\" y=\"24\" text-anchor=\"start\" class=\"sv-mut\">income</text><text x=\"58\" y=\"240\" text-anchor=\"start\" class=\"sv-mut\">expenditure</text><line x1=\"270\" y1=\"130\" x2=\"270\" y2=\"60\" class=\"sv-grid\" stroke-dasharray=\"4 4\"/><text x=\"270\" y=\"54\" text-anchor=\"middle\" class=\"sv-mut\">release</text></svg>"
 },
 "discount": {
  "no": "2.2",
  "size": "md",
  "caption": "£100 received after t years is worth less today (discount rate 10%).",
  "svg": "<svg viewBox=\"0 0 640 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Present value of 100 pounds</title><defs><marker id=\"discount-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"50\" y1=\"195\" x2=\"620\" y2=\"195\" class=\"sv-ln\"/><rect x=\"70\" y=\"45\" width=\"56\" height=\"150\" rx=\"3\" class=\"sv-okb\"/><text x=\"98\" y=\"37\" text-anchor=\"middle\" class=\"sv-txb\">£100</text><text x=\"98\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">today</text><rect x=\"162\" y=\"58.6364\" width=\"56\" height=\"136.364\" rx=\"3\" class=\"sv-acc\"/><text x=\"190\" y=\"50.6364\" text-anchor=\"middle\" class=\"sv-txb\">£90.91</text><text x=\"190\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">1 year</text><rect x=\"254\" y=\"71.0331\" width=\"56\" height=\"123.967\" rx=\"3\" class=\"sv-acc\"/><text x=\"282\" y=\"63.0331\" text-anchor=\"middle\" class=\"sv-txb\">£82.64</text><text x=\"282\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">2 years</text><rect x=\"346\" y=\"82.3028\" width=\"56\" height=\"112.697\" rx=\"3\" class=\"sv-acc\"/><text x=\"374\" y=\"74.3028\" text-anchor=\"middle\" class=\"sv-txb\">£75.13</text><text x=\"374\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">3 years</text><rect x=\"438\" y=\"92.548\" width=\"56\" height=\"102.452\" rx=\"3\" class=\"sv-acc\"/><text x=\"466\" y=\"84.548\" text-anchor=\"middle\" class=\"sv-txb\">£68.30</text><text x=\"466\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">4 years</text><rect x=\"530\" y=\"101.862\" width=\"56\" height=\"93.1382\" rx=\"3\" class=\"sv-acc\"/><text x=\"558\" y=\"93.8618\" text-anchor=\"middle\" class=\"sv-txb\">£62.09</text><text x=\"558\" y=\"213\" text-anchor=\"middle\" class=\"sv-mut\">5 years</text><text x=\"335\" y=\"234\" text-anchor=\"middle\" class=\"sv-mut\">when you receive the money</text></svg>"
 },
 "decision": {
  "no": "2.3",
  "size": "md",
  "caption": "Multiply along each branch, add inside each choice, then take the higher expected value.",
  "svg": "<svg viewBox=\"0 0 700 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Decision tree</title><defs><marker id=\"decision-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"112\" width=\"36\" height=\"36\" rx=\"4\" class=\"sv-gold\"/><text x=\"38\" y=\"135\" text-anchor=\"middle\" class=\"sv-txb\">D</text><line x1=\"56\" y1=\"130\" x2=\"206\" y2=\"66\" class=\"sv-ln2\"/><circle cx=\"214\" cy=\"66\" r=\"9\" class=\"sv-ptw\"/><text x=\"118\" y=\"70\" text-anchor=\"middle\" class=\"sv-txb\">Extend</text><line x1=\"223\" y1=\"66\" x2=\"440\" y2=\"36\" class=\"sv-ln\"/><text x=\"332\" y=\"39\" text-anchor=\"middle\" class=\"sv-mut\">expansion (0.2)</text><text x=\"450\" y=\"41\" text-anchor=\"start\" class=\"sv-mono\">−£100,000</text><line x1=\"223\" y1=\"66\" x2=\"440\" y2=\"98\" class=\"sv-ln\"/><text x=\"332\" y=\"102\" text-anchor=\"middle\" class=\"sv-mut\">no expansion (0.8)</text><text x=\"450\" y=\"103\" text-anchor=\"start\" class=\"sv-mono\">£75,000</text><text x=\"690\" y=\"71\" text-anchor=\"end\" class=\"sv-ok-t\">EV = £40,000</text><line x1=\"56\" y1=\"130\" x2=\"206\" y2=\"194\" class=\"sv-ln\"/><circle cx=\"214\" cy=\"194\" r=\"9\" class=\"sv-ptw\"/><text x=\"118\" y=\"198\" text-anchor=\"middle\" class=\"sv-txb\">Replace</text><line x1=\"223\" y1=\"194\" x2=\"440\" y2=\"164\" class=\"sv-ln\"/><text x=\"332\" y=\"167\" text-anchor=\"middle\" class=\"sv-mut\">expansion (0.2)</text><text x=\"450\" y=\"169\" text-anchor=\"start\" class=\"sv-mono\">£250,000</text><line x1=\"223\" y1=\"194\" x2=\"440\" y2=\"226\" class=\"sv-ln\"/><text x=\"332\" y=\"230\" text-anchor=\"middle\" class=\"sv-mut\">no expansion (0.8)</text><text x=\"450\" y=\"231\" text-anchor=\"start\" class=\"sv-mono\">−£50,000</text><text x=\"690\" y=\"199\" text-anchor=\"end\" class=\"sv-mut\">EV = £10,000</text></svg>"
 },
 "stepwise": {
  "no": "3.1",
  "size": "lg",
  "caption": "Steps 1 and 2 run side by side; steps 5 and 6 are repeated for each activity.",
  "svg": "<svg viewBox=\"0 0 820 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Step Wise planning overview</title><defs><marker id=\"stepwise-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"20\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-grey\"/><text x=\"95\" y=\"47.5\" text-anchor=\"middle\" class=\"sv-txb\">0. Select project</text><rect x=\"230\" y=\"20\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"305\" y=\"47.5\" text-anchor=\"middle\" class=\"sv-txb\">1. Scope, objectives</text><rect x=\"230\" y=\"90\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"305\" y=\"117.5\" text-anchor=\"middle\" class=\"sv-txb\">2. Infrastructure</text><rect x=\"440\" y=\"20\" width=\"160\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"520\" y=\"47.5\" text-anchor=\"middle\" class=\"sv-txb\">3. Characteristics</text><rect x=\"440\" y=\"90\" width=\"160\" height=\"46\" rx=\"8\" class=\"sv-acc\"/><text x=\"520\" y=\"117.5\" text-anchor=\"middle\" class=\"sv-txb\">4. Products, activities</text><rect x=\"650\" y=\"90\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-gold\"/><text x=\"725\" y=\"117.5\" text-anchor=\"middle\" class=\"sv-txb\">5. Estimate effort</text><rect x=\"650\" y=\"160\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-gold\"/><text x=\"725\" y=\"187.5\" text-anchor=\"middle\" class=\"sv-txb\">6. Activity risks</text><rect x=\"440\" y=\"160\" width=\"160\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"520\" y=\"187.5\" text-anchor=\"middle\" class=\"sv-txb\">7. Allocate resources</text><rect x=\"230\" y=\"160\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"305\" y=\"187.5\" text-anchor=\"middle\" class=\"sv-txb\">8. Review, publicize</text><rect x=\"20\" y=\"160\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-okb\"/><text x=\"95\" y=\"187.5\" text-anchor=\"middle\" class=\"sv-txb\">9. Execute plan</text><rect x=\"20\" y=\"235\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"262.5\" text-anchor=\"middle\" class=\"sv-txb\">10. Lower level plans</text><line x1=\"170\" y1=\"43\" x2=\"228\" y2=\"43\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><path d=\"M170,43 L200,43 L200,113 L228,113\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"380\" y1=\"43\" x2=\"438\" y2=\"43\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><path d=\"M380,113 L410,113 L410,55 L438,55\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"520\" y1=\"66\" x2=\"520\" y2=\"88\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"600\" y1=\"113\" x2=\"648\" y2=\"113\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"725\" y1=\"136\" x2=\"725\" y2=\"158\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"650\" y1=\"183\" x2=\"602\" y2=\"183\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"440\" y1=\"183\" x2=\"382\" y2=\"183\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"230\" y1=\"183\" x2=\"172\" y2=\"183\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><line x1=\"95\" y1=\"206\" x2=\"95\" y2=\"233\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><path d=\"M170,258 L305,258 L305,208\" class=\"sv-ln\" marker-end=\"url(#stepwise-a)\"/><text x=\"320\" y=\"254\" text-anchor=\"start\" class=\"sv-mut\">review again</text><path d=\"M800,183 L812,183 L812,113 L802,113\" class=\"sv-lnbad\" marker-end=\"url(#stepwise-a)\"/><text x=\"806\" y=\"234\" text-anchor=\"end\" class=\"sv-bad-t\">repeat for each activity</text></svg>"
 },
 "checkpoint": {
  "no": "3.2",
  "size": "md",
  "caption": "No module may be coded until all three designs have been checked together.",
  "svg": "<svg viewBox=\"0 0 700 210\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>A check-point in the activity network</title><defs><marker id=\"checkpoint-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"20\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"46.5\" text-anchor=\"middle\" class=\"sv-txb\">Design module A</text><rect x=\"530\" y=\"20\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"605\" y=\"46.5\" text-anchor=\"middle\" class=\"sv-txb\">Code module A</text><line x1=\"170\" y1=\"42\" x2=\"296\" y2=\"104\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><line x1=\"404\" y1=\"104\" x2=\"528\" y2=\"42\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><rect x=\"20\" y=\"82\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"108.5\" text-anchor=\"middle\" class=\"sv-txb\">Design module B</text><rect x=\"530\" y=\"82\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"605\" y=\"108.5\" text-anchor=\"middle\" class=\"sv-txb\">Code module B</text><line x1=\"170\" y1=\"104\" x2=\"296\" y2=\"104\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><line x1=\"404\" y1=\"104\" x2=\"528\" y2=\"104\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><rect x=\"20\" y=\"144\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"170.5\" text-anchor=\"middle\" class=\"sv-txb\">Design module C</text><rect x=\"530\" y=\"144\" width=\"150\" height=\"44\" rx=\"8\" class=\"sv-box\"/><text x=\"605\" y=\"170.5\" text-anchor=\"middle\" class=\"sv-txb\">Code module C</text><line x1=\"170\" y1=\"166\" x2=\"296\" y2=\"104\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><line x1=\"404\" y1=\"104\" x2=\"528\" y2=\"166\" class=\"sv-ln\" marker-end=\"url(#checkpoint-a)\"/><rect x=\"298\" y=\"78\" width=\"106\" height=\"52\" rx=\"8\" class=\"sv-gold\"/><text x=\"351\" y=\"108.5\" text-anchor=\"middle\" class=\"sv-txb\">Check-point</text></svg>"
 },
 "waterfall": {
  "no": "4.1",
  "size": "md",
  "caption": "The waterfall: each stage is finished and signed off before the next one starts. Going back is limited.",
  "svg": "<svg viewBox=\"0 0 760 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Waterfall model</title><defs><marker id=\"waterfall-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"10\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-acc\"/><text x=\"85\" y=\"28.5\" text-anchor=\"middle\" class=\"sv-txb\">Feasibility study</text><path d=\"M160,24 L176,24 L176,43\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"92\" y=\"45\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-box\"/><text x=\"167\" y=\"63.5\" text-anchor=\"middle\" class=\"sv-txb\">User requirements</text><path d=\"M242,59 L258,59 L258,78\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"174\" y=\"80\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-acc\"/><text x=\"249\" y=\"98.5\" text-anchor=\"middle\" class=\"sv-txb\">Analysis</text><path d=\"M324,94 L340,94 L340,113\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"256\" y=\"115\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-box\"/><text x=\"331\" y=\"133.5\" text-anchor=\"middle\" class=\"sv-txb\">System design</text><path d=\"M406,129 L422,129 L422,148\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"338\" y=\"150\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-acc\"/><text x=\"413\" y=\"168.5\" text-anchor=\"middle\" class=\"sv-txb\">Program design</text><path d=\"M488,164 L504,164 L504,183\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"420\" y=\"185\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-box\"/><text x=\"495\" y=\"203.5\" text-anchor=\"middle\" class=\"sv-txb\">Coding</text><path d=\"M570,199 L586,199 L586,218\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"502\" y=\"220\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-acc\"/><text x=\"577\" y=\"238.5\" text-anchor=\"middle\" class=\"sv-txb\">Testing</text><path d=\"M652,234 L668,234 L668,253\" class=\"sv-ln\" marker-end=\"url(#waterfall-a)\"/><rect x=\"584\" y=\"255\" width=\"150\" height=\"28\" rx=\"8\" class=\"sv-box\"/><text x=\"659\" y=\"273.5\" text-anchor=\"middle\" class=\"sv-txb\">Operation</text></svg>"
 },
 "proto": {
  "no": "4.2",
  "size": "md",
  "caption": "Rows are layers of the system, columns are features. The filled cells are built.",
  "svg": "<svg viewBox=\"0 0 660 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Vertical and horizontal prototypes</title><defs><marker id=\"proto-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"30\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"75\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"120\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"165\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"210\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"255\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"30\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"75\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"120\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"165\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"210\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"255\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"30\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"75\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"120\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"165\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"210\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"255\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"30\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"75\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"120\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"165\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"210\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"255\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><text x=\"164\" y=\"186\" text-anchor=\"middle\" class=\"sv-txb\">Vertical: some features in full</text><rect x=\"360\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"405\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"450\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"495\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"540\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"585\" y=\"20\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-acc\"/><rect x=\"360\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"405\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"450\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"495\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"540\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"585\" y=\"56\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"360\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"405\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"450\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"495\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"540\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"585\" y=\"92\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"360\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"405\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"450\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"495\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"540\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><rect x=\"585\" y=\"128\" width=\"42\" height=\"33\" rx=\"3\" class=\"sv-box\"/><text x=\"494\" y=\"186\" text-anchor=\"middle\" class=\"sv-txb\">Horizontal: all features in outline</text><text x=\"330\" y=\"212\" text-anchor=\"middle\" class=\"sv-mut\">top row = screens · lower rows = logic and data</text></svg>"
 },
 "approach": {
  "no": "4.3",
  "size": "md",
  "caption": "Ask about uncertainty first. Complexity matters only when uncertainty is low.",
  "svg": "<svg viewBox=\"0 0 760 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Choosing an approach</title><defs><marker id=\"approach-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M120,30 L212,70 L120,110 L28,70 Z\" class=\"sv-dec\"/><text x=\"120\" y=\"67\" text-anchor=\"middle\" class=\"sv-txb\">Uncertainty</text><text x=\"120\" y=\"84\" text-anchor=\"middle\" class=\"sv-txb\">high?</text><path d=\"M400,30 L492,70 L400,110 L308,70 Z\" class=\"sv-dec\"/><text x=\"400\" y=\"67\" text-anchor=\"middle\" class=\"sv-txb\">Complexity</text><text x=\"400\" y=\"84\" text-anchor=\"middle\" class=\"sv-txb\">high?</text><line x1=\"212\" y1=\"70\" x2=\"306\" y2=\"70\" class=\"sv-ln\" marker-end=\"url(#approach-a)\"/><text x=\"258\" y=\"62\" text-anchor=\"middle\" class=\"sv-guard\">no</text><line x1=\"120\" y1=\"110\" x2=\"120\" y2=\"150\" class=\"sv-ln\" marker-end=\"url(#approach-a)\"/><text x=\"136\" y=\"134\" text-anchor=\"start\" class=\"sv-guard\">yes</text><rect x=\"35\" y=\"152\" width=\"170\" height=\"48\" rx=\"8\" class=\"sv-acc\"/><text x=\"120\" y=\"180.5\" text-anchor=\"middle\" class=\"sv-txb\">Evolutionary</text><line x1=\"400\" y1=\"110\" x2=\"400\" y2=\"150\" class=\"sv-ln\" marker-end=\"url(#approach-a)\"/><text x=\"416\" y=\"134\" text-anchor=\"start\" class=\"sv-guard\">yes</text><rect x=\"315\" y=\"152\" width=\"170\" height=\"48\" rx=\"8\" class=\"sv-acc\"/><text x=\"400\" y=\"180.5\" text-anchor=\"middle\" class=\"sv-txb\">Incremental</text><line x1=\"492\" y1=\"70\" x2=\"566\" y2=\"70\" class=\"sv-ln\" marker-end=\"url(#approach-a)\"/><text x=\"528\" y=\"62\" text-anchor=\"middle\" class=\"sv-guard\">no</text><rect x=\"568\" y=\"46\" width=\"170\" height=\"48\" rx=\"8\" class=\"sv-acc\"/><text x=\"653\" y=\"74.5\" text-anchor=\"middle\" class=\"sv-txb\">One-shot</text><text x=\"653\" y=\"140\" text-anchor=\"middle\" class=\"sv-mut\">tight schedule?</text><text x=\"653\" y=\"158\" text-anchor=\"middle\" class=\"sv-mut\">evolutionary or incremental</text></svg>"
 },
 "updown": {
  "no": "5.1",
  "size": "md",
  "caption": "Bottom-up adds small estimates. Top-down divides one overall estimate.",
  "svg": "<svg viewBox=\"0 0 760 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Bottom-up and top-down</title><defs><marker id=\"updown-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"120\" y=\"34\" width=\"140\" height=\"44\" rx=\"8\" class=\"sv-acc\"/><text x=\"190\" y=\"60.5\" text-anchor=\"middle\" class=\"sv-txb\">Project: 19 days</text><rect x=\"20\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"74\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">screens</text><text x=\"74\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">6 days</text><line x1=\"74\" y1=\"140\" x2=\"190\" y2=\"80\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><rect x=\"135\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"189\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">database</text><text x=\"189\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">8 days</text><line x1=\"189\" y1=\"140\" x2=\"190\" y2=\"80\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><rect x=\"250\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"304\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">tests</text><text x=\"304\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">5 days</text><line x1=\"304\" y1=\"140\" x2=\"190\" y2=\"80\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><text x=\"190\" y=\"20\" text-anchor=\"middle\" class=\"sv-txb\">Bottom-up</text><text x=\"190\" y=\"212\" text-anchor=\"middle\" class=\"sv-mut\">estimate the leaves, then add</text><rect x=\"500\" y=\"34\" width=\"140\" height=\"44\" rx=\"8\" class=\"sv-acc\"/><text x=\"570\" y=\"60.5\" text-anchor=\"middle\" class=\"sv-txb\">Project: 100 days</text><rect x=\"400\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"454\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">design 30%</text><text x=\"454\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">30 days</text><line x1=\"570\" y1=\"78\" x2=\"454\" y2=\"138\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><rect x=\"515\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"569\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">code 30%</text><text x=\"569\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">30 days</text><line x1=\"570\" y1=\"78\" x2=\"569\" y2=\"138\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><rect x=\"630\" y=\"140\" width=\"108\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"684\" y=\"160\" text-anchor=\"middle\" class=\"sv-txb\">test 40%</text><text x=\"684\" y=\"177\" text-anchor=\"middle\" class=\"sv-mut\">40 days</text><line x1=\"570\" y1=\"78\" x2=\"684\" y2=\"138\" class=\"sv-ln2\" marker-end=\"url(#updown-a)\"/><text x=\"570\" y=\"20\" text-anchor=\"middle\" class=\"sv-txb\">Top-down</text><text x=\"570\" y=\"212\" text-anchor=\"middle\" class=\"sv-mut\">divide in proportion</text></svg>"
 },
 "cosmic": {
  "no": "5.2",
  "size": "md",
  "caption": "Every arrow that crosses the boundary of the component counts 1 Cfsu.",
  "svg": "<svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>COSMIC data movements</title><defs><marker id=\"cosmic-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"75\" width=\"140\" height=\"60\" rx=\"8\" class=\"sv-grey\"/><text x=\"90\" y=\"101\" text-anchor=\"middle\" class=\"sv-txb\">Higher layer</text><text x=\"90\" y=\"118\" text-anchor=\"middle\" class=\"sv-txb\">or peer</text><rect x=\"250\" y=\"60\" width=\"150\" height=\"90\" rx=\"8\" class=\"sv-acc\"/><text x=\"325\" y=\"101\" text-anchor=\"middle\" class=\"sv-txb\">Software</text><text x=\"325\" y=\"118\" text-anchor=\"middle\" class=\"sv-txb\">component</text><rect x=\"490\" y=\"75\" width=\"130\" height=\"60\" rx=\"8\" class=\"sv-gold\"/><text x=\"555\" y=\"101\" text-anchor=\"middle\" class=\"sv-txb\">Persistent</text><text x=\"555\" y=\"118\" text-anchor=\"middle\" class=\"sv-txb\">storage</text><line x1=\"160\" y1=\"90\" x2=\"248\" y2=\"90\" class=\"sv-ln2\" marker-end=\"url(#cosmic-a)\"/><text x=\"204\" y=\"80\" text-anchor=\"middle\" class=\"sv-acc-t\">Entry (E)</text><line x1=\"250\" y1=\"124\" x2=\"162\" y2=\"124\" class=\"sv-ln2\" marker-end=\"url(#cosmic-a)\"/><text x=\"204\" y=\"144\" text-anchor=\"middle\" class=\"sv-acc-t\">Exit (X)</text><line x1=\"490\" y1=\"90\" x2=\"402\" y2=\"90\" class=\"sv-ln2\" marker-end=\"url(#cosmic-a)\"/><text x=\"446\" y=\"80\" text-anchor=\"middle\" class=\"sv-acc-t\">Read (R)</text><line x1=\"400\" y1=\"124\" x2=\"488\" y2=\"124\" class=\"sv-ln2\" marker-end=\"url(#cosmic-a)\"/><text x=\"446\" y=\"144\" text-anchor=\"middle\" class=\"sv-acc-t\">Write (W)</text><text x=\"320\" y=\"200\" text-anchor=\"middle\" class=\"sv-mono\">size = E + X + R + W</text></svg>"
 },
 "cocomo": {
  "no": "5.3",
  "size": "md",
  "caption": "Effort grows faster than size, and most quickly for embedded systems.",
  "svg": "<svg viewBox=\"0 0 680 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>COCOMO 81 effort curves</title><defs><marker id=\"cocomo-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"60\" y1=\"250\" x2=\"640\" y2=\"250\" class=\"sv-ln\" marker-end=\"url(#cocomo-a)\"/><line x1=\"60\" y1=\"250\" x2=\"60\" y2=\"20\" class=\"sv-ln\" marker-end=\"url(#cocomo-a)\"/><text x=\"60\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">0</text><text x=\"168\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">20</text><line x1=\"168\" y1=\"250\" x2=\"168\" y2=\"30\" class=\"sv-grid\"/><text x=\"276\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">40</text><line x1=\"276\" y1=\"250\" x2=\"276\" y2=\"30\" class=\"sv-grid\"/><text x=\"384\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">60</text><line x1=\"384\" y1=\"250\" x2=\"384\" y2=\"30\" class=\"sv-grid\"/><text x=\"492\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">80</text><line x1=\"492\" y1=\"250\" x2=\"492\" y2=\"30\" class=\"sv-grid\"/><text x=\"600\" y=\"268\" text-anchor=\"middle\" class=\"sv-mut\">100</text><line x1=\"600\" y1=\"250\" x2=\"600\" y2=\"30\" class=\"sv-grid\"/><line x1=\"60\" y1=\"195\" x2=\"610\" y2=\"195\" class=\"sv-grid\"/><text x=\"52\" y=\"199\" text-anchor=\"end\" class=\"sv-mut\">100</text><line x1=\"60\" y1=\"140\" x2=\"610\" y2=\"140\" class=\"sv-grid\"/><text x=\"52\" y=\"144\" text-anchor=\"end\" class=\"sv-mut\">200</text><line x1=\"60\" y1=\"85\" x2=\"610\" y2=\"85\" class=\"sv-grid\"/><text x=\"52\" y=\"89\" text-anchor=\"end\" class=\"sv-mut\">300</text><line x1=\"60\" y1=\"30\" x2=\"610\" y2=\"30\" class=\"sv-grid\"/><text x=\"52\" y=\"34\" text-anchor=\"end\" class=\"sv-mut\">400</text><path d=\"M60.0,250.0 L70.8,247.3 L81.6,244.3 L92.4,241.3 L103.2,238.3 L114.0,235.2 L124.8,232.1 L135.6,228.9 L146.4,225.7 L157.2,222.5 L168.0,219.3 L178.8,216.1 L189.6,212.9 L200.4,209.6 L211.2,206.3 L222.0,203.1 L232.8,199.8 L243.6,196.5 L254.4,193.2 L265.2,189.8 L276.0,186.5 L286.8,183.2 L297.6,179.8 L308.4,176.5 L319.2,173.1 L330.0,169.7 L340.8,166.4 L351.6,163.0 L362.4,159.6 L373.2,156.2 L384.0,152.8 L394.8,149.4 L405.6,146.0 L416.4,142.6 L427.2,139.2 L438.0,135.7 L448.8,132.3 L459.6,128.9 L470.4,125.4 L481.2,122.0 L492.0,118.5 L502.8,115.1 L513.6,111.6 L524.4,108.2 L535.2,104.7 L546.0,101.2 L556.8,97.8 L567.6,94.3 L578.4,90.8 L589.2,87.3 L600.0,83.8\" class=\"sv-lnok\"/><text x=\"606\" y=\"87.8218\" text-anchor=\"start\" class=\"sv-ok-t\">organic</text><path d=\"M60.0,250.0 L70.8,246.4 L81.6,242.2 L92.4,237.7 L103.2,233.1 L114.0,228.2 L124.8,223.3 L135.6,218.3 L146.4,213.2 L157.2,208.0 L168.0,202.7 L178.8,197.4 L189.6,192.0 L200.4,186.6 L211.2,181.1 L222.0,175.6 L232.8,170.0 L243.6,164.3 L254.4,158.7 L265.2,153.0 L276.0,147.2 L286.8,141.5 L297.6,135.7 L308.4,129.8 L319.2,124.0 L330.0,118.1 L340.8,112.1 L351.6,106.2 L362.4,100.2 L373.2,94.2 L384.0,88.2 L394.8,82.1 L405.6,76.1 L416.4,70.0 L427.2,63.8 L438.0,57.7 L448.8,51.5 L459.6,45.3 L470.4,39.1 L481.2,32.9 L492.0,26.7\" class=\"sv-ln2\"/><text x=\"466\" y=\"34.6712\" text-anchor=\"end\" class=\"sv-acc-t\">semi-detached</text><path d=\"M60.0,250.0 L70.8,245.5 L81.6,239.5 L92.4,233.0 L103.2,226.0 L114.0,218.6 L124.8,210.9 L135.6,203.0 L146.4,194.8 L157.2,186.5 L168.0,177.9 L178.8,169.2 L189.6,160.3 L200.4,151.2 L211.2,142.0 L222.0,132.7 L232.8,123.3 L243.6,113.7 L254.4,104.0 L265.2,94.3 L276.0,84.4 L286.8,74.4 L297.6,64.3 L308.4,54.1 L319.2,43.9 L330.0,33.5\" class=\"sv-lnbad\"/><text x=\"304\" y=\"41.5143\" text-anchor=\"end\" class=\"sv-bad-t\">embedded</text><text x=\"350\" y=\"290\" text-anchor=\"middle\" class=\"sv-mut\">size (kloc)</text><text x=\"66\" y=\"16\" text-anchor=\"start\" class=\"sv-mut\">effort (person-months)</text></svg>"
 },
 "links": {
  "no": "6.1",
  "size": "md",
  "caption": "Which end of A is tied to which end of B.",
  "svg": "<svg viewBox=\"0 0 760 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Four types of link</title><defs><marker id=\"links-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><text x=\"20\" y=\"22\" text-anchor=\"start\" class=\"sv-txb\">Finish to start</text><rect x=\"40\" y=\"36\" width=\"120\" height=\"24\" rx=\"4\" class=\"sv-acc\"/><text x=\"100\" y=\"53\" text-anchor=\"middle\" class=\"sv-txb\">A</text><rect x=\"160\" y=\"82\" width=\"120\" height=\"24\" rx=\"4\" class=\"sv-gold\"/><text x=\"220\" y=\"99\" text-anchor=\"middle\" class=\"sv-txb\">B</text><path d=\"M160,60 L160,71 L160,71 L160,80\" class=\"sv-lnbad\" marker-end=\"url(#links-a)\"/><text x=\"400\" y=\"22\" text-anchor=\"start\" class=\"sv-txb\">Start to start</text><rect x=\"420\" y=\"36\" width=\"150\" height=\"24\" rx=\"4\" class=\"sv-acc\"/><text x=\"495\" y=\"53\" text-anchor=\"middle\" class=\"sv-txb\">A</text><rect x=\"470\" y=\"82\" width=\"150\" height=\"24\" rx=\"4\" class=\"sv-gold\"/><text x=\"545\" y=\"99\" text-anchor=\"middle\" class=\"sv-txb\">B</text><path d=\"M420,60 L420,71 L470,71 L470,80\" class=\"sv-lnbad\" marker-end=\"url(#links-a)\"/><text x=\"20\" y=\"144\" text-anchor=\"start\" class=\"sv-txb\">Finish to finish</text><rect x=\"80\" y=\"158\" width=\"120\" height=\"24\" rx=\"4\" class=\"sv-acc\"/><text x=\"140\" y=\"175\" text-anchor=\"middle\" class=\"sv-txb\">A</text><rect x=\"110\" y=\"204\" width=\"130\" height=\"24\" rx=\"4\" class=\"sv-gold\"/><text x=\"175\" y=\"221\" text-anchor=\"middle\" class=\"sv-txb\">B</text><path d=\"M200,182 L200,193 L240,193 L240,202\" class=\"sv-lnbad\" marker-end=\"url(#links-a)\"/><text x=\"400\" y=\"144\" text-anchor=\"start\" class=\"sv-txb\">Start to finish</text><rect x=\"550\" y=\"158\" width=\"130\" height=\"24\" rx=\"4\" class=\"sv-acc\"/><text x=\"615\" y=\"175\" text-anchor=\"middle\" class=\"sv-txb\">B: new system</text><rect x=\"420\" y=\"204\" width=\"150\" height=\"24\" rx=\"4\" class=\"sv-gold\"/><text x=\"495\" y=\"221\" text-anchor=\"middle\" class=\"sv-txb\">A: temporary system</text><path d=\"M550,182 L550,193 L570,193 L570,202\" class=\"sv-lnbad\" marker-end=\"url(#links-a)\"/></svg>"
 },
 "network": {
  "no": "6.2",
  "size": "lg",
  "caption": "The slide network. Each node shows ES, duration, EF on top and LS, float, LF below. F and G are critical.",
  "svg": "<svg viewBox=\"0 0 860 330\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Activity network A to H</title><defs><marker id=\"network-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"135\" width=\"60\" height=\"44\" rx=\"8\" class=\"sv-grey\"/><text x=\"40\" y=\"161\" text-anchor=\"middle\" class=\"sv-txb\">Start</text><rect x=\"770\" y=\"135\" width=\"76\" height=\"44\" rx=\"8\" class=\"sv-grey\"/><text x=\"808\" y=\"161\" text-anchor=\"middle\" class=\"sv-txb\">Finish</text><rect x=\"100\" y=\"20\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"100\" y1=\"42\" x2=\"240\" y2=\"42\" class=\"sv-grid\"/><line x1=\"100\" y1=\"64\" x2=\"240\" y2=\"64\" class=\"sv-grid\"/><text x=\"124\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"170\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">6</text><text x=\"216\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">6</text><text x=\"170\" y=\"58\" text-anchor=\"middle\" class=\"sv-txb\">A</text><text x=\"124\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">2</text><text x=\"170\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">2</text><text x=\"216\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">8</text><rect x=\"100\" y=\"125\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"100\" y1=\"147\" x2=\"240\" y2=\"147\" class=\"sv-grid\"/><line x1=\"100\" y1=\"169\" x2=\"240\" y2=\"169\" class=\"sv-grid\"/><text x=\"124\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"170\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">4</text><text x=\"216\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">4</text><text x=\"170\" y=\"163\" text-anchor=\"middle\" class=\"sv-txb\">B</text><text x=\"124\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"170\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"216\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">7</text><rect x=\"100\" y=\"230\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-gold\"/><line x1=\"100\" y1=\"252\" x2=\"240\" y2=\"252\" class=\"sv-grid\"/><line x1=\"100\" y1=\"274\" x2=\"240\" y2=\"274\" class=\"sv-grid\"/><text x=\"124\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"170\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">10</text><text x=\"216\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">10</text><text x=\"170\" y=\"268\" text-anchor=\"middle\" class=\"sv-txb\">F</text><text x=\"124\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"170\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"216\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">10</text><rect x=\"310\" y=\"20\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"310\" y1=\"42\" x2=\"450\" y2=\"42\" class=\"sv-grid\"/><line x1=\"310\" y1=\"64\" x2=\"450\" y2=\"64\" class=\"sv-grid\"/><text x=\"334\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">6</text><text x=\"380\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"426\" y=\"36\" text-anchor=\"middle\" class=\"sv-mono\">9</text><text x=\"380\" y=\"58\" text-anchor=\"middle\" class=\"sv-txb\">C</text><text x=\"334\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">8</text><text x=\"380\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">2</text><text x=\"426\" y=\"80\" text-anchor=\"middle\" class=\"sv-mono\">11</text><rect x=\"310\" y=\"125\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"310\" y1=\"147\" x2=\"450\" y2=\"147\" class=\"sv-grid\"/><line x1=\"310\" y1=\"169\" x2=\"450\" y2=\"169\" class=\"sv-grid\"/><text x=\"334\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">4</text><text x=\"380\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">4</text><text x=\"426\" y=\"141\" text-anchor=\"middle\" class=\"sv-mono\">8</text><text x=\"380\" y=\"163\" text-anchor=\"middle\" class=\"sv-txb\">D</text><text x=\"334\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">7</text><text x=\"380\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"426\" y=\"185\" text-anchor=\"middle\" class=\"sv-mono\">11</text><rect x=\"310\" y=\"230\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"310\" y1=\"252\" x2=\"450\" y2=\"252\" class=\"sv-grid\"/><line x1=\"310\" y1=\"274\" x2=\"450\" y2=\"274\" class=\"sv-grid\"/><text x=\"334\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">4</text><text x=\"380\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"426\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">7</text><text x=\"380\" y=\"268\" text-anchor=\"middle\" class=\"sv-txb\">E</text><text x=\"334\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">7</text><text x=\"380\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"426\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">10</text><rect x=\"540\" y=\"72\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-box\"/><line x1=\"540\" y1=\"94\" x2=\"680\" y2=\"94\" class=\"sv-grid\"/><line x1=\"540\" y1=\"116\" x2=\"680\" y2=\"116\" class=\"sv-grid\"/><text x=\"564\" y=\"88\" text-anchor=\"middle\" class=\"sv-mono\">9</text><text x=\"610\" y=\"88\" text-anchor=\"middle\" class=\"sv-mono\">2</text><text x=\"656\" y=\"88\" text-anchor=\"middle\" class=\"sv-mono\">11</text><text x=\"610\" y=\"110\" text-anchor=\"middle\" class=\"sv-txb\">H</text><text x=\"564\" y=\"132\" text-anchor=\"middle\" class=\"sv-mono\">11</text><text x=\"610\" y=\"132\" text-anchor=\"middle\" class=\"sv-mono\">2</text><text x=\"656\" y=\"132\" text-anchor=\"middle\" class=\"sv-mono\">13</text><rect x=\"540\" y=\"230\" width=\"140\" height=\"66\" rx=\"5\" class=\"sv-gold\"/><line x1=\"540\" y1=\"252\" x2=\"680\" y2=\"252\" class=\"sv-grid\"/><line x1=\"540\" y1=\"274\" x2=\"680\" y2=\"274\" class=\"sv-grid\"/><text x=\"564\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">10</text><text x=\"610\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">3</text><text x=\"656\" y=\"246\" text-anchor=\"middle\" class=\"sv-mono\">13</text><text x=\"610\" y=\"268\" text-anchor=\"middle\" class=\"sv-txb\">G</text><text x=\"564\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">10</text><text x=\"610\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">0</text><text x=\"656\" y=\"290\" text-anchor=\"middle\" class=\"sv-mono\">13</text><line x1=\"70\" y1=\"157\" x2=\"98\" y2=\"55\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"70\" y1=\"157\" x2=\"98\" y2=\"158\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"70\" y1=\"157\" x2=\"98\" y2=\"262\" class=\"sv-ln2\" marker-end=\"url(#network-a)\"/><line x1=\"240\" y1=\"53\" x2=\"308\" y2=\"53\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"240\" y1=\"158\" x2=\"308\" y2=\"158\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"240\" y1=\"158\" x2=\"308\" y2=\"263\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"450\" y1=\"53\" x2=\"538\" y2=\"105\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"450\" y1=\"158\" x2=\"538\" y2=\"105\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"450\" y1=\"263\" x2=\"538\" y2=\"263\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><path d=\"M170,296 L170,314 L610,314 L610,298\" class=\"sv-ln2\" marker-end=\"url(#network-a)\"/><line x1=\"680\" y1=\"105\" x2=\"768\" y2=\"150\" class=\"sv-ln\" marker-end=\"url(#network-a)\"/><line x1=\"680\" y1=\"263\" x2=\"768\" y2=\"168\" class=\"sv-ln2\" marker-end=\"url(#network-a)\"/></svg>"
 },
 "floatbar": {
  "no": "6.3",
  "size": "md",
  "caption": "ES = 5, LF = 30, duration 10. The bar can slide 15 days without delaying the project.",
  "svg": "<svg viewBox=\"0 0 700 170\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Float as spare room</title><defs><marker id=\"floatbar-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"140\" y=\"30\" width=\"500\" height=\"34\" rx=\"4\" class=\"sv-box\"/><rect x=\"140\" y=\"30\" width=\"200\" height=\"34\" rx=\"4\" class=\"sv-acc\"/><text x=\"240\" y=\"52\" text-anchor=\"middle\" class=\"sv-txb\">duration 10</text><text x=\"490\" y=\"52\" text-anchor=\"middle\" class=\"sv-ok-t\">float 15</text><rect x=\"440\" y=\"76\" width=\"200\" height=\"30\" rx=\"4\" class=\"sv-dec\"/><text x=\"540\" y=\"96\" text-anchor=\"middle\" class=\"sv-txb\">latest position</text><line x1=\"40\" y1=\"124\" x2=\"680\" y2=\"124\" class=\"sv-ln\"/><line x1=\"40\" y1=\"124\" x2=\"40\" y2=\"129\" class=\"sv-ln\"/><text x=\"40\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">0</text><line x1=\"140\" y1=\"124\" x2=\"140\" y2=\"129\" class=\"sv-ln\"/><text x=\"140\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">5</text><line x1=\"240\" y1=\"124\" x2=\"240\" y2=\"129\" class=\"sv-ln\"/><text x=\"240\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">10</text><line x1=\"340\" y1=\"124\" x2=\"340\" y2=\"129\" class=\"sv-ln\"/><text x=\"340\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">15</text><line x1=\"440\" y1=\"124\" x2=\"440\" y2=\"129\" class=\"sv-ln\"/><text x=\"440\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">20</text><line x1=\"540\" y1=\"124\" x2=\"540\" y2=\"129\" class=\"sv-ln\"/><text x=\"540\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">25</text><line x1=\"640\" y1=\"124\" x2=\"640\" y2=\"129\" class=\"sv-ln\"/><text x=\"640\" y=\"144\" text-anchor=\"middle\" class=\"sv-mut\">30</text><text x=\"140\" y=\"22\" text-anchor=\"middle\" class=\"sv-acc-t\">ES</text><text x=\"340\" y=\"22\" text-anchor=\"middle\" class=\"sv-acc-t\">EF</text><text x=\"640\" y=\"22\" text-anchor=\"middle\" class=\"sv-acc-t\">LF</text><text x=\"432\" y=\"96\" text-anchor=\"end\" class=\"sv-acc-t\">LS</text><text x=\"360\" y=\"164\" text-anchor=\"middle\" class=\"sv-mut\">day</text></svg>"
 },
 "matrix": {
  "no": "7.1",
  "size": "sm",
  "caption": "Risks beyond the tolerance line (top right) need action first.",
  "svg": "<svg viewBox=\"0 0 560 320\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Probability–impact matrix</title><defs><marker id=\"matrix-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"130\" y=\"188\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"228\" y=\"188\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"326\" y=\"188\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"424\" y=\"188\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"130\" y=\"132\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"228\" y=\"132\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"326\" y=\"132\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"424\" y=\"132\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"130\" y=\"76\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-okb\"/><rect x=\"228\" y=\"76\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"326\" y=\"76\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"424\" y=\"76\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-badb\"/><rect x=\"130\" y=\"20\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"228\" y=\"20\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-gold\"/><rect x=\"326\" y=\"20\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-badb\"/><rect x=\"424\" y=\"20\" width=\"95\" height=\"53\" rx=\"4\" class=\"sv-badb\"/><text x=\"120\" y=\"219\" text-anchor=\"end\" class=\"sv-mut\">Low</text><text x=\"177\" y=\"262\" text-anchor=\"middle\" class=\"sv-mut\">Low</text><text x=\"120\" y=\"163\" text-anchor=\"end\" class=\"sv-mut\">Moderate</text><text x=\"275\" y=\"262\" text-anchor=\"middle\" class=\"sv-mut\">Moderate</text><text x=\"120\" y=\"107\" text-anchor=\"end\" class=\"sv-mut\">Significant</text><text x=\"373\" y=\"262\" text-anchor=\"middle\" class=\"sv-mut\">Significant</text><text x=\"120\" y=\"51\" text-anchor=\"end\" class=\"sv-mut\">High</text><text x=\"471\" y=\"262\" text-anchor=\"middle\" class=\"sv-mut\">High</text><path d=\"M228,18 L228,18 M326,18 L326,75 L424,75 L424,131 L522,131\" class=\"sv-lnbad\"/><text x=\"467\" y=\"51\" text-anchor=\"middle\" class=\"sv-bad-t\">R1</text><text x=\"177\" y=\"218\" text-anchor=\"middle\" class=\"sv-txb\">R4</text><text x=\"326\" y=\"290\" text-anchor=\"middle\" class=\"sv-txb\">probability</text><text x=\"20\" y=\"16\" text-anchor=\"start\" class=\"sv-txb\">impact</text></svg>"
 },
 "normal": {
  "no": "7.2",
  "size": "md",
  "caption": "The shaded area to the right of z is the risk of not meeting the target. Here z = 1.11, so about 13%.",
  "svg": "<svg viewBox=\"0 0 680 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Probability of missing the target</title><defs><marker id=\"normal-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M434.0,215 L434.0,119.7 L437.8,124.4 L442.0,129.6 L446.2,134.6 L450.5,139.6 L454.8,144.4 L459.0,149.1 L463.2,153.7 L467.5,158.0 L471.8,162.2 L476.0,166.2 L480.2,170.0 L484.5,173.6 L488.8,177.0 L493.0,180.3 L497.2,183.3 L501.5,186.1 L505.8,188.8 L510.0,191.2 L514.2,193.5 L518.5,195.6 L522.8,197.6 L527.0,199.4 L531.2,201.0 L535.5,202.5 L539.8,203.9 L544.0,205.1 L548.2,206.3 L552.5,207.3 L556.8,208.2 L561.0,209.0 L565.2,209.8 L569.5,210.4 L573.8,211.0 L578.0,211.5 L582.2,212.0 L586.5,212.4 L590.8,212.7 L595.0,213.0 L599.2,213.3 L603.5,213.6 L607.8,213.8 L612.0,214.0 L616.2,214.1 L620.5,214.2 L624.8,214.4 L629.0,214.5 L633.2,214.5 L637.5,214.6 L637.5,215 Z\" class=\"sv-badb\"/><path d=\"M42.5,214.6 L46.8,214.5 L51.0,214.5 L55.2,214.4 L59.5,214.2 L63.8,214.1 L68.0,214.0 L72.2,213.8 L76.5,213.6 L80.8,213.3 L85.0,213.0 L89.2,212.7 L93.5,212.4 L97.8,212.0 L102.0,211.5 L106.2,211.0 L110.5,210.4 L114.8,209.8 L119.0,209.0 L123.3,208.2 L127.5,207.3 L131.7,206.3 L136.0,205.1 L140.2,203.9 L144.5,202.5 L148.8,201.0 L153.0,199.4 L157.2,197.6 L161.5,195.6 L165.8,193.5 L170.0,191.2 L174.2,188.8 L178.5,186.1 L182.8,183.3 L187.0,180.3 L191.2,177.0 L195.5,173.6 L199.8,170.0 L204.0,166.2 L208.2,162.2 L212.5,158.0 L216.8,153.7 L221.0,149.1 L225.2,144.4 L229.5,139.6 L233.8,134.6 L238.0,129.6 L242.2,124.4 L246.5,119.1 L250.8,113.9 L255.0,108.5 L259.2,103.2 L263.5,97.9 L267.8,92.7 L272.0,87.5 L276.2,82.5 L280.5,77.6 L284.8,72.9 L289.0,68.4 L293.2,64.1 L297.5,60.1 L301.8,56.4 L306.0,53.0 L310.2,49.9 L314.5,47.2 L318.8,44.9 L323.0,42.9 L327.2,41.4 L331.5,40.3 L335.8,39.7 L340.0,39.5 L344.2,39.7 L348.5,40.3 L352.8,41.4 L357.0,42.9 L361.2,44.9 L365.5,47.2 L369.8,49.9 L374.0,53.0 L378.2,56.4 L382.5,60.1 L386.8,64.1 L391.0,68.4 L395.2,72.9 L399.5,77.6 L403.8,82.5 L408.0,87.5 L412.2,92.7 L416.5,97.9 L420.8,103.2 L425.0,108.5 L429.2,113.9 L433.5,119.1 L437.8,124.4 L442.0,129.6 L446.2,134.6 L450.5,139.6 L454.8,144.4 L459.0,149.1 L463.2,153.7 L467.5,158.0 L471.8,162.2 L476.0,166.2 L480.2,170.0 L484.5,173.6 L488.8,177.0 L493.0,180.3 L497.2,183.3 L501.5,186.1 L505.8,188.8 L510.0,191.2 L514.2,193.5 L518.5,195.6 L522.8,197.6 L527.0,199.4 L531.2,201.0 L535.5,202.5 L539.8,203.9 L544.0,205.1 L548.2,206.3 L552.5,207.3 L556.8,208.2 L561.0,209.0 L565.2,209.8 L569.5,210.4 L573.8,211.0 L578.0,211.5 L582.2,212.0 L586.5,212.4 L590.8,212.7 L595.0,213.0 L599.2,213.3 L603.5,213.6 L607.8,213.8 L612.0,214.0 L616.2,214.1 L620.5,214.2 L624.8,214.4 L629.0,214.5 L633.2,214.5 L637.5,214.6\" class=\"sv-ln2\"/><line x1=\"30\" y1=\"215\" x2=\"650\" y2=\"215\" class=\"sv-ln\"/><line x1=\"340\" y1=\"215\" x2=\"340\" y2=\"39.4654\" class=\"sv-grid\" stroke-dasharray=\"4 4\"/><line x1=\"433.971\" y1=\"222\" x2=\"433.971\" y2=\"70\" class=\"sv-lnbad\"/><text x=\"85\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">-3</text><text x=\"170\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">-2</text><text x=\"255\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">-1</text><text x=\"340\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">0</text><text x=\"425\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">1</text><text x=\"510\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">2</text><text x=\"595\" y=\"233\" text-anchor=\"middle\" class=\"sv-mut\">3</text><text x=\"340\" y=\"256\" text-anchor=\"middle\" class=\"sv-mut\">expected 48.33 days</text><text x=\"437.971\" y=\"60\" text-anchor=\"start\" class=\"sv-bad-t\">target 52 days (z = 1.11)</text><text x=\"518.5\" y=\"160\" text-anchor=\"start\" class=\"sv-bad-t\">≈ 13% late</text><text x=\"255\" y=\"185\" text-anchor=\"middle\" class=\"sv-ok-t\">≈ 87% on time</text></svg>"
 },
 "chain": {
  "no": "7.3",
  "size": "lg",
  "caption": "The slide project as a critical chain. Activities start as late as possible; safety is pooled in the buffers.",
  "svg": "<svg viewBox=\"0 0 820 300\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Critical chain schedule with buffers</title><defs><marker id=\"chain-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><text x=\"80\" y=\"50\" text-anchor=\"end\" class=\"sv-txb\">F – G</text><rect x=\"90\" y=\"24\" width=\"430\" height=\"42\" rx=\"4\" class=\"sv-acc\"/><text x=\"305\" y=\"50\" text-anchor=\"middle\" class=\"sv-txb\">F 10</text><rect x=\"520\" y=\"24\" width=\"129\" height=\"42\" rx=\"4\" class=\"sv-acc\"/><text x=\"584.5\" y=\"50\" text-anchor=\"middle\" class=\"sv-txb\">G 3</text><rect x=\"649\" y=\"24\" width=\"129\" height=\"42\" rx=\"4\" class=\"sv-gold\"/><text x=\"713.5\" y=\"50\" text-anchor=\"middle\" class=\"sv-txb\">project buffer 3</text><text x=\"80\" y=\"116\" text-anchor=\"end\" class=\"sv-txb\">B – E</text><rect x=\"176\" y=\"90\" width=\"172\" height=\"42\" rx=\"4\" class=\"sv-box\"/><text x=\"262\" y=\"116\" text-anchor=\"middle\" class=\"sv-txb\">B 4</text><rect x=\"348\" y=\"90\" width=\"129\" height=\"42\" rx=\"4\" class=\"sv-box\"/><text x=\"412.5\" y=\"116\" text-anchor=\"middle\" class=\"sv-txb\">E 3</text><rect x=\"477\" y=\"90\" width=\"43\" height=\"42\" rx=\"4\" class=\"sv-gold\"/><text x=\"498.5\" y=\"116\" text-anchor=\"middle\" class=\"sv-txb\">1</text><text x=\"80\" y=\"182\" text-anchor=\"end\" class=\"sv-txb\">A – C – H</text><rect x=\"122.25\" y=\"156\" width=\"258\" height=\"42\" rx=\"4\" class=\"sv-box\"/><text x=\"251.25\" y=\"182\" text-anchor=\"middle\" class=\"sv-txb\">A 6</text><rect x=\"380.25\" y=\"156\" width=\"129\" height=\"42\" rx=\"4\" class=\"sv-box\"/><text x=\"444.75\" y=\"182\" text-anchor=\"middle\" class=\"sv-txb\">C 3</text><rect x=\"509.25\" y=\"156\" width=\"86\" height=\"42\" rx=\"4\" class=\"sv-box\"/><text x=\"552.25\" y=\"182\" text-anchor=\"middle\" class=\"sv-txb\">H 2</text><rect x=\"595.25\" y=\"156\" width=\"53.75\" height=\"42\" rx=\"4\" class=\"sv-gold\"/><text x=\"622.125\" y=\"182\" text-anchor=\"middle\" class=\"sv-txb\">1.25</text><line x1=\"90\" y1=\"222\" x2=\"800\" y2=\"222\" class=\"sv-ln\"/><line x1=\"90\" y1=\"222\" x2=\"90\" y2=\"227\" class=\"sv-ln\"/><text x=\"90\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">0</text><line x1=\"176\" y1=\"222\" x2=\"176\" y2=\"227\" class=\"sv-ln\"/><text x=\"176\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">2</text><line x1=\"262\" y1=\"222\" x2=\"262\" y2=\"227\" class=\"sv-ln\"/><text x=\"262\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">4</text><line x1=\"348\" y1=\"222\" x2=\"348\" y2=\"227\" class=\"sv-ln\"/><text x=\"348\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">6</text><line x1=\"434\" y1=\"222\" x2=\"434\" y2=\"227\" class=\"sv-ln\"/><text x=\"434\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">8</text><line x1=\"520\" y1=\"222\" x2=\"520\" y2=\"227\" class=\"sv-ln\"/><text x=\"520\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">10</text><line x1=\"606\" y1=\"222\" x2=\"606\" y2=\"227\" class=\"sv-ln\"/><text x=\"606\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">12</text><line x1=\"692\" y1=\"222\" x2=\"692\" y2=\"227\" class=\"sv-ln\"/><text x=\"692\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">14</text><line x1=\"778\" y1=\"222\" x2=\"778\" y2=\"227\" class=\"sv-ln\"/><text x=\"778\" y=\"243\" text-anchor=\"middle\" class=\"sv-mut\">16</text><text x=\"434\" y=\"266\" text-anchor=\"middle\" class=\"sv-mut\">week</text><line x1=\"649\" y1=\"14\" x2=\"649\" y2=\"222\" class=\"sv-lnbad\" stroke-dasharray=\"5 4\"/><text x=\"434\" y=\"290\" text-anchor=\"middle\" class=\"sv-mut\">gold = buffer (50% of the comfort zones of that chain)</text></svg>"
 },
 "histo": {
  "no": "8.1",
  "size": "md",
  "caption": "The same 21 analyst-weeks. The peak falls from 5 to 3 and the work takes one week more.",
  "svg": "<svg viewBox=\"0 0 760 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Resource histogram before and after smoothing</title><defs><marker id=\"histo-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"40\" y1=\"180\" x2=\"360\" y2=\"180\" class=\"sv-ln\"/><text x=\"200\" y=\"18\" text-anchor=\"middle\" class=\"sv-txb\">Before smoothing: 5 people needed</text><rect x=\"48\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"48\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"65\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">1</text><rect x=\"86\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"86\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"86\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"103\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">2</text><rect x=\"124\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"124\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"141\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">3</text><rect x=\"162\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"162\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"162\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"162\" y=\"68\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-badb\"/><text x=\"179\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">4</text><rect x=\"200\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"200\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"217\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">5</text><rect x=\"238\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"238\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"238\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"238\" y=\"68\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-badb\"/><rect x=\"238\" y=\"40\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-badb\"/><text x=\"255\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">6</text><rect x=\"276\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"276\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"276\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"293\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">7</text><line x1=\"40\" y1=\"96\" x2=\"360\" y2=\"96\" class=\"sv-lnbad\" stroke-dasharray=\"5 4\"/><text x=\"200\" y=\"220\" text-anchor=\"middle\" class=\"sv-mut\">week</text><line x1=\"420\" y1=\"180\" x2=\"740\" y2=\"180\" class=\"sv-ln\"/><text x=\"580\" y=\"18\" text-anchor=\"middle\" class=\"sv-txb\">After smoothing: 3 people needed</text><rect x=\"428\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"428\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"445\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">1</text><rect x=\"466\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"466\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"483\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">2</text><rect x=\"504\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"504\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"504\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"521\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">3</text><rect x=\"542\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"542\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"542\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"559\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">4</text><rect x=\"580\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"580\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"580\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"597\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">5</text><rect x=\"618\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"618\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"635\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">6</text><rect x=\"656\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"656\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"656\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"673\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">7</text><rect x=\"694\" y=\"152\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"694\" y=\"124\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><rect x=\"694\" y=\"96\" width=\"34\" height=\"26\" rx=\"3\" class=\"sv-acc\"/><text x=\"711\" y=\"198\" text-anchor=\"middle\" class=\"sv-mut\">8</text><line x1=\"420\" y1=\"96\" x2=\"740\" y2=\"96\" class=\"sv-lnbad\" stroke-dasharray=\"5 4\"/><text x=\"580\" y=\"220\" text-anchor=\"middle\" class=\"sv-mut\">week</text><text x=\"40\" y=\"90\" text-anchor=\"start\" class=\"sv-bad-t\">3 available</text></svg>"
 },
 "costs": {
  "no": "8.2",
  "size": "md",
  "caption": "The bars can fall. The cumulative line never does.",
  "svg": "<svg viewBox=\"0 0 620 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Weekly and cumulative cost</title><defs><marker id=\"costs-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"60\" y1=\"200\" x2=\"600\" y2=\"200\" class=\"sv-ln\"/><text x=\"330\" y=\"234\" text-anchor=\"middle\" class=\"sv-mut\">week</text><rect x=\"80\" y=\"160.4\" width=\"50\" height=\"39.6\" rx=\"3\" class=\"sv-acc\"/><text x=\"105\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">1</text><rect x=\"166\" y=\"146.1\" width=\"50\" height=\"53.9\" rx=\"3\" class=\"sv-acc\"/><text x=\"191\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">2</text><rect x=\"252\" y=\"131.8\" width=\"50\" height=\"68.2\" rx=\"3\" class=\"sv-acc\"/><text x=\"277\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">3</text><rect x=\"338\" y=\"131.8\" width=\"50\" height=\"68.2\" rx=\"3\" class=\"sv-acc\"/><text x=\"363\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">4</text><rect x=\"424\" y=\"146.1\" width=\"50\" height=\"53.9\" rx=\"3\" class=\"sv-acc\"/><text x=\"449\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">5</text><rect x=\"510\" y=\"160.4\" width=\"50\" height=\"39.6\" rx=\"3\" class=\"sv-acc\"/><text x=\"535\" y=\"217\" text-anchor=\"middle\" class=\"sv-mut\">6</text><path d=\"M55,200 L105,179.1 L191,150.7 L277,114.7 L363,78.8 L449,50.4 L535,29.5\" class=\"sv-lnbad\"/><circle cx=\"105\" cy=\"179.12\" r=\"4\" class=\"sv-pt2\"/><circle cx=\"191\" cy=\"150.7\" r=\"4\" class=\"sv-pt2\"/><circle cx=\"277\" cy=\"114.74\" r=\"4\" class=\"sv-pt2\"/><circle cx=\"363\" cy=\"78.78\" r=\"4\" class=\"sv-pt2\"/><circle cx=\"449\" cy=\"50.36\" r=\"4\" class=\"sv-pt2\"/><circle cx=\"535\" cy=\"29.48\" r=\"4\" class=\"sv-pt2\"/><text x=\"525\" y=\"21.48\" text-anchor=\"end\" class=\"sv-bad-t\">cumulative £29,400</text><text x=\"560\" y=\"190\" text-anchor=\"middle\" class=\"sv-mut\"></text><text x=\"105\" y=\"150\" text-anchor=\"middle\" class=\"sv-acc-t\">per week</text></svg>"
 },
 "report": {
  "no": "9.1",
  "size": "sm",
  "caption": "Reports go upwards. The dotted line from project manager to client is informal.",
  "svg": "<svg viewBox=\"0 0 640 330\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Reporting lines</title><defs><marker id=\"report-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"200\" y=\"10\" width=\"220\" height=\"40\" rx=\"8\" class=\"sv-grey\"/><text x=\"310\" y=\"34.5\" text-anchor=\"middle\" class=\"sv-txb\">Client</text><rect x=\"200\" y=\"74\" width=\"220\" height=\"40\" rx=\"8\" class=\"sv-box\"/><text x=\"310\" y=\"98.5\" text-anchor=\"middle\" class=\"sv-txb\">Steering committee</text><line x1=\"310\" y1=\"74\" x2=\"310\" y2=\"52\" class=\"sv-ln\" marker-end=\"url(#report-a)\"/><rect x=\"200\" y=\"138\" width=\"220\" height=\"40\" rx=\"8\" class=\"sv-acc\"/><text x=\"310\" y=\"162.5\" text-anchor=\"middle\" class=\"sv-txb\">Project manager</text><line x1=\"310\" y1=\"138\" x2=\"310\" y2=\"116\" class=\"sv-ln\" marker-end=\"url(#report-a)\"/><rect x=\"200\" y=\"202\" width=\"220\" height=\"40\" rx=\"8\" class=\"sv-box\"/><text x=\"310\" y=\"226.5\" text-anchor=\"middle\" class=\"sv-txb\">Team leaders</text><line x1=\"310\" y1=\"202\" x2=\"310\" y2=\"180\" class=\"sv-ln\" marker-end=\"url(#report-a)\"/><rect x=\"200\" y=\"266\" width=\"220\" height=\"40\" rx=\"8\" class=\"sv-box\"/><text x=\"310\" y=\"290.5\" text-anchor=\"middle\" class=\"sv-txb\">Section staff</text><line x1=\"310\" y1=\"266\" x2=\"310\" y2=\"244\" class=\"sv-ln\" marker-end=\"url(#report-a)\"/><path d=\"M420,158 L510,158 L510,30 L422,30\" class=\"sv-ln\" marker-end=\"url(#report-a)\" stroke-dasharray=\"5 4\"/><text x=\"520\" y=\"98\" text-anchor=\"start\" class=\"sv-mut\">informal</text></svg>"
 },
 "slip": {
  "no": "9.2",
  "size": "md",
  "caption": "Shaded = done. The slip line bends left where work is behind and right where it is ahead of today.",
  "svg": "<svg viewBox=\"0 0 700 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Slip chart</title><defs><marker id=\"slip-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><text x=\"120\" y=\"44\" text-anchor=\"end\" class=\"sv-txb\">Design</text><rect x=\"130\" y=\"26\" width=\"204\" height=\"26\" rx=\"4\" class=\"sv-box\"/><rect x=\"130\" y=\"26\" width=\"204\" height=\"26\" rx=\"4\" class=\"sv-acc\"/><text x=\"120\" y=\"88\" text-anchor=\"end\" class=\"sv-txb\">Code A</text><rect x=\"198\" y=\"70\" width=\"272\" height=\"26\" rx=\"4\" class=\"sv-box\"/><rect x=\"198\" y=\"70\" width=\"136\" height=\"26\" rx=\"4\" class=\"sv-acc\"/><text x=\"120\" y=\"132\" text-anchor=\"end\" class=\"sv-txb\">Code B</text><rect x=\"266\" y=\"114\" width=\"272\" height=\"26\" rx=\"4\" class=\"sv-box\"/><rect x=\"266\" y=\"114\" width=\"176.8\" height=\"26\" rx=\"4\" class=\"sv-acc\"/><text x=\"120\" y=\"176\" text-anchor=\"end\" class=\"sv-txb\">User manual</text><rect x=\"300\" y=\"158\" width=\"306\" height=\"26\" rx=\"4\" class=\"sv-box\"/><rect x=\"300\" y=\"158\" width=\"102\" height=\"26\" rx=\"4\" class=\"sv-acc\"/><line x1=\"402\" y1=\"12\" x2=\"402\" y2=\"208\" class=\"sv-grid\" stroke-dasharray=\"4 4\"/><text x=\"402\" y=\"224\" text-anchor=\"middle\" class=\"sv-mut\">today</text><path d=\"M402,12 L402,39 L334,83 L443,127 L402,171 L402,208\" class=\"sv-lnbad\"/><text x=\"328\" y=\"79\" text-anchor=\"end\" class=\"sv-bad-t\">behind</text><text x=\"450.8\" y=\"131\" text-anchor=\"start\" class=\"sv-ok-t\">ahead</text><text x=\"400\" y=\"244\" text-anchor=\"middle\" class=\"sv-mut\">week 10 to week 18</text></svg>"
 },
 "eva": {
  "no": "9.3",
  "size": "md",
  "caption": "EV is compared with PV for the schedule and with AC for the cost.",
  "svg": "<svg viewBox=\"0 0 680 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Planned value, earned value, actual cost</title><defs><marker id=\"eva-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><text x=\"50\" y=\"41\" text-anchor=\"end\" class=\"sv-txb\">PV</text><rect x=\"62\" y=\"20\" width=\"494\" height=\"30\" rx=\"4\" class=\"sv-box\"/><text x=\"546\" y=\"40\" text-anchor=\"end\" class=\"sv-txb\">19 days</text><text x=\"50\" y=\"87\" text-anchor=\"end\" class=\"sv-txb\">EV</text><rect x=\"62\" y=\"66\" width=\"338\" height=\"30\" rx=\"4\" class=\"sv-acc\"/><text x=\"390\" y=\"86\" text-anchor=\"end\" class=\"sv-txb\">13 days</text><text x=\"50\" y=\"133\" text-anchor=\"end\" class=\"sv-txb\">AC</text><rect x=\"62\" y=\"112\" width=\"182\" height=\"30\" rx=\"4\" class=\"sv-gold\"/><text x=\"234\" y=\"132\" text-anchor=\"end\" class=\"sv-txb\">7 days</text><line x1=\"556\" y1=\"81\" x2=\"403\" y2=\"81\" class=\"sv-lnbad\" marker-end=\"url(#eva-a)\"/><text x=\"478\" y=\"74\" text-anchor=\"middle\" class=\"sv-bad-t\">SV = −6: behind</text><line x1=\"244\" y1=\"127\" x2=\"397\" y2=\"127\" class=\"sv-lnok\" marker-end=\"url(#eva-a)\"/><text x=\"322\" y=\"120\" text-anchor=\"middle\" class=\"sv-ok-t\">CV = +6: within budget</text><text x=\"340\" y=\"174\" text-anchor=\"middle\" class=\"sv-mono\">SPI = 13/19 = 0.68 · CPI = 13/7 = 1.86</text></svg>"
 },
 "bands": {
  "no": "10.1",
  "size": "md",
  "caption": "Pricing 2,600 function points. Each band is charged at its own price.",
  "svg": "<svg viewBox=\"0 0 680 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Price bands</title><defs><marker id=\"bands-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"60\" y1=\"200\" x2=\"650\" y2=\"200\" class=\"sv-ln\" marker-end=\"url(#bands-a)\"/><rect x=\"60\" y=\"158.46\" width=\"290\" height=\"41.54\" rx=\"0\" class=\"sv-acc\"/><line x1=\"60\" y1=\"158.46\" x2=\"350\" y2=\"158.46\" class=\"sv-ln2\"/><text x=\"205\" y=\"150.46\" text-anchor=\"middle\" class=\"sv-txb\">967</text><rect x=\"350\" y=\"126.22\" width=\"72.5\" height=\"73.78\" rx=\"0\" class=\"sv-acc\"/><line x1=\"350\" y1=\"126.22\" x2=\"422.5\" y2=\"126.22\" class=\"sv-ln2\"/><text x=\"386.25\" y=\"118.22\" text-anchor=\"middle\" class=\"sv-txb\">1019</text><rect x=\"422.5\" y=\"102.04\" width=\"14.5\" height=\"97.96\" rx=\"0\" class=\"sv-acc\"/><line x1=\"422.5\" y1=\"102.04\" x2=\"495\" y2=\"102.04\" class=\"sv-ln2\"/><text x=\"458.75\" y=\"94.04\" text-anchor=\"middle\" class=\"sv-txb\">1058</text><line x1=\"495\" y1=\"79.72\" x2=\"567.5\" y2=\"79.72\" class=\"sv-ln2\"/><text x=\"531.25\" y=\"71.72\" text-anchor=\"middle\" class=\"sv-txb\">1094</text><line x1=\"567.5\" y1=\"54.92\" x2=\"640\" y2=\"54.92\" class=\"sv-ln2\"/><text x=\"603.75\" y=\"46.92\" text-anchor=\"middle\" class=\"sv-txb\">1134</text><text x=\"60\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">0</text><text x=\"350\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">2,000</text><text x=\"422.5\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">2,500</text><text x=\"495\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">3,000</text><text x=\"567.5\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">3,500</text><text x=\"640\" y=\"218\" text-anchor=\"middle\" class=\"sv-mut\">4,000</text><text x=\"350\" y=\"242\" text-anchor=\"middle\" class=\"sv-mut\">function points (price per FP in US$, axis starts at 900)</text><text x=\"205\" y=\"180\" text-anchor=\"middle\" class=\"sv-mono\">2,000 × 967</text></svg>"
 },
 "contract": {
  "no": "10.2",
  "size": "lg",
  "caption": "The bid is the offer. Only its acceptance creates the contract.",
  "svg": "<svg viewBox=\"0 0 760 120\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>From invitation to contract</title><defs><marker id=\"contract-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"26\" width=\"165\" height=\"60\" rx=\"8\" class=\"sv-box\"/><text x=\"92.5\" y=\"52\" text-anchor=\"middle\" class=\"sv-txb\">Invitation to tender</text><text x=\"92.5\" y=\"69\" text-anchor=\"middle\" class=\"sv-mut\">customer</text><line x1=\"175\" y1=\"56\" x2=\"198\" y2=\"56\" class=\"sv-ln\" marker-end=\"url(#contract-a)\"/><rect x=\"200\" y=\"26\" width=\"165\" height=\"60\" rx=\"8\" class=\"sv-gold\"/><text x=\"282.5\" y=\"52\" text-anchor=\"middle\" class=\"sv-txb\">Bid = offer</text><text x=\"282.5\" y=\"69\" text-anchor=\"middle\" class=\"sv-mut\">supplier</text><line x1=\"365\" y1=\"56\" x2=\"388\" y2=\"56\" class=\"sv-ln\" marker-end=\"url(#contract-a)\"/><rect x=\"390\" y=\"26\" width=\"165\" height=\"60\" rx=\"8\" class=\"sv-okb\"/><text x=\"472.5\" y=\"52\" text-anchor=\"middle\" class=\"sv-txb\">Acceptance</text><text x=\"472.5\" y=\"69\" text-anchor=\"middle\" class=\"sv-mut\">customer</text><line x1=\"555\" y1=\"56\" x2=\"578\" y2=\"56\" class=\"sv-ln\" marker-end=\"url(#contract-a)\"/><rect x=\"580\" y=\"26\" width=\"165\" height=\"60\" rx=\"8\" class=\"sv-acc\"/><text x=\"662.5\" y=\"52\" text-anchor=\"middle\" class=\"sv-txb\">Contract</text><text x=\"662.5\" y=\"69\" text-anchor=\"middle\" class=\"sv-mut\">both are bound</text></svg>"
 },
 "maslow": {
  "no": "11.1",
  "size": "sm",
  "caption": "Maslow: when lower needs are fulfilled, higher ones emerge.",
  "svg": "<svg viewBox=\"0 0 560 260\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Hierarchy of needs</title><defs><marker id=\"maslow-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M250,20 L310,20 L356,60 L204,60 Z\" class=\"sv-gold\"/><path d=\"M204,64 L356,64 L402,104 L158,104 Z\" class=\"sv-box\"/><path d=\"M158,108 L402,108 L448,148 L112,148 Z\" class=\"sv-box\"/><path d=\"M112,152 L448,152 L494,192 L66,192 Z\" class=\"sv-box\"/><path d=\"M66,196 L494,196 L540,236 L20,236 Z\" class=\"sv-acc\"/><text x=\"280\" y=\"45\" text-anchor=\"middle\" class=\"sv-txb\"></text><text x=\"372\" y=\"38\" text-anchor=\"start\" class=\"sv-acc-t\">self-actualization</text><text x=\"280\" y=\"221\" text-anchor=\"middle\" class=\"sv-txb\">food, shelter</text><text x=\"280\" y=\"133\" text-anchor=\"middle\" class=\"sv-mut\">higher needs emerge</text><line x1=\"280\" y1=\"176\" x2=\"280\" y2=\"146\" class=\"sv-ln\" marker-end=\"url(#maslow-a)\"/></svg>"
 },
 "vroom": {
  "no": "11.2",
  "size": "lg",
  "caption": "Motivation breaks if any one of the three links is missing.",
  "svg": "<svg viewBox=\"0 0 760 130\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Vroom’s expectancy theory</title><defs><marker id=\"vroom-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"40\" width=\"120\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"70\" y=\"68.5\" text-anchor=\"middle\" class=\"sv-txb\">Effort</text><line x1=\"130\" y1=\"64\" x2=\"208\" y2=\"64\" class=\"sv-ln2\" marker-end=\"url(#vroom-a)\"/><text x=\"170\" y=\"30\" text-anchor=\"middle\" class=\"sv-acc-t\">expectancy</text><rect x=\"210\" y=\"40\" width=\"120\" height=\"48\" rx=\"8\" class=\"sv-acc\"/><text x=\"270\" y=\"68.5\" text-anchor=\"middle\" class=\"sv-txb\">Performance</text><line x1=\"330\" y1=\"64\" x2=\"408\" y2=\"64\" class=\"sv-ln2\" marker-end=\"url(#vroom-a)\"/><text x=\"370\" y=\"30\" text-anchor=\"middle\" class=\"sv-acc-t\">instrumentality</text><rect x=\"410\" y=\"40\" width=\"120\" height=\"48\" rx=\"8\" class=\"sv-gold\"/><text x=\"470\" y=\"68.5\" text-anchor=\"middle\" class=\"sv-txb\">Reward</text><line x1=\"530\" y1=\"64\" x2=\"608\" y2=\"64\" class=\"sv-ln2\" marker-end=\"url(#vroom-a)\"/><text x=\"570\" y=\"30\" text-anchor=\"middle\" class=\"sv-acc-t\">perceived value</text><rect x=\"610\" y=\"40\" width=\"120\" height=\"48\" rx=\"8\" class=\"sv-okb\"/><text x=\"670\" y=\"68.5\" text-anchor=\"middle\" class=\"sv-txb\">Motivated</text></svg>"
 },
 "tuckman": {
  "no": "12.1",
  "size": "lg",
  "caption": "Tuckman and Jensen: five stages, always in this order.",
  "svg": "<svg viewBox=\"0 0 760 190\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Stages of team development</title><defs><marker id=\"tuckman-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"8\" y=\"96\" width=\"134\" height=\"56\" rx=\"8\" class=\"sv-box\"/><text x=\"75\" y=\"120\" text-anchor=\"middle\" class=\"sv-txb\">Forming</text><text x=\"75\" y=\"137\" text-anchor=\"middle\" class=\"sv-mut\">get to know</text><line x1=\"142\" y1=\"124\" x2=\"158\" y2=\"148\" class=\"sv-ln\" marker-end=\"url(#tuckman-a)\"/><rect x=\"160\" y=\"120\" width=\"134\" height=\"56\" rx=\"8\" class=\"sv-badb\"/><text x=\"227\" y=\"144\" text-anchor=\"middle\" class=\"sv-txb\">Storming</text><text x=\"227\" y=\"161\" text-anchor=\"middle\" class=\"sv-mut\">conflicts</text><line x1=\"294\" y1=\"148\" x2=\"310\" y2=\"100\" class=\"sv-ln\" marker-end=\"url(#tuckman-a)\"/><rect x=\"312\" y=\"72\" width=\"134\" height=\"56\" rx=\"8\" class=\"sv-gold\"/><text x=\"379\" y=\"96\" text-anchor=\"middle\" class=\"sv-txb\">Norming</text><text x=\"379\" y=\"113\" text-anchor=\"middle\" class=\"sv-mut\">rules, identity</text><line x1=\"446\" y1=\"100\" x2=\"462\" y2=\"52\" class=\"sv-ln\" marker-end=\"url(#tuckman-a)\"/><rect x=\"464\" y=\"24\" width=\"134\" height=\"56\" rx=\"8\" class=\"sv-okb\"/><text x=\"531\" y=\"48\" text-anchor=\"middle\" class=\"sv-txb\">Performing</text><text x=\"531\" y=\"65\" text-anchor=\"middle\" class=\"sv-mut\">work on the task</text><line x1=\"598\" y1=\"52\" x2=\"614\" y2=\"124\" class=\"sv-ln\" marker-end=\"url(#tuckman-a)\"/><rect x=\"616\" y=\"96\" width=\"134\" height=\"56\" rx=\"8\" class=\"sv-grey\"/><text x=\"683\" y=\"120\" text-anchor=\"middle\" class=\"sv-txb\">Adjourning</text><text x=\"683\" y=\"137\" text-anchor=\"middle\" class=\"sv-mut\">group disbands</text></svg>"
 },
 "delphi": {
  "no": "12.2",
  "size": "sm",
  "caption": "Experts never meet: everything goes through the moderator.",
  "svg": "<svg viewBox=\"0 0 620 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Delphi approach</title><defs><marker id=\"delphi-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"235\" y=\"95\" width=\"150\" height=\"56\" rx=\"8\" class=\"sv-acc\"/><text x=\"310\" y=\"127.5\" text-anchor=\"middle\" class=\"sv-txb\">Moderator</text><rect x=\"20\" y=\"20\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"47.5\" text-anchor=\"middle\" class=\"sv-txb\">Expert 1</text><line x1=\"170\" y1=\"43\" x2=\"235\" y2=\"108\" class=\"sv-ln2\" marker-end=\"url(#delphi-a)\" marker-start=\"url(#delphi-a)\"/><rect x=\"450\" y=\"20\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"525\" y=\"47.5\" text-anchor=\"middle\" class=\"sv-txb\">Expert 2</text><line x1=\"450\" y1=\"43\" x2=\"385\" y2=\"108\" class=\"sv-ln2\" marker-end=\"url(#delphi-a)\" marker-start=\"url(#delphi-a)\"/><rect x=\"20\" y=\"180\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"95\" y=\"207.5\" text-anchor=\"middle\" class=\"sv-txb\">Expert 3</text><line x1=\"170\" y1=\"203\" x2=\"235\" y2=\"138\" class=\"sv-ln2\" marker-end=\"url(#delphi-a)\" marker-start=\"url(#delphi-a)\"/><rect x=\"450\" y=\"180\" width=\"150\" height=\"46\" rx=\"8\" class=\"sv-box\"/><text x=\"525\" y=\"207.5\" text-anchor=\"middle\" class=\"sv-txb\">Expert 4</text><line x1=\"450\" y1=\"203\" x2=\"385\" y2=\"138\" class=\"sv-ln2\" marker-end=\"url(#delphi-a)\" marker-start=\"url(#delphi-a)\"/><text x=\"310\" y=\"40\" text-anchor=\"middle\" class=\"sv-mut\">opinions in, summary out</text><text x=\"310\" y=\"215\" text-anchor=\"middle\" class=\"sv-mut\">repeat until consensus</text></svg>"
 },
 "cmmi": {
  "no": "13.1",
  "size": "lg",
  "caption": "What you must add to climb to the next level.",
  "svg": "<svg viewBox=\"0 0 760 290\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>CMMI maturity levels</title><defs><marker id=\"cmmi-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"226\" width=\"140\" height=\"50\" rx=\"8\" class=\"sv-grey\"/><text x=\"80\" y=\"247\" text-anchor=\"middle\" class=\"sv-txb\">1 Initial</text><text x=\"80\" y=\"264\" text-anchor=\"middle\" class=\"sv-mut\">ad hoc</text><text x=\"152\" y=\"212\" text-anchor=\"end\" class=\"sv-guard\">+ basic management</text><rect x=\"160\" y=\"176\" width=\"140\" height=\"50\" rx=\"8\" class=\"sv-box\"/><text x=\"230\" y=\"197\" text-anchor=\"middle\" class=\"sv-txb\">2 Repeatable</text><text x=\"230\" y=\"214\" text-anchor=\"middle\" class=\"sv-mut\">projects under control</text><text x=\"302\" y=\"162\" text-anchor=\"end\" class=\"sv-guard\">+ process definition</text><rect x=\"310\" y=\"126\" width=\"140\" height=\"50\" rx=\"8\" class=\"sv-acc\"/><text x=\"380\" y=\"147\" text-anchor=\"middle\" class=\"sv-txb\">3 Defined</text><text x=\"380\" y=\"164\" text-anchor=\"middle\" class=\"sv-mut\">one common process</text><text x=\"452\" y=\"112\" text-anchor=\"end\" class=\"sv-guard\">+ process management</text><rect x=\"460\" y=\"76\" width=\"140\" height=\"50\" rx=\"8\" class=\"sv-gold\"/><text x=\"530\" y=\"97\" text-anchor=\"middle\" class=\"sv-txb\">4 Managed</text><text x=\"530\" y=\"114\" text-anchor=\"middle\" class=\"sv-mut\">measured</text><text x=\"602\" y=\"62\" text-anchor=\"end\" class=\"sv-guard\">+ process control</text><rect x=\"610\" y=\"26\" width=\"140\" height=\"50\" rx=\"8\" class=\"sv-okb\"/><text x=\"680\" y=\"47\" text-anchor=\"middle\" class=\"sv-txb\">5 Optimizing</text><text x=\"680\" y=\"64\" text-anchor=\"middle\" class=\"sv-mut\">improves itself</text></svg>"
 },
 "vmodel": {
  "no": "13.2",
  "size": "md",
  "caption": "Each development stage on the left has its check on the right.",
  "svg": "<svg viewBox=\"0 0 760 320\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>V-process model</title><defs><marker id=\"vmodel-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"16\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-acc\"/><text x=\"85\" y=\"41.5\" text-anchor=\"middle\" class=\"sv-txb\">Feasibility study</text><rect x=\"600\" y=\"16\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-okb\"/><text x=\"675\" y=\"41.5\" text-anchor=\"middle\" class=\"sv-txb\">Review</text><line x1=\"160\" y1=\"37\" x2=\"598\" y2=\"37\" class=\"sv-grid\" stroke-dasharray=\"5 4\"/><line x1=\"100\" y1=\"58\" x2=\"128\" y2=\"76\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><line x1=\"632\" y1=\"78\" x2=\"660\" y2=\"60\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><rect x=\"68\" y=\"78\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-acc\"/><text x=\"143\" y=\"103.5\" text-anchor=\"middle\" class=\"sv-txb\">User requirements</text><rect x=\"542\" y=\"78\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-okb\"/><text x=\"617\" y=\"103.5\" text-anchor=\"middle\" class=\"sv-txb\">User acceptance</text><line x1=\"218\" y1=\"99\" x2=\"540\" y2=\"99\" class=\"sv-grid\" stroke-dasharray=\"5 4\"/><line x1=\"158\" y1=\"120\" x2=\"186\" y2=\"138\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><line x1=\"574\" y1=\"140\" x2=\"602\" y2=\"122\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><rect x=\"126\" y=\"140\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-acc\"/><text x=\"201\" y=\"165.5\" text-anchor=\"middle\" class=\"sv-txb\">System design</text><rect x=\"484\" y=\"140\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-okb\"/><text x=\"559\" y=\"165.5\" text-anchor=\"middle\" class=\"sv-txb\">System testing</text><line x1=\"276\" y1=\"161\" x2=\"482\" y2=\"161\" class=\"sv-grid\" stroke-dasharray=\"5 4\"/><line x1=\"216\" y1=\"182\" x2=\"244\" y2=\"200\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><line x1=\"516\" y1=\"202\" x2=\"544\" y2=\"184\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><rect x=\"184\" y=\"202\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-acc\"/><text x=\"259\" y=\"227.5\" text-anchor=\"middle\" class=\"sv-txb\">Program design</text><rect x=\"426\" y=\"202\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-okb\"/><text x=\"501\" y=\"227.5\" text-anchor=\"middle\" class=\"sv-txb\">Program testing</text><line x1=\"334\" y1=\"223\" x2=\"424\" y2=\"223\" class=\"sv-grid\" stroke-dasharray=\"5 4\"/><rect x=\"305\" y=\"264\" width=\"150\" height=\"42\" rx=\"8\" class=\"sv-gold\"/><text x=\"380\" y=\"289.5\" text-anchor=\"middle\" class=\"sv-txb\">Code</text><line x1=\"274\" y1=\"244\" x2=\"318\" y2=\"262\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/><line x1=\"442\" y1=\"264\" x2=\"486\" y2=\"246\" class=\"sv-ln\" marker-end=\"url(#vmodel-a)\"/></svg>"
 },
 "venn": {
  "no": "13.3",
  "size": "sm",
  "caption": "A found 30, B found 20, both found 15. The estimate is 40 in total, so about 5 are still hidden.",
  "svg": "<svg viewBox=\"0 0 600 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Two testers</title><defs><marker id=\"venn-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"20\" y=\"14\" width=\"560\" height=\"212\" rx=\"8\" class=\"sv-box\"/><circle cx=\"235\" cy=\"120\" r=\"88\" class=\"sv-dom\"/><circle cx=\"350\" cy=\"120\" r=\"72\" class=\"sv-gold\"/><circle cx=\"235\" cy=\"120\" r=\"88\" class=\"sv-grid\"/><text x=\"195\" y=\"118\" text-anchor=\"middle\" class=\"sv-mut\">A only</text><text x=\"195\" y=\"138\" text-anchor=\"middle\" class=\"sv-txb\">15</text><text x=\"300\" y=\"118\" text-anchor=\"middle\" class=\"sv-mut\">both</text><text x=\"300\" y=\"138\" text-anchor=\"middle\" class=\"sv-txb\">15</text><text x=\"380\" y=\"118\" text-anchor=\"middle\" class=\"sv-mut\">B only</text><text x=\"380\" y=\"138\" text-anchor=\"middle\" class=\"sv-txb\">5</text><text x=\"500\" y=\"190\" text-anchor=\"middle\" class=\"sv-bad-t\">hidden</text><text x=\"500\" y=\"210\" text-anchor=\"middle\" class=\"sv-bad-t\">≈ 5</text></svg>"
 },
 "trianglea": {
  "no": "A.1",
  "size": "md",
  "caption": "Waterfall fixes the requirements. Agile fixes resources and time, and lets the features move.",
  "svg": "<svg viewBox=\"0 0 720 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Waterfall and agile triangles</title><defs><marker id=\"trianglea-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M180,60 L80,180 L280,180 Z\" class=\"sv-dom\"/><path d=\"M540,180 L440,60 L640,60 Z\" class=\"sv-gold\"/><text x=\"180\" y=\"48\" text-anchor=\"middle\" class=\"sv-txb\">Requirements (fixed)</text><text x=\"80\" y=\"200\" text-anchor=\"middle\" class=\"sv-tx\">Resources</text><text x=\"280\" y=\"200\" text-anchor=\"middle\" class=\"sv-tx\">Time</text><text x=\"440\" y=\"48\" text-anchor=\"middle\" class=\"sv-txb\">Resources (fixed)</text><text x=\"640\" y=\"48\" text-anchor=\"middle\" class=\"sv-txb\">Time (fixed)</text><text x=\"540\" y=\"200\" text-anchor=\"middle\" class=\"sv-tx\">Features</text><text x=\"180\" y=\"228\" text-anchor=\"middle\" class=\"sv-acc-t\">Waterfall: plan driven</text><text x=\"540\" y=\"228\" text-anchor=\"middle\" class=\"sv-acc-t\">Agile: value driven</text><text x=\"180\" y=\"150\" text-anchor=\"middle\" class=\"sv-mut\">estimate</text><text x=\"540\" y=\"95\" text-anchor=\"middle\" class=\"sv-mut\">estimate features</text></svg>"
 },
 "scrum": {
  "no": "A.2",
  "size": "xl",
  "caption": "One sprint: planning, work with a daily scrum, increment, review, retrospective.",
  "svg": "<svg viewBox=\"0 0 860 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>The Scrum flow</title><defs><marker id=\"scrum-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><rect x=\"10\" y=\"80\" width=\"120\" height=\"56\" rx=\"8\" class=\"sv-acc\"/><text x=\"70\" y=\"104\" text-anchor=\"middle\" class=\"sv-txb\">Product</text><text x=\"70\" y=\"121\" text-anchor=\"middle\" class=\"sv-txb\">backlog</text><rect x=\"170\" y=\"80\" width=\"120\" height=\"56\" rx=\"8\" class=\"sv-box\"/><text x=\"230\" y=\"104\" text-anchor=\"middle\" class=\"sv-txb\">Sprint</text><text x=\"230\" y=\"121\" text-anchor=\"middle\" class=\"sv-txb\">planning</text><rect x=\"330\" y=\"80\" width=\"120\" height=\"56\" rx=\"8\" class=\"sv-acc\"/><text x=\"390\" y=\"104\" text-anchor=\"middle\" class=\"sv-txb\">Sprint</text><text x=\"390\" y=\"121\" text-anchor=\"middle\" class=\"sv-txb\">backlog</text><rect x=\"490\" y=\"70\" width=\"130\" height=\"76\" rx=\"8\" class=\"sv-gold\"/><text x=\"555\" y=\"104\" text-anchor=\"middle\" class=\"sv-txb\">Sprint</text><text x=\"555\" y=\"121\" text-anchor=\"middle\" class=\"sv-mut\">1–4 weeks</text><rect x=\"660\" y=\"80\" width=\"90\" height=\"56\" rx=\"8\" class=\"sv-okb\"/><text x=\"705\" y=\"112.5\" text-anchor=\"middle\" class=\"sv-txb\">Increment</text><rect x=\"770\" y=\"20\" width=\"84\" height=\"48\" rx=\"8\" class=\"sv-box\"/><text x=\"812\" y=\"48.5\" text-anchor=\"middle\" class=\"sv-txb\">Review</text><rect x=\"770\" y=\"148\" width=\"84\" height=\"52\" rx=\"8\" class=\"sv-box\"/><text x=\"812\" y=\"170\" text-anchor=\"middle\" class=\"sv-txb\">Retro-</text><text x=\"812\" y=\"187\" text-anchor=\"middle\" class=\"sv-txb\">spective</text><line x1=\"130\" y1=\"108\" x2=\"168\" y2=\"108\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><line x1=\"290\" y1=\"108\" x2=\"328\" y2=\"108\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><line x1=\"450\" y1=\"108\" x2=\"488\" y2=\"108\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><line x1=\"620\" y1=\"108\" x2=\"658\" y2=\"108\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><path d=\"M530,70 C520,20 590,20 580,68\" class=\"sv-ln2\" marker-end=\"url(#scrum-a)\"/><text x=\"596\" y=\"54\" text-anchor=\"start\" class=\"sv-acc-t\">daily scrum, 15 min</text><line x1=\"750\" y1=\"95\" x2=\"770\" y2=\"66\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><line x1=\"812\" y1=\"68\" x2=\"812\" y2=\"146\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><path d=\"M770,186 L230,186 L230,138\" class=\"sv-ln\" marker-end=\"url(#scrum-a)\"/><text x=\"500\" y=\"204\" text-anchor=\"middle\" class=\"sv-mut\">next sprint starts at once</text><path d=\"M768,32 L640,32 L640,12 L70,12 L70,78\" class=\"sv-ln2\" marker-end=\"url(#scrum-a)\"/><text x=\"300\" y=\"30\" text-anchor=\"middle\" class=\"sv-acc-t\">revised product backlog</text></svg>"
 },
 "burndown": {
  "no": "A.3",
  "size": "md",
  "caption": "28 points in 20 days. Above the ideal line = behind; below = ahead.",
  "svg": "<svg viewBox=\"0 0 680 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Burndown chart</title><defs><marker id=\"burndown-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><line x1=\"60\" y1=\"220\" x2=\"650\" y2=\"220\" class=\"sv-ln\" marker-end=\"url(#burndown-a)\"/><line x1=\"60\" y1=\"220\" x2=\"60\" y2=\"16\" class=\"sv-ln\" marker-end=\"url(#burndown-a)\"/><line x1=\"60\" y1=\"35.2\" x2=\"620\" y2=\"220\" class=\"sv-grid\" stroke-dasharray=\"6 4\"/><path d=\"M60,35.2 L116,38.5 L172,51.7 L200,61.6 L228,78.1 L256,107.8 L312,134.2 L396,160.6\" class=\"sv-ln2\"/><circle cx=\"60\" cy=\"35.2\" r=\"4\" class=\"sv-pt\"/><circle cx=\"116\" cy=\"38.5\" r=\"4\" class=\"sv-pt\"/><circle cx=\"172\" cy=\"51.7\" r=\"4\" class=\"sv-pt\"/><circle cx=\"200\" cy=\"61.6\" r=\"4\" class=\"sv-pt\"/><circle cx=\"228\" cy=\"78.1\" r=\"4\" class=\"sv-pt\"/><circle cx=\"256\" cy=\"107.8\" r=\"4\" class=\"sv-pt\"/><circle cx=\"312\" cy=\"134.2\" r=\"4\" class=\"sv-pt\"/><circle cx=\"396\" cy=\"160.6\" r=\"4\" class=\"sv-pt\"/><text x=\"60\" y=\"238\" text-anchor=\"middle\" class=\"sv-mut\">0</text><text x=\"200\" y=\"238\" text-anchor=\"middle\" class=\"sv-mut\">5</text><text x=\"340\" y=\"238\" text-anchor=\"middle\" class=\"sv-mut\">10</text><text x=\"480\" y=\"238\" text-anchor=\"middle\" class=\"sv-mut\">15</text><text x=\"620\" y=\"238\" text-anchor=\"middle\" class=\"sv-mut\">20</text><text x=\"52\" y=\"224\" text-anchor=\"end\" class=\"sv-mut\">0</text><text x=\"52\" y=\"177.8\" text-anchor=\"end\" class=\"sv-mut\">7</text><text x=\"52\" y=\"131.6\" text-anchor=\"end\" class=\"sv-mut\">14</text><text x=\"52\" y=\"85.4\" text-anchor=\"end\" class=\"sv-mut\">21</text><text x=\"52\" y=\"39.2\" text-anchor=\"end\" class=\"sv-mut\">28</text><text x=\"210\" y=\"55.6\" text-anchor=\"start\" class=\"sv-bad-t\">day 5: 24 left, ideal 21 → behind</text><text x=\"390\" y=\"182.6\" text-anchor=\"end\" class=\"sv-ok-t\">ahead</text><text x=\"488\" y=\"167.8\" text-anchor=\"start\" class=\"sv-mut\">ideal</text><text x=\"340\" y=\"260\" text-anchor=\"middle\" class=\"sv-mut\">day of the sprint</text><text x=\"68\" y=\"16\" text-anchor=\"start\" class=\"sv-mut\">points left</text></svg>"
 },
 "pyramid": {
  "no": "A.4",
  "size": "md",
  "caption": "Traditional testing is an upside-down cone. Agile testing has a wide base of unit tests.",
  "svg": "<svg viewBox=\"0 0 680 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><title>Test pyramids</title><defs><marker id=\"pyramid-a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" class=\"sv-head\"/></marker></defs><path d=\"M30,20 L330,20 L296,60 L64,60 Z\" class=\"sv-badb\"/><path d=\"M64,64 L296,64 L262,104 L98,104 Z\" class=\"sv-box\"/><path d=\"M98,108 L262,108 L228,148 L132,148 Z\" class=\"sv-box\"/><path d=\"M132,152 L228,152 L194,192 L166,192 Z\" class=\"sv-okb\"/><text x=\"180\" y=\"45\" text-anchor=\"middle\" class=\"sv-txb\">Manual tests (UI)</text><text x=\"180\" y=\"89\" text-anchor=\"middle\" class=\"sv-mut\">Automated UI tests</text><text x=\"180\" y=\"133\" text-anchor=\"middle\" class=\"sv-mut\">Integration</text><text x=\"180\" y=\"177\" text-anchor=\"middle\" class=\"sv-txb\">Unit</text><path d=\"M486,20 L514,20 L548,60 L452,60 Z\" class=\"sv-badb\"/><path d=\"M452,64 L548,64 L582,104 L418,104 Z\" class=\"sv-box\"/><path d=\"M418,108 L582,108 L616,148 L384,148 Z\" class=\"sv-box\"/><path d=\"M384,152 L616,152 L650,192 L350,192 Z\" class=\"sv-okb\"/><text x=\"544\" y=\"38\" text-anchor=\"start\" class=\"sv-bad-t\">UI ≈ 1%</text><text x=\"500\" y=\"89\" text-anchor=\"middle\" class=\"sv-mut\">Service</text><text x=\"500\" y=\"133\" text-anchor=\"middle\" class=\"sv-mut\">Integration</text><text x=\"500\" y=\"177\" text-anchor=\"middle\" class=\"sv-txb\">Unit ≈ 70%</text><text x=\"180\" y=\"222\" text-anchor=\"middle\" class=\"sv-acc-t\">Traditional: find bugs</text><text x=\"500\" y=\"222\" text-anchor=\"middle\" class=\"sv-acc-t\">Agile: prevent bugs</text></svg>"
 }
}
};
