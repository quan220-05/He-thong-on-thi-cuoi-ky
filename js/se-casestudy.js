window.SE_CASESTUDIES = [
  {
    id: "se-cs-01",
    chapter: "ch1",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 1: Process Selection & ACM/IEEE Ethics — Regional Mentcare Health System",
    slideRef: "Chapter 1 • Slides 7, 19–24 & Chapter 2 • Slides 6–19",
    promptEn: `A provincial health authority commissions a customized mental-health patient management system (Mentcare) to operate across 18 clinics and connect with an existing national prescription COTS system.
Part A (Process & Ownership):
1. Who owns and controls the product specification for Mentcare, and why?
2. Compare Waterfall, Incremental Development, Reuse-Oriented (COTS), and Hybrid approaches for building Mentcare. Recommend and justify an optimal hybrid process strategy.

Part B (ACM/IEEE Ethics & Green SE):
During development, the project manager asks engineers to: (i) export real unmasked psychiatric patient records to an offshore contractor's personal laptop for faster UI testing; (ii) skip testing the suicidal-risk alert module to meet the quarterly milestone bonus; and (iii) keep 12 idle on-premise servers running at 5% CPU utilization 24/7.
1. Map issues (i) and (ii) to specific ACM Code of Ethics principles (1.1–1.8) and propose ethical engineering actions.
2. Map issue (iii) to Green Software Engineering principles (Slide 24) and propose sustainable fixes.`,
    contextVi: "Bài toán tổng hợp kinh điển kết nối Chương 1 (Bespoke vs Generic, ACM Ethics 1.1–1.8, Green SE) và Chương 2 (Lựa chọn mô hình tiến trình phần mềm trong bối cảnh hệ thống y tế Mentcare).",
    rubric: [
      "Xác định đúng Mentcare là Customized/Bespoke product nên Customer (Sở Y tế) sở hữu và kiểm soát Specification.",
      "Đề xuất mô hình Hybrid hợp lý (HELENA): Plan-driven cho lõi an toàn/hồ sơ bệnh án + Reuse-oriented tích hợp cổng đơn thuốc + Incremental/Agile cho giao diện báo cáo phòng khám.",
      "Ánh xạ chính xác các vi phạm đạo đức ACM: 1.1 (human well-being), 1.2 (avoid harm), 1.3 (honest & trustworthy), 1.7 (privacy), 1.8 (confidentiality).",
      "Áp dụng đúng nguyên lý Energy Proportionality, Embodied Carbon và Demand Shaping/Carbon Intensity của Green SE cho cụm máy chủ."
    ],
    solutionHtml: `
      <h4>1. Quyền sở hữu Đặc tả &amp; Chiến lược Tiến trình Lai (Part A)</h4>
      <ul>
        <li><strong>Specification Ownership (Ch.1 Slide 7):</strong> Mentcare là sản phẩm đặt hàng riêng (<strong>Customized / Bespoke product</strong>), do đó <strong>Khách hàng (Cơ quan Y tế Tỉnh)</strong> nắm quyền sở hữu đặc tả ban đầu cũng như quyết định phê duyệt mọi thay đổi về sau.</li>
        <li><strong>Phân tích &amp; Đề xuất Tiến trình Hybrid (Ch.2 Slides 6–19):</strong>
          <ul>
            <li><em>Thuần Waterfall:</em> Quá cứng nhắc trước nhu cầu điều chỉnh giao diện lâm sàng của bác sĩ tại 18 phòng khám.</li>
            <li><em>Thuần Agile:</em> Rủi ro cao cho phân hệ cảnh báo an toàn tính mạng bệnh nhân và thiếu tài liệu thẩm định pháp lý y tế.</li>
            <li><em>Chiến lược Hybrid tối ưu:</em> (1) Dùng <strong>Plan-driven / V-Model</strong> cho kiến trúc lõi bảo mật và module cảnh báo rủi ro an toàn (cần đặc tả và V&amp;V nghiêm ngặt); (2) Dùng <strong>Reuse-oriented (Integration &amp; Configuration)</strong> để kết nối với hệ thống đơn thuốc quốc gia COTS có sẵn nhằm giảm chi phí/thời gian; (3) Dùng <strong>Incremental Delivery</strong> cho giao diện làm việc của lễ tân và báo cáo quản trị để sớm lấy phản hồi thực tế.</li>
          </ul>
        </li>
      </ul>
      <h4>2. Phân tích Đạo đức ACM/IEEE &amp; Green Software Engineering (Part B)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Tình huống</th><th>Nguyên tắc ACM / Green SE bị vi phạm</th><th>Hành động Kỹ sư Chuyên nghiệp</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>(i) Xuất hồ sơ bệnh nhân tâm thần thật chưa ẩn danh ra laptop cá nhân bên thứ ba</strong></td>
              <td>Vi phạm nghiêm trọng <strong>1.7 Respect the privacy of others</strong>, <strong>1.8 Honor confidentiality</strong> và <strong>1.2 Avoid harm to others</strong> (lộ bệnh án tâm thần gây tổn hại danh dự/tinh thần bệnh nhân).</td>
              <td>Từ chối xuất dữ liệu thật; xây dựng bộ sinh dữ liệu giả lập ẩn danh (<em>synthetic / anonymized test data</em>) chạy trong môi trường staging bảo mật.</td>
            </tr>
            <tr>
              <td><strong>(ii) Bỏ qua kiểm thử module cảnh báo nguy cơ tự sát để kịp thưởng tiến độ</strong></td>
              <td>Vi phạm <strong>1.1 Contribute to society &amp; human well-being</strong>, <strong>1.2 Avoid harm to others</strong> (đe dọa trực tiếp sinh mạng bệnh nhân) và <strong>1.3 Be honest and trustworthy</strong> (báo cáo gian dối mức độ sẵn sàng).</td>
              <td>Báo cáo trung thực rủi ro bằng văn bản, yêu cầu hoãn phát hành module chưa kiểm thử hoặc áp dụng Incremental Delivery (chỉ phát hành phần đăng ký khám đã test kỹ trước).</td>
            </tr>
            <tr>
              <td><strong>(iii) Duy trì 12 máy chủ chạy rỗi ở mức 5% CPU suốt 24/7</strong></td>
              <td>Vi phạm <strong>Energy Proportionality</strong> (hiệu suất năng lượng phần cứng cực thấp khi tải rỗi) và <strong>Embodied Carbon / Electricity</strong> (Ch.1 Slide 24).</td>
              <td>Ảo hóa/container hóa gom tải về 2–3 máy chủ chạy hiệu suất cao + auto-scaling tắt bớt node ban đêm, kéo dài vòng đời phần cứng và đặt lịch batch báo cáo vào khung giờ lưới điện sạch (<em>Demand Shaping</em>).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "se-cs-02",
    chapter: "ch2",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 2: Project Documentation Mapping & CMMI Level 1 to Level 5 Roadmap",
    slideRef: "Chapter 2 • Slides 38–43",
    promptEn: `FinViet, a rapidly growing 90-engineer fintech company, currently suffers from chaotic releases: requirements live only in chat messages, developers overwrite each other's hotfixes in production, test cases are improvised the night before launch, and project schedules regularly slip by 200%. FinViet wants to bid for government digital-banking contracts that mandate SEI CMMI appraisal and standard IEEE/software project documentation.
1. Map each of the following 8 project concerns to the EXACT standard document acronym and full name (Slide 43): (a) Defining functional/non-functional system requirements; (b) Architectural & detailed module design; (c) Master project schedule, budget & status tracking; (d) Git branching, baselines, version & release control; (e) Overall V&V activities across lifecycle phases; (f) Organization quality standards, audits & reviews; (g) Concrete test cases, test procedures & logs; (h) End-user operational instructions.
2. Diagnose FinViet's current CMMI Maturity Level and design a step-by-step improvement roadmap from Level 1 up to Level 5 using the Measure–Analyze–Change cycle.`,
    contextVi: "Bài tập nắm vững trọn bộ 9 tài liệu chuẩn của một dự án CNPM (Slide 43) và lộ trình nâng cấp năng lực quy trình CMMI 5 bậc (Slides 39–42) — rất hay xuất hiện trong cả trắc nghiệm lẫn tự luận cuối kỳ.",
    rubric: [
      "Ánh xạ chính xác 100% cả 8 loại tài liệu (SRS, SDD, SPMP, SCMP, SVVP, SQAP, STD, User's Manual) kèm tên tiếng Anh đầy đủ.",
      "Chẩn đoán đúng FinViet đang ở CMMI Level 1 (Initial — Essentially uncontrolled).",
      "Xây dựng đúng lộ trình từng bậc Level 2 (Managed) -> Level 3 (Defined) -> Level 4 (Quantitatively managed) -> Level 5 (Optimizing) đúng từ khóa Slide 42.",
      "Áp dụng rõ vòng lặp 3 hoạt động Process Improvement: Measure (baseline) -> Analyze (bottlenecks/maps) -> Change."
    ],
    solutionHtml: `
      <h4>1. Ánh xạ Chuẩn 8 Tài liệu Dự án Phần mềm (Ch.2 Slide 43)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Mối quan tâm trong Dự án</th><th>Hoạt động (Activity)</th><th>Viết tắt &amp; Tên Chuẩn (Document)</th></tr>
          </thead>
          <tbody>
            <tr><td>(a) Đặc tả yêu cầu chức năng &amp; phi chức năng</td><td>Requirements</td><td><strong>SRS</strong> — Software Requirements Specifications</td></tr>
            <tr><td>(b) Thiết kế kiến trúc &amp; thiết kế chi tiết module</td><td>Design</td><td><strong>SDD</strong> — Software Design Document / Software Detail Design Document</td></tr>
            <tr><td>(c) Lịch trình, ngân sách, nhân sự &amp; theo dõi tiến độ</td><td>Project status</td><td><strong>SPMP</strong> — Software Project Management Plan</td></tr>
            <tr><td>(d) Quản lý nhánh Git, phiên bản, baseline &amp; bản dựng</td><td>Configuration</td><td><strong>SCMP</strong> — Software Configuration Management Plan</td></tr>
            <tr><td>(e) Kế hoạch thẩm định &amp; xác minh xuyên suốt vòng đời</td><td>Validation &amp; Verification</td><td><strong>SVVP</strong> — Software Validation &amp; Verification Plan</td></tr>
            <tr><td>(f) Tiêu chuẩn chất lượng, thanh tra (audits) &amp; reviews</td><td>Quality Assurance</td><td><strong>SQAP</strong> — Software Quality Assurance Plan</td></tr>
            <tr><td>(g) Kịch bản kiểm thử cụ thể, dữ liệu test &amp; báo cáo test</td><td>Testing</td><td><strong>STD</strong> — Software Test Document</td></tr>
            <tr><td>(h) Hướng dẫn cài đặt và vận hành cho người dùng cuối</td><td>Operation</td><td><strong>User's Manual</strong></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Chẩn đoán &amp; Lộ trình Nâng cấp CMMI Level 1 &rarr; Level 5 (Slides 39–42)</h4>
      <ul>
        <li><strong>Hiện trạng FinViet — CMMI Level 1 (Initial):</strong> <em>Essentially uncontrolled</em> — quy trình hoàn toàn tự phát, không có quản lý cấu hình hay yêu cầu, trễ hạn 200%.</li>
        <li><strong>Bước lên Level 2 (Managed):</strong> Thiết lập <em>Product management procedures defined and used</em> ở cấp từng dự án — áp dụng bắt buộc SRS, SPMP và SCMP (quản lý phiên bản, tránh ghi đè hotfix, theo dõi tiến độ/chi phí từng dự án).</li>
        <li><strong>Bước lên Level 3 (Defined):</strong> Thiết lập <em>Process management procedures and strategies defined and used</em> — chuẩn hóa bộ quy trình phát triển, coding standards, peer review (SQAP/SVVP) thống nhất trên <strong>toàn công ty FinViet</strong> thay vì mỗi dự án tự làm một kiểu.</li>
        <li><strong>Bước lên Level 4 (Quantitatively managed):</strong> Thiết lập <em>Quality management strategies defined and used</em> — đo lường định lượng bằng thống kê (mật độ lỗi/KLOC, độ phủ test, velocity, thời gian MTTR) để kiểm soát chất lượng trong giới hạn dự báo được.</li>
        <li><strong>Bước lên Level 5 (Optimizing):</strong> Thiết lập <em>Process improvement strategies defined and used</em> — vận hành liên tục chu trình <strong>Measure</strong> (lập baseline số liệu) &rarr; <strong>Analyze</strong> (vẽ process maps tìm nút thắt cổ chai) &rarr; <strong>Change</strong> (đưa tự động hóa CI/CD, công cụ phân tích tĩnh mới vào để ngăn ngừa lỗi từ gốc).</li>
      </ul>
    `
  },
  {
    id: "se-cs-03",
    chapter: "ch3",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 3: Rewriting Vague Goals into Measurable NFRs & Decomposing User Stories",
    slideRef: "Chapter 3–4 • Slides 10–12 & 40–41",
    promptEn: `Part A (User Goals -> Measurable NFRs):
A client submits three statements for an online university course-registration portal:
- G1: "The registration website must be very fast even when thousands of students register at once."
- G2: "The system should be intuitive and easy to use for first-year students."
- G3: "The system must be highly reliable and secure against hackers."
Explain why G1–G3 are User Goals rather than proper SRS requirements, and rewrite each into concrete, measurable, testable Non-Functional Requirements.

Part B (Agile User Story -> Functional Requirements — Slide 41 pattern):
Given the mobile banking User Story:
"As a returning customer, I want to approve high-value money transfers using FaceID/fingerprint so that I can complete urgent transfers securely without waiting for SMS OTP delays."
Decompose this User Story into at least 5 precise, testable Functional Requirements (FR-1 to FR-5) covering normal prompting, transit security, post-auth execution, retry lockout, and hardware fallback.`,
    contextVi: "Rèn luyện 2 kỹ năng viết SRS cốt lõi nhất của Chương 3–4: biến User Goals định tính thành NFRs định lượng kiểm thử được (Slide 11) và phân rã User Story thành danh sách FR-1..FR-5 chuẩn mực (Slide 41).",
    rubric: [
      "Giải thích rõ G1–G3 thiếu tính Concrete, Measurable, Testable nên không thể nghiệm thu khách quan (thiếu Verifiability).",
      "Viết lại G1 (Performance/Throughput), G2 (Usability), G3 (Availability/Security) với đầy đủ ngưỡng số liệu cụ thể, điều kiện tải và cách đo.",
      "Phân rã User Story thành đủ 5 Functional Requirements dùng cấu trúc 'The system shall/must...' rõ ràng, đơn trị.",
      "Bao phủ trọn vẹn cả luồng chính, bảo mật truyền tải, giới hạn thử sai (error handling) và cơ chế dự phòng (fallback) đúng tinh thần Slide 41."
    ],
    solutionHtml: `
      <h4>1. Chuyển đổi User Goals sang Measurable Non-Functional Requirements (Part A)</h4>
      <p>Các phát biểu <code>G1–G3</code> chỉ thể hiện ý định mong muốn chung của khách hàng (<em>User Goals</em>) bằng các tính từ mơ hồ (<em>"very fast", "intuitive", "highly reliable"</em>) nên không thể viết ca kiểm thử nghiệm thu khách quan. Bản viết lại đạt chuẩn <strong>Concrete, Measurable, Testable</strong>:</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Goal gốc</th><th>Loại NFR</th><th>Non-Functional Requirement Chuẩn hóa (Đo lường &amp; Kiểm thử được)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>G1</strong> ("very fast")</td>
              <td>Performance &amp; Scalability</td>
              <td><strong>NFR-1:</strong> Dưới mức tải đồng thời <strong>5,000 sinh viên</strong> gửi yêu cầu đăng ký môn học, thời gian phản hồi của API xác nhận đăng ký phải <strong>&le; 1.5 giây cho 95% requests (p95)</strong> và thông lượng đạt tối thiểu <strong>1,200 TPS</strong>.</td>
            </tr>
            <tr>
              <td><strong>G2</strong> ("easy to use")</td>
              <td>Usability</td>
              <td><strong>NFR-2:</strong> <strong>Tối thiểu 90% sinh viên năm nhất</strong> (chưa từng đào tạo trước) phải hoàn tất quy trình tìm và đăng ký thành công 5 môn học trong vòng <strong>&le; 5 phút</strong> với số thao tác nhầm trung bình <strong>&le; 1 lỗi/phiên</strong>.</td>
            </tr>
            <tr>
              <td><strong>G3</strong> ("reliable &amp; secure")</td>
              <td>Availability &amp; Security</td>
              <td><strong>NFR-3a:</strong> Hệ thống phải đạt độ sẵn sàng <strong>&ge; 99.95%</strong> trong suốt đợt đăng ký học phần (downtime ngoài kế hoạch &lt; 15 phút/đợt) và khôi phục dữ liệu với <strong>RPO = 0</strong>.<br>
              <strong>NFR-3b:</strong> Mọi kết nối bắt buộc mã hóa <strong>TLS 1.3</strong> và vượt qua 100% bài kiểm thử lỗ hổng <strong>OWASP Top 10</strong> (0 lỗi Critical/High).</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h4>2. Phân rã User Story sang 5 Functional Requirements (Part B — Mẫu Slide 41)</h4>
      <ul>
        <li><strong>FR-1 (Biometric Prompting):</strong> Khi khách hàng xác nhận chuyển khoản có giá trị &ge; 10,000,000 VNĐ, hệ thống <strong>phải hiển thị hộp thoại yêu cầu xác thực sinh trắc học</strong> (FaceID/vân tay) nếu thiết bị đã đăng ký mẫu sinh trắc hợp lệ.</li>
        <li><strong>FR-2 (Cryptographic Token Security):</strong> Hệ thống <strong>phải ký số và mã hóa token xác thực sinh trắc học</strong> bằng khóa phần cứng (Secure Enclave/Keystore) trong suốt quá trình truyền lên máy chủ giao dịch.</li>
        <li><strong>FR-3 (Post-Auth Execution &amp; Receipt):</strong> Ngay khi xác thực sinh trắc học thành công, hệ thống <strong>phải thực thi lệnh ghi nợ/ghi có giao dịch</strong> và chuyển hướng người dùng tới màn hình biên lai điện tử thành công.</li>
        <li><strong>FR-4 (Retry Limit &amp; Lockout):</strong> Hệ thống <strong>phải hiển thị thông báo lỗi <em>"Biometric Authentication Failed"</em> và tạm khóa phương thức sinh trắc học</strong> sau <strong>3 lần quét thất bại liên tiếp</strong>.</li>
        <li><strong>FR-5 (Fallback Mechanism):</strong> Nếu cảm biến sinh trắc học gặp sự cố phần cứng hoặc bị khóa sau 3 lần thử sai, hệ thống <strong>phải tự động chuyển sang phương thức dự phòng (fallback)</strong> yêu cầu nhập mã Smart OTP / mật khẩu giao dịch chuẩn.</li>
      </ul>
    `
  },
  {
    id: "se-cs-04",
    chapter: "ch3",
    lo: "CO3001",
    timeMinutes: 20,
    title: "Case 4: Tabular Specification & 5 Validation Checks — Automated Smart Greenhouse",
    slideRef: "Chapter 3–4 • Slides 31–33 & 44–45",
    promptEn: `Part A (Structured & Tabular Specification — Insulin Pump style, Slides 31–33):
An automated greenhouse misting controller samples air temperature every 10 minutes. Let t0, t1 be the two previous readings in memory and t2 be the current sensor reading (operating in the warning zone 30°C to 40°C; MinimumSpray = 2 seconds):
- If temperature is falling (t2 < t1) or stable (t2 = t1), SprayDuration = 0.
- If temperature is rising (t2 > t1) BUT the rate of rise is slowing down ((t2 - t1) < (t1 - t0)), SprayDuration = 0.
- If temperature is rising (t2 > t1) AND the rate of rise is stable or accelerating ((t2 - t1) >= (t1 - t0)), SprayDuration = round((t2 - t1) * 3). If the rounded result equals 0, SprayDuration = MinimumSpray.
Write a complete Structured Specification form (Inputs, Source, Outputs, Pre-condition, Post-condition) accompanied by a Tabular Specification, and trace the exact output for: (i) t0=31.0, t1=33.0, t2=34.0; and (ii) t0=31.0, t1=31.5, t2=32.3.

Part B (Requirements Validation — Slides 44–45):
Audit the following draft SRS excerpt against the 5 Requirements Checking criteria (Validity, Consistency, Completeness, Realism, Verifiability):
- R1: "When t2 > 40°C, the emergency roof vent shall open within 2 seconds."
- R2: "To conserve battery, all mechanical actuators including roof vents shall remain locked whenever t2 > 38°C."
- R3: "The sensor battery shall last 50 years on a single AAA cell without recharging."
- R4: "The dashboard should look modern."
(Note: No requirement specifies what happens if the temperature sensor disconnects or returns NaN.)`,
    contextVi: "Bài tập mô phỏng trực tiếp bài toán Máy bơm Insulin (Slides 32–33) kết hợp thực hành bắt lỗi tài liệu SRS theo đúng 5 tiêu chí Requirements Validation (Slide 44).",
    rubric: [
      "Lập đúng biểu mẫu Structured Specification đủ Inputs/Outputs/Pre-condition/Post-condition (cập nhật t0 := t1, t1 := t2).",
      "Kẻ bảng Tabular Specification vét cạn đủ 4 trường hợp điều kiện rời rạc không chồng chéo.",
      "Tính đúng 2 ca truy vết: ca (i) tốc độ tăng giảm dần -> SprayDuration = 0; ca (ii) tốc độ tăng nhanh hơn -> round(0.8 * 3) = round(2.4) = 2s.",
      "Chỉ rõ chính xác từng lỗi SRS tương ứng với Consistency (R1 mâu thuẫn R2), Realism (R3 pin AAA 50 năm), Verifiability (R4 mơ hồ) và Completeness/Validity (thiếu kịch bản lỗi cảm biến)."
    ],
    solutionHtml: `
      <h4>1. Đặc tả Có cấu trúc &amp; Đặc tả Dạng Bảng (Part A — Theo mẫu Slides 32–33)</h4>
      <ul>
        <li><strong>Function:</strong> Compute misting spray duration (Warning zone <code>30&deg;C &le; t2 &le; 40&deg;C</code>).</li>
        <li><strong>Inputs &amp; Source:</strong> Nhiệt độ hiện tại <code>t2</code> (từ cảm biến nhiệt); hai lần đo trước <code>t0, t1</code> (từ bộ nhớ RAM).</li>
        <li><strong>Outputs &amp; Destination:</strong> <code>SprayDuration</code> (số giây phun sương gửi tới van điều khiển chính).</li>
        <li><strong>Pre-condition:</strong> Bể chứa nước còn đủ lưu lượng cho ít nhất một lần phun tối đa và cảm biến hoạt động bình thường.</li>
        <li><strong>Post-condition:</strong> Cập nhật bộ nhớ trượt cho chu kỳ kế tiếp: <code>t0 := t1</code> sau đó <code>t1 := t2</code>.</li>
      </ul>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Condition (Điều kiện biến thiên nhiệt độ)</th><th>Action (Thời lượng phun SprayDuration)</th></tr>
          </thead>
          <tbody>
            <tr><td>Temperature falling (<code>t2 &lt; t1</code>)</td><td><code>SprayDuration = 0</code></td></tr>
            <tr><td>Temperature stable (<code>t2 = t1</code>)</td><td><code>SprayDuration = 0</code></td></tr>
            <tr><td>Temperature rising &amp; rate of rise decreasing (<code>t2 &gt; t1</code> và <code>(t2 - t1) &lt; (t1 - t0)</code>)</td><td><code>SprayDuration = 0</code></td></tr>
            <tr><td>Temperature rising &amp; rate of rise stable or increasing (<code>t2 &gt; t1</code> và <code>(t2 - t1) &ge; (t1 - t0)</code>)</td><td><code>SprayDuration = round((t2 - t1) * 3)</code>;<br>Nếu <code>rounded result == 0</code> thì <code>SprayDuration = MinimumSpray (2s)</code></td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Truy vết giá trị đầu ra:</strong></p>
      <ul>
        <li><strong>Ca (i) <code>t0 = 31.0, t1 = 33.0, t2 = 34.0</code>:</strong> Nhiệt độ tăng (<code>34.0 &gt; 33.0</code>), nhưng độ tăng hiện tại <code>(t2 - t1) = 1.0</code> nhỏ hơn độ tăng trước đó <code>(t1 - t0) = 2.0</code> &rarr; rơi vào dòng 3 &rarr; <strong><code>SprayDuration = 0</code></strong>. (Hậu điều kiện: <code>t0 = 33.0, t1 = 34.0</code>).</li>
        <li><strong>Ca (ii) <code>t0 = 31.0, t1 = 31.5, t2 = 32.3</code>:</strong> Nhiệt độ tăng (<code>32.3 &gt; 31.5</code>), và độ tăng hiện tại <code>(t2 - t1) = 0.8 &ge; (t1 - t0) = 0.5</code> &rarr; rơi vào dòng 4 &rarr; <code>SprayDuration = round(0.8 * 3) = round(2.4)</code> = <strong><code>2 giây</code></strong>. (Hậu điều kiện: <code>t0 = 31.5, t1 = 32.3</code>).</li>
      </ul>
      <h4>2. Thanh tra SRS theo 5 Tiêu chí Requirements Validation (Part B — Slide 44)</h4>
      <ul>
        <li><strong>Vi phạm Consistency (Tính nhất quán):</strong> <code>R1</code> yêu cầu mở cửa mái thông gió khi <code>t2 &gt; 40&deg;C</code>, nhưng <code>R2</code> lại khóa cứng mọi cửa mái khi <code>t2 &gt; 38&deg;C</code> &rarr; ở <code>41&deg;C</code> hai yêu cầu xung đột trực tiếp!</li>
        <li><strong>Vi phạm Realism (Tính khả thi thực tế):</strong> <code>R3</code> đòi hỏi 1 viên pin tiểu AAA duy trì cảm biến suốt 50 năm không sạc — phi thực tế về mặt vật lý và công nghệ hiện hành.</li>
        <li><strong>Vi phạm Verifiability (Tính khả kiểm):</strong> <code>R4</code> (<em>"look modern"</em>) hoàn toàn cảm tính, không thể áp dụng <em>Test-case generation</em> để nghiệm thu đạt/không đạt.</li>
        <li><strong>Vi phạm Completeness &amp; Validity (Tính đầy đủ &amp; hợp lệ):</strong> Bỏ sót hoàn toàn yêu cầu xử lý ngoại lệ khi cảm biến đứt dây hoặc trả giá trị lỗi <code>NaN</code> (dễ khiến cây chết khô mà chủ vườn không nhận được cảnh báo — không bảo vệ đúng nhu cầu cốt lõi của khách hàng).</li>
      </ul>
    `
  },
  {
    id: "se-cs-05",
    chapter: "ch5",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 5: Context Model, Use-Case Diagram & Tabular Scenario — University Event Hub",
    slideRef: "Chapter 5 • Slides 9–19",
    promptEn: `HCMUT is developing a 'Campus Event Hub' (CEH) where Students and Members of the Public can browse and register for academic/club events, Club Organizers manage event listings, and the system exchanges data with three external university systems: Central SSO Authentication, Academic Calendar System, and Online Fee Payment Gateway.
1. Define the System Boundary using an External Context Model (identifying what lies inside vs. outside CEH) and explain why a Context Model alone does not show the workflow of event approval.
2. List the Actors (both human roles and external systems) and key Use Cases for CEH.
3. Write a complete Tabular Use-Case Scenario Description (following Slides 18–19) for Use Case UC-02: Register for Paid Workshop, explicitly separating Preconditions, Postconditions, Normal Flow (6–7 steps), 1 Alternative Flow, and 2 Exceptions.`,
    contextVi: "Bài tập thiết kế External Perspective & Interaction Perspective bám sát mẫu Mentcare Context (Slide 10) và bảng đặc tả Use-Case 'Search club events' (Slides 18–19).",
    rubric: [
      "Xác định rõ ranh giới hệ thống (System Boundary): CEH ở trung tâm nối với 3 hệ thống ngoài; giải thích đúng sự khác biệt giữa Context Model và Process Model (Activity Diagram).",
      "Liệt kê đầy đủ cả Human Actors (Student/Public, Club Organizer, Admin) lẫn External System Actors (Central SSO, Academic Calendar, Payment Gateway).",
      "Trình bày đúng chuẩn Bảng đặc tả Use Case (Slide 18) đủ ID, Actors, Trigger, Preconditions, Postconditions.",
      "Phân tách rành mạch Normal Flow, Alternative Flow (luồng nhánh hợp lệ quay lại hoàn tất mục tiêu) và Exceptions (hết chỗ hoặc thanh toán thất bại)."
    ],
    solutionHtml: `
      <h4>1. Context Model &amp; Ranh giới Hệ thống (Slides 9–11)</h4>
      <pre><code>[Central SSO Auth] &lt;---&gt; +--------------------------+ &lt;---&gt; [Academic Calendar System]
                         |   CAMPUS EVENT HUB (CEH) |
                         |     (System Boundary)    | &lt;---&gt; [Online Fee Payment Gateway]
                         +--------------------------+</code></pre>
      <p><strong>Lưu ý lý thuyết:</strong> <em>Context Model</em> chỉ xác định biên giới hệ thống (cái gì nằm trong CEH, hệ thống ngoài nào giao tiếp với CEH) chứ <strong>không biểu diễn thứ tự hay quy trình nghiệp vụ</strong> phê duyệt sự kiện. Muốn mô tả quy trình phối hợp phê duyệt, ta phải bổ sung <strong>Process Model bằng UML Activity Diagram có Swimlanes</strong>.</p>
      <h4>2. Danh sách Actors &amp; Use Cases Chính (Slides 15–17)</h4>
      <ul>
        <li><strong>Human Actors:</strong> <code>Participant (Student / Public)</code>, <code>Club Organizer</code>, <code>Student Affairs Approver</code>.</li>
        <li><strong>External System Actors:</strong> <code>Central SSO System</code>, <code>Academic Calendar System</code>, <code>Payment Gateway</code>.</li>
        <li><strong>Core Use Cases:</strong> <code>UC-01: Search Club Events</code>, <code>UC-02: Register for Paid Workshop</code>, <code>UC-03: Publish &amp; Sync Event to Calendar</code>, <code>UC-04: Export Attendance Roster</code>.</li>
      </ul>
      <h4>3. Bảng Đặc tả Kịch bản Chuẩn: UC-02 Register for Paid Workshop (Slides 18–19)</h4>
      <div class="table-wrap">
        <table>
          <tbody>
            <tr><td><strong>Use Case ID &amp; Name</strong></td><td><code>UC-02: Register for Paid Workshop</code></td></tr>
            <tr><td><strong>Actors</strong></td><td>Primary: <code>Student</code>; Secondary: <code>Payment Gateway</code>, <code>Academic Calendar System</code></td></tr>
            <tr><td><strong>Description</strong></td><td>Sinh viên chọn một hội thảo có thu phí, thanh toán trực tuyến và nhận vé QR đồng bộ vào lịch cá nhân.</td></tr>
            <tr><td><strong>Trigger</strong></td><td>Sinh viên nhấn nút <em>"Register Now"</em> trên trang chi tiết sự kiện.</td></tr>
            <tr><td><strong>Preconditions</strong></td><td>Sinh viên đã đăng nhập qua Central SSO và đang ở trang chi tiết của một sự kiện đang mở đăng ký.</td></tr>
            <tr><td><strong>Postconditions</strong></td><td>Ghế được giữ chính thức cho sinh viên, biên lai thanh toán được lưu và mã vé QR được phát hành.</td></tr>
            <tr>
              <td><strong>Normal Flow</strong></td>
              <td>
                1. Student nhấn <em>"Register Now"</em> trên trang sự kiện.<br>
                2. System kiểm tra số ghế trống (&gt; 0), tạm khóa 1 ghế trong 10 phút và hiển thị tóm tắt phí tham dự.<br>
                3. Student xác nhận thông tin và chọn thanh toán qua cổng trực tuyến.<br>
                4. System chuyển yêu cầu thanh toán sang <code>Payment Gateway</code>.<br>
                5. <code>Payment Gateway</code> xử lý giao dịch và trả mã xác nhận thành công về System.<br>
                6. System phát hành vé QR, gửi email xác nhận và đồng bộ lịch sang <code>Academic Calendar System</code>.
              </td>
            </tr>
            <tr>
              <td><strong>Alternative Flows</strong></td>
              <td>
                <strong>Alternative 1 (Áp mã giảm giá CLB tại bước 3):</strong><br>
                3a. Student nhập mã voucher thành viên CLB.<br>
                3b. System kiểm tra mã hợp lệ và cập nhật lại số tiền cần thanh toán.<br>
                &rarr; Quay lại tiếp tục bước 4 của <em>Normal Flow</em>.
              </td>
            </tr>
            <tr>
              <td><strong>Exceptions</strong></td>
              <td>
                <strong>Exception 1 (Hết chỗ tại bước 2):</strong><br>
                2a. Nếu số ghế trống = 0, System thông báo sự kiện đã đầy và đề nghị ghi danh vào danh sách chờ (<em>Waitlist</em>). Use case kết thúc.<br>
                <strong>Exception 2 (Thanh toán thất bại / quá hạn 10 phút tại bước 5):</strong><br>
                5a. Nếu <code>Payment Gateway</code> báo từ chối hoặc hết 10 phút giữ ghế, System giải phóng ghế tạm khóa và hiển thị thông báo đăng ký chưa thành công.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "se-cs-06",
    chapter: "ch5",
    lo: "CO3001",
    timeMinutes: 20,
    title: "Case 6: Sequence Diagram & Event-Driven State Diagram with Superstate — Smart Locker",
    slideRef: "Chapter 5 • Slides 20–25 & 39–43",
    promptEn: `Consider an IoT Smart Parcel Locker system at a dormitory:
Part A (Sequence Diagram — Slides 20–25):
Model the interactions along lifelines when a Student enters a 6-digit pickup code on LockerTouchUI, which calls LockerController, verifies the code against CloudOrderService, and—depending on validity—either triggers DoorSolenoid to unlock the compartment or increments the failed-attempt counter and displays an error (using an alt combined fragment).

Part B (Event-Driven State Diagram & Superstate — Microwave Oven style, Slides 39–43):
Design the Finite State Machine for the Locker Terminal across states: Idle, AwaitingCode, Verifying, BoxOpen, SessionComplete, and OutOfOrder.
1. Group the active user-pickup sub-states into a high-level Superstate called ActivePickupSession and show how shared stimuli (CancelPressed, Timeout30s, and TamperSensorTriggered) transition cleanly from the Superstate boundary.
2. Provide a States & Stimuli description table matching Slides 42–43.`,
    contextVi: "Kết hợp hai biểu đồ UML động quan trọng nhất Chương 5: Sequence Diagram có khung rẽ nhánh `alt` (Slide 21) và State Diagram có Superstate theo đúng khuôn mẫu Lò vi sóng (Slides 40–43).",
    rubric: [
      "Xác định đúng 5 lifelines (Actor Student + 4 Objects: LockerTouchUI, LockerController, CloudOrderService, DoorSolenoid) theo trình tự thời gian từ trên xuống.",
      "Sử dụng đúng khung `alt [code valid] / [else]` biểu diễn cả nhánh mở khóa lẫn nhánh báo sai mã trên Sequence Diagram.",
      "Thiết kế đúng Superstate `ActivePickupSession` bao bọc các trạng thái con (`AwaitingCode`, `Verifying`, `BoxOpen`) giúp gom gọn các cung thoát chung (`CancelPressed`, `TamperSensorTriggered`).",
      "Lập bảng mô tả rõ ràng States và Stimuli tương ứng theo chuẩn Slides 42–43."
    ],
    solutionHtml: `
      <h4>1. UML Sequence Diagram — Xác thực Mã Nhận Hàng (Part A)</h4>
      <pre><code>Actor: Student    :LockerTouchUI     :LockerController    :CloudOrderService    :DoorSolenoid
   |                    |                    |                     |                  |
   |--enterCode(pin)---&gt;|                    |                     |                  |
   |                    |--verifyPickup(pin)-&gt;|                     |                  |
   |                    |                    |--checkToken(pin)---&gt;|                  |
   |                    |                    |&lt;--AuthResult--------|                  |
   |                    |                    |                     |                  |
   |====== [alt: AuthResult == VALID] ================================================|
   |                    |                    |--unlockBox(boxId)---------------------&gt;|
   |                    |                    |&lt;--doorOpenedAck------------------------|
   |                    |                    |--markDelivered(pin)-&gt;|                 |
   |                    |&lt;--showBoxNumber()--|                     |                  |
   |&lt;--display("Open")--|                    |                     |                  |
   |====== [else: AuthResult == INVALID] =============================================|
   |                    |                    |--incFailCount()     |                  |
   |                    |&lt;--showError(tries)-|                     |                  |
   |&lt;--display("Retry")-|                    |                     |                  |
   |==================================================================================|</code></pre>
      <h4>2. Event-Driven State Diagram với Superstate (Part B — Mẫu Slides 40–43)</h4>
      <pre><code>                   +------------------- Superstate: ActivePickupSession -------------------+
                   |                                                                       |
  [Idle] --Touch--&gt;|  [AwaitingCode] --Submit6Digits--&gt; [Verifying] --ValidCode--&gt; [BoxOpen]|
    ^              |        ^                                |                        |    |
    |              |        +----------InvalidCode [&lt;3]------+           DoorClosed   |    |
    |              +------------------------------------------------------------------|----+
    |                       |                                    |                    v
    +---CancelPressed / Timeout30s (from AwaitingCode/Verifying) |             [SessionComplete]
    +--------------------- After 5s thank-you screen ------------|--------------------+
                                                                 |
    (From ANY sub-state via Superstate border) --TamperSensorTriggered--&gt; [OutOfOrder] (Siren ON)</code></pre>
      <p><strong>Lợi ích của Superstate <code>ActivePickupSession</code>:</strong> Đóng gói toàn bộ các bước nhận hàng bên trong một khối thống nhất trên sơ đồ mức cao; đặc biệt sự kiện phá khóa khẩn cấp <code>TamperSensorTriggered &rarr; OutOfOrder</code> chỉ cần vẽ <strong>một cung duy nhất</strong> xuất phát từ viền Superstate thay vì nối lặp lại từ mọi trạng thái con!</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>State / Stimulus</th><th>Loại</th><th>Mô tả chi tiết (chuẩn Slides 42–43)</th></tr>
          </thead>
          <tbody>
            <tr><td><code>Idle</code></td><td>State</td><td>Tủ chờ tương tác; màn hình hiển thị hướng dẫn nhận hàng và đồng hồ.</td></tr>
            <tr><td><code>AwaitingCode</code></td><td>Sub-state</td><td>Bàn phím số bật sáng cho phép nhập 6 chữ số mã nhận hàng.</td></tr>
            <tr><td><code>Verifying</code></td><td>Sub-state</td><td>Đang kiểm tra mã với CloudOrderService; màn hình báo <em>"Verifying..."</em>.</td></tr>
            <tr><td><code>BoxOpen</code></td><td>Sub-state</td><td>Chốt điện mở cửa ngăn tủ, đèn ngăn tủ bật sáng chờ sinh viên lấy kiện hàng và đóng cửa.</td></tr>
            <tr><td><code>OutOfOrder</code></td><td>State</td><td>Vô hiệu hóa giao dịch do phát hiện cạy phá; bật còi cảnh báo và gửi alert về trung tâm.</td></tr>
            <tr><td><code>Submit6Digits</code></td><td>Stimulus</td><td>Người dùng nhập đủ 6 chữ số và bấm nút xác nhận.</td></tr>
            <tr><td><code>DoorClosed</code></td><td>Stimulus</td><td>Công tắc từ của ngăn tủ báo cánh cửa đã được đóng kín sau khi lấy hàng.</td></tr>
            <tr><td><code>TamperSensorTriggered</code></td><td>Stimulus</td><td>Cảm biến chấn động/cạy cửa phát hiện lực tác động trái phép.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "se-cs-07",
    chapter: "ch7",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 7: Kruchten's 4+1 View Model & Architectural Patterns for a Video Streaming Platform",
    slideRef: "Chapter 7 • Slides 13, 17–24 & 28–36",
    promptEn: `You are the Lead Software Architect designing 'VietStream', an on-demand video streaming platform (similar to Netflix/Hulu on Slide 33) serving millions of viewers across Smart TVs, mobile apps, and web browsers, while content studios upload raw 4K master files for automated transcoding, DRM encryption, and global CDN distribution.
1. Document VietStream's architecture across all FIVE perspectives of Philippe Kruchten's 4+1 View Model (Logical, Process, Development, Physical, and +1 Scenarios), naming the exact UML diagram type(s) required for each view according to Slide 18.
2. Select appropriate Architectural Patterns (from MVC, Layered, Client-Server, Pipe-and-Filter, Microservices) for different parts of VietStream, and explain how you balance the Slide 13 NFR trade-off between Performance, Availability, and Maintainability.`,
    contextVi: "Bài tập thiết kế kiến trúc trọng tâm của Chương 7: kết hợp bảng ánh xạ 4+1 Views sang UML (Slides 17–18) với bài toán thực tế Streaming Platform (Slide 33) và sự đánh đổi NFR (Slide 13).",
    rubric: [
      "Mô tả đúng nội dung kiến trúc của VietStream trên cả 5 thành phần của 4+1 View Model (Logical, Process, Development, Physical, +1 Scenarios).",
      "Ánh xạ chính xác 100% loại sơ đồ UML theo Slide 18 cho từng View (Class/Sequence, Activity, Component/Package, Deployment, Use-case).",
      "Phối hợp hợp lý nhiều Architectural Patterns: MVC cho đa giao diện Client, Microservices cho các dịch vụ backend độc lập, Pipe-and-Filter cho dây chuyền transcoding video 4K.",
      "Phân tích sắc bén chiến lược đạt Availability (redundancy/fault isolation), Performance (coarse-grain localizing critical streaming path/CDN) và Maintainability (fine-grain replaceable microservices)."
    ],
    solutionHtml: `
      <h4>1. Tài liệu hóa Kiến trúc VietStream theo Mô hình 4+1 Views &amp; Ánh xạ UML (Slides 17–18)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Góc nhìn (4+1 View)</th><th>Sơ đồ UML Chuẩn (Slide 18)</th><th>Nội dung Đặc tả cụ thể cho Nền tảng VietStream</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Logical View</strong></td>
              <td><strong>Class diagram, Communication diagram, Sequence diagram</strong></td>
              <td>Mô hình hóa các lớp miền cốt lõi (<code>UserProfile</code>, <code>Subscription</code>, <code>MediaTitle</code>, <code>PlaybackSession</code>) và trình tự gọi thông điệp khi người dùng bấm phát phim.</td>
            </tr>
            <tr>
              <td><strong>2. Process View</strong></td>
              <td><strong>Activity diagram</strong></td>
              <td>Mô hình hóa các tiến trình runtime chạy đồng thời: luồng streaming bất đồng bộ, hàng đợi worker chuyển mã video song song và đồng bộ trạng thái xem tiếp (<em>watch-progress sync</em>).</td>
            </tr>
            <tr>
              <td><strong>3. Development View</strong></td>
              <td><strong>Component diagram, Package diagram</strong></td>
              <td>Phân rã mã nguồn thành các packages/components độc lập cho từng team phát triển: <code>billing-service</code>, <code>recommendation-engine</code>, <code>drm-auth</code>, <code>player-sdk</code>.</td>
            </tr>
            <tr>
              <td><strong>4. Physical View</strong></td>
              <td><strong>Deployment diagram</strong></td>
              <td>Sơ đồ hạ tầng vật lý: cụm Cloud Kubernetes clusters, GPU Transcoding Nodes, Distributed NoSQL DBs và mạng lưới Edge CDN Servers đặt sát ISP người dùng.</td>
            </tr>
            <tr>
              <td><strong>+1. Scenarios</strong></td>
              <td><strong>Use-case</strong></td>
              <td>Các kịch bản đầu-cuối kiểm chứng sự gắn kết của 4 views (VD: <em>"Xem phim 4K thích ứng băng thông"</em>, <em>"Studio tải lên và xuất bản phim mới"</em>).</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h4>2. Phối hợp Architectural Patterns &amp; Cân bằng Đánh đổi NFR (Slides 13, 21–36)</h4>
      <ul>
        <li><strong>Multi-device UI &rarr; MVC Pattern:</strong> Tách dữ liệu danh mục phim/trạng thái phát (<code>Model</code>) khỏi giao diện Smart TV, iOS, Android, Web (<code>Views</code>).</li>
        <li><strong>Video Ingestion &amp; Encoding Pipeline &rarr; Pipe and Filter Pattern:</strong> File 4K gốc đi qua chuỗi bộ biến đổi độc lập: <code>Validate Raw File &rarr; Split Chunks &rarr; Transcode (1080p/720p/480p) &rarr; Apply DRM Encryption &rarr; Push to CDN Storage</code>.</li>
        <li><strong>Core Backend Services &rarr; Microservices Architecture (Slide 36):</strong> Tách riêng <em>Catalog, Search, Recommendation, Billing, User Auth</em> với DB riêng để dễ mở rộng theo tải từng phần.</li>
        <li><strong>Giải quyết Đánh đổi NFR (Slide 13):</strong>
          <ul>
            <li><em>Maintainability &amp; Availability:</em> Dùng <strong>fine-grain replaceable microservices</strong> kèm <strong>redundant instances</strong> + Circuit Breaker (nếu <em>Recommendation service</em> bị lỗi, trang chủ vẫn phát phim bình thường nhờ cô lập lỗi!).</li>
            <li><em>Performance:</em> Tránh gọi chuỗi nhiều microservices trên luồng phát video thời gian thực — một khi xác thực xong, luồng video tải thẳng trực tiếp từ <strong>Edge CDN Node</strong> gần nhất (cô lập thao tác trọng yếu <em>localize critical operations</em>, giảm thiểu giao tiếp liên dịch vụ).</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: "se-cs-08",
    chapter: "ch7",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 8: Pipe-and-Filter vs. Repository for Compilers & Monolithic vs. Microservices",
    slideRef: "Chapter 7 • Slides 25–31, 36 & 46–49",
    promptEn: `Part A (Language Processing & Compiler Architecture — Slides 46–49):
A programming-tools vendor builds two products for a new domain-specific language:
- Product 1: A fast command-line compiler (dslc) invoked inside automated CI/CD build pipelines to compile thousands of source files into bytecode in batch mode.
- Product 2: A rich interactive visual IDE (DSL Studio) featuring live syntax highlighting, instant semantic autocomplete, automated code refactoring, pretty-printing, and step-by-step debugging as the user types.
1. Identify the 6 standard internal components of a compiler (Slide 48).
2. Recommend and contrast Pipe-and-Filter vs. Repository architecture for Product 1 and Product 2, explaining why choosing the wrong pattern degrades performance or usability.

Part B (Monolithic vs. Microservices — Slide 36):
A 4-developer student startup with 3 months of runway wants to build an MVP campus tutoring marketplace using 12 microservices and 12 separate databases because "Netflix uses Microservices". Critique this decision across 5 dimensions from Slide 36 and recommend a pragmatic architectural path.`,
    contextVi: "Bài tập phân tích sâu hai cặp đối chiếu kiến trúc kinh điển nhất trong đề thi CO3001: Pipe-and-Filter vs Repository trên bài toán Trình biên dịch (Slides 48–49) và Monolithic vs Microservices (Slide 36).",
    rubric: [
      "Nêu đủ và đúng vai trò 6 thành phần của Compiler trên Slide 48 (Lexical analyzer, Syntax analyzer, Semantic analyzer, Code generator, Symbol table, Syntax tree).",
      "Chọn đúng Pipe-and-Filter cho Product 1 (batch CLI compiler) và Repository cho Product 2 (interactive IDE) kèm giải thích thuyết phục về AST dùng chung và chi phí parse/unparse.",
      "Phản biện sắc sảo sai lầm 'over-engineering' dùng 12 microservices cho nhóm 4 người với 3 tháng MVP dựa trên bảng đối chiếu Slide 36.",
      "Đề xuất lộ trình kiến trúc thực tế: khởi đầu bằng Modular Monolith (Layered) để ra thị trường nhanh/rẻ, chỉ tách Microservice cho thành phần nghẽn tải khi quy mô tăng."
    ],
    solutionHtml: `
      <h4>1. Sáu Thành phần Trình biên dịch &amp; Đối chiếu Pipe-and-Filter vs. Repository (Part A)</h4>
      <p><strong>6 thành phần cốt lõi (Slide 48):</strong> (1) <code>Lexical analyzer</code> (chuyển luồng ký tự thành tokens), (2) <code>Syntax analyzer</code> (kiểm tra ngữ pháp, dựng cây cú pháp), (3) <code>Semantic analyzer</code> (kiểm tra kiểu &amp; ngữ nghĩa dựa trên AST và bảng ký hiệu), (4) <code>Code generator</code> (duyệt AST sinh mã đích), cùng 2 cấu trúc dữ liệu (5) <code>Symbol table</code> và (6) <code>Syntax tree (AST)</code>.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Sản phẩm</th><th>Mẫu Kiến trúc Tối ưu</th><th>Lý giải Kỹ thuật (Slides 26, 30 &amp; 49)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Product 1: <code>dslc</code></strong><br>(Batch CLI Compiler)</td>
              <td><strong>Pipe and Filter</strong></td>
              <td>Dữ liệu chảy tuần tự một chiều <code>Lexical &rarr; Syntax &rarr; Semantic &rarr; Code Gen</code> (tham chiếu Symbol table), không có tương tác người dùng giữa chừng. Các pha tách bạch dễ hiểu và có thể chạy pipeline song song trên nhiều file trong CI/CD.</td>
            </tr>
            <tr>
              <td><strong>Product 2: <code>DSL Studio</code></strong><br>(Interactive IDE)</td>
              <td><strong>Repository Architecture</strong></td>
              <td>Pipe-and-Filter thất bại ở hệ tương tác vì gõ sửa 1 ký tự mà phải parse/unparse lại toàn bộ chuỗi filter sẽ gây trễ lớn. Với <strong>Repository</strong>, <code>AST + Symbol Table</code> nằm ở kho trung tâm; các công cụ độc lập (<em>Syntax-directed editor, Autocomplete, Pretty-printer, Refactoring tool, Debugger</em>) cùng đọc/cập nhật trực tiếp trên nhánh cây vừa sửa mà không phụ thuộc chéo vào nhau! (Lưu ý: cần cơ chế snapshot/backup kho vì Repository là SPOF).</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h4>2. Phản biện Quyết định Dùng 12 Microservices cho Startup 4 Người (Part B — Slide 36)</h4>
      <ul>
        <li><strong>1. Độ phức tạp phát triển &amp; triển khai:</strong> Microservices phức tạp và khó deploy (cần CI/CD, API gateway, điều phối mạng cho 12 services), đốt sạch quỹ thời gian 3 tháng của 4 sinh viên trước khi kịp làm tính năng nghiệp vụ; trong khi <strong>Monolithic</strong> đơn giản để phát triển và deploy ngay.</li>
        <li><strong>2. Chi phí &amp; Thời gian ra mắt (Time-to-market):</strong> Slide 36 chỉ rõ Monolithic <em>less expensive and faster to develop</em>, còn Microservices đắt đỏ và tốn thời gian hơn nhiều.</li>
        <li><strong>3. Kiểm thử (Testing):</strong> Monolithic kiểm thử đầu-cuối toàn hệ thống rất đơn giản tại một chỗ; 12 Microservices đòi hỏi kiểm thử từng unit/component rồi mới tích hợp qua mạng cực kỳ phức tạp.</li>
        <li><strong>4. Quản lý Dữ liệu:</strong> Khi yêu cầu nghiệp vụ MVP còn thay đổi hàng tuần, việc chia cắt thành 12 CSDL riêng khiến đổi schema hoặc join dữ liệu báo cáo trở thành cơn ác mộng so với <strong>1 shared database</strong> của Monolithic.</li>
        <li><strong>5. Nhu cầu Scale thực tế:</strong> Ưu thế lớn nhất của Microservices là <em>high scalability &amp; fault isolation</em> ở quy mô lớn, nhưng giai đoạn MVP chưa có tải cao nên lợi ích này chưa cần tới.</li>
        <li><strong>Khuyến nghị chuẩn:</strong> Xây dựng MVP bằng <strong>Layered / Modular Monolith</strong> (phân tách packages sạch sẽ, 1 codebase, 1 DB) để ra mắt nhanh và kiểm chứng thị trường; về sau khi hệ thống lớn mới tách dần các module chịu tải cao sang Microservices.</li>
      </ul>
    `
  },
  {
    id: "se-cs-09",
    chapter: "ch8",
    lo: "CO3001",
    timeMinutes: 20,
    title: "Case 9: Identifying 5 Code Smells, Java Refactoring & 5-Level Code Inspection",
    slideRef: "Chapter 8 • Slides 8–15, 24–35 & 42–46",
    promptEn: `Review the following problematic Java class written for a campus clinic billing module:

public class InvoiceProcessor {
    protected String[] custAddr = new String[4]; // [0]=street, [1]=ward, [2]=city, [3]=zip
    public double total;

    public void handleAll(Patient p, int d1, int m1, int y1, int d2, int m2, int y2) {
        // 1. Compute discount using only Patient's internal data
        double disc = 0;
        if (p.getVisits() > 10 && p.getInsuranceTier() == 2) {
            disc = p.getBaseRate() * 0.15 + p.getLoyaltyBonus();
        }
        // 2. Format HTML email receipt
        String html = "<h1>Receipt</h1><p>" + custAddr[0] + "," + custAddr[2] + "</p>";
        // 3. Direct SQL persistence
        String sql = "INSERT INTO bills VALUES (" + total + ")";
    }
}

1. Identify FIVE distinct Code Smells (from Slides 27–35) present in InvoiceProcessor and point to the exact lines/elements causing each smell.
2. Refactor the Java code cleanly to eliminate those smells while adhering to Chapter 8 encapsulation & naming conventions ("Think Globally, Program Locally").
3. Apply the 5-level Code Inspection Checklist (Classes Overall, Attributes, Constructors, Method Headers, Method Bodies — Slides 42–46) to list 5 concrete inspection defects found in the original snippet, and explain why Code Inspection complements Unit Testing here (citing Slide 38).`,
    contextVi: "Bài tập thực chiến toàn diện Chương 8: bắt trọn 5 mùi hôi mã nguồn (Divergent Change, Feature Envy, Primitive Obsession, Data Clumps / Long Parameter List, Long Method), viết lại code Java sạch và thực hành thanh tra mã 5 tầng.",
    rubric: [
      "Nhận diện đúng và chỉ rõ vị trí 5 Code Smells: Primitive Obsession (`String[] custAddr`), Data Clumps / Long Parameter List (`d1,m1,y1,d2,m2,y2`), Feature Envy (tính discount toàn gọi getter của `Patient`), Divergent Change (tính phí + xuất HTML + ghi SQL trong 1 class), Long Method (`handleAll`).",
      "Refactor sạch sang các lớp có trách nhiệm đơn nhất (`Address`, `DateRange`, `Patient.calculateDiscount()`, `InvoiceHtmlFormatter`, `InvoiceRepository`) với thuộc tính `private` (`_total`, `_customerAddress`).",
      "Áp dụng đúng 5 tầng Checklist (C, A, CO, MH, MB) chỉ ra thiếu Javadoc/SDD ref, biến `protected`/`public` thiếu khởi tạo & invariant, thiếu constructor, thiếu pre/post-conditions.",
      "Giải thích rõ vì sao Testing đơn thuần không bắt được Code Smells/vi phạm chuẩn đóng gói và trích dẫn đúng tương quan bổ trợ trên Slide 38."
    ],
    solutionHtml: `
      <h4>1. Nhận diện 5 Code Smells Kinh điển (Slides 27–35)</h4>
      <ol>
        <li><strong>Primitive Obsession (Slides 33–35):</strong> Lưu địa chỉ bằng mảng nguyên thủy <code>String[] custAddr = new String[4]</code> với chỉ số cứng <code>[0], [2]</code> thay vì tạo lớp miền <code>Address</code>.</li>
        <li><strong>Data Clumps &amp; Long Parameter List (Slides 29, 32):</strong> Chùm 6 tham số ngày tháng rời rạc <code>(int d1, int m1, int y1, int d2, int m2, int y2)</code> đi dính liền nhau &rarr; cần gom bằng <em>Introduce Parameter Object</em> (<code>DateRange</code>).</li>
        <li><strong>Feature Envy (Slide 31):</strong> Khối tính <code>disc</code> trong <code>InvoiceProcessor</code> chỉ gọi liên tiếp 4 hàm dữ liệu của đối tượng <code>Patient</code> (<code>getVisits, getInsuranceTier, getBaseRate, getLoyaltyBonus</code>) mà không dùng dữ liệu nào của hóa đơn &rarr; cần <em>Move Method</em> sang lớp <code>Patient</code>!</li>
        <li><strong>Divergent Change (Slide 30):</strong> Lớp <code>InvoiceProcessor</code> bị sửa vì 3 lý do hoàn toàn khác nhau: đổi chính sách chiết khấu bệnh nhân, đổi mẫu giao diện HTML email, và đổi câu lệnh/CSDL SQL (vi phạm nghiêm trọng SRP).</li>
        <li><strong>Long Method (Slides 27–28):</strong> Hàm <code>handleAll(...)</code> ôm đồm nhiều đoạn xử lý phải gắn comment <code>// 1., // 2., // 3.</code> để giải thích &rarr; cần <em>Extract Method</em> đặt tên theo <em>"what"</em>.</li>
      </ol>
      <h4>2. Mã nguồn Java Sau khi Refactor Chuẩn Chương 8</h4>
      <pre><code>public final class Address {
    private final String _street;
    private final String _ward;
    private final String _city;
    private final String _zipCode;

    public Address(String street, String ward, String city, String zipCode) {
        _street = street; _ward = ward; _city = city; _zipCode = zipCode;
    }
    public String formatShort() { return _street + ", " + _city; }
}

public final class DateRange {
    private final LocalDate _startDate;
    private final LocalDate _endDate;
    public DateRange(LocalDate startDate, LocalDate endDate) {
        if (endDate.isBefore(startDate)) throw new IllegalArgumentException("end < start");
        _startDate = startDate; _endDate = endDate;
    }
}

// Trong class Patient (Dream home cho logic chiết khấu - xóa bỏ Feature Envy):
// public double calculateDiscount() { ... }

// Tách riêng trách nhiệm theo SRP (xóa bỏ Divergent Change):
public class InvoiceService {
    private final InvoiceRepository _repository;
    private final ReceiptFormatter _formatter;

    public InvoiceService(InvoiceRepository repository, ReceiptFormatter formatter) {
        _repository = repository;
        _formatter = formatter;
    }

    /**
     * Generates and persists a patient invoice for a billing period.
     * @param patient   Non-null registered patient (Precondition)
     * @param period    Valid billing date range
     * @param baseTotal Positive base fee (Invariant: baseTotal >= 0)
     */
    public String createInvoice(Patient patient, DateRange period, double baseTotal) {
        double finalAmount = Math.max(0.0, baseTotal - patient.calculateDiscount());
        _repository.save(patient, period, finalAmount); // dùng PreparedStatement chống SQLi
        return _formatter.toHtml(patient.getAddress(), finalAmount);
    }
}</code></pre>
      <h4>3. Kết quả Thanh tra theo Checklist 5 Tầng (Slides 38 &amp; 42–46)</h4>
      <ul>
        <li><strong>Tầng 1 — Classes Overall (C3, C4, C6):</strong> Thiếu hoàn toàn header Javadoc mô tả mục đích lớp và thiếu tham chiếu tới mục thiết kế SDD/SRS tương ứng.</li>
        <li><strong>Tầng 2 — Attributes (A4, A5, A7):</strong> Vi phạm nghiêm trọng nguyên tắc <em>"Think Globally, Program Locally"</em> khi để <code>protected String[] custAddr</code> và <code>public double total</code> thay vì <code>private</code> có tiền tố <code>_</code>; thiếu chú thích bất biến định lượng (VD <code>_total &ge; 0</code>) và mảng chứa 4 phần tử <code>null</code> chưa khởi tạo an toàn.</li>
        <li><strong>Tầng 3 — Constructors (CO1, CO3):</strong> Không có constructor khởi tạo hợp lệ các thuộc tính của đối tượng trước khi hàm <code>handleAll</code> đọc <code>custAddr[0]</code>.</li>
        <li><strong>Tầng 4 — Method Headers (MH1, MH8, MH9, MH11):</strong> Tên hàm <code>handleAll</code> quá mơ hồ; kiểu tham số chưa được giới hạn chặt (dùng 6 số <code>int</code> dễ truyền ngày âm như tháng 15); không khai báo preconditions/postconditions.</li>
        <li><strong>Tầng 5 — Method Bodies (MB9):</strong> Không kiểm tra tham số bất hợp lệ (<code>p == null</code> gây <code>NullPointerException</code>), thiếu nhánh xử lý <code>else</code> cho các bậc bảo hiểm khác, và nối chuỗi SQL trực tiếp gây lỗi bảo mật.</li>
        <li><strong>Tại sao Inspection bổ trợ Testing (Slide 38)?</strong> Ngay cả khi viết Unit Test chạy qua <code>handleAll</code> báo Pass, Unit Test vẫn <strong>không bao giờ phát hiện được Code Smells hay việc đặt biến <code>public/protected</code> sai chuẩn</strong>; hơn nữa theo Slide 38, Inspection phát hiện lỗi biến chưa khởi tạo (4 vs 1), sai điều kiện nhánh (13 vs 2) và thiếu nhánh điều kiện (10 vs 4) hiệu quả gấp nhiều lần Testing!</li>
      </ul>
    `
  },
  {
    id: "se-cs-10",
    chapter: "ch9",
    lo: "CO3001",
    timeMinutes: 20,
    title: "Case 10: Black-Box (EP & BVA) and White-Box (Statement, Branch, Path) Test Design",
    slideRef: "Chapter 9 • Slides 21–24",
    promptEn: `Consider a university tuition-scholarship calculator method:
Specification:
- Input gpa must be in the range [0.0, 4.0] (rounded to 1 decimal place for BVA step = 0.1) and credits must be an integer in [12, 24]. Inputs outside these valid ranges return -1 (Invalid input).
- Implementation under test:

public int computeScholarship(double gpa, int credits) {
    if (gpa < 0.0 || gpa > 4.0 || credits < 12 || credits > 24) {
        return -1;                       // Statement S1
    }
    int award = 0;                       // Statement S2
    if (gpa >= 3.6) {                    // Decision D2
        award = 500;                     // Statement S3
    }
    if (credits >= 18 && gpa >= 3.2) {   // Decision D3
        award += 200;                    // Statement S4
    }
    return award;                        // Statement S5
}

1. Apply Black-Box Equivalence Partitioning (EP) to identify all valid and invalid partitions for gpa and credits, and apply Boundary Value Analysis (BVA) to design boundary test values around [0.0, 4.0] and [12, 24].
2. Design the MINIMUM White-Box test suites (specifying exact inputs and expected outputs) required to achieve:
   (a) 100% Statement Coverage;
   (b) 100% Branch (Decision) Coverage;
   (c) 100% Path Coverage across all feasible execution paths of computeScholarship.`,
    contextVi: "Bài tập kỹ thuật kiểm thử trọng tâm nhất của Chương 9: kết hợp cả EP/BVA hộp đen lẫn tính toán độ phủ Statement / Branch / Path hộp trắng (có bẫy đường đi bất khả thi — infeasible path!).",
    rubric: [
      "Chia đúng các phân vùng tương đương EP (Valid & Invalid) cho cả `gpa` (4 vùng: <0, [0..3.1], [3.2..3.5], [3.6..4.0], >4.0) và `credits` (<12, [12..17], [18..24], >24).",
      "Liệt kê đầy đủ các giá trị biên BVA: gpa {-0.1, 0.0, 0.1, 3.1, 3.2, 3.5, 3.6, 3.9, 4.0, 4.1} và credits {11, 12, 13, 17, 18, 23, 24, 25}.",
      "Thiết kế đúng bộ test tối thiểu cho 100% Statement Coverage (2 test cases: 1 ca vào nhánh return -1 và 1 ca đi qua cả S3 lẫn S4).",
      "Thiết kế đúng bộ test tối thiểu cho 100% Branch Coverage (3 test cases) và 100% Feasible Path Coverage (5 test cases — phát hiện chuẩn xác tổ hợp D1=False, D2=True, D3=True/False và chứng minh đủ mọi đường khả thi)."
    ],
    solutionHtml: `
      <h4>1. Kiểm thử Hộp Đen: Equivalence Partitioning &amp; Boundary Value Analysis (Slide 23)</h4>
      <ul>
        <li><strong>Phân vùng tương đương cho <code>gpa</code>:</strong>
          <ul>
            <li><em>Invalid partitions:</em> <code>EP_G_Inv1: gpa &lt; 0.0</code>; <code>EP_G_Inv2: gpa &gt; 4.0</code>.</li>
            <li><em>Valid functional partitions:</em> <code>EP_G_V1: 0.0 &le; gpa &le; 3.1</code> (không thưởng); <code>EP_G_V2: 3.2 &le; gpa &le; 3.5</code> (đủ điều kiện thưởng tín chỉ); <code>EP_G_V3: 3.6 &le; gpa &le; 4.0</code> (đạt thưởng GPA cao + đủ điều kiện thưởng tín chỉ).</li>
          </ul>
        </li>
        <li><strong>Phân vùng tương đương cho <code>credits</code>:</strong>
          <ul>
            <li><em>Invalid partitions:</em> <code>EP_C_Inv1: credits &lt; 12</code>; <code>EP_C_Inv2: credits &gt; 24</code>.</li>
            <li><em>Valid functional partitions:</em> <code>EP_C_V1: 12 &le; credits &le; 17</code>; <code>EP_C_V2: 18 &le; credits &le; 24</code>.</li>
          </ul>
        </li>
        <li><strong>Bộ giá trị biên BVA:</strong>
          <ul>
            <li>Biên miền hợp lệ <code>gpa</code> (bước 0.1) khi giữ <code>credits = 18</code>: <code>-0.1</code> (Invalid), <code>0.0</code>, <code>0.1</code>, <code>3.9</code>, <code>4.0</code>, <code>4.1</code> (Invalid); kèm biên ngưỡng thưởng: <code>3.1, 3.2</code> và <code>3.5, 3.6</code>.</li>
            <li>Biên miền hợp lệ <code>credits</code> khi giữ <code>gpa = 3.5</code>: <code>11</code> (Invalid), <code>12</code>, <code>13</code>, <code>23</code>, <code>24</code>, <code>25</code> (Invalid); kèm biên ngưỡng thưởng: <code>17, 18</code>.</li>
          </ul>
        </li>
      </ul>
      <h4>2. Kiểm thử Hộp Trắng: Statement, Branch &amp; Path Coverage (Slide 24)</h4>
      <p>Gọi <code>D1</code> là điều kiện kiểm tra đầu vào bất hợp lệ ở dòng đầu tiên, <code>D2</code> là <code>(gpa &ge; 3.6)</code>, và <code>D3</code> là <code>(credits &ge; 18 &amp;&amp; gpa &ge; 3.2)</code>:</p>
      <ul>
        <li><strong>(a) 100% Statement Coverage — Tối thiểu 2 Test Cases</strong> (vì <code>S1</code> kết thúc sớm bằng <code>return -1</code> nên không thể gộp chung vào 1 ca duy nhất với <code>S2..S5</code>):
          <ol>
            <li><code>TC1: (gpa = -0.5, credits = 15) &rarr; Expected = -1</code> (Phủ <code>D1=True, S1</code>).</li>
            <li><code>TC2: (gpa = 3.8, credits = 20) &rarr; Expected = 700</code> (Phủ <code>D1=False, S2, D2=True, S3, D3=True, S4, S5</code> — chạy qua 100% các câu lệnh!).</li>
          </ol>
        </li>
        <li><strong>(b) 100% Branch (Decision) Coverage — Tối thiểu 3 Test Cases</strong> (bộ 2 ca ở trên mới phủ nhánh <code>True</code> của <code>D2</code> và <code>D3</code>, chưa phủ nhánh <code>False</code> của <code>D2</code> và <code>D3</code>!):
          <ul>
            <li>Giữ <code>TC1 (-0.5, 15) &rarr; -1</code> (<code>D1=True</code>) và <code>TC2 (3.8, 20) &rarr; 700</code> (<code>D1=False, D2=True, D3=True</code>).</li>
            <li>Thêm <code>TC3: (gpa = 2.5, credits = 15) &rarr; Expected = 0</code> (Phủ <code>D1=False, D2=False, D3=False</code>). Đủ 100% nhánh True/False của cả <code>D1, D2, D3</code>!</li>
          </ul>
        </li>
        <li><strong>(c) 100% Path Coverage — Tối thiểu 5 Test Cases</strong> (xét mọi tổ hợp đường đi từ đầu đến cuối hàm):
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Path ID</th><th>Nhánh Quyết định (D1, D2, D3)</th><th>Test Input (gpa, credits)</th><th>Expected Output</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>P1</strong></td><td><code>D1 = True</code> (thoát tại S1)</td><td><code>(-0.5, 15)</code></td><td><code>-1</code></td></tr>
                <tr><td><strong>P2</strong></td><td><code>D1 = False, D2 = True, D3 = True</code></td><td><code>(3.8, 20)</code></td><td><code>700</code></td></tr>
                <tr><td><strong>P3</strong></td><td><code>D1 = False, D2 = True, D3 = False</code> (do <code>credits &lt; 18</code>)</td><td><code>(3.8, 15)</code></td><td><code>500</code></td></tr>
                <tr><td><strong>P4</strong></td><td><code>D1 = False, D2 = False, D3 = True</code> (<code>3.2 &le; gpa &lt; 3.6</code> &amp; <code>credits &ge; 18</code>)</td><td><code>(3.4, 20)</code></td><td><code>200</code></td></tr>
                <tr><td><strong>P5</strong></td><td><code>D1 = False, D2 = False, D3 = False</code></td><td><code>(2.5, 15)</code></td><td><code>0</code></td></tr>
              </tbody>
            </table>
          </div>
        </li>
      </ul>
    `
  },
  {
    id: "se-cs-11",
    chapter: "ch9",
    lo: "CO3001",
    timeMinutes: 15,
    title: "Case 11: Comprehensive Test Plan & Use-Case Testing — ATM Terminal System",
    slideRef: "Chapter 9 • Slides 50–59",
    promptEn: `A bank is preparing to test a new ATM Terminal software release supporting Card Insertion, 4-digit PIN Authentication (max 3 attempts before card confiscation), Balance Inquiry, and Cash Withdrawal (Screen 1: Welcome/Idle -> Screen 2: PIN Entry -> Screen 5: Select Transaction -> Screen 8: Amount Entry -> Screen 11: Dispense Cash & Receipt).
1. Following Slide 53, outline the 6 mandatory structural sections of the project's Test Plan, and build a concrete 4-row Test Plan Strategy Table (matching Slide 57) covering Unit Test, System / Use-Case Test, Usability Test, and Performance Test (specifying Description, Minimum Number of Tests, Test Types, Test Data, and Test Metrics).
2. Write two detailed Use-Case Test Cases following the exact tabular format of Slide 51:
   - SUC-04: Cash withdrawal succeeding after 1 wrong PIN attempt
   - FUC-02: Card retained after 3 consecutive wrong PIN attempts
3. Outline how the bank should conduct the 6-stage User Acceptance Testing (UAT) process before live cut-over (Slides 58–59).`,
    contextVi: "Bài tập bám sát 100% Case Study thực tế trên lớp của thầy Anh & thầy Thơ ở cuối Chương 9 (Slides 51–59: ATM Terminal Software Testing & UAT).",
    rubric: [
      "Nêu đủ 6 thành phần cấu trúc của Test Plan theo Slide 53 (Test object, Test objectives, Customized process, Methods & techniques, Infrastructure, Success/failure criteria).",
      "Lập bảng chiến lược Test Plan ATM đủ 4 hàng (Unit, System/Use-case, Usability, Performance) khớp chính xác Test types, Test data và Test metrics trên Slide 57.",
      "Viết 2 ca kiểm thử Use-Case (SUC-04 và FUC-02) chi tiết từng bước màn hình (hiển thị dấu sao `- - - *`, chuyển màn hình, dữ liệu PIN cụ thể, Expected Outputs) chuẩn mẫu Slide 51.",
      "Trình bày đúng 6 bước UAT (Slide 59) với đặc trưng Black-box và kịch bản thực tế có khách hàng tham gia."
    ],
    solutionHtml: `
      <h4>1. Cấu trúc 6 Mục của Test Plan &amp; Bảng Chiến lược Kiểm thử ATM (Slides 53 &amp; 57)</h4>
      <p><strong>6 mục cốt lõi cần khai báo trong Test Plan (Slide 53):</strong> (1) <em>Test object</em> (15 màn hình UI ATM, module đầu đọc thẻ, khay tiền, cổng kết nối Core Banking); (2) <em>Test objectives</em>; (3) <em>Customized testing process</em>; (4) <em>Testing methods &amp; techniques</em>; (5) <em>Required infrastructure</em> (máy ảo giả lập phần cứng ATM chạy Windows 10 + Core Banking sandbox); (6) <em>Success/failure criteria</em> (100% ca rút tiền/khóa thẻ critical pass, branch coverage &ge; 90%, p95 giao dịch &lt; 3s).</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Type of Tests</th><th>Description</th><th>Number of Tests</th><th>Test Types</th><th>Test Data</th><th>Test Metric</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Unit test</strong></td>
              <td>Kiểm thử từng màn hình và hàm kiểm tra số dư/mệnh giá tiền hiển thị đúng đặc tả.</td>
              <td>&ge; 15 assertions (<code>S1–S15</code>)</td>
              <td>White-box &amp; Black-box</td>
              <td>Mã PIN, số tiền rút, số dư tài khoản</td>
              <td>Line coverage, Branch coverage, Path coverage</td>
            </tr>
            <tr>
              <td><strong>System test / Use-case test</strong></td>
              <td>Kiểm thử đầu-cuối các kịch bản giao dịch ATM thành công và thất bại xuyên nhiều components.</td>
              <td>&ge; 25 test cases</td>
              <td>Black-box</td>
              <td>Thẻ hợp lệ/hết hạn, PIN đúng/sai, số tiền rút</td>
              <td>Requirement coverage (100% use cases)</td>
            </tr>
            <tr>
              <td><strong>Usability test</strong></td>
              <td>Đánh giá trải nghiệm người dùng thật trên giao diện cảm ứng ATM ở cả luồng thành công và báo lỗi.</td>
              <td>&ge; 2 kịch bản người dùng</td>
              <td>Black-box</td>
              <td>Tác vụ rút tiền &amp; xử lý nhập sai PIN</td>
              <td>Usability score, thời gian thao tác &amp; tỷ lệ bấm nhầm</td>
            </tr>
            <tr>
              <td><strong>Performance test</strong></td>
              <td>Mô phỏng xử lý giao dịch đồng thời cường độ cao kết nối về máy chủ Core Banking.</td>
              <td>2 bài test tải (100 txns &amp; 1,000 txns)</td>
              <td>Black-box</td>
              <td>Số lượng giao dịch đồng thời, số tiền rút</td>
              <td>Transaction time, Delayed time, TPS</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h4>2. Đặc tả Chi tiết 2 Ca Kiểm thử Use-Case (Theo chuẩn Slide 51)</h4>
      <div class="grid-2">
        <div class="info-card">
          <h5>Test Case: <code>SUC-04</code> (Rút tiền sau 1 lần gõ sai PIN)</h5>
          <ul>
            <li><strong>Pre-conditions:</strong> Thẻ hợp lệ đã đút vào máy; PIN đúng là <code>1357</code>; số dư TK = <code>5,000,000đ</code>; Screen 2 đang mở.</li>
            <li><strong>Inputs:</strong> Lần 1 nhập <code>1359</code>; Lần 2 nhập <code>1357</code>; Số tiền rút: <code>1,000,000đ</code>.</li>
            <li><strong>Actions:</strong><br>
              1. Screen 2 hiện <code>- - - -</code> &rarr; Khách gõ 4 số <code>1359</code> (hiện <code>* * * *</code>) + bấm Enter.<br>
              2. Hệ thống báo sai PIN (còn 2 lần thử) và reset Screen 2 về <code>- - - -</code>.<br>
              3. Khách gõ từng số <code>1</code> (<code>- - - *</code>) &rarr; <code>3</code> (<code>- - * *</code>) &rarr; <code>5</code> (<code>- * * *</code>) &rarr; <code>7</code> (<code>* * * *</code>) + Enter.<br>
              4. Chuyển sang Screen 5 (Select Transaction) &rarr; Chọn <em>Withdraw</em> &rarr; Screen 8 nhập <code>1,000,000</code> + Enter.</li>
            <li><strong>Expected Outputs:</strong> Bộ đếm sai PIN reset về 0; Screen 11 nhả thẻ trước, nhả đúng <code>1,000,000đ</code>, trừ số dư còn <code>4,000,000đ</code> và in biên lai.</li>
          </ul>
        </div>
        <div class="info-card">
          <h5>Test Case: <code>FUC-02</code> (Nuốt thẻ sau 3 lần sai PIN)</h5>
          <ul>
            <li><strong>Pre-conditions:</strong> Thẻ hợp lệ đang trong máy; PIN đúng là <code>1357</code>; số lần sai hiện tại = <code>0</code>; Screen 2 đang hiển thị.</li>
            <li><strong>Inputs:</strong> Nhập 3 mã PIN sai liên tiếp: <code>0000</code>, <code>1111</code>, <code>2222</code>.</li>
            <li><strong>Actions:</strong><br>
              1. Gõ <code>0000</code> + Enter &rarr; Báo lỗi lần 1, quay lại Screen 2 (<code>- - - -</code>).<br>
              2. Gõ <code>1111</code> + Enter &rarr; Báo cảnh báo lần 2 (còn 1 lần cuối), quay lại Screen 2.<br>
              3. Gõ <code>2222</code> + Enter ở lần thử thứ 3.</li>
            <li><strong>Expected Outputs:</strong> Cơ cấu đọc thẻ giữ thẻ vào khay thu hồi (không nhả thẻ ra); khóa trạng thái thẻ trên Core Banking; màn hình hiển thị thông báo liên hệ quầy giao dịch và sau 5 giây quay về Screen 1 (Idle).</li>
          </ul>
        </div>
      </div>
      <h4>3. Quy trình 6 Bước Kiểm thử Nghiệm thu UAT (Slides 58–59)</h4>
      <p>Ngân hàng thực hiện kiểm thử <strong>Black-box</strong> với đại diện nhân viên vận hành ATM và khách hàng thật qua 6 bước: (1) <strong>Define acceptance criteria</strong> (chốt ngưỡng chấp nhận hợp đồng) &rarr; (2) <strong>Plan acceptance testing</strong> (lịch trình, cây ATM thật tại phòng lab ngân hàng) &rarr; (3) <strong>Derive acceptance tests</strong> (xây dựng bộ kịch bản giao dịch phổ biến và khó nhất ngoài đời thực) &rarr; (4) <strong>Run acceptance tests</strong> &rarr; (5) <strong>Negotiate test results</strong> (đàm phán phương án khắc phục nếu còn lỗi giao diện nhỏ) &rarr; (6) <strong>Reject / accept system</strong> để chính thức <em>cut-over to live operations</em>.</p>
    `
  },
  {
    id: "se-cs-12",
    chapter: "ch10",
    lo: "CO3001",
    timeMinutes: 20,
    title: "Case 12: Scrum in Action — Planning Poker, Sprint Backlog (1–16h) & Burndown Diagnosis",
    slideRef: "Chapter 10 • Slides 15–33",
    promptEn: `A 7-person cross-functional Scrum Team is building a Hotel Booking platform.
Part A (Planning Poker — Slide 31):
In backlog refinement, the team estimates User Story US-14: "As a vacation planner, I want to filter hotels by interactive map polygon and live room availability so that I only browse stays inside my preferred neighborhood."
Using cards {0, 1, 2, 3, 5, 8, 13, 21}, the 5 developers/testers reveal: An = 3, Binh = 8, Chi = 8, Dung = 5, Em = 21.
1. Explain the relative effort meaning of these numbers (comparing a 3 vs. a 21), critique the suggestion to simply write down the average 9.0, and walk through the exact moderator protocol to reach consensus.

Part B (Sprint Planning Task Breakdown — Slide 21):
Suppose US-14 reaches consensus at 8 Story Points and is selected into Sprint 4. Decompose US-14 into concrete Sprint Backlog engineering tasks obeying the Slide 21 hour-estimation rule (1–16 hours per task), and state who performs this estimation.

Part C (Burndown Chart Analysis & Scrum Ceremonies — Slides 17–24, 32):
In a 5-day mini-sprint, remaining task hours across 4 tasks evolve as follows:
- Monday start: 10 + 14 + 8 + 12 = 44 hours
- Tuesday end: 6 + 12 + 8 + 10 = 36 hours
- Wednesday end: 2 + 16 + 14 + 8 = 40 hours (mid-sprint marketing VP also tried to force 2 new features directly onto a developer!)
- Thursday end: 0 + 8 + 6 + 4 = 18 hours
- Friday end: 0 + 0 + 2 + 0 = 2 hours
1. Interpret the Wednesday upward spike (36h -> 40h) and Friday's 2h remainder.
2. Explain how the Scrum Master and Product Owner must handle the Marketing VP's mid-sprint interruption, and distinguish what happens in Friday's Sprint Review vs. Sprint Retrospective.`,
    contextVi: "Bài tập tổng kết toàn bộ tinh hoa thực hành Scrum Chương 10: Planning Poker Fibonacci (Slide 31), phân rã Sprint Backlog 1–16h (Slide 21), đọc hiểu đường cong Burndown Chart bật ngược (Slide 32) và xử lý tình huống đúng vai trò PO / SM / Ceremonies.",
    rubric: [
      "Giải thích đúng tỷ lệ độ khó tương đối của Planning Poker (21 gấp ~7 lần 3), bác bỏ phép lấy trung bình cộng (9 không thuộc bộ bài và triệt tiêu trao đổi tri thức) và nêu đúng quy trình người thấp nhất (An=3) + cao nhất (Em=21) giải thích lý do để đạt đồng thuận.",
      "Phân rã US-14 thành 5–6 tasks kỹ thuật (UI, API/Middle tier, DB geospatial query, Unit/Integration test, Performance test) do cả Team cùng ước lượng, mỗi task nằm gọn trong khoảng 1–16 giờ.",
      "Đọc đúng nguyên nhân đường Burndown tăng từ 36h lên 40h ngày thứ Tư (phát hiện độ phức tạp ẩn ở task 2 & 3 nên cập nhật trung thực giờ còn lại) và ý nghĩa 2h còn sót cuối thứ Sáu.",
      "Xử lý chuẩn vai trò Scrum: SM bảo vệ team khỏi can thiệp giữa Sprint; PO quản lý/xếp ưu tiên yêu cầu của VP vào Product Backlog cho Sprint sau; phân biệt rõ Sprint Review (demo sản phẩm, no slides, 2h prep) và Sprint Retrospective (Start/Stop/Continue doing)."
    ],
    solutionHtml: `
      <h4>1. Quy trình Đồng thuận Planning Poker (Part A — Slide 31)</h4>
      <ul>
        <li><strong>Ý nghĩa con số tương đối:</strong> Các lá bài <code>0, 1, 2, 3, 5, 8, 13, 21</code> đo <strong>nỗ lực/độ phức tạp tương đối</strong> (một story điểm <code>21</code> khó gấp khoảng <code>7 lần</code> story điểm <code>3</code>).</li>
        <li><strong>Tại sao CẤM lấy trung bình cộng (<code>9.0</code>)?</strong> Thứ nhất, số <code>9</code> không nằm trong dãy Fibonacci của Planning Poker (dãy Fibonacci cố tình nới rộng khoảng cách ở số lớn để phản ánh độ bất định cao). Thứ hai, lấy trung bình bỏ qua cơ hội quý giá nhất của ước lượng Agile: <strong>phát hiện hiểu lầm hoặc rủi ro ẩn</strong> để cả nhóm đạt sự hiểu biết thống nhất (<em>consistent understanding across the whole team</em> — Slide 29).</li>
        <li><strong>Quy trình chuẩn của Moderator (Slide 31):</strong> Yêu cầu <strong>An (thấp nhất = 3)</strong> và <strong>Em (cao nhất = 21)</strong> trình bày lý do:
          <ul>
            <li><em>An (3):</em> Nghĩ chỉ cần gọi sẵn component bản đồ Google Maps có sẵn.</li>
            <li><em>Em (21):</em> Cảnh báo truy vấn kiểm tra phòng trống thời gian thực kết hợp đa giác tọa độ (geospatial polygon) trên 50,000 khách sạn rất dễ nghẽn DB nếu chưa có spatial index.</li>
          </ul>
          Sau khi Product Owner làm rõ giới hạn tối đa 200 khách sạn trong khung nhìn bản đồ và DBA xác nhận PostGIS hỗ trợ sẵn hàm <code>ST_Contains</code>, cả nhóm rút bài vòng 2 và đạt <strong>đồng thuận (consensus)</strong> ở mức <strong><code>8 điểm</code></strong>.
        </li>
      </ul>
      <h4>2. Phân rã sang Sprint Backlog Tasks (Part B — Quy tắc 1–16 Giờ, Slide 21)</h4>
      <p>Trong buổi <strong>Sprint Planning</strong>, <strong>toàn bộ Scrum Team phối hợp cùng ước lượng</strong> (tuyệt đối không phải Scrum Master tự chia một mình!), tách <code>US-14</code> thành các tác vụ kỹ thuật từ <strong>1 đến 16 giờ</strong>:</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Task ID</th><th>Mô tả Tác vụ Kỹ thuật trong Sprint Backlog</th><th>Ước lượng (1–16h)</th></tr>
          </thead>
          <tbody>
            <tr><td><code>T-14.1</code></td><td>Tạo chỉ mục không gian (PostGIS spatial index) &amp; tối ưu truy vấn lọc phòng trống theo đa giác</td><td><strong>8 hours</strong></td></tr>
            <tr><td><code>T-14.2</code></td><td>Hiện thực REST API ở middle tier kết hợp bộ lọc tọa độ và bộ lọc ngày nhận/trả phòng</td><td><strong>10 hours</strong></td></tr>
            <tr><td><code>T-14.3</code></td><td>Code giao diện vẽ khung đa giác trên bản đồ và cập nhật danh sách khách sạn động</td><td><strong>12 hours</strong></td></tr>
            <tr><td><code>T-14.4</code></td><td>Viết bộ kiểm thử tự động (test fixtures, JUnit &amp; integration tests cho biên đa giác rỗng/chéo)</td><td><strong>6 hours</strong></td></tr>
            <tr><td><code>T-14.5</code></td><td>Cập nhật và chạy kiểm thử hiệu năng (performance tests) cho truy vấn bản đồ</td><td><strong>4 hours</strong></td></tr>
          </tbody>
        </table>
      </div>
      <h4>3. Đọc Biểu đồ Burndown Chart &amp; Xử lý Chuẩn Khung Scrum (Part C — Slides 17–24, 32)</h4>
      <ul>
        <li><strong>Giải mã Burndown Chart:</strong>
          <ul>
            <li><em>Đỉnh nhô lên ngày thứ Tư (<code>36h &rarr; 40h</code>):</em> Trong khi làm Task 2 (<code>12h &rarr; 16h</code>) và Task 3 (<code>8h &rarr; 14h</code>), nhóm phát hiện độ phức tạp thực tế lớn hơn dự tính ban đầu và cập nhật lại số giờ <strong>còn lại (remaining effort)</strong> một cách minh bạch.</li>
            <li><em>Cuối thứ Sáu còn dư <code>2 hours</code> ở Task 3:</em> Tác vụ thứ 3 chưa hoàn tất 100% tiêu chí Definition of Done. Product Owner chỉ nghiệm thu các stories đã hoàn chỉnh trọn vẹn; phần việc chưa xong không được ép phát hành ẩu mà được đưa trở lại Product Backlog để PO xem xét ưu tiên cho Sprint kế tiếp.</li>
          </ul>
        </li>
        <li><strong>Ứng xử trước sự can thiệp giữa Sprint của Phó giám đốc Marketing:</strong>
          <ul>
            <li><strong>Scrum Master (Slide 18):</strong> Thực hiện đúng trách nhiệm <em>"Shield the team from external interferences"</em> — ngăn chặn việc ép trực tiếp dev nhận thêm việc làm vỡ cam kết Sprint hiện tại.</li>
            <li><strong>Product Owner (Slide 17):</strong> Là đầu mối duy nhất tiếp nhận đề xuất của VP Marketing, đánh giá ROI/giá trị thị trường và xếp thứ tự ưu tiên 2 tính năng mới đó vào <strong>Product Backlog</strong> cho các Sprint tiếp theo.</li>
          </ul>
        </li>
        <li><strong>Thứ Sáu: Sprint Review vs. Sprint Retrospective (Slides 23–24):</strong>
          <ul>
            <li><strong>Sprint Review (SẢN PHẨM):</strong> Mở cửa mời PO, VP Marketing và các stakeholders (<em>Invite the world</em>); cả nhóm demo trực tiếp phần mềm chạy thật (<strong>không dùng slides, chuẩn bị tối đa 2 giờ</strong>); PO quyết định accept/reject từng User Story.</li>
            <li><strong>Sprint Retrospective (QUY TRÌNH — 15–30 phút ngay sau Review):</strong> Họp nội bộ do Scrum Master điều phối để rút kinh nghiệm về lý do ước lượng hụt ở Task 2 &amp; 3 ngày thứ Tư, chốt hành động cụ thể theo 3 cột: <strong>Start doing</strong> (chạy spike kỹ thuật ngắn cho API bản đồ lạ), <strong>Stop doing</strong> (nhận lời sửa lặt vặt ngoài luồng), và <strong>Continue doing</strong> (cập nhật Burndown trung thực mỗi ngày).</li>
          </ul>
        </li>
      </ul>
    `
  }
];
