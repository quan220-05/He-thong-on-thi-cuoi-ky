# 📕 Chapter 4: Architecture Characteristics & Component-Based Thinking

> **Nguồn:** `Chapter4_SA_CC.pdf` (64 slides) — Tham chiếu từ *Fundamentals of Software Architecture (Mark Richards & Neal Ford, 2020)* & chuẩn *ISO/IEC 25010*.

---

## 4.1. Architecture Characteristics Defined (`Slides 3–17`)

### 📌 Functional vs Non-Functional Requirements (`Slide 3`)
- **Functional requirements:** Mô tả hệ thống **phải làm gì (what the system must do)**, hành xử/phản ứng thế nào với tác nhân lúc runtime.
- **Non-functional requirements (Quality attributes / Architecture characteristics / "-ilities"):** Các ràng buộc lên dịch vụ/chức năng, thường áp dụng cho toàn bộ hệ thống (VD: *availability, performance, usability, security*).

### 🔺 3 Tiêu chí Bắt Buộc của một Architecture Characteristic (`Slide 4`)
Một yêu cầu chỉ được gọi là **Architecture Characteristic** khi thỏa mãn đồng thời **3 tiêu chí**:
1. **Specifies a non-domain design consideration** *(Explicit — Xác định một yếu tố thiết kế phi miền nghiệp vụ)*.
2. **Influences some structural aspect of the design** *(Implicit — Ảnh hưởng tới cấu trúc thiết kế; VD: thanh toán tích hợp bên trong ứng dụng đòi hỏi tách module bảo mật PCI-DSS riêng, khác với chỉ gọi link bên thứ 3)*.
3. **Is critical or important to application success** *(Sống còn/quan trọng đối với sự thành công của ứng dụng — Hệ thống có thể hỗ trợ rất nhiều đặc tính nhưng **KHÔNG NÊN**, vì càng nhiều `-ilities` thì độ phức tạp càng tăng vọt!)*.

---

### 📂 Phân loại theo Mark Richards & Neal Ford (`Slides 5–7`)

| Nhóm | Danh sách các đặc tính cụ thể trên Slide |
| :--- | :--- |
| **1. Operational** *(Vận hành)* | **Availability** (thời gian sẵn sàng, 24/7), **Continuity** (khôi phục kinh doanh sau thảm họa), **Performance** (stress test, peak analysis, response time, capacity), **Recoverability** (khả năng phục hồi sau sự cố), **Reliability/safety** (fail-safe, tính mạng/tiền bạc), **Robustness** (xử lý lỗi biên, mất mạng, mất điện), **Scalability** (vẫn hoạt động tốt khi tăng số user/request). |
| **2. Structural** *(Cấu trúc code)* | **Configurability** (end-user dễ đổi cấu hình qua UI), **Extensibility** (dễ cắm thêm tính năng mới), **Installability** (dễ cài đặt lên các nền tảng), **Leverageability/reuse** (tái sử dụng component chung cho nhiều sản phẩm), **Localization** (đa ngôn ngữ, ký tự multibyte, đơn vị tiền tệ/đo lường), **Maintainability** (dễ sửa đổi/nâng cấp), **Portability** (chạy trên nhiều nền tảng/DB khác nhau), **Supportability** (mức độ log/debug hỗ trợ kỹ thuật), **Upgradeability** (dễ nâng cấp phiên bản mới trên server/client). |
| **3. Cross-cutting** *(Xuyên suốt)* | **Accessibility** (hỗ trợ người khuyết tật như mù màu, khiếm thính), **Archivability** (lưu trữ/xóa dữ liệu cũ theo thời hạn), **Authentication** (xác thực danh tính user là ai), **Authorization** (phân quyền user được làm gì), **Legal** (tuân thủ luật GDPR, Sarbanes-Oxley...), **Privacy** (ẩn giao dịch kể cả với nhân viên nội bộ/DBA bằng mã hóa), **Security** (mã hóa DB, mạng, xác thực từ xa), **Supportability**, **Usability/achievability** (mức độ dễ học/dễ dùng để đạt mục tiêu). |

---

### 🌐 7 Nhóm Chất Lượng Phần Mềm Theo Chuẩn ISO (`Slides 8–15`)
*(Cực kỳ hay ra câu hỏi trắc nghiệm ghép cặp đặc tính cha — đặc tính con!)*

1. **Performance efficiency** *(Hiệu năng tương quan với lượng tài nguyên sử dụng)*:
   - `Time behavior` (thời gian phản hồi, xử lý, throughput), `Resource utilization` (lượng & loại tài nguyên), `Capacity` (ngưỡng giới hạn tối đa).
2. **Compatibility** *(Trao đổi thông tin & cùng chia sẻ môi trường phần cứng/phần mềm)*:
   - `Coexistence` (cùng chạy chung môi trường hiệu quả không ảnh hưởng nhau), `Interoperability` (hai hay nhiều hệ thống trao đổi và sử dụng được thông tin của nhau).
3. **Usability** *(Độ dễ sử dụng cho tác vụ cụ thể)*:
   - `Appropriateness recognizability` (nhận biết phần mềm có phù hợp nhu cầu không), `Learnability` (dễ học), `User error protection` (chống thao tác lỗi), `Accessibility` (tiếp cận cho người có khả năng đa dạng).
4. **Security** *(Bảo vệ thông tin và dữ liệu đúng mức ủy quyền)*:
   - `Confidentiality` (chỉ người được phép mới truy cập được), `Integrity` (ngăn sửa đổi/truy cập trái phép), `Nonrepudiation` (chống chối bỏ hành động đã xảy ra), `Accountability` (truy vết hành động của user), `Authenticity` (chứng minh danh tính).
5. **Reliability** *(Thực hiện chức năng định trước trong khoảng thời gian nhất định)*:
   - `Maturity` (ổn định khi vận hành bình thường), `Availability` (sẵn sàng truy cập), `Fault tolerance` (vẫn chạy đúng dù có lỗi phần cứng/phần mềm), `Recoverability` (khôi phục dữ liệu & trạng thái mong muốn sau sự cố).
6. **Maintainability** *(Hiệu quả khi developer sửa lỗi, cải tiến hoặc thích nghi thay đổi)*:
   - `Modularity` (cấu thành từ các thành phần rời rạc), `Reusability` (tái sử dụng tài sản), `Analyzability` (thu thập số đo/chẩn đoán lỗi), `Modifiability` (sửa không sinh lỗi mới), `Testability` (khả năng kiểm thử).
7. **Portability** *(Chuyển hệ thống từ môi trường phần cứng/phần mềm này sang môi trường khác)*:
   - `Adaptability` (thích nghi môi trường khác), `Installability` (cài đặt/gỡ cài đặt), `Replaceability` (thay thế phần mềm khác có cùng chức năng).

---

### ⚖️ Ưu Tiên Hóa Kịch Bản & "Least Worst Architecture" (`Slides 16–17`)
- **Đánh giá ưu tiên Quality Attribute Scenarios (`Slide 16`):** Dùng 2 biến số với 3 mức giá trị (*Low / Medium / High*):
  1. **Tầm quan trọng với sự thành công** — được xếp hạng bởi **Customer / Business Analyst (BA)**.
  2. **Độ khó kỹ thuật để đạt được** — được xếp hạng bởi **Architect**.
  - Các kịch bản `(High, High)` và `(High, Medium)` là các *driving architectural scenarios* ưu tiên cao nhất!
- **Least Worst Architecture (`Slide 17`):** Vì mọi thứ đều là trade-off (VD: tăng Security bằng mã hóa on-the-fly sẽ làm giảm Performance), **đừng bao giờ nhắm tới "kiến trúc tốt nhất" (best architecture), mà hãy tìm "kiến trúc ít tệ nhất" (least worst architecture)**!

---

## 4.2. Identifying Architectural Characteristics (`Slides 18–28`)

### 🔍 3 Nguồn Khám Phá Architecture Characteristics (`Slides 18–23`)
1. **Extracting from Domain Concerns (`Slides 19–21`):** Tránh vấn đề *"Lost in translation"* giữa ngôn ngữ kinh doanh và ngôn ngữ kỹ thuật. Giữ danh sách driving characteristics **càng ngắn càng tốt** để giữ thiết kế đơn giản!
   - **Bảng dịch chuẩn trên Slide 21 (Bắt buộc nhớ!):**
     | Domain Concern (Mối quan tâm nghiệp vụ) | Architecture Characteristics tương ứng |
     | :--- | :--- |
     | **Mergers and acquisitions (Sáp nhập & Mua lại)** | Interoperability, scalability, adaptability, extensibility |
     | **Time to market (Ra mắt thị trường nhanh)** | **Agility** *(maintainability + testability + deployability)* |
     | **User satisfaction (Sự hài lòng người dùng)** | Performance, availability, fault tolerance, testability, deployability, agility, security |
     | **Competitive advantage (Lợi thế cạnh tranh)** | Agility, testability, deployability, scalability, availability, fault tolerance |
     | **Time and budget (Thời gian & Ngân sách hẹp)** | Simplicity, feasibility |
2. **Extracting from Requirements (`Slide 22`):**
   - Từ các câu chữ tường minh trong tài liệu yêu cầu + tư duy phân tích của Architect.
   - *Ví dụ đăng ký môn học đại học:* 1,000 sinh viên có 10 tiếng đăng ký — không được giả định tải phân bố đều, mà phải hiểu thói quen sinh viên để thiết kế chịu tải **cả 1,000 sinh viên dồn vào đăng ký trong 10 phút cuối/đầu (Elasticity / Burst Scalability)**!
3. **Extracting from Implicit Domain Knowledge (`Slide 23`):**
   - Các đặc tính không ghi trong tài liệu nhưng ngầm hiểu (VD: *Security*, *Feasibility*, *Maintainability*, *Observability*). Chỉ nâng lên thành *Driving Characteristic* nếu nó ảnh hưởng cấu trúc và sống còn với ứng dụng.

### 📋 Quy tắc Architecture Characteristics Worksheet (`Slide 27`)
- Chọn **tối đa 7 (no more than 7)** driving characteristics, sau đó khoanh tròn **Top 3** quan trọng nhất (không cần xếp thứ tự trong Top 3).
- **Composite Characteristics:**
  - `Agility` = `Maintainability` + `Testability` + `Deployability`
  - `Reliability` = `Availability` + `Testability` + `Data integrity` + `Data consistency` + `Fault tolerance`
- **Architecture Katas (`Slides 24–28`):** Do **Ted Neward** sáng tạo (4 phần: *Description, Users, Requirements, Additional Context*; nhóm làm ~25 phút: ~10p đọc đề + ~15p xác định characteristics). Hai bài tập mẫu: **Going Going Gone!** (Đấu giá trực tuyến toàn quốc) & **Silicon Sandwiches** (Chuỗi bánh mì nhượng quyền đặt hàng online, mở rộng ra nước ngoài $\to$ *Localization/i18n*, thuê nhân công giá rẻ $\to$ *Usability/Learnability*).

---

## 4.3. Component-Based Thinking & Architecture Quantum (`Slides 29–63`)

### 🧱 Module vs Component (`Slide 29`)
- **Module:** Tập hợp các đoạn code liên quan; là **đơn vị cài đặt (unit of implementation)** ở thời điểm biên dịch/tĩnh.
- **Component:** Thực thể lúc chạy (**runtime entity**); là **đơn vị triển khai (unit of deployment)**.
  - *Library:* Chạy trong **cùng không gian địa chỉ bộ nhớ** với code gọi nó, giao tiếp qua lời gọi hàm ngôn ngữ.
  - *Service:* Chạy trong **không gian địa chỉ riêng (own process/address space)**, giao tiếp qua giao thức mạng (TCP/IP, REST, Message Queue), triển khai độc lập.
  - *Ví dụ kinh điển trên slide:* Một hệ thống Client-Server có thể chỉ gồm **2 modules** (`Client` và `Server`) nhưng lúc chạy có tới **11 components** (1 Server `S1` + 10 Client instances `C1..C10`)!

### 🔄 Chu trình Nhận diện Component — Component Identification Flow (`Slides 30–32`)
Chu trình **lặp (iterative cycle)** gồm 5 bước:
1. **Identify initial components** (Dựa trên cách phân hoạch đỉnh: *Technical* hay *Domain partitioning*).
2. **Assign requirements to components** (Gán user stories/yêu cầu vào các component ban đầu).
3. **Analyze roles and responsibilities** (Kiểm tra độ khớp với vai trò & hành vi miền nghiệp vụ).
4. **Analyze architecture characteristics** (Xem các `-ilities` có đòi hỏi phải tách riêng component nào có yêu cầu scalability/security khác biệt không).
5. **Restructure components** *(Quay lại bước 3 — lặp liên tục cùng developers!)*.

### 📏 Độ mịn Component (Granularity) & 3 Cách Khám Phá Component (`Slides 33–48`)
- **Granularity (`Slide 33`):**
  - *Quá mịn (Too fine-grained):* Quá nhiều giao tiếp mạng qua lại giữa các components.
  - *Quá thô (Too coarse-grained):* Low cohesion, khó deploy, khó test, kém modular.
- **1. ❌ Entity Trap Anti-Pattern (`Slides 34–37` — CẦN TRÁNH!):**
  - Lấy từng thực thể dữ liệu tạo ra một `Manager` component (`CustomerManager`, `TicketManager`, `ExpertManager`).
  - *Tại sao sai?* Đó không phải kiến trúc mà chỉ là ánh xạ ORM từ framework xuống Database! Hậu quả: Tên vô nghĩa (*non self-describing names*), component phình quá to mất mục đích, trở thành bãi rác chứa các chức năng không liên quan (*dumping ground*).
- **2. ✅ Actor/Actions Approach (`Slides 38–42` — Nguồn gốc từ RUP):**
  - Xác định các **Actors** (*Customer, Field Expert, System*) và các **Actions** họ thực hiện $\rightarrow$ ánh xạ thành các components có trách nhiệm rõ ràng (`Ticket Creation`, `Ticket Assignment`, `Ticket Routing`, `Customer Registration`, `Survey Sender`, `Survey Receiver`...) rồi gom theo Domain (`Ticketing Domain`, `Customer Domain`, `Survey Domain`).
- **3. ✅ Workflow Approach (`Slides 43–47`):**
  - Mô hình hóa components xoay quanh chuỗi quy trình nghiệp vụ đầu-cuối (`Register` $\to$ `Create Ticket` $\to$ `Assign Ticket` $\to$ `Route Ticket` $\to$ `Notify Customer` $\to$ `Complete Ticket` $\to$ `Send Survey` $\to$ `Receive Survey`).

---

### ⚛️ Architecture Quantum: Chọn Monolithic hay Distributed? (`Slides 56–62`)

#### 📌 Định nghĩa chuẩn Architecture Quantum (`Slide 56`)
> **Architecture Quantum:** Một tạo tác có thể triển khai độc lập (**independently deployable artifact**) với **độ gắn kết chức năng cao (high functional cohesion)** và **độ ghép nối động đồng bộ (synchronous dynamic coupling)**.

- **Ý nghĩa quyết định:** Architecture quantum xác định **phạm vi của các đặc tính kiến trúc (scope of architecture characteristics)**:
  - Nếu toàn hệ thống chỉ cần **1 tập đặc tính chất lượng chung (Single Quantum = 1)** $\Rightarrow$ Chọn **Monolithic architecture** có rất nhiều lợi thế (đơn giản, rẻ, nhanh).
  - Nếu các thành phần khác nhau đòi hỏi **các đặc tính kiến trúc khác nhau/xung đột nhau (Multiple Quanta > 1)** $\Rightarrow$ Bắt buộc chọn **Distributed architecture**!

#### 🔍 Phân tích các kịch bản Đếm Số Quanta của *Sysops Squad* (`Slides 57–62`)
1. **Dùng chung 1 Database tập trung hoặc gọi đồng bộ (Synchronous call):**
   - Dù tách nhiều services (`Customer Login`, `Customer Profile`, `Ticket Creation`, `Ticket Router`, `Ticket Completion`), nếu tất cả nối chung vào 1 DB hoặc `Ticket Creation` gọi **đồng bộ** sang `Ticket Router` và dùng chung DB, chúng vẫn bị trói buộc triển khai & vận hành vào nhau $\Rightarrow$ hợp thành **1 Quantum chung**!
2. **Tách `Operations Reporting` dùng UI riêng và Database riêng (`Slides 58–62`):**
   - Phần báo cáo quản trị hoàn toàn độc lập với phần vận hành ticket $\Rightarrow$ tạo thành **1 Quantum riêng biệt** (+1 quantum).
3. **Tách Database riêng cho từng miền + Đồng bộ dữ liệu bất đồng bộ (`sync process` — `Slides 61–62`):**
   - Khi tách DB của `Customer`, DB của `Ticket Creation`, và DB của `Ticket Router/Completion` độc lập nhau, đồng thời dùng **asynchronous communication / background sync process** thay cho gọi đồng bộ trực tiếp $\Rightarrow$ Mỗi cụm trở thành một **Architecture Quantum độc lập** (có thể scale, deploy, đảm bảo availability riêng cho phần Expert Mobile App mà không bị kéo sập bởi phần Customer Web)!

### 🏁 Quy trình 6 bước tổng kết của Architect (`Slide 63`)
`Problem description` $\rightarrow$ `Architecture characteristics` $\rightarrow$ `Logical architecture` $\rightarrow$ `Physical architecture` *(chọn Architecture Style)* $\rightarrow$ `Documenting architecture` $\rightarrow$ `Presenting the solution`.
