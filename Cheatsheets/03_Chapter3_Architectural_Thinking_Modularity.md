# 📙 Chapter 3: Architectural Thinking & Modularity

> **Nguồn:** `Chapter3_SA_CC_hk251.pdf` (30 slides) — Tham chiếu từ *Fundamentals of Software Architecture (Mark Richards & Neal Ford, 2020)* & *Chidamber & Kemerer (1991)*.

---

## 3.1. Architecture vs Design & Kim Tự Tháp Tri Thức (`Slides 4–8`)

### 🤝 Quan điểm Truyền thống vs Hiện đại (`Slides 4–5`)
- **Traditional View (`Slide 4` — Sai lầm):** Có bức tường ngăn cách cứng nhắc một chiều. Architect xác định *Architecture characteristics, Style, Component structure* rồi ném qua bức tường cho Developer làm *Class design, User interface, Source code*. Cách này thất bại vì quyết định kiến trúc tách rời thực tế cài đặt.
- **Collaborative View (`Slide 5` — Đúng đắn):** Phá bỏ bức tường! Architect và Developer hợp tác **hai chiều (bidirectional feedback loop)** thông qua **Leadership** và **Mentoring** để kiến trúc và code đồng bộ liên tục.

### 🔺 Knowledge Triangle — Kim Tự Tháp 3 Tầng Tri Thức (`Slides 6–8`)

```
                 /\
                /  \        1. Stuff you know (Technical Depth)
               /────\       -> Công nghệ, ngôn ngữ, tool dùng hàng ngày
              /      \      2. Stuff you know you don't know (Technical Breadth = 1 + 2)
             /────────\     -> Thứ bạn biết sự tồn tại/nghe nói nhưng ít/chưa có chuyên môn sâu
            /          \    3. Stuff you don't know you don't know (Lớn nhất!)
           /────────────\   -> Giải pháp hoàn hảo cho bài toán nhưng bạn thậm chí không biết nó tồn tại!
```

- **Technical Depth:** *What someone knows* (Độ sâu chuyên môn ở tầng đỉnh).
- **Technical Breadth:** *How much someone knows* (Tổng bề rộng của tầng *"Stuff you know"* + *"Stuff you know you don't know"*).
- **Sự khác biệt vai trò (`Slide 8`):**
  - **Developer:** Tập trung vào **Technical Depth** (duy trì chuyên môn sâu để code hiệu quả).
  - **Architect:** Tập trung mở rộng **Technical Breadth** (thu nhỏ bớt độ sâu ở nhiều mảng, chỉ giữ một vài *areas of specialization*).
  - **Tại sao Architect cần Technical Breadth hơn Technical Depth?** Vì Architect phải đưa ra quyết định lựa chọn giải pháp và đánh giá trade-offs giữa nhiều công nghệ khác nhau; biết có 5 cách giải quyết bài toán tốt hơn nhiều so với chỉ biết sâu duy nhất 1 công nghệ (tránh hội chứng *"khi trong tay chỉ có cây búa, mọi thứ đều nhìn giống cái đinh"*).

---

## 3.2. Analyzing Trade-Offs & Business Drivers (`Slides 9–15`)

### ⚖️ Tư duy Đánh đổi (Trade-off Analysis) (`Slide 9`)
- Câu trả lời nổi tiếng nhất cho mọi câu hỏi kiến trúc là **"It depends!"** — phụ thuộc vào: môi trường triển khai (*deployment environment*), động lực kinh doanh (*business drivers*), văn hóa công ty, ngân sách, thời hạn, kỹ năng đội ngũ...
- *"There are no right or wrong answers in architecture—only trade-offs."* (Neal Ford).

### 🔍 Case Study Trọng Tâm Đề Thi: Hệ Thống Đấu Giá — Topic vs Queues (`Slides 10–13`)
**Bối cảnh:** Dịch vụ `Bid Producer` nhận giá đặt thầu và gửi thông tin bid tới 3 dịch vụ: `Bid Capture`, `Bid Tracking`, và `Bid Analytics`. Nên dùng **Topic (Publish-and-Subscribe)** hay **Queues (Point-to-Point)**?

| Tiêu chí phân tích | Phương án 1: **Topic (Pub/Sub)** | Phương án 2: **Queues (Point-to-Point)** |
| :--- | :--- | :--- |
| **Kết nối từ Producer** | Chỉ cần **1 kết nối duy nhất** vào Topic. | Phải kết nối tới **3 Queues riêng biệt**. |
| **Mức độ ghép nối (Coupling)** | **Thấp (Decoupled):** `Bid Producer` không biết ai nhận dữ liệu và dùng làm gì. | **Cao hơn:** `Bid Producer` biết chính xác gửi cho ai và dùng dữ liệu thế nào. |
| **Hợp đồng dữ liệu (Contract)** | Chỉ hỗ trợ **homogeneous contracts** (mọi consumer phải nhận cùng 1 định dạng dữ liệu). | Hỗ trợ **heterogeneous/custom contracts** (mỗi consumer có thể có contract riêng đúng dữ liệu nó cần). |
| **Kịch bản S1: Thêm service mới `Bid History`?** | **Ưu thế vượt trội (Extensibility):** `Bid History` chỉ việc subscribe vào Topic; **không cần sửa hay redeploy** `Bid Producer`! | **Bất lợi:** Phải tạo thêm queue thứ 4 và **sửa code `Bid Producer`** để gửi thêm vào queue mới. |
| **Kịch bản S2: Bảo mật truy cập dữ liệu (Data Security)?** | **Kém hơn:** Bất kỳ ai có quyền lắng nghe Topic đều đọc được toàn bộ dữ liệu bid (wiretapping risk). | **Tốt hơn:** Phân quyền riêng biệt trên từng Queue; dữ liệu tách biệt cho từng consumer. |
| **Kịch bản S3: `Bid History` cần thêm trường `asking price` mà các service khác không cần?** | **Bất lợi:** Phải sửa contract chung của Topic $\rightarrow$ ảnh hưởng tất cả các consumers khác (vi phạm ISP!). | **Ưu thế vượt trội:** Chỉ sửa contract của riêng queue gửi tới `Bid History`; các service khác hoàn toàn không bị ảnh hưởng! |
| **Kịch bản S4: Giám sát & Auto-scaling (Monitoring & Programmatic Scalability)?** | **Không hỗ trợ** đếm số message chờ xử lý của từng dịch vụ riêng lẻ trong Topic $\rightarrow$ khó auto-scale từng service độc lập. | **Ưu thế vượt trội:** Giám sát độ sâu từng Queue độc lập (*individual queue monitoring*) $\rightarrow$ dễ dàng auto-scale riêng service nào đang bị nghẽn! |

### Các cặp Trade-offs phổ biến khác (`Slide 14`)
- **Performance vs. Maintainability:** Tối ưu hiệu năng đòi hỏi kỹ thuật phức tạp $\rightarrow$ code khó hiểu, khó bảo trì.
- **Scalability vs. Simplicity:** Muốn mở rộng tốt phải dùng load balancing, microservices... $\rightarrow$ mất tính đơn giản.
- **Security vs. User Experience:** Xác thực đa lớp (MFA), mã hóa liên tục $\rightarrow$ giảm trải nghiệm người dùng.
- **Development Cost vs. Quality:** Giảm chi phí phát triển quá mức $\rightarrow$ ảnh hưởng chất lượng.

### 💼 Understanding Business Drivers (`Slide 15`)
- **Business drivers:** Các yếu tố đầu vào và hành động chính thúc đẩy thành công vận hành & tài chính của doanh nghiệp (doanh số, lưu lượng online, số cửa hàng, giá sản phẩm...).
- **Tư duy kiến trúc sư:** Hiểu business drivers và **dịch (translate)** chúng sang **architectural characteristics** (scalability, performance, availability...).

---

## 3.3. Balancing Architecture and Hands-On Coding (`Slides 16–17`)

### 🪤 Tránh Bẫy Nút Thắt Cổ Chai — The Bottleneck Trap (`Slide 16`)
- **Bottleneck trap là gì?** Xảy ra khi Architect **nắm quyền sở hữu code nằm trên đường găng (critical path)** hoặc framework lõi của dự án, khiến cả đội phát triển phải chờ Architect (trong khi Architect lại bận họp hành).
- **Cách phòng tránh:**
  1. **Ủy quyền (Delegate)** phần code trên *critical path* và *framework code* cho đội phát triển (giúp team có quyền làm chủ và hiểu sâu phần khó nhất của hệ thống).
  2. Architect trực tiếp code **một phần chức năng nghiệp vụ bình thường** (1 màn hình hoặc 1 service) phục vụ cho **1 đến 3 iterations tiếp theo** (*one to three iterations down the road*) $\rightarrow$ vừa duy trì kỹ năng code production thực tế, vừa đồng cảm với nỗi đau quy trình/môi trường của dev team mà không gây nghẽn tiến độ!

### 🛠️ 4 Cách giúp Architect vẫn Hands-on tại nơi làm việc (`Slide 17`)
1. **Frequent Proof-of-Concepts (POCs):** Viết code thử nghiệm thường xuyên để kiểm chứng và xác thực các quyết định kiến trúc (ví dụ so sánh thực tế hiệu năng 2 message brokers).
2. **Tackle technical debt stories or architecture stories:** Giải quyết các task nợ kỹ thuật để giải phóng dev team tập trung vào các user stories chức năng quan trọng.
3. **Working on bug fixes:** Tham gia sửa lỗi trong iteration giúp hiểu điểm yếu của codebase và hỗ trợ team.
4. **Leveraging automation:** Viết các công cụ dòng lệnh (CLI tools), fitness functions và trình phân tích tự động (analyzers) hỗ trợ dev team kiểm tra chuẩn kiến trúc.

---

## 3.4. Modularity: Cohesion, LCOM, Coupling & Instability (`Slides 18–29`)

### 📦 Định nghĩa Modularity (`Slide 18`)
- **Modularity:** Cách gom nhóm logic các đoạn code có liên quan với nhau (ví dụ `package` trong Java như `com.mycompany.customer`, `namespace` trong .NET).
- 3 nhóm thước đo độc lập ngôn ngữ (*language-agnostic metrics*): **Cohesion**, **Coupling**, và **Connascence**.

---

### 🔗 1. Cohesion (Độ gắn kết nội bộ — Càng cao càng tốt!) (`Slides 19–22`)
- **Định nghĩa:** Mức độ mà các thành phần bên trong một module liên quan chặt chẽ với nhau và xứng đáng nằm chung trong module đó.
  - *"Attempting to divide a cohesive module would only result in increased coupling and decreased readability."* — Larry Constantine.
  - *Lưu ý mặt trái nhỏ (`Slide 20`):* Một lớp có high cohesion tốt cho đóng gói (*encapsulation*), nhưng các phương thức bên trong lớp gắn chặt với nhau nên có thể đòi hỏi nỗ lực kiểm thử lớp đó kỹ hơn; ngược lại **Low cohesion** chỉ ra thiết kế tồi, độ phức tạp cao, tỷ lệ lỗi cao và nên tách thành các lớp nhỏ hơn.

#### 7 Mức Độ Cohesion (Sắp xếp từ TỐT NHẤT $\downarrow$ TỆ NHẤT — Bắt buộc thuộc thứ tự!)
| Thứ tự | Loại Cohesion | Bản chất & Ví dụ nhận diện trên Slide |
| :---: | :--- | :--- |
| **1 (Tốt nhất)** | **Functional cohesion** | Mọi phần trong module đều liên quan mật thiết với nhau và chứa mọi thứ thiết yếu để thực hiện **duy nhất 1 chức năng rõ ràng**. |
| **2** | **Sequential cohesion** | Hai phần tử tương tác theo chuỗi dây chuyền: **đầu ra (output) của phần tử này trở thành đầu vào (input) của phần tử kế tiếp**. |
| **3** | **Communicational cohesion** | Hai phần tử cùng thao tác trên **cùng một dữ liệu đầu vào** và/hoặc cùng đóng góp vào một đầu ra *(VD: Thêm bản ghi vào DB rồi tạo email thông báo dựa trên chính thông tin đó)*. |
| **4** | **Procedural cohesion** | Hai phần tử phải thực thi code **theo một thứ tự quy trình bắt buộc** (nhưng không nhất thiết truyền dữ liệu trực tiếp output $\to$ input). |
| **5** | **Temporal cohesion** | Các phần tử chỉ liên quan với nhau về **thời điểm thực thi** *(VD: Hàm `startup()` / `init()` khởi tạo hàng loạt thứ không liên quan nhau cùng lúc khi hệ thống vừa bật)*. |
| **6** | **Logical cohesion** | Các phần tử liên quan về mặt **phân loại logic nhưng khác hẳn về chức năng** *(VD kinh điển trên slide: gói `StringUtils` trong Java chứa hàng loạt hàm `static` xử lý `String` nhưng không liên quan gì tới nhau; hoặc module convert chung cho text/stream/object)*. |
| **7 (Tệ nhất)** | **Coincidental cohesion** | Các phần tử nằm chung một file mã nguồn một cách **ngẫu nhiên, không có bất kỳ mối liên hệ nào** (*most negative form*). |

---

### 🧮 2. Phép Đo LCOM1 & LCOM2 (Lack of Cohesion in Methods) (`Slides 23–25`)
*(Đo **sự thiếu gắn kết** $\Rightarrow$ LCOM **càng nhỏ càng tốt**, LCOM lớn = lớp rời rạc cần tách lớp!)*

- Với lớp có $M$ phương thức:
  - Tổng số cặp phương thức: $NP = \binom{M}{2} = \frac{M!}{2!(M-2)!} = \frac{M(M-1)}{2}$
  - $P$: Số cặp phương thức **KHÔNG** dùng chung thuộc tính nào.
  - $Q$: Số cặp phương thức **CÓ** dùng chung ít nhất 1 thuộc tính ($P + Q = NP$).
  - **$\text{LCOM1} = P$**
  - **$\text{LCOM2} = \max(0, P - Q)$** (tức $P - Q$ nếu $P \ge Q$, ngược lại bằng $0$).

#### Giải chi tiết 4 ví dụ trên Slide 24 ($M = 4 \Rightarrow NP = \binom{4}{2} = 6$ cặp):
1. **Class `C1`:** $m_1 \to \{a_1, a_2\}$, $m_2 \to \{a_1, a_2\}$, $m_3 \to \{a_3\}$, $m_4 \to \{a_4\}$.
   - Chỉ có 1 cặp $(m_1, m_2)$ dùng chung thuộc tính $\Rightarrow Q = 1, P = 6 - 1 = 5$.
   - $\text{LCOM1}(C_1) = 5$; $\text{LCOM2}(C_1) = 5 - 1 = 4$.
2. **Class `C2`:** $m_1 \to \{a_1, a_2\}$, $m_2 \to \{a_1, a_2\}$, $m_3 \to \{a_3, a_4\}$, $m_4 \to \{a_4\}$.
   - Có 2 cặp dùng chung thuộc tính là $(m_1, m_2)$ (chung $a_1, a_2$) và $(m_3, m_4)$ (chung $a_4$) $\Rightarrow Q = 2, P = 6 - 2 = 4$.
   - $\text{LCOM1}(C_2) = 4$; $\text{LCOM2}(C_2) = 4 - 2 = 2$.
3. **Class `C3`:** $m_1 \to \{a_1, a_2\}$, $m_2 \to \{a_1, a_3\}$, $m_3 \to \{a_3\}$, $m_4 \to \{a_4\}$.
   - Có 2 cặp dùng chung thuộc tính là $(m_1, m_2)$ (chung $a_1$) và $(m_2, m_3)$ (chung $a_3$) $\Rightarrow Q = 2, P = 6 - 2 = 4$.
   - $\text{LCOM1}(C_3) = 4$; $\text{LCOM2}(C_3) = 4 - 2 = 2$.
4. **Class `C4`:** $m_1 \to \{a_1, a_2\}$, $m_2 \to \{a_1, a_2\}$, $m_3 \to \{a_3\}$, $m_4 \to \{a_4\}$, kèm mũi tên gọi hàm $m_2 \to m_3$ và $m_4 \to m_3$.
   - **Bẫy:** Bỏ qua mũi tên method gọi method! Xét thuộc tính chỉ có duy nhất cặp $(m_1, m_2)$ chung $a_1, a_2$ $\Rightarrow Q = 1, P = 5$.
   - $\text{LCOM1}(C_4) = 5$; $\text{LCOM2}(C_4) = 5 - 1 = 4$.
- *Công cụ đo Cohesion (`Slide 25`):* JArchitect, TAACO, CK, Metric Reloaded, Java Methods Reference Diagram.

---

### 🔌 3. Coupling ($C_a$, $C_e$) & Instability ($I$) (`Slides 26–29`)
- **Afferent Coupling ($C_a$):** Số kết nối đi vào (*incoming dependencies* — bao nhiêu thành phần khác phụ thuộc vào nó).
  - Ngưỡng khuyến nghị: **$0 \le C_a \le 500$**. $C_a$ càng cao $\Rightarrow$ độ ổn định (*stability*) càng cao.
- **Efferent Coupling ($C_e$):** Số kết nối đi ra (*outgoing dependencies* — nó gọi/phụ thuộc vào bao nhiêu thành phần khác).
  - Ngưỡng khuyến nghị: **$0 \le C_e \le 20$**. Khi **$C_e > 20$** $\Rightarrow$ cảnh báo mất ổn định, rất khó bảo trì.
- **Instability ($I$):**
  $$I = \frac{C_e}{C_e + C_a}$$
  - *Ví dụ trên Slide 27–28:* Component `A` có `X` trỏ vào `A` ($C_a = 1$) và `A` trỏ ra `W, Y, Z` ($C_e = 3$) $\Rightarrow I = \frac{3}{3 + 1} = 0.75$.
  - **Quy tắc thiết kế (`Slide 29`):** Component nên **rất ổn định ($0 \le I \le 0.3$)** hoặc **rất linh hoạt/bất ổn định ở tầng lá ($0.7 \le I \le 1.0$)**. **Tránh các component có độ ổn định lưng chừng ($0.3 < I < 0.7$)!**
