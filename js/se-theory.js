window.SE_THEORY = [
  {
    id: "ch1",
    number: "Chapter 1",
    title: "Introduction & SE Ethics",
    titleVi: "Tổng quan Công nghệ Phần mềm, Đạo đức & Phát triển Bền vững",
    slidesCount: 26,
    loTags: ["CO3001", "L.O.1"],
    summary: "Bản chất phần mềm chuyên nghiệp (Bespoke vs Market-driven, Complex vs Complicated), chi phí bảo trì, Định luật 1 của CNPM, 10 hoạt động cốt lõi theo SWEBOK, sự đa dạng phần mềm, 8 nguyên tắc đạo đức ACM/IEEE và 8 nguyên lý Green Software Engineering.",
    sections: [
      {
        id: "se-ch1-s1",
        title: "1.1. Professional Software Development & Specification Ownership",
        slideRef: "Chapter 1 • Slides 3–13",
        content: `
          <p><strong>Định nghĩa Phần mềm &amp; Công nghệ Phần mềm (Ian Sommerville):</strong></p>
          <ul>
            <li><strong>Software</strong> = <code>Computer program(s) + associated documentation</code> (không chỉ có mã nguồn mà bao gồm toàn bộ tài liệu thiết kế, cấu hình, hướng dẫn vận hành đi kèm).</li>
            <li><strong>Software Engineering (SE):</strong> Một ngành kỹ thuật (<em>engineering discipline</em>) quan tâm đến <strong>tất cả các khía cạnh của sản xuất phần mềm (all aspects of software production)</strong> từ đặc tả ban đầu đến bảo trì vận hành — áp dụng lý thuyết và phương pháp phù hợp trong ràng buộc về tổ chức và tài chính.</li>
          </ul>
          <div class="grid-2">
            <div class="info-card">
              <h5>Complex &ne; Complicated (Slide 4)</h5>
              <p><strong>Complex:</strong> Cấu thành từ nhiều thành phần đơn giản nhưng có mối liên hệ chằng chịt với nhau (<em>composed of many simple parts related to one another</em>).<br>
              <strong>Complicated:</strong> Khó hiểu hoặc chưa được giải thích rõ (<em>not well understood, or explained</em>). Phần mềm bản chất là <strong>Complex</strong>!</p>
            </div>
            <div class="info-card">
              <h5>Software Costs &amp; Failures (Slides 9–11)</h5>
              <p>Chi phí phần mềm thường chiếm phần lớn tổng chi phí hệ thống máy tính, và <strong>chi phí bảo trì lớn hơn chi phí phát triển mới (<code>Costs to maintain &gt; Costs to develop</code>)</strong>.<br>
              <em>Bài học thất bại:</em> Máy bay quân sự <strong>Airbus A400M Atlas</strong> rơi năm 2015 (4 người thiệt mạng do lỗi cấu hình phần mềm động cơ); Lỗ hổng bảo mật sàn <strong>Bitcoin (8/2016)</strong> gây thiệt hại <strong>72 triệu USD</strong>.</p>
            </div>
          </div>
          <h4>Phân loại Sản phẩm Phần mềm &amp; Quyền kiểm soát Đặc tả (Slides 3, 5, 7):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Loại sản phẩm</th><th>Đối tượng phục vụ &amp; Ví dụ</th><th>Ai sở hữu &amp; kiểm soát Specification?</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Generic products</strong><br>(<em>Market-driven</em>)</td>
                  <td>Hệ thống độc lập bán rộng rãi ra thị trường chung: OS (Windows, macOS), Word Processors, Spreadsheets, CAD, Databases.</td>
                  <td><strong>The software engineering team / Developer organization</strong> (Đội phát triển quyết định sản phẩm làm gì và thay đổi ra sao).</td>
                </tr>
                <tr>
                  <td><strong>Customized products</strong><br>(<em>Bespoke / Commissioned</em>)</td>
                  <td>Đặt hàng riêng cho một khách hàng cụ thể: hệ thống điều khiển thiết bị nhúng, quản lý hồ sơ y tế bệnh viện, điều tiết giao thông.</td>
                  <td><strong>The customer</strong> (Khách hàng mua phần mềm nắm quyền sở hữu đặc tả ban đầu và mọi quyết định thay đổi về sau).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>4 Thuộc tính Chất lượng Thiết yếu &amp; Phân biệt SE với CS / System Engineering (Slides 8, 12, 25):</h4>
          <ul>
            <li><strong>4 thuộc tính cốt lõi của phần mềm tốt (Good Software):</strong> <strong>Maintainability</strong> (dễ tiến hóa theo nhu cầu), <strong>Dependability &amp; Security</strong> (tin cậy, an toàn, bảo mật), <strong>Efficiency / Performance</strong> (không lãng phí CPU/bộ nhớ), và <strong>Acceptability / Usability</strong> (dễ hiểu, dễ dùng, tương thích hệ thống khác).</li>
            <li><strong>SE vs. Computer Science (CS):</strong> CS tập trung vào <em>lý thuyết và nền tảng</em> (theory &amp; fundamentals); SE tập trung vào <em>tính thực tiễn của việc phát triển và bàn giao phần mềm hữu ích</em> (practicalities of developing and delivering useful software).</li>
            <li><strong>SE vs. System Engineering:</strong> System Engineering bao trùm mọi khía cạnh hệ thống dựa trên máy tính (<strong>hardware + software + process engineering</strong>); SE là một phần nằm trong quy trình tổng quát đó.</li>
          </ul>
        `,
        examTrap: "Hai bẫy trắc nghiệm kinh điển ở Chương 1: (1) Đảo khái niệm Complex ('many simple parts related to one another') với Complicated ('not well understood'); (2) Hỏi ai chịu trách nhiệm cho Specification của Generic product -> Phải chọn 'The software engineering team', còn Customized/Bespoke product mới là 'The customer'!"
      },
      {
        id: "se-ch1-s2",
        title: "1.2. First Law of SE, SWEBOK 10 Activities & Software Diversity",
        slideRef: "Chapter 1 • Slides 14–18",
        content: `
          <p>Công nghệ phần mềm đóng vai trò là <strong>cây cầu nối (a bridge)</strong> từ nhu cầu khách hàng (<em>customer needs</em>) đến hiện thực lập trình (<em>programming implementation</em>).</p>
          <blockquote><strong>First Law of Software Engineering (Slide 14):</strong> "Software engineer is willing to learn the problem domain (problem cannot be solved without understanding it first)."</blockquote>
          <h4>10 Hoạt động Nền tảng của CNPM theo chuẩn IEEE SWEBOK v3.0 (Slide 15):</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>Nhóm Kỹ thuật Cốt lõi (1–5)</h5>
              <ol class="compact-list">
                <li><strong>Software Requirements</strong></li>
                <li><strong>Software Design</strong></li>
                <li><strong>Software Construction</strong></li>
                <li><strong>Software Test</strong></li>
                <li><strong>Software Maintenance</strong></li>
              </ol>
            </div>
            <div class="info-card">
              <h5>Nhóm Quản lý, Quy trình &amp; Chất lượng (6–10)</h5>
              <ol class="compact-list" start="6">
                <li><strong>Software Configuration Management</strong></li>
                <li><strong>Software Engineering Management</strong></li>
                <li><strong>Software Engineering Process</strong></li>
                <li><strong>Software Engineering Tools and Methods</strong></li>
                <li><strong>Software Quality</strong></li>
              </ol>
            </div>
          </div>
          <h4>3 Thách thức Chung &amp; Tính Đa dạng của Phần mềm (Slides 16–18):</h4>
          <ul>
            <li><strong>3 vấn đề lớn tác động hầu hết phần mềm hiện đại (General Issues):</strong>
              <ol>
                <li><strong>Heterogeneity (Tính không đồng nhất):</strong> Hệ thống phân tán chạy xuyên mạng trên nhiều loại máy tính và thiết bị di động khác nhau, tích hợp cùng hệ thống cũ (legacy).</li>
                <li><strong>Business and social change:</strong> Kinh tế và công nghệ biến đổi cực nhanh đòi hỏi phần mềm phải thay đổi nhanh và rút ngắn thời gian ra mắt.</li>
                <li><strong>Security and trust:</strong> Phần mềm đan xen vào mọi mặt đời sống nên bắt buộc phải đảm bảo an toàn và đáng tin cậy trước các cuộc tấn công từ xa.</li>
              </ol>
            </li>
            <li><strong>Software Diversity (Slide 17):</strong> Có rất nhiều loại hệ thống (<em>Stand-alone, Transaction-based, Embedded, Batch processing, Entertainment, Modeling &amp; simulation, System of systems</em>) trong các bối cảnh khác nhau (<em>Large companies, SME, Startups, In-house, Outsourcing</em>) &rarr; <strong>KHÔNG tồn tại một bộ kỹ thuật phần mềm vạn năng áp dụng cho tất cả (no universal set of software techniques applicable to all!)</strong>.</li>
            <li><strong>4 Nguyên lý nền tảng vẫn áp dụng chung cho MỌI hệ thống (Slide 18):</strong> (1) Dùng quy trình phát triển được quản lý và thấu hiểu rõ; (2) Chú trọng Dependability và Performance; (3) Hiểu và quản lý đặc tả &amp; yêu cầu; (4) Tận dụng tái sử dụng phần mềm (<em>Reuse software</em>) thay vì viết mới từ đầu.</li>
          </ul>
        `,
        keyTakeaway: "Không có phương pháp hay công cụ vạn năng cho mọi dự án (no silver bullet / no universal techniques), nhưng 4 nguyên lý nền tảng (Managed process, Dependability & Performance, Manage specs/requirements, Software Reuse) thì luôn đúng với mọi hệ thống."
      },
      {
        id: "se-ch1-s3",
        title: "1.3. ACM/IEEE Code of Ethics & Green Software Engineering",
        slideRef: "Chapter 1 • Slides 19–26",
        content: `
          <p><strong>Trách nhiệm đạo đức nghề nghiệp (Slides 19–20):</strong> Hành vi đạo đức không chỉ dừng ở việc <em>tuân thủ pháp luật (more than simply upholding the law)</em> mà còn là tuân theo các chuẩn mực đạo đức đúng đắn đối với 7 thực thể xung quanh người kỹ sư: <code>Self</code>, <code>Profession</code>, <code>Product</code>, <code>Employer</code>, <code>Client</code>, <code>Colleagues</code>, và <code>Society / Public</code>.</p>
          <h4>8 Nguyên tắc Đạo đức ACM Code of Ethics &amp; Professional Conduct (Slide 21):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Mã</th><th>Nguyên tắc tiếng Anh chuẩn (ACM/IEEE)</th><th>Ứng dụng thực tế trong CNPM</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1.1</strong></td><td><strong>Contribute to society and human well-being.</strong></td><td>Đặt lợi ích cộng đồng, an toàn tính mạng và phúc lợi con người lên cao nhất.</td></tr>
                <tr><td><strong>1.2</strong></td><td><strong>Avoid harm to others.</strong></td><td>Không bàn giao phần mềm thiếu kiểm thử an toàn có nguy cơ gây thương tích, thiệt hại tài sản/dữ liệu.</td></tr>
                <tr><td><strong>1.3</strong></td><td><strong>Be honest and trustworthy.</strong></td><td>Trung thực về năng lực, tiến độ, hạn chế kỹ thuật và kết quả kiểm thử (không giấu lỗi).</td></tr>
                <tr><td><strong>1.4</strong></td><td><strong>Be fair and take action not to discriminate.</strong></td><td>Công bằng, không phân biệt đối xử, tránh thiên kiến thuật toán (algorithmic bias) hoặc loại trừ người khuyết tật.</td></tr>
                <tr><td><strong>1.5</strong></td><td><strong>Honor property rights including copyrights and patent.</strong></td><td>Tôn trọng bản quyền phần mềm, giấy phép mã nguồn mở (OSS licenses) và bằng sáng chế.</td></tr>
                <tr><td><strong>1.6</strong></td><td><strong>Give proper credit for intellectual property.</strong></td><td>Ghi nhận đầy đủ tác quyền, trích dẫn nguồn tri thức và đóng góp trí tuệ của đồng nghiệp.</td></tr>
                <tr><td><strong>1.7</strong></td><td><strong>Respect the privacy of others.</strong></td><td>Chỉ thu thập dữ liệu cá nhân tối thiểu cần thiết, bảo vệ quyền riêng tư của người dùng/bệnh nhân.</td></tr>
                <tr><td><strong>1.8</strong></td><td><strong>Honor confidentiality.</strong></td><td>Bảo mật tuyệt đối bí mật kinh doanh, mã nguồn nội bộ của employer và thông tin nhạy cảm của client.</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Sustainability &amp; 8 Nguyên lý Green Software Engineering (Slides 22–24 — principles.green):</h4>
          <p><strong>Green Software Engineering</strong> là lĩnh vực giao thoa giữa khoa học khí hậu, kiến trúc phần mềm, thị trường điện năng, phần cứng và thiết kế data center nhằm giảm ô nhiễm và rủi ro môi trường mà vẫn đảm bảo hiệu quả kinh tế:</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Nhóm Carbon, Điện năng &amp; Phần cứng (1–5)</h5>
              <ul>
                <li><strong>1. Carbon:</strong> Xây dựng ứng dụng hiệu quả carbon (<em>carbon efficient</em> — tối đa giá trị trên mỗi gram CO<sub>2</sub>).</li>
                <li><strong>2. Electricity:</strong> Xây dựng ứng dụng tiết kiệm năng lượng (<em>energy efficient</em>).</li>
                <li><strong>3. Carbon Intensity:</strong> Tiêu thụ điện năng có cường độ phát thải carbon thấp nhất (ưu tiên nguồn tái tạo theo vùng/giờ).</li>
                <li><strong>4. Embodied Carbon:</strong> Phần mềm hiệu quả phần cứng (kéo dài vòng đời thiết bị, giảm lượng carbon hàm chứa khi sản xuất phần cứng).</li>
                <li><strong>5. Energy Proportionality:</strong> Tối đa hóa hiệu suất năng lượng phần cứng (chạy máy chủ ở mức tải tối ưu thay vì để nhiều server chạy rỗi tốn điện nền).</li>
              </ul>
            </div>
            <div class="info-card">
              <h5>Nhóm Mạng, Điều tiết Nhu cầu &amp; Đo lường (6–8)</h5>
              <ul>
                <li><strong>6. Networking:</strong> Giảm dung lượng dữ liệu và khoảng cách truyền tải qua mạng (CDN, nén dữ liệu, caching).</li>
                <li><strong>7. Demand Shaping:</strong> Xây dựng ứng dụng nhận thức carbon (<em>carbon-aware applications</em> — dịch chuyển tác vụ nặng hoặc giảm chế độ tiêu thụ khi lưới điện bẩn).</li>
                <li><strong>8. Measurement &amp; Optimization:</strong> Tập trung tối ưu hóa từng bước dựa trên đo lường để tăng hiệu quả carbon tổng thể.</li>
              </ul>
            </div>
          </div>
        `,
        examTrap: "Đừng nhầm Privacy (1.7) với Confidentiality (1.8), cũng như đừng nhầm Embodied Carbon (carbon phát sinh từ chế tạo & hủy bỏ phần cứng -> cần hardware-efficient software) với Carbon Intensity (lượng carbon phát ra trên mỗi kWh điện tiêu thụ -> chọn vùng/thời điểm điện sạch)!"
      }
    ]
  },
  {
    id: "ch2",
    number: "Chapter 2",
    title: "Software Processes & CMMI",
    titleVi: "Tiến trình Phần mềm, Mô hình Vòng đời & Cải tiến CMMI",
    slidesCount: 45,
    loTags: ["CO3001", "L.O.2"],
    summary: "4 hoạt động cốt lõi của tiến trình phần mềm, đối chiếu Waterfall, Incremental, Reuse-oriented (COTS), Agile & Hybrid (HELENA), phân biệt Verification vs Validation (V-Model), đối phó thay đổi bằng Prototyping vs Incremental Delivery, 5 cấp độ trưởng thành CMMI và 9 loại tài liệu dự án.",
    sections: [
      {
        id: "se-ch2-s1",
        title: "2.1. Software Process Models: Waterfall, Incremental, Reuse & Hybrid",
        slideRef: "Chapter 2 • Slides 5–20",
        content: `
          <p><strong>Software Process</strong> là tập hợp có cấu trúc các hoạt động cần thiết để phát triển hệ thống phần mềm. Mọi tiến trình phần mềm dù khác nhau đều bao gồm <strong>4 hoạt động nền tảng (4 fundamental activities)</strong>: (1) <strong>Specification</strong>, (2) <strong>Design and implementation (Development)</strong>, (3) <strong>Validation</strong>, và (4) <strong>Evolution</strong>.</p>
          <ul>
            <li><strong>Plan-driven processes:</strong> Mọi hoạt động được lập kế hoạch trước và đo tiến độ dựa trên kế hoạch (VD: Waterfall, hoặc Incremental theo kế hoạch).</li>
            <li><strong>Agile processes:</strong> Lập kế hoạch tăng dần (incremental) và dễ dàng đổi quy trình theo yêu cầu thay đổi của khách hàng.</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Mô hình Tiến trình</th><th>Đặc trưng tổ chức</th><th>Ưu điểm (Pros)</th><th>Nhược điểm (Cons) &amp; Khi nào dùng</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Waterfall Model</strong><br>(Slides 6–8)</td>
                  <td>Các pha tách biệt tuần tự (<em>Requirements &rarr; Design &rarr; Implementation &amp; Unit test &rarr; Integration &amp; System test &rarr; Operation &amp; Maintenance</em>). Pha trước phải xong mới sang pha sau.</td>
                  <td>Tài liệu rõ ràng, dễ điều phối công việc phân tán ở nhiều địa điểm (<em>several sites</em>).</td>
                  <td><strong>Khó đáp ứng thay đổi</strong> khi quy trình đã chạy. Chỉ phù hợp cho dự án <em>large systems engineering</em> hoặc khi yêu cầu đã hiểu rất rõ và ổn định.</td>
                </tr>
                <tr>
                  <td><strong>Incremental Development</strong><br>(Slides 9–11)</td>
                  <td>Specification, Development và Validation <strong>đan xen nhau (interleaved)</strong> tạo ra chuỗi phiên bản (Initial &rarr; Intermediate &rarr; Final).</td>
                  <td>(1) Giảm chi phí thích ứng thay đổi yêu cầu; (2) Dễ lấy phản hồi khách hàng sớm; (3) Bàn giao phần mềm hữu ích nhanh hơn.</td>
                  <td>(1) <strong>Process is not visible</strong> (quản lý thiếu tài liệu định kỳ mỗi bản); (2) <strong>System structure tends to degrade</strong> khi thêm mới liên tục (đòi hỏi tốn thời gian/tiền bạc cho <em>refactoring</em>).</td>
                </tr>
                <tr>
                  <td><strong>Reuse-oriented SE</strong><br>(<em>Integration &amp; Configuration</em> — Slides 16–18)</td>
                  <td>Tích hợp từ <strong>COTS (Commercial-off-the-shelf)</strong>, component frameworks (.NET/J2EE) hoặc Web services. Quy trình: <em>Req spec &rarr; Software discovery &amp; evaluation &rarr; Req refinement &rarr; Configure app / Adapt or Develop components &rarr; Integrate</em>.</td>
                  <td>(1) Giảm chi phí và rủi ro vì ít viết code từ đầu; (2) Bàn giao và triển khai nhanh hơn. (Cách tiếp cận tiêu chuẩn cho nhiều hệ thống doanh nghiệp).</td>
                  <td>(1) <strong>Requirements compromises are inevitable</strong> (phải thỏa hiệp yêu cầu nên có thể không khớp 100% nhu cầu thực); (2) <strong>Loss of control over evolution</strong> của các thành phần tái sử dụng.</td>
                </tr>
                <tr>
                  <td><strong>Agile Development</strong><br>(Slides 12–15)</td>
                  <td>Lặp ngắn (VD: Scrum 2–4 tuần), bỏ bước tài liệu đặc tả trung gian cứng nhắc.</td>
                  <td>Linh hoạt hơn; Ra thị trường nhanh hơn; Giao tiếp tốt hơn.</td>
                  <td>Khó dự đoán trước tổng thể (<em>Hard to predict</em>); Sản phẩm hoàn chỉnh không ra mắt ngay lần đầu; Tài liệu dễ bị bỏ lại phía sau.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>Thực tế công nghiệp — Nghiên cứu HELENA (Kuhrmann et al., 2019 — Slide 19):</strong> Hầu hết các hệ thống lớn và doanh nghiệp từ Micro (&lt;10 người) đến Very Large (&gt;2500 người) đều áp dụng <strong>Hybrid Development Approaches</strong> kết hợp các yếu tố của cả Waterfall, Incremental, Reuse và Agile để tăng năng suất, tần suất bàn giao và sự hài lòng phù hợp bối cảnh riêng.</p>
        `,
        examTrap: "Hai nhược điểm chí mạng của Incremental Development trong slide Sommerville rất hay bị hỏi trắc nghiệm: (1) 'The process is not visible' (vì không kinh tế nếu viết tài liệu cho mọi phiên bản nhỏ) và (2) 'System structure tends to degrade as new increments are added' (nếu không refactoring thường xuyên)."
      },
      {
        id: "se-ch2-s2",
        title: "2.2. Four Fundamental Process Activities & V-Model Testing",
        slideRef: "Chapter 2 • Slides 21–31",
        content: `
          <div class="grid-2">
            <div class="info-card">
              <h5>1. Software Specification (Slides 23–24)</h5>
              <p>Xác định dịch vụ cần có và ràng buộc vận hành/phát triển. Bắt đầu bằng <strong>Feasibility study</strong>, tiếp nối bởi vòng xoắn <strong>Requirements Engineering</strong>: <em>Elicitation &amp; analysis &rarr; Specification (User &amp; system reqs) &rarr; Validation &rarr; Requirements document</em>.</p>
            </div>
            <div class="info-card">
              <h5>2. Design &amp; Implementation (Slides 25–27)</h5>
              <p>Chuyển đặc tả thành hệ thống thực thi. Mô hình thiết kế tổng quát nhận <strong>3 Inputs</strong> (<em>Platform info, Requirements spec, Data description</em>) qua <strong>4 Activities</strong> (<em>Architectural, Interface, Component, Database design</em>) xuất ra <strong>4 Outputs</strong> tương ứng. <strong>Debugging</strong> là tìm và sửa lỗi chương trình (khác với Testing!).</p>
            </div>
            <div class="info-card">
              <h5>3. Software Validation — V &amp; V (Slides 28–30)</h5>
              <p><strong>Verification:</strong> <em>"Are we building the thing right?"</em> (Hệ thống có tuân thủ đúng đặc tả kỹ thuật không?).<br>
              <strong>Validation:</strong> <em>"Are we building the right thing?"</em> (Hệ thống có thực sự đáp ứng đúng nhu cầu/mong đợi của khách hàng không?).</p>
            </div>
            <div class="info-card">
              <h5>4. Software Evolution (Slide 31)</h5>
              <p>Phần mềm vốn linh hoạt; khi hoàn cảnh kinh doanh đổi thay, phần mềm phải tiến hóa theo chu trình lặp: <em>Define system requirements &harr; Assess existing systems &rarr; Propose system changes &rarr; Modify systems &rarr; New system</em>.</p>
            </div>
          </div>
          <h4>3 Giai đoạn Kiểm thử &amp; Mô hình Chữ V (Plan-driven V-Model — Slides 29–30):</h4>
          <ul>
            <li><strong>3 giai đoạn kiểm thử cốt lõi:</strong>
              <ol>
                <li><strong>Component testing:</strong> Kiểm thử độc lập từng thành phần riêng lẻ.</li>
                <li><strong>System testing:</strong> Kiểm thử toàn bộ hệ thống tích hợp như một chỉnh thể (chú trọng tương tác thành phần).</li>
                <li><strong>Acceptance testing:</strong> Kiểm thử với <strong>dữ liệu thực của khách hàng (customer data)</strong> trước khi đưa vào vận hành.</li>
              </ol>
            </li>
            <li><strong>Ánh xạ Kế hoạch Kiểm thử trong V-Model (Slide 30):</strong>
              <ul>
                <li><code>Requirements specification</code> + <code>System specification</code> &rarr; sinh ra <strong>Acceptance test plan</strong> &rarr; kiểm chứng ở pha <strong>Acceptance test</strong> (trước khi vào <em>Service</em>).</li>
                <li><code>System specification</code> + <code>System design</code> &rarr; sinh ra <strong>System integration test plan</strong> &rarr; kiểm chứng ở pha <strong>System integration test</strong>.</li>
                <li><code>System design</code> + <code>Detailed design</code> &rarr; sinh ra <strong>Sub-system integration test plan</strong> &rarr; kiểm chứng ở pha <strong>Sub-system integration test</strong>.</li>
                <li><code>Detailed design</code> &rarr; dẫn thẳng tới <strong>Module and unit code and test</strong> ở đáy chữ V.</li>
              </ul>
            </li>
          </ul>
        `,
        examTrap: "Cẩn thận nhầm Verification và Validation (Slide 28 có hình minh họa người thợ đóng bàn vs con lừa-sư tử): Verification = 'building the thing RIGHT' (đối chiếu với Specification); Validation = 'building the RIGHT thing' (đối chiếu với nhu cầu thực của Customer)."
      },
      {
        id: "se-ch2-s3",
        title: "2.3. Coping with Change: Prototyping vs. Incremental Delivery",
        slideRef: "Chapter 2 • Slides 32–37",
        content: `
          <p>Thay đổi là tất yếu trong mọi dự án lớn (do thay đổi kinh doanh, công nghệ mới, nền tảng mới) và dẫn tới chi phí <strong>làm lại (rework)</strong>. Có hai chiến lược chính để giảm chi phí rework: <strong>Change avoidance</strong> (dự đoán trước thay đổi bằng <em>Software Prototyping</em>) và <strong>Change tolerance</strong> (thiết kế quy trình dễ chèn thay đổi bằng <em>Incremental Delivery</em>).</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Software Prototyping (Slides 34–35)</h5>
              <p>Phiên bản sơ khởi dùng để minh họa ý tưởng và thử nghiệm phương án thiết kế:</p>
              <ul>
                <li><strong>Trong RE:</strong> Khai thác và thẩm định yêu cầu.</li>
                <li><strong>Trong Design:</strong> Khảo sát phương án &amp; thiết kế UI.</li>
                <li><strong>Trong Testing:</strong> Chạy <em>back-to-back tests</em>.</li>
              </ul>
              <p><strong>Quy trình 4 bước (Slide 35):</strong><br>
              1. <code>Establish prototype objectives</code> &rarr; <em>Prototyping plan</em><br>
              2. <code>Define prototype functionality</code> &rarr; <em>Outline definition</em><br>
              3. <code>Develop prototype</code> &rarr; <em>Executable prototype</em><br>
              4. <code>Evaluate prototype</code> &rarr; <em>Evaluation report</em></p>
              <p><em>Lưu ý:</em> Prototype thường lược bỏ chức năng phụ, bỏ qua NFR (bảo mật/hiệu năng) và không viết chuẩn để bảo trì lâu dài &rarr; <strong>nên hủy bỏ (throw-away)</strong> sau khi rút ra yêu cầu thay vì biến thẳng thành sản phẩm thật!</p>
            </div>
            <div class="info-card">
              <h5>Incremental Delivery (Slides 36–37)</h5>
              <p><strong>Phân biệt tinh tế (Slide 36):</strong><br>
              - <em>Incremental development:</em> Cách phát triển theo lát cắt của <strong>developer</strong> (chưa chắc giao ngay cho user thật vận hành).<br>
              - <em>Incremental delivery:</em> Bàn giao và triển khai từng phần chức năng vào môi trường thật cho <strong>end-user</strong> sử dụng (yêu cầu ưu tiên cao nhất được giao trước).</p>
              <p><strong>Ưu điểm (Slide 37):</strong> (1) Có giá trị sử dụng sớm; (2) Các bản đầu đóng vai trò prototype; (3) Giảm rủi ro thất bại toàn dự án; (4) <strong>Các dịch vụ ưu tiên cao nhất được kiểm thử nhiều nhất</strong> (vì được chạy lặp lại qua mọi lần tích hợp!).</p>
              <p><strong>Vấn đề:</strong> Đòi hỏi tập hạ tầng cơ sở chung ngay từ đầu; khó khớp quy trình mua sắm hợp đồng đòi hỏi chốt đầy đủ đặc tả trước khi code.</p>
            </div>
          </div>
        `,
        keyTakeaway: "Trong Incremental Delivery, các chức năng quan trọng nhất được đưa vào Increment 1 nên mỗi khi tích hợp Increment 2, 3, 4... chúng đều được regression test và người dùng chạy thực tế — nhờ vậy dịch vụ cốt lõi nhất đạt độ tin cậy cao nhất!"
      },
      {
        id: "se-ch2-s4",
        title: "2.4. Process Improvement, CMMI 5 Levels & Project Documentation",
        slideRef: "Chapter 2 • Slides 38–45",
        content: `
          <p><strong>Software Process Improvement (SPI — Slides 39–40)</strong> hướng tới nâng cao chất lượng, giảm chi phí hoặc tăng tốc độ phát triển thông qua chu trình khép kín 3 bước:</p>
          <ol class="compact-list">
            <li><strong>Process measurement (Measure):</strong> Đo lường thuộc tính quy trình hoặc sản phẩm để lập đường cơ sở (<em>baseline</em>) đánh giá hiệu quả cải tiến.</li>
            <li><strong>Process analysis (Analyze):</strong> Đánh giá quy trình hiện tại, lập bản đồ quy trình (<em>process maps</em>) nhằm chỉ ra điểm yếu và nút thắt cổ chai (<em>weaknesses &amp; bottlenecks</em>).</li>
            <li><strong>Process change (Change):</strong> Đề xuất và áp dụng thay đổi để khắc phục điểm yếu, rồi quay lại bước Measure để thu thập dữ liệu kiểm chứng.</li>
          </ol>
          <h4>5 Cấp độ Trưởng thành SEI CMM / CMMI (Slides 41–42):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Cấp độ (Maturity Level)</th><th>Tên chuẩn (CMMI)</th><th>Đặc trưng cốt lõi theo Slide 42</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Level 1</strong></td><td><strong>Initial</strong></td><td><strong>Essentially uncontrolled</strong> (Quy trình tự phát, hỗn loạn, phụ thuộc nỗ lực cá nhân).</td></tr>
                <tr><td><strong>Level 2</strong></td><td><strong>Managed</strong></td><td><strong>Product management procedures defined and used</strong> (Quản lý yêu cầu, lập kế hoạch, theo dõi cấu hình &amp; tiến độ ở cấp dự án/sản phẩm).</td></tr>
                <tr><td><strong>Level 3</strong></td><td><strong>Defined</strong></td><td><strong>Process management procedures and strategies defined and used</strong> (Quy trình chuẩn hóa thống nhất trên toàn tổ chức).</td></tr>
                <tr><td><strong>Level 4</strong></td><td><strong>Quantitatively managed</strong></td><td><strong>Quality management strategies defined and used</strong> (Kiểm soát quy trình và chất lượng bằng số liệu thống kê, định lượng).</td></tr>
                <tr><td><strong>Level 5</strong></td><td><strong>Optimizing</strong></td><td><strong>Process improvement strategies defined and used</strong> (Cải tiến quy trình liên tục dựa trên phản hồi định lượng và đổi mới công nghệ).</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Bảng 9 Tài liệu Dự án Phần mềm Chuẩn (Software Project Documentation — Slide 43):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Hoạt động (Activity)</th><th>Mã viết tắt</th><th>Tên đầy đủ của Tài liệu (Document)</th></tr>
              </thead>
              <tbody>
                <tr><td>Validation &amp; Verification</td><td><strong>SVVP</strong></td><td>Software Validation &amp; Verification Plan</td></tr>
                <tr><td>Quality Assurance</td><td><strong>SQAP</strong></td><td>Software Quality Assurance Plan</td></tr>
                <tr><td>Configuration</td><td><strong>SCMP</strong></td><td>Software Configuration Management Plan</td></tr>
                <tr><td>Project status</td><td><strong>SPMP</strong></td><td>Software Project Management Plan</td></tr>
                <tr><td><strong>Requirements</strong></td><td><strong>SRS</strong></td><td><strong>Software Requirements Specifications</strong> (Trọng tâm!)</td></tr>
                <tr><td><strong>Design</strong></td><td><strong>SDD</strong></td><td><strong>Software Design Document / Software Detail Design Document</strong> (Trọng tâm!)</td></tr>
                <tr><td>Code</td><td><strong>Source Code</strong></td><td>Source Code</td></tr>
                <tr><td>Testing</td><td><strong>STD</strong></td><td>Software Test Document</td></tr>
                <tr><td>Operation</td><td><strong>User's Manual</strong></td><td>User's Manual</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Học thuộc lòng từ khóa phân biệt Level 2, 3, 4, 5 trên Slide 42: Level 2 = 'Product management procedures'; Level 3 = 'Process management procedures'; Level 4 = 'Quality management strategies' (Quantitatively managed); Level 5 = 'Process improvement strategies' (Optimizing). Và nhớ rõ bảng viết tắt Slide 43: SCMP = Configuration, SPMP = Project status/Management, SVVP = V&V, SQAP = QA!"
      }
    ]
  },
  {
    id: "ch3",
    number: "Chapter 3–4",
    title: "Requirements Engineering",
    titleVi: "Kỹ nghệ Yêu cầu: FR/NFR, Khai thác, Đặc tả SRS & Thẩm định",
    slidesCount: 54,
    loTags: ["CO3001", "L.O.3"],
    summary: "Phân biệt User/System Requirements, Functional (WHAT) vs Non-Functional (HOW WELL), chuyển đổi User Goal sang Measurable NFR, quy trình xoắn ốc RE, kỹ thuật Interviewing vs Ethnography, đặc tả có cấu trúc & dạng bảng (Insulin Pump), User Stories (Biometric Login), 5 tiêu chí Thẩm định và Quản lý thay đổi yêu cầu.",
    sections: [
      {
        id: "se-ch3-s1",
        title: "3.1. Functional vs. Non-Functional Requirements & User Goals",
        slideRef: "Chapter 3–4 • Slides 6–13 & 27",
        content: `
          <p><strong>Requirement</strong> là mô tả về các dịch vụ hệ thống cung cấp và các ràng buộc lên quá trình vận hành/phát triển hệ thống. Theo đối tượng đọc (Slide 27), yêu cầu chia làm 2 mức:</p>
          <ul>
            <li><strong>User requirements:</strong> Viết bằng ngôn ngữ tự nhiên kèm sơ đồ đơn giản về dịch vụ và ràng buộc vận hành, dành cho <strong>khách hàng và người dùng cuối không có nền tảng kỹ thuật</strong>.</li>
            <li><strong>System requirements:</strong> Tài liệu có cấu trúc mô tả chi tiết chức năng, dịch vụ và ràng buộc vận hành của hệ thống — có thể đóng vai trò là <strong>hợp đồng (contract)</strong> cho việc phát triển hệ thống.</li>
          </ul>
          <div class="grid-2">
            <div class="info-card">
              <h5>Functional Requirements — WHAT (Slide 7)</h5>
              <p>Mô tả <strong>WHAT the system should do</strong>:</p>
              <ul>
                <li>Các dịch vụ hệ thống phải cung cấp.</li>
                <li>Cách hệ thống phản ứng với các đầu vào cụ thể.</li>
                <li>Cách hệ thống hành xử trong các tình huống cụ thể.</li>
                <li>Có thể nêu rõ những gì hệ thống <strong>không được làm (should not do)</strong>.</li>
              </ul>
            </div>
            <div class="info-card">
              <h5>Non-Functional Requirements — HOW WELL (Slides 8–12)</h5>
              <p>Mô tả <strong>HOW WELL the system can conform</strong> (thuộc tính &amp; ràng buộc áp lên toàn bộ hệ thống như reliability, response time, storage, I/O constraints, standards).<br>
              <strong>Quan trọng:</strong> NFR thường <strong>sống còn hơn (more critical than)</strong> từng FR đơn lẻ — nếu không đạt NFR (VD hệ thống điều khiển bay quá chậm), cả hệ thống trở nên <strong>vô dụng (useless)</strong>! (Phân nhánh Sommerville: <em>Product, Organizational, External requirements</em>).</p>
            </div>
          </div>
          <h4>Goals vs. Verifiable Non-Functional Requirements (Slides 10–11):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Khía cạnh</th><th>User Goal (Mục tiêu người dùng)</th><th>Measurable NFR (Yêu cầu phi chức năng chuẩn)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Bản chất</strong></td><td>Ý định chung, mức cao của người dùng (<em>general intention</em>); ít biến động nhưng mơ hồ, không kiểm thử trực tiếp được.</td><td><strong>Concrete, Measurable, Testable</strong> (Cụ thể, đo lường định lượng được, kiểm thử được).</td></tr>
                <tr><td><strong>Ví dụ chuẩn Slide 11 (Mentcare)</strong></td><td><em>"The system should be easy to use by medical staff."</em></td><td><em>"Medical staff shall be able to use all the system functions after four hours of training."</em> (Hoặc số lỗi trung bình &le; 2 lỗi/giờ).</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>4 nhóm System Stakeholders (Slide 13):</strong> (1) <strong>End users</strong> (người trực tiếp tương tác hệ thống), (2) <strong>System managers</strong> (quản trị vận hành), (3) <strong>System owners</strong> (người chi trả/sở hữu), và (4) <strong>External stakeholders</strong> (cơ quan quản lý nhà nước, công đoàn, đối tác bị ảnh hưởng).</p>
        `,
        examTrap: "Một câu viết kiểu 'Hệ thống phải chạy nhanh, giao diện thân thiện và bảo mật cao' KHÔNG PHẢI là một NFR đạt chuẩn trong SRS mà chỉ là một User Goal mơ hồ! Một NFR đúng bắt buộc phải có con số định lượng đo lường và kiểm thử được (Concrete, Measurable, Testable)."
      },
      {
        id: "se-ch3-s2",
        title: "3.2. RE Spiral Process & Elicitation (Interviewing vs. Ethnography)",
        slideRef: "Chapter 3–4 • Slides 15–24",
        content: `
          <p>Trong thực tế, <strong>Requirements Engineering (RE)</strong> không chạy thẳng một lần mà là một <strong>tiến trình lặp hình xoắn ốc (iterative spiral activity — Slides 16–17)</strong> đan xen 3 hoạt động chung: <em>Requirements elicitation &rarr; Requirements specification &rarr; Requirements validation</em>.</p>
          <h4>Vòng lặp 4 bước của Requirements Elicitation &amp; Analysis (Slide 21) &amp; 6 Khó khăn (Slide 20):</h4>
          <ul>
            <li><strong>6 khó khăn khi khai thác yêu cầu:</strong> (1) Stakeholders không thực sự biết mình muốn gì; (2) Diễn đạt bằng thuật ngữ chuyên ngành riêng; (3) Yêu cầu mâu thuẫn giữa các stakeholders; (4) Yếu tố tổ chức &amp; chính trị chi phối; (5) Yêu cầu thay đổi ngay trong lúc phân tích; (6) Xuất hiện stakeholders mới và môi trường kinh doanh thay đổi.</li>
            <li><strong>4 bước chu trình Elicitation &amp; Analysis:</strong>
              <ol>
                <li><strong>Requirements discovery:</strong> Tương tác với stakeholders để phát hiện yêu cầu.</li>
                <li><strong>Requirements classification and organization:</strong> Gom nhóm các yêu cầu liên quan thành các cụm mạch lạc (<em>coherent clusters</em>).</li>
                <li><strong>Requirements prioritization and negotiation:</strong> Xếp thứ tự ưu tiên và thương lượng giải quyết xung đột.</li>
                <li><strong>Requirements specification / documentation:</strong> Ghi chép lại làm đầu vào cho vòng xoắn tiếp theo.</li>
              </ol>
            </li>
          </ul>
          <div class="grid-2">
            <div class="info-card">
              <h5>Interviewing (Phỏng vấn — Slide 23)</h5>
              <p>Gồm <strong>Closed interviews</strong> (trả lời bộ câu hỏi định sẵn) và <strong>Open interviews</strong> (thảo luận mở không kịch bản cứng) &rarr; thực tế luôn dùng <strong>Mixed</strong>.<br>
              <em>Bí quyết hiệu quả:</em> Cởi mở, tránh định kiến sẵn (<em>avoid pre-conceived ideas</em>), gợi mở thảo luận bằng câu hỏi bàn đạp (<em>springboard question</em>), bản đề xuất mẫu hoặc cùng thao tác trên prototype. <em>Hạn chế:</em> Khó khai thác tri thức ngầm mà người dùng xem là "hiển nhiên" không kể ra.</p>
            </div>
            <div class="info-card">
              <h5>Ethnography (Dân tộc học / Quan sát thực địa — Slide 24)</h5>
              <p><strong>Observational technique:</strong> Nhà phân tích / nhà khoa học xã hội dành thời gian đáng kể <strong>quan sát trực tiếp cách con người thực sự làm việc</strong> hàng ngày.<br>
              <em>Điểm mạnh vượt trội:</em> (1) Người dùng không cần phải tự giải thích hay diễn đạt công việc của họ; (2) Phát hiện các yêu cầu ngầm và yếu tố xã hội/tổ chức thực tế (khác xa quy trình trên giấy!). <em>Hạn chế:</em> Chỉ thấy quy trình hiện hành, không tự đề xuất tính năng đổi mới sáng tạo hoàn toàn mới.</p>
            </div>
          </div>
        `,
        examTrap: "Khi đề bài mô tả: 'Nhân viên thực tế phối hợp xử lý ngoại lệ khác hẳn tài liệu quy trình chuẩn và họ quên không kể khi phỏng vấn', kỹ thuật khai thác yêu cầu tối ưu nhất để phát hiện điều này chính là ETHNOGRAPHY (kết hợp cùng Prototyping)!"
      },
      {
        id: "se-ch3-s3",
        title: "3.3. Requirements Specification: Natural Language, Tabular & Agile User Stories",
        slideRef: "Chapter 3–4 • Slides 26–41",
        content: `
          <h4>5 Ký pháp Viết Đặc tả Yêu cầu Hệ thống (Slide 28) &amp; 3 Vấn đề của Ngôn ngữ Tự nhiên (Slide 30):</h4>
          <ul>
            <li><strong>5 ký pháp:</strong> (1) <em>Natural language</em> (mỗi câu diễn đạt 1 yêu cầu, thường dùng <code>shall</code> cho bắt buộc); (2) <em>Structured natural language</em> (viết theo biểu mẫu/template chuẩn); (3) <em>Design description languages</em> (giống ngôn ngữ lập trình trừu tượng — ít dùng); (4) <em>Graphical notations</em> (UML Use-case, Sequence diagrams kèm chú thích); (5) <em>Mathematical specifications</em> (máy trạng thái hữu hạn/tập hợp — giảm nhập nhằng nhưng khách hàng khó hiểu và khó kiểm tra thủ công).</li>
            <li><strong>3 căn bệnh kinh điển của Natural Language (Slide 30):</strong>
              <ol>
                <li><strong>Lack of clarity:</strong> Khó viết chính xác mà không làm tài liệu trở nên rối rắm khó đọc.</li>
                <li><strong>Requirements confusion:</strong> Trộn lẫn yêu cầu chức năng (FR) và phi chức năng (NFR).</li>
                <li><strong>Requirements amalgamation:</strong> Gộp chung nhiều yêu cầu khác nhau vào cùng một đoạn văn.</li>
              </ol>
            </li>
          </ul>
          <h4>Mẫu Structured &amp; Tabular Specification — Bài toán Máy bơm Insulin (Slides 31–33):</h4>
          <p>Đặc tả có cấu trúc quy định rõ: <code>Function</code>, <code>Description</code>, <code>Inputs &amp; Source</code> (<code>r2</code> hiện tại từ cảm biến; <code>r0, r1</code> trước đó từ bộ nhớ), <code>Outputs &amp; Destination</code> (<code>CompDose</code>), <code>Pre-condition</code> (bình chứa còn ít nhất liều đơn tối đa), <code>Post-condition</code> (<code>r0 := r1; r1 := r2</code>), <code>Side effects</code>. Khi có nhiều nhánh điều kiện phức tạp, <strong>Tabular Specification</strong> bổ trợ hoàn hảo (vùng đường huyết an toàn 3–7 units):</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Condition (Điều kiện đường huyết r0 &rarr; r1 &rarr; r2)</th><th>Action (Liều tiêm CompDose)</th></tr>
              </thead>
              <tbody>
                <tr><td>Sugar level falling (<code>r2 &lt; r1</code>)</td><td><code>CompDose = 0</code></td></tr>
                <tr><td>Sugar level stable (<code>r2 = r1</code>)</td><td><code>CompDose = 0</code></td></tr>
                <tr><td>Sugar level increasing &amp; rate of increase decreasing (<code>r2 &gt; r1</code> và <code>(r2 - r1) &lt; (r1 - r0)</code>)</td><td><code>CompDose = 0</code></td></tr>
                <tr><td>Sugar level increasing &amp; rate of increase stable or increasing (<code>r2 &gt; r1</code> và <code>(r2 - r1) &ge; (r1 - r0)</code>)</td><td><code>CompDose = round((r2 - r1) / 4)</code><br>Nếu <code>rounded result == 0</code> thì <code>CompDose = MinimumDose</code></td></tr>
              </tbody>
            </table>
          </div>
          <h4>Agile Requirements &amp; Phân rã User Story sang Functional Requirements (Slides 39–41):</h4>
          <p>Agile xem việc viết SRS chi tiết ngay từ đầu là lãng phí khi yêu cầu đổi nhanh (nhưng lưu ý: User stories <em>gặp hạn chế với hệ thống critical cần phân tích trước bàn giao hoặc hệ thống làm bởi nhiều team</em>). Mẫu chuẩn User Story:</p>
          <blockquote><code>As a &lt;type of user&gt;, I want &lt;some goal&gt; so that &lt;some reason&gt;</code></blockquote>
          <p><strong>Ví dụ chuẩn Slide 41 (Biometric Login):</strong> <em>"As a returning customer, I want to log in with my fingerprint so that I can access my account quickly without typing a password."</em> &rarr; Phân rã thành <strong>5 FR cụ thể</strong>: <code>FR-1</code> (nhắc quét vân tay nếu có template), <code>FR-2</code> (mã hóa token sinh trắc khi truyền), <code>FR-3</code> (chuyển hướng vào dashboard khi thành công), <code>FR-4</code> (báo lỗi "Authentication Failed" sau 3 lần thất bại), <code>FR-5</code> (fallback về nhập mật khẩu thường nếu cảm biến lỗi).</p>
        `,
        keyTakeaway: "Tabular Specification giúp loại bỏ hoàn toàn sự thiếu sót hoặc chồng chéo các nhánh rẽ điều kiện (như công thức Insulin Pump), còn Use-Case Description & User Story phân rã sang FR-1..FR-n giúp kết nối trực tiếp góc nhìn người dùng với đội code và test."
      },
      {
        id: "se-ch3-s4",
        title: "3.4. Requirements Validation & Requirements Change Management",
        slideRef: "Chapter 3–4 • Slides 43–54",
        content: `
          <p>Lỗi trong tài liệu yêu cầu (SRS) nếu để lọt sang pha thiết kế và vận hành có thể tốn chi phí sửa chữa gấp <strong>hàng trăm lần</strong> so với sửa lỗi code thông thường!</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>5 Tiêu chí Kiểm tra Yêu cầu (Slide 44)</h5>
              <ol class="compact-list">
                <li><strong>Validity (Tính hợp lệ):</strong> Hệ thống có cung cấp đúng chức năng hỗ trợ tốt nhất nhu cầu thực của khách hàng không?</li>
                <li><strong>Consistency (Tính nhất quán):</strong> Có yêu cầu nào mâu thuẫn/xung đột nhau không?</li>
                <li><strong>Completeness (Tính đầy đủ):</strong> Mọi chức năng và ràng buộc khách hàng cần đã có đủ chưa?</li>
                <li><strong>Realism (Tính khả thi thực tế):</strong> Có hiện thực được với ngân sách, tiến độ và công nghệ hiện có không?</li>
                <li><strong>Verifiability (Tính khả kiểm):</strong> Có viết được bộ test kiểm chứng từng yêu cầu khi bàn giao không?</li>
              </ol>
            </div>
            <div class="info-card">
              <h5>3 Kỹ thuật Thẩm định Yêu cầu (Slide 45)</h5>
              <ul>
                <li><strong>1. Requirements reviews:</strong> Nhóm khách hàng + đội phát triển phân tích thủ công có hệ thống toàn bộ SRS tìm lỗi mâu thuẫn, thiếu sót.</li>
                <li><strong>2. Prototyping:</strong> Dùng mô hình thực thi để người dùng trải nghiệm và xác nhận yêu cầu.</li>
                <li><strong>3. Test-case generation:</strong> Thiết kế thử các test cases cho yêu cầu ngay từ giai đoạn SRS — nếu một yêu cầu khó hoặc không thể thiết kế test case nghĩa là yêu cầu đó mơ hồ, cần viết lại!</li>
              </ul>
            </div>
          </div>
          <h4>Quản lý Thay đổi Yêu cầu (Requirements Management — Slides 48–52):</h4>
          <ul>
            <li><strong>Tại sao yêu cầu luôn thay đổi?</strong> (1) Môi trường kinh doanh và kỹ thuật thay đổi sau khi cài đặt; (2) <strong>Người trả tiền mua hệ thống và người trực tiếp dùng hiếm khi là cùng một người</strong>; (3) Cộng đồng người dùng đa dạng có ưu tiên trái ngược nhau.</li>
            <li><strong>4 Quyết định Lập kế hoạch Quản lý Yêu cầu (Slide 50):</strong> (1) <em>Requirements identification</em> (đánh mã định danh duy nhất cho từng yêu cầu); (2) <em>A change management process</em>; (3) <em>Traceability policies</em> (chính sách truy vết liên kết giữa các yêu cầu phụ thuộc và thiết kế/code); (4) <em>Tool support</em>.</li>
            <li><strong>Quy trình Xử lý Đề xuất Thay đổi 3 bước (Slide 51):</strong>
              <code>Problem analysis and change specification</code> (phân tích vấn đề &amp; đặc tả thay đổi) &rarr; <code>Change analysis and costing</code> (đánh giá tác động qua ma trận truy vết &amp; tính chi phí) &rarr; <code>Change implementation</code> (sửa SRS, thiết kế và code nếu được duyệt).</li>
          </ul>
        `,
        examTrap: "Bẫy câu hỏi: 'Kỹ thuật thẩm định nào giúp phát hiện sớm tính mơ hồ/bất khả kiểm (unverifiability) của một yêu cầu trước cả khi viết code?' -> Đáp án là 'Test-case generation'!"
      }
    ]
  },
  {
    id: "ch5",
    number: "Chapter 5",
    title: "System Modeling with UML",
    titleVi: "Mô hình hóa Hệ thống theo 4 Góc nhìn & Ký hiệu UML",
    slidesCount: 50,
    loTags: ["CO3001", "L.O.4"],
    summary: "3 mục đích dùng mô hình đồ họa, 4 góc nhìn hệ thống (External, Interaction, Structural, Behavioral) ánh xạ sang 5 sơ đồ UML cốt lõi: Context vs Process Activity Diagrams, Use-Case & Sequence Diagrams, Class Diagrams (vs ER Database Diagrams), Data-driven Activity/DFD vs Event-driven State Diagrams & Superstates.",
    sections: [
      {
        id: "se-ch5-s1",
        title: "4.1. Four System Perspectives & External Modeling (Context vs. Process)",
        slideRef: "Chapter 5 • Slides 3–12",
        content: `
          <p><strong>System Modeling</strong> là quá trình xây dựng các mô hình trừu tượng của hệ thống bằng ký pháp đồ họa (hầu như luôn dựa trên <strong>UML — Unified Modeling Language</strong>), trong đó mỗi mô hình biểu diễn một góc nhìn riêng biệt.</p>
          <h4>3 Mục đích Sử dụng Mô hình Đồ họa &amp; Mức độ Đầy đủ Đòi hỏi (Slide 6):</h4>
          <ol class="compact-list">
            <li><strong>Phương tiện thúc đẩy thảo luận (facilitating discussion):</strong> Mô hình có thể <em>chưa hoàn chỉnh (may be incomplete)</em> và dùng ký pháp linh hoạt.</li>
            <li><strong>Tài liệu hóa hệ thống hiện có (documenting an existing system):</strong> Mô hình cần <em>chính xác (accurate representation)</em> nhưng không nhất thiết phải hoàn chỉnh từng chi tiết nhỏ.</li>
            <li><strong>Mô tả chi tiết để sinh mã tự động (Model-Driven Engineering / code generation):</strong> Mô hình bắt buộc phải <strong>vừa đúng đắn vừa đầy đủ tuyệt đối (both correct and complete)</strong>!</li>
          </ol>
          <h4>4 Góc nhìn Hệ thống (4 System Perspectives) &amp; 5 Loại Sơ đồ UML Chủ lực (Slides 5, 7):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Góc nhìn (Perspective)</th><th>Ý nghĩa mô hình hóa</th><th>Sơ đồ UML tiêu biểu</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. External perspective</strong></td><td>Mô hình hóa ngữ cảnh hoặc môi trường xung quanh hệ thống (xác định ranh giới <em>system boundaries</em>).</td><td><strong>Context diagram</strong> (kiến trúc khối) &amp; <strong>Activity diagram</strong> (quy trình nghiệp vụ).</td></tr>
                <tr><td><strong>2. Interaction perspective</strong></td><td>Mô hình hóa tương tác giữa hệ thống với môi trường ngoài, hoặc giữa các thành phần bên trong hệ thống.</td><td><strong>Use case diagram</strong> &amp; <strong>Sequence diagram</strong> (hoặc Communication diagram).</td></tr>
                <tr><td><strong>3. Structural perspective</strong></td><td>Mô hình hóa tổ chức hệ thống hoặc cấu trúc dữ liệu được hệ thống xử lý (tĩnh hoặc động).</td><td><strong>Class diagram</strong> (và Package/Component diagram).</td></tr>
                <tr><td><strong>4. Behavioral perspective</strong></td><td>Mô hình hóa hành vi động khi hệ thống thực thi và cách phản ứng trước kích thích (<em>Data</em> hoặc <em>Events</em>).</td><td><strong>Activity diagram</strong> (data-driven) &amp; <strong>State diagram</strong> (event-driven).</td></tr>
              </tbody>
            </table>
          </div>
          <h4>External Perspective: Context Models vs. Process Models (Slides 9–12):</h4>
          <ul>
            <li><strong>Context Models &amp; System Boundaries:</strong> Chỉ ra những hệ thống khác nào nằm <em>bên ngoài</em> ranh giới hệ thống đang phát triển (VD hệ thống <code>Mentcare</code> kết nối với <em>Patient record system, Appointments system, Prescription system, Management reporting, Admissions, HC statistics</em>). Lưu ý: quyết định đặt ranh giới hệ thống chịu ảnh hưởng lớn bởi các yếu tố xã hội và tổ chức, không thuần túy kỹ thuật!</li>
            <li><strong>Process Models (UML Activity Diagrams):</strong> Context model chỉ cho thấy <em>có những hệ thống nào</em> xung quanh chứ <strong>không cho thấy hệ thống của ta được sử dụng ra sao</strong>. <strong>Process model</strong> (vẽ bằng Activity diagram có swimlanes/guards, như quy trình <em>Involuntary detention</em> của Mentcare Slide 12) chỉ rõ hệ thống tham gia vào các bước nào trong quy trình nghiệp vụ tổng thể.</li>
          </ul>
        `,
        examTrap: "Phân biệt sắc bén: Context Model chỉ trả lời 'Hệ thống nối với những hệ thống ngoài nào?' (KHÔNG thể hiện thứ tự hay quy trình sử dụng); còn Process Model (vẽ bằng UML Activity Diagram) mới trả lời 'Hệ thống được dùng như thế nào trong quy trình nghiệp vụ rộng hơn?'."
      },
      {
        id: "se-ch5-s2",
        title: "4.2. Interaction Perspective: Use Case Modeling & Sequence Diagrams",
        slideRef: "Chapter 5 • Slides 13–25 & 47–48",
        content: `
          <p><strong>3 tầng Interaction Modeling (Slide 14):</strong> (1) <em>User interaction</em> &rarr; xác định yêu cầu người dùng; (2) <em>System-to-system interaction</em> &rarr; làm lộ các vấn đề giao tiếp liên hệ thống; (3) <em>Component interaction</em> &rarr; đánh giá cấu trúc đề xuất có đạt hiệu năng và độ tin cậy không.</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Use Case Modeling (Slides 15–19)</h5>
              <p>Mỗi <strong>Use case</strong> đại diện cho một tác vụ rời rạc có tương tác bên ngoài với hệ thống. <strong>Actor</strong> có thể là <em>con người (role)</em> hoặc <em>hệ thống khác</em> (VD trong ca sử dụng <code>Transfer data</code> của Mentcare: cả <code>Medical receptionist</code> và <code>Patient record system PRS</code> đều là Actors!).<br>
              Sơ đồ Use Case chỉ cho cái nhìn tổng quan nên <strong>bắt buộc phải đi kèm Bảng đặc tả kịch bản (Tabular Use-Case Scenario — Slide 18–19)</strong> gồm: <code>Actors</code>, <code>Description</code>, <code>Trigger</code>, <code>Preconditions</code>, <code>Postconditions</code>, <code>Normal Flow</code>, <code>Alternative Flows</code> (nhánh hợp lệ khác, VD chọn tháng khác ở bước 3a) và <code>Exceptions</code> (ngoại lệ/lỗi, VD không có sự kiện ở bước 4a).</p>
            </div>
            <div class="info-card">
              <h5>Sequence Diagrams (Slides 20–25)</h5>
              <p>Mô tả <strong>trình tự thời gian (time-ordered sequence)</strong> của các tương tác giữa Actors và các Objects bên trong hệ thống trong một Use Case cụ thể:</p>
              <ul>
                <li>Actors và Objects đặt ở hàng ngang trên cùng, kéo đường thẳng đứng chấm đứt (<em>lifeline</em>) và hình chữ nhật kích hoạt (<em>activation bar</em>).</li>
                <li>Thông điệp gọi đồng bộ/bất đồng bộ là mũi tên ngang có chú thích tên hàm/tham số; trả kết quả là mũi tên nét đứt; khối điều kiện/lặp đặt trong khung <code>alt</code> / <code>opt</code> / <code>loop</code>.</li>
                <li><em>So với Collaboration/Communication Diagram (Slides 47–48):</em> Sequence nhấn mạnh <strong>trình tự thời gian</strong>, còn Communication nhấn mạnh <strong>liên kết cấu trúc mạng lưới</strong> giữa các đối tượng (đánh số thứ tự 1, 1.1, 1.2...).</li>
              </ul>
            </div>
          </div>
        `,
        keyTakeaway: "Trong Use Case Tabular Description (như ví dụ 'Search club events' Slide 19): Alternative Flow là luồng thay thế vẫn dẫn tới hoàn thành mục tiêu của Actor (chọn tháng khác rồi quay lại bước 3 Normal Flow), còn Exception là nhánh xử lý khi mục tiêu không thể thực hiện bình thường (không có sự kiện nào trong ngày chọn)."
      },
      {
        id: "se-ch5-s3",
        title: "4.3. Structural Perspective: Class Diagrams vs. Database Diagrams",
        slideRef: "Chapter 5 • Slides 26–33",
        content: `
          <p><strong>Structural models</strong> biểu diễn tổ chức của hệ thống theo các thành phần cấu thành và mối quan hệ giữa chúng — có thể là <em>static models</em> (cấu trúc thiết kế tĩnh) hoặc <em>dynamic models</em> (tổ chức các tiến trình/luồng lúc chạy).</p>
          <h4>Các quan hệ cốt lõi trong UML Class Diagram (Slides 28–32):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Loại Quan hệ</th><th>Ký hiệu UML &amp; Bản chất ngữ nghĩa</th><th>Ví dụ chuẩn Mentcare</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Association</strong></td><td>Đường thẳng nối 2 lớp kèm tên liên kết và <strong>bội số (multiplicity)</strong> như <code>1</code>, <code>1..*</code>, <code>0..1</code>, <code>*</code>.</td><td><code>1 Patient</code> liên kết với <code>1..* Consultation</code>; <code>1..4 Doctor</code> tham gia <code>Consultation</code>.</td></tr>
                <tr><td><strong>Generalization</strong><br>(Inheritance)</td><td>Mũi tên tam giác rỗng hướng từ lớp con (<em>subclass</em>) lên lớp cha tổng quát (<em>superclass</em>) — kế thừa cả attributes lẫn operations.</td><td><code>HospitalDoctor</code> và <code>GeneralPractitioner</code> kế thừa từ <code>Doctor</code>.</td></tr>
                <tr><td><strong>Aggregation</strong><br>(Has-a lỏng)</td><td>Hình thoi <strong>rỗng</strong> ở phía Whole (tổng thể). Phần con (Part) vẫn có thể <strong>tồn tại độc lập</strong> khi Whole bị hủy.</td><td><code>PatientRecord</code> chứa tập hợp các <code>Consultation</code> / <code>Department</code> có các <code>Doctor</code>.</td></tr>
                <tr><td><strong>Composition</strong><br>(Part-of chặt)</td><td>Hình thoi <strong>đặc (đen)</strong> ở phía Whole. Vòng đời của Part gắn chặt với Whole — hủy Whole thì Part bị hủy theo.</td><td><code>Invoice</code> bao gồm các <code>InvoiceLineItem</code>; <code>Hospital</code> chứa các <code>Ward</code> vật lý.</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Đối chiếu Class Diagrams vs. Database (ERD) Diagrams (Slide 33):</h4>
          <ul>
            <li><strong>Class Diagram (OOP):</strong> Đóng gói cả <strong>dữ liệu (attributes) + hành vi (operations/methods)</strong>, hỗ trợ đa hình, kế thừa, interface, và tồn tại cả cho các đối tượng chỉ sống trên RAM (UI controllers, services) không lưu xuống DB.</li>
            <li><strong>Database / ER Diagram:</strong> Chỉ mô hình hóa <strong>cấu trúc lưu trữ dữ liệu bền vững</strong> (Entities / Tables, Columns, Primary Keys, Foreign Keys, chuẩn hóa 3NF). Khi nào cần cả hai? Với các hệ thống hướng đối tượng lớn có CSDL quan hệ, cần Class Diagram để thiết kế logic phần mềm và ERD để tối ưu schema lưu trữ vật lý (ánh xạ qua ORM).</li>
          </ul>
        `,
        examTrap: "Nhớ kỹ ký hiệu hình thoi trong Class Diagram: Hình thoi luôn nằm ở đầu lớp TỔNG THỂ (Whole), KHÔNG nằm ở đầu lớp thành phần con (Part)! Hình thoi RỖNG = Aggregation (con sống độc lập được); hình thoi ĐẶC = Composition (cha mất thì con mất theo)."
      },
      {
        id: "se-ch5-s4",
        title: "4.4. Behavioral Perspective: Data-Driven vs. Event-Driven & Superstates",
        slideRef: "Chapter 5 • Slides 34–45 & 49–50",
        content: `
          <p><strong>Behavioral models</strong> mô tả hành vi động của hệ thống khi đang chạy lúc phản ứng lại một <strong>kích thích (stimulus)</strong> từ môi trường. Có đúng <strong>2 loại kích thích</strong> dẫn tới 2 phong cách mô hình hóa:</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>1. Data-Driven Modeling (Slides 36–38)</h5>
              <p><strong>Stimulus = Data</strong> (dữ liệu đến cần được xử lý qua chuỗi bước biến đổi đầu vào &rarr; đầu ra, phổ biến ở các hệ thống nghiệp vụ <em>business data-processing systems</em>).<br>
              <strong>Ký pháp:</strong><br>
              - <em>Data-Flow Diagrams (DFD):</em> Truyền thống nhưng <strong>KHÔNG thuộc chuẩn UML!</strong><br>
              - <strong>UML Activity Diagrams</strong> (có thể chia <em>Swimlanes</em> theo actor/component, ví dụ luồng cảm biến <code>Blood sugar sensor &rarr; Compute insulin &rarr; Pump control</code> Slide 37) hoặc <em>Sequence Diagrams</em> xử lý đơn hàng đầu-cuối (Slide 38).</p>
            </div>
            <div class="info-card">
              <h5>2. Event-Driven Modeling (Slides 39–43)</h5>
              <p><strong>Stimulus = Events</strong> (sự kiện bên trong hoặc bên ngoài kích hoạt chuyển trạng thái, ít xử lý dữ liệu phức tạp, cực kỳ phổ biến ở <strong>hệ thống thời gian thực / nhúng — real-time systems</strong>).<br>
              <strong>Giả định cốt lõi:</strong> Hệ thống có một <strong>số hữu hạn các trạng thái (finite number of states)</strong> và các sự kiện (stimuli) gây ra sự chuyển tiếp từ trạng thái này sang trạng thái khác.<br>
              <strong>Ký pháp UML:</strong> <strong>State Diagram (Statechart)</strong> với các hành động <code>do/</code> bên trong trạng thái và <code>Event [Guard]</code> trên cung chuyển.</p>
            </div>
          </div>
          <h4>Case Study Kinh điển: Lò vi sóng (Microwave Oven) &amp; Khái niệm Superstate (Slides 40–43):</h4>
          <ul>
            <li><strong>Các trạng thái chính:</strong> <code>Waiting</code> (hiển thị giờ) &rarr; bấm nút công suất sang <code>Half power</code> (300W) hoặc <code>Full power</code> (600W) &rarr; bấm <code>Timer</code> + <code>Number</code> sang <code>Set time</code> &rarr; kiểm tra công tắc cửa: nếu <code>Door open</code> vào <code>Disabled</code> (đèn sáng, báo 'Not ready'), nếu <code>Door closed</code> vào <code>Enabled</code> (đèn tắt, báo 'Ready to cook') &rarr; bấm <code>Start</code> vào <code>Operation</code> (nấu, đếm ngược, hết giờ kêu buzzer 5s báo 'Cooking complete'). Bấm <code>Cancel</code> ở bất kỳ đâu hoặc hoàn tất sẽ quay về <code>Waiting</code>.</li>
            <li><strong>Superstate (Trạng thái siêu cấp / Composite State — Slide 41):</strong> Khi hệ thống lớn, số lượng trạng thái bùng nổ làm sơ đồ rối rắm. Một <strong>Superstate</strong> đóng gói (<em>encapsulates</em>) nhiều trạng thái con bên trong: nhìn ở sơ đồ mức cao nó giống như <strong>một trạng thái đơn lẻ</strong> (VD gom toàn bộ quá trình nấu <code>Checking &rarr; Cook &rarr; Alarm &rarr; Done</code> vào một Superstate <code>Operation</code>), và khi cần sẽ bung chi tiết ra một sơ đồ riêng. Mọi cung sự kiện thoát chung (như mở cửa <code>Door open &rarr; Disabled</code> hay bấm <code>Cancel &rarr; Waiting</code>) chỉ cần nối <strong>1 mũi tên duy nhất</strong> từ viền của Superstate <code>Operation</code> thay vì lặp lại từ từng trạng thái con!</li>
          </ul>
        `,
        examTrap: "Hai câu hỏi bẫy rất hay ra ở Chương 5: (1) 'Data-Flow Diagram (DFD) có phải là một sơ đồ trong chuẩn UML không?' -> KHÔNG (Not UML! Trong UML ta dùng Activity Diagram để thay thế DFD); (2) 'Superstate dùng để làm gì trong State Diagram?' -> Để gom nhóm/ẩn bớt chi tiết nhiều trạng thái con ở mức trừu tượng cao và dùng chung các chuyển tiếp ngoại lệ (như Cancel/Door open)."
      }
    ]
  },
  {
    id: "ch7",
    number: "Chapter 7",
    title: "Architectural Design",
    titleVi: "Thiết kế Kiến trúc: 4+1 Views, Architectural Patterns & App Architectures",
    slidesCount: 51,
    loTags: ["CO3001", "L.O.5"],
    summary: "Kiến trúc ở quy mô nhỏ vs lớn, chiến lược kiến trúc cho 5 đặc tính phi chức năng, Mô hình 4+1 Views của Kruchten ánh xạ sang UML, 5 Architectural Patterns cốt lõi (MVC, Layered, Repository, Client-Server, Pipe & Filter), Monolithic vs Microservices và Kiến trúc ứng dụng (Transaction, Information Systems, Compiler).",
    sections: [
      {
        id: "se-ch7-s1",
        title: "5.1. Architectural Design Decisions & Non-Functional Trade-offs",
        slideRef: "Chapter 7 • Slides 3–13",
        content: `
          <p><strong>Architectural Design</strong> là cầu nối then chốt giữa thiết kế và kỹ nghệ yêu cầu, xác định các thành phần cấu trúc chính và mối quan hệ giữa chúng (tối đa hóa <strong>Cohesion</strong> bên trong module và tối thiểu hóa <strong>Coupling</strong> giữa các modules — Slide 10). Ngay cả trong <strong>Agile</strong>, vẫn cần thiết kế một kiến trúc tổng thể ở giai đoạn sớm vì <em>refactoring lại kiến trúc hệ thống thường rất đắt đỏ (Slide 4)</em>.</p>
          <ul>
            <li><strong>Architecture in the small vs. in the large (Slide 6):</strong> <em>In the small</em> quan tâm kiến trúc từng chương trình đơn lẻ; <em>In the large</em> quan tâm hệ thống doanh nghiệp phức tạp gồm nhiều hệ thống con. Yêu cầu chức năng (FR) có thể cài đặt trong từng component riêng lẻ, nhưng <strong>yêu cầu phi chức năng (NFR) phụ thuộc trực tiếp vào toàn bộ kiến trúc hệ thống</strong>!</li>
            <li><strong>3 Lợi ích của Kiến trúc Tường minh (Explicit Architecture — Slide 7):</strong> (1) <strong>Stakeholder communication</strong> (trọng tâm thảo luận); (2) <strong>System analysis</strong> (phân tích khả năng đạt NFR); (3) <strong>Large-scale reuse</strong> (tái sử dụng kiến trúc cho cả dòng sản phẩm — <em>product-line architectures</em>).</li>
          </ul>
          <h4>Chiến lược Thiết kế Kiến trúc cho 5 Thuộc tính Phi chức năng &amp; Sự Đánh đổi (Slide 13):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Đặc tính Hệ thống (NFR)</th><th>Quyết định Thiết kế Kiến trúc Chuẩn (Slide 13)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Performance</strong> (Hiệu năng)</td><td>Cô lập các thao tác trọng yếu (<em>localize critical operations</em>) và giảm thiểu giao tiếp qua mạng. Dùng <strong>ít thành phần hạt thô (large / coarse-grain components)</strong> thay vì hạt mịn.</td></tr>
                <tr><td><strong>Security</strong> (Bảo mật)</td><td>Dùng <strong>kiến trúc phân tầng (layered architecture)</strong>, đặt các tài sản quan trọng nhất (<em>critical assets</em>) ở các tầng sâu bên trong cùng nhiều lớp bảo vệ.</td></tr>
                <tr><td><strong>Safety</strong> (An toàn sinh mạng)</td><td>Cô lập các tính năng an toàn sống còn (<em>safety-critical features</em>) vào một <strong>số lượng nhỏ các hệ thống con</strong> để giảm chi phí thẩm định và cô lập lỗi.</td></tr>
                <tr><td><strong>Availability</strong> (Tính sẵn sàng)</td><td>Bổ sung các <strong>thành phần dư thừa (redundant components)</strong> và cơ chế chịu lỗi (<em>fault tolerance</em>) có khả năng thay thế nóng mà không dừng hệ thống.</td></tr>
                <tr><td><strong>Maintainability</strong> (Dễ bảo trì)</td><td>Dùng các <strong>thành phần hạt mịn, độc lập, dễ thay thế (fine-grain, replaceable components)</strong> và tách rời người tạo dữ liệu khỏi người tiêu thụ dữ liệu.</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Xung đột kiến trúc kinh điển nhất trong đề thi CO3001 (Slide 13): Muốn tối ưu PERFORMANCE phải dùng 'large-grain components' (để giảm chi phí giao tiếp liên thành phần), nhưng muốn tối ưu MAINTAINABILITY lại phải dùng 'fine-grain, replaceable components'! Hai mục tiêu này đối nghịch trực tiếp với nhau."
      },
      {
        id: "se-ch7-s2",
        title: "5.2. Kruchten's 4+1 View Model of Software Architecture & UML Mapping",
        slideRef: "Chapter 7 • Slides 14–18",
        content: `
          <p>Sơ đồ hộp-và-đường (<em>box-and-line diagrams</em> — Slide 8) tuy hữu ích để giao tiếp sơ bộ nhưng thiếu ngữ nghĩa rõ ràng, và không một mô hình đơn lẻ nào biểu diễn nổi mọi góc nhìn kiến trúc. <strong>Philippe Kruchten (1995)</strong> đề xuất <strong>Mô hình 4+1 Góc nhìn (4+1 View Model)</strong>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Góc nhìn (View)</th><th>Ý nghĩa kiến trúc cốt lõi (Slide 17)</th><th>Ánh xạ Sơ đồ UML chuẩn (Slide 18)</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Logical View</strong></td>
                  <td>Biểu diễn các trừu tượng hóa chính của hệ thống dưới dạng các đối tượng hoặc lớp đối tượng phục vụ yêu cầu người dùng.</td>
                  <td><strong>Class diagram, Communication diagram, Sequence diagram</strong> (và State diagram).</td>
                </tr>
                <tr>
                  <td><strong>2. Process View</strong></td>
                  <td>Biểu diễn cách hệ thống được cấu thành từ các tiến trình tương tác lúc thực thi (<em>at run-time</em>) — giúp đánh giá concurrency, performance, availability.</td>
                  <td><strong>Activity diagram</strong> (biểu diễn luồng tiến trình song song / đồng bộ).</td>
                </tr>
                <tr>
                  <td><strong>3. Development View</strong></td>
                  <td>Biểu diễn cách phần mềm được phân rã thành các modules/packages để các lập trình viên và nhóm phát triển xây dựng.</td>
                  <td><strong>Component diagram, Package diagram</strong>.</td>
                </tr>
                <tr>
                  <td><strong>4. Physical View</strong></td>
                  <td>Biểu diễn phần cứng hệ thống và cách các thành phần phần mềm được phân bổ/triển khai trên các bộ xử lý qua mạng.</td>
                  <td><strong>Deployment diagram</strong>.</td>
                </tr>
                <tr>
                  <td><strong>+1. Scenarios</strong></td>
                  <td>Gắn kết cả 4 góc nhìn trên thông qua các kịch bản sử dụng thực tế đầu-cuối.</td>
                  <td><strong>Use-case</strong> (Use-case diagrams &amp; scenarios).</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bảng ánh xạ Slide 18 của thầy Anh & thầy Thơ là câu hỏi trắc nghiệm 'ăn điểm chắc' nếu nhớ kỹ: Logical -> Class/Communication/Sequence; Process -> Activity diagram; Development -> Component/Package diagram; Physical -> Deployment diagram; (+1) Scenarios -> Use-case!"
      },
      {
        id: "se-ch7-s3",
        title: "5.3. Five Architectural Patterns & Monolithic vs. Microservices",
        slideRef: "Chapter 7 • Slides 19–36",
        content: `
          <p><strong>Architectural Pattern</strong> là mô tả chuẩn hóa về thực hành thiết kế tốt đã được kiểm chứng trong nhiều môi trường, luôn kèm theo chỉ dẫn <em>khi nào nên dùng</em> và <em>khi nào không nên dùng</em>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Mẫu Kiến trúc</th><th>Cơ chế &amp; Khi nào sử dụng</th><th>Ưu điểm chính</th><th>Nhược điểm / Đánh đổi</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>MVC</strong><br>(Slides 21–22)</td>
                  <td>Tách dữ liệu &amp; nghiệp vụ (<code>Model</code>), hiển thị (<code>View</code>) và điều phối tương tác người dùng (<code>Controller</code>). Dùng khi có nhiều cách xem/tương tác cùng một dữ liệu.</td>
                  <td>Dữ liệu đổi độc lập với giao diện; nhiều Views hiển thị đồng bộ cùng một Model.</td>
                  <td>Tăng độ phức tạp và lượng code thừa nếu mô hình dữ liệu và tương tác quá đơn giản.</td>
                </tr>
                <tr>
                  <td><strong>Layered</strong><br>(Slides 23–24)</td>
                  <td>Tổ chức theo tầng chồng lên nhau; mỗi tầng chỉ cung cấp dịch vụ cho tầng ngay trên nó (VD hệ thống <em>iLearn</em> 4 tầng). Dùng khi xây tính năng mới trên hệ thống cũ, chia nhiều team, hoặc cần <strong>multi-level security</strong>.</td>
                  <td>Thay thế trọn một tầng dễ dàng nếu giữ nguyên interface; có thể đặt cơ chế bảo mật ở từng tầng.</td>
                  <td>Khó giữ tách biệt sạch tuyệt đối (tầng cao đôi khi phải gọi xuyên tầng thấp); <strong>suy giảm hiệu năng</strong> do qua nhiều lớp thông dịch.</td>
                </tr>
                <tr>
                  <td><strong>Repository</strong><br>(Slides 25–27)</td>
                  <td>Mọi dữ liệu nằm ở một <strong>kho trung tâm (central repository)</strong>; các components không gọi trực tiếp nhau mà chỉ tương tác qua Repository (VD bộ công cụ <em>IDE</em> dùng chung kho thiết kế). Dùng khi sinh khối lượng dữ liệu lớn lưu dài hạn.</td>
                  <td>Các components độc lập cao (không cần biết sự tồn tại của nhau); quản lý/sao lưu dữ liệu nhất quán tại một nơi.</td>
                  <td>Repository là <strong>Single Point of Failure (SPOF)</strong>; giao tiếp mọi thứ qua kho có thể kém hiệu quả và khó phân tán kho qua nhiều máy.</td>
                </tr>
                <tr>
                  <td><strong>Client–Server</strong><br>(Slides 28–29)</td>
                  <td>Hệ thống chia thành các <em>Servers</em> độc lập cung cấp dịch vụ (Catalog, Video, Picture, Web server) và các <em>Clients</em> gọi dịch vụ qua mạng. Dùng khi truy cập DB dùng chung từ nhiều nơi hoặc tải biến động (nhân bản server).</td>
                  <td>Dễ phân tán servers qua mạng; dịch vụ dùng chung (VD in ấn, xác thực) phục vụ mọi clients.</td>
                  <td>Mỗi server riêng lẻ là một <strong>SPOF</strong> và dễ bị tấn công DoS; hiệu năng khó đoán vì phụ thuộc băng thông mạng; khó quản trị nếu servers thuộc nhiều tổ chức.</td>
                </tr>
                <tr>
                  <td><strong>Pipe and Filter</strong><br>(Slides 30–31)</td>
                  <td>Dữ liệu chảy qua các ống (<em>pipes</em>) nối chuỗi các bộ biến đổi rời rạc (<em>filters</em>) — VD xử lý hóa đơn: <em>Read invoices &rarr; Identify payments &rarr; Issue receipts / Send reminders</em>. Dùng cho <strong>batch / data processing</strong>.</td>
                  <td>Dễ hiểu, khớp luồng nghiệp vụ, dễ tái sử dụng filter và dễ mở rộng bằng cách gắn thêm filter mới; chạy tuần tự hoặc đồng thời.</td>
                  <td>Phải thống nhất chung định dạng truyền dữ liệu; mỗi filter tốn <strong>chi phí parse/unparse</strong> đầu vào/ra; <strong>không phù hợp cho hệ thống tương tác GUI thời gian thực (interactive systems)!</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>Đối chiếu Monolithic vs. Microservices Architecture (Slide 36):</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>Monolithic Architecture</h5>
              <ul>
                <li>Đơn giản để phát triển, kiểm thử toàn khối và triển khai ban đầu; chi phí đầu tư ban đầu thấp hơn.</li>
                <li>Một codebase duy nhất và <strong>một CSDL dùng chung (one shared database)</strong>; gắn kết nội bộ chặt (<em>Interconnectivity</em>).</li>
                <li><em>Hạn chế:</em> Thay đổi code ảnh hưởng toàn hệ thống; khó mở rộng (scale) hoặc nâng cấp công nghệ từng phần; <strong>một lỗi/bug nhỏ có thể làm sập toàn bộ hệ thống</strong>.</li>
              </ul>
            </div>
            <div class="info-card">
              <h5>Microservices Architecture</h5>
              <ul>
                <li>Mỗi microservice tự chủ (<em>Autonomy</em>), có <strong>codebase riêng và database riêng</strong>, giao tiếp qua APIs.</li>
                <li>Thay đổi chỉ ảnh hưởng service đó; cực kỳ dễ mở rộng (scalable) độc lập; lỗi ở một service phụ được cô lập (<em>shielded</em>), không đánh sập toàn hệ thống (phù hợp nền tảng Streaming như Netflix/Hulu — Slide 33).</li>
                <li><em>Đánh đổi:</em> Phức tạp và đắt đỏ hơn khi phát triển, triển khai và đặc biệt là kiểm thử tích hợp toàn hệ thống.</li>
              </ul>
            </div>
          </div>
        `,
        keyTakeaway: "Cả Repository lẫn mỗi Server đơn lẻ trong Client-Server đều mang nhược điểm 'Single Point of Failure (SPOF)', trong khi nhược điểm đặc trưng nhất của Pipe-and-Filter là 'parsing/unparsing overhead' và không hỗ trợ tương tác giao diện người dùng (interactive UI)."
      },
      {
        id: "se-ch7-s4",
        title: "5.4. Application Architectures & Compiler Case Study",
        slideRef: "Chapter 7 • Slides 37–51",
        content: `
          <p><strong>Generic Application Architecture</strong> là kiến trúc mẫu cho một dòng ứng dụng cùng miền nghiệp vụ, dùng làm điểm khởi đầu thiết kế, design checklist, cách chia việc cho team và đánh giá tái sử dụng. Ba họ ứng dụng tiêu biểu (Slide 40):</p>
          <ol>
            <li><strong>Transaction processing applications (Slides 41–45):</strong> Ứng dụng lấy CSDL làm trung tâm xử lý các giao dịch bất đồng bộ qua <em>Transaction Manager</em> (VD hệ thống <strong>ATM</strong>: <em>Input &rarr; Process &rarr; Output</em>). Các <strong>Information Systems</strong> (như <code>Mentcare</code> hay Web-based multi-tier systems) là hệ thống giao dịch tổ chức theo <strong>4 tầng chuẩn</strong>: <code>User interface (Web browser) &rarr; User communications (Web server) &rarr; Information retrieval &amp; app logic (Application server) &rarr; System database (Database server)</code>.</li>
            <li><strong>Event processing systems:</strong> Hành động phụ thuộc việc diễn giải sự kiện môi trường (game, real-time systems, trình soạn thảo).</li>
            <li><strong>Language processing systems (Slides 46–49):</strong> Nhận ngôn ngữ tự nhiên/nhân tạo làm đầu vào, dịch sang biểu diễn khác thông qua <em>Translator</em> và thực thi trên <em>Abstract machine / Interpreter</em>.</li>
          </ol>
          <h4>Phân tích Kiến trúc Trình biên dịch (Compiler): Pipe-and-Filter vs. Repository (Slides 48–49):</h4>
          <p>6 thành phần cốt lõi của một Compiler: (1) <strong>Lexical analyzer</strong> (tách từ tố/tokens), (2) <strong>Syntax analyzer</strong> (kiểm tra cú pháp), (3) <strong>Semantic analyzer</strong> (kiểm tra ngữ nghĩa dựa trên cây cú pháp và bảng ký hiệu), (4) <strong>Code generator</strong> (duyệt cây cú pháp sinh mã máy), cùng 2 cấu trúc dữ liệu trung tâm là (5) <strong>Symbol table</strong> và (6) <strong>Syntax tree</strong>.</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Compiler kiểu Pipe-and-Filter</h5>
              <p>Luồng chạy một chiều tuần tự dạng batch: <code>Lexical &rarr; Syntax &rarr; Semantic &rarr; Code generation</code> (cùng tham chiếu <em>Symbol table</em>).<br>
              <strong>Phù hợp cho:</strong> Trình biên dịch dòng lệnh chạy tự động (batch compilation như <code>gcc</code>) không có tương tác chỉnh sửa trực tiếp của người dùng.</p>
            </div>
            <div class="info-card">
              <h5>Compiler trong IDE kiểu Repository</h5>
              <p>Đặt <strong>Symbol table + Abstract syntax tree</strong> vào một <strong>Central Repository</strong>; các công cụ <em>Lexical/Syntax/Semantic analyzer, Pretty-printer, Syntax-directed editor, Optimizer, Code generator</em> cùng đọc/ghi quanh kho này.<br>
              <strong>Phù hợp cho:</strong> Môi trường phát triển tích hợp <strong>IDE tương tác</strong> (sửa 1 dòng code trên Editor chỉ cần phân tích lại nhánh cây cú pháp thay đổi mà không phải parse lại toàn bộ file!).</p>
            </div>
          </div>
        `,
        examTrap: "Đề thi rất thích hỏi bài toán Compiler (Slide 49): Biên dịch hàng loạt không tương tác (batch compiler) -> chọn Pipe-and-Filter; nhưng tích hợp trình biên dịch vào IDE có Editor/Debugger/Pretty-printer tương tác thời gian thực trên cùng cây cú pháp AST -> BẮT BUỘC chọn Repository Architecture!"
      }
    ]
  },
  {
    id: "ch8",
    number: "Chapter 8",
    title: "Implementation, Refactoring & Inspection",
    titleVi: "Hiện thực Mã nguồn, Code Smells, Tái cấu trúc & Thanh tra Mã",
    slidesCount: 46,
    loTags: ["CO3001", "L.O.6"],
    summary: "Quy tắc vàng của Hiện thực hóa (Unit Implementation + Integration), chuẩn đặt tên & đóng gói, xử lý ngoại lệ, nhận diện 7 Code Smells kinh điển & kỹ thuật Refactoring tương ứng, bảng thực nghiệm Testing vs Code Inspection (Slide 38) và Checklist Thanh tra mã 5 tầng.",
    sections: [
      {
        id: "se-ch8-s1",
        title: "6.1. Implementation Principles, Coding Standards & Exception Handling",
        slideRef: "Chapter 8 • Slides 3–15",
        content: `
          <p><strong>Định nghĩa (Slide 3):</strong> <code>Implementation = Unit Implementation + Integration</code> (trong đó <em>Unit</em> là phần nhỏ nhất được bảo trì độc lập).<br>
          <strong>Golden Rule (Slide 4):</strong> <em>Requirements</em> thỏa mãn <strong>Customers</strong> &rarr; <em>Design</em> chỉ bám theo <strong>Requirements</strong> &rarr; <em>Implement</em> chỉ bám theo <strong>Design</strong> &rarr; <em>Test</em> đối chiếu lại cả <strong>Design và Requirements</strong>!</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>6 Bước Hiện thực Mã &amp; Đóng gói (Slides 6–8)</h5>
              <p><strong>Quy trình 6 bước:</strong> (1) Plan structure &amp; residual design &rarr; (2) <strong>Self-inspect design</strong> &rarr; (3) Type code &rarr; (4) <strong>Self-inspect code</strong> &rarr; (5) Compile &rarr; (6) Test.<br>
              <strong>"Think Globally, Program Locally" (Slide 8):</strong> Giữ mọi thành phần <em>cục bộ nhất và vô hình nhất có thể (as local &amp; as invisible as possible)</em>. Luôn để attributes là <code>private</code> (hạn chế để <code>protected</code> vì trao quyền truy cập trực tiếp cho lớp con dễ phá vỡ tính đóng gói!), dùng <code>final</code>/<code>abstract</code> để cưỡng chế đúng ý đồ thiết kế.</p>
            </div>
            <div class="info-card">
              <h5>Chuẩn Đặt tên, Hằng số &amp; Ngoại lệ (Slides 9–15)</h5>
              <ul>
                <li><strong>Naming (Slide 10):</strong> Class viết hoa chữ đầu (<code>EncounterCast</code>); biến/hàm camelCase (<code>cylinderLength</code>); hằng viết hoa toàn bộ (<code>MAX_N</code>); thuộc tính lớp có gạch dưới (<code>_timeOfDay</code>); hàm truy xuất <code>get...</code>, <code>set...</code>, <code>is...</code>.</li>
                <li><strong>Constants &amp; Init (Slides 14–15):</strong> Cân nhắc dùng hàm <code>getMaxCharsInName()</code> thay vì hằng <code>final</code> cứng nếu giá trị tương lai có thể đổi. Luôn khởi tạo thuộc tính rõ ràng (<code>_balance = 0</code>), nhưng tránh <code>new Customer(...)</code> cứng ngay tại dòng khai báo thuộc tính gây khó bảo trì!</li>
                <li><strong>Exceptions (Slide 9):</strong> Chỉ <code>catch</code> ngoại lệ nào bạn biết cách xử lý; không lạm dụng exception thay cho những lỗi logic cần phải bắt bằng kiểm thử. Quy tắc <em>Cay Horstmann</em>: <em>"Nếu phải chọn giữa ném ngoại lệ và tiếp tục tính toán an toàn, hãy tiếp tục nếu có thể."</em></li>
              </ul>
            </div>
          </div>
          <p><strong>Tài liệu hóa Mã nguồn (Slides 11–13):</strong> Header của method cần mô tả <em>what, why, @param, @exception, lý do chọn visibility, known bugs, vị trí test script, pre/post-conditions, thread-safety</em>. Tài liệu hóa thuộc tính phải nêu rõ <strong>bất biến định lượng (quantitative invariants)</strong>, ví dụ <code>1 &lt; _age &lt; 130</code> hoặc <code>36 &lt; _length * _width &lt; 193</code>.</p>
        `,
        keyTakeaway: "Chú ý quy trình 6 bước viết code trên Slide 6: Lập trình viên chuyên nghiệp thực hiện Self-inspect (tự thanh tra) TRƯỚC KHI bấm Compile chứ không phải cứ gõ bừa rồi phó mặc cho trình biên dịch và debugger!"
      },
      {
        id: "se-ch8-s2",
        title: "6.2. Bad Smells in Code & Refactoring Catalog",
        slideRef: "Chapter 8 • Slides 16–35",
        content: `
          <p><strong>Code Smells (Mùi hôi mã nguồn — Slide 17):</strong> Là các dấu hiệu vi phạm nguyên lý thiết kế nền tảng làm giảm chất lượng mã nguồn. <strong>Code smells KHÔNG phải là bugs hay lỗi biên dịch</strong> (chương trình vẫn chạy đúng hiện tại), nhưng làm tăng mạnh nguy cơ phát sinh lỗi và chi phí bảo trì về sau.</p>
          <p><strong>Refactoring (Tái cấu trúc — Slide 24):</strong> Thay đổi cấu trúc nội bộ của mã nguồn mà <strong>KHÔNG làm thay đổi hành vi bên ngoài (without changing external behavior)</strong> nhằm tăng <em>Readability, Consistency, Maintainability</em>. <strong>3 tính chất bắt buộc:</strong> (1) <em>Preserve correctness</em>, (2) <em>One step at a time</em> (từng bước nhỏ), (3) <em>Frequent testing</em> (chạy test liên tục sau mỗi bước).</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Code Smell (Mùi hôi mã)</th><th>Dấu hiệu nhận diện chuẩn theo Slide</th><th>Kỹ thuật Refactoring giải quyết</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Duplicated Code</strong><br>(Slides 25–26)</td>
                  <td>Vi phạm nguyên lý <strong>DRY (Don't Repeat Yourself)</strong>: lặp lại cùng một cấu trúc mã ở các lớp con hoặc thuật toán rẽ nhánh rườm rà.</td>
                  <td><strong>Pull Up Method</strong> (đưa hàm giống nhau từ các lớp con lên lớp cha) hoặc <strong>Substitute Algorithm</strong> (thay chuỗi <code>if</code> rời rạc bằng <code>candidates.contains(...)</code> rõ ràng hơn).</td>
                </tr>
                <tr>
                  <td><strong>2. Long Method &amp; Large Class</strong> (Slides 27–28)</td>
                  <td>Hàm quá dài phải tốn công đọc mới hiểu nó đang làm gì, hoặc lớp phình to ôm đồm quá nhiều việc.</td>
                  <td><strong>Extract Method</strong> (tách đoạn code ra hàm mới và đặt tên theo <strong>"what"</strong> nó làm, không phải "how" — VD <code>printDetails()</code>); với Large Class dùng <strong>Extract Class / Subclass / Interface</strong>.</td>
                </tr>
                <tr>
                  <td><strong>3. Long Parameter List</strong><br>(Slide 29)</td>
                  <td>Danh sách tham số truyền vào hàm quá dài, khó đọc và dễ truyền nhầm thứ tự.</td>
                  <td><strong>Introduce Parameter Object</strong> (gom các tham số liên quan vào một đối tượng).</td>
                </tr>
                <tr>
                  <td><strong>4. Divergent Change</strong><br>(Slide 30)</td>
                  <td><em>"One module is often changed in different ways for different reasons."</em> — Vi phạm trực tiếp <strong>Single Responsibility Principle (SRP)</strong>!</td>
                  <td><strong>Extract Class:</strong> Gom tất cả những gì thay đổi vì cùng một nguyên nhân về chung một lớp riêng biệt.</td>
                </tr>
                <tr>
                  <td><strong>5. Feature Envy</strong><br>(Slide 31)</td>
                  <td>Một hàm trong module A lại <strong>dành nhiều thời gian giao tiếp với hàm/dữ liệu bên trong module B hơn là với chính module A của nó</strong>.</td>
                  <td><strong>Move Method / Move Function</strong> (chuyển hàm đó sang lớp mà nó "thèm khát" dữ liệu nhất để tăng cohesion — <em>give it a dream home</em>).</td>
                </tr>
                <tr>
                  <td><strong>6. Data Clumps</strong><br>(Slide 32)</td>
                  <td>Các cụm biến dữ liệu rời rạc lúc nào cũng "đi thành chùm" bên nhau ở nhiều nơi (VD <code>low, high</code> hoặc <code>startDate, endDate</code>).</td>
                  <td><strong>Introduce Parameter Object</strong> hoặc <strong>Preserve Whole Object</strong> (truyền nguyên <code>plan.withinRange(daysTempRange())</code> thay vì tách <code>low, high</code>).</td>
                </tr>
                <tr>
                  <td><strong>7. Primitive Obsession</strong><br>(Slides 33–35)</td>
                  <td>Lạm dụng kiểu nguyên thủy (<code>int</code>, <code>String</code>, mảng <code>String[]</code>, hằng số) để biểu diễn một thực thể có ý nghĩa trong miền nghiệp vụ (VD lưu địa chỉ bằng mảng <code>String[] address</code>).</td>
                  <td><strong>Replace Data Value / Array with Object</strong> (tạo lớp miền <code>Address</code> đàng hoàng để đóng gói dữ liệu và quy tắc kiểm tra hợp lệ).</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bốn Code Smells cực dễ bị tráo đáp án trong đề trắc nghiệm: Divergent Change = 1 class bị sửa vì NHIỀU LÝ DO khác nhau (vi phạm SRP); Feature Envy = 1 hàm gọi dữ liệu của CLASS KHÁC nhiều hơn class mình; Data Clumps = nhóm biến luôn ĐI CÙNG NHAU khắp các danh sách tham số; Primitive Obsession = dùng int/String/mảng thay vì tạo DOMAIN CLASS (như Address, Money, PhoneNumber)."
      },
      {
        id: "se-ch8-s3",
        title: "6.3. Code Inspection vs. Testing & 5-Part Inspection Checklist",
        slideRef: "Chapter 8 • Slides 36–46",
        content: `
          <p><strong>Software Inspection (Thanh tra tĩnh — Slides 36–37):</strong> Là sự kiểm tra trực quan (<em>visual examination</em>) sản phẩm phần mềm để tìm bất thường (errors, code smells, sai lệch đặc tả, vi phạm coding standards). Nhiều tạo tác <strong>không thể kiểm chứng bằng chạy test</strong> (như SRS, SDD, Pseudocode, User Manual) nhưng hoàn toàn thanh tra được! Tại Google (Slide 41), mọi dòng code trước khi submit đều bắt buộc được review bởi ít nhất 1 kỹ sư khác có chứng nhận <em>readability</em> trên công cụ <em>Mondrian</em>.</p>
          <h4>Bảng Số liệu Thực nghiệm Kinh điển: Testing vs. Inspection Phát hiện Lỗi gì Tốt hơn? (Slide 38)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Loại khiếm khuyết (Defect Types — Slide 38)</th><th>Số lỗi phát hiện bởi Testing</th><th>Số lỗi phát hiện bởi Inspection</th><th>Phương pháp vượt trội</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Uninitialized variables</strong> (Biến chưa khởi tạo)</td><td>1</td><td><strong>4</strong></td><td><strong>Inspection</strong> (gấp 4 lần)</td></tr>
                <tr><td><strong>Illegal behavior, e.g., division by zero</strong> (Hành vi bất hợp lệ lúc chạy, chia cho 0)</td><td><strong>49</strong></td><td>20</td><td><strong>Testing</strong> (vượt trội ở lỗi động runtime!)</td></tr>
                <tr><td><strong>Incorrectly formulated branch conditions</strong> (Viết sai biểu thức điều kiện rẽ nhánh)</td><td>2</td><td><strong>13</strong></td><td><strong>Inspection</strong> (gấp 6.5 lần)</td></tr>
                <tr><td><strong>Missing branches</strong> (Thiếu hẳn nhánh điều kiện và lệnh bên trong)</td><td>4</td><td><strong>10</strong></td><td><strong>Inspection</strong> (vượt trội ở lỗi thiếu logic!)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="grid-2">
            <div class="info-card">
              <h5>So sánh Ưu / Nhược điểm (Slide 40)</h5>
              <p><strong>Testing:</strong> <em>Pros:</em> Tự động hóa được, lặp lại nhất quán, nhanh &amp; khối lượng lớn. <em>Cons:</em> Chỉ là kiểm tra điểm (<em>spot check</em>), chỉ áp dụng cho code chạy được, tốn công viết stubs/drivers.<br>
              <strong>Inspection:</strong> <em>Pros:</em> Áp dụng cho mọi tài liệu, nhìn thấy bức tranh toàn cảnh (<em>complete picture</em>), huy động trí tuệ cả nhóm. <em>Cons:</em> Khó theo dõi tình huống động phức tạp, chậm/khối lượng thấp, phụ thuộc sức tập trung con người (mệt mỏi).</p>
            </div>
            <div class="info-card">
              <h5>Checklist Thanh tra Mã 5 Tầng (Slides 42–46)</h5>
              <ol class="compact-list">
                <li><strong>Classes Overall (C1–C8):</strong> Tên lớp, có nên là <code>abstract</code>/<code>final</code>, tham chiếu SDD/SRS, package, phạm vi <code>private</code> nhất có thể.</li>
                <li><strong>Attributes (A1–A7):</strong> Cần thiết không, <code>static</code>/<code>final</code>, chuẩn tên <code>_attr</code>, <code>private</code>, độc lập nhau, chiến lược khởi tạo.</li>
                <li><strong>Constructors (CO1–CO5):</strong> Tận dụng constructor có sẵn, khởi tạo đủ mọi attributes, gọi <code>super(...)</code>.</li>
                <li><strong>Method Headers (MH1–MH11):</strong> Tên hàm, phạm vi hẹp nhất, mục đích, tham chiếu SRS/SDD, nêu đủ <strong>invariants, pre-conditions, post-conditions</strong>.</li>
                <li><strong>Method Bodies (MB1–MB11):</strong> Khớp pseudocode thiết kế, không giả định vượt quá preconditions, đảm bảo đạt mọi postconditions &amp; giữ vững invariants, <strong>mọi vòng lặp đều dừng (every loop terminates)</strong>, kiểm tra tham số bất hợp lệ.</li>
              </ol>
            </div>
          </div>
        `,
        examTrap: "Ghi nhớ bảng thực nghiệm Slide 38: Testing phát hiện vượt trội các lỗi hành vi động lúc chạy như 'Illegal behavior / division by zero' (49 so với 20), trong khi Inspection phát hiện vượt trội các lỗi cấu trúc tĩnh và thiếu nhánh như 'Uninitialized variables', 'Incorrectly formulated branch conditions' (13 vs 2) và 'Missing branches' (10 vs 4) — vì Testing và Inspection BỔ TRỢ cho nhau chứ không thay thế nhau!"
      }
    ]
  },
  {
    id: "ch9",
    number: "Chapter 9",
    title: "Software Quality & Testing",
    titleVi: "Đảm bảo Chất lượng Phần mềm, Kiểm thử Hộp Đen/Trắng & Kế hoạch Test",
    slidesCount: 59,
    hasTestingLab: true,
    loTags: ["CO3001", "L.O.7"],
    summary: "Chất lượng ISO 9000 (Conformance vs Fitness for use, Process vs Product quality), tâm lý học kiểm thử của Glenford Myers, 3 giai đoạn kiểm thử, Black-box (EP & BVA) vs White-box (Statement, Branch, Path coverage), Regression & Security Testing, Use-Case Testing và Lập Test Plan thực chiến cho hệ thống ATM.",
    sections: [
      {
        id: "se-ch9-s1",
        title: "7.1. Software Quality, Process vs. Product Quality & Myers' Psychology",
        slideRef: "Chapter 9 • Slides 3–18",
        content: `
          <p><strong>Định nghĩa Chất lượng (ISO 8402 / ISO 9000 — Slide 5):</strong> Mức độ mà tập các đặc tính vốn có thỏa mãn các nhu cầu đã nêu hoặc ngầm định, xoay quanh 2 trụ cột và 3 khía cạnh (<em>product, process, resources</em>):</p>
          <ul>
            <li><strong>Conformance to requirements:</strong> Quy trình và sản phẩm tuân thủ đúng đặc tả văn bản đã viết.</li>
            <li><strong>Fitness for use:</strong> Sản phẩm thực sự sử dụng tốt đúng như mục đích mong đợi trong thực tế.</li>
            <li><strong>Process Quality vs. Product Quality (Slides 6–8):</strong> Trong thảm họa rơi máy bay <strong>Airbus A400M (2015)</strong>, hộp đen chứng minh thân vỏ máy bay không có lỗi kết cấu (<em>no structural defects</em>), nhưng có lỗ hổng nghiêm trọng trong <strong>quy trình lắp ráp cuối và quy trình kiểm thử trước khi bay</strong> &rarr; Chất lượng quy trình kém tất yếu dẫn tới thảm họa sản phẩm!</li>
          </ul>
          <div class="grid-2">
            <div class="info-card">
              <h5>Bản chất &amp; 2 Mục tiêu Kiểm thử (Slides 12–13)</h5>
              <p><strong>Định luật Dijkstra (Slide 12):</strong> <em>"Testing can reveal the PRESENCE of errors, NOT their ABSENCE."</em> (Kiểm thử chỉ chứng minh có lỗi chứ không bao giờ chứng minh phần mềm sạch lỗi 100%!).<br>
              <strong>2 Mục tiêu (Slide 13):</strong><br>
              1. <strong>Validation testing:</strong> Chứng minh cho khách hàng/dev thấy phần mềm đáp ứng yêu cầu (dùng các ca kiểm thử phản ánh cách sử dụng thông thường).<br>
              2. <strong>Defect testing:</strong> Khám phá các tình huống phần mềm chạy sai, không mong muốn hoặc lệch đặc tả (dùng dữ liệu khắc nghiệt, bất thường để cố tình đánh sập/làm lộ lỗi).</p>
            </div>
            <div class="info-card">
              <h5>Tâm lý học Kiểm thử — Glenford Myers (Slides 15–16)</h5>
              <ul>
                <li><em>"A program is its programmer's baby!"</em> — Tự tìm lỗi trong code của chính mình khó như tìm khuyết điểm ở đứa con mình đẻ ra &rarr; Tốt nhất nên có <strong>tester độc lập</strong> giàu kỹ năng và mang một <em>"diabolical mind"</em> (tư duy "ác quỷ" chuyên nghĩ cách phá phần mềm).</li>
                <li><strong>Định nghĩa kinh điển của G. Myers (1979):</strong> <em>"Testing is the process of executing a program with the <strong>intention of finding errors</strong>."</em><br>
                Nếu đặt mục tiêu chứng minh chương trình không có lỗi, tiềm thức của bạn sẽ tự động chọn các test cases an toàn và bỏ sót phần lớn lỗi!</li>
              </ul>
            </div>
          </div>
        `,
        examTrap: "Bẫy định nghĩa Myers (Slide 16): Một ca kiểm thử thành công (a successful defect test) theo Glenford Myers là ca kiểm thử LÀM CHƯƠNG TRÌNH BỘC LỘ LỖI (discovers an undiscovered error), KHÔNG PHẢI ca kiểm thử chạy êm ru báo Pass xanh lè! Và nhớ: nếu mục tiêu của bạn là chứng minh 'absence of errors', tiềm thức sẽ vô thức tạo ra các 'safe test cases'."
      },
      {
        id: "se-ch9-s2",
        title: "7.2. Testing Stages & Black-Box Techniques (EP & BVA)",
        slideRef: "Chapter 9 • Slides 19–23 & 27",
        content: `
          <h4>3 Giai đoạn Kiểm thử theo Vòng đời &amp; 3 Mức trong Development Testing (Slides 19–21, 27):</h4>
          <ul>
            <li><strong>1. Development testing</strong> (do chính đội phát triển thực hiện để tìm bugs):
              <ul>
                <li><strong>Unit testing:</strong> Kiểm thử cô lập từng hàm, phương thức hoặc lớp đối tượng (<em>defect testing</em>).</li>
                <li><strong>Component testing:</strong> Tích hợp nhiều units thành composite component &rarr; <strong>tập trung kiểm thử component interfaces</strong> (tham số, bộ nhớ chia sẻ, thủ tục, thông điệp).</li>
                <li><strong>System testing:</strong> Tích hợp toàn hệ thống &rarr; <strong>tập trung kiểm thử tương tác giữa các components (component interactions)</strong> và hành vi nổi lên toàn cục (<em>emergent behavior</em>).</li>
              </ul>
            </li>
            <li><strong>2. Release testing:</strong> Thực hiện bởi một <strong>đội kiểm thử độc lập (separate testing team)</strong> trên một phiên bản hoàn chỉnh trước khi phát hành (chủ yếu là <em>black-box validation testing</em> kiểm tra yêu cầu và hiệu năng/độ tin cậy).</li>
            <li><strong>3. User testing:</strong> Người dùng thật kiểm thử trong chính môi trường của họ (gồm <em>Alpha testing</em> tại chỗ dev, <em>Beta testing</em> phát hành thử nghiệm diện rộng, và <em>Acceptance testing / UAT</em> quyết định nghiệm thu).</li>
          </ul>
          <h4>Kiểm thử Hộp Đen (Black-Box Testing): EP &amp; BVA (Slides 22–23):</h4>
          <p>Dựa hoàn toàn vào đặc tả yêu cầu (<em>from requirements</em>), coi hệ thống là hộp đen không cần nhìn mã nguồn bên trong (còn <strong>Gray-box</strong> kết hợp đặc tả yêu cầu + các phần tử thiết kế chính):</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Equivalence Partitioning (EP — Phân vùng tương đương)</h5>
              <p>Chia miền dữ liệu đầu vào (và đầu ra) thành các phân vùng sao cho chương trình xử lý mọi giá trị trong cùng một phân vùng theo cách giống hệt nhau: gồm các <strong>Valid Equivalence Partitions</strong> và <strong>Invalid Equivalence Partitions</strong>.<br>
              <em>Nguyên tắc:</em> Chọn ít nhất 1 giá trị đại diện ở giữa mỗi phân vùng hợp lệ và mỗi phân vùng không hợp lệ để giảm số lượng test cases mà vẫn phủ đủ logic nghiệp vụ.</p>
            </div>
            <div class="info-card">
              <h5>Boundary Value Analysis (BVA — Phân tích giá trị biên)</h5>
              <p>Lập trình viên hay mắc lỗi nhất tại <strong>ranh giới của các phân vùng</strong> (dùng nhầm <code>&lt;</code> với <code>&le;</code>, off-by-one error).<br>
              <em>Nguyên tắc với miền hợp lệ <code>[min, max]</code>:</em> Kiểm thử ngay tại biên và sát biên:<br>
              - Biên dưới: <code>min - 1</code> (invalid), <code>min</code> (valid), <code>min + 1</code> (valid).<br>
              - Biên trên: <code>max - 1</code> (valid), <code>max</code> (valid), <code>max + 1</code> (invalid).</p>
            </div>
          </div>
        `,
        keyTakeaway: "Học thuộc trọng tâm của 3 mức Development Testing (Slide 20): Unit testing -> chức năng từng object/method; Component testing -> COMPONENT INTERFACES; System testing -> COMPONENT INTERACTIONS & EMERGENT BEHAVIOR!"
      },
      {
        id: "se-ch9-s3",
        title: "7.3. White-Box Coverage, Automated Regression & Security Testing",
        slideRef: "Chapter 9 • Slides 24–26 & 37–46",
        content: `
          <h4>Kiểm thử Hộp Trắng (White-Box / Structural Testing — Slide 24):</h4>
          <p>Dựa trực tiếp vào cấu trúc mã nguồn và đồ thị luồng điều khiển (Control Flow Graph — CFG) với 3 cấp độ độ phủ tăng dần về độ mạnh:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tiêu chuẩn Độ phủ</th><th>Định nghĩa kỹ thuật</th><th>Mối quan hệ bao hàm &amp; Lưu ý bẫy đề thi</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Statement Coverage</strong><br>(Line Coverage)</td>
                  <td>Mọi câu lệnh thực thi được (node) trong chương trình đều được chạy qua ít nhất 1 lần.</td>
                  <td><strong>Yếu nhất!</strong> Với câu lệnh <code>if (cond) { doA(); }</code> (không có <code>else</code>), chỉ cần 1 test case làm <code>cond == true</code> là đạt 100% Statement Coverage nhưng <strong>bỏ sót hoàn toàn nhánh <code>cond == false</code></strong>!</td>
                </tr>
                <tr>
                  <td><strong>2. Branch Coverage</strong><br>(Decision Coverage)</td>
                  <td>Mọi nhánh quyết định (cả <code>True</code> và <code>False</code> của mọi lệnh <code>if</code>, <code>while</code>, <code>switch</code> — mọi cạnh của CFG) đều được đi qua ít nhất 1 lần.</td>
                  <td><strong>100% Branch Coverage &rArr; 100% Statement Coverage</strong> (nhưng chiều ngược lại KHÔNG đúng!). Tuy nhiên vẫn chưa xét tổ hợp giữa các nhánh nối tiếp nhau.</td>
                </tr>
                <tr>
                  <td><strong>3. Path Coverage</strong></td>
                  <td>Mọi đường đi khả dĩ độc lập từ điểm bắt đầu đến điểm kết thúc hàm đều được thực thi.</td>
                  <td><strong>Mạnh nhất</strong> (100% Path &rArr; 100% Branch &rArr; 100% Statement), nhưng khi có vòng lặp số đường đi bùng nổ theo hàm mũ (dùng <em>Cyclomatic Complexity</em> <code>V(G) = E - N + 2</code> cho basis paths).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>Automated Testing, Regression Testing &amp; Security/Non-Functional Testing (Slides 25–46):</h4>
          <ul>
            <li><strong>Automated Unit Testing (Slide 26):</strong> Dùng framework như <strong>JUnit</strong> cấu trúc mỗi test thành 3 phần: <em>Setup</em> (khởi tạo đối tượng &amp; dữ liệu) &rarr; <em>Call</em> (gọi hàm cần test) &rarr; <em>Assertion</em> (so sánh kết quả thực với kỳ vọng).</li>
            <li><strong>Regression Testing (Kiểm thử hồi quy — Slides 25, 46):</strong> Khi chương trình tiến hóa <code>P &rarr; P' &rarr; P''</code> (Add/Delete/Modify), chạy lại toàn bộ bộ test tự động trước khi commit để đảm bảo <strong>thay đổi mới không làm hỏng phần mã cũ đang hoạt động tốt (haven't 'broken' previously working code)</strong>.</li>
            <li><strong>Performance &amp; Security/Privacy Testing (Slides 37–43):</strong> Đo thông lượng <strong>TPS (Transactions Per Second)</strong> theo tải thời gian, Stress testing, Usability/Accessibility (W3C WAI), tuân thủ quyền riêng tư <strong>GDPR</strong>, và kiểm thử bảo mật theo <strong>3 tầng mối đe dọa (Slide 40)</strong>:
              <ul>
                <li><strong>Threats against the Network:</strong> <em>Spoofed packets</em>, DoS, nghe lén kết nối.</li>
                <li><strong>Threats against the Host:</strong> <em>Buffer overflows, illicit paths</em>, leo thang đặc quyền hệ điều hành.</li>
                <li><strong>Threats against the Application:</strong> <em>SQL injection, Cross-Site Scripting (XSS), input tampering</em>.</li>
              </ul>
            </li>
          </ul>
        `,
        examTrap: " hai bẫy hay hỏi: (1) Cho hàm có 2 lệnh 'if' không có 'else' nối tiếp nhau: chỉ cần 1 test case (True, True) là đạt 100% Statement Coverage, cần 2 test cases (True, True) và (False, False) để đạt 100% Branch Coverage, và cần tới 4 test cases (TT, TF, FT, FF) để đạt 100% Path Coverage! (2) Phân tầng lỗ hổng Slide 40: Spoofed packets = Network; Buffer overflows = Host; SQL injection & XSS = Application!"
      },
      {
        id: "se-ch9-s4",
        title: "7.4. Acceptance Testing (UAT), Use-Case Testing & ATM Test Plan",
        slideRef: "Chapter 9 • Slides 49–59",
        content: `
          <div class="grid-2">
            <div class="info-card">
              <h5>User Acceptance Testing (UAT — Slides 49, 58–59)</h5>
              <p><strong>3 Mục tiêu chính (Slide 49):</strong> (1) Xác nhận hệ thống thỏa tiêu chí nghiệm thu đã thỏa thuận; (2) Phát hiện và giải quyết các sai khác; (3) Xác định mức độ sẵn sàng để chuyển sang vận hành thật (<em>cut-over to live operations</em>). UAT luôn là <strong>black-box testing</strong> có sự tham gia của khách hàng với kịch bản đời thực.<br>
              <strong>Quy trình 6 bước chuẩn (Slide 59):</strong><br>
              <code>1. Define acceptance criteria</code> &rarr; <code>2. Plan acceptance testing</code> &rarr; <code>3. Derive acceptance tests</code> &rarr; <code>4. Run acceptance tests</code> &rarr; <code>5. Negotiate test results</code> &rarr; <code>6. Reject / accept system</code>.</p>
            </div>
            <div class="info-card">
              <h5>Use-Case Testing &amp; Test Plan Structure (Slides 51–53)</h5>
              <p>Mỗi Use Case thường kéo theo nhiều components phối hợp (thể hiện trên Sequence Diagram) nên là cơ sở tuyệt vời cho <strong>System Testing</strong> (VD ca <code>SUC3: Correct PIN entry on first try</code> với mã PIN <code>1357</code> kiểm tra tuần tự Screen 2 hiển thị <code>- - - -</code> &rarr; <code>- - - *</code> &rarr; ... &rarr; <code>* * * *</code> &rarr; Screen 5).<br>
              <strong>6 mục bắt buộc của một Test Plan (Slide 53):</strong> (1) <strong>Test object</strong> (phạm vi module/giao diện được test); (2) <strong>Test objectives</strong>; (3) <strong>Customized testing process</strong>; (4) <strong>Testing methods &amp; techniques</strong>; (5) <strong>Required infrastructure</strong>; (6) <strong>Success/failure criteria</strong> (metrics &amp; ngưỡng đạt).</p>
            </div>
          </div>
          <h4>Mẫu Test Plan Thực chiến: Hệ thống Máy rút tiền ATM (Slides 54–57):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Loại Kiểm thử (Type of tests)</th><th>Mô tả &amp; Số lượng tối thiểu (Slide 57)</th><th>Kỹ thuật (Test types)</th><th>Thước đo đạt (Test metric)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Unit test</strong></td><td>Kiểm thử từng màn hình hiển thị đúng đặc tả (&ge; 15 assertions: <code>S1–S15</code>).</td><td>White-box &amp; Black-box</td><td>Path coverage, Line coverage, Branch coverage</td></tr>
                <tr><td><strong>System test / Use case test</strong></td><td>Kiểm thử các kịch bản giao dịch ATM thành công và thất bại (&ge; 25 test cases).</td><td>Black-box</td><td>Requirement coverage</td></tr>
                <tr><td><strong>Usability test</strong></td><td>Đánh giá trải nghiệm người dùng trên giao diện ATM với kịch bản thành công/thất bại (&ge; 2 test cases).</td><td>Black-box</td><td>Usability score</td></tr>
                <tr><td><strong>Performance test</strong></td><td>Mô phỏng xử lý giao dịch POS/Internet cường độ cao (1 bài 100 giao dịch &amp; 1 bài 1000 giao dịch).</td><td>Black-box</td><td>Transaction time, Delayed time</td></tr>
              </tbody>
            </table>
          </div>
        `,
        keyTakeaway: "Chú ý bước số 5 trong 6 bước Acceptance Testing của Sommerville (Slide 59): 'Negotiate test results' — trong thực tế hiếm khi hệ thống pass 100% không tì vết, khách hàng và nhà thầu sẽ đàm phán xem lỗi nào chấp nhận bàn giao có điều kiện (fix ở bản vá sau) trước khi ra quyết định bước 6 Reject/Accept!"
      }
    ]
  },
  {
    id: "ch10",
    number: "Chapter 10",
    title: "Agile Software Development & Scrum",
    titleVi: "Phát triển Linh hoạt Agile Manifesto, Khung Scrum, Planning Poker & XP",
    slidesCount: 34,
    hasAgileLab: true,
    loTags: ["CO3001", "L.O.8"],
    summary: "Bối cảnh phát triển nhanh, 4 Tuyên ngôn Agile (Agile Manifesto) và các nguyên tắc thực chiến chiều sâu, khung Scrum hoàn chỉnh (3 Roles, 4 Ceremonies, 3 Artifacts), kỹ thuật ước lượng Planning Poker theo dãy Fibonacci, đọc biểu đồ Burndown Chart và Extreme Programming (XP).",
    sections: [
      {
        id: "se-ch10-s1",
        title: "8.1. Rapid Development & The 4 Values of the Agile Manifesto",
        slideRef: "Chapter 10 • Slides 3–12",
        content: `
          <p>Trong môi trường kinh doanh biến động nhanh, việc đòi hỏi một bộ yêu cầu ổn định ngay từ đầu là bất khả thi. Các phương pháp <strong>Agile</strong> (ra đời cuối thập niên 1990) hướng tới giảm triệt để thời gian bàn giao phần mềm chạy được thông qua: <strong>đan xen (inter-leaved) đặc tả, thiết kế và hiện thực</strong>, bàn giao thường xuyên các <em>increments</em> ngắn (2–4 tuần), khách hàng tham gia liên tục, tối giản tài liệu và dùng công cụ tự động hóa kiểm thử.</p>
          <h4>Tuyên ngôn Phát triển Phần mềm Linh hoạt — The Agile Manifesto (Slides 7–12):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Giá trị Ưu tiên (We come to value...)</th><th>Hơn là (...over)</th><th>Triết lý Thực chiến Chiều sâu trong Slide 8–12</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Individuals and interactions</strong></td>
                  <td>Processes and tools</td>
                  <td>Kỹ năng giao tiếp và phối hợp nhóm quan trọng hơn tài năng cá nhân đơn độc (<em>raw talent</em>). Dùng công cụ "vừa đủ", bắt đầu nhỏ (bảng trắng, công cụ miễn phí) cho đến khi chứng minh nhóm đã vượt quá giới hạn của nó. Xây dựng đội ngũ trước rồi để đội tự xây môi trường theo nhu cầu.</td>
                </tr>
                <tr>
                  <td><strong>2. Working software</strong></td>
                  <td>Comprehensive documentation</td>
                  <td><em>"Too much documentation is worse than too little"</em> — tài liệu không được cập nhật đồng bộ với code chính là <strong>một lời nói dối gây hiểu lầm (a lie and misleading)</strong>! Chỉ giữ tài liệu ngắn gọn về cấu trúc mức cao nhất và lý do thiết kế (<em>rationale</em>). <strong>Quy tắc vàng:</strong> <em>"Produce no document unless need is immediate and significant."</em></td>
                </tr>
                <tr>
                  <td><strong>3. Customer collaboration</strong></td>
                  <td>Contract negotiation</td>
                  <td>Khách hàng không thể chỉ nêu nhu cầu rồi bỏ đi. Hợp đồng tốt nhất <strong>KHÔNG phải</strong> hợp đồng đóng đinh chi tiết phạm vi, lịch trình và chi phí cố định từ đầu, mà là hợp đồng <strong>quy định cách đội phát triển và khách hàng hợp tác cùng nhau</strong>, thanh toán khi từng gói bàn giao vượt qua kiểm thử nghiệm thu của khách hàng.</td>
                </tr>
                <tr>
                  <td><strong>4. Responding to change</strong></td>
                  <td>Following a plan</td>
                  <td><strong>Chiến lược lập kế hoạch phân giải giảm dần (Rolling-wave planning — Slide 12):</strong> Lập <em>kế hoạch chi tiết cho vài tuần tới</em>, <em>kế hoạch phác thảo rất thô cho vài tháng tới</em>, và <em>cực kỳ sơ lược cho tầm nhìn một năm</em>. Chỉ đầu tư lập kế hoạch chi tiết cho các tác vụ ngay trước mắt!</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy nhận thức về Agile Manifesto (Slide 9): 'Working software over comprehensive documentation' KHÔNG CÓ NGHĨA là 'cấm viết mọi tài liệu vì code đã tự giải thích hết'! Slide 9 nêu rất rõ: Code KHÔNG phải phương tiện lý tưởng để truyền đạt lý do thiết kế (rationale) và cấu trúc tổng thể — nhóm vẫn cần viết một 'short rationale and structure document' ngắn gọn và giữ nó luôn đồng bộ!"
      },
      {
        id: "se-ch10-s2",
        title: "8.2. The Scrum Framework: 3 Roles, 4 Ceremonies & 3 Artifacts",
        slideRef: "Chapter 10 • Slides 13–28",
        content: `
          <p><strong>Scrum</strong> là khung làm việc Agile phổ biến nhất, vận hành qua các vòng lặp cố định gọi là <strong>Sprint (2–4 tuần)</strong> kèm vòng lặp kiểm tra hàng ngày <strong>24 giờ</strong> để tạo ra <strong>Potentially Shippable Product Increment</strong>. Cấu trúc Scrum gói gọn trong bộ số <strong>3 – 4 – 3</strong> (Slide 15):</p>
          <div class="grid-3">
            <div class="info-card">
              <h5>1. Product Owner (Slide 17)</h5>
              <ul>
                <li>Định nghĩa các tính năng sản phẩm (<em>Product Backlog</em>).</li>
                <li>Quyết định ngày phát hành và nội dung bản phát hành.</li>
                <li><strong>Chịu trách nhiệm về lợi nhuận sản phẩm (ROI — Return on Investment).</strong></li>
                <li>Xếp thứ tự ưu tiên theo giá trị thị trường và điều chỉnh sau mỗi Sprint.</li>
                <li><strong>Quyền chấp nhận hoặc từ chối (accept or reject) kết quả công việc.</strong></li>
              </ul>
            </div>
            <div class="info-card">
              <h5>2. Scrum Master (Slide 18)</h5>
              <ul>
                <li>Đại diện quản lý cho dự án về mặt quy trình; đảm bảo thực thi đúng giá trị và thực hành Scrum.</li>
                <li><strong>Gỡ bỏ các rào cản/trở ngại (Removes impediments).</strong></li>
                <li>Thúc đẩy hợp tác chặt chẽ giữa mọi vai trò.</li>
                <li><strong>Che chắn, bảo vệ đội khỏi các can thiệp từ bên ngoài (Shield the team from external interferences).</strong></li>
                <li><em>Lưu ý:</em> KHÔNG phải sếp giao việc độc đoán!</li>
              </ul>
            </div>
            <div class="info-card">
              <h5>3. The Team (Slide 19)</h5>
              <ul>
                <li>Quy mô chuẩn: <strong>5–9 người</strong>.</li>
                <li><strong>Liên chức năng (Cross-functional):</strong> gồm đủ devs, testers, UX designers...</li>
                <li>Làm việc <strong>full-time</strong> (trừ ngoại lệ đặc biệt như DBA).</li>
                <li><strong>Tự tổ chức (Self-organizing)</strong>, lý tưởng là không phân chức danh.</li>
                <li>Thành viên nhóm <strong>chỉ được thay đổi giữa các Sprints</strong>, tuyệt đối không xáo trộn khi Sprint đang chạy!</li>
              </ul>
            </div>
          </div>
          <h4>4 Nghi thức (Scrum Ceremonies — Slides 20–24) &amp; 3 Tạo tác (Artifacts — Slides 25–28):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Nghi thức (Ceremony)</th><th>Thời lượng &amp; Thành phần</th><th>Quy tắc &amp; Nội dung trọng tâm theo Slide</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Sprint Planning</strong><br>(Slide 21)</td>
                  <td>Đầu mỗi Sprint; cả nhóm phối hợp (<em>không phải Scrum Master tự làm một mình!</em>).</td>
                  <td>Team chọn các mục từ <strong>Product Backlog</strong> mà họ cam kết hoàn thành, thiết kế cách đạt Sprint Goal, bẻ User Stories thành các tác vụ kỹ thuật trong <strong>Sprint Backlog</strong> và ước lượng theo giờ: <strong>mỗi task từ 1–16 giờ</strong> (nếu &gt;16h phải tách nhỏ hơn).</td>
                </tr>
                <tr>
                  <td><strong>2. Daily Scrum</strong><br>(Slide 22)</td>
                  <td>Hàng ngày, đứng họp đúng <strong>15 phút (stand-up)</strong>, Scrum Master điều phối.</td>
                  <td><strong>KHÔNG dùng để ngồi giải quyết vấn đề kỹ thuật tại chỗ (Not for problem solving)!</strong> Mỗi người trả lời đúng <strong>3 câu hỏi</strong>: (1) Hôm qua đã làm gì? (2) Hôm nay sẽ làm gì? (3) Có vướng mắc (impediment) gì cản đường không?</td>
                </tr>
                <tr>
                  <td><strong>3. Sprint Review</strong><br>(Slide 23)</td>
                  <td>Cuối Sprint; cả team tham gia và <em>"Invite the world"</em> (PO, khách hàng, stakeholders).</td>
                  <td>Tập trung vào <strong>SẢN PHẨM</strong>: Demo trực tiếp các tính năng mới chạy được. Quy tắc: <strong>Informal, chuẩn bị tối đa 2 giờ (2-hour prep time rule), KHÔNG dùng slide trình chiếu (No slides)!</strong></td>
                </tr>
                <tr>
                  <td><strong>4. Sprint Retrospective</strong><br>(Slide 24)</td>
                  <td>Ngay sau Sprint Review (<strong>15–30 phút</strong>); cả team tham gia, Scrum Master điều phối.</td>
                  <td>Tập trung vào <strong>QUY TRÌNH &amp; CÁCH LÀM VIỆC</strong>: Nhìn lại điều gì hiệu quả/chưa hiệu quả và xác định cụ thể những việc nhóm cần: <strong>Start doing — Stop doing — Continue doing</strong>.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>3 Scrum Artifacts (Slide 25–28):</strong> (1) <strong>Product Backlog</strong> (danh sách toàn bộ User Stories/features của sản phẩm sắp ưu tiên theo giá trị kinh doanh, thuộc quyền quản lý của Product Owner); (2) <strong>Sprint Backlog</strong> (tập các tasks kỹ thuật ước lượng 1–16 giờ mà Team cam kết làm trong Sprint hiện tại); và (3) <strong>Burndown Charts</strong> (biểu đồ theo dõi tổng lượng công việc/giờ còn lại giảm dần theo từng ngày trong Sprint).</p>
        `,
        examTrap: "Ba cặp khái niệm cực hay bị gài bẫy ở Chương 10: (1) Ai chịu trách nhiệm ROI, xếp ưu tiên Product Backlog và nghiệm thu kết quả? -> PRODUCT OWNER (không phải Scrum Master!); (2) Ai ước lượng effort và chọn lượng việc cam kết vào Sprint Backlog? -> THE TEAM phối hợp cùng nhau (không phải PO hay SM áp đặt!); (3) Sprint Review = demo SẢN PHẨM (no slides, 2h prep, mời khách ngoài) vs Sprint Retrospective = cải tiến QUY TRÌNH nội bộ (Start / Stop / Continue doing)."
      },
      {
        id: "se-ch10-s3",
        title: "8.3. Effort Estimation with Planning Poker, Burndown Charts & XP",
        slideRef: "Chapter 10 • Slides 29–34",
        content: `
          <p><strong>Triết lý Ước lượng Nỗ lực trong Agile (Slide 29):</strong> Không có phép ước lượng nào hoàn hảo tuyệt đối (vì cùng 1 User Story mỗi người nhìn theo số ngày rảnh, LOC hay số màn hình UI khác nhau). Điều cốt lõi nhất là xây dựng <strong>sự hiểu biết nhất quán (consistent understanding)</strong> về độ phức tạp/nỗ lực tương đối của User Story trên <strong>TOÀN BỘ ĐỘI NGŨ</strong>.</p>
          <div class="grid-2">
            <div class="info-card">
              <h5>Planning Poker — Dãy Fibonacci (Slides 30–31)</h5>
              <p>Mỗi thành viên cầm bộ bài mang các con số gần dãy Fibonacci: <strong><code>0, 1, 2, 3, 5, 8, 13, 21</code></strong> (trong đó <code>0</code> = đơn giản/dễ nhất, <code>21</code> = khó/tốn nỗ lực nhất; ước lượng tương đối tuyến tính: story điểm <code>2</code> khó bằng khoảng <code>1/4</code> story điểm <code>8</code>).</p>
              <p><strong>Quy trình đồng thuận chống hiệu ứng mỏ neo:</strong><br>
              1. Moderator đọc User Story; các thành viên <strong>đồng loạt lật/đọc điểm</strong> đã chọn.<br>
              2. Hai thành viên đưa ra <strong>điểm THẤP NHẤT và CAO NHẤT giải thích lý do</strong> tại sao họ chấm như vậy (làm lộ ra các rủi ro kỹ thuật ẩn hoặc cách làm đơn giản hơn).<br>
              3. Cả nhóm thảo luận và đánh bài lại cho tới khi <strong>đạt đồng thuận (consensus)</strong> trên một con số chung.</p>
            </div>
            <div class="info-card">
              <h5>Sprint Burndown Chart &amp; Extreme Programming (Slides 32–34)</h5>
              <p><strong>Đọc biểu đồ Burndown Chart (Slide 32):</strong> Trục tung là tổng số <strong>Hours còn lại</strong> của các tasks trong Sprint Backlog; trục hoành là các ngày trong Sprint (Mon &rarr; Fri).<br>
              <em>Hiện tượng thực tế trên Slide 32:</em> Giữa tuần tổng số giờ còn lại có thể <strong>tạm thời bật tăng lên</strong> (VD từ 44h ngày thứ Hai tăng lên 50h vào thứ Tư do khi code <em>middle tier</em> phát sinh khối lượng thực tế lớn hơn dự tính ban đầu), sau đó giảm nhanh về 0 khi hoàn tất!</p>
              <p><strong>Extreme Programming (XP — Slide 34):</strong> Đẩy phát triển lặp tới mức "cực đoan":<br>
              - Bản build mới được tạo <strong>nhiều lần mỗi ngày (several times per day)</strong>.<br>
              - Bàn giao increments cho khách hàng <strong>mỗi 2 tuần</strong>.<br>
              - <strong>Mọi bài kiểm thử tự động phải được chạy cho mỗi bản build</strong> và bản build chỉ được chấp nhận nếu 100% tests chạy thành công (nền tảng của TDD &amp; Continuous Integration).</p>
            </div>
          </div>
          <p><strong>5 Lợi ích cốt lõi của Scrum (Slide 33):</strong> (1) Chia sản phẩm thành các phần nhỏ dễ hiểu, dễ quản lý; (2) Yêu cầu chưa ổn định không làm đình trệ tiến độ chung; (3) Toàn đội nhìn thấy mọi thứ minh bạch giúp tăng giao tiếp; (4) Khách hàng thấy bàn giao đúng hạn và phản hồi sớm; (5) Xây dựng niềm tin giữa khách hàng và đội phát triển.</p>
        `,
        keyTakeaway: "Trong Planning Poker, khi điểm ước lượng chênh lệch nhau (VD người ra 2, người ra 13), nhóm TUYỆT ĐỐI KHÔNG lấy trung bình cộng cơ học! Quy tắc bắt buộc trên Slide 31 là người chấm thấp nhất và người chấm cao nhất phải giải thích góc nhìn của mình rồi cả đội thảo luận để đạt đồng thuận (consensus)."
      }
    ]
  }
];
