window.SA_MCQ = [
  // ==================== CHAPTER 1 (12 Questions) ====================
  {
    id: "q101",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 12",
    question: "According to Robert C. Martin in Clean Architecture, what is the primary goal of software architecture?",
    options: [
      "To maximize runtime execution speed and hardware utilization across distributed servers.",
      "To minimize the human resources required to build and maintain the required system.",
      "To enforce the use of modern frameworks and database management systems early in the project.",
      "To eliminate all trade-offs by selecting a single standardized architectural pattern."
    ],
    correct: 1,
    explanation: "Theo Slide 12 (Robert C. Martin): <em>\"The goal of software architecture is to minimize the human resources required to build and maintain the required system.\"</em> Chất lượng thiết kế được đo bằng nỗ lực (effort) đáp ứng nhu cầu khách hàng luôn giữ ở mức thấp suốt vòng đời hệ thống."
  },
  {
    id: "q102",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 13",
    question: "Which author or organization defines software architecture as 'the structure or structures of the system, which comprise software elements, the externally visible properties of those elements, and the relationships among them'?",
    options: [
      "Martin Fowler",
      "ANSI/IEEE Std 1471-2000",
      "SEI (Software Engineering Institute)",
      "Garlan and Shaw"
    ],
    correct: 2,
    explanation: "Cụm từ khóa đặc trưng <em>'structure or structures... software elements, the externally visible properties of those elements, and the relationships among them'</em> là định nghĩa kinh điển của <strong>SEI - Software Engineering Institute</strong> (Slide 13). Fowler nhấn mạnh 'shared understanding'; IEEE 1471 nhấn mạnh 'environment & evolution'; Garlan & Shaw nhấn mạnh 'beyond algorithms and data structures'."
  },
  {
    id: "q103",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slides 14–18",
    question: "Mark Richards and Neal Ford define software architecture through four dimensions. Suppose an architect states: 'Whenever possible, teams should leverage asynchronous messaging between services to increase performance.' Which dimension does this statement represent?",
    options: [
      "Architecture decision",
      "Design principle",
      "Architecture characteristic",
      "System structure"
    ],
    correct: 1,
    explanation: "Đây chính là ví dụ nguyên văn trên Slide 18 cho <strong>Design principle</strong>! Design principle là một hướng dẫn khuyến nghị (<em>guideline: 'Whenever possible...'</em>), khác với <strong>Architecture decision</strong> (Slide 17) là quy tắc/ràng buộc cứng bắt buộc (<em>'Only the business and services layer can access the persistence layer'</em>)."
  },
  {
    id: "q104",
    chapter: "ch1",
    lo: "L.O.3.2",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 21",
    question: "What are the First Law and Second Law of Software Architecture, respectively?",
    options: [
      "First Law: Form follows function; Second Law: High cohesion implies low coupling.",
      "First Law: Source code dependencies must point inward; Second Law: Favor composition over inheritance.",
      "First Law: Everything in software architecture is a trade-off; Second Law: WHY is more important than HOW.",
      "First Law: Keep architectures simple; Second Law: Structure is orthogonal to process."
    ],
    correct: 2,
    explanation: "Theo Slide 21 (Richards & Ford): <strong>First Law:</strong> <em>Everything in software architecture is a trade-off</em>. <strong>Second Law:</strong> <em>WHY is more important than HOW</em>."
  },
  {
    id: "q105",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 20",
    question: "Which of the following is explicitly listed among the 8 core expectations of a software architect?",
    options: [
      "Take exclusive ownership of critical-path framework code so developers only write UI code.",
      "Understand and navigate organizational politics while possessing strong interpersonal skills.",
      "Master deep expertise in a single programming language rather than broad exposure to many technologies.",
      "Isolate architectural decision-making from business domain stakeholders to remain technically objective."
    ],
    correct: 1,
    explanation: "Theo Slide 20, 8 kỳ vọng gồm: (1) Make architecture decisions, (2) Continually analyze architecture, (3) Keep current with latest trends, (4) Ensure compliance, (5) Diverse exposure & experience, (6) Business domain knowledge, (7) Possess interpersonal skills, và (8) <strong>Understand and navigate politics</strong>. Các phương án A, C, D đều đi ngược lại bài giảng."
  },
  {
    id: "q106",
    chapter: "ch1",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slides 24–26",
    question: "In Robert C. Martin's Clean Architecture concentric circles diagram, which statement accurately describes THE DEPENDENCY RULE?",
    options: [
      "Source code dependencies must follow the runtime flow of control from inner circles to outer circles.",
      "Outer circles represent high-level policies, while inner circles represent low-level concrete mechanisms.",
      "Source code dependencies must point only inward, and nothing in an inner circle can mention the name of anything declared in an outer circle.",
      "An architecture must strictly have exactly four concentric circles to preserve separation of concerns."
    ],
    correct: 2,
    explanation: "Theo Slides 25–26: <strong>The Dependency Rule</strong> quy định mọi phụ thuộc mã nguồn chỉ được trỏ <strong>vào trong (inward)</strong> về phía các chính sách cấp cao (policies). Vòng trong tuyệt đối không được biết hay nhắc tên bất kỳ lớp/hàm/định dạng dữ liệu nào của vòng ngoài. Slide 26 cũng khẳng định không bắt buộc chỉ có đúng 4 vòng tròn."
  },
  {
    id: "q107",
    chapter: "ch1",
    lo: "L.O.1.1",
    difficulty: "Hard",
    slideRef: "Chapter 1 • Slide 27",
    question: "In Clean Architecture, the flow of control begins in the Controller, moves through the Use Case Interactor, and finishes executing in the Presenter. How does the Use Case call the Presenter without violating the Dependency Rule?",
    options: [
      "The Use Case directly imports the Presenter class from the Interface Adapters layer.",
      "The Use Case defines an Output Port interface inside the Use Cases circle, and the Presenter in the outer circle implements that interface.",
      "The Database layer acts as an intermediary message bus between the Use Case and the Presenter.",
      "Clean Architecture allows an exception for Presenters to be referenced directly by Entities."
    ],
    correct: 1,
    explanation: "Theo Slide 24 & 27 (Crossing Boundaries): Ta dùng <strong>Dependency Inversion Principle (DIP)</strong>. <code>Use Case Interactor</code> gọi qua interface <code>Use Case Output Port</code> nằm ngay trong vòng tròn Use Cases; <code>Presenter</code> ở vòng ngoài kế thừa/thực thi interface đó nên mũi tên phụ thuộc mã nguồn hướng ngược chiều luồng điều khiển để trỏ vào trong!"
  },
  {
    id: "q108",
    chapter: "ch1",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 28",
    question: "When passing data across a boundary in Clean Architecture (for instance, from a Gateway or Controller to a Use Case), what form should the data take?",
    options: [
      "Database row objects or ORM Entity instances mapped directly to tables for maximum efficiency.",
      "Framework-specific HTTP request/response objects so no conversion is required.",
      "Isolated, simple data structures formatted in whatever way is most convenient for the outer circle.",
      "Isolated, simple data structures (such as DTOs or basic structs) in the form most convenient for the inner circle."
    ],
    correct: 3,
    explanation: "Theo Slide 28: Dữ liệu đi qua ranh giới phải là các cấu trúc dữ liệu đơn giản, cô lập (<em>isolated, simple data structures</em>) và <strong>luôn ở định dạng thuận tiện nhất cho vòng trong (most convenient for the inner circle)</strong>."
  },
  {
    id: "q109",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 23",
    question: "Which of the following is NOT one of the five system characteristics achieved by Clean Architecture's separation of concerns (Martin 2017)?",
    options: [
      "Independent of frameworks",
      "Independent of the UI and database",
      "Testable without external servers",
      "Tightly coupled to a specific cloud deployment vendor for performance"
    ],
    correct: 3,
    explanation: "5 đặc tính trên Slide 23 gồm: (1) Independent of frameworks, (2) Testable, (3) Independent of the UI, (4) Independent of the database, (5) Independent of any external agency. Phụ thuộc chặt vào nhà cung cấp bên ngoài đi ngược hoàn toàn với mục (5)."
  },
  {
    id: "q110",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slides 30–31",
    question: "Which statement best reflects the course slides regarding the intersection of Software Architecture with DevOps and Software Development Processes?",
    options: [
      "Software architecture structure is completely determined by whether the team uses Waterfall or Scrum.",
      "Software architecture is mostly orthogonal to the software development process, though process impacts how architects work.",
      "Architectures from the 1990s assumed architects had full automated control over operations.",
      "Microservices separated operational concerns completely out of architectural consideration."
    ],
    correct: 1,
    explanation: "Theo Slide 31: <em>'Software architecture is mostly orthogonal to the software development process'</em> (cách xây phần mềm ít ảnh hưởng đến cấu trúc kiến trúc, nhưng ảnh hưởng đến cách làm việc của architect như trong Agile). Còn Slide 30 nêu rõ kiến trúc thập niên 1990–2000 giả định architect KHÔNG kiểm soát được operations, còn Microservices kết hợp chặt operational concerns với kiến trúc nhờ DevOps."
  },
  {
    id: "q111",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Easy",
    slideRef: "Chapter 1 • Slide 16",
    question: "How do 'architecture characteristics' relate to the business functionality of a system?",
    options: [
      "They are identical to functional user stories and domain use cases.",
      "They define the success criteria of a system and are generally orthogonal to the functionality of the system.",
      "They only describe low-level coding conventions such as variable naming.",
      "They apply exclusively to user interface styling."
    ],
    correct: 1,
    explanation: "Theo Slide 16: <em>'The architecture characteristics define the success criteria of a system, which is generally orthogonal to the functionality of the system.'</em>"
  },
  {
    id: "q112",
    chapter: "ch1",
    lo: "L.O.1",
    difficulty: "Medium",
    slideRef: "Chapter 1 • Slide 24",
    question: "In the Clean Architecture diagram, where do Controllers, Presenters, and Gateways reside?",
    options: [
      "Enterprise Business Rules (Entities)",
      "Application Business Rules (Use Cases)",
      "Interface Adapters",
      "Frameworks and Drivers"
    ],
    correct: 2,
    explanation: "Theo sơ đồ trên Slide 24: Vòng trong cùng là <em>Entities</em> &rarr; vòng 2 là <em>Use Cases</em> &rarr; vòng 3 (màu xanh lá) là <strong>Interface Adapters</strong> chứa <code>Controllers</code>, <code>Presenters</code>, <code>Gateways</code> &rarr; vòng ngoài cùng (màu xanh dương) là <em>Frameworks &amp; Drivers</em> chứa <code>Web, UI, DB, Devices, External Interfaces</code>."
  },

  // ==================== CHAPTER 2 (13 Questions) ====================
  {
    id: "q201",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Easy",
    slideRef: "Chapter 2.1 • Slide 4",
    question: "As an active corollary to Conway's Law, which statement is the most accurate definition of the Single Responsibility Principle (SRP)?",
    options: [
      "Every method in a class should contain no more than ten lines of code and perform a single loop.",
      "A module should be responsible to one, and only one, actor.",
      "A class should never have more than one public method.",
      "A component should only depend on concrete utility classes within the same package."
    ],
    correct: 1,
    explanation: "Theo Slide 4 (Chapter 2.1): SRP phát biểu rằng <em>'each software module has one, and only one, reason to change'</em>, được định nghĩa chính xác là: <strong>'A module should be responsible to one, and only one, actor.'</strong>"
  },
  {
    id: "q202",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.1 • Slides 5–9",
    question: "In the `Employee` SRP case study (`calculatePay` for CFO, `reportHours` for COO, `save` for CTO), after refactoring the behaviors into `PayCalculator`, `HourReporter`, and `EmployeeSaver`, developers complain they must instantiate and track three classes. What structural pattern solves this dilemma?",
    options: [
      "Strategy Pattern",
      "Abstract Factory Pattern",
      "Facade Pattern",
      "Observer Pattern"
    ],
    correct: 2,
    explanation: "Theo Slides 8–9 (Chapter 2.1): Nhược điểm phải quản lý 3 lớp được giải quyết bằng <strong>Facade Pattern</strong> (<code>EmployeeFacade</code> cung cấp giao diện đơn giản hóa và ủy quyền lệnh gọi xuống 3 lớp xử lý độc lập)."
  },
  {
    id: "q203",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.1 • Slide 13",
    question: "According to Robert C. Martin, the Single Responsibility Principle reappears in different forms at higher levels. What does SRP become at the component level and at the architectural level?",
    options: [
      "Component level: Strategy Pattern; Architectural level: Layered Isolation.",
      "Component level: Common Closure Principle; Architectural level: Axis of Change creating Architectural Boundaries.",
      "Component level: Interface Segregation; Architectural level: Service Mesh.",
      "Component level: Liskov Substitution; Architectural level: Bounded Context."
    ],
    correct: 1,
    explanation: "Theo Slide 13 (Chapter 2.1): Ở cấp độ components, SRP trở thành <strong>Common Closure Principle (CCP)</strong>; ở cấp độ kiến trúc, nó trở thành <strong>Axis of Change</strong> chịu trách nhiệm tạo ra các <strong>Architectural Boundaries</strong>."
  },
  {
    id: "q204",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.1 • Slides 24–25",
    question: "In the Financial Report architectural OCP case study, we want the `FinancialReportInteractor` to be protected from changes in `ScreenPresenter`, `PrintPresenter`, `FinancialReportController`, and `FinancialDatabase`. How must the component dependencies be arranged?",
    options: [
      "The Interactor must directly import and depend on all Presenters, Controllers, and the Database.",
      "All dependencies must be bidirectional between the Interactor and the lower-level components.",
      "Controller, Presenters, and Database must all depend inward toward the Interactor (if A is protected from B, B must depend on A).",
      "The Database must depend on the Views, while the Interactor depends on the Database."
    ],
    correct: 2,
    explanation: "Theo Slides 24–25 (Chapter 2.1): <em>'If component A should be protected from changes in component B, then component B should depend on component A.'</em> Do đó `Interactor` không phụ thuộc ai cả; `Controller`, `Database` và các `Presenters` đều có mũi tên phụ thuộc hướng về `Interactor`."
  },
  {
    id: "q205",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Easy",
    slideRef: "Chapter 2.1 • Slides 28–30",
    question: "An e-commerce checkout workflow remains stable, but new payment methods (Credit Card, Bank Transfer, E-Wallet, QR Pay) are frequently added. Which behavioral design pattern best satisfies the Open-Closed Principle (OCP) here?",
    options: [
      "Facade Pattern",
      "Singleton Pattern",
      "Strategy Pattern",
      "Adapter-less Inheritance"
    ],
    correct: 2,
    explanation: "Theo Slides 28–32 (Chapter 2.1): <strong>Strategy Pattern</strong> đóng gói một họ các thuật toán/phương thức thanh toán vào các lớp riêng cùng thực thi một interface chung, cho phép mở rộng thêm phương thức mới mà không cần sửa đổi lớp workflow hiện có."
  },
  {
    id: "q206",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slides 6–7",
    question: "Consider the following Java code:\n`Rectangle r = new Square(); r.setWidth(5); r.setHeight(10);`\n`r.calculateArea()` returns `100` instead of `50`. Which SOLID principle is violated and why?",
    options: [
      "SRP, because `Rectangle` calculates area instead of delegating to `AreaFacade`.",
      "LSP, because `Square` does not maintain the behavioral invariant of `Rectangle` where width and height are independently mutable.",
      "ISP, because `Rectangle` has both `setWidth` and `setHeight` in the same class.",
      "DIP, because `Square` is a volatile abstract interface."
    ],
    correct: 1,
    explanation: "Theo Slides 6–7 (Chapter 2.2): Đây là ví dụ kinh điển vi phạm <strong>Liskov Substitution Principle (LSP)</strong>. `Rectangle` cho phép thay đổi `width` và `height` độc lập, trong khi `Square` buộc hai cạnh thay đổi cùng nhau khiến kết quả chương trình bị sai khi thay thế `Square` vào chỗ `Rectangle`."
  },
  {
    id: "q207",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slide 9",
    question: "What is the typical architectural consequence of violating the Liskov Substitution Principle (LSP) across services or components?",
    options: [
      "The database automatically switches from BASE to ACID transactions.",
      "The system's architecture becomes polluted with a significant amount of extra conditional mechanisms to handle non-conforming subtypes.",
      "Compilation time improves because fewer interfaces are needed.",
      "Afferent coupling of all modules drops to zero."
    ],
    correct: 1,
    explanation: "Theo Slide 9 (Chapter 2.2): <em>'A simple violation of substitutability can cause a system's architecture to be polluted with a significant amount of extra mechanisms'</em> (phải thêm các nhánh if/switch xử lý ngoại lệ cho từng thành phần không tuân thủ hợp đồng chung)."
  },
  {
    id: "q208",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slides 12–16",
    question: "Three clients (`User1`, `User2`, `User3`) each use only `op1()`, `op2()`, and `op3()` respectively on a concrete `OPS` class in Java. Why does a change to `op2()` force `User1` to be recompiled and redeployed, whereas this issue is less severe in Python or Ruby?",
    options: [
      "Java lacks garbage collection, while Python and Ruby compile directly to machine code.",
      "Statically typed languages like Java require explicit `import` declarations that create source code dependencies, whereas dynamically typed languages infer types at runtime.",
      "Python and Ruby enforce the Facade pattern automatically at compile time.",
      "ISP only applies to procedural languages and never applies to architecture."
    ],
    correct: 1,
    explanation: "Theo Slide 16 (Chapter 2.2 - ISP and language): Các ngôn ngữ kiểu tĩnh như Java bắt buộc khai báo kiểu và `import`, tạo ra phụ thuộc mã nguồn cứng buộc phải recompile & redeploy. Ngôn ngữ kiểu động như Ruby/Python suy diễn lúc runtime nên không có khai báo kiểu tạo phụ thuộc source code."
  },
  {
    id: "q209",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Easy",
    slideRef: "Chapter 2.2 • Slide 19",
    question: "An interface `OfficeDevice` defines `print()`, `scan()`, and `fax()`. A basic `Printer` class implements `OfficeDevice` and leaves `scan()` and `fax()` empty or throwing `UnsupportedOperationException`. How should this design be refactored?",
    options: [
      "Merge `Printer`, `Scanner`, and `MultiFunctionPrinter` into a single `DeviceManager` class.",
      "Segregate `OfficeDevice` into smaller role interfaces (`Printable`, `Scannable`, `Faxable`) so each device only implements what it actually supports (ISP).",
      "Make `MultiFunctionPrinter` inherit from `Printer` and `Scanner` using concrete method overrides.",
      "Keep `OfficeDevice` unchanged and add boolean flags `canScan` and `canFax`."
    ],
    correct: 1,
    explanation: "Theo Slide 18–19 (Chapter 2.2): Thiết kế vi phạm <strong>ISP</strong> (và kéo theo nguy cơ vi phạm LSP khi ném exception). Cách sửa đúng chuẩn là tách thành các interfaces nhỏ, chuyên biệt (`Printable`, `Scannable`, `Faxable`) để mỗi thiết bị chỉ implement đúng khả năng nó có."
  },
  {
    id: "q210",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slides 24–26",
    question: "When high-level module `HL1` calls function `F()` in mid-level module `ML1` through an interface `I` owned by `HL1`, what happens to the source code dependency compared to the runtime flow of control?",
    options: [
      "Both the source code dependency and the flow of control point from `HL1` to `ML1`.",
      "Both the source code dependency and the flow of control point from `ML1` to `HL1`.",
      "At runtime `HL1` calls `ML1` (flow of control goes downward), while `ML1`'s source code dependency on interface `I` points upward in the opposite direction.",
      "The interface `I` blocks runtime execution and replaces it with asynchronous reflection."
    ],
    correct: 2,
    explanation: "Theo Slides 24–25 (Chapter 2.2): Lúc runtime interface không tồn tại, `HL1` gọi thẳng `F()` trong `ML1` (luồng điều khiển đi từ `HL1 -> ML1`). Nhưng phụ thuộc mã nguồn giữa `ML1` và interface `I` trỏ theo chiều ngược lại (`ML1 -> I`) — đó chính là bản chất của <strong>Dependency Inversion</strong>!"
  },
  {
    id: "q211",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slide 28",
    question: "Which of the following is NOT one of the four coding practices recommended by the Dependency Inversion Principle (DIP) regarding volatile concrete classes?",
    options: [
      "Don't refer to volatile concrete classes; refer to abstract interfaces instead.",
      "Don't derive from volatile concrete classes.",
      "Always override concrete functions directly to reuse their source code dependencies.",
      "Never mention the name of anything concrete and volatile."
    ],
    correct: 2,
    explanation: "Theo Slide 28 (Chapter 2.2), quy tắc thứ 3 của DIP là: <strong>'Don't override concrete functions'</strong> (vì hàm cụ thể thường kéo theo phụ thuộc mã nguồn; muốn quản lý phụ thuộc bạn phải biến hàm thành abstract và tạo nhiều implementations). Phương án C viết ngược hoàn toàn quy tắc này!"
  },
  {
    id: "q212",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Hard",
    slideRef: "Chapter 2.2 • Slides 29–32",
    question: "In the DIP Abstract Factory diagram, an architectural boundary (red curved line) separates `Application`, `Service` (interface), and `ServiceFactory` (interface) from `ServiceFactoryImpl` and `ConcreteImpl`. How do source code dependencies cross this boundary?",
    options: [
      "All source code dependencies cross the curved boundary pointing in the same direction: toward the abstract side.",
      "All source code dependencies cross the curved boundary pointing toward the concrete side so objects can be instantiated.",
      "`ServiceFactory` depends on `ServiceFactoryImpl`, while `ConcreteImpl` depends on `Service`.",
      "No dependencies of any kind cross the curved boundary."
    ],
    correct: 0,
    explanation: "Theo Slides 30 & 32 (Chapter 2.2): Đường cong màu đỏ chia phần Abstract và phần Concrete. <strong>Tất cả phụ thuộc mã nguồn cắt qua đường cong đó đều trỏ theo CÙNG MỘT CHIỀU hướng về phía Abstract</strong> (`ServiceFactoryImpl --|> ServiceFactory` và `ConcreteImpl --|> Service`)."
  },
  {
    id: "q213",
    chapter: "ch2",
    lo: "L.O.1.1",
    difficulty: "Medium",
    slideRef: "Chapter 2.2 • Slide 17",
    question: "System `S` uses Framework `F`, and builders of `F` coupled it to a heavy Database `D` containing extra features that neither `F` nor `S` uses. A bug or modification in one of `D`'s unused features forces redeployment of `F` and `S`. Which principle's architectural violation does this illustrate?",
    options: [
      "Liskov Substitution Principle (LSP)",
      "Interface Segregation Principle (ISP)",
      "Pipeline Filter Principle",
      "Temporal Cohesion Principle"
    ],
    correct: 1,
    explanation: "Theo Slide 17 (Chapter 2.2 - ISP and architecture, Figure 10.3): Phụ thuộc vào các module mang theo 'hành lý thừa' (<em>baggage you don't need</em>) là vi phạm <strong>ISP</strong> ở cấp độ kiến trúc!"
  },

  // ==================== CHAPTER 3 (12 Questions) ====================
  {
    id: "q301",
    chapter: "ch3",
    lo: "L.O.3.2",
    difficulty: "Easy",
    slideRef: "Chapter 3 • Slides 6–8",
    question: "In the Knowledge Triangle, how should a software architect's knowledge profile differ from that of a developer?",
    options: [
      "An architect must maximize technical depth in every framework used by the company.",
      "Developers focus on technical breadth, whereas architects focus exclusively on technical depth.",
      "Developers focus on technical depth ('stuff you know'), whereas architects focus on expanding technical breadth ('stuff you know' + 'stuff you know you don't know').",
      "Architects should eliminate 'stuff you know you don't know' by avoiding unfamiliar technologies."
    ],
    correct: 2,
    explanation: "Theo Slides 7–8 (Chapter 3): Developer tập trung duy trì <strong>Technical Depth</strong>, còn Architect phải mở rộng <strong>Technical Breadth</strong> (hy sinh bớt độ sâu ở nhiều mảng) để biết nhiều giải pháp khả thi và đánh giá trade-offs chính xác."
  },
  {
    id: "q302",
    chapter: "ch3",
    lo: "L.O.3.2",
    difficulty: "Medium",
    slideRef: "Chapter 3 • Slides 10–13",
    question: "In the item auction system (`Bid Producer` sending bids to `Bid Capture`, `Bid Tracking`, and `Bid Analytics`), suppose a new `Bid History` service is added AND it requires the current `asking price` in its message, while no other service should receive that field. Which messaging design is superior for this requirement and why?",
    options: [
      "Publish-Subscribe Topic, because topics natively support heterogeneous per-consumer contracts.",
      "Point-to-Point Queues, because each consumer can have its own specific contract without impacting other consumers.",
      "Publish-Subscribe Topic, because `Bid Producer` knows exactly who consumes each message.",
      "Shared Monolithic Database polling, because messaging never supports custom schemas."
    ],
    correct: 1,
    explanation: "Theo Slides 11–13 (Kịch bản S3): <strong>Topic</strong> chỉ hỗ trợ <em>homogeneous contracts</em> (mọi consumer phải nhận chung 1 định dạng dữ liệu). Ngược lại, <strong>Point-to-Point Queues</strong> cho phép mỗi consumer có <strong>contract riêng biệt</strong> cho dữ liệu nó cần và hỗ trợ giám sát/scale từng queue độc lập (S4), dù đánh đổi bằng coupling cao hơn ở Producer."
  },
  {
    id: "q303",
    chapter: "ch3",
    lo: "L.O.1",
    difficulty: "Medium",
    slideRef: "Chapter 3 • Slide 16",
    question: "How can a software architect remain hands-on with production code while avoiding 'the bottleneck trap'?",
    options: [
      "Take personal ownership of the core framework and critical-path code so junior developers don't break it.",
      "Stop writing any code at work and only practice coding at home on weekends.",
      "Delegate critical-path and framework code to the development team, and code a piece of business functionality one to three iterations down the road.",
      "Rewrite the development team's commits after every sprint without code reviews."
    ],
    correct: 2,
    explanation: "Theo Slide 16 (Chapter 3): Để tránh <strong>Bottleneck Trap</strong>, Architect phải ủy quyền critical path và framework code cho dev team làm chủ, đồng thời trực tiếp code một phần chức năng nghiệp vụ cho <strong>1 đến 3 iterations tiếp theo</strong> (kèm viết POCs, giải quyết technical debt, sửa bug, làm automation tools - Slide 17)."
  },
  {
    id: "q304",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Medium",
    slideRef: "Chapter 3 • Slides 21–22",
    question: "Which ordering correctly ranks cohesion types from STRONGEST (most desirable) to WEAKEST (least desirable)?",
    options: [
      "Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental",
      "Functional > Logical > Temporal > Procedural > Communicational > Sequential > Coincidental",
      "Sequential > Functional > Procedural > Communicational > Logical > Temporal > Coincidental",
      "Coincidental > Logical > Temporal > Procedural > Communicational > Sequential > Functional"
    ],
    correct: 0,
    explanation: "Theo đúng thứ tự trên Slides 21–22 (Chapter 3): <strong>Functional</strong> (tốt nhất) &rarr; <strong>Sequential</strong> &rarr; <strong>Communicational</strong> &rarr; <strong>Procedural</strong> &rarr; <strong>Temporal</strong> &rarr; <strong>Logical</strong> &rarr; <strong>Coincidental</strong> (tệ nhất)."
  },
  {
    id: "q305",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Easy",
    slideRef: "Chapter 3 • Slide 22",
    question: "A system has an `ApplicationStartup` module that initializes the logger, warms up the currency cache, checks license expiration, and opens a UI splash screen simply because all these tasks must run at boot time. What type of cohesion does this module exhibit?",
    options: [
      "Functional cohesion",
      "Sequential cohesion",
      "Temporal cohesion",
      "Logical cohesion"
    ],
    correct: 2,
    explanation: "Theo Slide 22 (Chapter 3): Khi các tác vụ không liên quan về chức năng được gom chung vào một nơi chỉ vì chúng cần chạy ở cùng một thời điểm (ví dụ khởi tạo lúc <em>system startup</em>), đó chính là <strong>Temporal cohesion</strong>!"
  },
  {
    id: "q306",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Easy",
    slideRef: "Chapter 3 • Slide 22",
    question: "Java's ubiquitous `StringUtils` class—containing dozens of otherwise unrelated static methods that all happen to operate on `String`—is a textbook example of which cohesion type?",
    options: [
      "Communicational cohesion",
      "Logical cohesion",
      "Coincidental cohesion",
      "Functional cohesion"
    ],
    correct: 1,
    explanation: "Theo Slide 22 (Chapter 3): `StringUtils` là ví dụ điển hình được trích nguyên văn cho <strong>Logical cohesion</strong> (liên quan về mặt phân loại logic là xử lý chuỗi, nhưng các hàm bên trong hoàn toàn độc lập về chức năng)."
  },
  {
    id: "q307",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Hard",
    slideRef: "Chapter 3 • Slides 23–24",
    question: "A class has 5 methods (`m1`..`m5`) and 3 attributes (`a1`, `a2`, `a3`). Suppose:\n• `m1` accesses `{a1, a2}`\n• `m2` accesses `{a1}`\n• `m3` accesses `{a2}`\n• `m4` accesses `{a3}`\n• `m5` accesses `{a3}`\nWhat are the values of `LCOM1` and `LCOM2` (Chidamber & Kemerer, 1991) for this class?",
    options: [
      "LCOM1 = 6, LCOM2 = 2",
      "LCOM1 = 7, LCOM2 = 4",
      "LCOM1 = 3, LCOM2 = 0",
      "LCOM1 = 10, LCOM2 = 7"
    ],
    correct: 1,
    explanation: "Với <code>M = 5</code> methods, tổng số cặp phương thức là <code>NP = \C(5, 2) = 10</code> cặp. Ta đếm số cặp <code>Q</code> có dùng chung thuộc tính:<br>• `(m1, m2)` chung `a1`<br>• `(m1, m3)` chung `a2`<br>• `(m4, m5)` chung `a3`<br>(Lưu ý `m2` chỉ dùng `a1` và `m3` chỉ dùng `a2` nên không chung thuộc tính!).<br>Vậy <code>Q = 3 \&rArr; P = NP - Q = 10 - 3 = 7</code>.<br>&bull; <code>\LCOM1 = P = 7</code>.<br>&bull; <code>\LCOM2 = P - Q = 7 - 3 = 4</code> (vì <code>P \&ge; Q</code>)."
  },
  {
    id: "q308",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Hard",
    slideRef: "Chapter 3 • Slides 23–24",
    question: "A class has 4 methods (`m1`..`m4`) where:\n• `m1` accesses `{a1}`\n• `m2` accesses `{a1, a2}`\n• `m3` accesses `{a1, a2}`\n• `m4` accesses `{a2}`\nWhat are `LCOM1` and `LCOM2`?",
    options: [
      "LCOM1 = 1, LCOM2 = 0",
      "LCOM1 = 1, LCOM2 = -4",
      "LCOM1 = 5, LCOM2 = 4",
      "LCOM1 = 0, LCOM2 = 0"
    ],
    correct: 0,
    explanation: "Tổng số cặp <code>NP = \C(4, 2) = 6</code>. Các cặp dùng chung thuộc tính (<code>Q</code>): `(m1, m2)` chung `a1`, `(m1, m3)` chung `a1`, `(m2, m3)` chung `a1, a2`, `(m2, m4)` chung `a2`, `(m3, m4)` chung `a2` &rarr; có tới <code>Q = 5</code> cặp dùng chung! Chỉ có duy nhất 1 cặp `(m1, m4)` không chung thuộc tính (<code>P = 1</code>).<br>&bull; <code>\LCOM1 = P = 1</code>.<br>&bull; Vì <code>P < Q</code> (<code>1 < 5</code>), theo công thức Slide 23 thì <strong><code>\LCOM2 = 0</code></strong> (không bao giờ âm!)."
  },
  {
    id: "q309",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Hard",
    slideRef: "Chapter 3 • Slide 24",
    question: "In Class `C4` (4 methods `m1`..`m4`), `m1` and `m2` both access `{a1, a2}`, `m3` accesses `{a3}`, and `m4` accesses `{a4}`. Additionally, `m2` invokes `m3()`, and `m4` invokes `m3()`. What are `LCOM1(C4)` and `LCOM2(C4)`?",
    options: [
      "LCOM1 = 3, LCOM2 = 0",
      "LCOM1 = 4, LCOM2 = 2",
      "LCOM1 = 5, LCOM2 = 4",
      "LCOM1 = 6, LCOM2 = 6"
    ],
    correct: 2,
    explanation: "Đây chính là ví dụ `class C4` trên Slide 24 (Chapter 3)! Công thức LCOM1 & LCOM2 của Chidamber & Kemerer chỉ xét việc dùng chung thuộc tính trực tiếp, <strong>không tính các mũi tên gọi hàm `m2 -> m3` và `m4 -> m3`</strong>. Chỉ có duy nhất 1 cặp `(m1, m2)` dùng chung `{a1, a2}` nên <code>Q = 1, P = 6 - 1 = 5 \&rArr; \LCOM1 = 5, \LCOM2 = 5 - 1 = 4</code>."
  },
  {
    id: "q310",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Medium",
    slideRef: "Chapter 3 • Slides 27–28",
    question: "Component `OrderEngine` is depended upon by 2 upstream components (`WebUI` and `MobileAPI`) and makes outgoing calls to 6 downstream components (`Inventory`, `Pricing`, `Tax`, `Fraud`, `Payment`, `Email`). What are `Ca`, `Ce`, and the Instability `I` of `OrderEngine`?",
    options: [
      "Ca = 6, Ce = 2, I = 0.25",
      "Ca = 2, Ce = 6, I = 0.75",
      "Ca = 2, Ce = 6, I = 0.33",
      "Ca = 8, Ce = 6, I = 0.75"
    ],
    correct: 1,
    explanation: "Theo Slides 27–28 (Chapter 3):<br>&bull; Afferent coupling (<code>C<sub>a</sub></code>, incoming) = 2.<br>&bull; Efferent coupling (<code>C<sub>e</sub></code>, outgoing) = 6.<br>&bull; Instability <code>I = \(C<sub>e</sub>) / (C<sub>e</sub> + C<sub>a</sub>) = \(6) / (6 + 2) = \(6) / (8) = 0.75</code>."
  },
  {
    id: "q311",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Medium",
    slideRef: "Chapter 3 • Slides 27, 29",
    question: "According to the modularity guidelines in Chapter 3, which statement about Efferent Coupling (`Ce`) and Instability (`I`) is TRUE?",
    options: [
      "`Ce > 20` indicates high stability, and components should aim for medium instability around `I = 0.5`.",
      "`Ce` should be between 0 and 20 (`Ce > 20` indicates instability), and preferred Instability `I` values are `[0, 0.3]` or `[0.7, 1]` while medium-stability components should be avoided.",
      "Components with `I` close to 0 have many outgoing dependencies and almost no incoming dependencies.",
      "`Ca` must always be kept below 5, otherwise the component becomes too volatile."
    ],
    correct: 1,
    explanation: "Theo Slides 27 & 29 (Chapter 3): <code>C<sub>e</sub></code> khuyến nghị từ `0..20` (<code>C<sub>e</sub> > 20</code> gây mất ổn định, khó bảo trì); <code>C<sub>a</sub></code> khuyến nghị `0..500`. Giá trị Instability <code>I</code> ưa thích nằm trong khoảng `0 đến 0.3` (rất ổn định) hoặc `0.7 đến 1` (rất dễ thay đổi); <strong>cần tránh các component có độ ổn định trung bình (0.3 đến 0.7)</strong>."
  },
  {
    id: "q312",
    chapter: "ch3",
    lo: "L.O.1.2",
    difficulty: "Easy",
    slideRef: "Chapter 3 • Slide 21",
    question: "Module `OrderNotification` first inserts an order record into the database and then generates a confirmation email using that exact same order data. Which type of cohesion best describes this?",
    options: [
      "Communicational cohesion",
      "Temporal cohesion",
      "Logical cohesion",
      "Coincidental cohesion"
    ],
    correct: 0,
    explanation: "Đây là ví dụ nguyên văn trên Slide 21 (Chapter 3) cho <strong>Communicational cohesion</strong>: <em>'For example, add a record to the database and generate an email based on that information.'</em>"
  },

  // ==================== CHAPTER 4 (12 Questions) ====================
  {
    id: "q401",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Easy",
    slideRef: "Chapter 4 • Slide 4",
    question: "Which of the following sets represents the THREE criteria that define an Architecture Characteristic?",
    options: [
      "Written in UML, measured in lines of code, and approved by database administrators.",
      "Specifies a non-domain design consideration, influences some structural aspect of the design, and is critical or important to application success.",
      "Implements a domain use case, avoids all trade-offs, and maximizes overall number of '-ilities'.",
      "Runs exclusively on cloud infrastructure, uses REST APIs, and enforces ACID transactions."
    ],
    correct: 1,
    explanation: "Theo Slide 4 (Chapter 4), một đặc tính kiến trúc phải thỏa mãn đủ 3 tiêu chí: (1) <em>Specifies a non-domain design consideration (explicit)</em>, (2) <em>Influences some structural aspect of the design (implicit)</em>, và (3) <em>Is critical or important to application success</em>."
  },
  {
    id: "q402",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slides 5–7",
    question: "Using Richards & Ford's classification of architectural characteristics, how are `Availability`, `Localization`, and `Privacy` categorized respectively?",
    options: [
      "Operational, Structural, Cross-cutting",
      "Structural, Operational, Cross-cutting",
      "Cross-cutting, Structural, Operational",
      "Operational, Cross-cutting, Structural"
    ],
    correct: 0,
    explanation: "Đối chiếu các bảng trên Slides 5, 6, 7 (Chapter 4): `Availability` thuộc nhóm <strong>Operational</strong> (Slide 5); `Localization` thuộc nhóm <strong>Structural</strong> (Slide 6); `Privacy` thuộc nhóm <strong>Cross-cutting</strong> (Slide 7)."
  },
  {
    id: "q403",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slides 10, 12, 13, 14",
    question: "According to the ISO quality model definitions in Chapter 4, which sub-characteristic is INCORRECTLY paired with its parent quality characteristic?",
    options: [
      "Security -> Nonrepudiation and Accountability",
      "Compatibility -> Coexistence and Interoperability",
      "Reliability -> Maturity, Availability, Fault tolerance, and Recoverability",
      "Portability -> Modularity, Reusability, and Analyzability"
    ],
    correct: 3,
    explanation: "Theo Slides 14–15 (Chapter 4): `Modularity`, `Reusability`, `Analyzability` (cùng `Modifiability`, `Testability`) thuộc về <strong>Maintainability</strong>! Còn <strong>Portability</strong> chỉ gồm 3 đặc tính con là: `Adaptability`, `Installability`, và `Replaceability`."
  },
  {
    id: "q404",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Easy",
    slideRef: "Chapter 4 • Slide 16",
    question: "When prioritizing Quality Attribute Scenarios using two variables (Low / Medium / High), who ranks 'how important it is for success' and who ranks 'how difficult it is to achieve'?",
    options: [
      "Project Manager ranks both variables.",
      "Customer/BA ranks importance for success; Architect ranks difficulty to achieve.",
      "Architect ranks importance for success; QA Tester ranks difficulty to achieve.",
      "Developers rank importance for success; Operations team ranks difficulty to achieve."
    ],
    correct: 1,
    explanation: "Theo Slide 16 (Chapter 4): Mức độ quan trọng với sự thành công do <strong>Customer / BA</strong> xếp hạng; mức độ khó khăn kỹ thuật để đạt được do <strong>Architect</strong> xếp hạng."
  },
  {
    id: "q405",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slide 21",
    question: "A business stakeholder tells the architect: 'Our company is planning aggressive mergers and acquisitions over the next two years.' Which set of architecture characteristics does this domain concern translate to?",
    options: [
      "Simplicity and feasibility",
      "Interoperability, scalability, adaptability, and extensibility",
      "Learnability and user error protection only",
      "Low cost and single monolithic database"
    ],
    correct: 1,
    explanation: "Theo bảng dịch chuẩn trên Slide 21 (Chapter 4):<br>• <strong>Mergers and acquisitions</strong> &rarr; <em>Interoperability, scalability, adaptability, extensibility</em>.<br>• Time to market &rarr; <em>Agility, testability, deployability</em>.<br>• Time and budget &rarr; <em>Simplicity, feasibility</em>."
  },
  {
    id: "q406",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Easy",
    slideRef: "Chapter 4 • Slide 27",
    question: "On the Architecture Characteristics Worksheet, the composite characteristic `agility` decomposes into which three characteristics?",
    options: [
      "Performance, scalability, and elasticity",
      "Maintainability, testability, and deployability",
      "Confidentiality, integrity, and authenticity",
      "Availability, fault tolerance, and recoverability"
    ],
    correct: 1,
    explanation: "Theo Slide 27 (Architecture Characteristics Worksheet):<br>• <strong>agility</strong> &rarr; <code>maintainability, testability, deployability</code>.<br>• <strong>reliability</strong> &rarr; <code>availability, testability, data integrity, data consistency, fault tolerance</code>."
  },
  {
    id: "q407",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slide 22",
    question: "A university with 1,000 students opens course registration for a 10-hour window. Why would designing for a steady load of 100 students/hour fail in practice, and what source of architectural characteristics does this illustrate?",
    options: [
      "Explicit legal requirements; students are legally forbidden from registering early.",
      "Inherent/implicit domain knowledge; understanding student habits reveals all 1,000 students may attempt to register in the first or last 10 minutes.",
      "Entity trap anti-pattern; course tables cannot exceed 100 rows.",
      "Static coupling; Java packages cannot handle 100 requests per hour."
    ],
    correct: 1,
    explanation: "Theo Slide 22 (Chapter 4): Đây là ví dụ chứng minh tầm quan trọng của <strong>inherent domain knowledge</strong> (hiểu biết ngầm về hành vi miền nghiệp vụ): sinh viên thường dồn vào đăng ký ở những phút chót/phút đầu, đòi hỏi hệ thống phải chịu được tải đột biến (<em>elasticity / peak scalability</em>)."
  },
  {
    id: "q408",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Easy",
    slideRef: "Chapter 4 • Slide 29",
    question: "What is the key difference between a 'Module' and a 'Component'?",
    options: [
      "A module is a runtime process communicating via REST, while a component is a static source file.",
      "A module is a collection of related code (unit of implementation), while a component is a runtime entity (unit of deployment, such as a library or service).",
      "Modules only exist in distributed systems, while components only exist in monoliths.",
      "There is zero difference; the two terms are strictly interchangeable in all views."
    ],
    correct: 1,
    explanation: "Theo Slide 29 (Chapter 4): <strong>Module</strong> là tập hợp code liên quan (<em>unit of implementation</em>), còn <strong>Component</strong> là thực thể lúc chạy (<em>runtime entity; unit of deployment</em> như library hoặc service)."
  },
  {
    id: "q409",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slides 36–37",
    question: "An architect reads the requirements for a helpdesk system and immediately designs three components: `CustomerManager`, `TicketManager`, and `ExpertManager`. What anti-pattern has the architect fallen into, and what is its consequence?",
    options: [
      "Architecture Sinkhole; requests bypass the database entirely.",
      "Entity Trap; it is merely a component-relational mapping to a database, creating bloated components that become dumping grounds for unrelated functionality.",
      "Bottleneck Trap; the components are too fine-grained to compile.",
      "Publish-Subscribe Trap; all managers share a homogeneous topic contract."
    ],
    correct: 1,
    explanation: "Theo Slides 36–37 (Chapter 4): Đây chính là <strong>Entity trap anti-pattern</strong>! Tạo các lớp `*Manager` bám theo từng entity thực chất chỉ là ánh xạ ORM xuống DB, dẫn tới tên gọi chung chung, component phình quá to và biến thành bãi rác chứa các chức năng không liên quan."
  },
  {
    id: "q410",
    chapter: "ch4",
    lo: "L.O.3.1",
    difficulty: "Easy",
    slideRef: "Chapter 4 • Slide 33",
    question: "What are the trade-offs of designing components that are TOO fine-grained versus TOO coarse-grained?",
    options: [
      "Too fine-grained causes low cohesion; too coarse-grained causes excessive network calls.",
      "Too fine-grained leads to too much communication between components; too coarse-grained encourages low cohesion and difficulties in deployability and testability.",
      "Both always improve performance and simplicity simultaneously.",
      "Component granularity has no effect on communication or testability."
    ],
    correct: 1,
    explanation: "Theo Slide 33 (Chapter 4): Component <strong>quá mịn (too fine-grained)</strong> làm tăng quá mức giao tiếp qua lại giữa các components; component <strong>quá thô (too coarse-grained)</strong> dẫn đến low cohesion, khó deploy và khó test."
  },
  {
    id: "q411",
    chapter: "ch4",
    lo: "L.O.2.1",
    difficulty: "Hard",
    slideRef: "Chapter 4 • Slides 56–59",
    question: "In the Sysops Squad system, `Customer Login`, `Customer Profile`, `Ticket Creation`, `Ticket Router`, and `Ticket Completion` are deployed as separate services, ALL reading/writing to a single shared operational database, while `Operations Reporting` uses its own separate UI, service, and separate reporting database (fed asynchronously). How many Architecture Quanta exist in this system?",
    options: [
      "1 quantum",
      "2 quanta",
      "6 quanta",
      "8 quanta"
    ],
    correct: 1,
    explanation: "Theo Slides 56 & 59 (Chapter 4 - Slide 73 gốc): Toàn bộ 5 services vận hành dùng chung Database và gọi đồng bộ với nhau nên bị trói chung thành <strong>1 quantum</strong>. Riêng `Operations Reporting` có UI, service và DB tách biệt hoàn toàn nên là <strong>1 quantum độc lập</strong> thứ hai. Tổng cộng hệ thống có <strong>2 Architecture Quanta</strong>!"
  },
  {
    id: "q412",
    chapter: "ch4",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 4 • Slide 56",
    question: "When should an architect choose a Distributed Architecture over a Monolithic Architecture based on the Architecture Quantum concept?",
    options: [
      "Whenever the system has more than three database tables.",
      "When the entire system shares a single uniform set of architecture characteristics.",
      "When different components within the system require differing or conflicting architecture characteristics (requiring multiple quanta).",
      "Whenever the team wants to maximize simplicity and minimize overall cost."
    ],
    correct: 2,
    explanation: "Theo Slide 56 (Chapter 4): Nếu toàn hệ thống chỉ cần 1 bộ đặc tính chung (single quantum) thì Monolith rất ưu việt. Chỉ khi các components khác nhau đòi hỏi <strong>các đặc tính kiến trúc khác biệt/xung đột nhau (differing architecture characteristics)</strong> thì mới cần Distributed Architecture (nhiều quanta)."
  },

  // ==================== CHAPTER 5 (13 Questions) ====================
  {
    id: "q501",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-1 • Slides 11, 16",
    question: "In the 8 Fallacies of Distributed Computing, architects often confuse Fallacy #2 ('Latency is zero') with Fallacy #7 ('Transport cost is zero'). What does 'Transport cost' in Fallacy #7 actually refer to?",
    options: [
      "The number of milliseconds a packet takes to travel from Service A to Service B.",
      "The actual financial cost ($$$) associated with serialization, additional hardware, servers, gateways, firewalls,proxies, and network bandwidth.",
      "The CPU clock speed of a monolithic mainframe.",
      "The number of developers assigned to a work assignment view."
    ],
    correct: 1,
    explanation: "Theo Slide 16 (Chapter 5-1, biểu tượng dấu `<code>` giữa Service A và Service B): Fallacy #2 nói về thời gian trễ (</code>T_{remote} > T_{local}$), còn Fallacy #7 (<em>Transport Cost Is Zero</em>) nói về <strong>chi phí tiền bạc thực tế</strong> của việc truyền tải dữ liệu qua mạng (hạ tầng server, firewall, băng thông cloud, serialization)."
  },
  {
    id: "q502",
    chapter: "ch5",
    lo: "L.O.2.1",
    difficulty: "Medium",
    slideRef: "Chapter 5-1 • Slides 25–29",
    question: "In a Layered Architecture, `Presentation`, `Business`, `Persistence`, and `Database` layers are all marked `Closed`. The architect extracts shared business utilities into a new `Services Layer` placed directly between `Business` and `Persistence`. To prevent `Presentation` from calling `Services` directly while allowing `Business` to either use `Services` OR go straight to `Persistence`, how should `Business` and `Services` layers be configured?",
    options: [
      "Both `Business` and `Services` must be `Open`.",
      "Both `Business` and `Services` must be `Closed`.",
      "`Business` must remain `Closed`, and `Services` must be marked `Open`.",
      "`Business` must be marked `Open`, and `Services` must be marked `Closed`."
    ],
    correct: 2,
    explanation: "Theo Slide 29 (Chapter 5-1): Giữ `Business Layer` là <strong>Closed</strong> để chặn `Presentation Layer` nhảy cóc xuống `Services Layer`. Đồng thời đánh dấu `Services Layer` là <strong>Open</strong> để `Business Layer` vừa gọi được `Services Layer`, vừa đi xuyên qua nó xuống thẳng `Persistence Layer`!"
  },
  {
    id: "q503",
    chapter: "ch5",
    lo: "L.O.2.1",
    difficulty: "Easy",
    slideRef: "Chapter 5-1 • Slide 30",
    question: "What does the 'Architecture Sinkhole' anti-pattern describe in a Layered Architecture?",
    options: [
      "A memory leak in the database connection pool.",
      "Requests passing through multiple layers as simple pass-through processing with zero business logic executed in each layer (problematic when reaching ~80% of requests).",
      "Plugins calling each other directly in a microkernel system.",
      "Multiple microservices sharing a single entity library."
    ],
    correct: 1,
    explanation: "Theo Slide 30 (Chapter 5-1): <strong>Architecture sinkhole anti-pattern</strong> xảy ra khi request đi qua các tầng chỉ như ống dẫn pass-through không có xử lý logic nào. Theo quy tắc 80-20, ~20% sinkholes là chấp nhận được, nhưng nếu tới 80% request là sinkholes thì Layered không phải kiến trúc phù hợp."
  },
  {
    id: "q504",
    chapter: "ch5",
    lo: "L.O.2.1",
    difficulty: "Easy",
    slideRef: "Chapter 5-1 • Slide 34",
    question: "In a Pipeline Architecture processing Kafka telemetry data, a filter receives service metrics, checks whether `duration > threshold`, and only forwards matching records to the next pipe while dropping others. What type of filter is this?",
    options: [
      "Producer filter",
      "Transformer filter",
      "Tester filter",
      "Consumer filter"
    ],
    correct: 2,
    explanation: "Theo Slides 34–35 (Chapter 5-1):<br>• <em>Producer:</em> điểm bắt đầu phát dữ liệu.<br>• <em>Transformer:</em> biến đổi dữ liệu (map).<br>• <strong>Tester:</strong> nhận input, kiểm tra 1 hoặc nhiều điều kiện tiêu chí rồi tùy kết quả mới xuất output (như `Duration Filter` và `Uptime Filter` trên Slide 35).<br>• <em>Consumer:</em> điểm cuối lưu MongoDB/UI."
  },
  {
    id: "q505",
    chapter: "ch5",
    lo: "L.O.2.1",
    difficulty: "Medium",
    slideRef: "Chapter 5-1 • Slides 37–50",
    question: "Which statement about the Microkernel (Plug-In) Architecture Style is TRUE?",
    options: [
      "It is a distributed architecture with 5 stars for Scalability and Elasticity.",
      "Plug-in components should frequently call one another directly to share volatile domain state.",
      "It is the only monolithic style rated as supporting BOTH Domain and Technical partitioning, and plug-in components must remain independent of each other.",
      "Changes to the central core database should always force all plug-in components to be rewritten."
    ],
    correct: 2,
    explanation: "Theo Slides 41, 46, 50 (Chapter 5-1): Microkernel là kiến trúc monolithic (Quantum = 1, Scalability 1&starf;, Elasticity 1&starf;) duy nhất có <strong>Partitioning type = Domain and technical</strong>. Các plug-in components phải <strong>độc lập với nhau</strong>, và thay đổi DB trung tâm chỉ ảnh hưởng Core System chứ không ảnh hưởng plug-ins."
  },
  {
    id: "q506",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-2 • Slides 4–6, 11",
    question: "Which set of characteristics accurately describes a typical Service-Based Architecture (SBA)?",
    options: [
      "50–200 fine-grained services, strictly one database per service, BASE eventual consistency, 1-star simplicity.",
      "4 to 12 coarse-grained domain services (average ~7), separately deployed UI, centrally shared database, supporting ACID transactions.",
      "Single deployment unit of four horizontal technical layers with 1-star fault tolerance.",
      "Unidirectional pipes connecting stateless filters with 1-star deployability."
    ],
    correct: 1,
    explanation: "Theo Slides 4–6 & 11 (Chapter 5-2): <strong>Service-Based Architecture</strong> gồm UI triển khai riêng, <strong>4 đến 12 coarse-grained domain services (trung bình ~7)</strong> và thông thường dùng <strong>1 Database tập trung</strong>, hỗ trợ giao dịch <strong>ACID</strong> truyền thống rất thực dụng."
  },
  {
    id: "q507",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-2 • Slides 12–13",
    question: "In a Service-Based Architecture sharing a single physical database, how can an architect prevent a schema change in the `invoicing` table from forcing all 7 domain services to be recompiled and redeployed?",
    options: [
      "Bundle all database entity classes into a `single_shared_lib` imported by all 7 services.",
      "Use logical database partitioning with domain-scoped entity libraries (e.g., `invoicing_entities_lib` used only by `InvoicingService`).",
      "Mark all 7 domain services as Closed Technical Layers.",
      "Remove the API Facade Layer from every domain service."
    ],
    correct: 1,
    explanation: "Theo Slides 12–13 (Chapter 5-2): Dùng `single_shared_lib` làm mọi service bị ảnh hưởng khi 1 bảng đổi. Giải pháp chuẩn là <strong>Logical partitioning</strong>: chia DB thành các miền logic và đóng gói thư viện entity riêng cho từng miền (`invoicing_entities_lib`, `order_entities_lib`...)."
  },
  {
    id: "q508",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Easy",
    slideRef: "Chapter 5-2 • Slides 20, 25",
    question: "Driven by Domain-Driven Design's 'Bounded Context' concept, what is the primary goal of Microservices regarding code reuse and data storage?",
    options: [
      "Maximize code reuse via shared global libraries and integrate services through a single shared database schema.",
      "Achieve high decoupling by favoring duplication over reuse and enforcing data isolation (each service owns its schema/database).",
      "Use a central Enterprise Service Bus (ESB) for protocol transformation and global orchestration.",
      "Optimize low-latency in-memory calls to achieve a 5-star performance rating."
    ],
    correct: 1,
    explanation: "Theo Slides 20 & 25 (Chapter 5-2): Mục tiêu chính của Microservices là <strong>high decoupling</strong> (mô hình hóa vật lý khái niệm Bounded Context) &rarr; ưu tiên <strong>duplication over reuse</strong> và bắt buộc <strong>data isolation</strong> (tránh hoàn toàn việc dùng chung DB/schema)."
  },
  {
    id: "q509",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-2 • Slides 26–31",
    question: "In Microservices, how are cross-cutting operational concerns (like monitoring, logging, circuit breakers, and service discovery) reused consistently across polyglot services without coupling business domain code?",
    options: [
      "By inheriting every microservice from a single monolithic Java base class.",
      "By attaching a Sidecar component to each service and connecting those sidecars via a Service Plane to form a Service Mesh.",
      "By storing operational logs inside a shared relational database trigger.",
      "By removing all network security checks between internal endpoints."
    ],
    correct: 1,
    explanation: "Theo Slides 26–31 (Chapter 5-2): Mẫu <strong>Sidecar pattern</strong> đặt các chức năng vận hành chung vào thành phần sidecar đi kèm mỗi service; các sidecars kết nối qua <strong>Service Plane</strong> tạo thành <strong>Service Mesh</strong> thống nhất."
  },
  {
    id: "q510",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-2 • Slides 36–40",
    question: "What is the key trade-off between Choreography and Orchestration in Microservices communication?",
    options: [
      "Choreography uses a global ESB mediator, whereas Orchestration has no coordinator.",
      "Choreography preserves high decoupling without a central coordinator, but error handling and workflow coordination become much more complex than in localized Orchestration.",
      "Orchestration completely eliminates network latency, giving Microservices 5-star performance.",
      "Choreography requires all services to share the same PostgreSQL database."
    ],
    correct: 1,
    explanation: "Theo Slides 36–39 (Chapter 5-2): <strong>Choreography</strong> không có bộ điều phối trung tâm nên giữ được triết lý decoupled rất cao, nhưng đổi lại <strong>việc xử lý lỗi (error handling) và phối hợp quy trình phức tạp trở nên khó khăn hơn nhiều</strong> so với dùng một localized mediator (<strong>Orchestration</strong>)."
  },
  {
    id: "q511",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Medium",
    slideRef: "Chapter 5-2 • Slides 41–43",
    question: "What is the recommended advice regarding distributed transactions across microservices, and what pattern handles exceptions when cross-service coordination is unavoidable?",
    options: [
      "Always use two-phase commit (2PC) across all microservices databases by default.",
      "'Don't do transactions in microservices—fix granularity instead!'; when unavoidable, use the Saga pattern with compensating transactions to undo prior steps on error.",
      "Merge all microservice databases back into a single shared schema while keeping 100 services.",
      "Ignore partial failures because networks are reliable and homogeneous."
    ],
    correct: 1,
    explanation: "Theo Slides 41–43 (Chapter 5-2): Lời khuyên vàng trên slide là: <em>'Don't do transactions in microservices—fix granularity instead!'</em>. Trong trường hợp ngoại lệ bắt buộc phải điều phối giao dịch xuyên service, sử dụng <strong>Saga pattern</strong> dùng các <strong>compensating transactions</strong> để hoàn tác khi có lỗi."
  },
  {
    id: "q512",
    chapter: "ch5",
    lo: "L.O.3.2",
    difficulty: "Hard",
    slideRef: "Chapter 5-1 & 5-2 • Star Rating Tables",
    question: "Based on the Architecture Characteristics Star Ratings in Chapter 5, which comparison between Service-Based Architecture (SBA) and Microservices is ACCURATE?",
    options: [
      "Microservices has higher Overall Cost rating (5★) and Simplicity (5★) than SBA.",
      "Microservices scores 5★ in Elasticity, Evolutionary, Modularity, and Scalability, but only 1★ in Overall Cost and Simplicity (and 2★ in Performance); SBA offers a balanced 3★–4★ across almost all categories (2★ Elasticity).",
      "Microservices scores 5★ in Performance because each service runs in its own container.",
      "SBA is technically partitioned with 1★ Fault Tolerance, while Layered is domain partitioned with 4★ Fault Tolerance."
    ],
    correct: 1,
    explanation: "Đối chiếu chính xác bảng Star Ratings ở Slide 17 & Slide 44 (Chapter 5-2):<br>• <strong>Microservices:</strong> Elasticity 5&starf;, Evolutionary 5&starf;, Modularity 5&starf;, Scalability 5&starf;, nhưng Overall Cost 1&starf; (rất đắt), Simplicity 1&starf; (rất phức tạp), Performance 2&starf;.<br>• <strong>Service-Based:</strong> Deployability/Fault tolerance/Modularity/Overall cost/Reliability/Testability đều 4&starf;, Performance/Scalability/Simplicity/Evolutionary 3&starf;, Elasticity 2&starf;."
  },
  {
    id: "q513",
    chapter: "ch5",
    lo: "L.O.2.2",
    difficulty: "Easy",
    slideRef: "Chapter 5-2 • Slide 35",
    question: "In Microservices, the term 'protocol-aware heterogeneous interoperability' implies that:",
    options: [
      "All services must be written in the exact same programming language and framework.",
      "Services must know or discover which protocol to use to call other services, each service may use a different technology stack (polyglot), and services collaborate over the network.",
      "An enterprise message bus translates protocols transparently so callers are protocol-agnostic.",
      "Services can only communicate via shared memory pointers."
    ],
    correct: 1,
    explanation: "Theo Slide 35 (Chapter 5-2): <em>Protocol-aware</em> (biết rõ giao thức gọi nhau), <em>Heterogeneous</em> (hỗ trợ môi trường đa ngôn ngữ/nền tảng polyglot), và <em>Interoperability</em> (gọi nhau cộng tác qua mạng)."
  },

  // ==================== CHAPTER 6 (12 Questions) ====================
  {
    id: "q601",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slides 5–6",
    question: "Architecture documentation is said to be both 'prescriptive' and 'descriptive'. What does 'prescriptive' mean?",
    options: [
      "It recounts design decisions that were already made in legacy versions.",
      "It prescribes what should be true by placing constraints on decisions yet to be made.",
      "It automatically generates source code from Entity-Relationship Diagrams.",
      "It lists employee salaries and marketing budgets for customers."
    ],
    correct: 1,
    explanation: "Theo Slide 5 (Chapter 6): <strong>Prescriptive</strong> quy định điều gì phải đúng bằng cách đặt ràng buộc lên các quyết định <em>chưa</em> được đưa ra; còn <strong>Descriptive</strong> mô tả điều gì đang đúng bằng cách kể lại các quyết định <em>đã</em> được đưa ra."
  },
  {
    id: "q602",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slides 7–8",
    question: "Match the stakeholder with their primary use of architecture documentation according to Chapter 6:\n(1) Maintainer — (2) Implementer — (3) Tester",
    options: [
      "(1) Negotiating sales contracts; (2) Buying servers; (3) Hiring subcontractors.",
      "(1) Understanding consequences of a change; (2) Understanding inviolable constraints and exploitable freedoms; (3) Creating tests based on element behavior and interactions.",
      "(1) Writing user manuals; (2) Monitoring network load; (3) Setting project budget.",
      "(1) Designing UI mockups; (2) Approving GDPR laws; (3) Managing database backups."
    ],
    correct: 1,
    explanation: "Theo bảng trên Slides 7–8 (Chapter 6): <strong>Maintainer</strong> dùng để hiểu hệ quả của một thay đổi; <strong>Implementer</strong> dùng để hiểu các ràng buộc bất khả xâm phạm & vùng tự do được phép khai thác; <strong>Tester</strong> dùng để tạo test dựa trên hành vi & tương tác của các phần tử."
  },
  {
    id: "q603",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Medium",
    slideRef: "Chapter 6 • Slides 12–13",
    question: "In the 'Views and Beyond' documentation method, which of the following belongs to 'documentation that applies to ALL views (Beyond Views)' rather than documentation for a SINGLE view?",
    options: [
      "Primary presentation (graphical diagram of the view)",
      "Element catalog and specification of elements' interfaces",
      "Variability guide for tailoring that specific view",
      "Information describing how the views relate to one another and a reader's guide to the entire package"
    ],
    correct: 3,
    explanation: "Theo Slides 12–13 (Chapter 6): Một View đơn lẻ gồm 5 mục: <em>Primary presentation, Element catalog, Interfaces & behavior spec, Variability guide, Rationale</em>. Còn phần <strong>Beyond Views (applies to all views)</strong> gồm 4 mục: <em>Introduction & Reader's guide, How views relate to one another, Overall constraints & rationale, Management info</em>."
  },
  {
    id: "q604",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slides 17, 22",
    question: "Why is a Module View NOT typically used to analyze runtime quality attributes such as performance, reliability, or availability?",
    options: [
      "Because Module Views cannot be drawn using UML.",
      "Because Module Views only represent a static partition of implementation units in source code, making it difficult to infer runtime execution behavior.",
      "Because Module Views only show physical hardware routers and disk RAID arrays.",
      "Because Module Views are forbidden from showing dependencies between layers."
    ],
    correct: 1,
    explanation: "Theo Slide 22 (Chapter 6): Module views chỉ là phân hoạch tĩnh các đơn vị cài đặt của phần mềm (<em>static partition of functions/implementation units</em>), nên rất khó suy luận hành vi lúc chạy. Để phân tích performance, reliability, availability ta phải dựa vào <strong>C&C views</strong> và <strong>Allocation (Deployment) views</strong>."
  },
  {
    id: "q605",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slide 17",
    question: "What are the three standard relations defined in Module Views (Table 1.1)?",
    options: [
      "Attachments, Interface delegation, and Allocated-to",
      "Is-part-of, Depends-on, and Is-a",
      "Migrates-to, Manifests, and Publishes-to",
      "Calls-synchronously, Streams-to, and Fails-over-to"
    ],
    correct: 1,
    explanation: "Theo Table 1.1 trên Slide 17 (Chapter 6), 3 quan hệ chuẩn của Module Views là: <strong><code>Is part of</code></strong> (bộ phận - tổng thể), <strong><code>Depends on</code></strong> (phụ thuộc), và <strong><code>Is a</code></strong> (tổng quát hóa / kế thừa)."
  },
  {
    id: "q606",
    chapter: "ch6",
    lo: "L.O.4.2",
    difficulty: "Hard",
    slideRef: "Chapter 6 • Slides 28–29",
    question: "In the Dependency Structure Matrix (DSM) shown in Chapter 6 (Figure 2.9, where the key states: `'1' means module in column uses module in row`), column `client` has `1`s in rows `ejb`, `god`, `common`, and `vo`, and `0`s elsewhere; row `client` contains all `0`s across every column. What does this tell the architect about `client`?",
    options: [
      "`client` is used by four modules (`ejb`, `god`, `common`, `vo`) and uses nothing (<code>C<sub>a</sub> = 4, C<sub>e</sub> = 0</code>).",
      "`client` depends on four modules (`ejb`, `god`, `common`, `vo`) and no other module depends on `client` (<code>C<sub>e</sub> = 4, C<sub>a</sub> = 0</code>).",
      "`client` forms a cyclic dependency with `vo`.",
      "`client` is a hardware node in a deployment view."
    ],
    correct: 1,
    explanation: "Theo Figure 2.9 trên Slide 29 (Chapter 6): Cột là <code>using module</code>, hàng là <code>used module</code>. Cột `client` có bốn số `1` ở các hàng `ejb`, `god`, `common`, `vo` nghĩa là `client` sử dụng 4 module đó (<code>C<sub>e</sub> = 4</code>). Hàng `client` toàn số `0` nghĩa là không có module nào sử dụng `client` (<code>C<sub>a</sub> = 0</code>)."
  },
  {
    id: "q607",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Medium",
    slideRef: "Chapter 6 • Slide 34",
    question: "Which topological constraint is STRICTLY ENFORCED in Component-and-Connector (C&C) Views (Table 3.1)?",
    options: [
      "Components can be attached directly to other components to save diagram space.",
      "Connectors can be attached directly to other connectors without an intermediate component.",
      "Components can be attached ONLY to connectors (via ports/roles), and connectors can be attached ONLY to components—never appearing in isolation.",
      "Every C&C component must map 1-to-1 to a single Java source file."
    ],
    correct: 2,
    explanation: "Theo Table 3.1 trên Slide 34 (Chapter 6):<br>• <em>Components can be attached only to connectors, not other components.</em><br>• <em>Connectors can be attached only to components, not other connectors.</em><br>• <em>Connectors cannot appear in isolation.</em>"
  },
  {
    id: "q608",
    chapter: "ch6",
    lo: "L.O.4.2",
    difficulty: "Hard",
    slideRef: "Chapter 6 • Slides 45–46",
    question: "According to the 'UML for C&C' Advice Guidelines in Chapter 6 (Slide 51), which of the following UML practices for documenting a C&C view is INCORRECT?",
    options: [
      "Representing C&C components as UML component instances with explicit ports on their borders.",
      "Representing a complex/rich Publish-Subscribe connector as a UML component with `Pub` and `Sub` ports.",
      "Using the UML lollipop/socket assembly connector to represent asynchronous publish-subscribe and data-stream connectors.",
      "Attaching connectors specifically to a port of a component rather than directly to the component box."
    ],
    correct: 2,
    explanation: "Theo hộp ADVICE trên Slide 46 (Slide 51 gốc): <em>'Use the lollipop/socket connector in UML <strong>only for call-return connectors. Avoid it otherwise.</strong>'</em> Dùng lollipop/socket cho publish-subscribe là SAI quy tắc tài liệu hóa C&C!"
  },
  {
    id: "q609",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Medium",
    slideRef: "Chapter 6 • Slides 48, 52, 61, 66",
    question: "Consider the three common Allocation Styles: Deployment, Install, and Work Assignment. Which style maps elements from a MODULE VIEW (rather than a C&C View) to environmental elements?",
    options: [
      "Deployment style",
      "Install style",
      "Work assignment style",
      "Both Deployment and Install styles"
    ],
    correct: 2,
    explanation: "Đối chiếu các bảng Table 5.2, 5.3, 5.4 (Slides 52, 61, 66 - Chapter 6):<br>• <em>Deployment style:</em> C&C elements &rarr; Hardware.<br>• <em>Install style:</em> C&C components &rarr; File system configuration items.<br>• <strong>Work assignment style:</strong> <strong>Modules (từ Module View)</strong> &rarr; Organizational units (teams/people)!"
  },
  {
    id: "q610",
    chapter: "ch6",
    lo: "L.O.4.2",
    difficulty: "Medium",
    slideRef: "Chapter 6 • Slides 59, 64",
    question: "In UML notations for Allocation Views, which dependency stereotype indicates that an enterprise archive (`DukesBankApp.ear`) packages/contains inner JAR/WAR artifacts and components in an Install View, versus allocating an artifact onto a server node in a Deployment View?",
    options: [
      "`«manifest»` for Install View containment; `«deploy»` for Deployment View hardware allocation.",
      "`«deploy»` for Install View containment; `«use»` for Deployment View hardware allocation.",
      "`«extends»` for Install View; `«implements»` for Deployment View.",
      "`«sends event to»` for Install View; `«allowed to use»` for Deployment View."
    ],
    correct: 0,
    explanation: "Theo Figure 5.3 (Slide 59) và Figure 5.5 (Slide 64 - Chapter 6):<br>• Trong <strong>Install View</strong>: dùng stereotype <code>&laquo;artifact&raquo;</code> và mũi tên <strong><code>&laquo;manifest&raquo;</code></strong> để chỉ file/component nào nằm bên trong gói artifact nào.<br>• Trong <strong>Deployment View</strong>: dùng mũi tên <strong><code>&laquo;deploy&raquo;</code></strong> để chỉ artifact nào được triển khai lên hardware node / <code>&laquo;execution environment&raquo;</code> nào."
  },
  {
    id: "q611",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slides 60–62",
    question: "An operations engineer needs to locate a damaged configuration file in production, understand the folder tree of JAR/WAR/log files, and design an 'automatic updates' feature. Which architectural view directly supports these tasks?",
    options: [
      "Work Assignment View",
      "Install View (Allocation)",
      "Entity-Relationship Module View",
      "Class Inheritance View"
    ],
    correct: 1,
    explanation: "Theo Slide 62 (Chapter 6 - What the Install Style Is For): <strong>Install View</strong> mô tả cây thư mục và file cài đặt trên môi trường production, giúp tạo thủ tục build-and-deploy, định vị file log/config lỗi, đóng gói phiên bản và thiết kế tính năng <em>automatic updates</em>."
  },
  {
    id: "q612",
    chapter: "ch6",
    lo: "L.O.4.1",
    difficulty: "Easy",
    slideRef: "Chapter 6 • Slides 19–20",
    question: "In Module Views, Figure 1.1 contrasts two ways an aggregate parent module `C` handles the interface visibility of its enclosed submodules `A` and `B`. What are these two mechanisms?",
    options: [
      "(a) Synchronous REST calls; (b) Asynchronous Kafka queues.",
      "(a) Full encapsulation where `C` provides its own interfaces and hides `A` and `B` completely; (b) Selective exposure where `C` exposes a subset of `A`'s and `B`'s interfaces as its own.",
      "(a) Dynamic typing; (b) Static typing.",
      "(a) Hardware failover; (b) File manifestation."
    ],
    correct: 1,
    explanation: "Theo Slides 19–20 (Chapter 6 - Figure 1.1): (a) <strong>Encapsulation</strong> — Module cha `C` tự cung cấp interface riêng và che giấu hoàn toàn interface của `A, B`; (b) Module tổng hợp `C` phơi bày có chọn lọc một tập con (subset) các interfaces của `A, B` ra ngoài."
  }
];
