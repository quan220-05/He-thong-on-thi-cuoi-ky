window.SA_CASESTUDIES = [
  {
    id: "cs-01",
    chapter: "ch2",
    lo: "L.O.1.1",
    timeMinutes: 15,
    title: "Case 1: SRP & Facade Pattern — Refactoring OrderService & Hotel Keeper",
    slideRef: "Chapter 2.1 • Slides 14–15",
    promptEn: `Part A: Review the following Java class from Slide 14:
public class OrderService {
    public void createOrder(Order order) { /* Save order to DB */ }
    public void processPayment(Order order) { /* Charge credit card */ }
    public void sendConfirmationEmail(Order order) { /* Send email to customer */ }
}
1. Explain why this design violates the Single Responsibility Principle (SRP) in terms of organizational Actors.
2. Refactor the design so it satisfies SRP while providing a convenient unified entry point for callers using the Facade pattern.

Part B (Slide 15): A hotel has Vegetarian, Non-Vegetarian, and Omnivore restaurants, each with its own menu. A client only interacts with a HotelKeeper to request whichever menu they want without knowing the internal restaurant classes. Sketch the class structure satisfying SRP + Facade.`,
    contextVi: "Bài tập thực hành trực tiếp trên lớp của cô Thái Minh về nhận diện vi phạm SRP theo Actor và áp dụng mẫu thiết kế Facade.",
    rubric: [
      "Chỉ rõ 3 Actors độc lập tương ứng 3 lý do thay đổi của OrderService (Order Ops/DBA, Finance/Payment team, Marketing/Customer Care).",
      "Tách thành 3 lớp hành vi độc lập không biết nhau (OrderRepository, PaymentProcessor, ConfirmationEmailSender).",
      "Áp dụng đúng Facade Pattern (OrderFacade) khởi tạo/ủy quyền xuống 3 lớp con để client dễ gọi.",
      "Thiết kế đúng bài toán HotelKeeper (Facade) đóng gói VegRestaurant, NonVegRestaurant, OmnivoreRestaurant."
    ],
    solutionHtml: `
      <h4>1. Phân tích vi phạm SRP theo Actor (Part A)</h4>
      <p>Theo định nghĩa của Robert C. Martin: <em>"A module should be responsible to one, and only one, actor."</em> Lớp <code>OrderService</code> vi phạm nghiêm trọng SRP vì chịu trách nhiệm trước <strong>3 Actors khác nhau</strong>:</p>
      <ul>
        <li><code>createOrder()</code> &rarr; Phục vụ đội <strong>Database / Order Management (CTO/DBA)</strong> (thay đổi khi đổi schema lưu trữ đơn hàng).</li>
        <li><code>processPayment()</code> &rarr; Phục vụ bộ phận <strong>Tài chính / Thanh toán (CFO)</strong> (thay đổi khi đổi cổng thanh toán, phí thẻ, quy định PCI).</li>
        <li><code>sendConfirmationEmail()</code> &rarr; Phục vụ bộ phận <strong>Chăm sóc khách hàng / Marketing (COO/CMO)</strong> (thay đổi khi đổi template HTML email, SMTP provider).</li>
      </ul>
      <h4>2. Refactoring chuẩn với SRP + Facade Pattern (Java)</h4>
      <pre><code>public class OrderRepository {
    public void saveOrder(Order order) { /* Persist order */ }
}

public class PaymentProcessor {
    public void chargeCreditCard(Order order) { /* Process payment */ }
}

public class OrderEmailNotifier {
    public void sendConfirmation(Order order) { /* Send email */ }
}

// Facade: Giữ giao diện gọn nhẹ cho Client, không chứa logic nghiệp vụ trực tiếp
public class OrderFacade {
    private final OrderRepository repository = new OrderRepository();
    private final PaymentProcessor payment = new PaymentProcessor();
    private final OrderEmailNotifier notifier = new OrderEmailNotifier();

    public void placeOrder(Order order) {
        repository.saveOrder(order);
        payment.chargeCreditCard(order);
        notifier.sendConfirmation(order);
    }
}</code></pre>
      <h4>3. Thiết kế bài toán Hotel Keeper (Part B)</h4>
      <ul>
        <li>Interface <code>Restaurant { Menu getMenu(); }</code></li>
        <li>3 lớp riêng biệt đảm bảo SRP (mỗi bếp tự quản lý thực đơn riêng): <code>VegRestaurant</code>, <code>NonVegRestaurant</code>, <code>OmnivoreRestaurant</code>.</li>
        <li>Lớp <code>HotelKeeper</code> (Facade) cung cấp <code>getVegMenu()</code>, <code>getNonVegMenu()</code>, <code>getOmnivoreMenu()</code> &rarr; Client chỉ giao tiếp với <code>HotelKeeper</code> mà hoàn toàn tách rời khỏi các lớp nhà hàng bên trong.</li>
      </ul>
    `
  },
  {
    id: "cs-02",
    chapter: "ch2",
    lo: "L.O.1.1",
    timeMinutes: 15,
    title: "Case 2: OCP — E-Commerce Payment System & Financial Report Architecture",
    slideRef: "Chapter 2.1 • Slides 19–32",
    promptEn: `Consider an online payment system used by an e-commerce platform (Slide 32). It currently supports Credit Card, Bank Transfer, and E-Wallet payments. Over time, new payment methods (e.g., Crypto, Buy-Now-Pay-Later) will be introduced, and existing ones may change internal rules. However, the overall payment workflow (validating order -> initiating payment -> confirming result) remains stable.
1. Design the classes/interfaces using the Strategy Pattern to satisfy the Open-Closed Principle (OCP).
2. Explain how OCP is elevated to the Architectural Component level (as in the Web & Black-and-White Print Financial Report case study) using SRP + DIP.`,
    contextVi: "Kết hợp cả 2 cấp độ của OCP trong bài giảng: cấp OOP Class Design (Strategy Pattern) và cấp Component Architecture (Dependency Hierarchy bảo vệ Interactor).",
    rubric: [
      "Định nghĩa interface trừu tượng PaymentStrategy tách rời khỏi lớp ngữ cảnh/workflow ổn định.",
      "Cài đặt các Concrete Strategies (CreditCardPayment, BankTransferPayment, EWalletPayment) hoán đổi được cho nhau.",
      "Chứng minh khi thêm phương thức mới chỉ cần thêm class mới (open for extension), không sửa code PaymentService (closed for modification).",
      "Giải thích quy tắc bảo vệ cấp kiến trúc: 'Nếu A cần được bảo vệ khỏi thay đổi của B thì B phải phụ thuộc vào A' (bảo vệ Interactor)."
    ],
    solutionHtml: `
      <h4>1. Thiết kế OOP thỏa mãn OCP bằng Strategy Pattern</h4>
      <pre><code>// Abstraction (Closed for modification)
public interface PaymentStrategy {
    PaymentResult pay(Order order);
}

// Concrete Strategies (Open for extension)
public class CreditCardPayment implements PaymentStrategy {
    public PaymentResult pay(Order order) { /* Charge card */ }
}
public class BankTransferPayment implements PaymentStrategy {
    public PaymentResult pay(Order order) { /* Transfer via Napas/IBFT */ }
}
public class EWalletPayment implements PaymentStrategy {
    public PaymentResult pay(Order order) { /* Charge MoMo/ZaloPay */ }
}

// Context giữ Workflow ổn định - KHÔNG CẦN SỬA CODE khi thêm CryptoPayment!
public class PaymentWorkflowService {
    public Receipt checkout(Order order, PaymentStrategy strategy) {
        validateOrder(order);
        PaymentResult res = strategy.pay(order);
        return confirmResult(order, res);
    }
}</code></pre>
      <h4>2. Nâng lên cấp độ Kiến trúc (Architectural OCP — Financial Report)</h4>
      <ul>
        <li><strong>Bước 1 (Áp dụng SRP):</strong> Tách quá trình tính toán dữ liệu báo cáo (<code>FinancialReportInteractor</code>) khỏi quá trình trình bày dữ liệu lên Web đỏ/cuộn (<code>ScreenPresenter</code>) và Máy in trắng đen phân trang (<code>PrintPresenter</code>).</li>
        <li><strong>Bước 2 (Áp dụng DIP):</strong> Đặt các interfaces <code>FinancialReportRequester</code>, <code>FinancialDataGateway</code>, <code>FinancialReportPresenter</code> sao cho <strong>mọi mũi tên phụ thuộc từ Database, Controller, Presenters và Views đều trỏ một chiều về phía <code>Interactor</code></strong>.</li>
        <li><strong>Kết quả:</strong> <code>Interactor</code> (chứa business rules cấp cao nhất) nằm ở đỉnh phân cấp bảo vệ — thêm <code>ExcelReport</code> hay <code>MobileView</code> hoàn toàn không chạm tới một dòng code nào của <code>Interactor</code>!</li>
      </ul>
    `
  },
  {
    id: "cs-03",
    chapter: "ch2",
    lo: "L.O.1.1",
    timeMinutes: 15,
    title: "Case 3: ISP & LSP — OfficeDevice Refactoring & Subtype Substitutability",
    slideRef: "Chapter 2.2 • Slides 6–9 & 19",
    promptEn: `Part A (Slide 19): You are given:
public interface OfficeDevice {
    void print();
    void scan();
    void fax();
}
Implemented by Printer (print only), Scanner (scan only), and MultiFunctionPrinter (print, scan, fax).
1. Explain why this violates ISP (and potentially LSP if unsupported methods throw exceptions), and discuss its impact in statically typed languages like Java.
2. Redesign the interfaces and classes to comply with ISP.

Part B: Explain why Square inheriting from Rectangle violates LSP and how to fix it.`,
    contextVi: "Bài tập kết hợp ISP (OfficeDevice) và LSP (Rectangle/Square) từ Chapter 2.2.",
    rubric: [
      "Giải thích rõ vi phạm ISP: ép Printer và Scanner phụ thuộc và cài đặt các hàm chúng không dùng.",
      "Nêu rõ hậu quả trong ngôn ngữ kiểu tĩnh (Java): sửa chữ ký fax() buộc phải recompile & redeploy cả Printer và các client chỉ in ấn.",
      "Viết code tách thành 3 interfaces nhỏ Printable, Scannable, Faxable và cho MultiFunctionPrinter implements cả 3.",
      "Giải thích vi phạm bất biến hành vi (independently mutable width/height) ở Square extends Rectangle và cách tách chung qua interface Shape."
    ],
    solutionHtml: `
      <h4>1. Phân tích vi phạm &amp; Tái thiết kế OfficeDevice (Part A)</h4>
      <ul>
        <li><strong>Vi phạm ISP:</strong> <code>OfficeDevice</code> là một <em>"fat interface"</em> ép <code>Printer</code> mang hành lý thừa (<code>scan</code>, <code>fax</code>). Trong Java (statically typed), nếu thêm tham số vào <code>fax(String number)</code>, lớp <code>Printer</code> và mọi module import <code>OfficeDevice</code> đều bị ép biên dịch và triển khai lại.</li>
        <li><strong>Nguy cơ vi phạm LSP:</strong> Nếu <code>Printer.fax()</code> ném <code>UnsupportedOperationException</code>, một client nhận kiểu <code>OfficeDevice</code> gọi <code>device.fax()</code> sẽ bị crash lúc runtime!</li>
      </ul>
      <pre><code>public interface Printable { void print(); }
public interface Scannable { void scan(); }
public interface Faxable   { void fax(); }

public class Printer implements Printable {
    public void print() { /* ... */ }
}
public class Scanner implements Scannable {
    public void scan() { /* ... */ }
}
public class MultiFunctionPrinter implements Printable, Scannable, Faxable {
    public void print() { /* ... */ }
    public void scan()  { /* ... */ }
    public void fax()   { /* ... */ }
}</code></pre>
      <h4>2. Khắc phục vi phạm LSP ở Rectangle / Square (Part B)</h4>
      <p>Trong toán học hình vuông là hình chữ nhật, nhưng trong OOP <strong>hành vi (behavior) của đối tượng mới quyết định quan hệ kế thừa</strong>: <code>Rectangle</code> có bất biến là <code>width</code> và <code>height</code> thay đổi độc lập, còn <code>Square</code> không thỏa bất biến đó. <strong>Cách sửa:</strong> Không cho <code>Square extends Rectangle</code>; tạo interface bất biến chung <code>Shape { int calculateArea(); }</code> để <code>Rectangle</code> và <code>Square</code> thực thi độc lập!</p>
    `
  },
  {
    id: "cs-04",
    chapter: "ch2",
    lo: "L.O.1.1",
    timeMinutes: 20,
    title: "Case 4: DIP & Abstract Factory — Cross-Platform Notification System",
    slideRef: "Chapter 2.2 • Slides 29–33",
    promptEn: `You are developing a cross-platform notification system for an enterprise application (Slide 33). The system must support different platforms (e.g., Web and Mobile). Each platform requires a consistent family of notification services:
• Email notification
• SMS notification
1. Design the system using the Abstract Factory pattern so that it strictly complies with the Dependency Inversion Principle (DIP).
2. Draw/describe the architectural boundary line and explain how Abstract Factory enforces DIP even during concrete object creation.`,
    contextVi: "Bài tập trọng tâm cuối Chương 2 của cô Thái Minh: Dùng Abstract Factory giải quyết bài toán từ khóa `new` vi phạm DIP.",
    rubric: [
      "Tạo 2 abstract product interfaces: EmailNotification và SmsNotification.",
      "Tạo abstract factory interface NotificationFactory có 2 phương thức tạo họ sản phẩm tương ứng.",
      "Tạo 2 nhánh concrete factories (WebNotificationFactory, MobileNotificationFactory) và 4 concrete products.",
      "Vẽ/mô tả đường cong Architectural Boundary: mọi phụ thuộc mã nguồn từ phía Concrete đều trỏ một chiều sang phía Abstract; EnterpriseApp không hề chứa từ khóa `new` tới bất kỳ lớp Web/Mobile cụ thể nào."
    ],
    solutionHtml: `
      <h4>1. Sơ đồ Ranh giới Kiến trúc (Abstract vs Concrete Boundary)</h4>
      <pre><code>[ ABSTRACT SIDE - High-level Policy &amp; Interfaces ]
  EnterpriseApp  ---uses---&gt;  &lt;&lt;interface&gt;&gt; EmailNotification
        |        ---uses---&gt;  &lt;&lt;interface&gt;&gt; SmsNotification
        +--------uses------&gt;  &lt;&lt;interface&gt;&gt; NotificationFactory
                                (+createEmail(), +createSms())
==================== ARCHITECTURAL BOUNDARY (All arrows point UP ▲) ====================
[ CONCRETE SIDE - Volatile Platform Details ]
  WebNotificationFactory    --implements--▲ NotificationFactory
     +--creates--&gt; WebEmailNotification, WebSmsNotification (--implements--▲ interfaces)
  MobileNotificationFactory --implements--▲ NotificationFactory
     +--creates--&gt; MobileEmailNotification, MobileSmsNotification (--implements--▲ interfaces)</code></pre>
      <h4>2. Cài đặt Java minh họa</h4>
      <pre><code>public interface EmailNotification { void sendEmail(String to, String msg); }
public interface SmsNotification   { void sendSms(String phone, String msg); }

public interface NotificationFactory {
    EmailNotification createEmailNotification();
    SmsNotification createSmsNotification();
}

// High-level module: KHÔNG HỀ nhắc tên bất kỳ class cụ thể Web/Mobile nào!
public class EnterpriseApp {
    private final EmailNotification emailSvc;
    private final SmsNotification smsSvc;

    public EnterpriseApp(NotificationFactory factory) {
        this.emailSvc = factory.createEmailNotification();
        this.smsSvc = factory.createSmsNotification();
    }
}</code></pre>
      <h4>3. Giải thích cách Abstract Factory bảo toàn DIP</h4>
      <p>Trong hầu hết ngôn ngữ OOP, lệnh khởi tạo <code>new WebEmailNotification()</code> tạo ra phụ thuộc mã nguồn trực tiếp vào lớp cụ thể dễ biến động (vi phạm quy tắc 1 &amp; 4 của DIP). Bằng cách đẩy toàn bộ lệnh <code>new</code> xuống bên dưới đường ranh giới kiến trúc trong <code>WebNotificationFactory</code> / <code>MobileNotificationFactory</code> (được bơm vào từ hàm <code>main</code> ở ngoài cùng), module cấp cao <code>EnterpriseApp</code> chỉ phụ thuộc duy nhất vào các <strong>Stable Abstractions</strong>!</p>
    `
  },
  {
    id: "cs-05",
    chapter: "ch3",
    lo: "L.O.3.2",
    timeMinutes: 20,
    title: "Case 5: Trade-Off Analysis — Auction Messaging: Pub/Sub Topic vs Point-to-Point Queues",
    slideRef: "Chapter 3 • Slides 10–13",
    promptEn: `In an online item auction system, the Bid Producer service receives bids and sends the bid amount to three downstream services: Bid Capture, Bid Tracking, and Bid Analytics.
Compare two messaging options — Option A: a Publish-and-Subscribe Topic vs Option B: Three Point-to-Point Queues — across the four architectural scenarios on Slide 13:
• S1: What if a new service called Bid History is added later?
• S2: How do the options compare regarding data access and data security?
• S3: What if Bid History requires the current asking price along with the bid, while no other service needs it?
• S4: How do the options compare regarding queue monitoring and programmatic auto-scalability?`,
    contextVi: "Phân tích đánh đổi kinh điển của Chương 3 — rèn kỹ năng trả lời câu hỏi tự luận 'So sánh ưu/nhược điểm và chọn phương án theo ngữ cảnh' (Second Law: WHY > HOW).",
    rubric: [
      "Phân tích đúng S1 (Extensibility & Decoupling): Topic thắng tuyệt đối vì không phải sửa hay redeploy Bid Producer.",
      "Phân tích đúng S2 (Data Security): Queues thắng vì phân quyền cô lập từng ống dẫn; Topic dễ lộ dữ liệu cho mọi subscriber.",
      "Phân tích đúng S3 (Contract Heterogeneity & ISP): Queues thắng nhờ custom contract riêng; Topic ép homogeneous contract.",
      "Phân tích đúng S4 (Monitoring & Programmatic Scalability): Queues thắng nhờ đo được backlog từng service để auto-scale độc lập.",
      "Kết luận theo đúng tinh thần 'It depends': nêu rõ điều kiện chọn Topic vs điều kiện chọn Queues."
    ],
    solutionHtml: `
      <h4>Bảng Phân Tích Trade-Offs Toàn Diện Qua 4 Kịch Bản (S1 &ndash; S4)</h4>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kịch bản</th><th>Option A: Pub/Sub Topic</th><th>Option B: Point-to-Point Queues</th><th>Phương án ưu thế</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>S1: Thêm <code>Bid History</code></strong></td>
              <td><code>Bid History</code> tự đăng ký lắng nghe Topic. <code>Bid Producer</code> chỉ giữ đúng 1 kết nối, không sửa 1 dòng code nào (tuân thủ OCP).</td>
              <td>Phải cấu hình thêm Queue thứ 4, sửa code và redeploy <code>Bid Producer</code> để gửi bản tin vào queue mới.</td>
              <td><strong>Topic thắng</strong> (High Extensibility &amp; Low Coupling)</td>
            </tr>
            <tr>
              <td><strong>S2: Data Access &amp; Security</strong></td>
              <td>Mọi service có quyền kết nối vào Topic đều đọc được toàn bộ luồng dữ liệu đấu giá (nguy cơ nghe lén nội bộ).</td>
              <td>Mỗi Queue được cấp quyền ACL riêng biệt cho đúng 1 consumer duy nhất; dữ liệu được cô lập chặt chẽ.</td>
              <td><strong>Queues thắng</strong> (Better Security Isolation)</td>
            </tr>
            <tr>
              <td><strong>S3: <code>Bid History</code> cần thêm <code>asking price</code></strong></td>
              <td>Topic bắt buộc <strong>homogeneous contract</strong>: sửa schema bản tin sẽ tác động tới cả 3 services cũ dù chúng không cần trường này (vi phạm ISP!).</td>
              <td>Hỗ trợ <strong>heterogeneous contracts</strong>: chỉ mở rộng payload trên riêng Queue nối tới <code>Bid History</code>; 3 services còn lại giữ nguyên.</td>
              <td><strong>Queues thắng</strong> (Custom Contracts)</td>
            </tr>
            <tr>
              <td><strong>S4: Monitoring &amp; Auto-scalability</strong></td>
              <td>Không theo dõi được số lượng message đang tồn đọng riêng cho từng consumer trên Topic &rarr; không thể auto-scale chính xác từng service.</td>
              <td>Đo được chính xác queue depth của từng queue &rarr; nếu <code>Bid Analytics</code> xử lý chậm làm đầy queue của nó, hệ thống tự động spin-up thêm instance cho riêng <code>Bid Analytics</code>.</td>
              <td><strong>Queues thắng</strong> (Individual Monitoring &amp; Elasticity)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Kết luận kiến trúc:</strong> Không có đáp án đúng tuyệt đối! Chọn <strong>Topic</strong> nếu ưu tiên hàng đầu của doanh nghiệp là <em>tốc độ mở rộng tính năng mới thường xuyên với hợp đồng dữ liệu đồng nhất</em>. Chọn <strong>Queues</strong> nếu hệ thống yêu cầu khắt khe về <em>bảo mật phân quyền dữ liệu, tùy biến dữ liệu theo từng consumer và tự động co giãn (auto-scaling) theo tải thực tế</em>.</p>
    `
  },
  {
    id: "cs-06",
    chapter: "ch3",
    lo: "L.O.1.2",
    timeMinutes: 15,
    title: "Case 6: Quantitative Modularity Lab — Calculating LCOM1, LCOM2, Ca, Ce & Instability",
    slideRef: "Chapter 3 • Slides 23–29",
    promptEn: `Part A: Class BillingAccount has 5 methods and 4 attributes (balance, taxRate, emailAddr, smtpHost):
• calculateTotal() accesses {balance, taxRate}
• applyDiscount() accesses {balance}
• computeTax() accesses {taxRate}
• formatEmail() accesses {emailAddr}
• sendInvoice() accesses {emailAddr, smtpHost} and calls calculateTotal()
1. Compute NP, Q, P, LCOM1, and LCOM2. Based on your metrics, should BillingAccount be refactored? How?

Part B: Component PaymentCore is called by 18 internal services and calls 2 external interfaces. Component AdminDashboard is called by 0 components and calls 24 downstream components.
2. Compute Ca, Ce, and Instability (I) for both components, and evaluate them against Chapter 3 thresholds.`,
    contextVi: "Bài tập tính toán định lượng tổng hợp tất cả công thức của Chương 3, có cài sẵn bẫy 'method gọi method' giống hệt Class C4 trên Slide 24!",
    rubric: [
      "Tính đúng tổng số cặp NP = 5*4/2 = 10 và không rơi vào bẫy `sendInvoice() calls calculateTotal()` khi đếm Q.",
      "Xác định đúng 3 cặp dùng chung thuộc tính Q = 3 -> P = 7 -> LCOM1 = 7, LCOM2 = 4.",
      "Đề xuất tách lớp hợp lý thành 2 lớp có Functional Cohesion cao (BillingCalculator và InvoiceEmailSender).",
      "Tính đúng I(PaymentCore) = 2/20 = 0.10 (rất ổn định, đạt chuẩn [0, 0.3]) và I(AdminDashboard) = 24/24 = 1.0 (cảnh báo Ce = 24 > 20 vượt ngưỡng!)."
    ],
    solutionHtml: `
      <h4>1. Giải chi tiết LCOM1 &amp; LCOM2 (Part A)</h4>
      <ul>
        <li>Số phương thức <code>M = 5 \&rArr; NP = \C(5, 2) = \(5 \&times; 4) / (2) = 10</code> cặp.</li>
        <li>Liệt kê các cặp phương thức <strong>trực tiếp chia sẻ thuộc tính</strong> (bỏ qua lời gọi hàm <code>sendInvoice() &rarr; calculateTotal()</code>!):
          <ol>
            <li><code>(calculateTotal, applyDiscount)</code> &rarr; chung <code>balance</code></li>
            <li><code>(calculateTotal, computeTax)</code> &rarr; chung <code>taxRate</code></li>
            <li><code>(formatEmail, sendInvoice)</code> &rarr; chung <code>emailAddr</code></li>
          </ol>
          &rArr; <code>Q = 3</code>, suy ra <code>P = NP - Q = 10 - 3 = 7</code>.
        </li>
        <li><strong><code>\LCOM1 = P = 7</code></strong></li>
        <li><strong><code>\LCOM2 = P - Q = 7 - 3 = 4</code></strong> (vì <code>P \&ge; Q</code>).</li>
        <li><strong>Nhận xét &amp; Refactoring:</strong> Chỉ số LCOM cao cho thấy lớp bị Low Cohesion (ôm 2 cụm dữ liệu tách rời nhau). Cần tách thành 2 lớp gắn kết cao: <code>BillingCalculator</code> (giữ <code>balance, taxRate</code> với <code>Q=2, P=1 \&rArr; \LCOM2=0</code>) và <code>InvoiceMailer</code> (giữ <code>emailAddr, smtpHost</code> với <code>Q=1, P=0 \&rArr; \LCOM1=0, \LCOM2=0</code>).</li>
      </ul>
      <h4>2. Giải chi tiết Coupling &amp; Instability (Part B)</h4>
      <ul>
        <li><strong><code>PaymentCore</code>:</strong> <code>C<sub>a</sub> = 18</code> (nằm tốt trong <code>0..500</code>), <code>C<sub>e</sub> = 2</code> (nằm tốt trong <code>0..20</code>).<br>
          <code>I = \(2) / (2 + 18) = \<strong>0.10</strong> \&isin; [0, 0.3]</code> &rArr; <strong>Rất ổn định (Very Stable)</strong>, thiết kế tốt cho một core module (nhưng khi sửa phải cẩn thận vì ảnh hưởng 18 services gọi nó).</li>
        <li><strong><code>AdminDashboard</code>:</strong> <code>C<sub>a</sub> = 0</code>, <code>C<sub>e</sub> = 24</code>.<br>
          <code>I = \(24) / (24 + 0) = \<strong>1.0</strong> \&isin; [0.7, 1.0]</code> (đúng vai trò tầng UI dễ biến động ở đỉnh), <strong>TUY NHIÊN <code>C<sub>e</sub> = 24 > 20</code></strong> vượt ngưỡng an toàn (Slide 27)! Cần áp dụng <em>Facade / BFF (Backend-for-Frontend)</em> để gom giảm số phụ thuộc đi ra xuống <code>\&le; 20</code>.</li>
      </ul>
    `
  },
  {
    id: "cs-07",
    chapter: "ch4",
    lo: "L.O.3.1",
    timeMinutes: 20,
    title: "Case 7: Architecture Kata — Silicon Sandwiches (Characteristics & Quanta)",
    slideRef: "Chapter 4 • Slide 28 (Slide 29 gốc)",
    promptEn: `Analyze the 'Silicon Sandwiches' Architecture Kata from Slide 28:
• Description: A national sandwich shop wants to enable online ordering (in addition to its current call-in service).
• Users: Thousands, perhaps one day millions.
• Requirements:
  - ER1: Place order, get pickup time & directions integrating with external mapping/traffic services.
  - ER2: Dispatch delivery driver if shop offers delivery.
  - ER3: Mobile-device accessibility.
  - ER4 & ER5: National AND local daily promotions/specials.
  - ER6: Accept payment online, in person, or upon delivery.
• Additional Context:
  - ER7: Sandwich shops are franchised, each with a different owner.
  - ER8: Parent company has near-future plans to expand overseas.
  - ER9: Corporate goal is to hire inexpensive labor to maximize profit.

1. Derive the key Architectural Characteristics (maximum 7) mapped to specific ERs, and pick the Top 3 Driving Characteristics.
2. Recommend an appropriate Architecture Style (e.g., Service-Based or Microkernel/Modular) and justify the Architecture Quanta.`,
    contextVi: "Bài tập Architecture Kata nguyên gốc trong slide Chương 4 của cô Thái Minh — kiểm tra khả năng đọc ẩn ý từ 'Additional Context' (ER7, ER8, ER9) dịch sang '-ilities'.",
    rubric: [
      "Dịch đúng Users (thousands -> millions + giờ ăn trưa cao điểm) sang Elasticity & Scalability.",
      "Dịch đúng ER1 + ER6 (tích hợp bản đồ giao thông & cổng thanh toán) sang Interoperability & Security.",
      "Dịch đúng 3 ẩn ý vàng ở Additional Context: ER7 (nhượng quyền) -> Customizability/Configurability/Modularity; ER8 (mở rộng ra nước ngoài) -> Localization/i18n; ER9 (nhân công giá rẻ, ít đào tạo) -> Usability/Learnability!",
      "Giới hạn danh sách <= 7 driving characteristics, chọn Top 3 hợp lý và biện luận kiểu kiến trúc phù hợp."
    ],
    solutionHtml: `
      <h4>1. Trích xuất Architecture Characteristics từ Yêu cầu &amp; Ngữ cảnh ngầm (Tối đa 7)</h4>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Nguồn yêu cầu</th><th>Đặc tính Kiến trúc (-ilities)</th><th>Giải thích lý do (WHY)</th></tr></thead>
          <tbody>
            <tr><td><strong>Users (Thousands &rarr; Millions) + Implicit Peak Load</strong></td><td><strong>1. Elasticity &amp; 2. Scalability</strong></td><td>Không chỉ tăng trưởng dài hạn lên hàng triệu user (Scalability), mà đơn đặt bánh mì tăng đột biến vào khung giờ trưa 11h30–13h00 và tối (Elasticity)!</td></tr>
            <tr><td><strong>ER1 (External traffic maps) &amp; ER6 (Online payments)</strong></td><td><strong>3. Interoperability &amp; 4. Security</strong></td><td>Phải tích hợp mượt với nhiều dịch vụ bản đồ/giao thông bên ngoài và bảo mật thanh toán thẻ (PCI-DSS).</td></tr>
            <tr><td><strong>ER4, ER5 &amp; ER7 (Franchised owners, local specials)</strong></td><td><strong>5. Configurability / Extensibility</strong></td><td>Mỗi chủ cửa hàng nhượng quyền có khuyến mãi địa phương, thực đơn, dịch vụ giao hàng riêng biệt.</td></tr>
            <tr><td><strong>ER8 (Expand overseas)</strong></td><td><strong>6. Localization (i18n)</strong></td><td>Hỗ trợ đa ngôn ngữ, ký tự multibyte, đơn vị tiền tệ, thuế và cổng thanh toán từng quốc gia.</td></tr>
            <tr><td><strong>ER9 (Hire inexpensive labor) + ER3 (Mobile)</strong></td><td><strong>7. Usability / Learnability</strong></td><td>Nhân viên cửa hàng/tài xế lương thấp, biến động nhân sự cao &rarr; giao diện nhận đơn/điều phối phải cực kỳ dễ học, chống thao tác nhầm (<em>user error protection</em>).</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Top 3 Driving Characteristics:</strong> <code>Elasticity/Scalability</code>, <code>Usability/Learnability</code>, và <code>Configurability/Localization</code> (kèm <em>Availability</em> ở khung giờ bán hàng).</p>
      <h4>2. Đề xuất Kiến trúc &amp; Phân tích Quanta</h4>
      <ul>
        <li>Hệ thống có <strong>nhiều hơn 1 Architecture Quantum</strong> vì phần <em>Customer Ordering &amp; Promotions</em> cần <strong>Elasticity, Scalability &amp; Availability cao</strong> lúc giờ trưa, trong khi phần <em>Franchise Back-office / Accounting / Store Configuration</em> tải thấp nhưng cần <strong>Data Consistency (ACID) &amp; Configurability</strong>.</li>
        <li><strong>Kiến trúc khuyến nghị:</strong> <strong>Service-Based Architecture (SBA)</strong> (gồm ~5–7 domain services: <code>OrderService</code>, <code>PromotionCatalogService</code>, <code>DeliveryDispatchService</code>, <code>PaymentIntegrationService</code>, <code>FranchiseAdminService</code>) kết hợp mẫu <strong>Microkernel/Plugin</strong> bên trong <code>Promotion/Payment</code> để dễ cắm thêm quy tắc khuyến mãi địa phương &amp; cổng thanh toán khi mở rộng ra nước ngoài (ER8) mà không tốn chi phí vận hành khổng lồ như Microservices thuần túy!</li>
      </ul>
    `
  },
  {
    id: "cs-08",
    chapter: "ch4",
    lo: "L.O.3.1",
    timeMinutes: 20,
    title: "Case 8: Component Discovery — Going Going Gone! (Online Live Auction)",
    slideRef: "Chapter 4 • Slides 26 & 48 (Slide 56 gốc)",
    promptEn: `An auction company ('Going Going Gone!') wants to take live auctions online nationwide (Slide 48):
• Roles & Actions:
  - Bidder: View live video stream, view live bid stream, place a bid.
  - Auctioneer: Enter live in-room bids into system, receive online bids, mark item as sold.
  - System: Start auction, make payment (auto-charge credit card when item sold), track bidder activity/reputation index.
• Additional context (Slide 26): Online and live bids must be processed in exact order placed, as real-time as possible; company recently settled a fraud lawsuit.

1. Use the Actor/Actions approach (avoiding the Entity Trap!) to identify the initial logical components and their interactions.
2. Identify the Top Driving Characteristics and explain why this system requires multiple Architecture Quanta.`,
    contextVi: "Bài tập lớn kết hợp Slide 26 và Slide 48 của Chương 4: Từ danh sách Roles & Actions tìm ra Logical Components chuẩn xác mà không mắc bẫy Entity Trap.",
    rubric: [
      "Không đặt tên kiểu BidderManager, AuctionManager, ItemManager (tránh hoàn toàn Entity Trap).",
      "Ánh xạ chính xác các Actions của 3 Roles thành 7–8 components chức năng rõ ràng (Video Streamer, Bid Streamer, Bid Capture, Auction Session Manager, Payment Processor, Bidder Tracker...).",
      "Xác định đúng Top Driving Characteristics từ ngữ cảnh: Real-time Performance/Responsiveness, Availability/Concurrency (xử lý thứ tự bid chuẩn xác), và Security/Auditability (do vừa dính kiện gian lận fraud!).",
      "Giải thích rõ sự khác biệt Quanta: Luồng Video/Live Bid Stream cần real-time throughput cực cao, tách biệt khỏi Payment/Reputation cần bảo mật PCI & ACID."
    ],
    solutionHtml: `
      <h4>1. Khám phá Component theo Actor/Actions Approach</h4>
      <ul>
        <li><strong>Từ Bidder actions:</strong>
          <ul>
            <li><em>View live video stream</em> &rarr; <code>Video Streamer</code> (chuyên phát luồng media thời gian thực).</li>
            <li><em>View live bid stream</em> &rarr; <code>Bid Streamer</code> (đẩy cập nhật giá thầu mới nhất xuống mọi trình duyệt).</li>
            <li><em>Place a bid</em> &rarr; <code>Bid Capture</code> (tiếp nhận giá thầu từ online bidder).</li>
          </ul>
        </li>
        <li><strong>Từ Auctioneer actions:</strong>
          <ul>
            <li><em>Enter live bids / receive online bids / mark item sold</em> &rarr; <code>Auctioneer Console / Session Component</code> (gửi live bid vào chung <code>Bid Capture</code> để đảm bảo thứ tự thời gian công bằng giữa người trong phòng và người online!).</li>
          </ul>
        </li>
        <li><strong>Từ System actions:</strong>
          <ul>
            <li><em>Start auction</em> &rarr; <code>Auction Engine / Lifecycle</code>.</li>
            <li><em>Make payment</em> &rarr; <code>Payment Processor</code> (tự động trừ tiền thẻ khi <code>Auction Engine</code> báo chốt phiên).</li>
            <li><em>Track bidder activity</em> &rarr; <code>Bidder Activity Tracker / Reputation Service</code> (nhận bản tin bất đồng bộ từ luồng đấu giá để chấm điểm uy tín, chống gian lận).</li>
          </ul>
        </li>
      </ul>
      <h4>2. Driving Characteristics &amp; Architecture Quanta</h4>
      <ul>
        <li><strong>Top Driving Characteristics:</strong> (1) <strong>Performance / Responsiveness</strong> (live video &amp; real-time bidding), (2) <strong>Data Consistency / Concurrency</strong> (đảm bảo thứ tự đặt giá chính xác tuyệt đối), (3) <strong>Security &amp; Auditability / Nonrepudiation</strong> (do công ty vừa dàn xếp vụ kiện cáo buộc gian lận!).</li>
        <li><strong>Multiple Quanta &rarr; Distributed Architecture:</strong> <code>Video Streamer</code> đòi hỏi băng thông media streaming bất đồng bộ; <code>Bid Capture &amp; Streamer</code> đòi hỏi độ trễ mili-giây &amp; tuần tự hóa sự kiện cao; còn <code>Payment Processor</code> đòi hỏi bảo mật nghiêm ngặt và giao dịch tài chính tin cậy (nhưng không cần real-time mili-giây) &rArr; Không thể nhốt chung trong 1 Monolith duy nhất!</li>
      </ul>
    `
  },
  {
    id: "cs-09",
    chapter: "ch5",
    lo: "L.O.2.2",
    timeMinutes: 25,
    title: "Case 9: Service-Based Architecture Design — HCMC Smart Multi-Branch Library",
    slideRef: "Chapter 5-2 • Slide 19 (Slide 20 gốc)",
    promptEn: `Design Exercise from Chapter 5-2 (Slide 19):
A smart library operates multiple branches across Ho Chi Minh City. Registered members can search for available books and borrow them from any branch of their choice (e.g., closest to their residence). Borrowed books may be returned to ANY branch within the library network. Members who keep borrowed books beyond the permitted borrowing period are required to pay an overdue fee.
Based on the Service-Based Architecture (SBA) style:
1. Design the software architecture: clearly identify the UI/API layers, the coarse-grained domain services (4–7 services), and the database structure.
2. Define each service's responsibilities, their interactions for cross-branch borrowing/returning + overdue fee payment, and how database partitioning avoids tight coupling.`,
    contextVi: "Đề bài thiết kế kiến trúc thực tế ngay trong slide của cô Thái Minh tại TP.HCM — dạng câu hỏi tự luận thiết kế 3–4 điểm cực kỳ điển hình trong đề thi cuối kỳ!",
    rubric: [
      "Vẽ/mô tả đúng topology chuẩn của SBA: UI Layer (Member Web/Mobile App + Librarian Branch Portal) -> API Gateway -> 5–6 Coarse-grained Domain Services -> Central Shared Database.",
      "Xác định các Domain Services hạt thô đúng chuẩn DDD (4–12 services): Catalog & Branch Inventory Service, Circulation (Borrow/Return) Service, Member Service, Billing & Overdue Fee Service, Notification Service.",
      "Giải thích luồng trả sách liên chi nhánh và tính phí trễ hạn tận dụng ưu thế ACID transaction của SBA.",
      "Áp dụng Logical Database Partitioning (tách schema logic & domain entity libraries riêng, tránh single_shared_lib)."
    ],
    solutionHtml: `
      <h4>1. Sơ đồ Topology Tổng thể theo Service-Based Architecture (SBA)</h4>
      <pre><code>[ Federated UIs ]   Member Web/Mobile UI          Branch Librarian Kiosk/Portal UI
                             \\                                 /
[ Optional Gateway ]        ======= API Gateway / Load Balancer =======
                            /          |            |          |        \\
[ Coarse-Grained     1. Member    2. Catalog &amp;  3. Circulation 4. Overdue  5. Notification
  Domain Services ]     Service      Inventory     (Loan) Svc   Billing Svc     Service
                     [member_lib]  [catalog_lib]  [loan_lib]   [billing_lib]  [notif_lib]
                            \\          |            |          |        /
[ Shared Database ]         (======= Central Relational Database =======)
                             Schemas: [member] [catalog] [loan] [billing]</code></pre>
      <h4>2. Trách nhiệm các Domain Services (5 Services — nằm gọn trong ngưỡng chuẩn 4–12 của SBA)</h4>
      <ol>
        <li><strong>Member Service:</strong> Quản lý hồ sơ độc giả, hạng thẻ, trạng thái khóa thẻ nếu nợ phí quá hạn.</li>
        <li><strong>Catalog &amp; Branch Inventory Service:</strong> Tìm kiếm đầu sách toàn TP.HCM, theo dõi tồn kho từng cuốn sách vật lý (<code>BookCopy</code>) hiện đang nằm ở chi nhánh nào (Quận 1, Thủ Đức, Quận 10...).</li>
        <li><strong>Circulation (Borrow/Return) Service:</strong> Xử lý nghiệp vụ mượn sách và <strong>trả sách liên chi nhánh</strong> (cập nhật <code>currentBranchId</code> của cuốn sách sang chi nhánh nơi độc giả vừa trả!).</li>
        <li><strong>Overdue Billing &amp; Payment Service:</strong> Tự động tính phí phạt quá hạn theo số ngày trễ, xử lý thu phí tại quầy hoặc thanh toán online.</li>
        <li><strong>Notification Service:</strong> Nhắc hạn trả sách và gửi biên lai thu phí phạt.</li>
      </ol>
      <h4>3. Tương tác Nghiệp vụ &amp; Bảo vệ Database</h4>
      <ul>
        <li><strong>Luồng Trả sách khác chi nhánh &amp; Phạt quá hạn:</strong> Khi độc giả trả sách ở Chi nhánh B (dù trước đó mượn ở Chi nhánh A), <code>Circulation Service</code> kiểm tra hạn trả trong giao dịch <strong>ACID</strong>: cập nhật trạng thái phiếu mượn đã trả + cập nhật vị trí kho hiện tại của cuốn sách về Chi nhánh B. Nếu phát hiện quá hạn, nó kích hoạt <code>Overdue Billing Service</code> tạo hóa đơn phạt và thu tiền trước khi mở lại hạn mức mượn cho độc giả.</li>
        <li><strong>Logical Database Partitioning:</strong> Dùng chung 1 RDBMS vật lý để đảm bảo báo cáo tồn kho toàn thành phố nhất quán tức thời (ACID) và chi phí vận hành rẻ (4&starf;), nhưng <strong>tách riêng thư viện entity theo từng miền</strong> (<code>catalog_entities_lib</code>, <code>loan_entities_lib</code>, <code>billing_entities_lib</code>) để khi thay đổi bảng cấu hình biểu phí phạt chỉ cần redeploy duy nhất <code>Overdue Billing Service</code>!</li>
      </ul>
    `
  },
  {
    id: "cs-10",
    chapter: "ch5",
    lo: "L.O.2.2",
    timeMinutes: 20,
    title: "Case 10: Microservices — Granularity, Choreography vs Orchestration & Saga Pattern",
    slideRef: "Chapter 5-2 • Slides 24, 36–43",
    promptEn: `An e-commerce company migrates to Microservices.
1. During initial design, the team splits 'Customer Registration' into two separate microservices: CustomerProfileService (with ProfileDB) and CreditCardWalletService (with WalletDB). When a customer registers with a credit card, both must succeed or neither should persist. Using the Chapter 5-2 guidelines, evaluate two solutions:
   (a) Fixing service granularity vs
   (b) Keeping them separate and applying the Saga Pattern (trace the exact step-by-step error compensation flow if Wallet validation fails!).
2. For a 'Place Book Order' workflow involving OrderPlacement, Payment, and Inventory services, compare using Choreography vs localized Orchestration.`,
    contextVi: "Tổng hợp các kỹ thuật nâng cao nhất của Microservices trên Slides 39–44 (Chapter 5-2): Sửa Granularity vs chạy Saga Compensating Transactions.",
    rubric: [
      "Nhắc lại nguyên tắc vàng: 'Don't do transactions in microservices — fix granularity instead!' và 3 tiêu chí Purpose, Transactions, Choreography.",
      "Mô tả đúng 7 bước của Saga Compensating Transaction khi giữ tách 2 services (giống Figure 17-12 trên Slide 43): Bước 4-5 ghi Profile thành công, Bước 2-3/6 ghi Wallet lỗi -> phát lệnh bù trừ xóa/hủy Profile vừa tạo!",
      "So sánh rõ Choreography (OrderPlacement làm workflow owner gọi/bắn event dây chuyền, decoupled cao nhưng xử lý lỗi rối) vs Orchestration (tạo PlaceOrder mediator service cục bộ quản lý toàn bộ trạng thái và lỗi)."
    ],
    solutionHtml: `
      <h4>1. Giải bài toán Giao dịch Đăng ký Khách hàng (Granularity vs Saga)</h4>
      <ul>
        <li><strong>Cách ưu tiên (a) — Fix Granularity:</strong> Theo hướng dẫn <em>Transactions</em> trên Slide 24 &amp; 41 (<em>"Don't do transactions in microservices—fix granularity instead!"</em>), nếu <code>CustomerProfile</code> và <code>CreditCardWallet</code> luôn phải tham gia chung giao dịch nguyên tử lúc đăng ký và gắn cùng một Bounded Context khách hàng, gộp chúng thành một <code>CustomerOnboarding/Account</code> service sẽ loại bỏ hoàn toàn giao dịch phân tán!</li>
        <li><strong>Cách ngoại lệ (b) — Saga Pattern với Compensating Transactions (Figure 17-12, Slide 43):</strong> Nếu bắt buộc tách riêng (ví dụ <code>CreditCardWallet</code> cần vùng bảo mật PCI-DSS riêng biệt):
          <ol>
            <li>Client gửi yêu cầu <em>"Register new customer"</em> tới <code>Registration Saga Coordinator</code>.</li>
            <li>Coordinator gọi <code>CustomerProfileService</code> tạo hồ sơ &rarr; <code>ProfileDB</code> <strong>commit thành công</strong>.</li>
            <li>Coordinator tiếp tục gọi <code>CreditCardWalletService</code> lưu thẻ &rarr; <strong>thất bại</strong> (thẻ hết hạn/không hợp lệ)!</li>
            <li>Vì <code>ProfileDB</code> đã commit rồi không thể rollback DB tự động, Coordinator phát <strong>Compensating Transaction (Giao dịch bù trừ)</strong> gọi ngược sang <code>CustomerProfileService</code> để xóa (hoặc đánh dấu hủy) bản ghi hồ sơ vừa tạo, rồi trả thông báo lỗi về cho Client (đạt <em>Eventual Consistency / BASE</em>).</li>
          </ol>
        </li>
      </ul>
      <h4>2. So sánh Choreography vs Orchestration cho quy trình 'Place Book Order'</h4>
      <ul>
        <li><strong>Choreography (Figure 17-9):</strong> Không có mediator riêng; <code>OrderPlacement</code> gửi thông điệp sang <code>Payment</code> và <code>Inventory</code>. <em>Ưu điểm:</em> Tách rời cực cao (high decoupling), không có điểm nghẽn điều phối. <em>Nhược điểm:</em> Nếu <code>Payment</code> đã trừ tiền nhưng <code>Inventory</code> báo hết sách, việc phối hợp hoàn tiền &amp; cập nhật trạng thái đơn giữa các services ngang hàng cực kỳ phức tạp.</li>
        <li><strong>Localized Orchestration (Figure 17-10):</strong> Tạo một service cục bộ <code>PlaceOrderService</code> làm <em>Workflow Owner</em> đứng ra gọi và kiểm soát trạng thái của <code>OrderPlacement</code>, <code>Inventory</code>, <code>Payment</code>. <em>Ưu điểm:</em> Logic điều phối tập trung, xử lý lỗi/bù trừ cực kỳ rõ ràng. <em>Nhược điểm:</em> Tăng coupling giữa orchestrator với 3 domain services.</li>
      </ul>
    `
  },
  {
    id: "cs-11",
    chapter: "ch5",
    lo: "L.O.2.1",
    timeMinutes: 15,
    title: "Case 11: Selecting Architecture Styles — Matching Scenarios to Star Ratings",
    slideRef: "Chapter 5-1 & 5-2 • All 5 Styles",
    promptEn: `For each of the three distinct real-world systems below, select the SINGLE most appropriate Architecture Style from {Layered, Pipeline, Microkernel, Service-Based, Microservices} and justify your choice using Chapter 5 trade-offs and star ratings:
• System A: An insurance claims assessment product where core claim intake/payout is stable, but every US state / country has custom, frequently changing legal assessment rules that must be added without modifying core logic.
• System B: A real-time IoT log processing engine that ingests raw sensor packets, filters out noise, transforms units from Fahrenheit to Celsius, aggregates 1-minute averages, and stores results into MongoDB.
• System C: A small startup's internal back-office accounting app with a tight 2-month deadline, very limited budget, and uniform non-functional requirements.`,
    contextVi: "Bài luyện phản xạ chọn nhanh đúng Kiến trúc & dẫn chứng bằng bảng Star Ratings để ăn trọn điểm lập luận (Second Law: WHY).",
    rubric: [
      "Chọn đúng Microkernel (Plug-in) cho System A: dẫn chứng Core System + Plug-in cô lập volatile state rules, Registry & Contract, Overall Cost 5★, Evolutionary/Modularity 3★.",
      "Chọn đúng Pipeline (Pipes & Filters) cho System B: ánh xạ rõ 4 loại Filters (Producer -> Tester -> Transformer -> Consumer) với unidirectional point-to-point pipes.",
      "Chọn đúng Layered cho System C: dẫn chứng Time & Budget -> Simplicity (5★) & Overall Cost (5★), Single Quantum = 1 (lưu ý kiểm soát Architecture Sinkhole < 20%)."
    ],
    solutionHtml: `
      <h4>1. System A &rarr; Microkernel (Plug-In) Architecture Style</h4>
      <ul>
        <li><strong>Cấu trúc:</strong> <strong>Core System</strong> xử lý quy trình tiếp nhận hồ sơ &amp; chi trả chuẩn ổn định; mỗi bang/quốc gia được đóng gói thành một <strong>Plug-In Component</strong> độc lập (VD: <code>CaliforniaClaimPlugin</code>, <code>TexasClaimPlugin</code>) kết nối với Core qua chuẩn <code>ClaimAssessmentPlugin</code> <strong>Contract</strong> và tra cứu qua <strong>Plug-In Registry</strong>.</li>
        <li><strong>Lý do (Trade-offs):</strong> Hỗ trợ cả <em>Domain &amp; Technical partitioning</em>, cô lập hoàn toàn các đoạn code luật pháp dễ biến động (<em>volatile code</em>), đạt <strong>Overall Cost 5&starf;</strong>, <strong>Simplicity 4&starf;</strong>, <strong>Modularity/Evolutionary/Deployability 3&starf;</strong> (có thể nạp nóng lúc runtime qua OSGi/Jigsaw mà không cần redeploy Core).</li>
      </ul>
      <h4>2. System B &rarr; Pipeline (Pipes and Filters) Architecture Style</h4>
      <ul>
        <li><strong>Cấu trúc 4 Filters nối qua Unidirectional Pipes:</strong>
          <ol>
            <li><code>Sensor Packet Ingestor</code> (<strong>Producer</strong>)</li>
            <li><code>Noise Drop Filter</code> (<strong>Tester</strong> — kiểm tra tiêu chí lọc nhiễu)</li>
            <li><code>Temp Unit Converter &amp; Aggregator</code> (<strong>Transformer</strong> — biến đổi F sang C)</li>
            <li><code>MongoDB Writer</code> (<strong>Consumer</strong> — lưu kết quả cuối).</li>
          </ol>
        </li>
        <li><strong>Lý do:</strong> Dữ liệu chảy một chiều payload nhỏ, các filters hoàn toàn độc lập dễ tái sử dụng và dễ kiểm thử (<strong>Simplicity 5&starf;, Overall Cost 5&starf;, Modularity &amp; Testability 3&starf;</strong>).</li>
      </ul>
      <h4>3. System C &rarr; Layered Architecture Style</h4>
      <ul>
        <li><strong>Lý do:</strong> Ràng buộc <em>Time and budget</em> dịch sang đặc tính ưu tiên số 1 là <strong>Simplicity (5&starf;)</strong> và <strong>Overall Cost (5&starf;)</strong>. Toàn hệ thống chỉ có <strong>1 Architecture Quantum</strong>, nên Layered Monolith (<code>Presentation &rarr; Business &rarr; Persistence &rarr; Database</code> với các tầng <code>Closed</code> đảm bảo <em>Layers of Isolation</em>) là lựa chọn "ít tệ nhất" (<em>least worst</em>) giúp giao hàng đúng hạn 2 tháng mà không gánh chi phí phức tạp phân tán.</li>
      </ul>
    `
  },
  {
    id: "cs-12",
    chapter: "ch6",
    lo: "L.O.4.1",
    timeMinutes: 25,
    title: "Case 12: Documenting Software Architecture — Views & Beyond + UML Rules Audit",
    slideRef: "Chapter 6 • Slides 14, 17, 34, 46, 53–68",
    promptEn: `A junior architect documents a new Banking System using only ONE diagram: a UML package diagram showing 'com.bank.web', 'com.bank.service', and 'com.bank.dao'. When asked to add runtime behavior, they draw two UML components ':ClientTeller' and ':AccountServer' connected directly to each other with no ports, and use a UML lollipop/socket symbol to represent an asynchronous Publish-Subscribe event bus between ':ClientTeller' instances.
1. Critique the junior architect's documentation using the 'Views and Beyond' framework: which major view categories are missing if stakeholders need to analyze runtime performance/failover, production JAR/WAR packaging, and team responsibilities?
2. Point out ALL violations of C&C topological constraints and UML-for-C&C guidelines in their runtime sketch, and explain how to redraw it properly.`,
    contextVi: "Câu hỏi tổng hợp toàn bộ Chương 6 — kiểm tra khả năng chọn đúng loại View cho từng mục đích phân tích và bắt lỗi vẽ sai ký hiệu UML C&C!",
    rubric: [
      "Chỉ ra sơ đồ package ban đầu mới chỉ là 1 Module View (tĩnh) — không thể dùng phân tích runtime performance hay failover.",
      "Bổ sung đủ các Views còn thiếu: C&C View (cho runtime interaction), Allocation - Deployment View (cho hardware failover/performance), Allocation - Install View (cho cấu trúc gói EAR/WAR/JAR dùng «artifact» & «manifest»), và Allocation - Work Assignment View (ánh xạ Modules -> Teams).",
      "Bắt trúng 3 lỗi nghiêm trọng trong bản vẽ C&C của junior: (1) Nối trực tiếp 2 Components không qua Connector hoặc thiếu Ports; (2) Không vẽ tường minh Ports trên viền component; (3) Lạm dụng ký hiệu lollipop/socket cho Publish-Subscribe (chỉ được dùng cho call-return!).",
      "Hướng dẫn vẽ lại chuẩn: Vẽ rõ các ô vuông Ports, nối qua Connector có Roles, và biến Rich Connector `:Publish-Subscribe` thành một UML Component có các cổng `Pub` và `Sub`."
    ],
    solutionHtml: `
      <h4>1. Đánh giá Gói Tài liệu theo Phương pháp 'Views and Beyond'</h4>
      <p>Sơ đồ UML Package (<code>com.bank.*</code>) chỉ mới cung cấp <strong>Module View</strong> (đơn vị cài đặt tĩnh — phục vụ construction và impact analysis). Để đáp ứng đầy đủ nhu cầu các stakeholders, bộ tài liệu còn thiếu:</p>
      <ul>
        <li><strong>Component-and-Connector (C&amp;C) View:</strong> Mô tả các đơn vị thực thi lúc chạy (clients, main/backup account servers, shared account database, các connectors đồng bộ/bất đồng bộ) để hiểu luồng vận hành và phân tích reliability/performance.</li>
        <li><strong>Allocation — Deployment View:</strong> Ánh xạ các phần tử C&amp;C lên phần cứng máy chủ, mạng, firewall, load balancer (dùng UML Nodes, <code>&laquo;execution environment&raquo;</code>, <code>&laquo;deploy&raquo;</code> và thuộc tính <em>Migration trigger</em> cho failover).</li>
        <li><strong>Allocation — Install View:</strong> Ánh xạ các C&amp;C components vào cây thư mục hệ thống file production (ví dụ <code>DukesBankApp.ear</code> chứa <code>web-client.war</code>, <code>account-ejb.jar</code> thông qua <code>&laquo;artifact&raquo;</code> và mũi tên <strong><code>&laquo;manifest&raquo;</code></strong>).</li>
        <li><strong>Allocation — Work Assignment View:</strong> Bảng ánh xạ các <strong>Modules</strong> từ Module View sang các đội phát triển (<em>Organizational Units</em>) kèm yêu cầu kỹ năng.</li>
        <li><strong>Documentation Beyond Views:</strong> Reader's guide, bảng ánh xạ mối liên hệ giữa các views, và rationale cấp hệ thống.</li>
      </ul>
      <h4>2. Bắt lỗi &amp; Sửa chuẩn Bản vẽ UML cho C&amp;C View (Theo Table 3.1 &amp; Slide 46 Advice)</h4>
      <ol>
        <li><strong>Lỗi 1 — Không vẽ Ports và nối thẳng vào thân Component:</strong> Theo quy tắc UML cho C&amp;C, <strong>luôn phải hiển thị rõ các ô vuông Ports</strong> trên đường viền của <code>:ClientTeller</code> và <code>:AccountServer</code>, và mọi connector phải bám vào Port chứ cấm nối thẳng vào hộp component ( đồng thời cấm nối 2 components trực tiếp mà không xác định connector!).</li>
        <li><strong>Lỗi 2 — Dùng sai Lollipop/Socket cho Publish-Subscribe:</strong> Ký hiệu <em>lollipop/socket</em> trong UML <strong>CHỈ ĐƯỢC PHÉP dùng cho connector kiểu <code>call-return</code> đồng bộ</strong>! Dùng nó cho Publish-Subscribe bất đồng bộ gây hiểu nhầm nghiêm trọng ngữ nghĩa giao tiếp.</li>
        <li><strong>Cách vẽ lại chuẩn mực (như Figure 3.11 trên Slide 45):</strong>
          <ul>
            <li>Với kết nối Client-Server đồng bộ (có failover): Dùng connector đường thẳng gắn stereotype <code>&laquo;Client-Server Request/Reply&raquo;</code> (hoặc lollipop/socket nếu là call-return đơn giản) nối giữa Port của <code>:ClientTeller</code> và Port của <code>Main: Account Server</code>.</li>
            <li>Với <strong>Rich Connector Publish-Subscribe</strong>: Biểu diễn nó thành <strong>một UML Component instance <code>:Publish-Subscribe</code></strong> có các Ports đóng vai trò <code>Pub</code> và <code>Sub</code>, rồi dùng các đường thẳng attachment nối vào các Ports <code>Pub</code> / <code>Sub</code> tương ứng trên từng instance <code>c1: Client Teller</code>, <code>cN: Client Teller</code>!</li>
          </ul>
        </li>
      </ol>
    `
  }
];
