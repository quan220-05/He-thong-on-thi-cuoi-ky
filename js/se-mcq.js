window.SE_MCQ = [
  // ==================== CHAPTER 1: Introduction & SE Ethics (10 Questions) ====================
  {
    id: "se-q101",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slides 3–4",
    question: "According to Chapter 1 of CO3001, how is 'software' formally defined, and why is software described as 'complex' rather than 'complicated'?",
    options: [
      "Software is executable source code only; it is complicated because algorithms are mathematically difficult to prove.",
      "Software is hardware firmware plus UI screens; it is complex because its internal logic cannot be understood or explained.",
      "Software is computer program(s) plus associated documentation; it is complex because it is composed of many simple parts related to one another.",
      "Software is source code plus test scripts; it is complicated because maintenance always costs less than initial development."
    ],
    correct: 2,
    explanation: "Theo Slides 3–4: <strong>Software = Computer program(s) + associated documentation</strong>. Slide 4 phân biệt rất rõ: <strong>Complex &ne; Complicated</strong> — <em>Complex</em> nghĩa là được cấu thành từ nhiều thành phần đơn giản có mối liên hệ chằng chịt với nhau (<em>composed of many simple parts related to one another</em>), trong khi <em>Complicated</em> mới là khó hiểu hoặc chưa giải thích được."
  },
  {
    id: "se-q102",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 7",
    question: "Who is primarily in charge of owning and controlling the product specification (and subsequent changes) for a Generic software product versus a Customized (bespoke) software product?",
    options: [
      "Generic: The software engineering team (developer organization); Customized: The customer.",
      "Generic: Government regulatory bodies; Customized: Both the developer and third-party vendors equally.",
      "Generic: The end-user community; Customized: The software engineering team.",
      "Generic: The customer; Customized: The software engineering team."
    ],
    correct: 0,
    explanation: "Theo Slide 7 (<em>Who is in charge for the specification?</em>): Với <strong>Generic products</strong> (sản phẩm bán ra thị trường chung như MS Word, Windows), <strong>the software engineering team</strong> nắm quyền quyết định đặc tả. Ngược lại, với <strong>Customized / bespoke products</strong> (phần mềm đặt hàng riêng), <strong>the customer</strong> là bên sở hữu và kiểm soát đặc tả cũng như mọi thay đổi về sau."
  },
  {
    id: "se-q103",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slides 11–12",
    question: "Which statement accurately reflects software costs and the distinction between Software Engineering (SE) and System Engineering?",
    options: [
      "Development costs vastly exceed maintenance costs, and System Engineering is a sub-branch of Software Engineering.",
      "Maintenance costs equal zero once acceptance testing passes, while System Engineering only deals with physical circuit boards.",
      "Hardware costs dominate total computer system costs, and Software Engineering focuses purely on theoretical computer science fundamentals.",
      "Costs to maintain are greater than costs to develop, and Software Engineering is part of the broader System Engineering process (which includes hardware, software, and process engineering)."
    ],
    correct: 3,
    explanation: "Theo Slide 11: <strong>Costs to maintain &gt; Costs to develop</strong> (chi phí bảo trì lớn hơn chi phí phát triển). Theo Slide 12: <strong>System engineering</strong> bao trùm mọi khía cạnh của hệ thống dựa trên máy tính (hardware, software, process engineering), và <strong>Software engineering</strong> là một phần của quy trình tổng quát đó."
  },
  {
    id: "se-q104",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 14",
    question: "Software Engineering serves as a bridge from customer needs to programming implementation. What does the 'First Law of Software Engineering' state?",
    options: [
      "A software engineer must always write comprehensive documentation before writing a single line of code.",
      "A software engineer is willing to learn the problem domain, because a problem cannot be solved without understanding it first.",
      "Everything in software engineering is a performance versus security trade-off.",
      "Adding manpower to a late software project makes it deliver twice as fast."
    ],
    correct: 1,
    explanation: "Theo nguyên văn Slide 14: <strong>First law of software engineering:</strong> <em>\"Software engineer is willing to learn the problem domain (problem cannot be solved without understanding it first).\"</em>"
  },
  {
    id: "se-q105",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slides 17–18",
    question: "Because of software diversity (stand-alone, embedded, transaction-based, system of systems) across varied organizational contexts (startups, SMEs, large enterprises), which conclusion is drawn in Chapter 1?",
    options: [
      "There is NO universal set of software techniques applicable to all systems, although fundamental notions (managed process, dependability/performance, managing requirements, software reuse) apply universally.",
      "Agile Scrum is the single universal set of software techniques applicable to every software system.",
      "Formal mathematical specification must be enforced across all startups and entertainment software.",
      "Fundamental software engineering principles only apply to safety-critical embedded systems."
    ],
    correct: 0,
    explanation: "Theo Slides 17–18 &amp; 25–26: Do tính đa dạng của phần mềm (<em>Software diversity</em>), <strong>không có bộ kỹ thuật phần mềm vạn năng nào áp dụng cho tất cả (no universal set of software techniques applicable to all!)</strong>. Tuy nhiên, 4 nguyên lý nền tảng (managed process, dependability &amp; performance, understand/manage requirements, software reuse) vẫn áp dụng chung cho mọi hệ thống."
  },
  {
    id: "se-q106",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 16",
    question: "Modern enterprise applications must run as distributed systems across networks connecting servers, desktops, tablets, and varied mobile OSes while integrating with legacy systems. Which general issue affecting software does this describe?",
    options: [
      "Algorithmic undecidability",
      "Business and social stagnation",
      "Heterogeneity",
      "Embodied carbon"
    ],
    correct: 2,
    explanation: "Theo Slide 16, 3 vấn đề chung tác động tới hầu hết phần mềm là: (1) <strong>Heterogeneity</strong> (hệ thống phân tán hoạt động xuyên mạng gồm nhiều loại máy tính và thiết bị di động không đồng nhất), (2) <em>Business and social change</em>, và (3) <em>Security and trust</em>."
  },
  {
    id: "se-q107",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 15",
    question: "Which of the following is NOT one of the 10 fundamental Software Engineering Knowledge Areas listed in IEEE SWEBOK v3.0 on Slide 15?",
    options: [
      "Software Configuration Management",
      "Hardware Semiconductor Fabrication",
      "Software Engineering Process",
      "Software Maintenance"
    ],
    correct: 1,
    explanation: "Theo Slide 15 (SWEBOK v3.0), 10 hoạt động nền tảng của CNPM gồm: (1) Software Requirements, (2) Software Design, (3) Software Construction, (4) Software Test, (5) Software Maintenance, (6) Software Configuration Management, (7) SE Management, (8) SE Process, (9) SE Tools and Methods, và (10) Software Quality. Chế tạo bán dẫn phần cứng không thuộc SWEBOK."
  },
  {
    id: "se-q108",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 1 • Slides 19–21",
    question: "A developer discovers a subtle data-corruption bug in a medical billing module two days before release. Under pressure to hit the deadline, the developer hides the failed test log and copies an open-source fix without attribution, removing its GPL license header. Which ACM Code of Ethics principles are MOST directly violated?",
    options: [
      "Only Principle 1.4 (Be fair and take action not to discriminate).",
      "No ethical principles are violated as long as no local criminal law was broken on release day.",
      "Only Principle 1.8 (Honor confidentiality) because open-source code is confidential.",
      "Principles 1.2 (Avoid harm to others), 1.3 (Be honest and trustworthy), 1.5 (Honor property rights including copyrights), and 1.6 (Give proper credit for intellectual property)."
    ],
    correct: 3,
    explanation: "Theo Slides 19 &amp; 21: Đạo đức nghề nghiệp vượt lên trên việc chỉ không vi phạm pháp luật (<em>more than simply upholding the law</em>). Giấu log lỗi có thể gây sai lệch hóa đơn/hồ sơ y tế vi phạm <strong>1.2 Avoid harm to others</strong> và <strong>1.3 Be honest and trustworthy</strong>; xóa giấy phép OSS và không ghi nguồn vi phạm trực tiếp <strong>1.5 Honor property rights (copyrights/patent)</strong> và <strong>1.6 Give proper credit for intellectual property</strong>."
  },
  {
    id: "se-q109",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 1 • Slide 24",
    question: "In Green Software Engineering (principles.green), a cloud engineering team schedules non-urgent AI batch training jobs to run automatically in regions and hours where wind and solar power dominate the grid, and optimizes software to run smoothly on 6-year-old smartphones so users do not need to buy new devices. Which two Green SE principles do these actions represent, respectively?",
    options: [
      "Networking and Measurement & Optimization",
      "Electricity and Confidentiality",
      "Energy Proportionality and Software Configuration",
      "Carbon Intensity (or Demand Shaping) and Embodied Carbon"
    ],
    correct: 3,
    explanation: "Theo Slide 24: Chạy tác vụ ở nơi/thời điểm lưới điện sạch nhất hoặc điều chỉnh tải theo nguồn carbon là <strong>Carbon Intensity</strong> (<em>consume electricity with the lowest carbon intensity</em>) / <strong>Demand Shaping</strong> (<em>carbon-aware applications</em>). Tối ưu phần mềm để tận dụng phần cứng lâu hơn, giảm lượng carbon thải ra từ sản xuất/thải bỏ thiết bị mới chính là <strong>Embodied Carbon</strong> (<em>build applications that are hardware efficient</em>)."
  },
  {
    id: "se-q110",
    chapter: "ch1",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 1 • Slides 21 & 24",
    question: "What does the Green Software Engineering principle of 'Energy Proportionality' specifically advocate?",
    options: [
      "Reducing the distance data packets travel across transoceanic fiber networks.",
      "Maximizing the energy efficiency of hardware by running servers at high utilization rather than keeping many underutilized machines drawing idle base power.",
      "Encrypting personal data to respect the privacy of end users.",
      "Ensuring maintenance costs stay proportional to initial requirements elicitation costs."
    ],
    correct: 1,
    explanation: "Theo Slide 24 (principles.green): <strong>Energy Proportionality: Maximize the energy efficiency of hardware</strong> — phần cứng máy tính tiêu tốn một lượng điện nền lớn ngay cả khi rỗi (idle), nên hiệu suất năng lượng trên mỗi tác vụ đạt cao nhất khi gom tải để chạy phần cứng ở mức hiệu suất cao thay vì dàn trải nhiều máy chạy tải thấp."
  },

  // ==================== CHAPTER 2: Software Processes & CMMI (10 Questions) ====================
  {
    id: "se-q201",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 2 • Slides 5 & 22",
    question: "Regardless of whether a project uses Waterfall, Incremental, Reuse-oriented, or Agile approaches, what four fundamental process activities are part of ALL software processes?",
    options: [
      "Coding, Compiling, Debugging, and Packaging",
      "Feasibility study, Ethnography, Refactoring, and Sprint Retrospective",
      "Specification, Design and implementation (Development), Validation, and Evolution",
      "Marketing, Procurement, Deployment, and Decommissioning"
    ],
    correct: 2,
    explanation: "Theo Slides 5, 22 &amp; 44: Mọi tiến trình phần mềm đều chứa 4 hoạt động nền tảng: <strong>Specification, Design and implementation (Development), Validation, và Evolution</strong>. Trong Waterfall chúng xếp nối tiếp (<em>in sequence</em>), còn trong Incremental chúng đan xen nhau (<em>inter-leaved</em>)."
  },
  {
    id: "se-q202",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 2 • Slides 7–8",
    question: "In which of the following scenarios is the plan-driven Waterfall Model MOST appropriate?",
    options: [
      "A large multi-site defense systems engineering project where hardware/software requirements are well-understood up front and formal coordination across sites is critical.",
      "A consumer social-media startup exploring rapidly shifting market trends with unclear features.",
      "A small web e-commerce storefront requiring weekly UI experiments based on customer A/B feedback.",
      "An exploratory AI prototype where stakeholders do not yet know what they want."
    ],
    correct: 0,
    explanation: "Theo Slide 8: Nhược điểm lớn nhất của Waterfall là khó tiếp nhận thay đổi sau khi quy trình đã chạy. Nó phù hợp nhất cho <strong>large systems engineering projects</strong> phát triển phân tán tại nhiều địa điểm (<em>several sites</em> — tính plan-driven giúp phối hợp công việc) và khi <strong>requirements are well-understood</strong>, ít biến động."
  },
  {
    id: "se-q203",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 2 • Slide 11",
    question: "Despite its flexibility and fast customer feedback, Incremental Development suffers from which two major drawbacks highlighted by Sommerville on Slide 11?",
    options: [
      "Complete inability to handle requirement changes and delayed delivery of initial functionality.",
      "The process is not visible to managers (lack of cost-effective documentation per version), and system structure tends to degrade as new increments are added without refactoring.",
      "Mandatory reliance on COTS vendors and total loss of source code ownership.",
      "Excessive upfront architectural documentation and zero customer involvement."
    ],
    correct: 1,
    explanation: "Theo nguyên văn Slide 11 (<em>Incremental Development Problems</em>): (1) <strong>The process is not visible</strong> (quản lý cần deliverables định kỳ nhưng viết tài liệu cho mọi phiên bản nhỏ là không hiệu quả chi phí); và (2) <strong>System structure tends to degrade as new increments are added</strong> (thay đổi liên tục làm hỏng cấu trúc nếu không đầu tư thời gian và tiền bạc cho <em>refactoring</em>)."
  },
  {
    id: "se-q204",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 2 • Slides 16–18",
    question: "A university decides to adopt Reuse-Oriented Software Engineering by configuring an existing Commercial-Off-The-Shelf (COTS) ERP package rather than building from scratch. What inevitable trade-offs must the university accept?",
    options: [
      "Higher initial development risk and a much slower deployment schedule.",
      "Inability to integrate web services or component frameworks like .NET or J2EE.",
      "The obligation to write formal mathematical specifications for every ERP module.",
      "Requirements compromises (the system may not meet all real needs of users) and loss of control over the future evolution of the reused COTS elements."
    ],
    correct: 3,
    explanation: "Theo Slide 18: Reuse-oriented SE (COTS) giảm chi phí/rủi ro và triển khai nhanh hơn, NHƯNG phải chấp nhận 2 nhược điểm tất yếu: (1) <strong>Requirements compromises are inevitable</strong> (phải điều chỉnh quy trình/yêu cầu theo phần mềm có sẵn nên có thể không khớp hết nhu cầu thực) và (2) <strong>Loss of control over evolution of reused system elements</strong>."
  },
  {
    id: "se-q205",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 2 • Slide 28",
    question: "In Software Validation & Verification (V&V), how are Verification and Validation distinguished?",
    options: [
      "Verification asks 'Are we building the thing right?' (conforms to specification); Validation asks 'Are we building the right thing?' (meets the real needs/expectations of the customer).",
      "Verification asks 'Are we building the right thing?' (customer needs); Validation asks 'Are we building the thing right?' (conformance to spec).",
      "Verification only involves dynamic execution with customer data, whereas Validation only involves static code compilation.",
      "Verification is performed exclusively by end users after deployment, while Validation is performed by compilers."
    ],
    correct: 0,
    explanation: "Theo Slide 28: <strong>Verification</strong> = <em>\"building the thing right?\"</em> (kiểm tra hệ thống tuân thủ đúng đặc tả kỹ thuật — <em>conforms to its specification</em>). <strong>Validation</strong> = <em>\"building the right thing?\"</em> (kiểm tra phần mềm thực sự đáp ứng đúng yêu cầu và mong đợi của khách hàng — <em>meets the requirements of the system customer</em>)."
  },
  {
    id: "se-q206",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 2 • Slide 30",
    question: "In the Plan-Driven V-Model of testing phases (Slide 30), which early development artifacts directly drive the creation of the 'System integration test plan'?",
    options: [
      "Detailed design and Module unit code",
      "Operation manual and Service logs",
      "System specification and System design",
      "Feasibility study only"
    ],
    correct: 2,
    explanation: "Quan sát sơ đồ V-Model trên Slide 30: (1) <em>Requirements specification + System specification</em> &rarr; <strong>Acceptance test plan</strong>; (2) <em>System specification + System design</em> &rarr; <strong>System integration test plan</strong>; (3) <em>System design + Detailed design</em> &rarr; <strong>Sub-system integration test plan</strong>; (4) <em>Detailed design</em> &rarr; <strong>Module and unit code and test</strong>."
  },
  {
    id: "se-q207",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 2 • Slides 34–35",
    question: "Which sequence correctly lists the four activities of the Prototype Development Process (Slide 35) and explains how a prototype can be used during the testing process (Slide 34)?",
    options: [
      "Code -> Deploy -> Refactor -> Maintain; used to replace final acceptance testing.",
      "Measure -> Analyze -> Change -> Optimize; used in testing to measure branch coverage.",
      "Establish prototype objectives -> Define prototype functionality -> Develop prototype -> Evaluate prototype; used in testing to run back-to-back tests.",
      "Elicit -> Specify -> Validate -> Archive; used to auto-generate production database schemas."
    ],
    correct: 2,
    explanation: "Theo Slide 35, 4 bước phát triển Prototype là: <strong>Establish prototype objectives</strong> (<em>Prototyping plan</em>) &rarr; <strong>Define prototype functionality</strong> (<em>Outline definition</em>) &rarr; <strong>Develop prototype</strong> (<em>Executable prototype</em>) &rarr; <strong>Evaluate prototype</strong> (<em>Evaluation report</em>). Theo Slide 34, trong quy trình kiểm thử, prototype được dùng để chạy <strong>back-to-back tests</strong> (đưa cùng bộ test vào cả prototype lẫn hệ thống thật để đối chiếu kết quả)."
  },
  {
    id: "se-q208",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 2 • Slides 36–37",
    question: "Why does Incremental Delivery result in the highest-priority customer services exhibiting the highest operational reliability?",
    options: [
      "Because highest-priority requirements are delivered in the earliest increments, meaning they undergo repeated regression testing and real user exposure across every subsequent increment.",
      "Because highest-priority services are postponed until the very last increment when developers are most experienced.",
      "Because Incremental Delivery prohibits any specification changes once Increment 1 is deployed.",
      "Because low-priority increments are never integrated into the main system architecture."
    ],
    correct: 0,
    explanation: "Theo Slides 36–37: Trong <strong>Incremental delivery</strong>, các yêu cầu có độ ưu tiên cao nhất được đưa vào các bản bàn giao sớm nhất (early increments). Nhờ vậy, mỗi khi tích hợp và kiểm thử các bản tiếp theo, các dịch vụ cốt lõi này lại được kiểm thử lặp lại và chạy thực tế nhiều nhất (<em>highest priority system services receive most testing</em>)."
  },
  {
    id: "se-q209",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 2 • Slides 39–42",
    question: "An organization already has standardized organization-wide process management procedures in place (CMMI Level 3). To advance to CMMI Level 4 and then Level 5, what must the organization establish respectively according to Slide 42?",
    options: [
      "Level 4: Basic project tracking (Managed); Level 5: Ad-hoc heroics (Initial).",
      "Level 4: Throwaway prototyping; Level 5: Elimination of all process metrics.",
      "Level 4 (Defined): Product management procedures; Level 5 (Managed): Source code version control.",
      "Level 4 (Quantitatively managed): Quality management strategies defined and used with quantitative measurements; Level 5 (Optimizing): Continuous process improvement strategies defined and used."
    ],
    correct: 3,
    explanation: "Theo Slide 42 (SEI CMM/CMMI): Level 1 = <em>Initial</em> (Essentially uncontrolled); Level 2 = <em>Managed</em> (Product management procedures); Level 3 = <em>Defined</em> (Process management procedures); <strong>Level 4 = Quantitatively managed</strong> (<em>Quality management strategies defined and used</em>); <strong>Level 5 = Optimizing</strong> (<em>Process improvement strategies defined and used</em>)."
  },
  {
    id: "se-q210",
    chapter: "ch2",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 2 • Slide 43",
    question: "Match the Software Project Activities (Configuration, Project status, Requirements, Design) to their exact standard documentation acronyms on Slide 43:",
    options: [
      "Configuration -> SQAP; Project status -> SVVP; Requirements -> STD; Design -> SRS",
      "Configuration -> SCMP; Project status -> SPMP; Requirements -> SRS; Design -> SDD",
      "Configuration -> SPMP; Project status -> SCMP; Requirements -> SDD; Design -> STD",
      "Configuration -> SVVP; Project status -> SQAP; Requirements -> SRS; Design -> User's Manual"
    ],
    correct: 1,
    explanation: "Theo bảng chuẩn trên Slide 43: Configuration &rarr; <strong>SCMP</strong> (<em>Software Configuration Management Plan</em>); Project status &rarr; <strong>SPMP</strong> (<em>Software Project Management Plan</em>); Requirements &rarr; <strong>SRS</strong> (<em>Software Requirements Specifications</em>); Design &rarr; <strong>SDD</strong> (<em>Software Design Document</em>)."
  },

  // ==================== CHAPTER 3–4: Requirements Engineering (10 Questions) ====================
  {
    id: "se-q301",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 3–4 • Slides 7–12",
    question: "Which statement best captures the difference between Functional Requirements (FRs) and Non-Functional Requirements (NFRs)?",
    options: [
      "FRs describe WHAT services the system should provide (and how it reacts to inputs), whereas NFRs constrain system-wide properties (HOW WELL it conforms) and can render the entire system useless if not met.",
      "FRs describe HOW WELL the system performs overall; NFRs describe WHAT individual buttons do.",
      "FRs are written exclusively for managers, whereas NFRs are optional wishes that never affect software architecture.",
      "Failing to meet a single FR always destroys the entire system, whereas failing an NFR has minor localized impact."
    ],
    correct: 0,
    explanation: "Theo Slides 7–12: <strong>FR</strong> mô tả <em>WHAT the system should do</em> (dịch vụ, phản ứng đầu vào, điều không được làm). <strong>NFR</strong> mô tả <em>HOW WELL the system can conform</em> (áp lên toàn hệ thống). Slide 12 nhấn mạnh: <em>\"Non-functional requirements may be more critical than functional requirements. If these are not met, the system may be useless.\"</em>"
  },
  {
    id: "se-q302",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 3–4 • Slides 10–11",
    question: "Which of the following statements is a well-written, verifiable Non-Functional Requirement rather than a vague User Goal?",
    options: [
      "The hospital registration portal should be extremely fast and responsive during peak morning hours.",
      "The Mentcare system should be easy and intuitive to use by clinical nurses.",
      "Medical staff shall be able to use all system functions after four hours of training, with an average error rate not exceeding 2 errors per hour.",
      "The application must maintain high security and user-friendly aesthetics at all times."
    ],
    correct: 2,
    explanation: "Theo Slides 10–11: Các câu dùng tính từ cảm tính ('extremely fast', 'easy and intuitive', 'high security') chỉ là <strong>User Goals</strong> không thể kiểm thử khách quan. Một <strong>Requirement</strong> chuẩn phải <em>Concrete, Measurable, Testable</em> — đúng như ví dụ trên Slide 11: hoàn thành sử dụng mọi chức năng sau <strong>4 giờ đào tạo</strong>."
  },
  {
    id: "se-q303",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 3–4 • Slide 27",
    question: "Who is the primary target audience for 'User Requirements' as opposed to 'System Requirements'?",
    options: [
      "User requirements are written in mathematical notation for formal verifiers; System requirements are informal sticky notes for customers.",
      "User requirements are written for end-users and customers without a technical background; System requirements provide detailed technical descriptions that may form part of a development contract.",
      "Both User and System requirements are written solely in Java design description language for programmers.",
      "User requirements only cover database schemas, while System requirements only cover marketing budgets."
    ],
    correct: 1,
    explanation: "Theo Slide 27: <strong>User requirements</strong> phải dễ hiểu đối với người dùng cuối và khách hàng không có nền tảng kỹ thuật. <strong>System requirements</strong> chi tiết hơn nhiều, chứa thông tin kỹ thuật chuẩn xác và thường là một phần của hợp đồng phát triển hệ thống."
  },
  {
    id: "se-q304",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 3–4 • Slides 23–24",
    question: "During requirements elicitation for an air-traffic control support tool, analysts notice that controllers rely on subtle visual cues and informal teamwork shortcuts that they never mentioned during interviews because they considered them 'obvious routine'. Which elicitation technique is specifically designed to uncover such implicit social and operational factors?",
    options: [
      "Closed-question postal questionnaires",
      "Automated unit test generation",
      "Mathematical finite-state specification",
      "Ethnography (observational technique)"
    ],
    correct: 3,
    explanation: "Theo Slide 24: <strong>Ethnography</strong> là kỹ thuật quan sát thực địa (<em>observational technique</em>) nơi nhà phân tích quan sát cách con người thực sự làm việc hàng ngày. Ưu điểm cốt lõi là người dùng <strong>không cần tự giải thích hay diễn đạt bằng lời</strong> công việc ngầm của họ, đồng thời làm lộ rõ các yếu tố xã hội và tổ chức quan trọng."
  },
  {
    id: "se-q305",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 3–4 • Slide 30",
    question: "An SRS paragraph states: 'The waste management portal shall allow back officers to assign weekly janitor routes, generate monthly vehicle schedules, authenticate via OAuth2 within 1.5 seconds, and achieve 99.95% uptime.' Which two classic problems of natural language specification does this single sentence suffer from?",
    options: [
      "Lack of mathematical proofs and absence of source code.",
      "Excessive modularity and over-use of tabular templates.",
      "Divergent change and Primitive obsession.",
      "Requirements confusion (mixing FRs and NFRs) and Requirements amalgamation (lumping several distinct requirements together)."
    ],
    correct: 3,
    explanation: "Theo Slide 30, 3 lỗi kinh điển khi viết yêu cầu bằng ngôn ngữ tự nhiên là: (1) <em>Lack of clarity</em>, (2) <strong>Requirements confusion</strong> (trộn lẫn FR như phân tuyến thu gom với NFR như phản hồi 1.5s và uptime 99.95%), và (3) <strong>Requirements amalgamation</strong> (gộp nhiều yêu cầu khác nhau vào chung một câu, vi phạm quy tắc mỗi câu chỉ diễn đạt 1 yêu cầu trên Slide 28)."
  },
  {
    id: "se-q306",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 3–4 • Slides 32–33",
    question: "Refer to the Insulin Pump Tabular Specification (Slides 32–33) operating in the safe sugar zone (3 to 7 units), with MinimumDose = 1. Suppose the three consecutive readings are r0 = 4.0, r1 = 4.8, and current reading r2 = 5.2. What value of CompDose will the control software compute?",
    options: [
      "CompDose = 1 (MinimumDose)",
      "CompDose = 0",
      "CompDose = 2",
      "CompDose = 0.1"
    ],
    correct: 1,
    explanation: "Tính cẩn thận theo bảng đặc tả Slide 33! Ta có đường huyết đang tăng vì <code>r2 (5.2) &gt; r1 (4.8)</code>. Xét tốc độ tăng: độ tăng hiện tại <code>(r2 - r1) = 5.2 - 4.8 = 0.4</code>, trong khi độ tăng trước đó <code>(r1 - r0) = 4.8 - 4.0 = 0.8</code>. Vì <code>(r2 - r1) &lt; (r1 - r0)</code> (0.4 &lt; 0.8 &rarr; <strong>sugar level increasing, NHƯNG rate of increase is DECREASING</strong>), rơi vào dòng thứ 3 của bảng nên <strong><code>CompDose = 0</code></strong>! (Rất nhiều sinh viên quên kiểm tra gia tốc tăng mà vội chia 4 lấy MinimumDose!)."
  },
  {
    id: "se-q307",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 3–4 • Slides 32–33",
    question: "In the same Insulin Pump Tabular Specification (MinimumDose = 1), suppose r0 = 4.0, r1 = 4.4, and r2 = 5.0. What is CompDose, and what is the Post-condition after execution?",
    options: [
      "CompDose = 0; r0 and r1 remain unchanged.",
      "CompDose = 2; r0 becomes 5.0 and r1 becomes 4.0.",
      "CompDose = 1 (MinimumDose); r0 becomes 4.4 and r1 becomes 5.0.",
      "CompDose = 0.15; r2 is reset to 0."
    ],
    correct: 2,
    explanation: "Kiểm tra điều kiện Slide 32–33: <code>r2 (5.0) &gt; r1 (4.4)</code> (đường huyết đang tăng), và <code>(r2 - r1) = 0.6 &ge; (r1 - r0) = 0.4</code> (tốc độ tăng đang tăng nhanh hơn!). Áp dụng dòng 4: <code>round((r2 - r1)/4) = round(0.6 / 4) = round(0.15) = 0</code>. Quy tắc phụ quy định: <em>\"If rounded result = 0 then CompDose = MinimumDose\"</em> &rarr; <strong><code>CompDose = 1</code></strong>. Hậu điều kiện (Post-condition Slide 32): <code>r0</code> được thay bằng <code>r1</code> (4.4), sau đó <code>r1</code> được thay bằng <code>r2</code> (5.0)."
  },
  {
    id: "se-q308",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 3–4 • Slides 39–41",
    question: "Agile methods commonly express requirements incrementally as User Stories ('As a <role>, I want <goal> so that <reason>'). According to Slide 39, for which types of systems is relying solely on Agile user stories problematic?",
    options: [
      "Systems that require thorough pre-delivery analysis (such as safety-critical systems) or large systems developed across several independent teams.",
      "Small internal web applications built by a single co-located team.",
      "E-commerce mobile apps with frequent UI updates.",
      "Business systems where customer priorities shift every month."
    ],
    correct: 0,
    explanation: "Theo nguyên văn Slide 39: <em>\"This is practical for business systems but problematic for systems that require pre-delivery analysis (e.g. critical systems) or systems developed by several teams.\"</em>"
  },
  {
    id: "se-q309",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 3–4 • Slides 44–45",
    question: "During Requirements Validation, Section 3.1 of an SRS says 'Failed fingerprint login locks the account after 3 tries', while Section 5.4 says 'Users get 5 consecutive biometric retries before fallback'. Which validation check fails here, and which validation technique exposes untestable requirements early?",
    options: [
      "Realism fails; Ethnography exposes untestable requirements.",
      "Consistency fails; Test-case generation exposes untestable/unverifiable requirements.",
      "Validity fails; Code compilation exposes untestable requirements.",
      "Completeness fails; Throwaway deployment exposes untestable requirements."
    ],
    correct: 1,
    explanation: "Theo Slides 44–45: Hai mục trong SRS quy định mâu thuẫn nhau (3 lần thử vs 5 lần thử) là vi phạm tính nhất quán (<strong>Consistency</strong> — <em>Are there any requirements conflicts?</em>). Và kỹ thuật <strong>Test-case generation</strong> (viết thử test cases cho yêu cầu) giúp phát hiện ngay các yêu cầu mơ hồ không thể kiểm chứng (thiếu <em>Verifiability</em>)."
  },
  {
    id: "se-q310",
    chapter: "ch3",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 3–4 • Slides 50–51",
    question: "What is the correct sequence of the three stages in formal Requirements Change Management (Slide 51)?",
    options: [
      "Change implementation -> Customer billing -> Regression testing",
      "Traceability deletion -> Cost estimation -> Prototype disposal",
      "Delete old SRS -> Rewrite code -> Update user stories",
      "Problem analysis and change specification -> Change analysis and costing -> Change implementation"
    ],
    correct: 3,
    explanation: "Theo Slide 51 (<em>Requirements change management</em>), quy trình quyết định và thực thi một yêu cầu thay đổi gồm đúng 3 bước tuần tự: <strong>1. Problem analysis and change specification &rarr; 2. Change analysis and costing &rarr; 3. Change implementation</strong>."
  },

  // ==================== CHAPTER 5: System Modeling with UML (10 Questions) ====================
  {
    id: "se-q501",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 5 • Slides 5 & 7",
    question: "Which pairing correctly matches one of the four System Modeling Perspectives with its purpose and primary UML diagram?",
    options: [
      "Interaction perspective — models interactions between actors and the system (or between components) using Use Case diagrams and Sequence diagrams.",
      "External perspective — models object inheritance hierarchies using State diagrams.",
      "Structural perspective — models real-time event transitions using Use Case diagrams.",
      "Behavioral perspective — models static database schemas using Package diagrams."
    ],
    correct: 0,
    explanation: "Theo Slides 5 &amp; 7: (1) <em>External</em> &rarr; ngữ cảnh/môi trường (Context / Activity diagram); (2) <strong>Interaction</strong> &rarr; tương tác user-system hoặc component-component (<strong>Use case &amp; Sequence diagrams</strong>); (3) <em>Structural</em> &rarr; tổ chức/cấu trúc dữ liệu (Class diagram); (4) <em>Behavioral</em> &rarr; hành vi động theo dữ liệu/sự kiện (Activity &amp; State diagrams)."
  },
  {
    id: "se-q502",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 5 • Slide 6",
    question: "Under which usage of graphical system models MUST the models be BOTH completely accurate (correct) AND exhaustive (complete)?",
    options: [
      "When used informally on a whiteboard to facilitate early requirements discussion among stakeholders.",
      "When used solely to document high-level legacy subsystems for new hires.",
      "When used in Model-Driven Engineering (MDE) as a detailed system description to automatically generate a system implementation.",
      "Graphical models in UML are never allowed to be incomplete under any circumstance."
    ],
    correct: 2,
    explanation: "Theo Slide 6 (<em>Use of graphical models</em>): Dùng để thảo luận &rarr; có thể chưa hoàn chỉnh (<em>may be incomplete</em>); dùng để tài liệu hóa hệ thống cũ &rarr; cần chính xác (<em>accurate</em>); nhưng khi dùng để <strong>sinh mã thực thi hệ thống (generate a system implementation)</strong> thì mô hình bắt buộc phải <strong>vừa đúng đắn vừa đầy đủ (both correct and complete)</strong>."
  },
  {
    id: "se-q503",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 5 • Slides 9–12",
    question: "In External Perspective modeling (such as for the Mentcare system), what critical information does a Process Model (UML Activity Diagram) reveal that a Context Model does NOT?",
    options: [
      "The internal private attributes and SQL data types of every class inside Mentcare.",
      "The exact physical IP addresses and CPU clock speeds of external servers.",
      "How the system being developed is actually used within broader human and organizational business processes (e.g., involuntary detention workflow).",
      "Which programming language was used to build neighbouring legacy systems."
    ],
    correct: 2,
    explanation: "Theo Slide 11: <em>\"Context models simply show the other systems in the environment, not how the system being developed is used in that environment. Process models reveal how the system being developed is used in broader business processes.\"</em>"
  },
  {
    id: "se-q504",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 5 • Slides 15–19",
    question: "In the 'Transfer-data' Use Case of Mentcare (Slide 16) and the 'Search club events' Use Case table (Slide 19), which statement about Use Case modeling is TRUE?",
    options: [
      "Actors can be human roles OR external systems (like the Patient Record System), and tabular descriptions separate Normal Flow, Alternative Flows (e.g., picking another month), and Exceptions (e.g., no events found on selected date).",
      "An Alternative Flow represents a system crash, whereas an Exception represents a normal optional user choice.",
      "Actors in a use case diagram must strictly be human users, never external software systems.",
      "A single Use Case diagram alone contains enough detail for developers to implement all business rules without textual descriptions."
    ],
    correct: 0,
    explanation: "Theo Slides 15–19: <strong>Actors</strong> có thể là con người (<em>Medical receptionist</em>) hoặc hệ thống ngoài (<em>Patient record system</em>). Sơ đồ Use Case chỉ mang tính tổng quan nên phải đi kèm bảng mô tả chi tiết tách rõ <strong>Normal Flow</strong>, <strong>Alternative Flows</strong> (chọn tháng khác rồi quay về bước 3) và <strong>Exceptions</strong> (không có sự kiện nào trong ngày chọn ở bước 4a)."
  },
  {
    id: "se-q505",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 5 • Slides 20–25 & 47–48",
    question: "When reading a UML Sequence Diagram, how are objects/actors, time progression, and return replies conventionally represented?",
    options: [
      "Time flows from right to left; objects are placed at the bottom; solid thick lines represent return values.",
      "Only database tables are shown along the left margin with foreign-key crow's feet arrows.",
      "Objects are arranged as concentric circles; time is not shown; diamond arrowheads show method calls.",
      "Objects and actors are listed along the top with vertical dotted lifelines; time progresses downward; annotated horizontal arrows show calls and dashed arrows show replies."
    ],
    correct: 3,
    explanation: "Theo Slide 20: Các đối tượng và actors xếp hàng ngang trên cùng với đường thẳng đứng chấm đứt (<em>vertical dotted lifeline</em>); trình tự tương tác đi từ trên xuống theo thời gian bằng các mũi tên thông điệp có nhãn và khung <code>alt</code> xử lý nhánh điều kiện."
  },
  {
    id: "se-q506",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 5 • Slides 31–33",
    question: "In a UML Class Diagram, Class A is connected to Class B with a FILLED (solid black) diamond attached to Class A's end of the association line. What relationship does this specify?",
    options: [
      "Generalization: Class A is a subclass inheriting from superclass B.",
      "Composition: Class A is the whole and Class B is a strongly-owned part whose lifecycle terminates when Class A is destroyed.",
      "Aggregation: Class B is part of Class A, and instances of B can continue existing independently if A is deleted.",
      "Composition: Class B is the whole and Class A is the part."
    ],
    correct: 1,
    explanation: "Theo Slide 31: Hình thoi luôn đặt ở đầu lớp <strong>Whole (tổng thể — Class A)</strong>. Hình thoi rỗng là <em>Aggregation</em> (con tồn tại độc lập được), còn hình thoi <strong>đặc (solid/filled diamond)</strong> là <strong>Composition</strong> — quan hệ sở hữu chặt mà khi hủy A thì B cũng bị hủy theo."
  },
  {
    id: "se-q507",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 5 • Slide 36",
    question: "Which statement correctly describes Data-Driven Behavioral Modeling and Data-Flow Diagrams (DFDs)?",
    options: [
      "Data-driven models trace the sequence of actions processing input data into output (common in business systems); traditional DFDs do this, NOTE however that DFDs are NOT part of UML (UML uses Activity Diagrams instead).",
      "DFDs are the core mandatory diagram type of UML 2.5 for real-time interrupt handling.",
      "Data-driven models assume zero data input and rely purely on hardware timer interrupts.",
      "UML State diagrams are exclusively used for batch data-flow pipelines without states."
    ],
    correct: 0,
    explanation: "Theo Slide 36: Các hệ thống nghiệp vụ chủ yếu được điều khiển bởi dữ liệu đầu vào (<em>data-driven</em>). Slide 36 lưu ý rõ: <strong>Data-Flow-Diagrams (DFD)? &rarr; Not UML!</strong> Trong UML, ta dùng <strong>Activity diagrams</strong> (như luồng dữ liệu cảm biến Insulin Pump trên Slide 37) để biểu diễn luồng xử lý dữ liệu."
  },
  {
    id: "se-q508",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 5 • Slides 39–43",
    question: "In the Microwave Oven Event-Driven State Diagram (Slides 40–43), suppose the user sets Full Power (600W), sets the timer, closes the door (entering 'Enabled' where display shows 'Ready to cook'), and presses 'Start' (entering 'Operation'). While cooking, the user suddenly opens the oven door ('Door open' stimulus). What transition occurs and why?",
    options: [
      "The oven stays in 'Operation' until the countdown reaches zero, then sounds the buzzer.",
      "The oven transitions directly to 'Half power' (300W) to save electricity.",
      "The oven transitions immediately from 'Operation' to 'Disabled' (interior light on, display shows 'Not ready') for safety.",
      "The stimulus is ignored because State Diagrams cannot process external events during execution."
    ],
    correct: 2,
    explanation: "Theo bảng States &amp; Stimuli của Lò vi sóng trên Slides 40 &amp; 42–43: Khi đang ở <code>Operation</code> (hoặc <code>Set time</code>) mà xảy ra sự kiện <code>Door open</code> (công tắc cửa không đóng), hệ thống lập tức chuyển sang trạng thái <strong><code>Disabled</code></strong> (<em>Oven operation is disabled for safety. Interior oven light is on. Display shows 'Not ready'</em>) để ngăn rò rỉ vi sóng gây nguy hiểm!"
  },
  {
    id: "se-q509",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 5 • Slide 41",
    question: "Why does the Microwave Oven model introduce a 'Superstate' for 'Operation' (encapsulating sub-states like Checking, Cook, Alarm, Done) on Slide 41?",
    options: [
      "Because UML forbids having more than five states across an entire software project.",
      "To hide low-level state complexity on the high-level diagram (appearing as a single state) while allowing shared exit transitions (like 'Door open' or 'Cancel') to be drawn once from the superstate boundary.",
      "To convert an event-driven real-time model into a relational database ER diagram.",
      "To allow infinite concurrent states without defining any stimuli."
    ],
    correct: 1,
    explanation: "Theo Slide 41: <strong>Superstate</strong> đóng gói nhiều trạng thái riêng lẻ bên trong — nhìn như một trạng thái đơn trên mô hình mức cao và bung chi tiết ở sơ đồ riêng. Nhờ đó sơ đồ không bị rối và các sự kiện ngắt chung (<code>Cancel &rarr; Waiting</code>, <code>Door open &rarr; Disabled</code>) áp dụng gọn gàng cho toàn bộ nhóm trạng thái con."
  },
  {
    id: "se-q510",
    chapter: "ch5",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 5 • Slides 33 & 50",
    question: "What is the purpose of 'Swimlanes' (partitions) in a UML Activity Diagram (Slide 50)?",
    options: [
      "To replace primary keys in a relational database diagram.",
      "To indicate network bandwidth limits in megabits per second.",
      "To distinguish private attributes from public methods inside a Java class.",
      "To group and visually allocate activities/process steps to the specific actor, organizational department, or software subsystem responsible for executing them."
    ],
    correct: 3,
    explanation: "Theo Slide 50 (<em>Activity diagrams — Swimming lane</em>) và Slide 37: <strong>Swimlanes</strong> chia sơ đồ hoạt động thành các làn dọc/ngang nhằm chỉ rõ <strong>ai (actor, phòng ban hoặc thành phần hệ thống con nào)</strong> chịu trách nhiệm thực hiện từng hoạt động trong quy trình."
  },

  // ==================== CHAPTER 7: Architectural Design (10 Questions) ====================
  {
    id: "se-q701",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 7 • Slides 4, 6 & 7",
    question: "Why do Agile projects still design an overall software architecture at an early stage, and how do Non-Functional Requirements relate to architecture?",
    options: [
      "Because Agile requires 500 pages of UML before Sprint 1, and NFRs only depend on variable naming.",
      "Because explicit architectures prevent large-scale product-line reuse.",
      "Because architecture only affects individual method loops ('in the small') and has no impact on stakeholder communication.",
      "Because refactoring the overall system architecture later is usually very expensive, and achieving system-wide NFRs (performance, security, maintainability) depends fundamentally on the system architecture."
    ],
    correct: 3,
    explanation: "Theo Slides 4 &amp; 6: Dù Agile làm lặp từng bước, việc thiết kế kiến trúc tổng thể ngay giai đoạn đầu vẫn rất cần thiết vì <strong>refactoring lại kiến trúc hệ thống rất đắt đỏ</strong>. Hơn nữa, FR có thể nằm gọn trong từng component, nhưng <strong>NFR phụ thuộc trực tiếp vào toàn bộ kiến trúc hệ thống</strong>."
  },
  {
    id: "se-q702",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 7 • Slide 13",
    question: "An architect wants to maximize runtime Performance for a high-frequency trading engine, whereas another team wants to maximize Maintainability for an evolving HR portal. According to Slide 13, what component granularity should each choose?",
    options: [
      "Both should use fine-grain components communicating over remote network queues.",
      "Performance: Use large-grain (coarse-grain) components to localize critical operations and minimize communication; Maintainability: Use fine-grain, replaceable components.",
      "Performance: Use fine-grain components across 10 layers; Maintainability: Use a single monolithic global class.",
      "Both should place all logic inside database stored procedures without architectural decomposition."
    ],
    correct: 1,
    explanation: "Theo Slide 13 (<em>Architecture and system characteristics</em>): Để đạt <strong>Performance</strong> cao, cần gom thao tác trọng yếu vào các <strong>large rather than fine-grain components</strong> nhằm giảm thiểu giao tiếp. Ngược lại, để đạt <strong>Maintainability</strong> cao, cần dùng <strong>fine-grain, replaceable components</strong>."
  },
  {
    id: "se-q703",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 7 • Slides 17–18",
    question: "In Philippe Kruchten's 4+1 View Model of Software Architecture (Slides 17–18), which view shows how software is decomposed into modules/packages for programmers, and which UML diagrams represent it?",
    options: [
      "Physical view — represented by UML Deployment diagrams.",
      "Process view — represented by UML Activity diagrams.",
      "Development view — represented by UML Component diagrams and Package diagrams.",
      "Logical view — represented by UML Use-Case diagrams."
    ],
    correct: 2,
    explanation: "Theo Slides 17–18: <strong>Development view</strong> mô tả cách phần mềm được phân rã để phát triển (<em>decomposed for development</em>) và ánh xạ chính xác sang <strong>Component diagram &amp; Package diagram</strong>. (Logical &rarr; Class/Communication/Sequence; Process &rarr; Activity; Physical &rarr; Deployment; +1 Scenarios &rarr; Use-case)."
  },
  {
    id: "se-q704",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 7 • Slides 17–18",
    question: "Which view in Kruchten's 4+1 View Model captures the system hardware topology and how software components are distributed across processors, mapped to a UML Deployment Diagram?",
    options: [
      "Physical view",
      "Process view",
      "Development view",
      "Logical view"
    ],
    correct: 0,
    explanation: "Theo Slides 17–18: <strong>Physical view</strong> chỉ rõ phần cứng hệ thống và sự phân bố các thành phần phần mềm trên các bộ xử lý qua mạng, được vẽ bằng <strong>UML Deployment diagram</strong>."
  },
  {
    id: "se-q705",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 7 • Slides 21–22",
    question: "In the Model-View-Controller (MVC) architectural pattern, what is the primary advantage and when can MVC become a disadvantage?",
    options: [
      "Advantage: Eliminates all network latency; Disadvantage: Forbids web browser clients.",
      "Advantage: Allows data (Model) to change independently of its representation (View) and supports multiple views of the same data; Disadvantage: Adds extra code and complexity when the data model and interactions are very simple.",
      "Advantage: Stores all tools in a single passive database; Disadvantage: Cannot handle mouse clicks or keyboard events.",
      "Advantage: Enforces batch-only sequential file parsing; Disadvantage: Cannot render HTML."
    ],
    correct: 1,
    explanation: "Theo Slide 21: <strong>Ưu điểm của MVC</strong> là cho phép dữ liệu thay đổi độc lập với cách hiển thị và hỗ trợ trình bày cùng dữ liệu theo nhiều cách khác nhau. <strong>Nhược điểm</strong> là sinh thêm code và độ phức tạp không cần thiết khi mô hình dữ liệu và tương tác quá đơn giản."
  },
  {
    id: "se-q706",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 7 • Slides 23–24",
    question: "A government agency is building new digital citizen services on top of legacy databases across multiple development teams and requires multi-level security where critical assets sit in inner layers. Which architectural pattern fits BEST, and what are its two classic drawbacks?",
    options: [
      "Pipe and Filter; drawbacks are lack of batch support and shared memory locks.",
      "MVC Pattern; drawbacks are inability to separate UI from business data.",
      "Peer-to-Peer Architecture; drawbacks are central repository failure and mandatory UI coupling.",
      "Layered Architecture; drawbacks are difficulty maintaining clean layer separation in practice (high layers bypassing intermediate layers) and performance overhead from multiple levels of interpretation."
    ],
    correct: 3,
    explanation: "Theo Slides 13 &amp; 23: <strong>Layered architecture</strong> là lựa chọn chuẩn khi xây tính năng mới trên hệ thống cũ, chia nhiều nhóm phụ trách từng tầng và cần <strong>multi-level security</strong>. Hai nhược điểm kinh điển trên Slide 23: (1) Khó giữ phân tách tầng sạch tuyệt đối trong thực tế (tầng cao đôi khi phải gọi thẳng tầng thấp); và (2) Suy giảm <strong>performance</strong> khi request phải đi qua nhiều tầng thông dịch."
  },
  {
    id: "se-q707",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 7 • Slides 25–27 & 48–49",
    question: "Why is a Repository Architecture preferred over a Pipe-and-Filter Architecture when designing an interactive Integrated Development Environment (IDE) with a syntax-directed editor, pretty-printer, semantic analyzer, and debugger?",
    options: [
      "Because in an interactive IDE, multiple independent tools need concurrent, incremental read/write access to a shared Abstract Syntax Tree and Symbol Table without reparsing the entire program text at every keystroke.",
      "Because Pipe-and-Filter requires a central relational database that slows down batch invoice jobs.",
      "Because Repository Architecture completely eliminates any Single Point of Failure.",
      "Because Pipe-and-Filter cannot process lexical tokens sequentially."
    ],
    correct: 0,
    explanation: "Theo Slides 26–27 &amp; 48–49: <em>Pipe-and-Filter</em> phù hợp cho trình biên dịch chạy hàng loạt một chiều (batch compiler), không hợp cho hệ thống tương tác. Trong một <strong>IDE tương tác</strong>, nhiều công cụ độc lập (Editor, Pretty-printer, Semantic analyzer, Code generator) cùng đọc và cập nhật chung <strong>Syntax tree &amp; Symbol table</strong> lưu trong một <strong>Central Repository</strong> mà không cần biết sự tồn tại trực tiếp của nhau và không tốn chi phí parse/unparse lại toàn bộ văn bản sau mỗi lần gõ phím."
  },
  {
    id: "se-q708",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 7 • Slides 30–31",
    question: "An automated billing back-office reads raw invoices, identifies payments, issues receipts for paid bills, and sends reminders for unpaid ones. It uses the Pipe and Filter architectural pattern. What is a primary disadvantage of this pattern?",
    options: [
      "Filters cannot be reused or executed concurrently.",
      "Adding a new transformation step requires rewriting the entire operating system.",
      "Communicating filters must agree on a common data transfer format, forcing each filter to parse its input and unparse its output (increasing overhead and hindering reuse of incompatible data structures).",
      "All filters are tightly coupled to a single shared SQL database schema."
    ],
    correct: 2,
    explanation: "Theo Slide 30 (<em>The pipe and filter pattern — Disadvantages</em>): Các bộ lọc giao tiếp phải thống nhất định dạng truyền dữ liệu; mỗi bộ lọc phải <strong>parse đầu vào và unparse đầu ra</strong> sang định dạng chung đó, làm tăng chi phí xử lý (overhead) và khó ghép các bộ biến đổi dùng cấu trúc dữ liệu không tương thích."
  },
  {
    id: "se-q709",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 7 • Slides 33 & 36",
    question: "When comparing Monolithic Architecture and Microservices Architecture (Slide 36) for a large-scale video streaming platform like Netflix (Slide 33), which comparison is ACCURATE?",
    options: [
      "Monolithic isolates bugs to a single sub-service, whereas a single bug in one Microservice crashes the entire streaming platform.",
      "Microservices share one giant monolithic database schema to make testing simpler and cheaper than Monolithic systems.",
      "Microservices feature service autonomy (each with its own codebase and database communicating via APIs), fine-grained independent scalability, and fault isolation, at the cost of much higher deployment and end-to-end testing complexity.",
      "Monolithic systems are more expensive to start building initially but vastly easier to scale horizontally per feature than Microservices."
    ],
    correct: 2,
    explanation: "Theo bảng đối chiếu chuẩn trên Slide 36: <strong>Microservices</strong> mang tính tự chủ (<em>Autonomy</em> — codebase và DB riêng cho mỗi microservice, gọi qua APIs), rất dễ scale/nâng cấp độc lập và <strong>cô lập lỗi (the entire system is shielded from an error on one sub-service)</strong>. Đổi lại, nó phức tạp, đắt đỏ hơn khi phát triển/triển khai và kiểm thử tích hợp khó hơn nhiều so với Monolithic."
  },
  {
    id: "se-q710",
    chapter: "ch7",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 7 • Slides 43–45",
    question: "Generic Information Systems (like Mentcare or Web-based resource management systems) are transaction-based systems typically organized into which four conceptual layers?",
    options: [
      "User interface (Web browser) -> User communications (Web server) -> Information retrieval & application logic (Application server) -> System database (Database server)",
      "Lexical analyzer -> Syntax analyzer -> Semantic analyzer -> Code generator",
      "Hardware BIOS -> Kernel driver -> Assembly routine -> Pixel buffer",
      "Product backlog -> Sprint backlog -> Daily scrum -> Burndown chart"
    ],
    correct: 0,
    explanation: "Theo Slides 43–45: Kiến trúc hệ thống thông tin phân tầng chuẩn gồm 4 tầng từ trên xuống: <strong>User interface</strong> (Web browser) &rarr; <strong>User communications</strong> (Web server) &rarr; <strong>Information retrieval &amp; app logic</strong> (Application server) &rarr; <strong>System database</strong> (Database server)."
  },

  // ==================== CHAPTER 8: Implementation, Refactoring & Inspection (10 Questions) ====================
  {
    id: "se-q801",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 8 • Slides 4 & 6",
    question: "According to the 'Golden Rule' (Slide 4) and the 6-step Code Implementation guideline (Slide 6) in Chapter 8, how should a developer implement and self-inspect code?",
    options: [
      "Implement directly from informal customer chats, and only inspect code if compilation fails.",
      "Make all class attributes public first so unit tests can mutate them freely without getters.",
      "Skip design altogether, type code rapidly, and rely on production users to report syntax errors.",
      "Implement against the design only (while testing checks against both design and requirements), performing self-inspection on both design/structure and typed code BEFORE compiling and testing."
    ],
    correct: 3,
    explanation: "Theo Slide 4 (<em>Golden rule</em>): Requirements thỏa mãn Customers; Design bám theo Requirements; <strong>Implement bám theo Design only</strong>; Test đối chiếu cả Design và Requirements. Theo Slide 6, quy trình 6 bước chuẩn là: Plan &rarr; <strong>Self-inspect design</strong> &rarr; Type code &rarr; <strong>Self-inspect code</strong> &rarr; Compile &rarr; Test."
  },
  {
    id: "se-q802",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 8 • Slides 8–9",
    question: "Under the principle 'Think Globally, Program Locally' (Slide 8) and Exception Handling guidelines (Slide 9), which coding practice is RECOMMENDED?",
    options: [
      "Declare base-class attributes as `protected` by default so every subclass can modify them directly.",
      "Keep all members as local and invisible (`private`) as possible, catch only exceptions you know how to handle, and never use exceptions as a substitute for proper testing.",
      "Wrap the entire `main()` method in an empty `catch (Exception e) {}` block to silence all errors.",
      "Throw fatal unchecked exceptions whenever a minor recoverable UI formatting warning occurs."
    ],
    correct: 1,
    explanation: "Theo Slide 8: Giữ mọi thành phần <em>as local and as invisible as possible</em> — đặt thuộc tính là <code>private</code> (tránh <code>protected</code> vì mở cửa cho lớp con truy cập trực tiếp dữ liệu lớp cha). Theo Slide 9: Chỉ <code>catch</code> ngoại lệ bạn biết cách xử lý, không dùng exception thay thế cho việc kiểm thử, và nếu có thể tiếp tục tính toán an toàn thì hãy tiếp tục (<em>Cay Horstmann</em>)."
  },
  {
    id: "se-q803",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 8 • Slides 17 & 24",
    question: "Which statement accurately defines 'Code Smells' and 'Code Refactoring'?",
    options: [
      "Code smells are violations of design principles (not bugs themselves, though they increase future bug risk); refactoring changes internal code structure without changing external behavior, one small tested step at a time.",
      "Code smells are syntax errors that prevent compilation; refactoring adds new user-facing features while fixing bugs.",
      "Code smells only exist in legacy C code; refactoring means rewriting the entire application from scratch in a new language without tests.",
      "Refactoring deliberately alters external API outputs to improve CPU clock speed at the expense of correctness."
    ],
    correct: 0,
    explanation: "Theo Slides 17 &amp; 24: <strong>Code smells</strong> không phải là bugs/errors hiện tại mà là vi phạm nguyên lý thiết kế làm giảm chất lượng mã và tăng rủi ro lỗi về sau. <strong>Refactoring</strong> thay đổi cấu trúc nội bộ mà <strong>không làm đổi hành vi bên ngoài</strong>, tuân thủ 3 tính chất: <em>Preserve correctness, One step at a time, Frequent testing</em>."
  },
  {
    id: "se-q804",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 8 • Slide 30",
    question: "A `ReportManager` class has to be modified every time the DBA changes SQL connection pooling, every time Finance changes tax formulas, and every time Marketing changes PDF header logos. Which Code Smell is this, and which SOLID principle does it violate?",
    options: [
      "Feature Envy — violates Liskov Substitution Principle.",
      "Primitive Obsession — violates Interface Segregation Principle.",
      "Divergent Change — violates Single Responsibility Principle (SRP).",
      "Data Clumps — violates Dependency Inversion Principle."
    ],
    correct: 2,
    explanation: "Theo Slide 30: <strong>Divergent Change</strong> xảy ra khi <em>\"One module is often changed in different ways for different reasons\"</em> — lớp gánh nhiều trách nhiệm riêng biệt nên có nhiều hơn một lý do để thay đổi, vi phạm trực tiếp <strong>Single Responsibility Principle (SRP)</strong>. Giải pháp là gom những gì đổi vì cùng 1 nguyên nhân tách ra lớp riêng (<em>Extract Class</em>)."
  },
  {
    id: "se-q805",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 8 • Slide 31",
    question: "Inside class `OrderPrinter`, method `calculateCustomerDiscount()` invokes eight getter methods on `CustomerProfile` (`getLoyaltyTier()`, `getJoinDate()`, `getAnnualSpend()`, etc.) and uses zero fields of `OrderPrinter`. What Code Smell is exhibited and how should it be refactored?",
    options: [
      "Divergent Change — refactor using Pull Up Method.",
      "Feature Envy — refactor using Move Function/Method to move the method into `CustomerProfile` (its 'dream home').",
      "Primitive Obsession — refactor by converting `CustomerProfile` into a `String[]` array.",
      "Long Parameter List — refactor by deleting `CustomerProfile`."
    ],
    correct: 1,
    explanation: "Theo Slide 31: <strong>Feature Envy</strong> là mùi hôi khi một hàm trong module này lại dành phần lớn thời gian giao tiếp với dữ liệu/hàm bên trong module khác hơn là module của chính nó. Cách xử lý chuẩn là <strong>Move Function / Move Method</strong> sang lớp sở hữu dữ liệu đó để tăng độ gắn kết (<em>increase cohesion</em>)."
  },
  {
    id: "se-q806",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 8 • Slides 32–35",
    question: "Developer A stores customer postal addresses across the codebase as `String[] address = new String[4]` with hardcoded indices `0..3`. Developer B notices `(Date startDate, Date endDate, String timezone)` appearing together in 14 different method signatures. Identify the Code Smells in A and B, respectively:",
    options: [
      "A: Feature Envy; B: Divergent Change",
      "A: Duplicated Code; B: Switch Statements",
      "A: Data Clumps; B: Long Method",
      "A: Primitive Obsession; B: Data Clumps"
    ],
    correct: 3,
    explanation: "Theo Slides 33–35: Dùng mảng/kiểu nguyên thủy (<code>String[] address</code>) để biểu diễn một khái niệm miền nghiệp vụ thay vì tạo lớp <code>Address</code> là <strong>Primitive Obsession</strong>. Theo Slide 32: Một chùm biến dữ liệu luôn đi kèm nhau ở khắp nơi (<code>startDate, endDate, timezone</code> hay <code>low, high</code>) là <strong>Data Clumps</strong> (khắc phục bằng <em>Introduce Parameter Object</em> hoặc <em>Preserve Whole Object</em>)."
  },
  {
    id: "se-q807",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 8 • Slides 25–28",
    question: "When refactoring a Long Method using 'Extract Method' (Slide 28), how should the newly extracted method be named?",
    options: [
      "Name it after HOW its internal loop counters and temporary variables are implemented (e.g., `forLoopWithIndexIAndPrintln`).",
      "Prefix every extracted method with `_tempStaticFinal_`.",
      "Use single-letter names like `f1()`, `f2()` to keep source files short.",
      "Name it after WHAT the extracted code fragment conceptually does (e.g., `printDetails`), not how it does it."
    ],
    correct: 3,
    explanation: "Theo nguyên văn quy tắc của Martin Fowler trên Slide 28: <em>\"If you have to spend effort looking at a fragment of code and figure out what it is doing, then you should extract it into a function/method and name it after 'what'.\"</em>"
  },
  {
    id: "se-q808",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 8 • Slide 38",
    question: "According to the empirical defect detection table comparing Testing vs. Code Inspection on Slide 38, for which defect category did dynamic Testing detect MORE defects than static Code Inspection?",
    options: [
      "Uninitialized variables (Testing: 1 vs. Inspection: 4)",
      "Illegal behavior at runtime, such as division by zero (Testing: 49 vs. Inspection: 20)",
      "Missing branches, including conditionals and embedded statements (Testing: 4 vs. Inspection: 10)",
      "Incorrectly formulated branch conditions (Testing: 2 vs. Inspection: 13)"
    ],
    correct: 1,
    explanation: "Bảng thực nghiệm trên Slide 38 là câu hỏi cực kỳ đặc trưng của CO3001: <strong>Inspection</strong> thắng áp đảo ở các lỗi logic tĩnh/thiếu nhánh: <em>Uninitialized variables</em> (4 vs 1), <em>Incorrectly formulated branch conditions</em> (13 vs 2), <em>Missing branches</em> (10 vs 4). Ngược lại, <strong>Testing</strong> thắng áp đảo ở lỗi hành vi bất hợp lệ lúc chạy: <strong>Illegal behavior, e.g., division by zero (Testing = 49 vs Inspection = 20)</strong>!"
  },
  {
    id: "se-q809",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 8 • Slides 37 & 40",
    question: "Which of the following is a distinct advantage of Software Inspection over Automated Program Testing (Slides 37 & 40)?",
    options: [
      "Inspection executes millions of dynamic regression inputs per second without human fatigue.",
      "Inspection requires writing extensive test drivers and mock stubs before reviewing a class.",
      "Inspection can be applied to non-executable artifacts (SRS, SDD, pseudocode, user manuals), sees the complete picture rather than just a spot check, and identifies code smells directly.",
      "Inspection easily simulates complex multi-threaded race conditions under peak network load."
    ],
    correct: 2,
    explanation: "Theo Slides 37 &amp; 40: Testing chỉ là kiểm tra điểm (<em>spot check</em>), chỉ chạy được trên code và cần stubs/drivers. <strong>Inspection</strong> áp dụng được cho mọi loại tài liệu (SRS, Design, Pseudocode, User Manual), nhìn thấy <strong>complete picture</strong> và phát hiện được cả <strong>code smells</strong>; nhược điểm của Inspection là chậm, phụ thuộc sức người và khó mô phỏng tình huống động phức tạp."
  },
  {
    id: "se-q810",
    chapter: "ch8",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 8 • Slides 45–46",
    question: "During a formal 5-part Code Inspection (Slides 42–46), an inspector checks: 'Does the code assume no more than the stated preconditions? Does it produce every postcondition? Does it respect the required invariant? Does every loop terminate?' Which checklist section is the inspector executing?",
    options: [
      "5 of 5: Method Bodies (MB1–MB11)",
      "2 of 5: Attributes (A1–A7)",
      "3 of 5: Constructors (CO1–CO5)",
      "1 of 5: Classes Overall (C1–C8)"
    ],
    correct: 0,
    explanation: "Theo Slide 46 (<em>Inspect Code 5 of 5: Method Bodies</em>): Trong khi <em>Method Headers (4 of 5)</em> kiểm tra xem header đã <strong>khai báo</strong> đủ invariants/preconditions/postconditions chưa, thì <strong>Method Bodies (5 of 5: MB1–MB11)</strong> kiểm tra xem thân thuật toán thực thi có tuân thủ preconditions (MB2), tạo đủ postconditions (MB3), giữ vững invariant (MB4) và đảm bảo mọi vòng lặp đều dừng (MB5) hay không."
  },

  // ==================== CHAPTER 9: Software Quality & Testing (10 Questions) ====================
  {
    id: "se-q901",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 9 • Slides 5–7",
    question: "Investigation of the 2015 Airbus A400M Atlas crash revealed no structural defects in the aircraft design itself, but uncovered serious flaws in the final assembly software configuration and pre-flight test procedures. In Software Quality terms (Slides 6–7), what does this disaster illustrate?",
    options: [
      "Process quality has no influence on final product safety as long as code compiles.",
      "A failure in Process Quality (weakness in assembly/testing procedures or their execution) directly causes catastrophic failures in Product Quality.",
      "Fitness for use is achieved automatically whenever unit tests are skipped.",
      "Hardware airplanes do not rely on software quality assurance."
    ],
    correct: 1,
    explanation: "Theo Slides 6–7 (<em>Process quality vs. Product quality</em>): Hộp đen máy bay chứng minh không có lỗi kết cấu thiết kế, nhưng sự yếu kém trong <strong>quy trình lắp ráp cuối và quy trình kiểm thử trước chuyến bay (Process quality failure)</strong> đã dẫn đến thảm họa nghiêm trọng của sản phẩm."
  },
  {
    id: "se-q902",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 9 • Slides 12–16",
    question: "Combining Edsger Dijkstra's famous maxim and Glenford Myers' (1979) Psychology of Testing, which statement is TRUE?",
    options: [
      "Testing proves 100% absence of bugs, and programmers are the best people to test their own code because it is their 'baby'.",
      "Defect testing and validation testing have the exact same goal and use identical benign inputs.",
      "A test case is only successful when it passes without triggering any error or assertion failure.",
      "Testing can only reveal the presence of errors (never their absence), and testing should be executed with the intention of FINDING errors—otherwise your subconscious manufactures safe test cases."
    ],
    correct: 3,
    explanation: "Theo Slide 12 (Dijkstra): <em>Testing can reveal the presence of errors NOT their absence</em>. Theo Slides 15–16 (Myers 1979): Chương trình như đứa con tinh thần của lập trình viên nên cần tester độc lập có <em>diabolical mind</em>; và <strong>Testing is the process of executing a program with the intention of finding errors</strong> — nếu đặt mục tiêu chứng minh code đúng, tiềm thức sẽ chỉ tạo ra các ca kiểm thử an toàn!"
  },
  {
    id: "se-q903",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 9 • Slides 19–20 & 27",
    question: "Within Development Testing (Slide 20), what is the specific primary focus of Component Testing as opposed to Unit Testing and System Testing?",
    options: [
      "Unit testing tests individual methods/objects in isolation; Component testing integrates several units and focuses on testing COMPONENT INTERFACES; System testing integrates the whole system to test COMPONENT INTERACTIONS and emergent behavior.",
      "Unit testing focuses on marketing; Component testing focuses on customer billing; System testing focuses on single private getters.",
      "Component testing is performed exclusively by end users in their live office environment.",
      "Component testing ignores interfaces and only checks user manual spelling."
    ],
    correct: 0,
    explanation: "Theo Slides 20 &amp; 27: Ba cấp trong Development Testing phân định cực rõ: <strong>Unit testing</strong> &rarr; chức năng từng object/method cô lập; <strong>Component testing</strong> &rarr; tích hợp nhiều units và tập trung kiểm thử <strong>component interfaces</strong>; <strong>System testing</strong> &rarr; tích hợp toàn hệ thống để kiểm thử <strong>component interactions &amp; emergent behavior</strong>."
  },
  {
    id: "se-q904",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 9 • Slides 22–23",
    question: "An ATM withdrawal field accepts integer amounts from $20 to $500 inclusive (in $1 increments for simplicity). Using Black-Box Equivalence Partitioning (EP) and 3-value Boundary Value Analysis (BVA) at both boundaries, which test input set best covers the boundaries?",
    options: [
      "{ 100, 200, 300, 400 }",
      "{ 0, 250, 1000 }",
      "{ 19, 20, 21, 499, 500, 501 }",
      "{ -500, -20, 20, 500 }"
    ],
    correct: 2,
    explanation: "Theo Slide 23 (<em>Equivalence partitioning &amp; Boundary value analysis</em>): Với miền hợp lệ <code>[20, 500]</code>, kỹ thuật BVA kiểm tra sát biên dưới (<code>min-1 = 19</code> [Invalid], <code>min = 20</code> [Valid], <code>min+1 = 21</code> [Valid]) và sát biên trên (<code>max-1 = 499</code> [Valid], <code>max = 500</code> [Valid], <code>max+1 = 501</code> [Invalid]), cho bộ giá trị chuẩn <strong><code>{19, 20, 21, 499, 500, 501}</code></strong>."
  },
  {
    id: "se-q905",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 9 • Slide 24",
    question: "Consider the Java function: `int calc(int x, int y) { int r = 0; if (x > 0) { r += x; } if (y > 0) { r += y; } return r; }`. What is the MINIMUM number of test cases required to achieve 100% Statement Coverage, 100% Branch Coverage, and 100% Path Coverage, respectively?",
    options: [
      "Statement: 2, Branch: 2, Path: 2",
      "Statement: 1, Branch: 4, Path: 8",
      "Statement: 1, Branch: 2, Path: 4",
      "Statement: 2, Branch: 4, Path: 4"
    ],
    correct: 2,
    explanation: "Phân tích đồ thị luồng điều khiển (Slide 24) cho 2 lệnh <code>if</code> độc lập nối tiếp không có <code>else</code>:<br>- <strong>100% Statement Coverage = 1 test case:</strong> <code>(x=1, y=1)</code> đi qua cả hai nhánh True, chạy hết 100% các dòng lệnh!<br>- <strong>100% Branch Coverage = 2 test cases:</strong> <code>(x=1, y=1)</code> phủ 2 nhánh True và <code>(x=-1, y=-1)</code> phủ 2 nhánh False.<br>- <strong>100% Path Coverage = 4 test cases:</strong> Phải phủ đủ <code>2 &times; 2 = 4</code> tổ hợp đường đi: <code>(T,T), (T,F), (F,T), (F,F)</code>!"
  },
  {
    id: "se-q906",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 9 • Slides 25–26 & 46",
    question: "Whenever a developer modifies module P into P' to add a feature or fix a bug, all existing automated JUnit tests are re-run before committing. What is this practice called, and what is its main goal?",
    options: [
      "Regression testing — to verify that changes have NOT introduced new defects into previously working, unchanged portions of the system.",
      "Alpha testing — to replace customer requirements elicitation.",
      "Ethnographic testing — to observe social dynamics in the office.",
      "Throwaway prototyping — to discard unit tests after one execution."
    ],
    correct: 0,
    explanation: "Theo Slides 25 &amp; 46: Đây là <strong>Regression testing (Kiểm thử hồi quy)</strong> — chạy lại toàn bộ bộ test tự động sau mỗi lần sửa đổi mã nguồn để xác nhận thay đổi mới không làm hỏng (<em>broken</em>) phần mã cũ vốn đang chạy tốt."
  },
  {
    id: "se-q907",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 9 • Slide 40",
    question: "According to the Security Threats classification on Slide 40, how are 'Spoofed packets', 'Buffer overflows', and 'SQL injection / XSS' categorized across system layers?",
    options: [
      "Spoofed packets -> Application; Buffer overflows -> Network; SQL injection -> Host",
      "Spoofed packets -> Host; Buffer overflows -> Application; SQL injection -> Network",
      "All three are categorized exclusively as Physical Power Supply threats",
      "Spoofed packets -> Network threats; Buffer overflows -> Host threats; SQL injection & XSS -> Application threats"
    ],
    correct: 3,
    explanation: "Theo sơ đồ phân tầng mối đe dọa bảo mật trên Slide 40: <strong>Threats against the Network</strong> = <em>Spoofed packets, etc.</em>; <strong>Threats against the Host</strong> = <em>Buffer overflows, illicit paths, etc.</em>; <strong>Threats against the Application</strong> = <em>SQL injection, XSS, input tampering, etc.</em>"
  },
  {
    id: "se-q908",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 9 • Slides 51–52",
    question: "Why is Use-Case Testing (such as ATM test case `SUC3: Correct PIN entry on first try`) considered a powerful basis for System Testing?",
    options: [
      "Because each use case tests a single isolated private getter without touching any other class.",
      "Because executing a complete use-case scenario forces multiple system components and interfaces (documented in the associated sequence diagram) to interact end-to-end.",
      "Because use-case testing automatically achieves 100% white-box path coverage of unused dead code.",
      "Because use-case testing requires no preconditions or expected outputs."
    ],
    correct: 1,
    explanation: "Theo Slide 52: Mỗi Use Case thường liên quan đến nhiều thành phần hệ thống (được ghi lại trong Sequence Diagram đi kèm), nên kiểm thử theo Use Case buộc các tương tác liên thành phần này phải diễn ra thực tế — rất lý tưởng cho <strong>System testing</strong>."
  },
  {
    id: "se-q909",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 9 • Slides 53 & 57",
    question: "In the ATM Terminal Software Test Plan example (Slide 57), which testing types and test metrics are paired with Unit Test, System/Use-Case Test, and Performance Test?",
    options: [
      "Unit test: White-box & Black-box (Path/Line/Branch coverage, >=15 assertions); System/Use-case test: Black-box (Requirement coverage, >=25 test cases); Performance test: Black-box (Transaction time & Delayed time at 100 and 1000 transactions).",
      "Unit test: Black-box only (Usability score); System test: White-box only (TPS); Performance test: White-box (Branch coverage).",
      "All four test levels use exclusively White-box Statement Coverage on 1 single test case.",
      "Performance test checks Java naming conventions using static Mondrian code review."
    ],
    correct: 0,
    explanation: "Theo bảng mẫu Test Plan ATM trên Slide 57: <strong>Unit test</strong> kiểm tra từng màn hình S1–S15 (&ge;15 assertions, Whitebox + Blackbox, metric: Path/Line/Branch coverage); <strong>System/Use-case test</strong> kiểm tra kịch bản ATM thành công/thất bại (&ge;25 test cases, Blackbox, metric: Requirement coverage); <strong>Usability test</strong> (&ge;2 test cases, metric: Usability score); <strong>Performance test</strong> mô phỏng 100 và 1000 giao dịch (Blackbox, metric: Transaction time, Delayed time)."
  },
  {
    id: "se-q910",
    chapter: "ch9",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 9 • Slides 49, 58–59",
    question: "What is the correct 6-stage order of the User Acceptance Testing (UAT) process (Slide 59), and what testing approach does UAT use (Slide 58)?",
    options: [
      "Write code -> Compile -> Debug -> Unit test -> Refactor -> Deploy (White-box approach)",
      "Run acceptance tests -> Define criteria -> Delete failed tests -> Force acceptance (Gray-box approach without customer)",
      "Define acceptance criteria -> Plan acceptance testing -> Derive acceptance tests -> Run acceptance tests -> Negotiate test results -> Reject/accept system (Black-box approach with customer involvement and real-life scenarios)",
      "Inspect method bodies -> Measure branch coverage -> Sign contract -> Elicit requirements"
    ],
    correct: 2,
    explanation: "Theo Slides 58–59: UAT là kiểm thử <strong>black-box</strong> có khách hàng tham gia với các kịch bản thực tế, gồm đúng 6 bước: <em>Define acceptance criteria &rarr; Plan acceptance testing &rarr; Derive acceptance tests &rarr; Run acceptance tests &rarr; Negotiate test results &rarr; Reject/accept system</em>."
  },

  // ==================== CHAPTER 10: Agile Software Development & Scrum (10 Questions) ====================
  {
    id: "se-q1001",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 10 • Slide 7",
    question: "Which of the following accurately states all four core values of the Agile Manifesto?",
    options: [
      "Processes and tools over individuals; Comprehensive documentation over working software; Contract negotiation over collaboration; Following a plan over change.",
      "Individuals and interactions over processes and tools; Working software over comprehensive documentation; Customer collaboration over contract negotiation; Responding to change over following a plan.",
      "Fast coding over testing; Self-organizing teams over product owners; Story points over hours; No documentation under any circumstance.",
      "Waterfall architecture over refactoring; Fixed-price contracts over iterative delivery; Solo geniuses over team communication."
    ],
    correct: 1,
    explanation: "Theo Slide 7 (<em>The Agile Manifesto</em>): (1) <strong>Individuals and interactions</strong> over processes and tools; (2) <strong>Working software</strong> over comprehensive documentation; (3) <strong>Customer collaboration</strong> over contract negotiation; (4) <strong>Responding to change</strong> over following a plan."
  },
  {
    id: "se-q1002",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 10 • Slide 9",
    question: "How does Chapter 10 (Slide 9) interpret Agile Value 2: 'Working Software over Comprehensive Documentation'?",
    options: [
      "Source code is the perfect medium for communicating design rationale, so teams are forbidden from writing any text documents.",
      "Out-of-date documentation is harmless and always preferable to short documents.",
      "Teams should write exhaustive 300-page design specs upfront and never update them when code changes.",
      "Code is NOT an ideal medium for communicating rationale and high-level structure; teams should maintain a short, synced rationale & structure document, following the rule: 'Produce no document unless need is immediate and significant.'"
    ],
    correct: 3,
    explanation: "Theo Slide 9: Code không phải phương tiện lý tưởng để truyền đạt lý do thiết kế (<em>rationale</em>) và cấu trúc tổng thể, nên team vẫn cần viết một <strong>short rationale and structure document</strong> và giữ đồng bộ (tài liệu lệch với code là <em>a lie and misleading</em>). Quy tắc cốt lõi: <em>\"Produce no document unless need is immediate and significant.\"</em>"
  },
  {
    id: "se-q1003",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 10 • Slides 11–12",
    question: "According to Agile Values 3 and 4 (Slides 11–12), what is the recommended Agile strategy for contracts and project planning?",
    options: [
      "Lock fixed requirements, schedule, and cost into a legal contract upfront, and build a detailed day-by-day Gantt chart for the next 2 years.",
      "Let the Scrum Master sign fixed-scope penalty contracts without consulting the customer or developers.",
      "Refuse all written contracts and refuse to plan beyond the current afternoon.",
      "Use contracts that govern how the team and customer collaborate (paying as deliverables pass acceptance tests), and make detailed plans only for the next few weeks, very rough plans for a few months, and extremely crude plans beyond that."
    ],
    correct: 3,
    explanation: "Theo Slides 11–12: Hợp đồng tốt nhất quy định cách hai bên hợp tác (thanh toán khi từng gói bàn giao pass acceptance tests của khách hàng). Về lập kế hoạch: <strong>lập kế hoạch chi tiết cho vài tuần tới</strong>, rất thô cho vài tháng tới, và cực kỳ sơ lược cho tầm nhìn xa hơn — vì kế hoạch chi tiết một khi lập sớm sẽ tạo quán tính rất khó sửa đổi."
  },
  {
    id: "se-q1004",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 10 • Slides 17–18",
    question: "In the Scrum framework, which responsibilities belong strictly to the Product Owner rather than the Scrum Master?",
    options: [
      "Moderating the Daily Scrum, removing technical impediments, and shielding the team from external interference.",
      "Defining product features, prioritizing the Product Backlog according to market value, owning product profitability (ROI), deciding release dates/content, and accepting or rejecting work results.",
      "Assigning individual hourly coding tasks to each programmer during the Daily Stand-up.",
      "Writing all automated JUnit regression tests for the middle tier."
    ],
    correct: 1,
    explanation: "Theo Slide 17: <strong>Product Owner</strong> định nghĩa features, quyết định ngày &amp; nội dung phát hành, chịu trách nhiệm về <strong>lợi nhuận sản phẩm (ROI)</strong>, xếp ưu tiên theo giá trị thị trường và <strong>accept/reject</strong> kết quả. Điều phối Daily Scrum, gỡ bỏ trở ngại và bảo vệ team khỏi can thiệp bên ngoài là vai trò của <strong>Scrum Master</strong> (Slide 18)."
  },
  {
    id: "se-q1005",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 10 • Slide 19",
    question: "Which description accurately characterizes a standard Scrum Team according to Slide 19?",
    options: [
      "25–40 specialists divided into separate Coding-only and Testing-only departments whose members rotate in and out mid-sprint.",
      "1–2 part-time freelancers managed hierarchically by a Chief Architect title holder.",
      "Typically 5–9 full-time, cross-functional, self-organizing members (programmers, testers, UX designers, etc.) whose membership changes ONLY between sprints.",
      "A group of business stakeholders who only meet once a month at Sprint Review."
    ],
    correct: 2,
    explanation: "Theo Slide 19: Scrum Team tiêu chuẩn gồm <strong>5–9 người</strong>, <strong>cross-functional</strong>, làm việc <strong>full-time</strong> (trừ ngoại lệ hiếm như DBA), <strong>self-organizing</strong> (không phân cấp chức danh), và thành viên nhóm <strong>chỉ được thay đổi giữa các Sprints</strong>."
  },
  {
    id: "se-q1006",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 10 • Slides 21–22",
    question: "Which rule applies to Sprint Planning and the Daily Scrum according to Slides 21–22?",
    options: [
      "During Sprint Planning, the team collaboratively breaks committed Product Backlog items into Sprint Backlog tasks estimated in hours (1–16 hours each); the Daily Scrum is a 15-minute stand-up answering 3 questions and is NOT for problem solving.",
      "The Scrum Master estimates all tasks alone in Story Points; the Daily Scrum lasts 90 minutes to debug failing servers live.",
      "Product Owners assign tasks of 40–80 hours each; developers email weekly status reports instead of standing up.",
      "Sprint Backlog tasks can never be estimated in hours under Scrum."
    ],
    correct: 0,
    explanation: "Theo Slide 21: Trong <strong>Sprint Planning</strong>, cả đội phối hợp (không phải SM làm một mình!) bẻ Product Backlog items thành các tasks trong Sprint Backlog và ước lượng theo giờ: <strong>1–16 hours</strong> mỗi task. Theo Slide 22: <strong>Daily Scrum</strong> là cuộc họp đứng <strong>15 phút</strong>, <strong>Not for problem solving</strong>, trả lời 3 câu hỏi chuẩn."
  },
  {
    id: "se-q1007",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Medium",
    slideRef: "Chapter 10 • Slides 23–24",
    question: "How do the Sprint Review and Sprint Retrospective ceremonies differ according to Slides 23–24?",
    options: [
      "Sprint Review requires a formal 40-slide PowerPoint deck for internal developers only; Sprint Retrospective demos features to external customers.",
      "Sprint Review is an informal product demo open to stakeholders ('Invite the world', max 2-hour prep rule, NO slides); Sprint Retrospective is a 15–30 minute meeting after every sprint where the team reflects on process improvements (Start / Stop / Continue doing).",
      "Sprint Review happens once a year; Sprint Retrospective happens every morning for 15 minutes.",
      "They are two names for the exact same ceremony."
    ],
    correct: 1,
    explanation: "Theo Slide 23: <strong>Sprint Review</strong> trình diễn sản phẩm thực tế (demo features), quy tắc: <em>Informal, 2-hour prep time rule, No slides, Whole team participates, Invite the world</em>. Theo Slide 24: <strong>Sprint Retrospective</strong> (15–30 phút sau mỗi Sprint) do SM điều phối để cả nhóm cải tiến quy trình làm việc qua 3 mục: <strong>Start doing, Stop doing, Continue doing</strong>."
  },
  {
    id: "se-q1008",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 10 • Slide 31",
    question: "During Planning Poker (using cards 0, 1, 2, 3, 5, 8, 13, 21), Developer Linh plays '2' while Developer Minh plays '13' for User Story X, and three others play '5'. According to Slide 31, what do these numbers mean and what MUST happen next?",
    options: [
      "A '2' means 2 calendar hours; the moderator immediately records the mathematical average (6.0) to save time.",
      "The Product Owner cancels the story whenever estimates are not identical on round one.",
      "The Scrum Master overrides everyone and picks '13' as a safety buffer.",
      "Story points express relative effort (e.g., a '2' is about one-fourth as difficult as an '8'); Linh (lowest) and Minh (highest) must explain WHY they chose their scores, and the team discusses and re-estimates until reaching consensus."
    ],
    correct: 3,
    explanation: "Theo nguyên văn Slide 31: Các con số <code>0, 1, 2, 3, 5, 8, 13, 21</code> thể hiện độ khó/nỗ lực tương đối (story ước lượng <code>2</code> khó bằng khoảng <code>1/4</code> story ước lượng <code>8</code>). Khi điểm khác nhau: <strong>\"The team members with the lowest and highest estimates explain why they chose their scores -> Discuss until the team reach consensus on one number.\"</strong>"
  },
  {
    id: "se-q1009",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Hard",
    slideRef: "Chapter 10 • Slide 32",
    question: "On a Sprint Burndown Chart (Slide 32), Monday starts with 44 total hours remaining across four tasks (`8 + 16 + 8 + 12`), Tuesday drops to 39 hours, but Wednesday rises to 50 hours before burning down toward Friday. What does the upward spike on Wednesday indicate?",
    options: [
      "While working on tasks (such as coding/testing the middle tier), the team discovered hidden complexity and updated remaining effort estimates upward to reflect reality.",
      "The team completed 50 hours of work on Wednesday alone.",
      "Burndown charts plot cumulative completed hours, so an upward slope means steady progress.",
      "The chart is invalid because Scrum forbids updating remaining task hours once Monday ends."
    ],
    correct: 0,
    explanation: "Nhìn bảng số liệu thực tế trên Slide 32: Thứ Hai tổng giờ còn lại là <code>8 + 16 + 8 + 12 = 44h</code>; đến thứ Tư các dòng task cập nhật thành <code>10 + 16 + 16 + 8 = 50h</code> (task <em>Test the middle tier</em> tăng ước lượng giờ còn lại từ 8h lên 16h khi lộ thêm độ phức tạp). Burndown chart đo <strong>số giờ việc CÒN LẠI (remaining hours)</strong> nên đường đồ thị nhích lên phản ánh trung thực việc phát sinh nỗ lực cần thiết để hoàn thành Sprint!"
  },
  {
    id: "se-q1010",
    chapter: "ch10",
    lo: "CO3001",
    difficulty: "Easy",
    slideRef: "Chapter 10 • Slide 34",
    question: "Which set of engineering practices defines Extreme Programming (XP) as presented on Slide 34?",
    options: [
      "Building once per quarter, manual testing after release, and freezing requirements for 6 months.",
      "Eliminating customer involvement and replacing all automated tests with formal mathematical proofs.",
      "Building new versions several times per day, delivering increments to customers every 2 weeks, and running ALL automated tests for every build (accepting the build ONLY if tests run successfully).",
      "Assigning one solo programmer per module with zero continuous integration."
    ],
    correct: 2,
    explanation: "Theo nguyên văn Slide 34 (<em>Extreme programming</em>): (1) <em>New versions may be built several times per day</em>; (2) <em>Increments are delivered to customers every 2 weeks</em>; (3) <em>All tests must be run for every build and the build is only accepted if tests run successfully</em>."
  }
];
