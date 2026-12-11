# 📒 Chapter 6: Documenting Software Architecture (Views and Beyond)

> **Nguồn:** `Chapter6_SA_CC.pdf` (69 slides) — Tham chiếu từ *Documenting Software Architectures: Views and Beyond, 2nd Edition (Paul Clements et al., 2011)*.

---

## 6.1. Nguyên Lý Tài Liệu Hóa Kiến Trúc & Phương Pháp "Views and Beyond" (`Slides 3–14`)

### 📐 Ranh giới giữa Architecture và Design (`Slide 3`)
> **"Architecture is design, but not all design is architectural."**

- Kiến trúc sư vạch ra ranh giới bằng cách **chốt (bind)** các quyết định bắt buộc để hệ thống đạt được mục tiêu phát triển, hành vi và chất lượng; mọi quyết định còn lại để dành cho các nhà thiết kế và lập trình viên phía sau (*downstream designers and implementers*).
- Một quyết định có phải là kiến trúc hay không **phụ thuộc vào ngữ cảnh (context)**: cấu trúc nội bộ của một subsystem có thể là *kiến trúc* đối với đội làm subsystem đó, nhưng chỉ là chi tiết cài đặt không mang tính kiến trúc đối với kiến trúc sư trưởng toàn hệ thống.

### 📝 Tại sao phải Tài liệu hóa & Đặc tính của Tài liệu (`Slides 4–6`)
- Dù kiến trúc xuất sắc đến đâu cũng sẽ **vô dụng** nếu người cần dùng không biết nó là gì, không hiểu đủ để áp dụng, hoặc tệ nhất là **hiểu sai và áp dụng sai**. *"Documentation speaks for the architect."*
- Tài liệu kiến trúc vừa có tính **Prescriptive (Quy định)** — đặt ràng buộc lên những quyết định *chưa* được đưa ra, vừa có tính **Descriptive (Mô tả)** — ghi lại những quyết định thiết kế *đã* được đưa ra.
- **3 Công dụng nền tảng (Three fundamental uses — `Slide 6`):**
  1. **Means of education** (Phương tiện đào tạo người mới gia nhập dự án).
  2. **Primary vehicle for communication among stakeholders** (Phương tiện giao tiếp chính giữa các bên liên quan).
  3. **Basis for system analysis and construction** (Cơ sở để phân tích chất lượng và xây dựng hệ thống).

### 👥 Bảng 9 Đối Tượng Độc Giả (Stakeholders) & Mục Đích Sử Dụng (`Slides 7–8`)
| Stakeholder | Mục đích sử dụng tài liệu kiến trúc |
| :--- | :--- |
| **Customer** | Đảm bảo chức năng & chất lượng yêu cầu sẽ được bàn giao, đo tiến độ, ước lượng chi phí & kỳ vọng thời gian/ngân sách. |
| **User** | Kiểm tra chức năng mong muốn, hiểu các thành phần chính để hỗ trợ bảo trì khẩn cấp tại hiện trường (*emergency field maintenance*). |
| **Project Manager** | Lập ngân sách & lịch trình, theo dõi tiến độ, phát hiện và giải quyết xung đột tài nguyên lúc phát triển. |
| **Maintainer** | **Hiểu hệ quả/tác động của một thay đổi (*consequences of a change*).** |
| **Network Administrator** | Xác định tải mạng trong các kịch bản sử dụng khác nhau. |
| **Database Administrator (DBA)** | Hiểu dữ liệu được tạo, dùng, cập nhật thế nào và các tính chất DB cần có để đạt mục tiêu chất lượng. |
| **Implementer (Developer)** | **Hiểu các ràng buộc bất khả xâm phạm (*inviolable constraints*) và các vùng tự do được phép khai thác (*exploitable freedoms*).** |
| **Deployer** | Hiểu các phần tử kiến trúc nào được bàn giao và cài đặt tại site khách hàng cùng trách nhiệm của chúng. |
| **Tester** | Tạo kịch bản kiểm thử dựa trên hành vi và tương tác giữa các phần tử phần mềm. |

### 📚 Phương pháp "Views and Beyond" (`Slides 9–14`)
- **Công thức gói tài liệu (`Slide 10`):**
  $$\text{Software Architecture Documentation} = \sum (\text{Relevant Views}) + \text{Documentation Beyond Views}$$
- **4 Bước kỹ thuật của Views & Beyond (`Slide 9`):** (1) Tìm hiểu stakeholders cần gì $\to$ (2) Cung cấp thông tin theo các Views + Beyond-view info $\to$ (3) Kiểm tra xem tài liệu đã thỏa mãn nhu cầu chưa $\to$ (4) Đóng gói dưới dạng hữu ích cho stakeholders.
- **5 Thành phần bên trong TÀI LIỆU CỦA MỘT VIEW (`Slide 12` — Rất hay hỏi!):**
  1. **Primary presentation** (Thường là sơ đồ đồ họa mô tả các phần tử và quan hệ chính).
  2. **Element catalog** (Giải thích, định nghĩa từng phần tử xuất hiện trên sơ đồ và liệt kê thuộc tính của chúng).
  3. **Specification of elements' interfaces and behavior** (Đặc tả giao diện và hành vi).
  4. **Variability guide** (Hướng dẫn các cơ chế tùy biến kiến trúc có sẵn).
  5. **Rationale and design information** (Lý do tại sao thiết kế như vậy).
- **4 Thành phần của TÀI LIỆU NGOÀI VIEW (Applies to ALL views / Beyond Views — `Slide 13`):**
  1. **Introduction & Reader's guide** (Giới thiệu gói tài liệu & hướng dẫn tra cứu nhanh).
  2. **How views relate to one another and to the system as a whole** (Ánh xạ liên kết giữa các views).
  3. **Constraints and rationale for the overall architecture** (Ràng buộc và lý do cấp tổng thể).
  4. **Management information** (Thông tin quản lý để bảo trì bộ tài liệu).
- **3 Góc nhìn đồng thời của Kiến trúc sư (`Slide 14`):**
  1. Cấu trúc các đơn vị cài đặt tĩnh $\rightarrow$ **Module Views**
  2. Cấu trúc các phần tử có hành vi và tương tác lúc chạy (runtime) $\rightarrow$ **Component-and-Connector (C&C) Views**
  3. Mối liên hệ với các cấu trúc phi phần mềm trong môi trường $\rightarrow$ **Allocation Views**

---

## 6.2. Module Views (`Slides 15–31`)

- **Định nghĩa:** Tài liệu hóa các **đơn vị cài đặt chính (principal units of implementation)** của hệ thống (bao gồm cả cấu trúc dữ liệu toàn cục). *Hầu như không một bộ tài liệu kiến trúc nào có thể hoàn chỉnh nếu thiếu ít nhất một Module View!*
- **Bảng Tổng kết Module Views (`Table 1.1 - Slide 17`):**
  - **Elements:** **Modules** (các đơn vị cài đặt phần mềm cung cấp một tập trách nhiệm gắn kết: class, package, layer, subsystem).
  - **3 Relations cốt lõi:**
    1. **`Is part of`:** Quan hệ bộ phận / tổng thể (*part/whole*) giữa submodule và aggregate module.
    2. **`Depends on`:** Quan hệ phụ thuộc giữa 2 modules (như `«use»`, `«allowed to use»`).
    3. **`Is a`:** Quan hệ tổng quát hóa / chuyên biệt hóa (*generalization / specialization* — kế thừa class hoặc thực thi interface).
  - **Dùng để làm gì (`Slides 17, 22`):** Blueprint xây dựng source code & datastore; **phân tích tác động thay đổi (impact analysis)** hỗ trợ *modifiability, portability, reuse*; lập kế hoạch phát triển tăng trưởng; giao việc; giải thích chức năng hệ thống.
  - **⚠️ Giới hạn quan trọng (`Slide 22`):** Vì chỉ là phân hoạch tĩnh, Module View **KHÔNG dùng để suy luận hành vi runtime** (như *performance, reliability, availability* — việc đó thuộc về C&C Views và Allocation Views!).
- **Thuộc tính của Module (`Slides 18–21`):**
  - `Name`, `Responsibility`, `Implementation information` (*mapping to source code files, test info, management schedule/budget, implementation constraints*), và **`Visibility of interface(s)`**:
    - *Figure 1.1(a) — Encapsulation hoàn toàn:* Module cha `C` tự cung cấp interface riêng của mình và ẩn hoàn toàn interfaces của các submodules `A` và `B` bên trong.
    - *Figure 1.1(b) — Selective Exposure:* Module tổng hợp `C` phơi bày có chọn lọc một tập con (subset) các interfaces của submodules `A, B` ra ngoài làm interface của mình.
- **Các Ký hiệu biểu diễn Module Views (`Slides 23–31`):**
  1. **Informal Notations:** Sơ đồ hộp-và-đường (*box-and-line*, lồng hộp = aggregation, mũi tên = depends-on) hoặc danh sách văn bản thụt lề/đánh số.
  2. **UML:** `Class`, `Package` (biểu diễn layer, subsystem, namespace), `Interface` (lollipop hoặc hộp `«interface»`), và cơ chế mở rộng **`«stereotype»`** đặt trong dấu ngoặc kép góc guillemets (VD: `«subsystem»`, `«layer»`, `«view»`, `«model»`, `«allowed to use»`, `«sends event to»`).
  3. **Dependency Structure Matrix (DSM) (`Slides 28–29`):** Ma trận vuông $N \times N$ hiển thị phụ thuộc giữa các modules. Trong `Figure 2.9`, cột là `using module`, hàng là `used module` (ô $= 1$ nghĩa là module ở cột sử dụng module ở hàng) — cực kỳ hữu ích để phát hiện phụ thuộc vòng (*cyclic dependencies*)!
  4. **Entity-Relationship Diagram (ERD) (`Slides 28, 30–31`):** Dùng riêng cho mô hình hóa dữ liệu (*data modeling* — Crow's foot notation hoặc UML class diagram với `«entity»`).

---

## 6.3. Component-and-Connector (C&C) Views (`Slides 32–46`)

- **Định nghĩa:** Tài liệu hóa các **đơn vị thực thi lúc chạy (units of execution / runtime presence)**.
- **Bảng Tổng kết C&C Views (`Table 3.1 - Slide 34`):**
  - **Elements:**
    1. **Components:** Các đơn vị xử lý chính và kho dữ liệu lúc runtime (*processes, objects, clients, servers, data stores*). Mỗi component có một tập các **Ports** (cổng tương tác).
    2. **Connectors:** Các con đường tương tác giữa các components (*client-server synchronous request/reply, database transactional access, publish-subscribe asynchronous event bus...*). Mỗi connector có một tập các **Roles** (vai trò tương tác, ví dụ `Pub` và `Sub`, hoặc `Client` và `Server`).
  - **Relations:**
    1. **Attachments:** Gắn kết các **Component Ports** với các **Connector Roles** để tạo thành đồ thị thực thi.
    2. **Interface delegation:** Liên kết port của component cha bên ngoài với port của subarchitecture bên trong.
  - **⚠️ 5 Ràng buộc Hình học Bắt Buộc của C&C (`Table 3.1 - Slide 34` — Đề thi cực thích bẫy!):**
    1. **Components CHỈ ĐƯỢC gắn với Connectors, KHÔNG ĐƯỢC gắn trực tiếp với Components khác!**
    2. **Connectors CHỈ ĐƯỢC gắn với Components, KHÔNG ĐƯỢC gắn trực tiếp với Connectors khác!**
    3. Attachments chỉ được thực hiện giữa các Ports và Roles tương thích (*compatible*).
    4. Interface delegation chỉ được định nghĩa giữa 2 ports tương thích (hoặc 2 roles tương thích).
    5. **Connectors không được phép đứng cô lập (cannot appear in isolation)** — bắt buộc phải gắn vào component.
  - **Mục đích sử dụng:** Chỉ rõ hệ thống vận hành thế nào lúc runtime; suy luận và phân tích các thuộc tính chất lượng runtime như **Performance, Reliability, Availability**.

### 🛠️ 7 Lời Khuyên Chuẩn Mực Khi Dùng UML Cho C&C Views (`ADVICE Box - Slide 46`)
1. Dùng **UML Components** và **UML Ports** (ô vuông nhỏ trên viền hộp) để mô hình hóa C&C components và ports. *(Lưu ý: Các components trên sơ đồ C&C là **instances** lúc runtime nên phải ghi theo cú pháp instance `:AccountDatabase` hoặc `Main: Account Server`!)*.
2. **Luôn hiển thị rõ các Ports của component**, ngay cả khi UML chuẩn không bắt buộc.
3. Dùng `«stereotype»` để chỉ kiểu của component/connector nếu kiểu đó thuộc style guide chung (VD `«Server»`, `«Repository»`, `«DB Access»`); nếu kiểu đặc thù cho riêng view đó thì ghi sau dấu hai chấm trong tên instance (`c1: Client Teller`).
4. Biểu diễn **Simple C&C Connector** bằng đường thẳng UML connector (có thể gắn nhãn role ở 2 đầu và stereotype `«DB Access»`) hoặc cặp *lollipop/socket* nếu là call-return.
5. Biểu diễn **Complex / Rich C&C Connector** (connector phức tạp có trạng thái/cấu trúc con như *Publish-Subscribe bus*) bằng **một UML Component thực thụ** (ví dụ `:Publish-Subscribe` có các ports `Pub`/`Sub` riêng), hoặc đường thẳng có gắn tag tài liệu bổ trợ giải thích chi tiết.
6. **Chỉ dùng ký hiệu Lollipop/Socket trong UML cho duy nhất loại connector `call-return`! Tuyệt đối tránh dùng cho các loại giao tiếp khác (như pub-sub hay stream).**
7. **Không bao giờ nối thẳng connector vào thân component** — luôn phải nối vào một **Port cụ thể** trên viền component!

---

## 6.4. Allocation Views (`Slides 47–68`)

- **Định nghĩa (`Slides 47–50`):** Biểu diễn **ánh xạ (mapping)** giữa các phần tử phần mềm (từ Module hoặc C&C Views) sang các **phần tử phi phần mềm (environmental elements)** trong môi trường phát triển, triển khai và thực thi. Quan hệ chung là **`Allocated-to`** (phần tử phần mềm có các thuộc tính *required*, phần tử môi trường có các thuộc tính *provided* phải thỏa mãn yêu cầu đó).

### So sánh Chi tiết 3 Kiểu Allocation Styles (`Slides 48–68`)

| Đặc điểm | 1. **Deployment Style** (`Slides 51–59`) | 2. **Install Style** (`Slides 60–64`) | 3. **Work Assignment Style** (`Slides 65–68`) |
| :--- | :--- | :--- | :--- |
| **Phần tử phần mềm (Software Element)** | Các phần tử từ **C&C View** (components, connectors). | Các components từ **C&C View**. | Các **Modules** từ **Module View**. |
| **Phần tử môi trường (Environmental Element)** | **Phần cứng nền tảng tính toán** (*processors/CPU, memory, disk/RAID, network router, firewall, bandwidth*). | **Cấu trúc hệ thống file môi trường production** (*configuration items: folders, JAR, WAR, EAR, `.properties`, logs, scripts, licenses*). | **Đơn vị tổ chức con người** (*cá nhân, team, phòng ban, nhà thầu phụ — subcontractor*). |
| **Quan hệ (Relations)** | `Allocated-to`; nếu phân bổ động lúc chạy có thêm `Migrates-to`, `copy-migrates-to`, `execution-migrates-to` (kèm thuộc tính *Migration trigger*). | `Allocated-to` và `Containment` (cấu trúc cây thư mục/file lồng nhau `is-contained-in`). | `Allocated-to` (thông thường thực tế giới hạn mỗi module giao cho **1 đơn vị tổ chức duy nhất** để rõ trách nhiệm). |
| **Thuộc tính quan tâm** | *Hardware:* CPU clock, RAM, Disk/RAID, Bandwidth, Failover.<br>*Software:* Resource consumption (số lệnh), Resource constraints ($\le 0.1s$), Safety critical, Migration trigger. | Yêu cầu môi trường của component (cần JVM, quyền đọc/ghi file) & đặc tính thư mục/gói cài đặt. | Kỹ năng yêu cầu & nỗ lực (*required skill set, effort/time*) khớp với kỹ năng & nhân lực sẵn có của team. |
| **Mục đích sử dụng chính** | Phân tích **Performance, Availability, Reliability, Security**; lập kế hoạch tích hợp & kiểm thử; **ước lượng chi phí mua sắm phần cứng**. | Xây dựng quy trình **build-and-deploy**; tìm file log/config khi xử lý sự cố production; đóng gói các phiên bản product line; thiết kế tính năng **automatic updates**. | Lập kế hoạch & phân bổ nhân sự, giao trách nhiệm build, giới thiệu cơ cấu dự án cho nhân viên mới, xác định **hiến chương nhiệm vụ (charter)** cho từng team. |
| **Ký hiệu chuẩn (Notations)** | Sơ đồ mạng phần cứng informal, AADL/SysML, hoặc **UML Deployment Diagram** (Nodes 3D, `«execution environment»`, `«artifact»`, mũi tên `«deploy»`). | Sơ đồ hộp lồng nhau informal (`DukesBankApp.ear` chứa `.jar`, `.war`), hoặc **UML Artifact Diagram** dùng `«artifact»` và mũi tên **`«manifest»`**. | Thường dùng **Bảng (Tabular notation)** liệt kê cột Module/Subsystem tương ứng với cột Organizational Unit (Team), hoặc UML/Informal. |
