# 🎯 Đề Cương Tổng Quan & Bí Kíp Ôn Thi Cuối Kỳ: Kiến Trúc Phần Mềm (Software Architecture)

> **Học phần:** Software Architecture — Trường Đại học Bách Khoa, ĐHQG-HCM (HCMUT)  
> **Giảng viên:** TS. Trương Thị Thái Minh (`thaiminh@hcmut.edu.vn`)  
> **Trọng số điểm cuối kỳ:** **60%** (Group Project: 40%, Group Seminar: +10% bonus vào Project)  
> **Tài liệu gốc tham chiếu:** Clean Architecture (*Robert C. Martin, 2017*), Fundamentals of Software Architecture (*Mark Richards & Neal Ford, 2020*), Documenting Software Architectures: Views and Beyond (*Paul Clements et al., 2011*).

---

## 1. Bản Đồ 4 Chuẩn Đầu Ra (Learning Outcomes) & Trọng Tâm Đề Thi

Toàn bộ đề thi cuối kỳ xoay quanh **4 nhóm năng lực cốt lõi (L.O.1 → L.O.4)** đã được công bố tại `Chapter 1 - Slide 5`:

| Mã L.O | Chuẩn đầu ra (Learning Outcomes) | Chương tương ứng | Dạng câu hỏi thường gặp trong đề thi |
| :--- | :--- | :--- | :--- |
| **L.O.1.1** | Áp dụng các nguyên lý thiết kế **SOLID** | **Chapter 1 & 2** | Đọc đoạn code / sơ đồ UML phát hiện vi phạm SRP, OCP, LSP, ISP, DIP; tái cấu trúc (refactor) bằng **Facade**, **Strategy**, **Abstract Factory**; giải thích **Dependency Rule** của Clean Architecture. |
| **L.O.1.2** | Áp dụng khái niệm **Cohesion & Coupling** | **Chapter 3** | Phân biệt 7 mức Cohesion (từ *Functional* đến *Coincidental*); tính **LCOM1, LCOM2** từ đồ thị method-attribute; tính **Afferent ($C_a$)**, **Efferent ($C_e$)** và **Instability ($I$)**. |
| **L.O.2.1** | Áp dụng các kiểu kiến trúc **Monolithic** | **Chapter 4 & 5.1** | Phân tích **Layered** (Closed/Open layer, Sinkhole 80-20), **Pipeline** (4 loại Filter), **Microkernel** (Core + Plug-in runtime/compile, Registry, Contract); xác định số **Architecture Quantum = 1**. |
| **L.O.2.2** | Áp dụng các kiểu kiến trúc **Distributed** | **Chapter 4 & 5.2** | Phân tích 8 Fallacies of Distributed Computing; thiết kế **Service-Based Architecture (SBA)** (4–12 services, ACID, DB partitioning) & **Microservices** (Bounded Context, Sidecar/Service Mesh, Choreography vs Orchestration, Saga). |
| **L.O.3.1** | Phân tích tác động của **Architecture Characteristics** lên quyết định thiết kế | **Chapter 4** | Phân loại Operational / Structural / Cross-cutting & 7 nhóm **ISO 25010**; dịch **Domain Concerns → "-ilities"**; tránh **Entity Trap**, tìm Component theo **Actor/Actions** hoặc **Workflow**. |
| **L.O.3.2** | Phân tích **Trade-offs** của các kiến trúc | **Chapter 1, 3, 4, 5** | So sánh **Topic (Pub/Sub) vs Queues (Point-to-Point)**; đối chiếu **Bảng Star Ratings** giữa 5 Architecture Styles để chọn kiến trúc *"Least Worst"*. |
| **L.O.4.1 & 4.2** | Tạo tài liệu kiến trúc & sử dụng đúng ký hiệu sơ đồ theo các góc nhìn (**Views**) | **Chapter 6** | Phân biệt **Module Views**, **Component & Connector (C&C) Views**, **Allocation Views** (*Deployment, Install, Work Assignment*); đọc ma trận **DSM**; áp dụng quy tắc vẽ UML chuẩn cho C&C (Ports, Simple vs Rich Connectors). |

---

## 2. Bảng Công Thức & Quy Tắc Tính Toán Bắt Buộc Thuộc Lòng

### 2.1. Độ thiếu gắn kết phương thức — LCOM1 & LCOM2 (Chidamber & Kemerer, 1991)
Cho một lớp có $M$ phương thức:
- **Tổng số cặp phương thức:**
  $$NP = \binom{M}{2} = \frac{M(M - 1)}{2}$$
- Gọi:
  - $Q$ = Số cặp phương thức **CÓ dùng chung** ít nhất một thuộc tính (attribute/field).
  - $P = NP - Q$ = Số cặp phương thức **KHÔNG dùng chung** bất kỳ thuộc tính nào.
- **Công thức:**
  $$\text{LCOM1} = P$$
  $$\text{LCOM2} = \begin{cases} P - Q, & \text{nếu } P \ge Q \\ 0, & \text{nếu } P < Q \end{cases}$$

> ⚠️ **Bẫy đề thi cực kỳ quan trọng (`Chapter 3 - Slide 24`, ví dụ class `C4`):**  
> LCOM1 và LCOM2 của Chidamber & Kemerer **chỉ xét việc truy cập chung thuộc tính (attributes)**, **KHÔNG tính việc method này gọi method kia**! Trong ví dụ `C4` trên slide, dù $m_2 \to m_3$ và $m_4 \to m_3$, nhưng chỉ có cặp $(m_1, m_2)$ dùng chung thuộc tính $a_1, a_2$ nên $Q = 1, P = 6 - 1 = 5 \Rightarrow \text{LCOM1} = 5, \text{LCOM2} = 4$. Giá trị LCOM **càng cao** nghĩa là lớp **càng thiếu gắn kết (Low Cohesion)** và nên tách nhỏ thành nhiều lớp.

### 2.2. Độ ghép nối & Độ bất ổn định — Coupling & Instability
- **$C_a$ (Afferent Coupling — Incoming dependencies):** Số module/component bên ngoài **phụ thuộc vào** component đang xét.
  - Mẹo nhớ: chữ **a** đứng đầu bảng chữ cái → *arriving / incoming*.
  - $C_a$ càng cao $\Rightarrow$ component càng **ổn định (stable)** vì có nhiều bên phụ thuộc vào nó (sửa nó sẽ gây hậu quả lớn). Khuyến nghị: $0 \le C_a \le 500$.
- **$C_e$ (Efferent Coupling — Outgoing dependencies):** Số module/component bên ngoài mà component đang xét **gọi tới / phụ thuộc vào**.
  - Mẹo nhớ: chữ **e** → *exit / outgoing*.
  - Khi **$C_e > 20$** $\Rightarrow$ dấu hiệu mất ổn định nghiêm trọng. Khuyến nghị: $0 \le C_e \le 20$.
- **Chỉ số Bất ổn định (Instability $I$):**
  $$I = \frac{C_e}{C_e + C_a} \quad (I \in [0, 1])$$
  - $I \to 0$: Rất ổn định (*Very stable* — nhiều incoming, ít outgoing). Khó thay đổi vì tác động dây chuyền lớn.
  - $I \to 1$: Rất dễ biến động (*Very unstable / volatile* — nhiều outgoing, ít incoming). Dễ vỡ khi các module nó gọi bị thay đổi.
  - **Khoảng giá trị khuyến nghị:** **$0 \le I \le 0.3$** hoặc **$0.7 \le I \le 1.0$**. **Cần tránh các component có độ ổn định trung bình ($0.3 < I < 0.7$)!**

### 2.3. Đọc Ma Trận Cấu Trúc Phụ Thuộc — DSM (Dependency Structure Matrix)
Theo quy ước chuẩn trong `Chapter 6 - Slide 29 (Figure 2.9)`:
- **Cột (Column)** = `using module` (module đi gọi / phụ thuộc).
- **Hàng (Row)** = `used module` (module được gọi).
- Ô `(row i, col j) = 1` nghĩa là **module ở cột `j` sử dụng (`«use»`) module ở hàng `i`**.  
  *(Lưu ý: Khi đi thi luôn đọc kỹ hộp **Key** của bảng DSM đề bài cho để xác nhận chiều dòng → cột hay cột → dòng!)*

---

## 3. Bảng Đối Chiếu Vàng: 5 Architecture Styles (Chapter 5)

Bảng tổng hợp chính xác từng ngôi sao (★ trên thang 1★ → 5★) từ các slide `Chapter 5-1` và `Chapter 5-2`:

| Tiêu chí | Layered | Pipeline | Microkernel | Service-Based (SBA) | Microservices |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Phân loại triển khai** | Monolithic | Monolithic | Monolithic | Distributed | Distributed |
| **Kiểu phân hoạch (Partitioning)** | Technical | Technical | Domain & Technical | Domain | Domain |
| **Số lượng Quanta** | 1 | 1 | 1 | 1 to many | 1 to many |
| **Deployability** | ★ | ★★ | ★★★ | ★★★★ | ★★★★ |
| **Elasticity** | ★ | ★ | ★ | ★★ | ★★★★★ |
| **Evolutionary** | ★ | ★★★ | ★★★ | ★★★ | ★★★★★ |
| **Fault tolerance** | ★ | ★ | ★ | ★★★★ | ★★★★ |
| **Modularity** | ★ | ★★★ | ★★★ | ★★★★ | ★★★★★ |
| **Overall cost** *(5★ = Rẻ nhất)* | ★★★★★ | ★★★★★ | ★★★★★ | ★★★★ | ★ *(Đắt nhất)* |
| **Performance** | ★★ | ★★ | ★★★ | ★★★ | ★★ |
| **Reliability** | ★★★ | ★★★ | ★★★ | ★★★★ | ★★★★ |
| **Scalability** | ★ | ★ | ★ | ★★★ | ★★★★★ |
| **Simplicity** | ★★★★★ | ★★★★★ | ★★★★ | ★★★ | ★ *(Phức tạp nhất)* |
| **Testability** | ★★ | ★★★ | ★★★ | ★★★★ | ★★★★ |

> 💡 **Mẹo nhớ cực nhanh khi làm bài chọn Architecture Style:**
> - Cần **rẻ, đơn giản, ra mắt nhanh (Time & Budget)**, nghiệp vụ truyền thống $\rightarrow$ **Layered** (nhưng coi chừng *Architecture Sinkhole > 20%*).
> - Xử lý luồng dữ liệu một chiều qua các bước biến đổi/lọc (ETL, Unix shell, Kafka streaming, MapReduce) $\rightarrow$ **Pipeline**.
> - Hệ thống có phần lõi ổn định nhưng cần cắm thêm tính năng/quy tắc tùy biến theo sản phẩm/khách hàng/thiết bị (IDE như VS Code, tính bảo hiểm, đánh giá thiết bị cũ) $\rightarrow$ **Microkernel (Plug-in)**.
> - Hệ thống doanh nghiệp cần tách theo **Domain**, chịu lỗi tốt, dễ deploy/test nhưng **vẫn cần giao dịch ACID** và **không muốn độ phức tạp/chi phí quá cao của Microservices** $\rightarrow$ **Service-Based Architecture (SBA)** (4–12 coarse-grained services, trung bình ~7 services).
> - Hệ thống quy mô cực lớn, yêu cầu **Scalability (5★), Elasticity (5★), Evolutionary (5★), Modularity (5★)** tối đa, chấp nhận chi phí cao (1★), độ phức tạp vận hành lớn (1★) và dữ liệu nhất quán cuối cùng (**BASE / Saga**) $\rightarrow$ **Microservices**.

---

## 4. Tóm Tắt Siêu Tốc 3 Nhóm Views Trong Tài Liệu Kiến Trúc (Chapter 6)

| Nhóm View | Đơn vị mô tả | Phần tử (Elements) | Quan hệ (Relations) | Dùng để phân tích / mục đích chính |
| :--- | :--- | :--- | :--- | :--- |
| **1. Module Views** *(Static / Code)* | Đơn vị cài đặt (*Units of implementation*) | Modules (classes, packages, layers, subsystems, data entities) | `is-part-of`, `depends-on`, `is-a` | Blueprint cho code, phân tích tác động thay đổi (*impact analysis*), modifiability, reusability. **KHÔNG** dùng để phân tích runtime performance/reliability. |
| **2. C&C Views** *(Runtime / Execution)* | Đơn vị thực thi (*Units of execution*) | **Components** (processes, clients, servers, data stores) có **Ports**; **Connectors** (client-server, DB access, pub-sub) có **Roles** | **Attachments** (nối Port với Role), **Interface delegation** | Hiểu cách hệ thống chạy ở runtime, phân tích **performance, reliability, availability**. *(Lưu ý: Component chỉ nối với Connector qua Port, cấm nối trực tiếp 2 Component!)* |
| **3. Allocation Views** *(Environment Mapping)* | Ánh xạ phần mềm sang môi trường phi phần mềm | Software elements + Environmental elements | `allocated-to` (kèm `migrates-to` cho Deployment, `containment` cho Install) | **Deployment** (C&C $\to$ Hardware: performance, security, cost); **Install** (C&C $\to$ File system folders/artifacts: build & deploy); **Work Assignment** (Modules $\to$ Teams: quản lý nhân sự). |

---

## 5. Danh Sách Các File Cheatsheet Chi Tiết Từng Chương

1. [Chương 1: Introduction & Clean Architecture](./01_Chapter1_Introduction_Clean_Architecture.md)
2. [Chương 2: SOLID Principles & Design Patterns](./02_Chapter2_SOLID_Principles_Design_Patterns.md)
3. [Chương 3: Architectural Thinking & Modularity](./03_Chapter3_Architectural_Thinking_Modularity.md)
4. [Chương 4: Architecture Characteristics & Component-Based Thinking](./04_Chapter4_Architecture_Characteristics_Component_Thinking.md)
5. [Chương 5: Architecture Styles (Monolithic & Distributed)](./05_Chapter5_Architecture_Styles.md)
6. [Chương 6: Documenting Software Architecture (Views and Beyond)](./06_Chapter6_Documenting_Software_Architecture.md)
