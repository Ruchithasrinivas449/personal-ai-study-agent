(function () {
  const module = (id, title, description, focus, skills, resources, estimatedTime, outcomes, completionCriteria, topics) => ({
    id,
    title,
    description,
    focus,
    skills,
    resources: resources || [],
    estimatedTime: estimatedTime || "2-4 weeks",
    outcomes,
    completionCriteria: completionCriteria || "Complete the lesson, practice task, and pass the module quiz.",
    topics: topics || []
  });

  const createTrack = (id, category, name, description, prerequisites, work, skills, project, moduleTitles) => ({
    id,
    category,
    name,
    description,
    prerequisites,
    work,
    skills,
    project,
    reviewStatus: "source-backed",
    reviewVersion: "draft-1",
    reviewedAt: null,
    reviewedBy: null,
    syllabusVersion: "draft",
    sourceStatus: "official-sources-listed",
    modules: moduleTitles.map((title, index) => module(
      `${id}-${index + 1}`,
      title,
      `Build the knowledge and evidence required for ${title} in ${name}.`,
      `${name}: ${title}`,
      [title, "Practice", "Review"],
      [],
      "2-4 weeks",
      `Apply ${title} to a realistic ${name} scenario.`,
      `Complete the focused task, review errors, and pass the module assessment.`
    ))
  });

  const generatedTracks = [
    createTrack("ssc", "Government", "SSC Exams", "Prepare for SSC CGL, CHSL, and related examinations.", "Graduate degree and consistent timed practice.", "Administrative and clerical government roles.", ["Quantitative aptitude", "Reasoning", "English", "General awareness"], "Complete a 30-day timed mock cycle with error analysis.", ["Foundation", "Quantitative Aptitude", "Reasoning", "English", "General Awareness", "Mocks & Revision"]),
    createTrack("railway", "Government", "Railway Jobs", "Prepare for railway technical and non-technical examinations.", "Relevant qualification and exam-specific eligibility.", "Operations, maintenance, ticketing, engineering, and administration.", ["General science", "Math", "Reasoning", "Awareness"], "Complete an exam-specific study plan and mock-test cycle.", ["Eligibility & Basics", "Mathematics", "General Intelligence", "General Science", "Current Affairs", "Mocks"]),
    createTrack("police", "Government", "Police & CAPF", "Prepare for police, CAPF, and uniformed-service examinations.", "Physical and educational eligibility.", "Public safety, investigation, law enforcement, and emergency response.", ["General studies", "Reasoning", "Physical readiness", "Current affairs"], "Complete a written-plan, physical-readiness, and interview cycle.", ["Written Foundation", "General Studies", "Reasoning", "Current Affairs", "Physical Preparation", "Interview"]),
    createTrack("state-pcs", "Government", "State PCS", "Prepare for state civil-service examinations.", "Graduate degree and strong regional knowledge.", "State administration, district governance, and public policy.", ["State polity", "History", "Geography", "Economics", "Current affairs"], "Build a state-specific current-affairs and answer-writing system.", ["State Foundation", "Polity & Governance", "History & Culture", "Geography", "Economy", "Current Affairs", "Mains Writing", "Interview"]),
    createTrack("defence", "Government", "Defence Officer", "Prepare for NDA, CDS, AFCAT, and officer-selection pathways.", "Exam-specific education and medical eligibility.", "Leadership and operations across defence services.", ["Mathematics", "English", "General ability", "Physical fitness", "Leadership"], "Complete written preparation, SSB practice, and fitness evidence.", ["Eligibility", "Mathematics", "English", "General Ability", "Physical Fitness", "SSB Practice"]),
    createTrack("judiciary", "Government", "Judicial Services", "Prepare for judicial-service examinations and legal practice.", "Law degree and jurisdiction-specific eligibility.", "Judicial decision-making, legal reasoning, and court procedure.", ["Constitutional law", "Criminal law", "Civil law", "Judgment writing"], "Complete a law-note, judgment-writing, and revision cycle.", ["Legal Foundations", "Constitutional Law", "Civil Law", "Criminal Law", "Evidence & Procedure", "Judgment Writing", "Mocks"]),
    createTrack("psu", "Government", "PSU Technical Exams", "Prepare for GATE and public-sector technical recruitment.", "Relevant engineering or science degree.", "Technical operations, maintenance, projects, and management.", ["Core technical", "General aptitude", "Reasoning", "Interview"], "Complete a technical revision cycle and mock-test plan.", ["Core Fundamentals", "Technical Subjects", "General Aptitude", "Reasoning", "Revision", "Interview"]),
    createTrack("accountant", "Government", "Government Accountant", "Prepare for accounting and finance examinations in government services.", "Commerce or accounting qualification.", "Accounts, audit, budgeting, and public financial management.", ["Accounting", "Auditing", "Taxation", "Economics"], "Build an accounts-practice and revision portfolio.", ["Accounting Basics", "Advanced Accounts", "Auditing", "Taxation", "Economics", "Mocks"]),
    createTrack("marketing", "Private", "Digital Marketing", "Build strategy, acquisition, content, analytics, and campaign skills.", "Basic communication and comfort with online tools.", "Plan campaigns, acquire customers, measure performance, and optimize.", ["Marketing strategy", "SEO", "Paid ads", "Content", "Analytics"], "Launch and evaluate a small campaign with transparent metrics.", ["Marketing Foundations", "Audience & Positioning", "SEO", "Paid Acquisition", "Content", "Analytics", "Campaign Project"]),
    createTrack("hr", "Private", "Human Resources", "Learn hiring, people operations, performance, and employee relations.", "Communication and basic people-management interest.", "Recruit, onboard, develop, and support employees.", ["Recruitment", "HR operations", "Performance", "Labor basics", "Communication"], "Create an HR process and employee-experience case.", ["HR Foundations", "Recruitment", "Onboarding", "Performance", "Employee Relations", "HR Analytics", "Case Project"]),
    createTrack("finance", "Private", "Financial Analyst", "Build accounting, valuation, modeling, and investment analysis skills.", "Basic accounting and spreadsheet confidence.", "Analyze companies, build models, and support financial decisions.", ["Accounting", "Excel", "Valuation", "Financial modeling", "Communication"], "Build a complete company financial model and investment memo.", ["Accounting", "Excel", "Financial Statements", "Valuation", "Financial Modeling", "Investment Memo"]),
    createTrack("consulting", "Private", "Management Consultant", "Develop structured problem solving, case interviews, and communication.", "Strong analytical and communication skills.", "Solve business problems and advise leadership teams.", ["Case solving", "Research", "Strategy", "Presentation", "Communication"], "Complete three end-to-end consulting case studies.", ["Business Fundamentals", "Structured Problem Solving", "Market Sizing", "Case Interviews", "Presentation", "Case Portfolio"]),
    createTrack("sales", "Private", "Sales Executive", "Learn prospecting, qualification, negotiation, and account growth.", "Communication and customer-focused mindset.", "Build pipeline, close opportunities, and retain customers.", ["Prospecting", "Discovery", "Negotiation", "CRM", "Account growth"], "Create a sales pipeline and role-play a complete deal.", ["Sales Foundations", "Prospecting", "Discovery", "Proposal", "Negotiation", "CRM", "Role-play"]),
    createTrack("operations", "Private", "Operations Manager", "Learn process design, planning, metrics, and continuous improvement.", "Basic analytical and organizational skills.", "Improve systems, capacity, quality, cost, and execution.", ["Process mapping", "Planning", "Lean", "Metrics", "Leadership"], "Improve a simulated process and show measurable evidence.", ["Operations Foundations", "Process Mapping", "Planning", "Quality", "Lean Improvement", "Metrics", "Case Project"]),
    createTrack("design", "Creative", "UX / UI Designer", "Learn user research, interaction design, prototyping, and usability.", "Visual curiosity and empathy for users.", "Research users and design accessible digital experiences.", ["User research", "Wireframes", "UI design", "Prototyping", "Usability"], "Create a researched, tested, accessible product design.", ["Design Foundations", "User Research", "Information Architecture", "Wireframes", "Visual Design", "Prototyping", "Usability Test"]),
    createTrack("graphic", "Creative", "Graphic Designer", "Build visual communication, typography, branding, and portfolio skills.", "Visual interest and basic design software.", "Create visual identities, campaigns, and communication assets.", ["Typography", "Color", "Branding", "Layout", "Tools"], "Create a complete brand identity and portfolio case.", ["Visual Foundations", "Typography", "Color", "Layout", "Branding", "Tools", "Portfolio"]),
    createTrack("writer", "Creative", "Content Writer", "Learn research, writing, editing, SEO, and audience communication.", "Reading and clear communication.", "Create useful content for brands, publications, or products.", ["Research", "Writing", "Editing", "SEO", "Audience"], "Publish a researched portfolio with measurable quality.", ["Writing Foundations", "Research", "Structure", "Editing", "SEO", "Audience", "Portfolio"]),
    createTrack("architect", "Engineering", "Civil / Architecture", "Build design, structures, materials, and construction knowledge.", "Science or engineering foundation.", "Design, plan, inspect, and deliver built environments.", ["Drawing", "Structures", "Materials", "Codes", "Project management"], "Create a complete design-and-construction case.", ["Design Foundations", "Drawing", "Structures", "Materials", "Codes", "Project Planning", "Portfolio"]),
    createTrack("mechanical", "Engineering", "Mechanical Engineer", "Build mechanics, thermodynamics, design, and manufacturing skills.", "Physics and mathematics foundation.", "Design machines, analyze systems, and improve manufacturing.", ["Mechanics", "Thermodynamics", "CAD", "Manufacturing", "Design"], "Complete a mechanical design and validation project.", ["Engineering Basics", "Mechanics", "Thermodynamics", "CAD", "Manufacturing", "Design Project"]),
    createTrack("electrical", "Engineering", "Electrical Engineer", "Build circuits, systems, control, and power fundamentals.", "Physics and mathematics foundation.", "Design, analyze, operate, and maintain electrical systems.", ["Circuits", "Power", "Control", "Signals", "Safety"], "Complete an electrical design and test project.", ["Electrical Basics", "Circuits", "Power Systems", "Control", "Signals", "Safety", "Project"]),
    createTrack("law", "Professional", "Lawyer / Legal Career", "Build legal reasoning, drafting, procedure, and client communication.", "Law degree and jurisdiction-specific eligibility.", "Advise clients, draft documents, argue cases, and manage legal risk.", ["Legal reasoning", "Drafting", "Procedure", "Research", "Communication"], "Create a legal research memo and drafting portfolio.", ["Legal Foundations", "Research", "Drafting", "Procedure", "Evidence", "Client Communication", "Portfolio"]),
    createTrack("entrepreneur", "Business", "Entrepreneur", "Turn a problem into a validated, sustainable business.", "Curiosity, customer empathy, and willingness to test.", "Identify opportunities, validate demand, build, sell, and manage.", ["Discovery", "Business model", "Finance", "Sales", "Operations"], "Validate a real customer problem and launch a minimum viable offer.", ["Opportunity Discovery", "Customer Validation", "Business Model", "Finance", "Sales", "Operations", "Launch"]),
    createTrack("pharmacist", "Medical", "Pharmacist", "Build pharmaceutical sciences, dispensing, safety, and patient communication.", "Relevant pharmacy education.", "Dispense medicines, advise patients, and maintain safe pharmacy practice.", ["Pharmaceutics", "Pharmacology", "Clinical practice", "Safety", "Communication"], "Complete a medication-safety and patient-counselling case.", ["Pharmacy Foundations", "Pharmaceutics", "Pharmacology", "Clinical Practice", "Medication Safety", "Patient Communication"]),
    createTrack("nursing", "Medical", "Nurse", "Build patient care, clinical skills, ethics, and healthcare communication.", "Nursing education and clinical eligibility.", "Assess, care for, monitor, and educate patients.", ["Patient care", "Clinical skills", "Anatomy", "Ethics", "Communication"], "Complete a clinical-care plan and safety reflection.", ["Nursing Foundations", "Anatomy & Physiology", "Clinical Skills", "Patient Care", "Ethics", "Communication", "Clinical Practice"])
  ];

  const tracks = [
    {
      id: "ias",
      category: "Government",
      name: "IAS / Civil Services",
      description: "Prepare for the UPSC Civil Services Examination with a complete Prelims, Mains, optional, and interview roadmap.",
      prerequisites: "Graduate degree, strong reading habits, and consistent daily preparation.",
      work: "Public administration, policy implementation, district leadership, and governance.",
      skills: ["Indian polity", "History", "Geography", "Economics", "Ethics", "Current affairs"],
      project: "Build a current-affairs notebook and complete a full Mains answer-writing cycle.",
      modules: [
        module("ias-foundation", "Foundation & NCERTs", "Build a strong base in core school-level concepts.", "NCERT concepts, map reading, and factual accuracy", ["NCERT", "Map work", "Note-making"], [["NCERT Official", "https://ncert.nic.in"]], "4-6 weeks", "Explain core concepts and make accurate notes.", "Finish NCERT reading, 20 map exercises, and one revision test."),
        module("ias-polity", "Indian Polity & Governance", "Understand the Constitution, institutions, and governance.", "Constitutional articles, institutions, governance, and current policy", ["Polity", "Governance", "Constitution"]),
        module("ias-history", "History & Culture", "Study ancient, medieval, modern, and cultural history.", "Chronology, themes, culture, and historical analysis", ["History", "Culture", "Chronology"]),
        module("ias-geography", "Geography & Environment", "Learn physical, Indian, and world geography with environment.", "Maps, climate, resources, disasters, and environmental policy", ["Geography", "Environment", "Map work"]),
        module("ias-economy", "Economy & Development", "Understand Indian economy, budgeting, and development.", "Macro concepts, budget, banking, growth, and poverty", ["Economics", "Budget", "Development"]),
        module("ias-ethics", "Ethics & Integrity", "Develop ethical reasoning and case-study decision making.", "Ethical theories, case studies, integrity, and leadership", ["Ethics", "Case studies", "Integrity"]),
        module("ias-current", "Current Affairs", "Create a daily, source-backed current-affairs system.", "Daily news, government reports, and issue linking", ["Current affairs", "Issue analysis", "News synthesis"]),
        module("ias-csat", "CSAT & Aptitude", "Build speed and accuracy for the Prelims aptitude paper.", "Comprehension, reasoning, numeracy, and time management", ["CSAT", "Reasoning", "Numeracy"]),
        module("ias-mains", "Mains Answer Writing", "Practice structured, balanced, and time-bound answers.", "Introductions, dimensions, examples, conclusion, and word limits", ["Answer writing", "Essay", "Evaluation"]),
        module("ias-interview", "Personality Test", "Prepare for the interview through self-awareness and public-policy discussion.", "DAF, current issues, body language, and balanced opinions", ["Interview", "DAF", "Communication"])
      ]
    },
    {
      id: "software",
      category: "IT",
      name: "Software Engineer",
      description: "Build programming, data structures, system design, and software delivery skills.",
      prerequisites: "Basic programming and logical problem solving.",
      work: "Design applications, solve coding problems, collaborate in teams, and ship reliable software.",
      skills: ["Programming", "DSA", "Databases", "System design", "Testing"],
      project: "Build a full-stack application with tests, documentation, and deployment.",
      modules: [
        module("swe-programming", "Programming Foundations", "Master language syntax, control flow, and debugging.", "Core language concepts and clean code", ["Programming", "Debugging"]),
        module("swe-dsa", "Data Structures & Algorithms", "Solve problems with correct complexity analysis.", "Arrays, trees, graphs, sorting, and complexity", ["DSA", "Problem solving"]),
        module("swe-database", "Databases & APIs", "Design schemas and build reliable API endpoints.", "SQL, indexing, transactions, REST, and validation", ["SQL", "APIs", "Data modeling"]),
        module("swe-testing", "Testing & Reliability", "Write tests and improve code quality.", "Unit tests, integration tests, CI, and debugging", ["Testing", "CI/CD", "Quality"]),
        module("swe-system", "System Design", "Design scalable, reliable application architecture.", "Caching, queues, databases, scaling, and trade-offs", ["System design", "Architecture"]),
        module("swe-interview", "Interview & Portfolio", "Prepare for coding and behavioral interviews.", "Communication, problem solving, resume, and portfolio", ["Interview", "Portfolio"])
      ]
    },
    {
      id: "data-analyst",
      category: "IT",
      name: "Data Analyst",
      description: "Turn raw data into decisions using SQL, spreadsheets, visualization, and statistics.",
      prerequisites: "Comfort with numbers and basic spreadsheets.",
      work: "Analyze business data, build dashboards, explain trends, and support decisions.",
      skills: ["SQL", "Excel", "Statistics", "Visualization", "Business analysis"],
      project: "Analyze a real dataset and publish a decision-focused dashboard.",
      modules: [
        module("da-excel", "Spreadsheet Foundations", "Clean, organize, and analyze data.", "Cleaning, formulas, pivots, and validation", ["Excel", "Data cleaning"]),
        module("da-sql", "SQL for Analysis", "Query, join, aggregate, and validate data.", "SELECT, joins, CTEs, windows, and performance", ["SQL", "Analysis"]),
        module("da-statistics", "Statistics", "Use descriptive and inferential statistics correctly.", "Distributions, sampling, tests, and uncertainty", ["Statistics", "Inference"]),
        module("da-visualization", "Visualization", "Communicate patterns clearly.", "Charts, dashboards, storytelling, and accessibility", ["Visualization", "Storytelling"]),
        module("da-business", "Business Analytics", "Connect analysis to decisions.", "Metrics, funnels, experiments, and recommendations", ["Business analysis", "Metrics"]),
        module("da-project", "Portfolio Project", "Create an end-to-end analysis.", "Question, data, methods, evidence, and limitations", ["Portfolio", "Communication"])
      ]
    },
    {
      id: "bank-po",
      category: "Government",
      name: "Bank PO / Banking Exams",
      description: "Prepare for banking aptitude, reasoning, English, and finance awareness.",
      prerequisites: "Graduate degree and regular timed practice.",
      work: "Manage banking operations, customer service, credit, and compliance.",
      skills: ["Quantitative aptitude", "Reasoning", "English", "Banking awareness", "Current affairs"],
      project: "Complete a 30-day timed mock-test cycle with error review.",
      modules: [
        module("bank-quant", "Quantitative Aptitude", "Build speed and accuracy in arithmetic and data interpretation.", "Percentages, ratios, averages, DI, and shortcuts", ["Quant", "Data interpretation"]),
        module("bank-reasoning", "Reasoning Ability", "Solve puzzles and logical questions efficiently.", "Puzzles, syllogisms, seating, and coding", ["Reasoning", "Puzzles"]),
        module("bank-english", "English Language", "Improve reading, grammar, and vocabulary.", "Reading, cloze, grammar, and error spotting", ["English", "Reading"]),
        module("bank-awareness", "Banking & Financial Awareness", "Learn banking systems, RBI, and financial terms.", "RBI, products, regulations, and economic terms", ["Banking", "Finance"]),
        module("bank-current", "Current Affairs", "Track banking and national developments.", "Daily news, monthly revision, and facts", ["Current affairs", "Revision"]),
        module("bank-mock", "Mocks & Interview", "Improve through timed tests and interview practice.", "Mock analysis, speed, interview, and confidence", ["Mock tests", "Interview"])
      ]
    },
    {
      id: "teacher",
      category: "Education",
      name: "Teacher / CTET",
      description: "Prepare for teaching eligibility, pedagogy, child development, and subject knowledge.",
      prerequisites: "Relevant degree and interest in child-centered education.",
      work: "Teach, assess learners, plan lessons, and support inclusive classrooms.",
      skills: ["Child development", "Pedagogy", "Language", "Subject knowledge", "Assessment"],
      project: "Create a lesson plan, assessment, and reflection for a real classroom topic.",
      modules: [
        module("teacher-child", "Child Development", "Understand learning, development, and diversity.", "Stages, cognition, motivation, and inclusive learning", ["Child development", "Inclusive education"]),
        module("teacher-pedagogy", "Pedagogy", "Plan engaging and evidence-based lessons.", "Teaching methods, classroom management, and assessment", ["Pedagogy", "Lesson planning"]),
        module("teacher-language", "Language & Comprehension", "Strengthen language teaching and comprehension.", "Language acquisition, reading, and grammar", ["Language", "Comprehension"]),
        module("teacher-math", "Mathematics Pedagogy", "Teach mathematics conceptually.", "Number sense, problem solving, and misconceptions", ["Mathematics", "Pedagogy"]),
        module("teacher-environment", "Environmental Studies", "Connect science, social science, and daily life.", "EVS concepts, inquiry, and integration", ["EVS", "Inquiry"]),
        module("teacher-practice", "Teaching Practice", "Apply your knowledge with lesson plans and assessment.", "Micro-teaching, reflection, and feedback", ["Teaching practice", "Assessment"])
      ]
    },
    {
      id: "doctor",
      category: "Medical",
      name: "Doctor / NEET Preparation",
      description: "Build Biology, Physics, Chemistry, and exam strategy for medical entrance.",
      prerequisites: "Science stream and strong conceptual preparation.",
      work: "Diagnose, treat, communicate, and continue learning in healthcare.",
      skills: ["Biology", "Physics", "Chemistry", "NCERT", "Exam strategy"],
      project: "Complete a structured revision and error-log cycle across all subjects.",
      modules: [
        module("neet-biology", "Biology", "Master NCERT concepts and application.", "NCERT, diagrams, concepts, and MCQs", ["Biology", "NCERT"]),
        module("neet-physics", "Physics", "Build conceptual and numerical problem-solving.", "Mechanics, electricity, optics, and numericals", ["Physics", "Problem solving"]),
        module("neet-chemistry", "Chemistry", "Balance organic, inorganic, and physical chemistry.", "Concepts, reactions, numericals, and memorization", ["Chemistry", "Reactions"]),
        module("neet-revision", "Revision & Error Log", "Use spaced repetition and mistake analysis.", "Active recall, weak topics, and revision cycles", ["Revision", "Error analysis"]),
        module("neet-mock", "Mock Tests", "Improve accuracy and time management.", "Timed tests, analysis, and strategy", ["Mock tests", "Time management"])
      ]
    },
    {
      id: "product",
      category: "Private",
      name: "Product Manager",
      description: "Learn discovery, prioritization, strategy, metrics, and execution.",
      prerequisites: "Curiosity about users, business, and technology.",
      work: "Define problems, align teams, prioritize work, measure outcomes, and improve products.",
      skills: ["Product discovery", "Metrics", "Prioritization", "Strategy", "Communication"],
      project: "Create a product case with user research, roadmap, metrics, and experiment.",
      modules: [
        module("pm-discovery", "User & Market Discovery", "Understand customers and problems.", "Interviews, segmentation, jobs-to-be-done, and evidence", ["Discovery", "Research"]),
        module("pm-strategy", "Product Strategy", "Define vision, outcomes, and positioning.", "Vision, market, differentiation, and roadmap", ["Strategy", "Roadmap"]),
        module("pm-prioritize", "Prioritization", "Choose high-impact work.", "RICE, trade-offs, dependencies, and stakeholder alignment", ["Prioritization", "Trade-offs"]),
        module("pm-metrics", "Product Metrics", "Measure success and user behavior.", "North-star, funnels, cohorts, and experiments", ["Metrics", "Analytics"]),
        module("pm-execution", "Execution & Communication", "Lead delivery and explain decisions.", "Specs, ceremonies, risks, and stakeholder communication", ["Execution", "Communication"]),
        module("pm-case", "Product Case Study", "Build a complete portfolio case.", "Problem, solution, metrics, trade-offs, and learning", ["Portfolio", "Case study"])
      ]
    },
    {
      id: "cyber",
      category: "IT",
      name: "Cybersecurity Engineer",
      description: "Learn defensive security, networks, systems, monitoring, and incident response.",
      prerequisites: "Basic networking and Linux fundamentals.",
      work: "Harden systems, monitor threats, assess vulnerabilities, and respond to incidents.",
      skills: ["Networking", "Linux", "Identity", "Monitoring", "Incident response"],
      project: "Build an authorized defensive monitoring and incident-response plan.",
      modules: [
        module("cyber-network", "Networking Foundations", "Understand protocols, traffic, and network boundaries.", "TCP/IP, DNS, routing, firewalls, and packet analysis", ["Networking", "Protocols"]),
        module("cyber-linux", "Linux & Systems", "Operate and secure Linux systems.", "Permissions, processes, logs, and hardening", ["Linux", "Hardening"]),
        module("cyber-security", "Security Principles", "Apply least privilege and defense in depth.", "Threat models, identity, encryption, and secure configuration", ["Security", "Identity"]),
        module("cyber-monitor", "Monitoring & Detection", "Detect suspicious behavior from logs.", "SIEM, alerts, baselines, and investigations", ["Monitoring", "Detection"]),
        module("cyber-response", "Incident Response", "Respond to incidents in a controlled process.", "Preparation, triage, containment, recovery, and lessons", ["Incident response", "Forensics"]),
        module("cyber-lab", "Authorized Security Lab", "Practice defensive skills in a safe lab.", "Lab rules, evidence, reporting, and remediation", ["Lab", "Reporting"])
      ]
    },
    {
      id: "researcher",
      category: "IT",
      name: "AI Researcher",
      description: "Build mathematical, machine-learning, and experimental research foundations.",
      prerequisites: "High-school mathematics and curiosity about scientific evidence.",
      work: "Read papers, design experiments, reproduce results, and publish findings.",
      skills: ["Mathematics", "Machine learning", "Research design", "Technical writing"],
      project: "Reproduce a small paper result and publish a transparent experiment report.",
      modules: []
    },
    {
      id: "engineer",
      category: "IT",
      name: "AI Engineer",
      description: "Build, evaluate, and deploy practical AI applications.",
      prerequisites: "Programming fundamentals and basic machine learning.",
      work: "Build LLM applications, evaluate quality, deploy models, and maintain systems.",
      skills: ["Python", "Data", "Machine learning", "LLM apps", "Deployment"],
      project: "Build and evaluate a retrieval-augmented assistant.",
      modules: [
        module("ai-python", "Python & Data", "Build reliable Python and data workflows.", "Python, NumPy, Pandas, and data quality", ["Python", "Data"]),
        module("ai-ml", "Machine Learning", "Understand training and evaluation.", "Models, validation, metrics, and feature engineering", ["ML", "Evaluation"]),
        module("ai-llm", "LLM Applications", "Build grounded AI applications.", "Prompts, retrieval, tools, and evaluation", ["LLM", "RAG"]),
        module("ai-deploy", "Deployment", "Serve and monitor AI systems.", "APIs, containers, latency, logs, and safety", ["Deployment", "Monitoring"]),
        module("ai-project", "Portfolio Project", "Build and document an end-to-end AI application.", "Requirements, architecture, evaluation, and limitations", ["Portfolio", "Documentation"])
      ]
    },
    ...generatedTracks
  ];

  function deriveTopics(title, trackName) {
    const titleKey = title.toLowerCase();
    const trackKey = trackName.toLowerCase();
    const sets = [
      [/foundation & ncerts/, ["NCERT basics", "Map reading", "Factual accuracy", "Note-making", "Revision", "Exam application"]],
      [/polity|governance/, ["Constitution", "Fundamental Rights", "Parliament", "Judiciary", "Federalism", "Governance"]],
      [/history|culture/, ["Ancient India", "Medieval India", "Modern India", "Freedom movement", "Culture", "Chronology"]],
      [/geography|environment/, ["Physical geography", "Indian geography", "Climate", "Resources", "Disasters", "Environmental policy"]],
      [/economy|development/, ["Macroeconomics", "Indian economy", "Budget", "RBI & banking", "Poverty", "Development"]],
      [/ethics|integrity/, ["Ethical theories", "Attitude", "Integrity", "Emotional intelligence", "Case studies", "Decision making"]],
      [/current affairs/, ["Daily news", "Government reports", "Issue linking", "Editorial analysis", "Monthly revision", "Fact checking"]],
      [/csat|aptitude/, ["Comprehension", "Reasoning", "Numeracy", "Data interpretation", "Decision making", "Time management"]],
      [/mains|answer writing/, ["Question analysis", "Introduction", "Balanced dimensions", "Examples", "Conclusion", "Word limits"]],
      [/personality|interview/, ["DAF", "Current issues", "Ethical opinions", "Communication", "Body language", "Balanced responses"]],
      [/quantitative|arithmetic|math/, ["Number systems", "Percentages", "Ratios & proportions", "Time & work", "Data interpretation", "Speed & accuracy"]],
      [/reasoning|logic|puzzle/, ["Classification", "Coding-decoding", "Syllogisms", "Seating arrangements", "Puzzles", "Decision making"]],
      [/english|language|writing/, ["Grammar", "Vocabulary", "Reading comprehension", "Sentence correction", "Editing", "Audience & tone"]],
      [/general awareness|current affairs|history|culture/, ["Core facts", "Chronology", "National institutions", "Geography", "Economics", "Recent developments"]],
      [/polity|governance|constitution/, ["Constitutional basics", "Fundamental Rights", "Institutions", "Federalism", "Governance", "Policy analysis"]],
      [/geography|environment/, ["Physical geography", "Indian geography", "Climate", "Resources", "Disasters", "Environmental policy"]],
      [/economy|finance|account/, ["Core principles", "Statements", "Budget & policy", "Analysis", "Valuation", "Risk & limitations"]],
      [/programming|coding|developer/, ["Syntax", "Variables", "Control flow", "Functions", "Debugging", "Clean code"]],
      [/data structures/, ["Arrays", "Strings", "Linked lists", "Stacks", "Queues", "Trees", "Graphs"]],
      [/algorithm|complexity|sorting|searching/, ["Complexity", "Sorting", "Searching", "Recursion", "Greedy", "Dynamic programming"]],
      [/database|sql|api|web/, ["Data model", "SQL / HTTP", "Queries / endpoints", "Indexes / validation", "Transactions / errors", "Performance / testing"]],
      [/system design|architecture/, ["Requirements", "Data models", "APIs", "Caching", "Scaling", "Reliability & trade-offs"]],
      [/data|analytics/, ["Data collection", "Cleaning", "SQL", "Statistics", "Visualization", "Decision recommendations"]],
      [/machine learning|ai|deep learning/, ["Data", "Models", "Training", "Evaluation", "Optimization", "Limitations"]],
      [/security|cyber/, ["Threat basics", "Networking", "Identity", "Hardening", "Detection", "Incident response"]],
      [/medical|biology|doctor|nursing|pharmac/, ["Foundations", "Human systems", "Clinical concepts", "Safety", "Patient communication", "Ethical practice"]],
      [/law|legal|judiciary/, ["Legal sources", "Core statutes", "Procedure", "Evidence", "Drafting", "Judgment & reasoning"]],
      [/marketing|sales|business|product/, ["Customer needs", "Market", "Positioning", "Strategy", "Execution", "Metrics & optimization"]],
      [/design|creative|graphic|ux/, ["Principles", "User needs", "Research", "Ideation", "Prototyping", "Testing & refinement"]]
    ];
    const match = sets.find(([pattern]) => pattern.test(titleKey)) || sets.find(([pattern]) => pattern.test(trackKey));
    return match ? match[1] : [
      `${title} fundamentals`,
      `${title} core concepts`,
      `${title} methods`,
      `${title} tools`,
      `${title} application`,
      `${title} case studies`,
      `${title} limitations`,
      `${title} advanced practice`
    ];
  }

  function topicDetails(topics) {
    return topics.map((title, index) => ({
      title,
      level: index < 2 ? "Basic" : index < 5 ? "Intermediate" : "Advanced",
      description: index < 2
        ? `Learn the foundational meaning, vocabulary, and first example of ${title}.`
        : index < 5
          ? `Apply ${title} to realistic tasks and compare the correct method with common mistakes.`
          : `Use ${title} in complex scenarios, compare alternatives, and explain limitations.`
    }));
  }

  function topicNote(topic, level, trackName, moduleTitle) {
    const action = level === "Basic"
      ? "learn the meaning, vocabulary, and a simple example"
      : level === "Intermediate"
        ? "apply it to a realistic task and compare the correct method with common mistakes"
        : "use it in a complex scenario, compare alternatives, and explain limitations";
    return {
      core: `${topic} is a core part of ${moduleTitle} for ${trackName}.`,
      keyPoints: [
        `Define ${topic} in your own words.`,
        `Identify when ${topic} is used and when it is not.`,
        `Connect ${topic} to the previous and next topic.`
      ],
      example: `Create one real ${trackName} example that uses ${topic}.`,
      mistake: `Do not memorize ${topic} without explaining the process, evidence, or result.`,
      action
    };
  }

  function previousYearResource(track, item) {
    const government = track.category === "Government" || track.domain === "government";
    const query = encodeURIComponent(
      government
        ? `${track.name} ${item.title} previous year question papers official`
        : `${track.name} ${item.title} practice problems case studies`
    );
    return {
      url: `https://www.google.com/search?q=${query}`,
      label: government
        ? "Official previous-year question search"
        : "Practice problems and case-study search"
    };
  }

  function resourcesFor(track, item, topics) {
    const domain = track.domain || (
      /ias|upsc|civil|government|ssc|railway|bank|police|defence|judiciary|pcs/.test(`${track.name} ${track.category}`.toLowerCase())
        ? "government"
        : /doctor|medical|neet|nurse|pharmac|health/.test(`${track.name} ${track.category}`.toLowerCase())
          ? "medical"
          : /law|legal|advocate|court/.test(`${track.name} ${track.category}`.toLowerCase())
            ? "law"
            : /teacher|education|ctet|lecturer/.test(`${track.name} ${track.category}`.toLowerCase())
              ? "education"
              : /data|sql|financ|account|analytics/.test(`${track.name} ${track.category}`.toLowerCase())
                ? "data"
                : /software|developer|programmer|coding|computer|ai|engineer|system/.test(`${track.name} ${track.category}`.toLowerCase())
                  ? "technology"
                  : /marketing|sales|product|hr|business|entrepreneur|operations/.test(`${track.name} ${track.category}`.toLowerCase())
                    ? "business"
                    : /design|artist|writer|fashion|content|creative/.test(`${track.name} ${track.category}`.toLowerCase())
                      ? "creative"
                      : "general"
    );
    const libraries = {
      government: [
        ["UPSC official portal", "https://upsc.gov.in", 5, "Official", "Current official syllabus and notices"],
        ["NCERT official books", "https://ncert.nic.in", 5, "Official textbook", "Free authoritative foundational books"],
        ["PIB official releases", "https://pib.gov.in", 4, "Official news", "Government policy and current affairs"]
      ],
      medical: [
        ["NCERT official books", "https://ncert.nic.in", 5, "Official textbook", "Authoritative exam foundations"],
        ["WHO learning resources", "https://www.who.int", 5, "Official", "Current global health guidance"],
        ["National Medical Commission", "https://www.nmc.org.in", 4, "Official", "Regulations and standards"]
      ],
      law: [
        ["India Code", "https://www.indiacode.nic.in", 5, "Official law", "Primary legislation"],
        ["Supreme Court of India", "https://main.sci.gov.in", 5, "Official judgment", "Primary judgments"],
        ["eCourts India", "https://ecourts.gov.in", 4, "Official portal", "Court procedures and filings"]
      ],
      education: [
        ["NCERT official books", "https://ncert.nic.in", 5, "Official textbook", "Curriculum-aligned content"],
        ["DIKSHA", "https://diksha.gov.in", 5, "Official learning", "Free lessons and teacher resources"],
        ["NPTEL", "https://nptel.ac.in", 4, "University course", "Structured subject learning"]
      ],
      data: [
        ["Kaggle Learn", "https://www.kaggle.com/learn", 5, "Hands-on course", "Short practical lessons with notebooks"],
        ["SQLBolt", "https://sqlbolt.com", 5, "Interactive course", "Clear SQL progression"],
        ["Google Data Analytics", "https://grow.google/certificates/data-analytics/", 4, "Structured course", "Broad analytics pathway"]
      ],
      python: [
        ["Python official documentation", "https://docs.python.org/3/", 5, "Official reference", "Authoritative language and standard-library guide", "Tutorial outline: interpreter, control flow, data structures, modules, I/O, exceptions, classes, standard library, virtual environments.", "2026-12-23"],
        ["Kaggle Learn — Python", "https://www.kaggle.com/learn/python", 5, "Hands-on course", "Short practical Python lessons", "Provider description: learn the most important language for data science.", "2026-12-23"],
        ["CodeWithHarry — Python", "https://www.youtube.com/@CodeWithHarry", 5, "Video course", "Popular beginner-friendly Hindi explanations", "YouTube channel resource; verify current playlist, language, and lesson order before following.", "2026-12-23"],
        ["freeCodeCamp — Python", "https://www.freecodecamp.org/learn/scientific-computing-with-python/", 4, "Project course", "Structured Python projects", "Provider course page; verify current project sequence and certificate requirements.", "2026-12-23"]
      ],
      technology: [
        ["freeCodeCamp", "https://www.freecodecamp.org", 5, "Hands-on course", "Large practical curriculum"],
        ["MDN Web Docs", "https://developer.mozilla.org", 5, "Official reference", "Deep and accurate web documentation"],
        ["NPTEL", "https://nptel.ac.in", 4, "University course", "Structured academic learning"]
      ],
      business: [
        ["Google Digital Garage", "https://learndigital.withgoogle.com/digitalgarage", 5, "Structured course", "Free practical business learning"],
        ["HubSpot Academy", "https://academy.hubspot.com", 5, "Industry course", "Strong marketing and sales modules"],
        ["Microsoft Learn", "https://learn.microsoft.com", 4, "Official learning", "Business and cloud skill pathways"]
      ],
      creative: [
        ["Figma Learn", "https://help.figma.com", 5, "Official tutorial", "Current design workflow lessons"],
        ["Adobe tutorials", "https://helpx.adobe.com", 5, "Official tutorial", "Tool-specific professional lessons"],
        ["Canva Design School", "https://www.canva.com/designschool", 4, "Creative course", "Accessible design foundations"]
      ],
      general: [
        ["Khan Academy", "https://www.khanacademy.org", 5, "Free course", "Clear beginner-to-advanced lessons"],
        ["NPTEL", "https://nptel.ac.in", 5, "University course", "Structured academic learning"],
        ["OpenLearn", "https://www.open.edu/openlearn", 4, "Open course", "Free flexible learning"]
      ]
    };
    const roleResources = {
      ias: [
        ["UPSC official", "https://upsc.gov.in", 5, "Official exam", "Syllabus, notices, and previous-year papers"],
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "Free foundational textbooks"],
        ["PIB official", "https://pib.gov.in", 5, "Official current affairs", "Government policy and releases"],
        ["Drishti IAS", "https://www.drishtiias.com", 4, "YouTube / course", "Hindi and English preparation content"]
      ],
      software: [
        ["MDN Web Docs", "https://developer.mozilla.org", 5, "Official reference", "Web standards and programming reference"],
        ["freeCodeCamp", "https://www.freecodecamp.org", 5, "Hands-on course", "Projects and interactive practice"],
        ["CodeWithHarry", "https://www.youtube.com/@CodeWithHarry", 5, "YouTube channel", "Beginner-friendly programming explanations"],
        ["The Net Ninja", "https://www.youtube.com/@NetNinja", 4, "YouTube channel", "Structured web-development tutorials"]
      ],
      "data-analyst": [
        ["Kaggle Learn", "https://www.kaggle.com/learn", 5, "Hands-on course", "Practical data and Python notebooks"],
        ["SQLBolt", "https://sqlbolt.com", 5, "Interactive course", "SQL lessons from basics to advanced"],
        ["Google Data Analytics", "https://grow.google/certificates/data-analytics/", 4, "Structured course", "Full analytics pathway"],
        ["Alex the Analyst", "https://www.youtube.com/@AlexTheAnalyst", 5, "YouTube channel", "Excel, SQL, Tableau, and portfolio lessons"]
      ],
      "bank-po": [
        ["IBPS official", "https://www.ibps.in", 5, "Official exam", "Notifications and previous-year information"],
        ["RBI official", "https://www.rbi.org.in", 5, "Official reference", "Banking and financial awareness"],
        ["Adda247", "https://www.adda247.com", 4, "App / course", "Banking exam lessons and mocks"],
        ["Testbook", "https://testbook.com", 4, "App / course", "Practice tests and topic videos"]
      ],
      teacher: [
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "Curriculum-aligned subject content"],
        ["DIKSHA", "https://diksha.gov.in", 5, "Official learning", "Free lessons and teacher resources"],
        ["CTET official", "https://ctet.nic.in", 5, "Official exam", "Syllabus, notices, and papers"],
        ["StudyIQ", "https://www.youtube.com/@StudyIQeducation", 4, "YouTube channel", "Teaching-exam concepts and revision"]
      ],
      doctor: [
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "Core science foundations"],
        ["NMC official", "https://www.nmc.org.in", 5, "Official authority", "Medical education standards"],
        ["Khan Academy", "https://www.khanacademy.org", 5, "Free course", "Concept explanations and practice"],
        ["Unacademy", "https://www.youtube.com/@Unacademy", 4, "YouTube channel", "NEET and medical entrance lessons"]
      ],
      product: [
        ["Product School", "https://productschool.com", 4, "Course", "Product management concepts and interviews"],
        ["Mind the Product", "https://www.mindtheproduct.com", 4, "Community / course", "Research, strategy, and delivery"],
        ["Lenny's Podcast", "https://www.lennysnewsletter.com", 4, "Podcast / articles", "Product leaders and real cases"],
        ["Reforge", "https://www.reforge.com", 4, "Advanced course", "Growth, product strategy, and experimentation"]
      ],
      cyber: [
        ["Cisco Networking Academy", "https://www.netacad.com", 5, "Official course", "Networking and cybersecurity foundations"],
        ["TryHackMe", "https://tryhackme.com", 5, "Hands-on lab", "Beginner-friendly defensive and ethical labs"],
        ["PortSwigger Academy", "https://portswigger.net/web-security", 5, "Official lab", "Web security learning and exercises"],
        ["The Cyber Mentor", "https://www.youtube.com/@TCMSecurityAcademy", 4, "YouTube channel", "Cybersecurity concepts and demonstrations"]
      ],
      researcher: [
        ["arXiv", "https://arxiv.org", 5, "Research source", "Current research papers"],
        ["MIT OpenCourseWare", "https://ocw.mit.edu", 5, "University course", "Free advanced courses"],
        ["Stanford Online", "https://online.stanford.edu", 4, "University course", "Research and AI learning"],
        ["3Blue1Brown", "https://www.youtube.com/@3blue1brown", 5, "YouTube channel", "Visual mathematics explanations"]
      ],
      engineer: [
        ["Python official", "https://docs.python.org/3", 5, "Official reference", "Language and standard library"],
        ["Kaggle Learn", "https://www.kaggle.com/learn", 5, "Hands-on course", "Python and machine-learning notebooks"],
        ["freeCodeCamp", "https://www.freecodecamp.org", 5, "Hands-on course", "Projects and coding practice"],
        ["DeepLearning.AI", "https://www.deeplearning.ai", 4, "Course", "AI and machine-learning specializations"]
      ],
      ssc: [
        ["SSC official", "https://ssc.gov.in", 5, "Official exam", "Notifications, syllabus, and papers"],
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "General studies foundations"],
        ["Adda247", "https://www.adda247.com", 4, "App / course", "SSC lessons and mocks"],
        ["Testbook", "https://testbook.com", 4, "App / course", "Topic practice and tests"]
      ],
      railway: [
        ["RRB official", "https://www.indianrailways.gov.in", 5, "Official portal", "Recruitment notices and updates"],
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "General science and mathematics"],
        ["Testbook", "https://testbook.com", 4, "App / course", "Railway exam preparation"],
        ["Adda247", "https://www.adda247.com", 4, "App / course", "Railway lessons and mocks"]
      ],
      police: [
        ["SSC official", "https://ssc.gov.in", 5, "Official exam", "CAPF and police recruitment notices"],
        ["UPSC official", "https://upsc.gov.in", 5, "Official exam", "Central police force examinations"],
        ["StudyIQ", "https://www.youtube.com/@StudyIQeducation", 4, "YouTube channel", "General studies and current affairs"],
        ["Adda247", "https://www.adda247.com", 4, "App / course", "Reasoning and mock practice"]
      ],
      "state-pcs": [
        ["UPSC official", "https://upsc.gov.in", 5, "Official exam", "Civil-service pattern and syllabus"],
        ["NCERT official", "https://ncert.nic.in", 5, "Official textbook", "Core state and national subjects"],
        ["Drishti IAS", "https://www.drishtiias.com", 4, "Course / YouTube", "State and national civil-service preparation"],
        ["StudyIQ", "https://www.youtube.com/@StudyIQeducation", 4, "YouTube channel", "State GK and current affairs"]
      ],
      defence: [
        ["Join Indian Army", "https://joinindianarmy.nic.in", 5, "Official", "Army eligibility and notices"],
        ["UPSC official", "https://upsc.gov.in", 5, "Official exam", "NDA and CDS notices"],
        ["SSB Crack", "https://www.ssbcrack.com", 4, "Preparation portal", "SSB and defence-exam guidance"],
        ["Unacademy", "https://www.youtube.com/@Unacademy", 4, "YouTube channel", "NDA, CDS, and AFCAT lessons"]
      ],
      judiciary: [
        ["India Code", "https://www.indiacode.nic.in", 5, "Official law", "Primary legislation"],
        ["Supreme Court", "https://main.sci.gov.in", 5, "Official judgments", "Primary case law"],
        ["Lawctopus", "https://www.lawctopus.com", 4, "Legal learning", "Judiciary preparation and resources"],
        ["Unacademy Law", "https://www.youtube.com/@Unacademy", 4, "YouTube channel", "Law and judiciary lessons"]
      ],
      psu: [
        ["GATE official", "https://gate2025.iitr.ac.in", 5, "Official exam", "Technical exam syllabus and papers"],
        ["NPTEL", "https://nptel.ac.in", 5, "University course", "Core engineering subjects"],
        ["Made Easy", "https://www.madeeasy.in", 4, "Course", "Technical exam preparation"],
        ["Gate Academy", "https://www.thegateacademy.com", 4, "Course", "GATE and PSU preparation"]
      ],
      accountant: [
        ["ICAI official", "https://www.icai.org", 5, "Official authority", "Accounting and auditing standards"],
        ["RBI official", "https://www.rbi.org.in", 5, "Official reference", "Financial policy and regulation"],
        ["Commerce Wallah", "https://www.youtube.com/@CommerceWallah", 4, "YouTube channel", "Accounting and commerce lessons"],
        ["Adda247", "https://www.adda247.com", 4, "App / course", "Government-accounting exam practice"]
      ],
      marketing: [
        ["Google Digital Garage", "https://learndigital.withgoogle.com/digitalgarage", 5, "Official course", "Digital marketing fundamentals"],
        ["HubSpot Academy", "https://academy.hubspot.com", 5, "Industry course", "Marketing and sales learning"],
        ["Semrush Academy", "https://www.semrush.com/academy", 4, "Course", "SEO and content marketing"],
        ["Neil Patel", "https://www.youtube.com/@NeilPatel", 4, "YouTube channel", "SEO and growth marketing"]
      ],
      hr: [
        ["SHRM", "https://www.shrm.org", 5, "Professional authority", "HR standards and resources"],
        ["LinkedIn Learning", "https://www.linkedin.com/learning", 4, "Course", "People management and HR skills"],
        ["People Matters", "https://www.peoplematters.in", 4, "Industry publication", "HR trends and practice"],
        ["HR Spotlight", "https://www.youtube.com/@HRSpotlight", 4, "YouTube channel", "HR concepts and interviews"]
      ],
      finance: [
        ["CFA Institute", "https://www.cfainstitute.org", 5, "Professional authority", "Investment and analysis standards"],
        ["Khan Academy", "https://www.khanacademy.org", 5, "Free course", "Accounting and finance fundamentals"],
        ["Aswath Damodaran", "https://pages.stern.nyu.edu/~adamodar", 5, "University resources", "Valuation and corporate finance"],
        ["Corporate Finance Institute", "https://corporatefinanceinstitute.com", 4, "Course", "Financial modeling and valuation"]
      ],
      consulting: [
        ["Harvard Business Review", "https://hbr.org", 5, "Business publication", "Strategy and management cases"],
        ["McKinsey Insights", "https://www.mckinsey.com/insights", 4, "Industry research", "Business problems and frameworks"],
        ["Case Interview", "https://www.caseinterview.com", 4, "Practice portal", "Case-interview methods"],
        ["Victor Cheng", "https://www.youtube.com/@VictorCheng", 4, "YouTube channel", "Case solving and interviews"]
      ],
      sales: [
        ["HubSpot Academy", "https://academy.hubspot.com", 5, "Industry course", "Inbound sales and CRM"],
        ["Salesforce Trailhead", "https://trailhead.salesforce.com", 5, "Official course", "CRM and sales workflows"],
        ["LinkedIn Sales Solutions", "https://business.linkedin.com/sales-solutions", 4, "Professional course", "Prospecting and account strategy"],
        ["Sandler", "https://www.sandler.com", 4, "Training", "Consultative selling methods"]
      ],
      operations: [
        ["APICS / ASCM", "https://www.ascm.org", 5, "Professional authority", "Operations and supply-chain standards"],
        ["Lean Six Sigma", "https://www.sixsigmadaily.com", 4, "Course", "Process improvement methods"],
        ["Coursera", "https://www.coursera.org", 4, "Course", "Operations and supply-chain pathways"],
        ["SCM Dojo", "https://www.scmdojo.com", 4, "Learning portal", "Supply-chain concepts and cases"]
      ],
      design: [
        ["Figma Learn", "https://help.figma.com", 5, "Official tutorial", "UI/UX workflow and prototyping"],
        ["Nielsen Norman Group", "https://www.nngroup.com", 5, "Research authority", "Usability and UX research"],
        ["Adobe tutorials", "https://helpx.adobe.com", 4, "Official tutorial", "Design tools and workflows"],
        ["DesignCourse", "https://www.youtube.com/@DesignCourse", 4, "YouTube channel", "UI/UX and frontend design"]
      ],
      graphic: [
        ["Adobe tutorials", "https://helpx.adobe.com", 5, "Official tutorial", "Professional design tools"],
        ["Canva Design School", "https://www.canva.com/designschool", 5, "Creative course", "Visual design foundations"],
        ["The Futur", "https://www.youtube.com/@TheFutur", 5, "YouTube channel", "Branding and design business"],
        ["Yes I'm a Designer", "https://www.youtube.com/@YesImADesign", 4, "YouTube channel", "Graphic-design techniques"]
      ],
      writer: [
        ["Google Skillshop", "https://skillshop.withgoogle.com", 4, "Official course", "Search and content marketing"],
        ["HubSpot Academy", "https://academy.hubspot.com", 5, "Course", "Content strategy and marketing"],
        ["Grammarly", "https://www.grammarly.com", 4, "Writing app", "Grammar and clarity support"],
        ["ProWritingAid", "https://prowritingaid.com", 4, "Writing app", "Editing and style analysis"]
      ],
      architect: [
        ["Council of Architecture", "https://www.coa.gov.in", 5, "Official authority", "Architecture standards and notices"],
        ["Autodesk Learning", "https://learn.autodesk.com", 5, "Official course", "CAD and BIM tools"],
        ["NPTEL", "https://nptel.ac.in", 4, "University course", "Architecture and engineering subjects"],
        ["Architectural Digest", "https://www.architecturaldigest.com", 4, "Publication", "Built-environment examples"]
      ],
      mechanical: [
        ["NPTEL", "https://nptel.ac.in", 5, "University course", "Mechanical engineering subjects"],
        ["MIT OpenCourseWare", "https://ocw.mit.edu", 5, "University course", "Mechanics and thermodynamics"],
        ["Autodesk Learning", "https://learn.autodesk.com", 4, "Official course", "CAD and manufacturing"],
        ["Learn Engineering", "https://www.youtube.com/@LearnEngineering", 4, "YouTube channel", "Visual mechanical concepts"]
      ],
      electrical: [
        ["NPTEL", "https://nptel.ac.in", 5, "University course", "Electrical engineering subjects"],
        ["All About Circuits", "https://www.allaboutcircuits.com", 5, "Learning portal", "Circuits and electronics"],
        ["The Engineering Mindset", "https://www.youtube.com/@EngineeringMindset", 5, "YouTube channel", "Electrical concepts explained visually"],
        ["EEVblog", "https://www.youtube.com/@EEVblog", 4, "YouTube channel", "Electronics and engineering practice"]
      ],
      law: [
        ["India Code", "https://www.indiacode.nic.in", 5, "Official law", "Primary legislation"],
        ["Supreme Court", "https://main.sci.gov.in", 5, "Official judgments", "Primary case law"],
        ["NLSIU", "https://www.nls.ac.in", 4, "University course", "Legal education resources"],
        ["Lawctopus", "https://www.lawctopus.com", 4, "Legal learning", "Research, drafting, and career resources"]
      ],
      entrepreneur: [
        ["Startup India", "https://www.startupindia.gov.in", 5, "Official portal", "Startup policy and resources"],
        ["Y Combinator", "https://www.ycombinator.com/library", 5, "Course / library", "Startup and product lessons"],
        ["Harvard Business Review", "https://hbr.org", 4, "Business publication", "Strategy and leadership"],
        ["GaryVee", "https://www.youtube.com/@GaryVee", 4, "YouTube channel", "Entrepreneurship and marketing"]
      ],
      pharmacist: [
        ["PCI official", "https://pci.nic.in", 5, "Official authority", "Pharmacy standards and notices"],
        ["WHO", "https://www.who.int", 5, "Official authority", "Medicines and patient safety"],
        ["NPTEL", "https://nptel.ac.in", 4, "University course", "Pharmaceutical science subjects"],
        ["Pharmacology Concepts", "https://www.youtube.com/@PharmacologyConcepts", 4, "YouTube channel", "Visual pharmacology lessons"]
      ],
      nursing: [
        ["NMC official", "https://www.nmc.org.in", 5, "Official authority", "Nursing and medical standards"],
        ["WHO", "https://www.who.int", 5, "Official authority", "Patient safety and public health"],
        ["Osmosis", "https://www.osmosis.org", 4, "Learning platform", "Medical and nursing concepts"],
        ["RegisteredNurseRN", "https://www.youtube.com/@RegisteredNurseRN", 4, "YouTube channel", "Nursing concepts and skills"]
      ]
    };
    const base = roleResources[track.id] || libraries[domain] || libraries.general;
    const topicQuery = encodeURIComponent(`${track.name} ${item.title} ${topics[0]} official course`);
    const providerCount = roleResources[track.id] ? 4 : domain === "python" ? 4 : 3;
    const providers = base.slice(0, providerCount);
    if (roleResources[track.id] || domain === "python") return providers;
    return [
      ...providers,
      [`Search official ${topics[0]} resources`, `https://www.google.com/search?q=${topicQuery}`, 3, "Topic search", "Compare official and recognized sources", "Search results change. Verify provider authority, course date, language, and topic coverage.", "2026-12-23"]
    ];
  }

  function buildPracticeBank(track, item, topics, details) {
    const isGovernment = track.category === "Government" || track.domain === "government";
    const previousYearLink = `https://www.google.com/search?q=${encodeURIComponent(`${track.name} previous year question papers official`)}`;
    const levels = [
      { name: "Beginner", count: 10 },
      { name: "Intermediate", count: 10 },
      { name: "Advanced", count: 10 }
    ];
    const questions = [];
    levels.forEach((level, levelIndex) => {
      for (let index = 0; index < level.count; index += 1) {
        const detail = details[(index + levelIndex * 2) % details.length];
        const topic = detail.title;
        const questionNumber = levelIndex * 10 + index + 1;
        const isPreviousYear = isGovernment;
        let prompt;
        let options;
        let hint;
        if (level.name === "Beginner") {
          prompt = `Q${questionNumber}. What is the correct first step when studying ${topic}?`;
          options = [`Explain ${topic} and give one simple example`, `Skip the definition`, `Memorize without understanding`, `Use an unrelated method`];
          hint = `Start with a clear definition and one simple example of ${topic}.`;
        } else if (level.name === "Intermediate") {
          prompt = `Q${questionNumber}. Which approach best applies ${topic} in ${track.name}?`;
          options = [`Use a realistic task, evidence, and a clear process`, `Use a vague guess`, `Copy an answer without understanding`, `Ignore constraints`];
          hint = `Apply ${topic} to a specific task and show the steps.`;
        } else {
          prompt = `Q${questionNumber}. A complex ${track.name} case involves ${topic}. What is the strongest response?`;
          options = [`Compare alternatives, use evidence, state trade-offs and limitations`, `Choose the fastest answer`, `Ignore constraints`, `Use unsupported opinion`];
          hint = `Advanced answers compare alternatives and explain limitations.`;
        }
        questions.push({
          prompt,
          options,
          answer: 0,
          hint,
          level: level.name,
          source: isPreviousYear ? "Previous-year style" : "Module practice",
          sourceLink: isPreviousYear ? previousYearLink : "",
          sourceNote: isPreviousYear
            ? "This is an exam-style practice question, not a verified original PYQ. Confirm exact wording and answer against the official previous-year paper."
            : `Practice for ${item.title}: ${topic}.`
        });
      }
    });
    return questions;
  }

  function buildCustomTrack(goal) {
    const goalText = goal.trim();
    const lower = goalText.toLowerCase();
    const slug = lower.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "career";
    const domain = /python/.test(lower)
      ? "python"
      : /ias|upsc|civil service|pcs|government|ssc|railway|bank|police|defence|judiciary/.test(lower)
      ? "government"
      : /doctor|medical|neet|nurse|pharmac|health/.test(lower)
      ? "medical"
      : /software|programmer|developer|coding|computer|ai|data scientist|engineer/.test(lower)
      ? "technology"
      : /data analyst|analytics|sql|financ|account|business analyst/.test(lower)
      ? "data"
      : /law|legal|advocate|court/.test(lower)
      ? "law"
      : /teacher|education|ctet|lecturer/.test(lower)
      ? "education"
      : /marketing|sales|product|hr|business|entrepreneur/.test(lower)
      ? "business"
      : /design|artist|writer|fashion|content|creative/.test(lower)
      ? "creative"
      : "general";

    const blueprints = {
      government: [
        ["Eligibility & Exam Pattern", ["Eligibility", "Exam stages", "Syllabus", "Marking", "Timeline", "Resources"]],
        ["Foundation Subjects", ["NCERT basics", "Core concepts", "Reading method", "Note-making", "Revision", "Accuracy"]],
        ["General Studies", ["Polity", "History", "Geography", "Economics", "Environment", "Science"]],
        ["Current Affairs", ["Daily news", "Government reports", "Issue linking", "Editorial analysis", "Monthly revision", "Fact checking"]],
        ["Reasoning & Aptitude", ["Comprehension", "Reasoning", "Numeracy", "Data interpretation", "Decision making", "Time management"]],
        ["Optional / Specialized Subject", ["Syllabus mapping", "Core theory", "Case examples", "Answer application", "Revision", "Evaluation"]],
        ["Mains Answer Writing", ["Question analysis", "Introduction", "Dimensions", "Examples", "Conclusion", "Word limits"]],
        ["Essay Writing", ["Topic selection", "Structure", "Thesis", "Arguments", "Examples", "Balanced conclusion"]],
        ["Mock Tests", ["Timed practice", "Error log", "Accuracy", "Speed", "Section strategy", "Review cycle"]],
        ["Interview / Personality Test", ["DAF", "Current issues", "Ethical opinions", "Communication", "Body language", "Balanced responses"]]
      ],
      medical: [
        ["Eligibility & Exam Pattern", ["Eligibility", "Subjects", "Marking", "Syllabus", "Timeline", "Resources"]],
        ["Biology Foundations", ["Cell biology", "Genetics", "Human physiology", "Plant biology", "Ecology", "NCERT diagrams"]],
        ["Physics Foundations", ["Mechanics", "Electricity", "Optics", "Modern physics", "Numericals", "Units & accuracy"]],
        ["Chemistry Foundations", ["Physical chemistry", "Organic chemistry", "Inorganic chemistry", "Reactions", "Numericals", "NCERT facts"]],
        ["Concept Integration", ["Cross-topic links", "Diagrams", "Formulas", "Exceptions", "Memory cues", "Application"]],
        ["Practice & Problem Solving", ["MCQs", "Assertion-reason", "Numericals", "Time management", "Accuracy", "Error analysis"]],
        ["Revision System", ["Active recall", "Spaced repetition", "Weak topics", "Formula sheets", "Diagram recall", "Mock review"]],
        ["Mock Tests", ["Full tests", "Section tests", "Time strategy", "Negative marking", "Accuracy", "Performance trend"]],
        ["Clinical / Career Readiness", ["Ethics", "Patient communication", "Safety", "Case reasoning", "Documentation", "Professional conduct"]]
      ],
      technology: [
        ["Programming Foundations", ["Syntax", "Variables", "Control flow", "Functions", "Debugging", "Clean code"]],
        ["Data Structures", ["Arrays", "Strings", "Linked lists", "Stacks", "Trees", "Graphs"]],
        ["Algorithms", ["Complexity", "Sorting", "Searching", "Recursion", "Greedy", "Dynamic programming"]],
        ["Databases", ["Relational model", "SQL", "Indexes", "Transactions", "Normalization", "Performance"]],
        ["Web / APIs", ["HTTP", "REST", "Authentication", "Validation", "Error handling", "Testing"]],
        ["System Design", ["Requirements", "Data models", "Caching", "Queues", "Scaling", "Reliability"]],
        ["Testing & DevOps", ["Unit tests", "Integration tests", "CI/CD", "Containers", "Monitoring", "Security"]],
        ["Portfolio Project", ["Problem", "Architecture", "Implementation", "Tests", "Deployment", "Documentation"]],
        ["Interview Preparation", ["Problem solving", "Communication", "System design", "Behavioral answers", "Trade-offs", "Code quality"]]
      ],
      python: [
        ["Python Foundations", ["Python syntax", "Variables", "Data types", "Operators", "Input / output", "Debugging"]],
        ["Control Flow", ["if / else", "Loops", "Range", "Break / continue", "Nested logic", "Flowcharts"]],
        ["Functions", ["Function syntax", "Parameters", "Return values", "Scope", "Recursion", "Best practices"]],
        ["Data Structures", ["Lists", "Tuples", "Sets", "Dictionaries", "Comprehensions", "Nested structures"]],
        ["File & Error Handling", ["File reading", "File writing", "Exceptions", "Try / except", "Context managers", "Logging"]],
        ["Object-Oriented Python", ["Classes", "Objects", "Inheritance", "Encapsulation", "Polymorphism", "Design patterns"]],
        ["Modules & Packages", ["Imports", "PIP", "Virtual environments", "Standard library", "Third-party packages", "Project structure"]],
        ["Python for Data", ["NumPy", "Pandas", "Data cleaning", "Visualization", "Statistics", "Data workflows"]],
        ["Web / APIs", ["HTTP", "Requests", "Flask", "FastAPI", "JSON", "Authentication"]],
        ["Python Portfolio", ["Problem", "Design", "Implementation", "Tests", "Documentation", "Deployment"]],
        ["Python Interview", ["Concepts", "Coding problems", "Complexity", "Debugging", "System thinking", "Communication"]]
      ],
      data: [
        ["Spreadsheet Foundations", ["Data entry", "Cleaning", "Formulas", "Pivot tables", "Validation", "Charts"]],
        ["SQL", ["SELECT", "Joins", "Aggregations", "CTEs", "Window functions", "Query performance"]],
        ["Statistics", ["Descriptive statistics", "Probability", "Sampling", "Hypothesis tests", "Confidence", "Limitations"]],
        ["Data Visualization", ["Chart choice", "Dashboard layout", "Color", "Accessibility", "Storytelling", "Annotations"]],
        ["Business Analysis", ["Metrics", "Funnels", "Segments", "Experiments", "Recommendations", "Trade-offs"]],
        ["Portfolio Project", ["Question", "Data", "Cleaning", "Analysis", "Dashboard", "Decision memo"]],
        ["Interview Preparation", ["Case questions", "SQL", "Metrics", "Communication", "Business impact", "Limitations"]]
      ],
      law: [
        ["Legal Foundations", ["Sources of law", "Legal vocabulary", "Court system", "Precedent", "Statutes", "Ethics"]],
        ["Core Subjects", ["Constitutional law", "Civil law", "Criminal law", "Contracts", "Torts", "Evidence"]],
        ["Legal Research", ["Research question", "Authorities", "Case analysis", "Statutes", "Citation", "Synthesis"]],
        ["Drafting", ["Facts", "Issue", "Rule", "Analysis", "Conclusion", "Precision"]],
        ["Procedure", ["Jurisdiction", "Filing", "Pleadings", "Evidence", "Hearings", "Remedies"]],
        ["Case Practice", ["Fact pattern", "Issue spotting", "Rule application", "Counterarguments", "Conclusion", "Review"]],
        ["Professional Readiness", ["Client communication", "Ethics", "Confidentiality", "Time management", "Advocacy", "Judgment"]]
      ],
      education: [
        ["Child Development", ["Development stages", "Learning", "Motivation", "Diversity", "Special needs", "Inclusive education"]],
        ["Pedagogy", ["Learning objectives", "Teaching methods", "Lesson planning", "Assessment", "Classroom management", "Feedback"]],
        ["Subject Knowledge", ["Core syllabus", "Concepts", "Examples", "Misconceptions", "Application", "Revision"]],
        ["Language & Comprehension", ["Reading", "Grammar", "Vocabulary", "Writing", "Communication", "Assessment"]],
        ["Teaching Practice", ["Micro-teaching", "Lesson plan", "Delivery", "Assessment", "Reflection", "Improvement"]],
        ["Exam / Interview", ["Syllabus", "MCQs", "Pedagogical cases", "Teaching demonstration", "Communication", "Ethics"]]
      ],
      business: [
        ["Role Foundations", ["Core vocabulary", "Customer", "Market", "Value", "Process", "Metrics"]],
        ["Research & Discovery", ["Questions", "Research", "Segmentation", "Evidence", "Insights", "Priorities"]],
        ["Strategy", ["Goals", "Positioning", "Options", "Trade-offs", "Roadmap", "Risks"]],
        ["Execution", ["Plan", "Stakeholders", "Timeline", "Communication", "Quality", "Review"]],
        ["Metrics & Improvement", ["KPIs", "Funnels", "Experiments", "Analysis", "Optimization", "Limitations"]],
        ["Portfolio / Case", ["Problem", "Evidence", "Decision", "Plan", "Results", "Reflection"]],
        ["Interview Preparation", ["Case questions", "Examples", "Trade-offs", "Communication", "Impact", "Learning"]]
      ],
      creative: [
        ["Creative Foundations", ["Principles", "Vocabulary", "Tools", "Inspiration", "Iteration", "Critique"]],
        ["Audience & Brief", ["Audience", "Purpose", "Constraints", "Message", "Tone", "Success criteria"]],
        ["Research & Ideation", ["Reference", "Brainstorming", "Concepts", "Selection", "Rationale", "Alternatives"]],
        ["Core Craft", ["Technique", "Composition", "Color / typography", "Process", "Quality", "Consistency"]],
        ["Tools & Production", ["Software", "Workflow", "File setup", "Production", "Export", "Handoff"]],
        ["Feedback & Revision", ["Critique", "Priorities", "Iteration", "Testing", "Documentation", "Final polish"]],
        ["Portfolio", ["Project selection", "Process", "Outcome", "Reflection", "Presentation", "Next improvement"]]
      ],
      general: [
        ["Goal & Eligibility", ["Goal definition", "Eligibility", "Requirements", "Timeline", "Resources", "Constraints"]],
        ["Foundations", ["Core vocabulary", "Prerequisites", "Basic concepts", "Standards", "Tools", "Common mistakes"]],
        ["Core Knowledge", ["Main principles", "Key theories", "Processes", "Terminology", "Examples", "Connections"]],
        ["Applied Skills", ["Real tasks", "Methods", "Tools", "Quality criteria", "Time management", "Problem solving"]],
        ["Advanced Practice", ["Complex scenarios", "Trade-offs", "Edge cases", "Evidence", "Decision making", "Limitations"]],
        ["Projects & Evidence", ["Problem", "Plan", "Execution", "Evidence", "Review", "Presentation"]],
        ["Exam / Interview", ["Selection criteria", "Typical questions", "Case responses", "Communication", "Examples", "Confidence"]],
        ["Final Readiness", ["Weak-topic review", "Mock assessment", "Error log", "Revision", "Portfolio", "Next steps"]]
      ]
    };

    const specs = blueprints[domain];
    const modules = specs.map(([title, topics], index) => {
      const details = topicDetails(topics);
      return {
        id: `custom-${slug}-${index + 1}`,
        title,
        description: `Learn ${title.toLowerCase()} for ${goalText}, in a basic-to-advanced sequence.`,
        focus: `${goalText}: ${title}`,
        skills: [title, "Practice", "Review"],
        resources: [],
        estimatedTime: index === 0 ? "2-3 weeks" : "3-5 weeks",
        outcomes: `Explain, apply, and demonstrate ${title.toLowerCase()} in realistic ${goalText} situations.`,
        completionCriteria: `Complete all ${topics.length} topics, finish the module practice, and pass the six-question assessment.`,
        topics,
        topicDetails: details
      };
    });

    return {
      id: `custom-${slug}-${Date.now().toString(36)}`,
      category: "Custom",
      domain,
      name: goalText,
      description: `A complete, sequenced roadmap for becoming ${goalText}.`,
      prerequisites: "Current education, experience, and available study time.",
      work: `The real responsibilities and outcomes associated with ${goalText}.`,
      skills: specs.flatMap(([, topics]) => topics).slice(0, 8),
      project: `Create a complete portfolio or preparation evidence for ${goalText}.`,
      modules,
      interviewQuestions: [
        [`Why do you want to become ${goalText}?`, "Connect motivation to evidence, preparation, and a realistic contribution."],
        [`What are the core skills required for ${goalText}?`, "Explain the skill, a real example, a common mistake, and how you verify competence."],
        [`How would you solve a complex ${goalText} problem?`, "Use a structured approach, evidence, trade-offs, limitations, and a final recommendation."]
      ]
    };
  }

  function buildRoadmap(track) {
    if (!track || !track.modules) return [];
    return track.modules.map((item, index) => {
      const focus = item.focus || item.description;
      const topics = item.topics?.length ? item.topics : deriveTopics(item.title, track.name);
      const details = item.topicDetails?.length ? item.topicDetails : topicDetails(topics);
      const enrichedDetails = details.map((detail, detailIndex) => ({
        ...detail,
        note: detail.note || topicNote(detail.title, detail.level, track.name, item.title)
      }));
      const fallbackResources = resourcesFor(track, item, topics);
      const resources = [...(item.resources || []), ...fallbackResources].filter(
        (resource, index, all) => all.findIndex(item => item[1] === resource[1]) === index
      ).slice(0, 4);
      const basic = enrichedDetails.find(detail => detail.level === "Basic")?.title || topics[0];
      const intermediate = enrichedDetails.find(detail => detail.level === "Intermediate")?.title || topics[Math.min(2, topics.length - 1)];
      const advanced = enrichedDetails.find(detail => detail.level === "Advanced")?.title || topics[topics.length - 1];
      const previousYear = previousYearResource(track, item);
      const question = (text, options, answer, explanation, level) => ({ text, options, answer, explanation, level });
      const practice = buildPracticeBank(track, item, topics, details);
      return {
        ...item,
        reviewStatus: track.reviewStatus || "source-backed",
        reviewVersion: track.reviewVersion || "draft-1",
        reviewedAt: track.reviewedAt || null,
        reviewedBy: track.reviewedBy || null,
        syllabusVersion: track.syllabusVersion || "draft",
        sourceStatus: track.sourceStatus || "official-sources-listed",
        topics,
        topicDetails: enrichedDetails,
        resources,
        previousYearUrl: previousYear.url,
        previousYearLabel: previousYear.label,
        lessonContent: [
          `Core idea: ${item.focus}.`,
          `Learn from basic to advanced: ${enrichedDetails.map(detail => `${detail.level}: ${detail.title}`).join("; ")}.`,
          `Apply it: complete one realistic ${track.name} task using ${basic}.`,
          `Check it: explain ${intermediate}, compare alternatives, and review one mistake.`
        ],
        learningSteps: [
          { title: "Learn the basics", detail: `Study ${basic} and explain it in your own words.` },
          { title: "Build intermediate skill", detail: `Apply ${intermediate} to one realistic ${track.name} task.` },
          { title: "Handle advanced cases", detail: `Use ${advanced}, compare alternatives, and state limitations.` },
          { title: "Practice actively", detail: "Complete the focused task without notes, then check the answer." },
          { title: "Demonstrate mastery", detail: "Review mistakes, complete practice, and pass the six-question assessment." }
        ],
        questions: [
          question(`Which is the first essential topic in ${item.title}?`, [basic, "Random advanced facts", "An unrelated subject", "Only exam tricks"], 0, `Begin with ${basic} before moving to harder topics.`, "Beginner"),
          question(`What is the correct beginner action for ${basic}?`, [`Explain ${basic} and give one example`, "Skip the concept", "Memorize without understanding", "Avoid practice"], 0, `A strong foundation requires explanation and application.`, "Beginner"),
          question(`How should ${intermediate} be applied in ${track.name}?`, [`Use a realistic task, evidence, and a clear process`, "Use a vague guess", "Copy a sample without understanding", "Ignore constraints"], 0, `Intermediate mastery requires applying ${intermediate} to a realistic task.`, "Intermediate"),
          question(`Which evidence proves progress in ${intermediate}?`, ["A completed task with a reviewed error log", "Only a checklist", "Only study time", "Only opening a lesson"], 0, "Evidence requires completed work and reviewed errors.", "Intermediate"),
          question(`A complex ${track.name} scenario requires ${advanced}. What is the strongest response?`, [`Use evidence, compare trade-offs, test the decision, and state limitations`, "Choose the fastest answer", "Ignore constraints", "Use an unsupported claim"], 0, `Advanced mastery of ${advanced} requires evidence, trade-offs, testing, and limitations.`, "Advanced"),
          question(`When ${advanced} conflicts with another constraint, what should a ${track.name} professional do?`, [`Use clear criteria, compare alternatives, and document the decision`, "Choose randomly", "Hide the conflict", "Use only intuition"], 0, "Advanced decisions require transparent criteria and documented trade-offs.", "Advanced")
        ],
        intermediateQuestions: [],
        practice
      };
    });
  }

  window.CAREER_CATALOG = tracks;
  window.buildCareerRoadmap = buildRoadmap;
  window.buildCustomTrack = buildCustomTrack;
})();
