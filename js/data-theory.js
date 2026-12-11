window.SA_THEORY = [
  {
    id: "ch1",
    number: "Chapter 1",
    title: "Introduction & Clean Architecture",
    titleVi: "Tổng quan Kiến trúc Phần mềm & Phân tách Mối quan tâm",
    slidesCount: 33,
    loTags: ["L.O.1", "L.O.3.2"],
    summary: "Định nghĩa kiến trúc phần mềm từ 4 góc nhìn kinh điển, 4 chiều của kiến trúc (Richards & Ford), 8 kỳ vọng đối với Architect, 2 Định luật Vàng và The Dependency Rule trong Clean Architecture (Robert C. Martin).",
    sections: [
      {
        id: "ch1-s1",
        title: "1.1. Overview of Design & Classic Definitions",
        slideRef: "Chapter 1 • Slides 12–13",
        content: `
          <p><strong>Mục tiêu cốt lõi của Software Architecture (Robert C. Martin):</strong></p>
          <blockquote>"The goal of software architecture is to <strong>minimize the human resources</strong> required to build and maintain the required system."</blockquote>
          <p>Thước đo chất lượng thiết kế (<em>measure of design quality</em>) chính là <strong>nỗ lực (effort)</strong> cần bỏ ra để đáp ứng nhu cầu khách hàng. Nếu effort thấp và giữ nguyên ở mức thấp suốt vòng đời hệ thống &rarr; thiết kế tốt.</p>
          <h4>4 Định nghĩa kinh điển cần nhận diện từ khóa:</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tác giả / Chuẩn</th><th>Từ khóa nhận diện (English Keywords)</th><th>Ý nghĩa trọng tâm</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Martin Fowler</strong></td><td><code>shared understanding of the system design</code></td><td>Kiến trúc là sự hiểu biết chung thống nhất của các lập trình viên giàu kinh nghiệm về thiết kế hệ thống.</td></tr>
                <tr><td><strong>ANSI/IEEE Std 1471-2000</strong></td><td><code>fundamental organization</code>, <code>environment</code>, <code>principles governing its design and evolution</code></td><td>Tổ chức nền tảng thể hiện qua các thành phần, quan hệ giữa chúng &amp; với môi trường, cùng nguyên tắc chi phối thiết kế và sự tiến hóa.</td></tr>
                <tr><td><strong>SEI</strong></td><td><code>structure or structures</code>, <code>software elements</code>, <code>externally visible properties</code></td><td>Cấu trúc hệ thống gồm các phần tử phần mềm, các thuộc tính quan sát được từ bên ngoài của chúng và quan hệ giữa chúng.</td></tr>
                <tr><td><strong>Garlan &amp; Shaw</strong></td><td><code>beyond the algorithms and data structures</code>, <code>gross organization and global control structure</code></td><td>Vượt lên trên thuật toán &amp; cấu trúc dữ liệu; giải quyết tổ chức tổng thể, điều khiển toàn cục, giao thức giao tiếp, đồng bộ, phân tán vật lý.</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Đề thi trắc nghiệm rất hay trích nguyên văn 1 câu định nghĩa tiếng Anh và hỏi của ai (Fowler, IEEE 1471, SEI hay Garlan & Shaw). Hãy nhớ: Fowler = 'shared understanding'; IEEE 1471 = 'environment & evolution'; SEI = 'externally visible properties'; Garlan & Shaw = 'beyond algorithms and data structures'."
      },
      {
        id: "ch1-s2",
        title: "1.2. Four Dimensions of Software Architecture",
        slideRef: "Chapter 1 • Slides 14–18",
        content: `
          <p>Theo <strong>Mark Richards &amp; Neal Ford (2020)</strong>, kiến trúc phần mềm được định nghĩa bởi <strong>4 chiều (Four Dimensions)</strong> kết hợp chặt chẽ:</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>1. Structure of the system</h5>
              <p>Kiểu kiến trúc (<em>architecture styles</em>) được sử dụng trong hệ thống: ví dụ <code>Layered</code>, <code>Microservices</code>, <code>Microkernel</code>, <code>Space-based</code>.</p>
            </div>
            <div class="info-card">
              <h5>2. Architecture characteristics ("-ilities")</h5>
              <p>Định nghĩa <strong>tiêu chí thành công (success criteria)</strong> của hệ thống và thường <strong>trực giao (orthogonal)</strong> với chức năng nghiệp vụ (Availability, Scalability, Security, Testability, Agility...).</p>
            </div>
            <div class="info-card">
              <h5>3. Architecture decisions</h5>
              <p>Các <strong>quy tắc &amp; ràng buộc cứng (rules &amp; constraints)</strong> chỉ đạo dev team điều gì được phép và không được phép làm.<br><em>VD: "Only the business and services layer can access the persistence layer."</em></p>
            </div>
            <div class="info-card">
              <h5>4. Design principles</h5>
              <p>Các <strong>hướng dẫn khuyến nghị (guidelines)</strong> linh hoạt hơn.<br><em>VD: "Whenever possible, leverage async messaging between services to increase performance."</em></p>
            </div>
          </div>
        `,
        examTrap: "Phân biệt rõ Architecture Decision vs Design Principle: Decision là RÀNG BUỘC CỨNG (must / must not / only X can access Y), còn Design Principle là HƯỚNG DẪN ƯU TIÊN (guideline: whenever possible, prefer X)."
      },
      {
        id: "ch1-s3",
        title: "1.3. Expectations of an Architect & Two Laws of SA",
        slideRef: "Chapter 1 • Slides 19–21",
        content: `
          <h4>8 Kỳ vọng cốt lõi đối với một Software Architect:</h4>
          <ol class="compact-list">
            <li><strong>Make architecture decisions</strong> (Định hướng lựa chọn kỹ thuật)</li>
            <li><strong>Continually analyze the architecture</strong> (Liên tục đánh giá để giữ kiến trúc khỏe mạnh)</li>
            <li><strong>Keep current with latest trends</strong> (Cập nhật xu hướng công nghệ mới)</li>
            <li><strong>Ensure compliance with decisions</strong> (Đảm bảo team tuân thủ các quyết định kiến trúc)</li>
            <li><strong>Diverse exposure and experience</strong> (Trải nghiệm đa dạng công nghệ — <em>Technical Breadth</em>)</li>
            <li><strong>Have business domain knowledge</strong> (Am hiểu nghiệp vụ kinh doanh)</li>
            <li><strong>Possess interpersonal skills</strong> (Kỹ năng giao tiếp, lãnh đạo, làm việc nhóm)</li>
            <li><strong>Understand and navigate politics</strong> (Thấu hiểu &amp; đàm phán trong môi trường chính trị doanh nghiệp)</li>
          </ol>
          <h4>Hai Định luật Vàng của Kiến trúc Phần mềm (Laws of Software Architecture):</h4>
          <ul>
            <li><strong>First Law:</strong> <em>"Everything in software architecture is a trade-off."</em><br>
              &rarr; <em>Corollary 1:</em> Nếu architect nghĩ mình tìm ra thứ gì không có trade-off, thực chất là họ chưa nhận diện ra trade-off đó mà thôi.</li>
            <li><strong>Second Law:</strong> <em>"WHY is more important than HOW."</em></li>
          </ul>
        `,
        keyTakeaway: "Nhìn vào code có thể thấy HOW hệ thống hoạt động, nhưng chỉ có tài liệu kiến trúc (ADR) và tư duy kiến trúc mới giải thích được WHY (tại sao chọn phương án A mà bỏ phương án B)."
      },
      {
        id: "ch1-s4",
        title: "1.4. Separation of Concerns & Clean Architecture",
        slideRef: "Chapter 1 • Slides 22–28",
        content: `
          <p>Mọi kiến trúc tốt đều chung mục tiêu <strong>Separation of Concerns</strong> thông qua việc phân chia phần mềm thành các tầng (ít nhất 1 tầng cho <em>business rules</em> và 1 tầng cho <em>user &amp; system interfaces</em>), tạo ra hệ thống đạt <strong>5 tính chất độc lập</strong>: <em>Independent of frameworks, Testable, Independent of the UI, Independent of the database, Independent of any external agency</em>.</p>
          <div class="clean-arch-diagram">
            <div class="circle c-outer">
              <span>Frameworks &amp; Drivers (Web, UI, DB, Devices — Concrete Details / Mechanisms)</span>
              <div class="circle c-adapter">
                <span>Interface Adapters (Controllers, Presenters, Gateways)</span>
                <div class="circle c-usecase">
                  <span>Application Business Rules (Use Cases / Interactors)</span>
                  <div class="circle c-entity">
                    <span>Enterprise Business Rules (Entities — Highest-level Policies)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h4>Quy tắc Phụ thuộc — THE DEPENDENCY RULE:</h4>
          <ul>
            <li><strong>Source code dependencies must point ONLY INWARD, toward higher-level policies.</strong></li>
            <li>Vòng ngoài là <strong>mechanisms</strong> (cơ chế chi tiết cấp thấp); càng vào trong mức độ trừu tượng và <strong>policies</strong> (chính sách) càng cao.</li>
            <li>Không một tên hàm, lớp, biến hay định dạng dữ liệu nào khai báo ở vòng ngoài được phép nhắc tới trong code của vòng trong.</li>
            <li><strong>Crossing Boundaries:</strong> Khi luồng điều khiển (<em>flow of control</em>) đi từ <code>Use Case</code> ra <code>Presenter</code> (từ trong ra ngoài), ta dùng <strong>Dependency Inversion Principle (DIP)</strong> đặt interface <code>Output Port</code> ở vòng Use Case để <code>Presenter</code> ở vòng ngoài <code>implements</code> ngược vào trong.</li>
            <li><strong>Data Crossing Boundaries:</strong> Chỉ truyền các cấu trúc dữ liệu đơn giản, cô lập (DTOs, structs, tham số hàm), và <strong>luôn ở định dạng thuận tiện nhất cho vòng trong (most convenient for the inner circle)</strong>.</li>
          </ul>
        `,
        examTrap: "Bẫy cực hay gặp: 'Khi truyền dữ liệu qua ranh giới Clean Architecture, dữ liệu nên ở định dạng thuận tiện cho ai?' -> Đáp án BẮT BUỘC là 'Most convenient for the INNER circle' (KHÔNG phải outer circle hay database row format!)."
      },
      {
        id: "ch1-s5",
        title: "1.5. Intersection with DevOps, Process, and Data",
        slideRef: "Chapter 1 • Slides 29–32",
        content: `
          <ul>
            <li><strong>Operations / DevOps:</strong> Kiến trúc thập niên 1990–2000 giả định architect không kiểm soát được vận hành (sinh ra ESB-driven SOA nặng nề). Sự ra đời của DevOps kết hợp các mối quan tâm vận hành ngay vào kiến trúc (tiêu biểu là <strong>Microservices</strong>).</li>
            <li><strong>Process:</strong> Cấu trúc kiến trúc phần mềm <strong>phần lớn trực giao (mostly orthogonal)</strong> với quy trình phát triển (Agile/Waterfall ít làm đổi cấu trúc cuối cùng), nhưng quy trình lại ảnh hưởng mạnh tới cách architect làm việc (thiết kế lặp trong Agile).</li>
            <li><strong>Data:</strong> DBA phối hợp cùng Architect xây dựng Data Architecture (Relational hoặc NoSQL), phân tích mối quan hệ dữ liệu và khả năng tái sử dụng trên toàn danh mục ứng dụng.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "ch2",
    number: "Chapter 2",
    title: "SOLID Principles & Design Patterns",
    titleVi: "5 Nguyên lý SOLID & Các Mẫu Thiết kế Đi kèm",
    slidesCount: 69,
    loTags: ["L.O.1.1"],
    summary: "Làm chủ trọn vẹn SRP (kèm Facade), OCP (kèm Strategy & Component Hierarchy), LSP (tính thay thế từ OOP tới Kiến trúc), ISP (ngôn ngữ tĩnh vs động) và DIP (kèm Abstract Factory & Architectural Boundary).",
    sections: [
      {
        id: "ch2-s1",
        title: "2.1. SRP — Single Responsibility Principle & Facade Pattern",
        slideRef: "Chapter 2.1 • Slides 3–15",
        content: `
          <p><strong>3 mục tiêu của SOLID (cấp mid-level):</strong> Tạo cấu trúc phần mềm (1) <em>Tolerate change</em>, (2) <em>Easy to understand</em>, (3) <em>Basis of reusable components</em>.</p>
          <blockquote><strong>SRP Definition:</strong> "A module should have one, and only one, reason to change." &hArr; "A module should be responsible to one, and only one, <strong>actor</strong>."</blockquote>
          <p>Đây là hệ quả chủ động của <strong>Conway's Law</strong>. Ví dụ vi phạm kinh điển: lớp <code>Employee</code> chứa <code>calculatePay()</code> (phục vụ <strong>CFO</strong>), <code>reportHours()</code> (phục vụ <strong>COO</strong>) và <code>save()</code> (phục vụ <strong>CTO</strong>). Khi CFO yêu cầu sửa thuật toán dùng chung <code>regularHours()</code>, báo cáo của COO bị hỏng ngoài ý muốn!</p>
          <h4>Giải pháp Refactoring với Facade Pattern:</h4>
          <ul>
            <li>Tách dữ liệu ra <code>EmployeeData</code> và tách hành vi thành 3 lớp độc lập: <code>PayCalculator</code>, <code>HourReporter</code>, <code>EmployeeSaver</code>.</li>
            <li>Dùng <strong>Facade Pattern</strong> (<em>structural design pattern</em> cung cấp giao diện đơn giản hóa cho hệ thống con phức tạp): tạo <code>EmployeeFacade</code> ủy quyền lệnh gọi xuống 3 lớp trên (hoặc giữ hàm quan trọng nhất trong <code>Employee</code> gốc và biến <code>Employee</code> thành Facade cho các hàm phụ).</li>
          </ul>
          <h4>Sự tái xuất hiện của SRP ở 3 cấp độ:</h4>
          <ul>
            <li>Cấp Classes/Functions: <strong>Single Responsibility Principle (SRP)</strong></li>
            <li>Cấp Components: <strong>Common Closure Principle (CCP)</strong></li>
            <li>Cấp Architecture: <strong>Axis of Change</strong> tạo nên các <strong>Architectural Boundaries</strong></li>
          </ul>
        `,
        examTrap: "SRP KHÔNG có nghĩa là 'mỗi hàm chỉ làm duy nhất 1 việc nhỏ' (đó là nguyên lý clean code cấp hàm cấp thấp). Định nghĩa chuẩn của Uncle Bob trong slide là: 'Chịu trách nhiệm trước DUY NHẤT MỘT ACTOR'."
      },
      {
        id: "ch2-s2",
        title: "2.2. OCP — Open-Closed Principle & Strategy Pattern",
        slideRef: "Chapter 2.1 • Slides 17–33",
        content: `
          <blockquote><strong>OCP Definition (Bertrand Meyer, 1988):</strong> "A software artifact should be <strong>open for extension</strong> but <strong>closed for modification</strong>."</blockquote>
          <h4>Cách 1: OCP ở cấp độ Kiến trúc (Financial Report Case Study)</h4>
          <p>Hệ thống hiển thị báo cáo tài chính trên Web (số âm màu đỏ) cần mở rộng thêm xuất báo cáo máy in trắng đen (phân trang, số âm trong ngoặc đơn). Ta kết hợp <strong>SRP</strong> (tách tính toán dữ liệu khỏi trình bày) + <strong>DIP</strong> theo quy tắc bảo vệ:</p>
          <blockquote>"If component A should be protected from changes in component B, then <strong>component B should depend on component A</strong>."</blockquote>
          <p>Mọi phụ thuộc từ <code>Web View / PDF View</code> &rarr; <code>Screen / Print Presenter</code> &rarr; <code>Controller</code> và từ <code>Database</code> đều trỏ về phía <strong><code>Financial Report Interactor</code></strong>. Nhờ đó <code>Interactor</code> được bảo vệ tuyệt đối trước mọi thay đổi của UI hay Database!</p>
          <h4>Cách 2: OCP ở cấp độ OOP với Strategy Pattern</h4>
          <p><strong>Strategy Pattern</strong> là <em>behavioral design pattern</em> định nghĩa một họ thuật toán, đóng gói từng thuật toán vào lớp riêng và hoán đổi được cho nhau (VD: <code>SortedList</code> tham chiếu tới interface <code>SortStrategy</code> với các lớp <code>QuickSort</code>, <code>MergeSort</code>, <code>SelectionSort</code>; hoặc <code>PaymentStrategy</code> với <code>CreditCard</code>, <code>BankTransfer</code>, <code>EWallet</code>).</p>
        `
      },
      {
        id: "ch2-s3",
        title: "2.3. LSP — Liskov Substitution Principle",
        slideRef: "Chapter 2.2 • Slides 3–10",
        content: `
          <blockquote><strong>LSP Definition:</strong> "Subtypes must be substitutable for their base types." (Đối tượng lớp con phải thay thế được lớp cha mà không làm sai lệch tính đúng đắn của chương trình).</blockquote>
          <ul>
            <li><strong>Vi phạm kinh điển 1 — <code>Square extends Rectangle</code>:</strong> Ở <code>Rectangle</code>, <code>width</code> và <code>height</code> thay đổi độc lập (<code>setW(5); setH(10) &rarr; area = 50</code>). Ở <code>Square</code>, sửa 1 cạnh làm đổi cả cạnh kia (<code>area = 100</code>) &rarr; phá vỡ bất biến hành vi mà <code>User</code> kỳ vọng ở <code>Rectangle</code>!</li>
            <li><strong>Vi phạm kinh điển 2 — <code>Stack extends List</code>:</strong> <code>List</code> có <code>insert(index)</code>, <code>addHead()</code> không tương thích hành vi LIFO của <code>Stack</code>.</li>
            <li><strong>Thiết kế chuẩn LSP:</strong> <code>Billing</code> gọi interface <code>License.calcFee()</code>; hai lớp con <code>PersonalLicense</code> và <code>BusinessLicense</code> thay thế hoàn toàn tự nhiên mà <code>Billing</code> không cần kiểm tra kiểu (<code>instanceof</code>).</li>
            <li><strong>Cấp độ Kiến trúc:</strong> Vi phạm tính thay thế (ví dụ 1 REST service trả JSON lệch chuẩn chung) làm kiến trúc bị ô nhiễm bởi vô số cơ chế <code>if/else</code> xử lý ngoại lệ tốn kém.</li>
          </ul>
        `
      },
      {
        id: "ch2-s4",
        title: "2.4. ISP — Interface Segregation Principle",
        slideRef: "Chapter 2.2 • Slides 12–20",
        content: `
          <blockquote><strong>ISP Lesson:</strong> "Depending on something that carries baggage that you don't need can cause you troubles that you didn't expect."</blockquote>
          <ul>
            <li><strong>Tách Interface nhỏ và chuyên biệt:</strong> Thay vì lớp/interface béo <code>OPS (+op1, +op2, +op3)</code> hay <code>OfficeDevice (print, scan, fax)</code>, hãy tách thành các role interfaces nhỏ (<code>U1Ops</code>, <code>U2Ops</code>, <code>U3Ops</code> hoặc <code>Printable</code>, <code>Scannable</code>, <code>Faxable</code>).</li>
            <li><strong>ISP &amp; Ngôn ngữ lập trình:</strong>
              <ul>
                <li><em>Statically typed (Java, C++):</em> Lệnh <code>import/include</code> tạo phụ thuộc source code cứng ép phải <strong>recompile &amp; redeploy</strong> khi các hàm không dùng bị sửa đổi.</li>
                <li><em>Dynamically typed (Python, Ruby):</em> Kiểu được suy diễn lúc runtime nên không có khai báo kiểu trong source code ép recompile.</li>
              </ul>
            </li>
            <li><strong>ISP &amp; Kiến trúc:</strong> Nếu <code>System S &rarr; Framework F &rarr; Database D</code> mà <code>D</code> chứa tính năng thừa không dùng tới, lỗi hoặc thay đổi ở tính năng thừa của <code>D</code> vẫn có thể kéo sập hoặc ép redeploy cả <code>F</code> và <code>S</code>!</li>
          </ul>
        `
      },
      {
        id: "ch2-s5",
        title: "2.5. DIP — Dependency Inversion Principle & Abstract Factory",
        slideRef: "Chapter 2.2 • Slides 22–34",
        content: `
          <blockquote>
            1. High-level modules should not depend on low-level modules. Both should depend on abstractions.<br>
            2. Abstractions should not depend upon details. Details should depend upon abstractions.
          </blockquote>
          <p><strong>Đảo chiều phụ thuộc:</strong> Khi <code>HL1</code> gọi <code>ML1</code> thông qua interface <code>I</code> đặt ở phía <code>HL1</code>, luồng điều khiển lúc runtime vẫn đi từ <code>HL1 &rarr; ML1</code>, nhưng phụ thuộc mã nguồn của <code>ML1</code> lại trỏ <strong>ngược chiều luồng điều khiển</strong> lên <code>I</code>.</p>
          <h4>4 Quy tắc code cốt lõi của DIP (Stable Abstractions):</h4>
          <ol class="compact-list">
            <li><strong>Don't refer to volatile concrete classes</strong> (Tham chiếu tới abstract interfaces).</li>
            <li><strong>Don't derive from volatile concrete classes</strong> (Hạn chế tối đa kế thừa từ lớp cụ thể dễ biến động).</li>
            <li><strong>Don't override concrete functions</strong> (Biến hàm thành abstract và tạo nhiều implementations).</li>
            <li><strong>Never mention the name of anything concrete and volatile.</strong></li>
          </ol>
          <h4>Quản lý khởi tạo đối tượng bằng Abstract Factory:</h4>
          <p>Vì từ khóa <code>new</code> bắt buộc gọi tên lớp cụ thể, ta dùng <strong>Abstract Factory</strong>: <code>Application</code> chỉ gọi interface <code>ServiceFactory.makeSvc()</code> ở phía trên đường cong ranh giới (<em>Abstract side</em>); ở phía dưới đường cong (<em>Concrete side</em>), <code>ServiceFactoryImpl</code> khởi tạo <code>ConcreteImpl</code>. Mọi mũi tên phụ thuộc cắt qua đường cong ranh giới đều chỉ về phía <strong>Abstract</strong>!</p>
        `,
        keyTakeaway: "Ghi nhớ bộ 3 Design Patterns gắn liền với SOLID trong slide của cô Thái Minh: SRP -> Facade Pattern | OCP -> Strategy Pattern | DIP -> Abstract Factory Pattern."
      }
    ]
  },
  {
    id: "ch3",
    number: "Chapter 3",
    title: "Architectural Thinking & Modularity",
    titleVi: "Tư duy Kiến trúc, Phân tích Đánh đổi & Đo lường Mô-đun hóa",
    slidesCount: 30,
    loTags: ["L.O.1.2", "L.O.3.2"],
    hasMetricsCalculator: true,
    summary: "Sự dịch chuyển sang Technical Breadth, phân tích Trade-offs (Topic vs Queues), tránh Bottleneck Trap, 7 cấp độ Cohesion, công thức tính LCOM1/LCOM2 và Coupling (Ca, Ce) & Instability (I).",
    sections: [
      {
        id: "ch3-s1",
        title: "3.1. Architecture vs Design & The Knowledge Triangle",
        slideRef: "Chapter 3 • Slides 4–8",
        content: `
          <ul>
            <li><strong>Phá bỏ bức tường truyền thống:</strong> Thay vì Architect thiết kế rồi ném một chiều qua tường cho Developer, kiến trúc hiện đại đòi hỏi <strong>hợp tác hai chiều (collaboration)</strong> gắn kết bằng <em>Leadership</em> và <em>Mentoring</em>.</li>
            <li><strong>Knowledge Triangle (Kim tự tháp 3 tầng tri thức):</strong>
              <ol>
                <li><em>Stuff you know</em> (= <strong>Technical Depth</strong>: công nghệ/công cụ dùng hàng ngày).</li>
                <li><em>Stuff you know you don't know</em> (thứ bạn biết tên/nghe nói nhưng chưa có chuyên môn sâu).</li>
                <li><em>Stuff you don't know you don't know</em> (vùng lớn nhất: giải pháp hoàn hảo tồn tại nhưng bạn không hề biết).</li>
              </ol>
            </li>
            <li><strong>Technical Breadth = Tầng 1 + Tầng 2:</strong> Developer tập trung duy trì <strong>Technical Depth</strong>, còn Architect phải hy sinh bớt độ sâu để mở rộng <strong>Technical Breadth</strong> nhằm đánh giá đúng các lựa chọn và trade-offs cho từng bài toán.</li>
          </ul>
        `
      },
      {
        id: "ch3-s2",
        title: "3.2. Analyzing Trade-Offs (Topic vs Queues) & Business Drivers",
        slideRef: "Chapter 3 • Slides 9–15",
        content: `
          <p><em>"There are no right or wrong answers in architecture—only trade-offs."</em> (Neal Ford). Ví dụ kinh điển: Hệ thống đấu giá nơi <code>Bid Producer</code> gửi giá thầu tới <code>Bid Capture</code>, <code>Bid Tracking</code>, và <code>Bid Analytics</code>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Khía cạnh đánh giá</th><th>Topic (Publish-Subscribe)</th><th>Queues (Point-to-Point)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Kết nối &amp; Coupling</strong></td><td>1 kết nối duy nhất; Producer không biết ai nhận (<strong>Low coupling</strong>).</td><td>3 kết nối tới 3 queues; Producer biết rõ từng người nhận (<strong>Higher coupling</strong>).</td></tr>
                <tr><td><strong>Thêm service <code>Bid History</code> (S1)</strong></td><td><strong>Rất dễ (Extensible):</strong> Tự subscribe vào Topic, không sửa Producer.</td><td><strong>Khó hơn:</strong> Phải thêm queue mới và sửa code <code>Bid Producer</code>.</td></tr>
                <tr><td><strong>Bảo mật dữ liệu (S2)</strong></td><td>Kém hơn (mọi subscriber trên topic đọc chung dữ liệu).</td><td><strong>Tốt hơn:</strong> Phân quyền độc lập từng queue.</td></tr>
                <tr><td><strong>Hợp đồng dữ liệu riêng (S3)</strong></td><td>Kém: Bắt buộc <strong>homogeneous contract</strong> cho mọi consumer.</td><td><strong>Tốt hơn:</strong> Hỗ trợ <strong>heterogeneous contracts</strong> riêng cho từng consumer.</td></tr>
                <tr><td><strong>Monitoring &amp; Auto-scaling (S4)</strong></td><td>Không đếm được lượng tin tồn đọng của từng service.</td><td><strong>Tốt hơn:</strong> Giám sát &amp; scale độc lập từng queue/service.</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Business Drivers:</strong> Các yếu tố dẫn dắt thành công vận hành &amp; tài chính của công ty (doanh số, lưu lượng, số cửa hàng...). Architect phải dịch các business drivers này thành các <em>architectural characteristics</em>.</p>
        `
      },
      {
        id: "ch3-s3",
        title: "3.3. Balancing Architecture & Hands-On Coding (Bottleneck Trap)",
        slideRef: "Chapter 3 • Slides 16–17",
        content: `
          <ul>
            <li><strong>The Bottleneck Trap:</strong> Xảy ra khi Architect ôm code thuộc <strong>đường găng (critical path)</strong> hoặc framework lõi của dự án, biến mình thành nút thắt cổ chai làm cả đội phải chờ đợi.</li>
            <li><strong>Cách tránh Bottleneck Trap:</strong> Giao code critical path &amp; framework cho dev team làm chủ, còn Architect tự code một chức năng nghiệp vụ bình thường phục vụ cho <strong>1 đến 3 iterations tiếp theo</strong> (<em>1–3 iterations down the road</em>).</li>
            <li><strong>4 cách giữ Hands-on tại công ty:</strong> (1) Viết <strong>POCs</strong> thường xuyên để kiểm chứng quyết định kiến trúc; (2) Làm các <strong>technical debt / architecture stories</strong>; (3) Tham gia <strong>bug fixes</strong> trong iteration; (4) Viết công cụ <strong>automation / CLI tools / analyzers</strong> hỗ trợ team.</li>
          </ul>
        `
      },
      {
        id: "ch3-s4",
        title: "3.4. Modularity: 7 Levels of Cohesion, LCOM & Coupling/Instability",
        slideRef: "Chapter 3 • Slides 18–29",
        content: `
          <h4>7 Mức độ Cohesion (từ TỐT NHẤT đến TỆ NHẤT):</h4>
          <ol class="compact-list">
            <li><strong>Functional cohesion (Tốt nhất):</strong> Mọi phần đều thiết yếu để thực hiện duy nhất 1 chức năng.</li>
            <li><strong>Sequential cohesion:</strong> Output của phần tử trước là Input của phần tử sau.</li>
            <li><strong>Communicational cohesion:</strong> Cùng thao tác trên chung dữ liệu đầu vào/đầu ra (VD: lưu bản ghi vào DB rồi gửi email từ dữ liệu đó).</li>
            <li><strong>Procedural cohesion:</strong> Thực thi theo thứ tự quy trình bắt buộc.</li>
            <li><strong>Temporal cohesion:</strong> Gom nhóm chỉ vì chạy cùng thời điểm (VD: khởi tạo hàng loạt dịch vụ lúc <code>system startup</code>).</li>
            <li><strong>Logical cohesion:</strong> Liên quan về mặt phân loại logic nhưng chức năng hoàn toàn độc lập (VD: class <code>StringUtils</code> trong Java).</li>
            <li><strong>Coincidental cohesion (Tệ nhất):</strong> Nằm chung một file ngẫu nhiên không liên quan gì nhau.</li>
          </ol>
          <h4>Công thức LCOM1 &amp; LCOM2 (Chidamber &amp; Kemerer, 1991):</h4>
          <p>Với <code>M</code> phương thức, tổng số cặp <code>NP = \(M(M-1)) / (2)</code>. Gọi <code>P</code> là số cặp phương thức <strong>không dùng chung</strong> thuộc tính, <code>Q</code> là số cặp phương thức <strong>có dùng chung</strong> thuộc tính:</p>
          <ul>
            <li><code>LCOM1 = P</code></li>
            <li><code>LCOM2 = (P &ge; Q) ? (P - Q) : 0</code></li>
          </ul>
          <h4>Coupling (<code>C<sub>a</sub>, C<sub>e</sub></code>) &amp; Instability (<code>I</code>):</h4>
          <ul>
            <li><strong>Afferent coupling (<code>C<sub>a</sub></code>):</strong> Số kết nối đi vào (<em>incoming</em> — ai phụ thuộc vào tôi). Khuyến nghị <code>0 \&le; C<sub>a</sub> \&le; 500</code>. <code>C<sub>a</sub></code> cao &rarr; ổn định cao.</li>
            <li><strong>Efferent coupling (<code>C<sub>e</sub></code>):</strong> Số kết nối đi ra (<em>outgoing</em> — tôi gọi ai). Khuyến nghị <code>0 \&le; C<sub>e</sub> \&le; 20</code> (<code>C<sub>e</sub> > 20</code> cảnh báo mất ổn định).</li>
            <li><strong>Instability:</strong> <code>I = Ce / (Ce + Ca)</code>. Giá trị tốt nên nằm ở <strong><code>[0, 0.3]</code></strong> (rất ổn định) hoặc <strong><code>[0.7, 1.0]</code></strong> (rất linh hoạt ở tầng trên). <strong>Tránh vùng ổn định trung bình <code>(0.3, 0.7)</code>!</strong></li>
          </ul>
        `,
        examTrap: "Bẫy LCOM kinh điển ở Class C4 (Slide 24): Mũi tên method m2 gọi method m3 KHÔNG được tính là dùng chung thuộc tính! Chỉ đếm các cặp method cùng trỏ trực tiếp vào ít nhất 1 biến thuộc tính (attribute) chung."
      }
    ]
  },
  {
    id: "ch4",
    number: "Chapter 4",
    title: "Architecture Characteristics & Component Thinking",
    titleVi: "Đặc tính Kiến trúc (-ilities), Tư duy Thành phần & Architecture Quantum",
    slidesCount: 64,
    loTags: ["L.O.2.1", "L.O.2.2", "L.O.3.1", "L.O.3.2"],
    summary: "3 tiêu chí định nghĩa Architecture Characteristic, phân loại Operational/Structural/Cross-cutting & 7 nhóm ISO, dịch Domain Concerns sang -ilities, tránh Entity Trap và dùng Architecture Quantum để chọn Monolithic vs Distributed.",
    sections: [
      {
        id: "ch4-s1",
        title: "4.1. Defining & Categorizing Architecture Characteristics (ISO & Richards)",
        slideRef: "Chapter 4 • Slides 3–17",
        content: `
          <h4>3 Tiêu chí bắt buộc của một Architecture Characteristic:</h4>
          <ol class="compact-list">
            <li><strong>Specifies a non-domain design consideration</strong> (Explicit — Phi miền nghiệp vụ).</li>
            <li><strong>Influences some structural aspect of the design</strong> (Implicit — Tác động đến cấu trúc thiết kế).</li>
            <li><strong>Is critical or important to application success</strong> (Quan trọng sống còn — nên giữ danh sách càng ngắn càng tốt!).</li>
          </ol>
          <h4>3 Nhóm phân loại của Richards &amp; Ford:</h4>
          <ul>
            <li><strong>Operational:</strong> Availability, Continuity, Performance, Recoverability, Reliability/safety, Robustness, Scalability.</li>
            <li><strong>Structural:</strong> Configurability, Extensibility, Installability, Leverageability/reuse, Localization, Maintainability, Portability, Supportability, Upgradeability.</li>
            <li><strong>Cross-cutting:</strong> Accessibility, Archivability, Authentication, Authorization, Legal, Privacy, Security, Supportability, Usability/achievability.</li>
          </ul>
          <h4>7 Nhóm chất lượng theo chuẩn ISO (và các đặc tính con hay hỏi thi):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Nhóm ISO</th><th>Các Sub-characteristics bắt buộc nhớ</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Performance efficiency</strong></td><td>Time behavior, Resource utilization, Capacity</td></tr>
                <tr><td><strong>2. Compatibility</strong></td><td>Coexistence, Interoperability</td></tr>
                <tr><td><strong>3. Usability</strong></td><td>Appropriateness recognizability, Learnability, User error protection, Accessibility</td></tr>
                <tr><td><strong>4. Security</strong></td><td>Confidentiality, Integrity, Nonrepudiation, Accountability, Authenticity</td></tr>
                <tr><td><strong>5. Reliability</strong></td><td>Maturity, Availability, Fault tolerance, Recoverability</td></tr>
                <tr><td><strong>6. Maintainability</strong></td><td>Modularity, Reusability, Analyzability, Modifiability, Testability</td></tr>
                <tr><td><strong>7. Portability</strong></td><td>Adaptability, Installability, Replaceability</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Ưu tiên hóa Scenario:</strong> Kết hợp đánh giá <em>Importance for success</em> (do <strong>Customer/BA</strong> xếp hạng) và <em>Difficulty to achieve</em> (do <strong>Architect</strong> xếp hạng). Và luôn hướng tới <strong>"the least worst architecture"</strong> thay vì "the best architecture"!</p>
        `
      },
      {
        id: "ch4-s2",
        title: "4.2. Identifying Characteristics & Translating Domain Concerns",
        slideRef: "Chapter 4 • Slides 18–28",
        content: `
          <p>Architect khám phá đặc tính kiến trúc từ <strong>3 nguồn</strong>: (1) <em>Domain concerns</em>, (2) <em>Requirements</em> (VD: 1,000 sinh viên đăng ký tín chỉ dồn vào 10 phút cuối &rarr; burst scalability/elasticity), và (3) <em>Implicit domain knowledge</em>.</p>
          <h4>Bảng dịch Domain Concerns &rarr; Architecture Characteristics (Slide 21):</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Domain Concern</th><th>Architecture Characteristics</th></tr></thead>
              <tbody>
                <tr><td><strong>Mergers and acquisitions</strong></td><td>Interoperability, scalability, adaptability, extensibility</td></tr>
                <tr><td><strong>Time to market</strong></td><td><strong>Agility</strong> (= maintainability + testability + deployability)</td></tr>
                <tr><td><strong>User satisfaction</strong></td><td>Performance, availability, fault tolerance, testability, deployability, agility, security</td></tr>
                <tr><td><strong>Competitive advantage</strong></td><td>Agility, testability, deployability, scalability, availability, fault tolerance</td></tr>
                <tr><td><strong>Time and budget</strong></td><td>Simplicity, feasibility</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Worksheet Rule:</strong> Chọn tối đa <strong>7 driving characteristics</strong>, từ đó chọn ra <strong>Top 3</strong> quan trọng nhất. Ghi nhớ 2 đặc tính tổng hợp (<em>Composite characteristics</em>): <strong>Agility</strong> = Maintainability + Testability + Deployability; <strong>Reliability</strong> = Availability + Testability + Data integrity + Data consistency + Fault tolerance.</p>
        `
      },
      {
        id: "ch4-s3",
        title: "4.3. Component-Based Thinking, Entity Trap & Architecture Quantum",
        slideRef: "Chapter 4 • Slides 29–63",
        content: `
          <ul>
            <li><strong>Module vs Component:</strong> Module là <em>unit of implementation</em> (gom nhóm code tĩnh). Component là <em>runtime entity / unit of deployment</em> (dạng <em>Library</em> chạy chung địa chỉ bộ nhớ hoặc <em>Service</em> chạy tiến trình riêng). Một hệ thống Client-Server có thể chỉ có 2 modules nhưng có 11 components lúc chạy!</li>
            <li><strong>Chu trình lặp 5 bước tìm Component:</strong> <code>Identify initial components</code> &rarr; <code>Assign requirements</code> &rarr; <code>Analyze roles &amp; responsibilities</code> &rarr; <code>Analyze architecture characteristics</code> &rarr; <code>Restructure components</code> (lặp lại về bước 3).</li>
            <li><strong>Tránh Entity Trap Anti-pattern:</strong> Không được lấy mỗi bảng/thực thể tạo thành 1 lớp Manager (<code>CustomerManager</code>, <code>TicketManager</code>) — đó chỉ là ánh xạ ORM xuống DB khiến component phình to thành bãi rác chức năng. Hãy dùng <strong>Actor/Actions approach</strong> (RUP) hoặc <strong>Workflow approach</strong>!</li>
          </ul>
          <h4>Architecture Quantum — Quyết định Monolithic hay Distributed:</h4>
          <blockquote><strong>Architecture Quantum:</strong> "An independently deployable artifact with <strong>high functional cohesion</strong> and <strong>synchronous dynamic coupling</strong>."</blockquote>
          <ul>
            <li>Nếu toàn hệ thống dùng chung 1 tập đặc tính kiến trúc (<strong>1 Quantum</strong>) &rarr; chọn <strong>Monolithic</strong>.</li>
            <li>Nếu các components có đặc tính kiến trúc xung đột/khác biệt nhau (<strong>Multiple Quanta</strong>) &rarr; bắt buộc chọn <strong>Distributed</strong>.</li>
            <li><em>Lưu ý đếm Quanta:</em> Nhiều services nhưng dùng chung 1 Database hoặc gọi nhau đồng bộ (synchronous) thì vẫn bị gom chung thành <strong>1 Quantum</strong>! Muốn tách thành nhiều Quanta độc lập phải tách cả Database riêng và giao tiếp bất đồng bộ (async/sync process).</li>
          </ul>
        `,
        examTrap: "Đề thi rất hay cho sơ đồ 4–5 services cùng trỏ chung vào 1 Database và hỏi hệ thống này có bao nhiêu Architecture Quanta? Đáp án là 1 QUANTUM (vì Database dùng chung tạo synchronous coupling cản trở khả năng deploy và scale độc lập!)."
      }
    ]
  },
  {
    id: "ch5",
    number: "Chapter 5",
    title: "Architecture Styles (Monolithic & Distributed)",
    titleVi: "Các Kiểu Kiến trúc Phần mềm & Ma trận Đánh giá Sao",
    slidesCount: 96,
    loTags: ["L.O.2.1", "L.O.2.2", "L.O.3.2"],
    hasStylesMatrix: true,
    summary: "8 Fallacies of Distributed Computing, phân tích sâu 3 kiểu Monolithic (Layered, Pipeline, Microkernel) và 2 kiểu Distributed trọng tâm (Service-Based, Microservices) cùng bảng đối chiếu Star Ratings chuẩn xác.",
    sections: [
      {
        id: "ch5-s1",
        title: "5.1 & 5.2. Fundamental Patterns & 8 Fallacies of Distributed Computing",
        slideRef: "Chapter 5-1 • Slides 3–19",
        content: `
          <p><strong>Style vs Pattern:</strong> <em>Architecture style</em> là cấu trúc vĩ mô tổ chức UI, backend code &amp; datastore; <em>Architecture pattern</em> là giải pháp thiết kế cấp thấp hơn bên trong một style (như Saga, Sidecar, Circuit Breaker). Tránh anti-pattern <strong>Big Ball of Mud</strong> (cấu trúc hỗn loạn do thiếu quản trị chất lượng).</p>
          <h4>8 Fallacies of Distributed Computing (Bắt buộc nhớ đủ 8 điều):</h4>
          <div class="grid-2">
            <div class="info-card">
              <ol class="compact-list">
                <li><strong>#1: The Network Is Reliable</strong> (Cần timeouts, circuit breakers)</li>
                <li><strong>#2: Latency Is Zero</strong> (<code>T<sub>remote</sub> &gg; T<sub>local</sub></code>, cẩn thận granularity)</li>
                <li><strong>#3: Bandwidth Is Infinite</strong> (Tăng lưu lượng mạng khi chia nhỏ service)</li>
                <li><strong>#4: The Network Is Secure</strong> (Mọi endpoint đều phải xác thực Zero-Trust)</li>
              </ol>
            </div>
            <div class="info-card">
              <ol class="compact-list" start="5">
                <li><strong>#5: The Topology Never Changes</strong> (IP/pod đổi liên tục &rarr; cần Ops &amp; Service Discovery)</li>
                <li><strong>#6: There Is Only One Administrator</strong> (Phối hợp nhiều admin phức tạp)</li>
                <li><strong>#7: Transport Cost Is Zero</strong> (Chi phí tiền bạc thực tế cho hạ tầng, serialization, cloud bandwidth $$$)</li>
                <li><strong>#8: The Network Is Homogeneous</strong> (Thiết bị mạng đa hãng dễ gây packet loss)</li>
              </ol>
            </div>
          </div>
          <p><strong>3 thách thức phân tán khác:</strong> <em>Distributed logging</em> (log phân tán khó tìm root cause), <em>Distributed transactions</em> (ACID vs BASE eventual consistency), và <em>Contract maintenance &amp; versioning</em>.</p>
        `,
        examTrap: "Đừng nhầm Fallacy #2 (Latency Is Zero — nói về thời gian mili-giây truyền tin) với Fallacy #7 (Transport Cost Is Zero — nói về CHI PHÍ TIỀN BẠC $$$ cho hạ tầng mạng, serialization và băng thông!)."
      },
      {
        id: "ch5-s2",
        title: "5.3, 5.4 & 5.5. Monolithic Styles: Layered, Pipeline & Microkernel",
        slideRef: "Chapter 5-1 • Slides 20–50",
        content: `
          <h4>1. Layered Architecture (Technical Partitioning | Quanta = 1)</h4>
          <ul>
            <li>4 tầng chuẩn: <code>Presentation &rarr; Business &rarr; Persistence &rarr; Database</code> (3 biến thể đóng gói vật lý).</li>
            <li><strong>Layers of Isolation:</strong> Một tầng <strong>Closed</strong> bắt buộc request đi tuần tự qua nó không được nhảy cóc (giúp cô lập thay đổi). Khi thêm một <code>Services Layer</code> chứa shared objects nằm ngay dưới Business Layer, phải mở <code>Services Layer</code> thành <strong>Open</strong> để Business Layer có thể đi xuyên qua nó xuống Persistence Layer.</li>
            <li><strong>Architecture Sinkhole Anti-pattern (80-20 Rule):</strong> Request đi xuyên qua các tầng chỉ để CRUD đơn thuần không có business logic. Khoảng <strong>20%</strong> sinkholes là chấp nhận được, nhưng nếu lên tới <strong>80%</strong> &rarr; Layered không phù hợp!</li>
          </ul>
          <h4>2. Pipeline Architecture / Pipes &amp; Filters (Technical Partitioning | Quanta = 1)</h4>
          <ul>
            <li><strong>Pipes:</strong> Kênh truyền một chiều (<em>unidirectional</em>), điểm-nối-điểm (<em>point-to-point</em>), payload nhỏ.</li>
            <li><strong>4 loại Filters:</strong> (1) <strong>Producer</strong> (nguồn phát outbound-only), (2) <strong>Transformer</strong> (biến đổi dữ liệu — giống <code>map</code>), (3) <strong>Tester</strong> (kiểm tra tiêu chí lọc — giống <code>reduce/filter</code>), (4) <strong>Consumer</strong> (điểm cuối lưu DB hoặc hiển thị UI).</li>
          </ul>
          <h4>3. Microkernel / Plug-In Architecture (Domain &amp; Technical Partitioning | Quanta = 1)</h4>
          <ul>
            <li>Gồm <strong>Core System</strong> (chứa logic tối thiểu ổn định, viết dạng Layered hoặc Modular Monolith) + <strong>Plug-In Components</strong> (độc lập với nhau, cô lập tính năng mở rộng/dễ biến động).</li>
            <li>Plug-in kết nối point-to-point dạng <em>Compile-based</em> hoặc <em>Runtime-based</em> (OSGi, Penrose, Jigsaw cho Java; Prism cho .NET), hoặc qua REST/Messaging. Core quản lý plug-ins qua <strong>Plug-in Registry</strong> (HashMap nội bộ hoặc ZooKeeper/Consul) và giao tiếp theo <strong>Standard Contract</strong>.</li>
          </ul>
        `
      },
      {
        id: "ch5-s3",
        title: "5.6. Service-Based Architecture — SBA (Pragmatic Distributed)",
        slideRef: "Chapter 5-2 • Slides 3–19",
        content: `
          <ul>
            <li><strong>Topology cơ bản:</strong> UI triển khai riêng + <strong>4 đến 12 coarse-grained domain services (trung bình ~7 services)</strong> triển khai riêng + <strong>1 Database tập trung dùng chung</strong> (có thể thêm API Gateway/Proxy ở giữa).</li>
            <li><strong>Ưu điểm thực dụng:</strong> Độ mịn hạt thô (<em>coarse-grained</em>) cho phép dùng giao dịch <strong>ACID truyền thống</strong> (commit/rollback) đảm bảo toàn vẹn dữ liệu tốt hơn hẳn BASE của Microservices, chi phí rẻ (4&starf;) và không có đặc tính nào bị 1&starf;!</li>
            <li><strong>Logical Database Partitioning:</strong> Tuyệt đối KHÔNG gom tất cả entity classes vào 1 thư viện dùng chung duy nhất (<code>single_shared_lib</code>) vì sửa 1 bảng sẽ ép redeploy mọi services. Phải tách thành từng thư viện entity theo miền (<code>order_entities_lib</code>, <code>invoicing_entities_lib</code>...) khớp với schema logic trong DB!</li>
          </ul>
        `
      },
      {
        id: "ch5-s4",
        title: "5.7. Microservices Architecture Style",
        slideRef: "Chapter 5-2 • Slides 20–44",
        content: `
          <ul>
            <li><strong>Triết lý DDD Bounded Context:</strong> Mục tiêu tối thượng là <strong>High Decoupling</strong> &rarr; ưu tiên <strong>duplication over reuse</strong>. Mỗi service chạy tiến trình/container riêng và sở hữu <strong>Database riêng (Data Isolation)</strong>.</li>
            <li><strong>3 tiêu chí chỉnh Granularity:</strong> <em>Purpose</em> (1 chức năng gắn kết cao), <em>Transactions</em> (cần giao dịch chung thì gom lại: <em>"Don't do transactions in microservices—fix granularity instead!"</em>), <em>Choreography</em> (gọi nhau quá nhiều thì gộp lại giảm chi phí mạng).</li>
            <li><strong>Operational Reuse:</strong> Dùng <strong>Sidecar pattern</strong> gắn kèm mỗi service để xử lý logging/monitoring/circuit-breaker; nối các sidecars qua <strong>Service Plane</strong> tạo thành <strong>Service Mesh</strong> (tích hợp <strong>Service Discovery</strong> tạo Elasticity 5&starf;).</li>
            <li><strong>UI &amp; Giao tiếp:</strong> Monolithic UI hoặc <strong>Microfrontend</strong>. Giao tiếp theo kiểu <strong>Protocol-aware heterogeneous interoperability</strong> (không có ESB trung tâm, hỗ trợ đa ngôn ngữ <em>polyglot</em>).</li>
            <li><strong>Choreography vs Orchestration &amp; Saga:</strong> Choreography không có trung tâm điều phối (decoupled cao nhưng khó xử lý lỗi); Orchestration dùng <em>localized mediator</em> cho 1 workflow phức tạp. Khi bắt buộc giao dịch xuyên service, dùng <strong>Saga Pattern</strong> với các <strong>compensating transactions</strong> để hoàn tác khi gặp lỗi.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "ch6",
    number: "Chapter 6",
    title: "Documenting Software Architecture",
    titleVi: "Tài liệu hóa Kiến trúc theo Phương pháp Views and Beyond",
    slidesCount: 69,
    loTags: ["L.O.4.1", "L.O.4.2"],
    summary: "Phương pháp Views & Beyond, cấu trúc gói tài liệu, đối tượng độc giả và quy tắc ký hiệu chuẩn mực cho 3 nhóm góc nhìn: Module Views (DSM, UML), Component-and-Connector Views (Ports, Connectors) & Allocation Views (Deployment, Install, Work Assignment).",
    sections: [
      {
        id: "ch6-s1",
        title: "6.1. Views and Beyond Method, Uses & Package Structure",
        slideRef: "Chapter 6 • Slides 3–14",
        content: `
          <blockquote>"Architecture is design, but not all design is architectural." — "Documentation speaks for the architect."</blockquote>
          <ul>
            <li><strong>Tính chất kép:</strong> Vừa <strong>Prescriptive</strong> (quy định ràng buộc cho quyết định tương lai) vừa <strong>Descriptive</strong> (mô tả các quyết định đã chốt).</li>
            <li><strong>3 Công dụng nền tảng:</strong> (1) <em>Education</em> (đào tạo người mới), (2) <em>Communication among stakeholders</em>, (3) <em>Basis for system analysis and construction</em>.</li>
            <li><strong>5 phần trong tài liệu CỦA MỘT VIEW (Slide 12):</strong> (1) <em>Primary presentation</em> (sơ đồ chính), (2) <em>Element catalog</em>, (3) <em>Interfaces &amp; behavior specification</em>, (4) <em>Variability guide</em>, (5) <em>Rationale &amp; design info</em>.</li>
            <li><strong>4 phần trong tài liệu BEYOND VIEWS / APPLIES TO ALL VIEWS (Slide 13):</strong> (1) <em>Introduction &amp; Reader's guide</em>, (2) <em>How views relate to one another &amp; whole system</em>, (3) <em>Overall constraints &amp; rationale</em>, (4) <em>Management info</em>.</li>
          </ul>
        `
      },
      {
        id: "ch6-s2",
        title: "6.2. Module Views (Units of Implementation)",
        slideRef: "Chapter 6 • Slides 15–31",
        content: `
          <ul>
            <li><strong>Bản chất:</strong> Mô tả cấu trúc tĩnh của các <strong>units of implementation</strong> (classes, packages, layers, subsystems, data entities). Không bộ tài liệu nào hoàn chỉnh nếu thiếu ít nhất 1 Module View!</li>
            <li><strong>3 Quan hệ chuẩn:</strong> <code>is-part-of</code> (aggregation), <code>depends-on</code> (dependency), <code>is-a</code> (inheritance/realization).</li>
            <li><strong>Visibility of interfaces:</strong> Hoặc module cha tự cung cấp interface riêng ẩn kín toàn bộ submodules (<em>Encapsulation - Fig 1.1a</em>), hoặc module tổng hợp phơi bày có chọn lọc một tập con interfaces của submodules ra ngoài (<em>Fig 1.1b</em>).</li>
            <li><strong>Giới hạn quan trọng:</strong> Module View dùng cho construction, impact analysis (modifiability/reusability) và communication, nhưng <strong>KHÔNG dùng để phân tích chất lượng runtime</strong> như performance hay reliability!</li>
            <li><strong>4 loại Ký hiệu:</strong> Informal (box-and-line, danh sách văn bản), UML (Class, Package, <code>&laquo;stereotype&raquo;</code>), <strong>Dependency Structure Matrix (DSM)</strong> (ma trận vuông <code>N \&times; N</code>, trong Fig 2.9 cột = <code>using module</code>, hàng = <code>used module</code>), và <strong>ERD</strong> (cho mô hình dữ liệu).</li>
          </ul>
        `
      },
      {
        id: "ch6-s3",
        title: "6.3. Component-and-Connector (C&C) Views (Units of Execution)",
        slideRef: "Chapter 6 • Slides 32–46",
        content: `
          <ul>
            <li><strong>Bản chất:</strong> Mô tả các phần tử hiện diện lúc chạy (<strong>units of execution / runtime</strong>) để phân tích <strong>Performance, Reliability, Availability</strong>.</li>
            <li><strong>Elements &amp; Relations:</strong> <strong>Components</strong> (processes, clients, servers, data stores) giao tiếp qua các <strong>Ports</strong>; <strong>Connectors</strong> (client-server, DB access, publish-subscribe) có các <strong>Roles</strong>. Quan hệ bao gồm <strong>Attachments</strong> (gắn Port vào Role) và <strong>Interface delegation</strong>.</li>
            <li><strong>5 Ràng buộc Hình học Bắt buộc:</strong>
              <ol class="compact-list">
                <li>Component <strong>CHỈ ĐƯỢC gắn vào Connector</strong>, cấm gắn trực tiếp vào Component khác!</li>
                <li>Connector <strong>CHỈ ĐƯỢC gắn vào Component</strong>, cấm gắn trực tiếp vào Connector khác!</li>
                <li>Attachment chỉ hợp lệ giữa Port và Role tương thích.</li>
                <li>Interface delegation chỉ hợp lệ giữa 2 ports (hoặc 2 roles) tương thích.</li>
                <li>Connector không bao giờ được đứng cô lập một mình.</li>
              </ol>
            </li>
            <li><strong>Quy tắc vàng vẽ UML cho C&amp;C (Slide 46):</strong>
              <ul>
                <li>Biểu diễn C&amp;C components bằng <strong>UML component instances</strong> (có dấu hai chấm như <code>Main: Account Server</code>, <code>:Account Database</code>) và <strong>luôn vẽ tường minh các ô vuông Ports</strong> trên viền component.</li>
                <li><strong>Simple connector</strong> vẽ bằng đường thẳng (gắn stereotype như <code>&laquo;DB Access&raquo;</code> và nhãn role ở 2 đầu).</li>
                <li><strong>Rich / Complex connector</strong> (như Publish-Subscribe bus) nên vẽ thành <strong>một UML Component</strong> có các ports <code>Pub</code>/<code>Sub</code> riêng!</li>
                <li><strong>Chỉ dùng ký hiệu Lollipop/Socket cho duy nhất connector kiểu <code>call-return</code>!</strong> Không bao giờ nối dây thẳng vào thân hộp component mà phải nối vào Port.</li>
              </ul>
            </li>
          </ul>
        `,
        examTrap: "Hai bẫy UML C&C cực hay ra thi: (1) Dùng lollipop/socket cho Publish-Subscribe là SAI (chỉ dùng cho call-return); (2) Vẽ 2 Components nối thẳng vào nhau không qua Connector hoặc nối dây không đi qua Port là SAI chuẩn C&C!"
      },
      {
        id: "ch6-s4",
        title: "6.4. Allocation Views: Deployment, Install & Work Assignment",
        slideRef: "Chapter 6 • Slides 47–68",
        content: `
          <p>Allocation Views ánh xạ các phần tử phần mềm sang các <strong>phần tử môi trường phi phần mềm (nonsoftware environmental elements)</strong> qua quan hệ <code>Allocated-to</code>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Allocation Style</th><th>Ánh xạ từ &rarr; sang</th><th>Quan hệ &amp; Ký hiệu UML đặc trưng</th><th>Mục đích sử dụng</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Deployment Style</strong></td>
                  <td><strong>C&amp;C elements</strong> &rarr; <strong>Hardware platform</strong> (CPU, RAM, Disk/RAID, Network)</td>
                  <td><code>Allocated-to</code>, <code>Migrates-to</code> (kèm <em>Migration trigger</em>). UML Node 3D, <code>&laquo;execution environment&raquo;</code>, <code>&laquo;deploy&raquo;</code>.</td>
                  <td>Phân tích <strong>performance, availability, reliability, security</strong> &amp; ước tính chi phí mua phần cứng.</td>
                </tr>
                <tr>
                  <td><strong>2. Install Style</strong></td>
                  <td><strong>C&amp;C components</strong> &rarr; <strong>Production file system</strong> (folders, JAR, WAR, EAR, logs, configs)</td>
                  <td><code>Allocated-to</code>, <code>Containment</code> (cây thư mục <code>is-contained-in</code>). UML <code>&laquo;artifact&raquo;</code> và mũi tên <strong><code>&laquo;manifest&raquo;</code></strong>.</td>
                  <td>Xây dựng thủ tục build &amp; deploy, tìm file lỗi trên production, đóng gói product line, thiết kế <em>automatic updates</em>.</td>
                </tr>
                <tr>
                  <td><strong>3. Work Assignment Style</strong></td>
                  <td><strong>Modules</strong> (từ Module View!) &rarr; <strong>Organizational units</strong> (teams, developers, subcontractors)</td>
                  <td><code>Allocated-to</code> (thường giới hạn 1 module giao cho 1 team). Biểu diễn chủ yếu bằng <strong>Bảng (Tabular notation)</strong>.</td>
                  <td>Hoạch định nhân sự, khớp kỹ năng (skill set), giao quyền build &amp; charter cho từng team, onboarding người mới.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Chú ý sự khác biệt cực tinh tế: Deployment Style và Install Style lấy phần tử phần mềm từ C&C VIEW, riêng Work Assignment Style lấy phần tử phần mềm là MODULES từ MODULE VIEW!"
      }
    ]
  }
];

window.SA_STYLES_MATRIX = {
  characteristics: [
    { key: "partitioning", label: "Partitioning Type", isText: true },
    { key: "quanta", label: "Number of Quanta", isText: true },
    { key: "deployability", label: "Deployability" },
    { key: "elasticity", label: "Elasticity" },
    { key: "evolutionary", label: "Evolutionary" },
    { key: "faultTolerance", label: "Fault Tolerance" },
    { key: "modularity", label: "Modularity" },
    { key: "overallCost", label: "Overall Cost (5★ = Cheapest)" },
    { key: "performance", label: "Performance" },
    { key: "reliability", label: "Reliability" },
    { key: "scalability", label: "Scalability" },
    { key: "simplicity", label: "Simplicity" },
    { key: "testability", label: "Testability" }
  ],
  styles: [
    {
      id: "layered",
      name: "Layered",
      category: "Monolithic",
      partitioning: "Technical",
      quanta: "1",
      deployability: 1,
      elasticity: 1,
      evolutionary: 1,
      faultTolerance: 1,
      modularity: 1,
      overallCost: 5,
      performance: 2,
      reliability: 3,
      scalability: 1,
      simplicity: 5,
      testability: 2,
      bestFor: "Ứng dụng nhỏ/vừa, ngân sách & thời gian hẹp (Time & Budget), đội ngũ quen thuộc mô hình phân tầng truyền thống, ít thay đổi cấu trúc lớn."
    },
    {
      id: "pipeline",
      name: "Pipeline",
      category: "Monolithic",
      partitioning: "Technical",
      quanta: "1",
      deployability: 2,
      elasticity: 1,
      evolutionary: 3,
      faultTolerance: 1,
      modularity: 3,
      overallCost: 5,
      performance: 2,
      reliability: 3,
      scalability: 1,
      simplicity: 5,
      testability: 3,
      bestFor: "Xử lý dữ liệu tuyến tính một chiều qua nhiều bước lọc/biến đổi độc lập (ETL, trình biên dịch, Unix shell, luồng dữ liệu telemetry/streaming)."
    },
    {
      id: "microkernel",
      name: "Microkernel",
      category: "Monolithic",
      partitioning: "Domain & Technical",
      quanta: "1",
      deployability: 3,
      elasticity: 1,
      evolutionary: 3,
      faultTolerance: 1,
      modularity: 3,
      overallCost: 5,
      performance: 3,
      reliability: 3,
      scalability: 1,
      simplicity: 4,
      testability: 3,
      bestFor: "Sản phẩm đóng gói hoặc hệ thống có luồng lõi chuẩn kết hợp nhiều tính năng/quy tắc tùy biến dễ biến động (IDEs, trình duyệt, tính thuế/bảo hiểm)."
    },
    {
      id: "sba",
      name: "Service-Based",
      category: "Distributed",
      partitioning: "Domain",
      quanta: "1 to many",
      deployability: 4,
      elasticity: 2,
      evolutionary: 3,
      faultTolerance: 4,
      modularity: 4,
      overallCost: 4,
      performance: 3,
      reliability: 4,
      scalability: 3,
      simplicity: 3,
      testability: 4,
      bestFor: "Hệ thống nghiệp vụ doanh nghiệp thực dụng, thiết kế theo DDD nhưng vẫn cần giao dịch ACID mạnh mẽ và tránh chi phí/độ phức tạp của Microservices."
    },
    {
      id: "microservices",
      name: "Microservices",
      category: "Distributed",
      partitioning: "Domain",
      quanta: "1 to many",
      deployability: 4,
      elasticity: 5,
      evolutionary: 5,
      faultTolerance: 4,
      modularity: 5,
      overallCost: 1,
      performance: 2,
      reliability: 4,
      scalability: 5,
      simplicity: 1,
      testability: 4,
      bestFor: "Hệ thống quy mô lớn cần tốc độ tiến hóa (Evolutionary), mở rộng tự động (Elasticity & Scalability) và cô lập miền (Bounded Context) tối đa."
    }
  ]
};
