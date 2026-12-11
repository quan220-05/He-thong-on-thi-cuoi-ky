# 📗 Chapter 2: SOLID Principles & Associated Design Patterns

> **Nguồn:** `Chapter2.1_SA_CC.pdf` (34 slides) & `Chapter2.2_SA_CC.pdf` (35 slides) — Tham chiếu từ *Clean Architecture (Robert C. Martin, 2017)*.

---

## 2.0. Bản chất và Mục tiêu của Nguyên lý SOLID (`Ch2.1 - Slide 3`)

- **Ẩn dụ viên gạch (Clean Code vs SOLID):** Nếu các viên gạch (clean code) không được làm tốt, kiến trúc tòa nhà chẳng có ý nghĩa gì. Ngược lại, bạn vẫn có thể tạo ra một đống hỗn độn từ những viên gạch tốt — đó là lúc **SOLID** xuất hiện!
- **Phạm vi của SOLID:** Chỉ dẫn cách sắp xếp các **hàm (functions)** và **cấu trúc dữ liệu (data structures)** vào các lớp/module, và cách các lớp đó liên kết với nhau (*mid-level software structures*).
- **3 Mục tiêu cốt lõi của SOLID:** Tạo ra cấu trúc phần mềm cấp trung (mid-level):
  1. **Tolerate change** (Chịu được sự thay đổi).
  2. **Are easy to understand** (Dễ hiểu).
  3. **Are the basis of components that can be used in many software systems** (Là nền tảng cho các thành phần tái sử dụng được ở nhiều hệ thống).

---

## 2.1. SRP — Single Responsibility Principle (`Ch2.1 - Slides 4–15`)

### 📌 Định nghĩa chuẩn (Đừng nhầm với "mỗi hàm chỉ làm 1 việc"!)
> **"A module should have one, and only one, reason to change."**  
> $\Leftrightarrow$ **"A module should be responsible to one, and only one, actor."**

- **Hệ quả chủ động của Định luật Conway (*Conway's Law*):** Cấu trúc tốt nhất cho hệ thống phần mềm chịu ảnh hưởng nặng nề bởi cấu trúc xã hội của tổ chức sử dụng nó.
- **Actor:** Một nhóm người dùng hoặc stakeholders cụ thể mong muốn hệ thống thay đổi theo nhu cầu riêng của họ.

### 🔍 Case Study kinh điển: Lớp `Employee` (`Slides 5–12`)
- **Vi phạm (Anti-pattern):** Lớp `Employee` có 3 phương thức phục vụ 3 Actors khác nhau:
  - `calculatePay()` $\rightarrow$ phục vụ **CFO** (Giám đốc tài chính).
  - `reportHours()` $\rightarrow$ phục vụ **COO** (Giám đốc vận hành).
  - `save()` $\rightarrow$ phục vụ **CTO** (Giám đốc công nghệ / DBA).
- **Thảm họa thực tế (`Slide 6`):** `calculatePay()` và `reportHours()` dùng chung hàm phụ `regularHours()` để tránh lặp code. Khi đội của **CFO** yêu cầu sửa cách tính giờ làm chuẩn trong `regularHours()`, lập trình viên sửa hàm này mà không biết **COO** cũng đang dùng nó cho mục đích báo cáo khác $\rightarrow$ báo cáo của COO sai lệch hoàn toàn mà không ai hay biết!
- **Giải pháp Refactoring (`Slides 7–12`):**
  1. Tách dữ liệu ra khỏi hành vi: Tạo lớp `EmployeeData` chỉ chứa dữ liệu thuần, và 3 lớp hành vi độc lập không biết gì về nhau: `PayCalculator`, `HourReporter`, `EmployeeSaver`.
  2. **Nhược điểm:** Client phải khởi tạo và quản lý tới 3 lớp.
  3. **Khắc phục bằng `Facade Pattern` (`Slides 8–12`):**
     - **Cách 1:** Tạo lớp `EmployeeFacade` chứa ít code, chỉ khởi tạo và ủy quyền (*delegate*) lệnh gọi xuống `PayCalculator`, `HourReporter`, `EmployeeSaver`.
     - **Cách 2 (`Slide 12`):** Giữ phương thức nghiệp vụ quan trọng nhất (ví dụ `calculatePay()`) ngay trong lớp `Employee` gốc gần với `employeeData`, và biến chính lớp `Employee` thành `Facade` gọi sang `HourReporter` và `EmployeeSaver`.

### 🏗️ SRP ở 3 cấp độ kiến trúc (`Slide 13` — Rất hay hỏi trắc nghiệm!)
| Cấp độ (Level) | Hình thái xuất hiện của SRP |
| :--- | :--- |
| **Functions & Classes** | **Single Responsibility Principle (SRP)** |
| **Components** | **Common Closure Principle (CCP)** *(Gom các lớp thay đổi vì cùng lý do/cùng thời điểm vào chung 1 component)* |
| **Architecture** | **Axis of Change** *(Trục thay đổi chịu trách nhiệm tạo ra các **Architectural Boundaries**)* |

---

## 2.2. OCP — Open-Closed Principle (`Ch2.1 - Slides 17–33`)

### 📌 Định nghĩa chuẩn (Bertrand Meyer, 1988)
> **"A software artifact should be open for extension but closed for modification."**

- Mở rộng hành vi của hệ thống bằng cách **viết thêm code mới**, hạn chế tối đa (lý tưởng nhất là **bằng 0**) lượng code cũ phải sửa đổi.

### 🔍 Giải pháp 1 (Cấp độ Kiến trúc): Financial Report Case Study (`Slides 19–27`)
- **Bài toán:** Hệ thống đang hiển thị báo cáo tài chính trên **Web** (cuộn trang, số âm màu đỏ). Nay cần xuất thêm báo cáo ra **Máy in trắng đen (PDF/Print)** (phân trang, có header/footer, số âm đặt trong dấu ngoặc đơn).
- **Cách đạt OCP ở cấp độ kiến trúc:** Kết hợp **SRP** (tách tính toán dữ liệu khỏi trình bày dữ liệu) + **DIP** (đảo chiều phụ thuộc để bảo vệ thành phần cấp cao):
  - **Quy tắc bảo vệ (`Slide 24`):** *"If component A should be protected from changes in component B, then component B should depend on component A."*
  - **Cấu trúc phân cấp phụ thuộc (`Slides 24–26`):**
    - `Web View` $\to$ `Screen Presenter` $\to$ `Financial Report Controller` $\to$ **`Financial Report Interactor`**
    - `PDF View` $\to$ `Print Presenter` $\to$ *(implements interface của Interactor)* $\to$ **`Financial Report Interactor`**
    - `Financial Database` $\to$ *(implements `Financial Data Gateway`)* $\to$ **`Financial Report Interactor`**
  - **Kết quả:** **`Interactor`** nằm ở vị trí cao nhất, được bảo vệ tuyệt đối! Mọi thay đổi ở `Database`, `Controller`, `Presenters` hay `Views` đều **không ảnh hưởng gì** tới `Interactor`.

### 🔍 Giải pháp 2 (Cấp độ OOP Design): `Strategy Pattern` (`Slides 28–30`)
- **Định nghĩa Strategy Pattern:** *Behavioral design pattern* cho phép định nghĩa một họ các thuật toán, đặt từng thuật toán vào một lớp riêng biệt và làm cho các đối tượng của chúng có thể hoán đổi cho nhau (*interchangeable*).
- **Cấu trúc UML:**
  - `Context` (ví dụ `SortedList`) giữ tham chiếu tới interface `<<Interface>> Strategy` (`SortStrategy` có hàm `sort(List<T> items)`).
  - Các lớp cụ thể `QuickSort`, `MergeSort`, `SelectionSort` thực thi (`implements`) `SortStrategy`. Khi thêm thuật toán mới (ví dụ `HeapSort`), không cần sửa `SortedList`!

---

## 2.3. LSP — Liskov Substitution Principle (`Ch2.2 - Slides 3–10`)

### 📌 Định nghĩa chuẩn (Barbara Liskov, 1988)
> **"Subtypes must be substitutable for their base types."**  
> *(Đối tượng của lớp con phải có thể thay thế đối tượng của lớp cha mà không làm thay đổi tính đúng đắn của chương trình).*

- Ban đầu LSP dùng để hướng dẫn **kế thừa (inheritance)**, nhưng ngày nay LSP mở rộng thành nguyên lý thiết kế cho **mọi Interfaces và Implementations** (kể cả REST services ở cấp độ kiến trúc).

### ❌ 2 Ví dụ Vi phạm LSP kinh điển (`Slides 3, 6, 7`)
1. **`Square extends Rectangle` (`Slides 6–7`):**
   - Ở `Rectangle`, `width` và `height` có thể thay đổi độc lập (`setWidth(5); setHeight(10)` $\Rightarrow$ diện tích = `50`).
   - Ở `Square`, `setWidth` và `setHeight` buộc cả hai cạnh thay đổi cùng nhau (`setWidth(5); setHeight(10)` $\Rightarrow$ cả 2 cạnh thành `10`, diện tích = `100`!).
   - Client (`User`) tin rằng mình đang làm việc với `Rectangle` sẽ nhận kết quả sai $\Rightarrow$ `Square` **KHÔNG** phải là subtype hợp lệ của `Rectangle`!
2. **`Stack extends List` (`Slide 3`):** `List` cho phép `addHead("x")`, `insert(index)`, `clear()`, không phù hợp bất biến LIFO của `Stack` — *"Context Matters!"*.

### ✅ Ví dụ Tuân thủ LSP (`Slide 8`)
- `Billing` gọi interface/base class `License` có phương thức `calcFee()`.
- Hai lớp con `PersonalLicense` và `BusinessLicense` cài đặt thuật toán tính phí khác nhau, nhưng hành vi của `Billing` **không phụ thuộc vào việc nó đang dùng subtype nào** (không cần `if (license instanceof BusinessLicense)`).

### 🏗️ Hậu quả khi vi phạm LSP ở cấp độ Kiến trúc (`Slide 9`)
- Chỉ một vi phạm nhỏ về tính thay thế (ví dụ 1 dịch vụ taxi/thanh toán không tuân thủ chuẩn REST contract chung) sẽ làm kiến trúc hệ thống bị **ô nhiễm bởi hàng loạt cơ chế kiểm tra ngoại lệ rườm rà (`if/switch` đặc thù)**.

---

## 2.4. ISP — Interface Segregation Principle (`Ch2.2 - Slides 12–20`)

### 📌 Định nghĩa chuẩn
> **Không nên ép client phụ thuộc vào những phương thức/module mà nó không sử dụng.**  
> *(Interfaces should be small and specific; avoid "fat interfaces" carrying baggage you don't need).*

### 🔍 Phân tích các khía cạnh của ISP
1. **Ví dụ `OPS` (`Slides 12–13`):**
   - `User1` chỉ gọi `op1()`, `User2` chỉ gọi `op2()`, `User3` chỉ gọi `op3()` nhưng cả 3 đều phụ thuộc trực tiếp vào lớp `OPS` chứa cả `+op1 +op2 +op3`.
   - Trong ngôn ngữ kiểu tĩnh (như Java/C++), nếu chữ ký `op2()` đổi, `User1` dù không dùng `op2` vẫn bị buộc **biên dịch lại và triển khai lại (recompilation & redeployment)**!
   - **Giải pháp:** Tách thành 3 interfaces nhỏ `U1Ops (+op1)`, `U2Ops (+op2)`, `U3Ops (+op3)`; lớp `OPS` implements cả 3 interfaces này.
2. **ISP và Ngôn ngữ lập trình (`Slide 16`):**
   - **Statically typed languages (Java, C++, C#):** Lệnh `import / use / include` tạo ra phụ thuộc mã nguồn cứng buộc phải *recompile & redeploy*.
   - **Dynamically typed languages (Ruby, Python):** Không có khai báo kiểu cứng ở source code mà suy diễn lúc runtime $\Rightarrow$ không tạo phụ thuộc source code ép recompile, linh hoạt hơn (nhưng nguyên lý ISP ở cấp kiến trúc vẫn hoàn toàn áp dụng!).
3. **ISP ở cấp độ Kiến trúc (`Slide 17`):**
   - Xét `System S` $\to$ `Framework F` $\to$ `Database D`.
   - Nếu `D` chứa nhiều tính năng thừa mà `F` không dùng (và `S` không quan tâm), bất kỳ thay đổi hay lỗi nào ở các tính năng thừa đó trong `D` cũng có thể ép phải redeploy `F` và `S`, hoặc làm sập cả `F` và `S`!

---

## 2.5. DIP — Dependency Inversion Principle (`Ch2.2 - Slides 22–34`)

### 📌 Định nghĩa chuẩn (`Slide 26`)
> 1. **High-level modules should not depend on low-level modules. Both should depend on abstractions.**  
> 2. **Abstractions should not depend upon details. Details should depend upon abstractions.**

- Hệ thống linh hoạt nhất là hệ thống mà các phụ thuộc mã nguồn (*source code dependencies*) **chỉ tham chiếu tới sự trừu tượng (abstractions), không tham chiếu tới chi tiết cụ thể dễ biến động (volatile concretions)**.
- *(Lưu ý thực tế: Ta bỏ qua các lớp nền tảng cực kỳ ổn định như `java.lang.String`, chỉ tập trung tránh phụ thuộc vào **volatile concrete elements** đang phát triển thường xuyên).*

### 🔄 Đảo chiều phụ thuộc hoạt động như thế nào? (`Slides 22–25`)
- Trong cây gọi hàm truyền thống (`Main` $\to$ `HL1` $\to$ `ML1` $\to$ `LL1`), phụ thuộc mã nguồn chạy **cùng chiều** với luồng điều khiển (*flow of control*) từ trên xuống dưới.
- Khi `HL1` định nghĩa một interface `I` (có hàm `+F()`), và `ML1` thực thi (`implements`) interface `I`:
  - Lúc runtime, `HL1` vẫn gọi `F()` trong `ML1` (luồng điều khiển đi từ `HL1` $\to$ `ML1`).
  - Nhưng ở source code, `ML1` phụ thuộc ngược lên interface `I` thuộc về `HL1` $\Rightarrow$ **Phụ thuộc mã nguồn ngược chiều luồng điều khiển (Dependency Inversion)**!

### 🛡️ Stable Abstractions & 4 Quy tắc Lập trình Tuân thủ DIP (`Slides 27–28`)
Vì thay đổi interface kéo theo thay đổi mọi lớp thực thi, trong khi thay đổi lớp thực thi hiếm khi làm đổi interface $\Rightarrow$ **Interfaces ít biến động hơn implementations (less volatile)**. Kiến trúc sư giỏi luôn tìm cách thêm tính năng mà không phải sửa interface.

**4 Coding Practices bắt buộc nhớ (`Slide 28`):**
1. **Don't refer to volatile concrete classes** $\rightarrow$ Tham chiếu tới abstract interfaces (dẫn tới việc dùng *Abstract Factory* khi khởi tạo đối tượng).
2. **Don't derive from volatile concrete classes** $\rightarrow$ Rất thận trọng khi kế thừa từ lớp cụ thể vì kế thừa là mối liên kết cứng nhất trong OOP.
3. **Don't override concrete functions** $\rightarrow$ Hàm cụ thể thường mang theo phụ thuộc mã nguồn; hãy biến hàm đó thành `abstract` và tạo nhiều implementations.
4. **Never mention the name of anything concrete and volatile.**

### 🏭 Abstract Factory & Đường cong Ranh giới Kiến trúc (`Slides 29–32`)
- Vì lệnh `new ConcreteImpl()` bắt buộc phụ thuộc vào lớp cụ thể, ta dùng **`Abstract Factory` Pattern**:
  - **Bên trên đường ranh giới (Abstract side):** `Application` gọi interface `Service` và gọi interface `ServiceFactory (+makeSvc())`.
  - **Bên dưới đường ranh giới (Concrete side):** `ServiceFactoryImpl` thực thi `ServiceFactory`, khởi tạo (`<<creates>>`) `ConcreteImpl` (lớp thực thi `Service`).
  - **Đường cong màu đỏ (Architectural Boundary):** Phân tách phần Trừu tượng khỏi phần Cụ thể. **Mọi mũi tên phụ thuộc mã nguồn cắt qua đường cong này đều chỉ theo CÙNG MỘT CHIỀU hướng về phía Abstract** $\Rightarrow$ Chính là tiền đề tạo nên **The Dependency Rule**!

---

## 2.6. Lời Giải Tóm Tắt Toàn Bộ 6 Bài Tập Trên Lớp Chương 2

1. **SRP Exercise 1 — `OrderService` (`Ch2.1 - Slide 14`):**
   - *Vấn đề:* `OrderService` ôm 3 hàm `createOrder()` (lưu DB - Actor: DBA/Order Ops), `processPayment()` (trừ tiền thẻ - Actor: Finance/Accounting), `sendConfirmationEmail()` (gửi mail - Actor: Marketing/Customer Care) $\rightarrow$ vi phạm SRP vì có 3 lý do thay đổi.
   - *Refactor:* Tách thành `OrderRepository`, `PaymentProcessor`, `OrderNotificationService`, và dùng `OrderFacade` (hoặc `OrderCoordinator`) điều phối.
2. **SRP Exercise 2 — `Hotel Keeper` (`Ch2.1 - Slide 15`):**
   - *Thiết kế:* Mỗi nhà hàng chỉ chịu trách nhiệm thực đơn riêng của mình: `VegRestaurant`, `NonVegRestaurant`, `OmnivoreRestaurant` (cùng thực thi `Restaurant` với hàm `getMenu()`). Lớp `HotelKeeper` đóng vai trò **Facade** cung cấp `getVegMenu()`, `getNonVegMenu()`, `getOmnivoreMenu()` để client không cần biết cấu trúc nội bộ các nhà hàng.
3. **OCP Exercise 2a — `Online Payment System` (`Ch2.1 - Slide 32`):**
   - *Thiết kế:* Dùng **Strategy Pattern** (kết hợp Template/Workflow cố định): Tạo interface `PaymentStrategy` (`pay(Order)`). Các lớp `CreditCardPayment`, `BankTransferPayment`, `EWalletPayment` thực thi interface này. Lớp `PaymentWorkflowService` giữ quy trình ổn định (`validateOrder` $\to$ `strategy.pay` $\to$ `confirmResult`) mà không phải sửa code khi thêm `CryptoPayment` hay `QRPayment`.
4. **OCP Exercise 2b — `Sorting Strategy` (`Ch2.1 - Slide 33`):**
   - Interface `SortStrategy<T> { void sort(List<T> items); }`, các lớp `QuickSort`, `MergeSort`, `SelectionSort`, và lớp ngữ cảnh `SortedList` gọi `strategy.sort(items)`.
5. **ISP Exercise — `OfficeDevice` (`Ch2.2 - Slide 19`):**
   - *Vi phạm:* `OfficeDevice` ép `Printer` phải cài đặt `scan()` và `fax()` rỗng/ném ngoại lệ, ép `Scanner` cài `print()` và `fax()`.
   - *Refactor:* Tách thành 3 role interfaces nhỏ: `Printable { void print(); }`, `Scannable { void scan(); }`, `Faxable { void fax(); }`. `Printer implements Printable`, `Scanner implements Scannable`, `MultiFunctionPrinter implements Printable, Scannable, Faxable`.
6. **DIP Exercise 1 — `Cross-Platform Notification System` (`Ch2.2 - Slide 33`):**
   - *Thiết kế với Abstract Factory:*
     - Interfaces sản phẩm: `EmailNotifier`, `SmsNotifier`.
     - Interface nhà máy: `NotificationFactory { EmailNotifier createEmailNotifier(); SmsNotifier createSmsNotifier(); }`.
     - Họ Web: `WebNotificationFactory` tạo `WebEmailNotifier` và `WebSmsNotifier`.
     - Họ Mobile: `MobileNotificationFactory` tạo `MobileEmailNotifier` và `MobileSmsNotifier`.
     - `EnterpriseApp` chỉ phụ thuộc vào `NotificationFactory`, `EmailNotifier`, `SmsNotifier` $\Rightarrow$ mọi phụ thuộc cắt qua ranh giới đều trỏ về phía Abstract, tuân thủ tuyệt đối DIP!
