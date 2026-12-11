window.SE_FLASHCARDS = [
  // ==================== CHAPTER 1: Introduction & SE Ethics (10 Cards) ====================
  {
    id: "se-fc-101",
    chapter: "ch1",
    category: "Core Concept",
    front: "What is Software, and how does 'Complex' differ from 'Complicated' in Software Engineering?",
    back: "<strong>Software</strong> = <code>Computer program(s) + associated documentation</code>.<br>- <strong>Complex:</strong> Composed of many simple parts related to one another (bản chất của phần mềm!).<br>- <strong>Complicated:</strong> Not well understood, or explained. <em>(Ch.1 - Slides 3–4)</em>"
  },
  {
    id: "se-fc-102",
    chapter: "ch1",
    category: "Specification",
    front: "Who owns and controls the product specification in Generic products vs. Customized (Bespoke) products?",
    back: "- <strong>Generic products</strong> (market-driven): <strong>The software engineering team</strong> (đơn vị phát triển).<br>- <strong>Customized products</strong> (bespoke): <strong>The customer</strong> (khách hàng đặt mua). <em>(Ch.1 - Slide 7)</em>"
  },
  {
    id: "se-fc-103",
    chapter: "ch1",
    category: "Quality & Cost",
    front: "What are the 4 essential attributes of Good Software, and how do maintenance costs compare to development costs?",
    back: "4 thuộc tính cốt lõi: <strong>Maintainability</strong>, <strong>Dependability &amp; Security</strong>, <strong>Efficiency (Performance)</strong>, và <strong>Acceptability (Usability)</strong>.<br>Chi phí: <strong><code>Costs to maintain &gt; Costs to develop</code></strong> (chi phí bảo trì lớn hơn chi phí phát triển mới). <em>(Ch.1 - Slides 8, 11, 25)</em>"
  },
  {
    id: "se-fc-104",
    chapter: "ch1",
    category: "Distinction",
    front: "How does Software Engineering differ from Computer Science and from System Engineering?",
    back: "- <strong>Computer Science:</strong> Tập trung vào lý thuyết và nền tảng (<em>theory &amp; fundamentals</em>); <strong>SE</strong> tập trung vào thực tiễn xây dựng và bàn giao phần mềm hữu ích.<br>- <strong>System Engineering:</strong> Bao trùm cả <em>hardware + software + process engineering</em>; SE là một phần trong quy trình tổng quát đó. <em>(Ch.1 - Slide 12)</em>"
  },
  {
    id: "se-fc-105",
    chapter: "ch1",
    category: "First Law",
    front: "State the First Law of Software Engineering shown on Slide 14.",
    back: "<strong>\"Software engineer is willing to learn the problem domain (problem cannot be solved without understanding it first).\"</strong><br>CNPM là cây cầu nối từ nhu cầu khách hàng sang hiện thực lập trình. <em>(Ch.1 - Slide 14)</em>"
  },
  {
    id: "se-fc-106",
    chapter: "ch1",
    category: "SWEBOK",
    front: "List the 10 Fundamental Software Engineering Activities according to IEEE SWEBOK v3.0.",
    back: "1. Software Requirements &bull; 2. Software Design &bull; 3. Software Construction &bull; 4. Software Test &bull; 5. Software Maintenance &bull; 6. Software Configuration Management &bull; 7. SE Management &bull; 8. SE Process &bull; 9. SE Tools and Methods &bull; 10. Software Quality. <em>(Ch.1 - Slide 15)</em>"
  },
  {
    id: "se-fc-107",
    chapter: "ch1",
    category: "General Issues",
    front: "What are the 3 general issues affecting most modern software, and what does Software Diversity imply?",
    back: "3 vấn đề chung: (1) <strong>Heterogeneity</strong> (hệ phân tán đa thiết bị/mạng), (2) <strong>Business and social change</strong>, (3) <strong>Security and trust</strong>.<br><strong>Hệ quả của Software Diversity:</strong> <em>No universal set of software techniques is applicable to all systems!</em> <em>(Ch.1 - Slides 16–17)</em>"
  },
  {
    id: "se-fc-108",
    chapter: "ch1",
    category: "Fundamentals",
    front: "Name the 4 fundamental Software Engineering principles that apply universally to ALL types of software systems.",
    back: "1. Use a <strong>managed and understood development process</strong>.<br>2. Consider <strong>dependability and performance</strong>.<br>3. Understand and manage the <strong>software specification and requirements</strong>.<br>4. Try to <strong>reuse software</strong> rather than writing from scratch. <em>(Ch.1 - Slide 18)</em>"
  },
  {
    id: "se-fc-109",
    chapter: "ch1",
    category: "Ethics",
    front: "List the 8 Principles (1.1–1.8) of the ACM Code of Ethics and Professional Conduct.",
    back: "<strong>1.1</strong> Contribute to society &amp; human well-being &bull; <strong>1.2</strong> Avoid harm to others &bull; <strong>1.3</strong> Be honest &amp; trustworthy &bull; <strong>1.4</strong> Be fair &amp; do not discriminate &bull; <strong>1.5</strong> Honor property rights (copyrights/patents) &bull; <strong>1.6</strong> Give proper credit for IP &bull; <strong>1.7</strong> Respect privacy &bull; <strong>1.8</strong> Honor confidentiality. <em>(Ch.1 - Slide 21)</em>"
  },
  {
    id: "se-fc-110",
    chapter: "ch1",
    category: "Green SE",
    front: "List the 8 Principles of Green Software Engineering (principles.green).",
    back: "1. <strong>Carbon</strong> (carbon efficient) &bull; 2. <strong>Electricity</strong> (energy efficient) &bull; 3. <strong>Carbon Intensity</strong> (consume cleanest electricity) &bull; 4. <strong>Embodied Carbon</strong> (hardware efficient) &bull; 5. <strong>Energy Proportionality</strong> (maximize hardware utilization efficiency) &bull; 6. <strong>Networking</strong> (reduce data &amp; distance) &bull; 7. <strong>Demand Shaping</strong> (carbon-aware apps) &bull; 8. <strong>Measurement &amp; Optimization</strong>. <em>(Ch.1 - Slide 24)</em>"
  },

  // ==================== CHAPTER 2: Software Processes & CMMI (10 Cards) ====================
  {
    id: "se-fc-201",
    chapter: "ch2",
    category: "Process Core",
    front: "What are the 4 fundamental activities common to ALL software processes, and how are they organized in Waterfall vs. Incremental?",
    back: "4 hoạt động cốt lõi: <strong>Specification</strong>, <strong>Design and implementation (Development)</strong>, <strong>Validation</strong>, và <strong>Evolution</strong>.<br>- Trong <strong>Waterfall</strong>: Tổ chức tuần tự tách biệt (<em>in sequence</em>).<br>- Trong <strong>Incremental</strong>: Tổ chức đan xen nhau (<em>inter-leaved</em>). <em>(Ch.2 - Slides 5, 22)</em>"
  },
  {
    id: "se-fc-202",
    chapter: "ch2",
    category: "Waterfall",
    front: "What is the main drawback of the Waterfall Model, and when is it still appropriate to use?",
    back: "- <strong>Nhược điểm chính:</strong> Khó tiếp nhận thay đổi sau khi tiến trình đã bắt đầu chạy (<em>difficulty of accommodating change</em>).<br>- <strong>Khi nào dùng:</strong> Dự án kỹ nghệ hệ thống lớn phát triển ở nhiều địa điểm (<em>large systems engineering projects at several sites</em>) hoặc khi yêu cầu đã hiểu rất rõ và ít biến động. <em>(Ch.2 - Slide 8)</em>"
  },
  {
    id: "se-fc-203",
    chapter: "ch2",
    category: "Incremental",
    front: "State the 3 key benefits and 2 management/architectural problems of Incremental Development.",
    back: "- <strong>3 Lợi ích:</strong> (1) Giảm chi phí thích ứng thay đổi yêu cầu; (2) Dễ nhận phản hồi khách hàng sớm; (3) Giao phần mềm hữu ích nhanh hơn.<br>- <strong>2 Vấn đề:</strong> (1) <strong>The process is not visible</strong> (thiếu tài liệu cho từng bản nhỏ); (2) <strong>System structure tends to degrade</strong> khi thêm increments liên tục (phải tốn chi phí refactoring). <em>(Ch.2 - Slides 10–11)</em>"
  },
  {
    id: "se-fc-204",
    chapter: "ch2",
    category: "Reuse / COTS",
    front: "What are the 2 major advantages and 2 inevitable disadvantages of Reuse-Oriented Software Engineering (COTS)?",
    back: "- <strong>Ưu điểm:</strong> (1) Giảm chi phí và rủi ro vì ít code từ đầu; (2) Bàn giao &amp; triển khai nhanh hơn.<br>- <strong>Nhược điểm:</strong> (1) <strong>Requirements compromises are inevitable</strong> (phải thỏa hiệp yêu cầu nên có thể không sát hết nhu cầu user); (2) <strong>Loss of control over evolution</strong> của thành phần tái sử dụng. <em>(Ch.2 - Slides 16–18)</em>"
  },
  {
    id: "se-fc-205",
    chapter: "ch2",
    category: "V & V",
    front: "Distinguish Verification vs. Validation in Barry Boehm's famous phrasing.",
    back: "- <strong>Verification:</strong> <em>\"Are we building the thing right?\"</em> (Kiểm tra hệ thống có tuân thủ đúng tài liệu đặc tả kỹ thuật Specification không).<br>- <strong>Validation:</strong> <em>\"Are we building the right thing?\"</em> (Kiểm tra hệ thống có thực sự đáp ứng đúng nhu cầu và mong đợi của khách hàng không). <em>(Ch.2 - Slide 28)</em>"
  },
  {
    id: "se-fc-206",
    chapter: "ch2",
    category: "Testing Stages",
    front: "What are the 3 main stages of testing in Chapter 2, and how does the Plan-Driven V-Model link design phases to test plans?",
    back: "3 giai đoạn: <strong>Component testing</strong> (từng phần độc lập) &rarr; <strong>System testing</strong> (toàn khối) &rarr; <strong>Acceptance testing</strong> (với dữ liệu thực khách hàng).<br><strong>V-Model:</strong> Requirements/System spec &rarr; <em>Acceptance test plan</em>; System spec/design &rarr; <em>System integration test plan</em>; System/Detailed design &rarr; <em>Sub-system integration test plan</em>. <em>(Ch.2 - Slides 29–30)</em>"
  },
  {
    id: "se-fc-207",
    chapter: "ch2",
    category: "Prototyping",
    front: "List the 4 steps and corresponding outputs of the Prototype Development Process.",
    back: "1. <strong>Establish prototype objectives</strong> &rarr; <em>Prototyping plan</em><br>2. <strong>Define prototype functionality</strong> &rarr; <em>Outline definition</em><br>3. <strong>Develop prototype</strong> &rarr; <em>Executable prototype</em><br>4. <strong>Evaluate prototype</strong> &rarr; <em>Evaluation report</em>. <em>(Ch.2 - Slide 35)</em>"
  },
  {
    id: "se-fc-208",
    chapter: "ch2",
    category: "Incremental Delivery",
    front: "How does 'Incremental Delivery' differ from 'Incremental Development', and why do highest-priority services become most reliable?",
    back: "- <em>Incremental development:</em> Phát triển lặp nội bộ bởi developer.<br>- <em>Incremental delivery:</em> Bàn giao triển khai từng phần cho <strong>end-user sử dụng thật</strong>.<br>Các dịch vụ ưu tiên cao nhất được giao ngay từ Increment đầu tiên nên được <strong>kiểm thử lặp đi lặp lại nhiều nhất (receive most testing)</strong> qua mọi chu kỳ tích hợp sau đó! <em>(Ch.2 - Slides 36–37)</em>"
  },
  {
    id: "se-fc-209",
    chapter: "ch2",
    category: "CMMI",
    front: "What are the 3 cyclic Process Improvement activities and the 5 Maturity Levels of SEI CMMI?",
    back: "Chu trình SPI: <strong>Measure &rarr; Analyze &rarr; Change</strong>.<br><strong>5 cấp CMMI:</strong><br>1. <strong>Initial</strong> (Essentially uncontrolled)<br>2. <strong>Managed</strong> (Product management procedures)<br>3. <strong>Defined</strong> (Process management procedures)<br>4. <strong>Quantitatively managed</strong> (Quality management strategies)<br>5. <strong>Optimizing</strong> (Process improvement strategies). <em>(Ch.2 - Slides 39–42)</em>"
  },
  {
    id: "se-fc-210",
    chapter: "ch2",
    category: "Documentation",
    front: "Decode the 7 standard Software Project Documentation acronyms: SVVP, SQAP, SCMP, SPMP, SRS, SDD, STD.",
    back: "- <strong>SVVP:</strong> Software Validation &amp; Verification Plan<br>- <strong>SQAP:</strong> Software Quality Assurance Plan<br>- <strong>SCMP:</strong> Software Configuration Management Plan<br>- <strong>SPMP:</strong> Software Project Management Plan<br>- <strong>SRS:</strong> Software Requirements Specifications<br>- <strong>SDD:</strong> Software Design Document<br>- <strong>STD:</strong> Software Test Document. <em>(Ch.2 - Slide 43)</em>"
  },

  // ==================== CHAPTER 3–4: Requirements Engineering (10 Cards) ====================
  {
    id: "se-fc-301",
    chapter: "ch3",
    category: "FR vs NFR",
    front: "Distinguish Functional Requirements (FR) vs. Non-Functional Requirements (NFR), and explain why NFRs can be more critical.",
    back: "- <strong>FR:</strong> Mô tả <strong>WHAT</strong> hệ thống phải làm (dịch vụ, phản ứng với input, hành vi cụ thể, điều không được làm).<br>- <strong>NFR:</strong> Mô tả <strong>HOW WELL</strong> hệ thống vận hành (ràng buộc/thuộc tính áp lên toàn hệ thống).<br>NFR có thể sống còn hơn FR vì <strong>nếu vi phạm NFR (VD quá chậm/mất an toàn), toàn bộ hệ thống trở nên vô dụng (useless)!</strong> <em>(Ch.3–4 - Slides 7–12)</em>"
  },
  {
    id: "se-fc-302",
    chapter: "ch3",
    category: "Goals vs NFR",
    front: "How does a 'User Goal' differ from a proper 'Non-Functional Requirement'? Give the Mentcare example.",
    back: "- <strong>User Goal:</strong> Ý định chung, mơ hồ của user (<em>\"The system should be easy to use by medical staff\"</em>).<br>- <strong>Measurable NFR:</strong> Cụ thể, đo lường và kiểm thử được — <strong>Concrete, Measurable, Testable</strong> (<em>\"Medical staff shall be able to use all the system functions after four hours of training\"</em>). <em>(Ch.3–4 - Slides 10–11)</em>"
  },
  {
    id: "se-fc-303",
    chapter: "ch3",
    category: "User vs System Req",
    front: "Distinguish User Requirements from System Requirements in an SRS document.",
    back: "- <strong>User requirements:</strong> Viết bằng ngôn ngữ tự nhiên + sơ đồ đơn giản để khách hàng và end-users không có nền tảng kỹ thuật hiểu được.<br>- <strong>System requirements:</strong> Mô tả chi tiết chức năng, dịch vụ và ràng buộc kỹ thuật chính xác, có thể dùng làm <strong>hợp đồng (contract)</strong> phát triển hệ thống. <em>(Ch.3–4 - Slide 27)</em>"
  },
  {
    id: "se-fc-304",
    chapter: "ch3",
    category: "RE Process",
    front: "List the 4 iterative activities in the Requirements Elicitation and Analysis loop.",
    back: "1. <strong>Requirements discovery</strong> (tương tác stakeholders khám phá yêu cầu)<br>2. <strong>Requirements classification and organization</strong> (gom thành các cụm mạch lạc)<br>3. <strong>Requirements prioritization and negotiation</strong> (xếp ưu tiên &amp; giải quyết xung đột)<br>4. <strong>Requirements specification / documentation</strong>. <em>(Ch.3–4 - Slide 21)</em>"
  },
  {
    id: "se-fc-305",
    chapter: "ch3",
    category: "Elicitation",
    front: "Compare Interviewing vs. Ethnography in Requirements Discovery.",
    back: "- <strong>Interviewing (Closed/Open/Mixed):</strong> Hỏi trực tiếp stakeholders; hiệu quả khi dùng câu hỏi gợi mở/prototype nhưng dễ bỏ sót công việc ngầm hiển nhiên.<br>- <strong>Ethnography (Observational technique):</strong> Quan sát trực tiếp cách con người làm việc thực tế; phát hiện quy trình ngầm và yếu tố xã hội/tổ chức mà người dùng không cần tự diễn đạt bằng lời. <em>(Ch.3–4 - Slides 23–24)</em>"
  },
  {
    id: "se-fc-306",
    chapter: "ch3",
    category: "Natural Language",
    front: "What are the 3 classic problems of writing system requirements in unrestricted Natural Language?",
    back: "1. <strong>Lack of clarity:</strong> Khó viết chính xác mà không làm tài liệu rối rắm khó đọc.<br>2. <strong>Requirements confusion:</strong> Nhầm lẫn, trộn chung FR và NFR.<br>3. <strong>Requirements amalgamation:</strong> Gộp chung nhiều yêu cầu khác nhau vào một câu/đoạn duy nhất. <em>(Ch.3–4 - Slide 30)</em>"
  },
  {
    id: "se-fc-307",
    chapter: "ch3",
    category: "Tabular Spec",
    front: "In the Insulin Pump Tabular Specification (Slides 32–33), when is a non-zero CompDose delivered and what is its formula?",
    back: "Chỉ tiêm khi đường huyết đang tăng (<code>r2 &gt; r1</code>) VÀ tốc độ tăng giữ nguyên hoặc tăng nhanh hơn: <strong><code>(r2 - r1) &ge; (r1 - r0)</code></strong>.<br>Công thức: <strong><code>CompDose = round((r2 - r1) / 4)</code></strong>; nếu kết quả làm tròn bằng <code>0</code> thì gán <code>CompDose = MinimumDose</code>. Các trường hợp khác <code>CompDose = 0</code>. <em>(Ch.3–4 - Slides 32–33)</em>"
  },
  {
    id: "se-fc-308",
    chapter: "ch3",
    category: "User Stories",
    front: "What is the standard Agile User Story template, and for which systems are User Stories problematic?",
    back: "Mẫu chuẩn: <code>As a &lt;type of user&gt;, I want &lt;some goal&gt; so that &lt;some reason&gt;</code>.<br>Gặp hạn chế đối với các hệ thống đòi hỏi phân tích kỹ trước khi bàn giao (<strong>critical systems</strong>) hoặc hệ thống lớn được phát triển bởi nhiều nhóm độc lập. <em>(Ch.3–4 - Slides 39–40)</em>"
  },
  {
    id: "se-fc-309",
    chapter: "ch3",
    category: "Validation",
    front: "List the 5 Requirements Validation Checks and the 3 Requirements Validation Techniques.",
    back: "<strong>5 tiêu chí kiểm tra:</strong> 1. <strong>Validity</strong> &bull; 2. <strong>Consistency</strong> &bull; 3. <strong>Completeness</strong> &bull; 4. <strong>Realism</strong> &bull; 5. <strong>Verifiability</strong>.<br><strong>3 kỹ thuật thẩm định:</strong> 1. <em>Requirements reviews</em> &bull; 2. <em>Prototyping</em> &bull; 3. <em>Test-case generation</em>. <em>(Ch.3–4 - Slides 44–45)</em>"
  },
  {
    id: "se-fc-310",
    chapter: "ch3",
    category: "Change Mgmt",
    front: "What are the 4 Requirements Management Planning decisions and the 3 stages of Requirements Change Management?",
    back: "- <strong>4 quyết định lập kế hoạch:</strong> Requirements identification, Change management process, Traceability policies, Tool support.<br>- <strong>3 bước xử lý thay đổi:</strong> (1) <em>Problem analysis &amp; change specification</em> &rarr; (2) <em>Change analysis &amp; costing</em> &rarr; (3) <em>Change implementation</em>. <em>(Ch.3–4 - Slides 50–51)</em>"
  },

  // ==================== CHAPTER 5: System Modeling with UML (10 Cards) ====================
  {
    id: "se-fc-501",
    chapter: "ch5",
    category: "Perspectives",
    front: "List the 4 System Modeling Perspectives and their primary UML diagrams.",
    back: "1. <strong>External perspective</strong> (ngữ cảnh/ranh giới) &rarr; Context diagram, Activity diagram.<br>2. <strong>Interaction perspective</strong> (tương tác) &rarr; Use case diagram, Sequence diagram.<br>3. <strong>Structural perspective</strong> (tổ chức/cấu trúc dữ liệu) &rarr; Class diagram.<br>4. <strong>Behavioral perspective</strong> (hành vi động) &rarr; Activity diagram (data), State diagram (events). <em>(Ch.5 - Slides 5, 7)</em>"
  },
  {
    id: "se-fc-502",
    chapter: "ch5",
    category: "Model Usage",
    front: "What are the 3 ways graphical models are used, and when MUST models be both correct and complete?",
    back: "1. <strong>Facilitating discussion:</strong> có thể chưa hoàn chỉnh (<em>may be incomplete</em>).<br>2. <strong>Documenting an existing system:</strong> cần chính xác (<em>accurate</em>), không bắt buộc đầy đủ mọi chi tiết.<br>3. <strong>Generating a system implementation (MDE):</strong> bắt buộc <strong>vừa đúng đắn vừa đầy đủ (both correct and complete)</strong>! <em>(Ch.5 - Slide 6)</em>"
  },
  {
    id: "se-fc-503",
    chapter: "ch5",
    category: "External View",
    front: "How does a Context Model differ from a Process Model?",
    back: "- <strong>Context model:</strong> Xác định ranh giới hệ thống (<em>system boundaries</em>) và chỉ ra có những hệ thống ngoài nào trong môi trường, nhưng <strong>không</strong> chỉ ra quy trình sử dụng.<br>- <strong>Process model</strong> (vẽ bằng UML Activity diagram): Chỉ rõ hệ thống đang phát triển được sử dụng như thế nào trong quy trình nghiệp vụ tổng thể. <em>(Ch.5 - Slides 9–12)</em>"
  },
  {
    id: "se-fc-504",
    chapter: "ch5",
    category: "Use Cases",
    front: "In Use Case Modeling, who/what can be an Actor, and what sections belong in a Tabular Use-Case Scenario?",
    back: "<strong>Actor</strong> có thể là <em>con người (user role)</em> hoặc <em>hệ thống bên ngoài khác (external system)</em>.<br>Bảng đặc tả chuẩn gồm: ID/Name, Actors, Description, Trigger, Preconditions, Postconditions, <strong>Normal Flow</strong>, <strong>Alternative Flows</strong> (nhánh hợp lệ khác) và <strong>Exceptions</strong> (xử lý lỗi/ngoại lệ). <em>(Ch.5 - Slides 15–19)</em>"
  },
  {
    id: "se-fc-505",
    chapter: "ch5",
    category: "Sequence vs Comm",
    front: "What does a UML Sequence Diagram model, and how does it differ from a Communication (Collaboration) Diagram?",
    back: "- <strong>Sequence diagram:</strong> Mô hình hóa trình tự tương tác theo <strong>trục thời gian từ trên xuống (time-ordered sequence)</strong> giữa các actors và objects qua lifelines.<br>- <strong>Communication diagram:</strong> Biểu diễn cùng thông tin nhưng nhấn mạnh vào <strong>cấu trúc liên kết mạng lưới</strong> giữa các objects (đánh số thứ tự thông điệp). <em>(Ch.5 - Slides 20, 47–48)</em>"
  },
  {
    id: "se-fc-506",
    chapter: "ch5",
    category: "Class Diagram",
    front: "Distinguish Association, Generalization, Aggregation, and Composition in UML Class Diagrams.",
    back: "- <strong>Association:</strong> Liên kết ngang kèm multiplicity (<code>1..*</code>).<br>- <strong>Generalization:</strong> Kế thừa lớp con &rarr; lớp cha (mũi tên tam giác rỗng).<br>- <strong>Aggregation:</strong> Quan hệ Whole-Part lỏng (hình thoi <strong>rỗng</strong> ở Whole; Part sống độc lập được).<br>- <strong>Composition:</strong> Quan hệ Whole-Part chặt (hình thoi <strong>đặc</strong> ở Whole; hủy Whole thì Part mất theo). <em>(Ch.5 - Slides 28–32)</em>"
  },
  {
    id: "se-fc-507",
    chapter: "ch5",
    category: "Class vs DB",
    front: "How does an OOP Class Diagram differ from a Database Entity-Relationship (ER) Diagram?",
    back: "- <strong>Class diagram:</strong> Mô hình hóa cả <strong>thuộc tính (attributes) + hành vi (operations)</strong>, kế thừa, đa hình và các lớp thực thi trên bộ nhớ.<br>- <strong>Database/ER diagram:</strong> Chỉ mô hình hóa <strong>lược đồ lưu trữ dữ liệu bền vững</strong> (bảng, cột, khóa chính PK, khóa ngoại FK). <em>(Ch.5 - Slide 33)</em>"
  },
  {
    id: "se-fc-508",
    chapter: "ch5",
    category: "Behavioral",
    front: "What are the 2 types of stimuli in Behavioral Modeling, and is a Data-Flow Diagram (DFD) part of UML?",
    back: "2 loại kích thích: (1) <strong>Data</strong> (dữ liệu đến cần xử lý &rarr; <em>Data-driven modeling</em> cho hệ thống nghiệp vụ) và (2) <strong>Events</strong> (sự kiện kích hoạt chuyển trạng thái &rarr; <em>Event-driven modeling</em> cho hệ thống real-time).<br><strong>Lưu ý:</strong> DFD <strong>KHÔNG thuộc chuẩn UML</strong> (trong UML dùng Activity Diagram thay thế). <em>(Ch.5 - Slides 35–39)</em>"
  },
  {
    id: "se-fc-509",
    chapter: "ch5",
    category: "Event-Driven",
    front: "What core assumption underlies Event-Driven Modeling with UML State Diagrams?",
    back: "Giả định rằng hệ thống có một <strong>số lượng hữu hạn các trạng thái (a finite number of states)</strong> và các sự kiện (<em>events / stimuli</em>) từ bên ngoài hoặc bên trong có thể kích hoạt sự chuyển tiếp từ trạng thái này sang trạng thái khác. <em>(Ch.5 - Slide 39)</em>"
  },
  {
    id: "se-fc-510",
    chapter: "ch5",
    category: "Superstate",
    front: "What is a 'Superstate' in a UML State Diagram (e.g., Microwave Oven Operation)?",
    back: "<strong>Superstate</strong> là một trạng thái gộp giúp đóng gói (<em>encapsulate</em>) nhiều trạng thái con bên trong: nhìn trên sơ đồ mức cao nó xuất hiện như <strong>một trạng thái đơn lẻ</strong> để ẩn độ phức tạp, và được bung chi tiết ở một sơ đồ riêng (giúp gom gọn các cung thoát chung như <code>Cancel</code> hay <code>Door open</code>). <em>(Ch.5 - Slide 41)</em>"
  },

  // ==================== CHAPTER 7: Architectural Design (10 Cards) ====================
  {
    id: "se-fc-701",
    chapter: "ch7",
    category: "Architecture Role",
    front: "Distinguish 'Architecture in the small' vs. 'Architecture in the large', and list the 3 advantages of explicit architecture.",
    back: "- <strong>In the small:</strong> Kiến trúc của từng chương trình riêng lẻ (FR nằm ở từng component).<br>- <strong>In the large:</strong> Kiến trúc hệ thống doanh nghiệp lớn gồm nhiều hệ thống con (NFR phụ thuộc kiến trúc toàn cục).<br><strong>3 lợi ích:</strong> (1) Stakeholder communication, (2) System analysis (đánh giá NFR), (3) Large-scale reuse. <em>(Ch.7 - Slides 6–7)</em>"
  },
  {
    id: "se-fc-702",
    chapter: "ch7",
    category: "NFR Trade-offs",
    front: "Why do Architectural Design Strategies for Performance and Maintainability directly conflict with each other?",
    back: "- <strong>Performance:</strong> Đòi hỏi gom các thao tác trọng yếu vào ít thành phần hạt thô (<strong>large / coarse-grain components</strong>) để giảm giao tiếp.<br>- <strong>Maintainability:</strong> Đòi hỏi chia thành nhiều thành phần hạt mịn dễ thay thế (<strong>fine-grain, replaceable components</strong>). <em>(Ch.7 - Slide 13)</em>"
  },
  {
    id: "se-fc-703",
    chapter: "ch7",
    category: "NFR Tactics",
    front: "What architectural strategies support Security, Safety, and Availability (Slide 13)?",
    back: "- <strong>Security:</strong> Dùng <strong>layered architecture</strong> đặt tài sản tối quan trọng ở các tầng sâu bên trong.<br>- <strong>Safety:</strong> Cô lập các tính năng an toàn sống còn vào một <strong>số lượng nhỏ hệ thống con</strong>.<br>- <strong>Availability:</strong> Bổ sung các <strong>thành phần dư thừa (redundant components)</strong> và cơ chế chịu lỗi (<em>fault tolerance</em>). <em>(Ch.7 - Slide 13)</em>"
  },
  {
    id: "se-fc-704",
    chapter: "ch7",
    category: "4+1 View Model",
    front: "Explain each view in Philippe Kruchten's 4+1 View Model of Software Architecture.",
    back: "1. <strong>Logical view:</strong> Các trừu tượng hóa đối tượng/lớp chính.<br>2. <strong>Process view:</strong> Các tiến trình tương tác lúc thực thi (<em>at run-time</em>).<br>3. <strong>Development view:</strong> Cách phân rã phần mềm thành modules để code.<br>4. <strong>Physical view:</strong> Phần cứng và phân bổ phần mềm lên các bộ xử lý.<br>+1. <strong>Scenarios:</strong> Các ca sử dụng gắn kết 4 góc nhìn. <em>(Ch.7 - Slide 17)</em>"
  },
  {
    id: "se-fc-705",
    chapter: "ch7",
    category: "4+1 UML Mapping",
    front: "Map Kruchten's 4+1 Views to exact UML Diagrams according to Slide 18.",
    back: "- <strong>Logical view:</strong> Class diagram, Communication diagram, Sequence diagram.<br>- <strong>Process view:</strong> Activity diagram.<br>- <strong>Development view:</strong> Component diagram, Package diagram.<br>- <strong>Physical view:</strong> Deployment diagram.<br>- <strong>Scenarios (+1):</strong> Use-case. <em>(Ch.7 - Slide 18)</em>"
  },
  {
    id: "se-fc-706",
    chapter: "ch7",
    category: "MVC & Layered",
    front: "When should you use the MVC Pattern vs. the Layered Architecture Pattern, and what are their downsides?",
    back: "- <strong>MVC:</strong> Dùng khi có nhiều cách hiển thị/tương tác trên cùng dữ liệu. <em>Nhược:</em> Thừa code/phức tạp nếu dữ liệu &amp; tương tác đơn giản.<br>- <strong>Layered:</strong> Dùng khi xây tầng mới trên hệ cũ, chia nhiều team hoặc cần <em>multi-level security</em>. <em>Nhược:</em> Khó giữ ranh giới tầng sạch tuyệt đối &amp; giảm hiệu năng khi đi qua nhiều tầng. <em>(Ch.7 - Slides 21–24)</em>"
  },
  {
    id: "se-fc-707",
    chapter: "ch7",
    category: "Repository & C-S",
    front: "Compare the Repository Pattern and the Client–Server Pattern (use cases and main vulnerability).",
    back: "- <strong>Repository:</strong> Mọi components trao đổi dữ liệu gián tiếp qua một kho trung tâm (dùng cho IDE, dữ liệu lớn lưu dài hạn).<br>- <strong>Client–Server:</strong> Hệ thống chia thành các servers cung cấp dịch vụ riêng cho clients qua mạng.<br><strong>Điểm yếu chung:</strong> Kho trung tâm (Repository) hoặc từng Server riêng lẻ đều là <strong>Single Point of Failure (SPOF)</strong>! <em>(Ch.7 - Slides 25–29)</em>"
  },
  {
    id: "se-fc-708",
    chapter: "ch7",
    category: "Pipe & Filter",
    front: "When is the Pipe and Filter Pattern used, and what are its main disadvantages?",
    back: "- <strong>Khi nào dùng:</strong> Ứng dụng xử lý dữ liệu theo từng chặng biến đổi (batch/transaction data processing như xử lý hóa đơn).<br>- <strong>Nhược điểm:</strong> Phải thống nhất định dạng truyền dữ liệu chung, tốn chi phí <strong>parse &amp; unparse</strong> ở mỗi filter, và <strong>không phù hợp cho hệ thống tương tác giao diện người dùng (interactive GUI)!</strong> <em>(Ch.7 - Slides 30–31)</em>"
  },
  {
    id: "se-fc-709",
    chapter: "ch7",
    category: "Microservices",
    front: "Contrast Monolithic vs. Microservices Architecture across Database, Fault Isolation, Testing, and Scalability.",
    back: "- <strong>Monolithic:</strong> 1 codebase + 1 shared DB; dễ code/test/deploy ban đầu nhưng khó scale từng phần và <strong>1 bug nhỏ có thể đánh sập toàn hệ thống</strong>.<br>- <strong>Microservices:</strong> Codebase &amp; DB riêng cho từng service, gọi qua APIs; rất dễ scale độc lập và <strong>cô lập lỗi trong phạm vi 1 service</strong>, nhưng phát triển/deploy/kiểm thử tích hợp phức tạp và tốn kém hơn. <em>(Ch.7 - Slide 36)</em>"
  },
  {
    id: "se-fc-710",
    chapter: "ch7",
    category: "Compiler Arch",
    front: "List the 6 components of a Compiler, and explain when a Compiler uses Pipe-and-Filter vs. Repository architecture.",
    back: "6 thành phần: <em>Lexical analyzer, Syntax analyzer, Semantic analyzer, Code generator, Symbol table, Syntax tree</em>.<br>- <strong>Pipe-and-Filter:</strong> Biên dịch hàng loạt không tương tác (batch compiler).<br>- <strong>Repository:</strong> Trình biên dịch tích hợp trong <strong>IDE</strong> (Editor, Pretty-printer, Analyzer cùng thao tác tương tác trên AST &amp; Symbol table chung). <em>(Ch.7 - Slides 48–49)</em>"
  },

  // ==================== CHAPTER 8: Implementation, Refactoring & Inspection (10 Cards) ====================
  {
    id: "se-fc-801",
    chapter: "ch8",
    category: "Golden Rule",
    front: "What is the formula for Implementation, the Golden Rule (Slide 4), and the 6-step Code Implementation sequence?",
    back: "- <code>Implementation = Unit Implementation + Integration</code>.<br>- <strong>Golden Rule:</strong> Requirements satisfy <em>Customers</em> &bull; Design against <em>requirements only</em> &bull; Implement against <em>design only</em> &bull; Test against <em>design and requirements</em>.<br>- <strong>6 bước:</strong> Plan &rarr; <strong>Self-inspect design</strong> &rarr; Type code &rarr; <strong>Self-inspect code</strong> &rarr; Compile &rarr; Test. <em>(Ch.8 - Slides 3–6)</em>"
  },
  {
    id: "se-fc-802",
    chapter: "ch8",
    category: "Encapsulation",
    front: "What does 'Think Globally, Program Locally' advise regarding class attributes and `protected` visibility?",
    back: "Giữ mọi thành phần <strong>cục bộ nhất và vô hình nhất có thể (as local and as invisible as possible)</strong>: đặt attributes là <code>private</code> và truy cập qua getters/setters khi cần. Tránh đặt attributes là <code>protected</code> vì nó cho phép các lớp con can thiệp trực tiếp dữ liệu lớp cha, gây giòn gãy khi bảo trì. <em>(Ch.8 - Slide 8)</em>"
  },
  {
    id: "se-fc-803",
    chapter: "ch8",
    category: "Standards",
    front: "State the Chapter 8 rules for Exception Handling (Cay Horstmann) and Attribute Documentation.",
    back: "- <strong>Exceptions:</strong> Chỉ bắt ngoại lệ mình biết cách xử lý; không dùng exception thay cho kiểm thử. <em>Cay Horstmann:</em> \"Nếu phải chọn giữa ném ngoại lệ và tiếp tục tính toán, hãy tiếp tục nếu có thể.\"<br>- <strong>Attribute Docs:</strong> Ghi rõ mục đích và mọi <strong>bất biến định lượng (quantitative invariants)</strong>, VD <code>1 &lt; _age &lt; 130</code>. <em>(Ch.8 - Slides 9, 13)</em>"
  },
  {
    id: "se-fc-804",
    chapter: "ch8",
    category: "Refactoring",
    front: "What are Code Smells, and what are the definition and 3 mandatory properties of Code Refactoring?",
    back: "- <strong>Code smells:</strong> Dấu hiệu vi phạm nguyên lý thiết kế làm giảm chất lượng mã (<strong>không phải bugs/errors</strong>, nhưng làm tăng nguy cơ sinh lỗi về sau).<br>- <strong>Refactoring:</strong> Đổi cấu trúc nội bộ mà <strong>không làm thay đổi hành vi bên ngoài</strong>. 3 tính chất: (1) <em>Preserve correctness</em>, (2) <em>One step at a time</em>, (3) <em>Frequent testing</em>. <em>(Ch.8 - Slides 17, 24)</em>"
  },
  {
    id: "se-fc-805",
    chapter: "ch8",
    category: "Code Smells",
    front: "Distinguish 'Divergent Change' vs. 'Feature Envy' and their corresponding refactorings.",
    back: "- <strong>Divergent Change:</strong> Một lớp thường xuyên bị sửa theo nhiều cách vì <strong>nhiều lý do khác nhau</strong> (vi phạm SRP) &rarr; Refactor bằng <strong>Extract Class</strong>.<br>- <strong>Feature Envy:</strong> Một hàm trong module A giao tiếp với dữ liệu/hàm của module B nhiều hơn chính module A &rarr; Refactor bằng <strong>Move Method/Function</strong> sang B. <em>(Ch.8 - Slides 30–31)</em>"
  },
  {
    id: "se-fc-806",
    chapter: "ch8",
    category: "Code Smells",
    front: "Distinguish 'Data Clumps' vs. 'Primitive Obsession' and how to refactor each.",
    back: "- <strong>Data Clumps:</strong> Các chùm biến dữ liệu rời rạc luôn đi kèm nhau ở khắp nơi (VD <code>low, high</code>) &rarr; Refactor bằng <strong>Introduce Parameter Object</strong> hoặc <strong>Preserve Whole Object</strong>.<br>- <strong>Primitive Obsession:</strong> Lạm dụng kiểu nguyên thủy/mảng (<code>int, String, String[]</code>) thay cho đối tượng miền nghiệp vụ &rarr; Tạo <strong>Domain Class</strong> (VD lớp <code>Address</code>). <em>(Ch.8 - Slides 32–35)</em>"
  },
  {
    id: "se-fc-807",
    chapter: "ch8",
    category: "Code Smells",
    front: "Which refactorings resolve Duplicated Code, Long Method, and Long Parameter List?",
    back: "- <strong>Duplicated Code (vi phạm DRY):</strong> <em>Pull Up Method</em> (đưa lên lớp cha) hoặc <em>Substitute Algorithm</em>.<br>- <strong>Long Method:</strong> <em>Extract Method</em> (đặt tên hàm mới theo <strong>\"what\"</strong> nó làm, không phải \"how\").<br>- <strong>Long Parameter List:</strong> <em>Introduce Parameter Object</em>. <em>(Ch.8 - Slides 25–29)</em>"
  },
  {
    id: "se-fc-808",
    chapter: "ch8",
    category: "Inspection",
    front: "Why do we need Software Inspection when we already have Automated Testing?",
    back: "1. Nhiều tạo tác <strong>không thể chạy test được</strong> (SRS, SDD, Pseudocode, User Manual).<br>2. Inspection phát hiện trực tiếp <strong>code smells</strong> và vi phạm chuẩn code.<br>3. Nhìn thấy bức tranh toàn cảnh (<em>complete picture</em>) thay vì chỉ kiểm tra điểm (<em>spot check</em>) như testing, nên bắt các loại lỗi khác hẳn testing! <em>(Ch.8 - Slides 36–40)</em>"
  },
  {
    id: "se-fc-809",
    chapter: "ch8",
    category: "Empirical Data",
    front: "According to Slide 38's empirical study, which defect types are caught better by Inspection vs. by Testing?",
    back: "- <strong>Inspection vượt trội ở lỗi tĩnh &amp; nhánh điều kiện:</strong> <em>Uninitialized variables</em> (4 vs 1), <em>Incorrectly formulated branch conditions</em> (13 vs 2), và <em>Missing branches</em> (10 vs 4).<br>- <strong>Testing vượt trội ở lỗi hành vi động runtime:</strong> <em>Illegal behavior, e.g., division by zero</em> (49 vs 20). <em>(Ch.8 - Slide 38)</em>"
  },
  {
    id: "se-fc-810",
    chapter: "ch8",
    category: "Checklist",
    front: "What are the 5 levels of the Code Inspection Checklist in Slides 42–46?",
    back: "1. <strong>Classes Overall (C1–C8)</strong> (tên, abstract/final, liên kết SDD, visibility)<br>2. <strong>Attributes (A1–A7)</strong> (cần thiết, private, naming, khởi tạo)<br>3. <strong>Constructors (CO1–CO5)</strong> (tái sử dụng constructor, khởi tạo đủ biến, gọi super)<br>4. <strong>Method Headers (MH1–MH11)</strong> (pre/post-conditions, invariants)<br>5. <strong>Method Bodies (MB1–MB11)</strong> (khớp thiết kế, dừng vòng lặp, xử lý tham số lỗi). <em>(Ch.8 - Slides 42–46)</em>"
  },

  // ==================== CHAPTER 9: Software Quality & Testing (10 Cards) ====================
  {
    id: "se-fc-901",
    chapter: "ch9",
    category: "Quality Core",
    front: "Distinguish 'Conformance to requirements' vs. 'Fitness for use', and explain the Airbus A400M quality lesson.",
    back: "- <strong>Conformance to requirements:</strong> Quy trình &amp; sản phẩm khớp đặc tả văn bản.<br>- <strong>Fitness for use:</strong> Sản phẩm dùng tốt đúng mục đích thực tế.<br>- <strong>Airbus A400M (2015):</strong> Máy bay không có lỗi kết cấu thân vỏ, nhưng rơi do lỗi ở <strong>quy trình lắp ráp cuối và quy trình kiểm thử trước khi bay</strong> (<em>Process quality failure</em>!). <em>(Ch.9 - Slides 5–7)</em>"
  },
  {
    id: "se-fc-902",
    chapter: "ch9",
    category: "Testing Goals",
    front: "State Dijkstra's Testing Principle and compare Validation Testing vs. Defect Testing.",
    back: "- <strong>Dijkstra:</strong> Kiểm thử chỉ chứng minh <strong>sự hiện diện của lỗi (presence of errors)</strong>, KHÔNG BAO GIỜ chứng minh sự vắng mặt hoàn toàn của lỗi!<br>- <strong>Validation testing:</strong> Chứng minh phần mềm đáp ứng yêu cầu với ca sử dụng thông thường.<br>- <strong>Defect testing:</strong> Cố tình làm lộ các hành vi sai lệch/lỗi bằng dữ liệu bất thường. <em>(Ch.9 - Slides 12–13)</em>"
  },
  {
    id: "se-fc-903",
    chapter: "ch9",
    category: "Psychology",
    front: "Summarize Glenford Myers' (1979) Psychology of Testing.",
    back: "1. <em>\"A program is its programmer's baby!\"</em> &rarr; Nên để <strong>tester độc lập</strong> có chuyên môn cao và <em>\"diabolical mind\"</em> kiểm thử.<br>2. <em>\"Testing is the process of executing a program with the <strong>intention of finding errors</strong>.\"</em> Nếu đặt mục tiêu chứng minh không có lỗi, tiềm thức sẽ chỉ chọn các test cases an toàn! <em>(Ch.9 - Slides 15–16)</em>"
  },
  {
    id: "se-fc-904",
    chapter: "ch9",
    category: "Testing Stages",
    front: "Compare the primary focus of Unit Testing, Component Testing, and System Testing during Development Testing.",
    back: "- <strong>Unit testing:</strong> Kiểm thử chức năng từng hàm/phương thức/lớp cô lập.<br>- <strong>Component testing:</strong> Tích hợp nhiều units &rarr; tập trung kiểm thử <strong>giao diện thành phần (component interfaces)</strong>.<br>- <strong>System testing:</strong> Tích hợp toàn hệ thống &rarr; tập trung kiểm thử <strong>tương tác giữa các components (component interactions)</strong> và <em>emergent behavior</em>. <em>(Ch.9 - Slides 20, 27)</em>"
  },
  {
    id: "se-fc-905",
    chapter: "ch9",
    category: "Black-Box",
    front: "Explain Equivalence Partitioning (EP) and Boundary Value Analysis (BVA) in Black-Box Testing.",
    back: "- <strong>EP:</strong> Chia miền đầu vào/ra thành các phân vùng tương đương (Valid &amp; Invalid) mà chương trình xử lý giống nhau; chọn giá trị đại diện mỗi vùng.<br>- <strong>BVA:</strong> Tập trung test ngay tại ranh giới các phân vùng nơi dễ sai nhất: với <code>[min, max]</code> ta test <code>min-1, min, min+1</code> và <code>max-1, max, max+1</code>. <em>(Ch.9 - Slides 22–23)</em>"
  },
  {
    id: "se-fc-906",
    chapter: "ch9",
    category: "White-Box",
    front: "Compare Statement Coverage, Branch Coverage, and Path Coverage in White-Box Testing.",
    back: "- <strong>Statement coverage:</strong> Mọi dòng lệnh được chạy &ge; 1 lần (yếu nhất — dễ sót nhánh <code>false</code> của lệnh <code>if</code> thiếu <code>else</code>).<br>- <strong>Branch coverage:</strong> Mọi kết quả <code>True</code> và <code>False</code> của mọi điều kiện rẽ nhánh được chạy &ge; 1 lần.<br>- <strong>Path coverage:</strong> Mọi tổ hợp đường đi từ đầu đến cuối hàm được chạy (mạnh nhất: Path &rArr; Branch &rArr; Statement). <em>(Ch.9 - Slide 24)</em>"
  },
  {
    id: "se-fc-907",
    chapter: "ch9",
    category: "Regression",
    front: "What is Regression Testing and why should it be automated (e.g., with JUnit)?",
    back: "<strong>Regression testing</strong> là chạy lại toàn bộ bộ kiểm thử hiện có mỗi khi mã nguồn thay đổi (<code>P &rarr; P' &rarr; P''</code>) để chắc chắn thay đổi mới <strong>không làm hỏng phần code cũ vốn đang chạy đúng</strong>. Tự động hóa giúp chạy nhanh, lặp lại nhất quán trước mỗi lần commit với chi phí thấp. <em>(Ch.9 - Slides 25–26, 46)</em>"
  },
  {
    id: "se-fc-908",
    chapter: "ch9",
    category: "Security",
    front: "Classify Security Threats across Network, Host, and Application layers according to Slide 40.",
    back: "- <strong>Network threats:</strong> <em>Spoofed packets</em>, DoS, đứt/nghe lén kết nối.<br>- <strong>Host threats:</strong> <em>Buffer overflows, illicit paths</em>.<br>- <strong>Application threats:</strong> <em>SQL injection, Cross-Site Scripting (XSS), input tampering</em>. <em>(Ch.9 - Slide 40)</em>"
  },
  {
    id: "se-fc-909",
    chapter: "ch9",
    category: "UAT",
    front: "State the 3 major objectives and 6 process stages of User Acceptance Testing (UAT).",
    back: "<strong>3 mục tiêu:</strong> (1) Xác nhận đạt acceptance criteria; (2) Phát hiện &amp; xử lý sai khác; (3) Đánh giá sẵn sàng <em>cut-over to live operations</em> (luôn là black-box với kịch bản đời thực).<br><strong>6 bước:</strong> Define criteria &rarr; Plan &rarr; Derive tests &rarr; Run tests &rarr; <strong>Negotiate test results</strong> &rarr; Reject/accept system. <em>(Ch.9 - Slides 49, 58–59)</em>"
  },
  {
    id: "se-fc-910",
    chapter: "ch9",
    category: "Test Plan",
    front: "What 6 elements must a Test Plan state (Slide 53), and what 4 test categories appear in the ATM Test Plan (Slide 57)?",
    back: "<strong>6 mục Test Plan:</strong> Test object, Test objectives, Customized testing process, Testing methods &amp; techniques, Required infrastructure, Success/failure criteria.<br><strong>4 hạng mục ATM Test Plan:</strong> Unit test (&ge;15 assertions), System/Use-case test (&ge;25 test cases), Usability test (&ge;2 test cases), Performance test (100 &amp; 1000 txns). <em>(Ch.9 - Slides 53, 57)</em>"
  },

  // ==================== CHAPTER 10: Agile Software Development & Scrum (10 Cards) ====================
  {
    id: "se-fc-1001",
    chapter: "ch10",
    category: "Manifesto",
    front: "Recite the 4 Core Values of the Agile Manifesto in exact order.",
    back: "1. <strong>Individuals and interactions</strong> over <em>processes and tools</em><br>2. <strong>Working software</strong> over <em>comprehensive documentation</em><br>3. <strong>Customer collaboration</strong> over <em>contract negotiation</em><br>4. <strong>Responding to change</strong> over <em>following a plan</em>. <em>(Ch.10 - Slide 7)</em>"
  },
  {
    id: "se-fc-1002",
    chapter: "ch10",
    category: "Agile Docs",
    front: "Does Agile Value 2 mean 'never write documentation'? State the Agile Documentation Rule from Slide 9.",
    back: "<strong>KHÔNG!</strong> Code không phải phương tiện tốt để truyền đạt cấu trúc tổng thể và lý do thiết kế — nhóm vẫn cần một <em>short rationale and structure document</em> luôn giữ đồng bộ. Tài liệu lỗi thời là <em>lời nói dối</em>.<br><strong>Rule:</strong> <em>\"Produce no document unless need is immediate and significant.\"</em> <em>(Ch.10 - Slide 9)</em>"
  },
  {
    id: "se-fc-1003",
    chapter: "ch10",
    category: "Agile Planning",
    front: "What contract model and rolling-wave planning strategy do Agile Values 3 and 4 recommend?",
    back: "- <strong>Hợp đồng tốt nhất:</strong> Quy định cách đội phát triển và khách hàng hợp tác cùng nhau (thanh toán khi từng gói bàn giao pass acceptance tests), thay vì khóa cứng scope/schedule từ đầu.<br>- <strong>Chiến lược lập kế hoạch:</strong> Chi tiết cho <em>vài tuần tới</em>, phác thảo rất thô cho <em>vài tháng tới</em>, và cực kỳ sơ lược cho <em>sau một năm</em>. <em>(Ch.10 - Slides 11–12)</em>"
  },
  {
    id: "se-fc-1004",
    chapter: "ch10",
    category: "Scrum Structure",
    front: "List the 3 Roles, 4 Ceremonies, and 3 Artifacts of the Scrum Framework.",
    back: "- <strong>3 Roles:</strong> Product Owner, Scrum Master, The Team.<br>- <strong>4 Ceremonies:</strong> Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.<br>- <strong>3 Artifacts:</strong> Product Backlog, Sprint Backlog, Burndown Charts. <em>(Ch.10 - Slide 15)</em>"
  },
  {
    id: "se-fc-1005",
    chapter: "ch10",
    category: "Scrum Roles",
    front: "Contrast the responsibilities of the Product Owner vs. the Scrum Master.",
    back: "- <strong>Product Owner:</strong> Định nghĩa features, quyết định ngày/nội dung release, <strong>chịu trách nhiệm lợi nhuận (ROI)</strong>, xếp ưu tiên Product Backlog theo giá trị thị trường, <strong>accept/reject kết quả</strong>.<br>- <strong>Scrum Master:</strong> Đảm bảo thực hành đúng Scrum, <strong>gỡ bỏ trở ngại (removes impediments)</strong>, thúc đẩy hợp tác và <strong>bảo vệ team khỏi can thiệp bên ngoài</strong>. <em>(Ch.10 - Slides 17–18)</em>"
  },
  {
    id: "se-fc-1006",
    chapter: "ch10",
    category: "Scrum Team",
    front: "What are the 5 defining characteristics of a Scrum Development Team (Slide 19)?",
    back: "1. Quy mô chuẩn <strong>5–9 người</strong>.<br>2. <strong>Cross-functional</strong> (đủ lập trình viên, tester, UX...).<br>3. Làm việc <strong>full-time</strong> (trừ ngoại lệ đặc biệt như DBA).<br>4. <strong>Self-organizing</strong> (tự tổ chức, không phân cấp chức danh).<br>5. Thành viên <strong>chỉ được thay đổi giữa các Sprints</strong>. <em>(Ch.10 - Slide 19)</em>"
  },
  {
    id: "se-fc-1007",
    chapter: "ch10",
    category: "Ceremonies",
    front: "What are the rules for Sprint Planning task estimation and for the Daily Scrum?",
    back: "- <strong>Sprint Planning:</strong> Cả đội cùng chọn mục từ Product Backlog, tách thành các tasks trong Sprint Backlog và ước lượng theo giờ — <strong>mỗi task từ 1 đến 16 giờ</strong>.<br>- <strong>Daily Scrum:</strong> Họp đứng <strong>15 phút</strong> hàng ngày, <strong>KHÔNG ngồi giải quyết vấn đề kỹ thuật tại chỗ</strong>, trả lời đúng 3 câu hỏi (Hôm qua làm gì? Hôm nay làm gì? Có gì cản đường không?). <em>(Ch.10 - Slides 21–22)</em>"
  },
  {
    id: "se-fc-1008",
    chapter: "ch10",
    category: "Review vs Retro",
    front: "Distinguish Sprint Review vs. Sprint Retrospective in purpose, rules, and audience.",
    back: "- <strong>Sprint Review:</strong> Demo <strong>SẢN PHẨM</strong> đã hoàn thành cho PO, khách hàng &amp; stakeholders (<em>\"Invite the world\"</em>, informal, chuẩn bị tối đa 2 giờ, <strong>không dùng slides</strong>).<br>- <strong>Sprint Retrospective:</strong> Họp nội bộ (15–30 phút ngay sau Review) nhìn lại <strong>QUY TRÌNH làm việc</strong> theo 3 mục: <strong>Start doing / Stop doing / Continue doing</strong>. <em>(Ch.10 - Slides 23–24)</em>"
  },
  {
    id: "se-fc-1009",
    chapter: "ch10",
    category: "Planning Poker",
    front: "What card sequence is used in Planning Poker (Slide 31), and how does the team resolve differing estimates?",
    back: "Dãy số chuẩn trên Slide 31: <strong><code>0, 1, 2, 3, 5, 8, 13, 21</code></strong> (story 2 điểm khó bằng ~1/4 story 8 điểm).<br><strong>Cách chốt điểm:</strong> Mọi người đọc điểm cùng lúc &rarr; <strong>Người cho điểm THẤP NHẤT và người cho điểm CAO NHẤT giải thích lý do</strong> &rarr; Thảo luận và ước lượng lại cho tới khi cả nhóm <strong>đạt đồng thuận (consensus)</strong>. <em>(Ch.10 - Slide 31)</em>"
  },
  {
    id: "se-fc-1010",
    chapter: "ch10",
    category: "Burndown & XP",
    front: "What does a Sprint Burndown Chart track, and what are the 3 defining practices of Extreme Programming (XP)?",
    back: "- <strong>Burndown Chart:</strong> Biểu diễn tổng số giờ công việc còn lại (<em>remaining hours</em>) theo từng ngày trong Sprint (có thể tạm nhích tăng nếu phát hiện task lớn hơn dự tính).<br>- <strong>Extreme Programming (XP):</strong> (1) Build phiên bản mới <strong>nhiều lần mỗi ngày</strong>; (2) Giao increments <strong>mỗi 2 tuần</strong>; (3) <strong>Chạy toàn bộ automated tests cho mọi bản build</strong> (chỉ nhận build khi 100% tests pass). <em>(Ch.10 - Slides 32, 34)</em>"
  }
];
