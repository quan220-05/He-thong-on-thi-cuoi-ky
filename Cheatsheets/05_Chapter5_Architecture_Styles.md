# 📓 Chapter 5: Architecture Styles (Monolithic & Distributed)

> **Nguồn:** `Chapter5-1_CC.pdf` (51 slides) & `Chapter5-2_CC.pdf` (45 slides) — Tham chiếu từ *Fundamentals of Software Architecture (Mark Richards & Neal Ford, 2020)*.

---

## 5.1. Fundamental Patterns (`Ch5-1 - Slides 3–7`)

- **Architecture Style vs Architecture Pattern (`Slide 3`):**
  - **Architecture Style (Kiểu kiến trúc):** Cấu trúc bao trùm tổng thể cách tổ chức UI, backend source code (trong các tầng monolith hay các services triển khai riêng) và cách tương tác với datastore *(VD: Layered, Microkernel, Service-Based, Microservices)*.
  - **Architecture Pattern (Mẫu kiến trúc):** Cấu trúc thiết kế cấp thấp hơn giải quyết một bài toán cụ thể bên trong một architecture style *(VD: Sidecar, Saga, Circuit Breaker, CQRS)*.
- **Các mô hình cơ bản lịch sử (`Slides 4–7`):**
  1. **Big Ball of Mud (`Slide 4` — Anti-pattern):** Cấu trúc hỗn loạn không có kiến trúc rõ ràng, phát triển chắp vá (*haphazard growth & ad hoc fixes*) do thiếu quản trị chất lượng code (*lack of governance*). Rất khó bảo trì và mở rộng.
  2. **Unitary Architecture (`Slide 5`):** Phần mềm và phần cứng hợp nhất trên một máy đơn lẻ (Mainframes, PC đời đầu). Ngày nay hiếm gặp.
  3. **Client/Server (Two-tier) (`Slides 6–7`):** Tách chức năng kỹ thuật thành Frontend và Backend: *Desktop + Database Server* hoặc *Browser + Web Server*.
  4. **Three-tier (`Slide 7`):** Phổ biến cuối thập niên 1990 gồm 3 tầng vật lý: *Database tier + Application tier + Frontend*.

---

## 5.2. Monolithic vs Distributed Architectures (`Ch5-1 - Slides 8–19`)

### Phân loại 8 Kiểu Kiến trúc (`Slide 8`)
- **Monolithic** *(1 đơn vị triển khai duy nhất — Single deployment unit, Quantum = 1)*:
  1. **Layered Architecture**
  2. **Pipeline Architecture**
  3. **Microkernel Architecture** *(và Modular Monolith)*
- **Distributed** *(Nhiều đơn vị triển khai kết nối qua giao thức truy cập từ xa — Multiple deployment units, Quanta = 1 to many)*:
  1. **Service-Based Architecture**
  2. **Service-Oriented Architecture (SOA)**
  3. **Microservices Architecture**
  4. **Event-Driven Architecture**
  5. **Space-Based Architecture**

### ⚠️ 8 Ngộ Nhận Của Điện Toán Phân Tán — 8 Fallacies of Distributed Computing (`Slides 9–17`)
*(Bắt buộc thuộc đủ 8 câu và ý nghĩa khi thiết kế hệ thống phân tán!)*

| # | Fallacy (Ngộ nhận sai lầm) | Thực tế & Giải pháp kiến trúc |
| :-: | :--- | :--- |
| **#1** | **The Network Is Reliable** *(Mạng luôn tin cậy)* | Mạng luôn có thể đứt/timeout $\rightarrow$ Phải dùng **Timeouts, Circuit Breakers, Retries, Message Queues**. |
| **#2** | **Latency Is Zero** *(Độ trễ bằng 0)* | $T_{\text{remote}} \gg T_{\text{local}}$ (gọi REST qua mạng chậm hơn gấp hàng nghìn lần gọi hàm trong bộ nhớ) $\rightarrow$ Phải cân nhắc độ mịn (*granularity*), tránh chatty calls. |
| **#3** | **Bandwidth Is Infinite** *(Băng thông là vô hạn)* | Chia nhỏ thành nhiều services làm tăng vọt dữ liệu truyền qua mạng (*stamp coupling*) $\rightarrow$ Giảm kích thước payload, chỉ truyền dữ liệu tối thiểu cần thiết. |
| **#4** | **The Network Is Secure** *(Mạng luôn an toàn)* | Quá ỷ lại vào VPN/Firewall nội bộ là sai lầm; mọi endpoint của từng service đều phải xác thực/phân quyền (**Zero Trust**) $\rightarrow$ Tăng độ phức tạp & giảm hiệu năng. |
| **#5** | **The Topology Never Changes** *(Cấu trúc mạng không đổi)* | Router, IP, container/pod đổi liên tục gây timeout $\rightarrow$ Cần giao tiếp chặt với đội Operations và dùng **Service Discovery**. |
| **#6** | **There Is Only One Administrator** *(Chỉ có 1 quản trị viên)* | Có hàng chục quản trị viên mạng/cloud/bảo mật khác nhau $\rightarrow$ Phối hợp xử lý sự cố phức tạp hơn nhiều so với monolith. |
| **#7** | **Transport Cost Is Zero** *(Chi phí truyền tải bằng 0)* | Đừng nhầm với Latency! Transport cost là **chi phí tiền bạc thực tế** (serialize/deserialize, phần cứng mạng, firewall, proxy, phí băng thông cloud `$$$`). |
| **#8** | **The Network Is Homogeneous** *(Mạng đồng nhất)* | Thiết bị mạng từ nhiều hãng khác nhau (Juniper, Cisco...) có thể không tương thích hoàn hảo, gây mất gói tin (*packet loss*) làm tăng độ trễ. |

### 3 Thách thức vận hành lớn khác của Distributed Architecture (`Slide 18`)
1. **Distributed logging:** Log nằm rải rác trên hàng chục services với format khác nhau, rất khó truy vết nguyên nhân gốc (*Giải pháp:* Centralized Logging như ELK/Splunk + Correlation ID / Distributed Tracing như Jaeger/OpenTelemetry).
2. **Distributed transactions:** Không thể dùng giao dịch **ACID** đơn giản như Monolith; phải đánh đổi tính toàn vẹn dữ liệu tức thời sang **Eventual Consistency (BASE)** để lấy Scalability & Performance (*Giải pháp:* Saga Pattern, Eventual Consistency).
3. **Contract maintenance and versioning:** Khó tạo, bảo trì và deprecate phiên bản API giữa các services thuộc các team độc lập (*Giải pháp:* Semantic Versioning, Consumer-Driven Contracts, API Gateway versioning).

---

## 5.3. Layered Architecture Style (Monolithic) (`Ch5-1 - Slides 20–31`)

- **Topology chuẩn (4 tầng ngang):** `Presentation Layer` $\to$ `Business Layer` $\to$ `Persistence Layer` $\to$ `Database Layer`.
- **3 Biến thể triển khai vật lý (`Slide 22`):**
  - *Variant 1:* Gộp `Presentation + Business + Persistence` thành 1 gói deploy (WAR/EAR/JAR), `Database` tách riêng bên ngoài.
  - *Variant 2:* Tách `Presentation` thành 1 đơn vị deploy, `Business + Persistence` thành 1 đơn vị deploy, `Database` tách riêng.
  - *Variant 3:* Gộp cả **4 tầng (kể cả Database nhúng)** vào chung 1 đơn vị triển khai duy nhất (desktop/mobile app).
- **Technical Partitioning (`Slides 24–25`):** Phân hoạch theo **vai trò kỹ thuật**, KHÔNG phân hoạch theo miền nghiệp vụ. Một domain (như `Customer`) bị trải ngang qua tất cả các tầng $\rightarrow$ muốn sửa 1 tính năng nghiệp vụ phải chạm vào mọi tầng (khó làm DDD; trái ngược với *Modular Monolith* là Domain Partitioning).
- **Layers of Isolation: Closed vs Open Layer (`Slides 26–29`):**
  - **Closed Layer (Tầng đóng):** Request đi từ trên xuống **không được phép nhảy cóc** qua tầng này mà bắt buộc phải đi xuyên qua nó để xuống tầng kế tiếp $\Rightarrow$ Tạo ra **Layers of Isolation** (cô lập thay đổi: sửa 1 tầng không ảnh hưởng tầng khác).
  - **Open Layer (Tầng mở):** Cho phép tầng phía trên **đi vòng qua (bypass)** nó để gọi thẳng tầng bên dưới.
  - *Khi nào dùng Open Layer (`Slide 29`)?* Khi tách các `Shared Components` trong Business Layer ra thành một **`Services Layer`** mới nằm dưới Business Layer: phải đánh dấu `Services Layer` là **Open** để `Business Layer` vừa có thể gọi vào `Services Layer`, vừa có thể đi xuyên qua nó xuống thẳng `Persistence Layer` (đồng thời giữ `Business Layer` là **Closed** để cấm `Presentation Layer` gọi thẳng xuống `Services Layer`!).
- **⚠️ Architecture Sinkhole Anti-Pattern (`Slide 30`):**
  - Xảy ra khi request chỉ đi xuyên qua các tầng như ống dẫn thụ động (*simple pass-through*) mà không hề có xử lý logic nghiệp vụ nào (chỉ lấy/ghi CRUD đơn giản).
  - **Quy tắc 80-20 (The 80-20 Rule):** Chấp nhận được nếu chỉ có **~20%** request là sinkholes. Nhưng nếu tới **80%** request là sinkholes $\Rightarrow$ Kiến trúc Layered **không phù hợp** với bài toán này!
- **Star Ratings nổi bật (`Slide 31`):** Partitioning: `Technical` | Quanta: `1` | **Overall cost: 5★, Simplicity: 5★**, Reliability: 3★, Performance: 2★, Testability: 2★, còn lại Deployability/Elasticity/Evolutionary/Fault tolerance/Modularity/Scalability đều **1★**.

---

## 5.4. Pipeline Architecture Style / Pipes & Filters (Monolithic) (`Ch5-1 - Slides 32–36`)

- **Topology (`Slides 32–33`):** Gồm các **Pipes** và **Filters**:
  - **Pipes:** Kênh truyền thông **một chiều (unidirectional)** và thường là **điểm-nối-điểm (point-to-point)** chứ không broadcast để tối ưu hiệu năng; ưu tiên payload nhỏ.
  - **Filters:** Độc lập hoàn toàn với nhau (self-contained, stateless), mỗi filter chỉ thực hiện 1 tác vụ đơn lẻ (composite filters).
- **4 Loại Filters bắt buộc phân biệt (`Slide 34`):**
  1. **Producer** *(Source)*: Điểm bắt đầu quy trình, chỉ có đầu ra (*outbound only*).
  2. **Transformer** *(tương tự hàm `map` trong lập trình hàm)*: Nhận input, biến đổi/làm giàu dữ liệu rồi đẩy ra pipe tiếp theo.
  3. **Tester** *(tương tự `filter/reduce`)*: Nhận input, kiểm tra 1 hoặc nhiều điều kiện tiêu chí, tùy kết quả kiểm tra mà đẩy tiếp hoặc loại bỏ.
  4. **Consumer**: Điểm kết thúc luồng pipeline; lưu kết quả xuống Database hoặc hiển thị lên UI.
- **Ví dụ thực tế (`Slide 35`):** Unix shell (`cat | grep | awk`), trình biên dịch, ETL, MapReduce, xử lý luồng Telemetry qua Apache Kafka $\to$ MongoDB.
- **Star Ratings (`Slide 36`):** Partitioning: `Technical` | Quanta: `1` | **Overall cost: 5★, Simplicity: 5★**, Evolutionary: 3★, Modularity: 3★, Reliability: 3★, Testability: 3★, Deployability: 2★, Performance: 2★, Elasticity/Fault tolerance/Scalability: **1★**.

---

## 5.5. Microkernel Architecture Style / Plug-In Architecture (Monolithic) (`Ch5-1 - Slides 37–50`)

- **Topology (`Slides 37–40`):** Gồm 2 thành phần chính:
  1. **Core System:** Chỉ chứa chức năng tối thiểu để hệ thống vận hành (*minimal functionality* / happy path chung, đã loại bỏ các quy tắc tùy biến). Có thể cài đặt bên trong dưới dạng *Layered architecture* hoặc *Modular monolith*. UI có thể nhúng chung hoặc tách riêng (thậm chí bản thân UI cũng có thể là 1 microkernel riêng).
  2. **Plug-In Components:** Các thành phần độc lập chứa xử lý chuyên biệt, tính năng mở rộng, hoặc **cô lập các đoạn code dễ biến động (volatile code)**. **Nguyên tắc vàng: Các Plug-ins không được phụ thuộc lẫn nhau!**
- **Ví dụ kinh điển:** IDE (VS Code, Eclipse, IntelliJ), trình duyệt web extensions, Jira, Jenkins, phần mềm tính thuế/bảo hiểm theo từng bang, hệ thống định giá thu mua thiết bị điện tử cũ (`assessment_iphone6s.jar`, `assessment_galaxy5.jar`).
- **Giao tiếp & Triển khai Plug-in (`Slides 42–46`):**
  - Thường là **Point-to-point** (gọi hàm/method trực tiếp vào entry-point class):
    - *Runtime-based:* Thêm/gỡ plug-in ngay lúc chạy không cần redeploy core (dùng framework như **OSGi, Penrose, Jigsaw** cho Java hoặc **Prism** cho .NET).
    - *Compile-based:* Đơn giản hơn nhưng mỗi khi sửa/thêm plug-in phải build & redeploy lại toàn bộ khối monolith.
  - Ngoài ra Plug-in có thể gọi qua **REST hoặc Messaging (`Slide 45`):** Giúp decoupling tốt hơn, scale tốt, đổi runtime không cần OSGi, nhưng biến kiến trúc thành phân tán, phức tạp & khó cài đặt on-prem cho khách hàng bên thứ 3 *(lúc đó Quanta có thể > 1)*.
  - **Database (`Slide 46`):** Thay đổi DB trung tâm chỉ được ảnh hưởng Core System, không ảnh hưởng Plug-in. Plug-in có thể sở hữu datastore riêng bên ngoài (chỉ đọc hoặc lưu cấu hình riêng).
- **Plug-in Registry & Contract (`Slides 47–49`):**
  - **Registry:** Nơi Core System tra cứu có những plug-in nào đang tồn tại và cách truy cập chúng (tên key, data contract, giao thức point-to-point / queue / REST URL). Có thể đơn giản là `HashMap` nội bộ hoặc dùng công cụ ngoài như *Apache ZooKeeper / Consul*.
  - **Contract:** Chuẩn hóa hành vi, dữ liệu đầu vào & đầu ra (Java Interface, XML, JSON) thống nhất cho một miền plug-ins (VD: `AssessmentPlugin { AssessmentOutput assess(); String register(); String deregister(); }`).
- **Star Ratings (`Slide 50`):** Partitioning: **`Domain and technical`** *(Kiểu duy nhất vừa Domain vừa Technical!)* | Quanta: `1` | **Overall cost: 5★**, Simplicity: 4★, Deployability/Evolutionary/Modularity/Performance/Reliability/Testability: **3★**, Elasticity/Fault tolerance/Scalability: **1★**.

---

## 5.6. Service-Based Architecture Style — SBA (Distributed) (`Ch5-2 - Slides 3–19`)

- **Bản chất & Topology (`Slides 3–6`):**
  - Một kiểu kiến trúc **phân tán cực kỳ thực dụng (pragmatic)**, ít tốn kém và ít phức tạp hơn hẳn Microservices.
  - Cấu trúc **distributed macro-layered**: UI triển khai riêng + các **remote coarse-grained domain services** triển khai riêng (**từ 4 đến 12 services, trung bình khoảng 7 services**) + **1 Monolithic Database dùng chung tập trung**.
  - Thông thường mỗi domain service chỉ chạy **1 instance** (khi cần tải cao vẫn có thể chạy nhiều instances kèm Load Balancer). Giao tiếp từ UI xuống service qua **REST, Messaging, RPC, hoặc SOAP**.
- **Các Biến Thể Topology (`Slides 7–9`):**
  - *UI Variants:* Single Monolithic UI | Domain-Based UI | Service-Based UI.
  - *Database Variants:* Single Shared DB | Phân cụm một vài DBs | Mỗi service 1 DB (nhưng hiếm vì mất lợi thế join/transaction của SBA).
  - *API Layer Variant:* Thêm lớp **API Gateway / Reverse Proxy** giữa UI và các Domain Services để điều hướng, bảo mật, giám sát.
- **Thiết kế bên trong mỗi Domain Service & Giao dịch ACID (`Slides 10–11`):**
  - Bên trong 1 domain service có thể thiết kế dạng *Layered* hoặc *Domain-subcomponents* với lớp `API Facade Layer` ở đầu.
  - Vì mỗi service có độ mịn **thô (coarse-grained)** bao trọn cả một miền nghiệp vụ lớn, nó sử dụng được **giao dịch ACID truyền thống** (commit & rollback trực tiếp trên DB), đảm bảo tính toàn vẹn dữ liệu vượt trội so với **BASE** (Basic Availability, Soft state, Eventual consistency) của Microservices!
- **⚠️ Bảo vệ thay đổi Database — Logical Partitioning (`Slides 12–13` — Rất hay thi!):**
  - *Sai lầm (`Slide 12`):* Gom toàn bộ entity classes của mọi bảng vào chung **1 thư viện duy nhất (`single_shared_lib`)** $\rightarrow$ Sửa 1 bảng DB bắt buộc build/redeploy lại TẤT CẢ services!
  - *Đúng chuẩn (`Slide 13`):* **Phân hoạch logic (Logical partitioning)** cả DB schema lẫn thư viện entity theo từng miền (`customer_entities_lib`, `invoicing_entities_lib`, `order_entities_lib`, `tracking_entities_lib`, `common_entities_lib`). Khi sửa bảng `invoicing`, chỉ duy nhất `Invoicing Service` bị ảnh hưởng!
- **Star Ratings (`Slide 17`):** Partitioning: `Domain` | Quanta: `1 to many` | **Không có bất kỳ tiêu chí nào bị 1★!** Deployability: **4★**, Fault tolerance: **4★**, Modularity: **4★**, Overall cost: **4★**, Reliability: **4★**, Testability: **4★**, Evolutionary/Performance/Scalability/Simplicity: **3★**, Elasticity: **2★**.

---

## 5.7. Microservices Architecture Style (Distributed) (`Ch5-2 - Slides 20–44`)

- **Triết lý cốt lõi — DDD & Bounded Context (`Slides 20–25`):**
  - Lấy cảm hứng trực tiếp từ khái niệm **Bounded Context** của **Domain-Driven Design (DDD)**.
  - **Mục tiêu số 1 là High Decoupling (Tách rời cực cao):** Nếu tái sử dụng (*reuse*) tạo ra sự phụ thuộc (*coupling*), Microservices **ưu tiên nhân bản hơn tái sử dụng (favor duplication over reuse)**!
  - Mỗi service là một tiến trình/container riêng biệt, sở hữu trọn vẹn code + **Database riêng biệt (Data Isolation — tuyệt đối cấm dùng chung DB/schema làm điểm tích hợp!)**.
  - *Mặt trái lớn nhất:* **Performance giảm (chỉ đạt 2★)** do độ trễ gọi mạng và xác thực bảo mật ở mọi đầu cuối.
- **3 Hướng dẫn tìm Ranh giới & Độ mịn (Granularity Guidelines) (`Slide 24`):**
  1. **Purpose:** Mỗi microservice phải cực kỳ gắn kết chức năng (*functionally cohesive*), đóng góp 1 hành vi có ý nghĩa rõ rệt.
  2. **Transactions:** Các thực thể cần tham gia chung một giao dịch nguyên tử cho thấy chúng nên nằm chung một ranh giới service (*"Don't do transactions in microservices — fix granularity instead!"*).
  3. **Choreography (Communication overhead):** Nếu tách các services rất đẹp về mặt domain nhưng chúng phải gọi nhau liên tục mới xong 1 việc $\rightarrow$ hãy gộp (*bundle*) chúng lại thành service lớn hơn để tránh chi phí mạng.
- **Operational Reuse: Sidecar, Service Mesh & Service Discovery (`Slides 26–31`):**
  - **Sidecar Pattern:** Tách các mối quan tâm vận hành chung (*Monitoring, Logging, Circuit Breaker, Security*) thành một thành phần sidecar gắn kèm bên trong mỗi pod/service (do đội hạ tầng chung quản lý và nâng cấp đồng loạt).
  - **Service Mesh:** Các sidecars kết nối với nhau qua **Service Plane** tạo thành một mạng lưới thống nhất giúp kiểm soát toàn cục logging, monitoring, tracing và tích hợp luôn **Service Discovery** để đạt **Elasticity (5★)** (tự động bật thêm instances khi tải tăng).
- **Frontends (`Slides 32–34`):** Dùng **Monolithic UI** gọi qua API Layer hoặc dùng **Microfrontend Pattern** (mỗi UI component thuộc quyền sở hữu tương ứng với từng microservice).
- **Communication (`Slide 35`):** **Protocol-aware heterogeneous interoperability**:
  - *Protocol-aware:* Không có ESB trung gian chuyển đổi giao thức; service gọi phải biết giao thức của service đích.
  - *Heterogeneous:* Đa ngôn ngữ/nền tảng (*polyglot environments*).
  - *Interoperability:* Các services tương tác gọi nhau qua mạng.
- **Choreography vs Orchestration (`Slides 36–40`):**
  - **Choreography:** **Không có bộ điều phối trung tâm** (giống Broker Event-Driven); các services tự gọi/phát sự kiện cho nhau $\rightarrow$ giữ đúng triết lý *high decoupling*, nhưng **xử lý lỗi và điều phối quy trình phức tạp rất khó**.
  - **Orchestration:** Tạo một **localized mediator** (service điều phối cục bộ cho riêng 1 quy trình như `PlaceOrder`) $\rightarrow$ dễ quản lý luồng & xử lý lỗi hơn, đánh đổi bằng coupling cao hơn quanh orchestrator.
- **Distributed Transactions & Saga Pattern (`Slides 41–43`):**
  - Khi bắt buộc phải thực hiện giao dịch xuyên qua nhiều microservices (VD: `Register new customer` cần ghi vào cả `Customer Profile` lẫn `Credit Card Wallet`), dùng **Saga Pattern**:
  - Một service đóng vai trò điều phối thực hiện tuần tự các giao dịch cục bộ. Nếu bước đầu thành công nhưng bước sau thất bại, Saga phát lệnh chạy **giao dịch bù trừ (compensating transactions)** để hoàn tác (*undo/rollback logic*) trạng thái ở các services đã commit trước đó!
- **Star Ratings (`Slide 44`):** Partitioning: `Domain` | Quanta: `1 to many` | **Elasticity: 5★, Evolutionary: 5★, Modularity: 5★, Scalability: 5★**, Deployability/Fault tolerance/Reliability/Testability: **4★**, Performance: **2★**, **Overall cost: 1★, Simplicity: 1★**.
