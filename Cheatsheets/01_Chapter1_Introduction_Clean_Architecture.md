# 📘 Chapter 1: Introduction to Software Architecture & Separation of Concerns

> **Nguồn:** `Chapter1_SA_CC_2.pdf` (33 slides) — Tham chiếu từ *Clean Architecture (Robert C. Martin, 2017)* & *Fundamentals of Software Architecture (Mark Richards & Neal Ford, 2020)*.

---

## 1.1. Overview of Design (Tổng quan về Thiết kế & Kiến trúc)

### 🎯 Mục tiêu tối thượng của Kiến trúc phần mềm (`Slide 12`)
> *"The goal of software architecture is to **minimize the human resources** required to build and maintain the required system."* — Robert C. Martin

- **Thước đo chất lượng thiết kế (Measure of design quality):** Chính là **nỗ lực (effort)** cần thiết để đáp ứng nhu cầu của khách hàng.
  - Nếu nỗ lực này **thấp và duy trì ở mức thấp trong suốt vòng đời hệ thống** $\Rightarrow$ Thiết kế **TỐT**.
  - Nếu mỗi lần phát hành mới nỗ lực ngày càng tăng (tốc độ chậm dần, chi phí tăng vọt) $\Rightarrow$ Thiết kế **TỆ**.

### 📚 4 Định nghĩa kinh điển về Software Architecture (`Slide 13`)
| Tác giả / Tổ chức | Từ khóa nhận diện trong trắc nghiệm (Keywords) | Nội dung cốt lõi |
| :--- | :--- | :--- |
| **Martin Fowler** | *"shared understanding of the system design"* | Trong các dự án thành công, các lập trình viên giỏi có chung một **sự hiểu biết thống nhất (shared understanding)** về thiết kế hệ thống — đó chính là kiến trúc. |
| **ANSI/IEEE Std 1471-2000** | *"fundamental organization... embodied in its components, relationships to each other and the environment, principles governing its design and evolution"* | Tổ chức nền tảng của hệ thống thể hiện qua các thành phần, mối quan hệ giữa chúng và với **môi trường**, cùng các nguyên tắc chi phối thiết kế và **sự tiến hóa (evolution)**. |
| **SEI (Software Engineering Institute)** | *"structure or structures... software elements, externally visible properties, relationships among them"* | Cấu trúc của hệ thống bao gồm các phần tử phần mềm, **các thuộc tính có thể quan sát từ bên ngoài (externally visible properties)** của chúng, và mối quan hệ giữa chúng. |
| **Garlan and Shaw** | *"beyond the algorithms and data structures... gross organization and global control structure; protocols for communication, synchronization, data access..."* | Vượt ra ngoài thuật toán và cấu trúc dữ liệu; giải quyết tổ chức tổng thể, cấu trúc điều khiển toàn cục, giao thức giao tiếp/đồng bộ/truy cập dữ liệu, phân bổ chức năng, phân tán vật lý, hiệu năng và lựa chọn phương án thiết kế. |

---

## 1.2. Defining Software Architecture — 4 Chiều của Kiến trúc (`Slides 14–18`)

Theo **Mark Richards & Neal Ford (2020)**, kiến trúc phần mềm không chỉ là sơ đồ cấu trúc mà được định nghĩa bởi **4 chiều (Four Dimensions)**:

```
         ◄────────── Architecture Characteristics ("-ilities") ──────────►
        ▲                                                                 ▲
        │   ┌─────────────────────────────────────────────────────────┐   │
Architecture│   │  Architecture Styles Used (Layered, Microkernel,        │   │Design
Decisions   │   │  Service-based, Microservices, Space-based...)          │   │Principles
(Rules /    │   └─────────────────────────────────────────────────────────┘   │(Guidelines)
Constraints)│   ═══════════════════════════════════════════════════════════   │
        ▼                ┬                 ┬                 ┬            ▼
         ◄─────────────────────────── Structure ─────────────────────────►
```

1. **Structure of the system (`Slide 15`):** Kiểu kiến trúc (*architecture styles*) được sử dụng trong hệ thống như *Layered*, *Microservices*, hay *Microkernel*.
2. **Architecture characteristics (`Slide 16`):** Các đặc tính chất lượng (*"-ilities"* như Availability, Reliability, Testability, Scalability, Security, Agility, Fault Tolerance, Elasticity, Recoverability, Performance, Deployability, Learnability). Chúng xác định **tiêu chí thành công (success criteria)** của hệ thống và thường **trực giao (orthogonal)** với chức năng nghiệp vụ (*functionality*).
3. **Architecture decisions (`Slide 17`):** Các **quy tắc bắt buộc (rules & constraints)** quy định hệ thống phải được xây dựng như thế nào, chỉ đạo đội phát triển điều gì **được phép** và **không được phép** làm.
   - *Ví dụ trên slide:* Trong kiến trúc phân tầng, quy định *"Chỉ có Business layer và Services layer mới được phép truy cập Persistence layer; Presentation layer bị cấm gọi trực tiếp Shared Component hoặc Persistence layer"*.
4. **Design principles (`Slide 18`):** Các **hướng dẫn khuyến nghị (guidelines)** linh hoạt hơn so với quyết định cứng, giúp định hướng cách xây dựng hệ thống tốt hơn.
   - *Ví dụ trên slide:* *"Bất cứ khi nào có thể, hãy tận dụng giao tiếp bất đồng bộ (async messaging) giữa các microservices để tăng hiệu năng"* (không cấm hoàn toàn REST/gRPC khi thật sự cần đồng bộ, nên đây là *guideline/principle*, không phải *hard constraint*).

> ⚠️ **Bẫy trắc nghiệm phân biệt Architecture Decision vs Design Principle:**
> - **Decision = Rule / Constraint** (Bắt buộc: *"Must / Only X can access Y / Never..."*).
> - **Principle = Guideline** (Khuyến nghị ưu tiên: *"Whenever possible, prefer / leverage..."*).

---

## 1.3. Expectations of an Architect & Laws of Software Architecture (`Slides 19–21`)

### 8 Kỳ vọng cốt lõi đối với một Software Architect (`Slide 20`)
1. **Make architecture decisions:** Đưa ra các quyết định kiến trúc (định hướng kỹ thuật, không phải tự quyết độc đoán).
2. **Continually analyze the architecture:** Liên tục phân tích, đánh giá lại kiến trúc để chống suy thoái (*architectural decay*).
3. **Keep current with latest trends:** Luôn cập nhật xu hướng công nghệ và ngành mới nhất.
4. **Ensure compliance with decisions:** Đảm bảo đội phát triển tuân thủ các quyết định kiến trúc đã đề ra.
5. **Diverse exposure and experience:** Có trải nghiệm và kinh nghiệm đa dạng trên nhiều công nghệ/môi trường (*Technical Breadth*).
6. **Have business domain knowledge:** Có hiểu biết về lĩnh vực nghiệp vụ kinh doanh.
7. **Possess interpersonal skills:** Có kỹ năng giao tiếp, làm việc nhóm, lãnh đạo (leadership & teamwork).
8. **Understand and navigate politics:** Hiểu và điều hướng được yếu tố chính trị trong tổ chức (đàm phán, thuyết phục các stakeholders vì mọi quyết định kiến trúc đều sẽ bị chất vấn bởi PM, khách hàng, developers).

### ⚖️ Hai Định luật Vàng của Kiến trúc Phần mềm (`Slide 21`)
- **First Law (Định luật 1):** **Everything in software architecture is a trade-off.** *(Mọi thứ trong kiến trúc phần mềm đều là sự đánh đổi).*
  - *Hệ quả 1 (Corollary 1):* Nếu một kiến trúc sư nghĩ rằng họ vừa phát hiện ra thứ gì đó không có sự đánh đổi, rất có thể họ **chỉ chưa tìm ra sự đánh đổi đó mà thôi**.
- **Second Law (Định luật 2):** **WHY is more important than HOW.** *(Lý do TẠI SAO đưa ra quyết định quan trọng hơn nhiều so với việc làm NHƯ THẾ NÀO).*

---

## 1.4. Separation of Concerns & Clean Architecture (`Slides 22–28`)

### Mục tiêu chung của mọi kiến trúc (`Slides 22–23`)
Mọi kiến trúc tốt đều có chung một mục tiêu là **Separation of Concerns (Phân tách mối quan tâm)** bằng cách chia phần mềm thành các tầng (*layers*): ít nhất một tầng cho **business rules** và một tầng cho **user & system interfaces**.

Nhờ đó tạo ra hệ thống đạt **5 đặc tính độc lập** (Martin 2017):
1. **Independent of frameworks** (Không bị trói buộc vào thư viện/framework cụ thể).
2. **Testable** (Business rules có thể kiểm thử mà không cần UI, Database, Web Server).
3. **Independent of the UI** (Đổi Web UI sang Console/Mobile không làm đổi business rules).
4. **Independent of the database** (Đổi Oracle/SQL Server sang MongoDB/BigTable không ảnh hưởng business rules).
5. **Independent of any external agency** (Business rules không hề biết gì về thế giới bên ngoài).

### ⭕ Sơ đồ Vòng tròn Đồng tâm Clean Architecture & The Dependency Rule (`Slides 24–28`)

4 vòng tròn từ **ngoài vào trong** (có thể có nhiều hơn hoặc ít hơn 4 vòng, nhưng quy tắc phụ thuộc luôn bất biến):
1. **Frameworks & Drivers** *(Ngoài cùng — Outermost)*: Web, UI, Devices, DB, External Interfaces $\rightarrow$ *Low-level concrete details / Mechanisms*.
2. **Interface Adapters**: Controllers, Presenters, Gateways $\rightarrow$ Chuyển đổi dữ liệu giữa định dạng tiện cho Use Cases/Entities và định dạng tiện cho DB/Web.
3. **Application Business Rules**: Use Cases (Use Case Interactor, Input Port, Output Port) $\rightarrow$ Quy tắc nghiệp vụ đặc thù của ứng dụng.
4. **Enterprise Business Rules** *(Trong cùng — Innermost)*: **Entities** $\rightarrow$ Quy tắc nghiệp vụ cốt lõi, tổng quát nhất và cấp cao nhất (*Highest-level policies*).

#### 🔒 THE DEPENDENCY RULE (`Slide 25`)
> **Source code dependencies must point ONLY INWARD, toward higher-level policies.**

- Càng đi vào trong, mức độ **trừu tượng (abstraction)** và **chính sách (policy)** càng tăng. Vòng ngoài là **mechanisms (cơ chế chi tiết)**, vòng trong là **policies (chính sách)**.
- **Không một thứ gì ở vòng trong được biết bất cứ điều gì về vòng ngoài:** Tên class, hàm, biến, hay định dạng dữ liệu (*data formats*) khai báo ở vòng ngoài **tuyệt đối không được xuất hiện** trong mã nguồn của vòng trong.

#### 🔄 Crossing Boundaries — Giải quyết mâu thuẫn giữa Luồng điều khiển và Phụ thuộc mã nguồn (`Slide 27`)
- **Luồng điều khiển (Flow of control):** Bắt đầu ở `Controller` $\rightarrow$ đi vào `Use Case Interactor` $\rightarrow$ đi ra thực thi ở `Presenter` (từ trong gọi ra ngoài!).
- **Phụ thuộc mã nguồn (Source code dependencies):** Mọi mũi tên phụ thuộc đều phải chỉ **vào trong** hướng về `Use Cases`.
- **Cách giải quyết:** Sử dụng **Dependency Inversion Principle (DIP)**!
  - `Use Case` định nghĩa một interface ở vòng trong (ví dụ `Use Case Output Port`).
  - `Presenter` ở vòng ngoài `implements` interface `Output Port` đó $\Rightarrow$ Mũi tên phụ thuộc mã nguồn của `Presenter` trỏ **ngược chiều luồng điều khiển** để hướng vào vòng trong!

#### 📦 Dữ liệu nào đi qua ranh giới? (`Slide 28`)
- Chỉ truyền các **cấu trúc dữ liệu đơn giản, cô lập** (*isolated, simple data structures*: basic structs, simple DTOs, tham số hàm).
- **Không truyền** Entity objects hay Database Row structures xuyên qua ranh giới (vì sẽ vi phạm Dependency Rule).
- Khi truyền dữ liệu qua ranh giới, dữ liệu **luôn phải ở định dạng thuận tiện nhất cho vòng trong (most convenient for the inner circle)**.

---

## 1.5. Giao điểm của Kiến trúc với DevOps, Process và Data (`Slides 29–32`)

1. **Operations / DevOps (`Slide 30`):**
   - Thập niên 1990–2000: Kiến trúc sư giả định họ không kiểm soát được bộ phận vận hành (Operations), dẫn đến các kiến trúc nặng nề như *ESB-driven SOA*.
   - Sự ra đời của **DevOps** tạo ra mối giao thoa chặt chẽ giữa kiến trúc và vận hành $\rightarrow$ sinh ra các kiến trúc gắn kết mối quan tâm vận hành ngay trong thiết kế như **Microservices**.
2. **Process (`Slide 31`):**
   - Kiến trúc phần mềm (cấu trúc) **phần lớn trực giao (mostly orthogonal)** với quy trình phát triển phần mềm (Waterfall, Agile...). Cách bạn xây phần mềm ít tác động đến cấu trúc cuối cùng của nó.
   - Tuy nhiên, quy trình **có tác động lớn đến cách kiến trúc sư làm việc** (ví dụ trong dự án Agile: thiết kế lặp tăng trưởng *iterative*, phản hồi nhanh thay vì Big Design Up Front).
3. **Data (`Slide 32`):**
   - Hầu hết ứng dụng nghiêm túc đều lưu trữ dữ liệu ngoài (Relational DB hoặc NoSQL).
   - DBA phối hợp chặt chẽ với Software Architect để xây dựng **Data Architecture**, phân tích mối quan hệ dữ liệu và tái sử dụng ảnh hưởng thế nào đến danh mục ứng dụng.
