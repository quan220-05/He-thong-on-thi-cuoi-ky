(function () {
  window.getStudyCourses = function () {
    return [
      {
        id: "sa",
        storageKey: "hcmut_sa_exam_platform_v1",
        icon: "🏗️",
        code: "SA",
        shortName: "Kiến trúc Phần mềm",
        title: "Software Architecture",
        titleVi: "Kiến trúc Phần mềm",
        brandBadge: "HCMUT • Final Exam 60%",
        subtitle: "GV: TS. Trương Thị Thái Minh • 361 Slides",
        heroTitle: "🎓 Nền Tảng Ôn Thi Cuối Kỳ: Software Architecture (HCMUT)",
        heroSubtitle: "Tổng hợp 100% kiến thức từ 361 slides gốc của TS. Trương Thị Thái Minh (6 Chương • Trọng số thi cuối kỳ: 60%).",
        theoryNavLabel: "Lý thuyết 6 Chương",
        casestudyNavLabel: "Tự luận & Case Study",
        roadmapHeading: "📚 Lộ Trình Ôn Tập Theo 6 Chương",
        theorySubtitle: "Song ngữ thông minh: Giữ chuẩn thuật ngữ tiếng Anh từ 361 slides gốc + Giải thích bản chất & cảnh báo bẫy đề thi bằng tiếng Việt.",
        fcSubtitle: "Phủ kín định nghĩa, công thức, quy tắc UML và bẫy đề thi. Hỗ trợ phím tắt <code>Space</code> (lật), <code>← / →</code> (chuyển), <code>1 / 2 / 3</code> (đánh giá).",
        mcqSubtitle: "Câu hỏi Tiếng Anh sát phong cách ra đề của giảng viên kèm giải thích phân tích đáp án chi tiết bằng Tiếng Việt.",
        csSubtitle: "Tổng hợp toàn bộ bài tập thực hành trên lớp, Architecture Katas (Silicon Sandwiches, Going Going Gone, Smart Library) và thiết kế UML.",
        searchPlaceholder: "Nhập từ khóa (VD: LCOM2, Sinkhole, Saga, Liskov, Quantum, DSM)...",
        searchExamples: ["LCOM2", "Sinkhole", "Saga", "Liskov", "Quantum", "DSM", "Conway"],
        footerNote: "Bộ 7 file Markdown in nhanh nằm tại thư mục <code>Cheatsheets/</code>",
        loBoxTitle: "🎯 Ma Trận 4 Chuẩn Đầu Ra (Learning Outcomes)",
        loBoxHtml: `
          <ul style="padding-left:18px;font-size:0.88rem;color:var(--text-soft);display:flex;flex-direction:column;gap:7px;">
            <li><strong>L.O.1 (1.1 &amp; 1.2):</strong> Áp dụng SOLID (Facade, Strategy, Abstract Factory), Clean Architecture Dependency Rule, Cohesion (7 mức, LCOM1/2) &amp; Coupling (C<sub>a</sub>, C<sub>e</sub>, I).</li>
            <li><strong>L.O.2 (2.1 &amp; 2.2):</strong> Áp dụng Monolithic Styles (Layered, Pipeline, Microkernel) &amp; Distributed Styles (Service-Based, Microservices, 8 Fallacies).</li>
            <li><strong>L.O.3 (3.1 &amp; 3.2):</strong> Trích xuất Architecture Characteristics (ISO 25010, Domain translation), Component Discovery (tránh Entity Trap), Architecture Quanta &amp; phân tích Trade-offs.</li>
            <li><strong>L.O.4 (4.1 &amp; 4.2):</strong> Tài liệu hóa theo <em>Views and Beyond</em>: Module Views (UML, DSM), C&amp;C Views (Ports, Connectors) &amp; Allocation Views (Deployment, Install, Work Assignment).</li>
          </ul>
        `,
        examIntro: "Mô phỏng áp lực thời gian phòng thi thật với đề sinh ngẫu nhiên cân đối đủ 6 Chương &amp; 4 Chuẩn đầu ra (L.O.1 &rarr; L.O.4).",
        examPresets: [
          {
            id: "sa-fast",
            badge: "Khởi động nhanh",
            badgeClass: "",
            title: "⚡ Đề Tốc Độ (25 Phút)",
            desc: "18 câu MCQ (mỗi chương 3 câu) • Không có tự luận. Thích hợp kiểm tra phản xạ nhanh hàng ngày.",
            btnText: "Bắt đầu thi (25p)",
            minutes: 25,
            csCount: 0,
            perChapter: 3
          },
          {
            id: "sa-std",
            badge: "Khuyên dùng",
            badgeClass: "badge-ok",
            featured: true,
            title: "🎯 Đề Chuẩn Cuối Kỳ (60 Phút)",
            desc: "30 câu MCQ (mỗi chương 5 câu) + 2 bài Tự luận Thiết kế / Phân tích tình huống.",
            btnText: "Bắt đầu thi (60p)",
            minutes: 60,
            csCount: 2,
            perChapter: 5
          },
          {
            id: "sa-full",
            badge: "Thử thách tối đa",
            badgeClass: "badge-warn",
            title: "🔥 Đề Tổng Lực (90 Phút)",
            desc: "48 câu MCQ (mỗi chương 8 câu) + 3 bài Tự luận lớn bao phủ toàn bộ 361 slides.",
            btnText: "Bắt đầu thi (90p)",
            minutes: 90,
            csCount: 3,
            perChapter: 8
          }
        ],
        getTheory: () => window.SA_THEORY || [],
        getFlashcards: () => window.SA_FLASHCARDS || [],
        getMcq: () => window.SA_MCQ || [],
        getCaseStudies: () => window.SA_CASESTUDIES || [],
        getStylesMatrix: () => window.SA_STYLES_MATRIX || null
      },
      {
        id: "cn",
        storageKey: "hcmut_cn_exam_platform_v1",
        icon: "🌐",
        code: "CN",
        shortName: "Mạng Máy Tính",
        title: "Computer Networks",
        titleVi: "Mạng Máy Tính",
        brandBadge: "ĐỀ ĐÓNG • 60 MCQ / 90 Phút",
        subtitle: "Kurose & Ross v9.0 (2025) • 8 Chương • 973 Slides",
        heroTitle: "🌐 Nền Tảng Ôn Thi Đề Đóng: Mạng Máy Tính (Computer Networks v9.0)",
        heroSubtitle: "Bám sát 973 slides Kurose & Ross 9th Edition. Tối ưu hóa cho kỳ thi ĐỀ ĐÓNG (90 phút • ~60 câu MCQ): trọng tâm sâu vào Ch.2–Ch.5 và nắm vững cơ bản Ch.1, Ch.6–Ch.8.",
        theoryNavLabel: "Lý thuyết 8 Chương",
        casestudyNavLabel: "Bài tập & Truy vết",
        roadmapHeading: "📚 Lộ Trình 8 Chương (4 Trọng Tâm Chính & 4 Nền Tảng Cơ Bản)",
        theorySubtitle: "Tổng hợp cơ chế giao thức, cấu trúc Header, bảng công thức tính nhẩm không cần tài liệu và bẫy đề thi trắc nghiệm Đề Đóng.",
        fcSubtitle: "Luyện phản xạ thuộc lòng công thức, số hiệu Port, trường Header, độ phức tạp thuật toán cho phòng thi Đề Đóng.",
        mcqSubtitle: "Ngân hàng câu hỏi MCQ chọn 1 đáp án đúng nhất — phân bổ đậm vào Lớp Ứng dụng, Vận chuyển, Mặt phẳng Dữ liệu & Điều khiển Mạng.",
        csSubtitle: "Các bài tập lớn tính toán & truy vết gói tin từng bước (Delay, HTTP/Cache, TCP Seq/ACK/AIMD, CIDR/NAT/IPv4, Dijkstra/BGP, CRC/ARP/Switch, RSA/Firewall).",
        searchPlaceholder: "Nhập từ khóa (VD: QUIC, AIMD, CIDR, Dijkstra, BGP, CSMA/CA, CRC, RSA, TLS)...",
        searchExamples: ["QUIC", "AIMD", "CIDR", "Dijkstra", "BGP", "CRC", "CSMA/CA", "TLS 1.3"],
        footerNote: "Quy chế thi: ĐỀ ĐÓNG hoàn toàn • 90 phút • ~60 câu MCQ (1.5 phút/câu)",
        loBoxTitle: "🎯 Quy Chế & Phân Bổ Trọng Tâm Thi Cuối Kỳ (Đề Đóng • 90p • ~60 MCQ)",
        loBoxHtml: `
          <ul style="padding-left:18px;font-size:0.88rem;color:var(--text-soft);display:flex;flex-direction:column;gap:7px;">
            <li><strong>Quy chế phòng thi:</strong> <strong>Đề đóng 100%</strong> (không tài liệu giấy hay điện tử) • Thời lượng <strong>90 phút</strong> • Khoảng <strong>60 câu MCQ</strong> chọn 1 đáp án đúng nhất (~90 giây/câu).</li>
            <li><strong>Trọng tâm 1 — Lớp Ứng dụng &amp; Vận chuyển (Ch.2 &amp; Ch.3):</strong> HTTP/1.1–2–3 (QUIC), Cookie, Web Cache/Conditional GET, SMTP/IMAP, DNS, DASH/CDN, Socket; Mux/Demux 4-tuple, UDP Checksum, RDT 1.0&rarr;3.0, GBN vs SR, TCP Seq/ACK, EWMA RTT, <code>rwnd</code>, 3-way Handshake &amp; Congestion Control (Slow Start, AIMD, Reno/Tahoe, CUBIC, BBR).</li>
            <li><strong>Trọng tâm 2 — Lớp Mạng: Data Plane &amp; Control Plane (Ch.4 &amp; Ch.5):</strong> Kiến trúc Router, TCAM Longest Prefix Match, Scheduling (Priority/RR/WFQ), IPv4 Fragmentation, Chia Subnet CIDR, DHCP, NAT, IPv6, OpenFlow; Thuật toán Dijkstra (LS) vs Bellman-Ford (DV, Count-to-infinity), OSPF, BGP (eBGP/iBGP, AS-PATH, Hot-potato), SDN Controller, ICMP &amp; SNMP/NETCONF.</li>
            <li><strong>Nắm vững Cơ bản (Ch.1, Ch.6, Ch.7, Ch.8):</strong> 4 thành phần Delay &amp; Bottleneck Throughput (Ch.1); Parity/CRC, ALOHA/CSMA/CD, ARP, Switch tự học &amp; VLAN (Ch.6); Hidden Terminal, WiFi CSMA/CA + RTS/CTS, OFDMA &amp; 5G RAN/Core (Ch.7); AES/RSA, Nonce/Digital Signature/CA, TLS 1.3, IPsec, WPA2/3 &amp; Firewall/IDS (Ch.8).</li>
          </ul>
        `,
        examIntro: "Mô phỏng sát 100% kỳ thi ĐỀ ĐÓNG Mạng máy tính: 90 phút giải 60 câu MCQ chọn 1 đáp án đúng nhất (ưu tiên ~70% câu hỏi ở Ch.2–Ch.5 và ~30% câu hỏi cơ bản ở Ch.1, Ch.6–Ch.8).",
        examPresets: [
          {
            id: "cn-fast",
            badge: "Phản xạ đề đóng",
            badgeClass: "",
            title: "⚡ Đề Phản Xạ Nhanh (30 Phút)",
            desc: "24 câu MCQ thuần trắc nghiệm (17 câu Trọng tâm Ch.2–Ch.5 + 7 câu Cơ bản Ch.1, 6, 7, 8) • Rèn tốc độ 75 giây/câu.",
            btnText: "Bắt đầu thi (24 câu / 30p)",
            minutes: 30,
            csCount: 0,
            chapterQuota: { ch1: 2, ch2: 4, ch3: 5, ch4: 4, ch5: 4, ch6: 2, ch7: 1, ch8: 2 }
          },
          {
            id: "cn-real",
            badge: "Chuẩn Thi Thật • Khuyên dùng",
            badgeClass: "badge-ok",
            featured: true,
            title: "🎯 Đề Thi Thật Đề Đóng (60 MCQ / 90 Phút)",
            desc: "Đúng 100% cấu trúc phòng thi: 60 câu MCQ (42 câu Ch.2–Ch.5 + 18 câu cơ bản Ch.1, 6, 7, 8) • Không tự luận • Bấm giờ 90 phút.",
            btnText: "Vào phòng thi (60 câu / 90p)",
            minutes: 90,
            csCount: 0,
            chapterQuota: { ch1: 4, ch2: 11, ch3: 11, ch4: 10, ch5: 10, ch6: 5, ch7: 4, ch8: 5 }
          },
          {
            id: "cn-full",
            badge: "Tổng ôn + Tính nhẩm",
            badgeClass: "badge-warn",
            title: "🔥 Đề 60 MCQ + 2 Bài Tập Tính Toán (90 Phút)",
            desc: "60 câu MCQ chuẩn trọng số kèm 2 bài tập lớn (Subnet CIDR, RTT/TCP, Dijkstra, CRC) để luyện nháp tay không cần tài liệu.",
            btnText: "Bắt đầu thử thách (90p)",
            minutes: 90,
            csCount: 2,
            chapterQuota: { ch1: 4, ch2: 11, ch3: 11, ch4: 10, ch5: 10, ch6: 5, ch7: 4, ch8: 5 }
          }
        ],
        getTheory: () => window.CN_THEORY || [],
        getFlashcards: () => window.CN_FLASHCARDS || [],
        getMcq: () => window.CN_MCQ || [],
        getCaseStudies: () => window.CN_CASESTUDIES || [],
        getStylesMatrix: () => null
      },
      {
        id: "se",
        storageKey: "hcmut_se_exam_platform_v1",
        icon: "⚙️",
        code: "CO3001",
        shortName: "Công nghệ Phần mềm",
        title: "Software Engineering",
        titleVi: "Công nghệ Phần mềm",
        brandBadge: "HCMUT • CO3001",
        subtitle: "GV: Anh Nguyen-Duc & Quan Thanh Tho • 365 Slides",
        heroTitle: "⚙️ Nền Tảng Ôn Tập Toàn Diện: Công Nghệ Phần Mềm (CO3001 — HCMUT)",
        heroSubtitle: "Tổng hợp 100% kiến thức từ 365 slides bài giảng CO3001 (8 chương từ Software Processes, Requirements, UML Modeling, Architecture, Refactoring/Inspection đến Testing & Agile Scrum).",
        theoryNavLabel: "Lý thuyết 8 Chương",
        casestudyNavLabel: "Tự luận & Thiết kế",
        roadmapHeading: "📚 Lộ Trình Ôn Tập Theo 8 Chương CO3001",
        theorySubtitle: "Chuẩn thuật ngữ tiếng Anh (Ian Sommerville & Slide HCMUT) kết hợp phân tích tiếng Việt, ví dụ thực tế (Mentcare, Insulin Pump, ATM) và cảnh báo bẫy đề thi.",
        fcSubtitle: "Ghi nhớ nhanh các mô hình tiến trình, quy tắc đặc tả SRS, sơ đồ UML, 4+1 Views, Code Smells, kỹ thuật Kiểm thử và khung Scrum.",
        mcqSubtitle: "Ngân hàng câu hỏi MCQ tiếng Anh chuẩn phong cách đề thi CO3001 kèm giải thích chi tiết từng phương án bằng tiếng Việt.",
        csSubtitle: "Thực hành viết đặc tả SRS/User Stories, vẽ sơ đồ UML, chọn Architectural Patterns, Refactoring Code Smells, thiết kế Test Cases EP/BVA và quản trị Scrum.",
        searchPlaceholder: "Nhập từ khóa (VD: CMMI, Ethnography, 4+1, Feature Envy, BVA, Scrum, Poker)...",
        searchExamples: ["CMMI", "Ethnography", "4+1", "Feature Envy", "Inspection", "Boundary", "Scrum"],
        footerNote: "Bao phủ trọn bộ 8 bài giảng gốc CO3001 (Ch.1, 2, 3–4, 5, 7, 8, 9, 10)",
        loBoxTitle: "🎯 Bản Đồ 4 Mảng Năng Lực Cốt Lõi Học Phần CO3001",
        loBoxHtml: `
          <ul style="padding-left:18px;font-size:0.88rem;color:var(--text-soft);display:flex;flex-direction:column;gap:7px;">
            <li><strong>1. Tiến trình, Đạo đức &amp; Agile (Ch.1, Ch.2, Ch.10):</strong> Bespoke vs Market-driven, 8 nguyên tắc Đạo đức ACM/IEEE &amp; Green SE; Waterfall, Incremental, Reuse-oriented (COTS), 5 mức CMMI, bộ tài liệu SRS/SDD/SVVP/SQAP; Agile Manifesto, Scrum (3 Roles • 4 Ceremonies • 3 Artifacts), Planning Poker &amp; XP.</li>
            <li><strong>2. Kỹ nghệ Yêu cầu &amp; Mô hình hóa UML (Ch.3–4, Ch.5):</strong> Phân biệt Goal vs Measurable NFR, Interview vs Ethnography, Tabular Specification (Insulin Pump), User Stories, 5 tiêu chí Validation; 4 Góc nhìn mô hình hóa (Context, Use-Case &amp; Sequence, Class, Activity &amp; State Superstate).</li>
            <li><strong>3. Thiết kế Kiến trúc &amp; Hiện thực Mã (Ch.7, Ch.8):</strong> Mô hình 4+1 Views của Kruchten ánh xạ sang UML, các mẫu MVC, Layered, Repository, Client-Server, Pipe-and-Filter, Microservices; Code Smells (Divergent Change, Feature Envy, Data Clumps, Primitive Obsession), Refactoring &amp; Code Inspection 5 tầng.</li>
            <li><strong>4. Đảm bảo Chất lượng &amp; Kiểm thử (Ch.9):</strong> Verification vs Validation, Tâm lý kiểm thử Myers, Black-box (Equivalence Partitioning &amp; Boundary Value Analysis), White-box (Statement, Branch, Path Coverage), Regression Testing, ATM Test Plan &amp; quy trình 6 bước UAT.</li>
          </ul>
        `,
        examIntro: "Mô phỏng đề thi CO3001 cân đối đủ 8 chương học phần, kết hợp trắc nghiệm lý thuyết/tình huống và tự luận phân tích thiết kế.",
        examPresets: [
          {
            id: "se-fast",
            badge: "Khởi động nhanh",
            badgeClass: "",
            title: "⚡ Đề Tốc Độ (25 Phút)",
            desc: "24 câu MCQ (mỗi chương 3 câu) • Không có tự luận. Ôn nhanh khái niệm cốt lõi toàn bộ 8 chương.",
            btnText: "Bắt đầu thi (25p)",
            minutes: 25,
            csCount: 0,
            perChapter: 3
          },
          {
            id: "se-std",
            badge: "Khuyên dùng",
            badgeClass: "badge-ok",
            featured: true,
            title: "🎯 Đề Chuẩn Cuối Kỳ CO3001 (60 Phút)",
            desc: "40 câu MCQ (mỗi chương 5 câu) + 2 bài Tự luận Thiết kế (SRS/UML, Kiến trúc, Refactoring, Testing hoặc Scrum).",
            btnText: "Bắt đầu thi (60p)",
            minutes: 60,
            csCount: 2,
            perChapter: 5
          },
          {
            id: "se-full",
            badge: "Thử thách tối đa",
            badgeClass: "badge-warn",
            title: "🔥 Đề Tổng Lực Toàn Diện (90 Phút)",
            desc: "64 câu MCQ (mỗi chương 8 câu) + 3 bài Tự luận lớn bao phủ 100% 365 slides bài giảng CO3001.",
            btnText: "Bắt đầu thi (90p)",
            minutes: 90,
            csCount: 3,
            perChapter: 8
          }
        ],
        getTheory: () => window.SE_THEORY || [],
        getFlashcards: () => window.SE_FLASHCARDS || [],
        getMcq: () => window.SE_MCQ || [],
        getCaseStudies: () => window.SE_CASESTUDIES || [],
        getStylesMatrix: () => null
      }
    ];
  };
})();
