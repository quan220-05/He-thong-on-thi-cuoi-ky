window.CN_THEORY = [
  {
    id: "ch1",
    number: "Chapter 1",
    tier: "Fundamental",
    title: "Computer Networks and the Internet",
    titleVi: "Tổng quan Mạng máy tính, Chuyển mạch Gói, Độ trễ & Kiến trúc Phân tầng",
    slidesCount: 89,
    loTags: ["FUNDAMENTAL", "89 Slides", "Delay & Throughput"],
    hasDelayCalculator: true,
    summary: "Bức tranh tổng thể Internet (Network Edge, Access Networks, Network Core), so sánh trực diện Packet Switching vs Circuit Switching (FDM/TDM), công thức tính nhẩm 4 nguồn độ trễ (d_nodal), Traffic Intensity (La/R), Bottleneck Throughput và quá trình đóng gói dữ liệu 5 tầng Internet vs 7 tầng OSI.",
    sections: [
      {
        id: "cn-ch1-s1",
        title: "1.1. Internet Edge, Access Networks & Packet vs. Circuit Switching",
        slideRef: "Chapter 1 • Slides 3–45",
        content: `
          <p><strong>Cấu trúc 3 phần của Internet:</strong> (1) <strong>Network Edge</strong> gồm các <em>hosts / end systems</em> (clients &amp; servers trong data centers); (2) <strong>Access Networks &amp; Physical Media</strong> kết nối end systems tới <em>edge router</em> đầu tiên; (3) <strong>Network Core</strong> là lưới các bộ định tuyến (<em>mesh of interconnected routers</em>) tạo thành <em>"network of networks"</em> (Access ISPs &rarr; Regional ISPs &rarr; Tier-1 ISPs / IXPs / Content Provider Networks như Google, Akamai).</p>
          <h4>Bảng so sánh nhanh các Mạng truy cập (Access Networks) &amp; Môi trường truyền dẫn:</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Công nghệ</th><th>Đặc điểm chia sẻ / dành riêng</th><th>Cơ chế &amp; Băng thông điển hình (Slide 14–24)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Cable (HFC)</strong></td><td><strong>Shared</strong> broadcast medium tới CMTS</td><td>Hybrid Fiber Coax dùng <strong>FDM</strong> chia dải tần TV/Data/Control; bất đối xứng (~40 Mbps–1.2 Gbps down, 30–100 Mbps up).</td></tr>
                <tr><td><strong>DSL</strong></td><td><strong>Dedicated</strong> copper line tới DSLAM</td><td>Dùng đường dây điện thoại sẵn có lên Central Office; tách kênh thoại &amp; dữ liệu bằng tần số (24–52 Mbps down, 3.5–16 Mbps up).</td></tr>
                <tr><td><strong>Ethernet &amp; WiFi</strong></td><td>Enterprise / Home LAN &amp; WLAN</td><td>Ethernet (Twisted pair Cat5/Cat6, Fiber): 100 Mbps – 100 Gbps; WiFi 802.11: shared wireless ~100 ft qua Access Point (AP).</td></tr>
                <tr><td><strong>4G / 5G Cellular</strong></td><td>Shared wide-area wireless (~10 km)</td><td>Qua trạm gốc (Base Station) của nhà mạng viễn thông, tốc độ hàng chục đến hàng trăm Mbps+.</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Network Core: Packet Switching vs. Circuit Switching (Slides 26–36)</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>Packet Switching (Chuyển mạch gói)</h5>
              <p>Chia thông điệp thành các gói <code>L</code> bits, truyền với tốc độ tối đa <code>R</code> của liên kết theo cơ chế <strong>Store-and-Forward</strong> (router phải nhận <em>toàn bộ</em> gói mới phát tiếp lên link kế). Không cần thiết lập cuộc gọi, chia sẻ tài nguyên thống kê (<em>statistical multiplexing</em>) cực tốt cho <strong>bursty data</strong> (cho phép ~35 user hoạt động 10% thời gian dùng chung link 1 Gbps với xác suất nghẽn chỉ <code>0.0004</code>), nhưng có thể xảy ra <strong>queueing delay &amp; packet loss</strong> khi tràn bộ đệm.</p>
            </div>
            <div class="info-card">
              <h5>Circuit Switching (Chuyển mạch kênh)</h5>
              <p>Cấp phát và <strong>dành riêng (dedicated/reserved)</strong> tài nguyên đầu-cuối cho từng cuộc gọi &rarr; đảm bảo hiệu năng nhưng lãng phí (idle) khi không truyền. Chia kênh bằng <strong>FDM</strong> (chia băng tần hẹp cố định cho từng user) hoặc <strong>TDM</strong> (chia thời gian thành các khung và khe <em>time slots</em> tuần hoàn, truyền ở tốc độ dải tần rộng chỉ trong slot của mình). Ví dụ link 1 Gbps, mỗi user cần 100 Mbps &rarr; tối đa cứng <strong>10 users</strong>.</p>
            </div>
          </div>
        `,
        examTrap: "Bẫy đề đóng cực hay hỏi: (1) DSL là đường dây DÀNH RIÊNG (dedicated) tới DSLAM, còn Cable HFC là môi trường DÙNG CHUNG (shared) tới CMTS! (2) Hai chức năng lõi của mạng: Forwarding là hành động CỤC BỘ tại 1 router (tra bảng chuyển gói từ input ra output port), còn Routing là hành động TOÀN MẠNG (thuật toán tìm đường đi nguồn-đích).",
        keyTakeaway: "Store-and-forward qua N chặng (links) đồng nhất tốc độ R cho 1 gói L bits (bỏ qua trễ truyền lan/hàng đợi) mất tổng thời gian truyền: N * (L / R). Nếu gửi P gói liên tiếp qua N chặng đồng nhất: (N + P - 1) * (L / R)."
      },
      {
        id: "cn-ch1-s2",
        title: "1.2. Four Sources of Packet Delay, Loss & Bottleneck Throughput",
        slideRef: "Chapter 1 • Slides 47–58",
        content: `
          <p>Tại mỗi nút bộ định tuyến (node), tổng độ trễ của một gói tin được tính bằng công thức bất biến:</p>
          <blockquote><code>d<sub>nodal</sub> = d<sub>proc</sub> + d<sub>queue</sub> + d<sub>trans</sub> + d<sub>prop</sub></code></blockquote>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Thành phần trễ</th><th>Công thức / Độ lớn</th><th>Bản chất vật lý &amp; Lưu ý đổi đơn vị phòng thi</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Nodal Processing (<code>d<sub>proc</sub></code>)</strong></td><td>Thường <code>&lt; vài &mu;s</code> (hằng số nhỏ)</td><td>Kiểm tra lỗi bit header, tra bảng định tuyến tìm cổng ra (output link). Nếu đề không nhắc &rarr; cho bằng <code>0</code>.</td></tr>
                <tr><td><strong>2. Queueing Delay (<code>d<sub>queue</sub></code>)</strong></td><td>Biến thiên theo cường độ tải <code>La/R</code></td><td>Thời gian nằm chờ trong output buffer. Phụ thuộc mức độ tắc nghẽn tại router.</td></tr>
                <tr><td><strong>3. Transmission Delay (<code>d<sub>trans</sub></code>)</strong></td><td><code>L / R</code> (giây)</td><td>Thời gian <strong>đẩy hết L bits</strong> của gói lên dây dẫn tốc độ <code>R</code> bps. <em>Phụ thuộc chiều dài gói, KHÔNG phụ thuộc khoảng cách!</em></td></tr>
                <tr><td><strong>4. Propagation Delay (<code>d<sub>prop</sub></code>)</strong></td><td><code>d / s</code> (giây)</td><td>Thời gian <strong>1 bit lan truyền vật lý</strong> trên khoảng cách <code>d</code> mét với vận tốc sóng <code>s &approx; 2 &times; 10<sup>8</sup> .. 3 &times; 10<sup>8</sup> m/s</code>. <em>KHÔNG phụ thuộc chiều dài gói!</em></td></tr>
              </tbody>
            </table>
          </div>
          <h4>Cường độ lưu lượng (Traffic Intensity) &amp; Mất gói (Packet Loss — Slides 52, 55):</h4>
          <ul class="compact-list">
            <li>Gọi <code>a</code> là tốc độ gói đến trung bình (packets/sec), <code>L</code> là kích thước gói (bits), <code>R</code> là tốc độ truyền link (bps) &rarr; <strong>Traffic Intensity = <code>I = (L &middot; a) / R</code></strong>.</li>
            <li><code>La/R &approx; 0</code>: trễ hàng đợi rất nhỏ; <code>La/R &rarr; 1</code>: trễ tăng vọt theo hàm mũ; <strong><code>La/R &gt; 1</code>: tốc độ bit đến vượt khả năng phục vụ &rarr; hàng đợi tăng vô hạn, độ trễ trung bình tiến tới &infin; (và tràn buffer gây Packet Loss)!</strong></li>
          </ul>
          <h4>Thông lượng đầu-cuối (End-to-End Throughput — Slides 56–58):</h4>
          <p>Thông lượng luôn bị quyết định bởi <strong>liên kết cổ chai (Bottleneck Link)</strong> — mắt xích hẹp nhất trên đường truyền:</p>
          <ul>
            <li>Đường đơn gồm Server link <code>R<sub>s</sub></code> nối Client link <code>R<sub>c</sub></code>: <code>Throughput = min(R<sub>s</sub>, R<sub>c</sub>)</code>. Thời gian tải file <code>F</code> bits &approx; <code>F / min(R<sub>s</sub>, R<sub>c</sub>)</code>.</li>
            <li>Khi <code>N</code> kết nối chia sẻ công bằng một đường trục (backbone) tốc độ <code>R</code>: <strong><code>Throughput mỗi kết nối = min(R<sub>s</sub>, R<sub>c</sub>, R / N)</code></strong>.</li>
          </ul>
        `,
        examTrap: "Bẫy kinh điển số 1 trong đề đóng: Nhầm đơn vị giữa KByte/MByte (1 Byte = 8 bits; kích thước file hay tính luỹ thừa 2 hoặc thập phân tùy đề, nhưng TỐC ĐỘ TRUYỀN R như 100 Mbps LUÔN là hệ thập phân 10^6 bps, KHÔNG phải 2^20!) và nhầm d_trans = L/R với d_prop = d/s. Hãy nhớ ví dụ đoàn xe Caravan (Slide 50–51): Trạm thu phí phục vụ xe = L/R; xe chạy trên cao tốc = d/s.",
        keyTakeaway: "End-to-end delay qua N chặng không nghẽn (gồm N-1 routers giữa 2 hosts): d_end-end = N * (d_proc + d_trans + d_prop) nếu các link giống hệt nhau."
      },
      {
        id: "cn-ch1-s3",
        title: "1.3. Protocol Layers, Service Models, Encapsulation & Security Basics",
        slideRef: "Chapter 1 • Slides 60–88",
        content: `
          <p><strong>Ngăn xếp giao thức Internet 5 tầng vs. Mô hình tham chiếu ISO/OSI 7 tầng (Slides 71, 86):</strong></p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tầng (Internet 5-Layer)</th><th>Tên đơn vị dữ liệu (PDU)</th><th>Chức năng chính &amp; Giao thức tiêu biểu</th><th>Thiết bị xử lý tới tầng này</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>5. Application</strong></td><td><strong>Message</strong> (<code>M</code>)</td><td>Hỗ trợ ứng dụng mạng: <code>HTTP, DNS, SMTP, IMAP, DASH</code></td><td>End Systems (Hosts), App Gateways</td></tr>
                <tr><td><em>(OSI: Presentation &amp; Session)</em></td><td><em>— (Vắng mặt ở Internet stack)</em></td><td><em>Mã hóa/nén/định dạng (Presentation) &amp; đồng bộ phiên/checkpoint (Session) &rarr; Internet đẩy vào Application!</em></td><td><em>Application libraries (VD: TLS)</em></td></tr>
                <tr><td><strong>4. Transport</strong></td><td><strong>Segment</strong> (<code>[H<sub>t</sub> | M]</code>)</td><td>Truyền dữ liệu <strong>giữa các tiến trình (process-to-process)</strong>: <code>TCP, UDP</code></td><td>End Systems (Hosts)</td></tr>
                <tr><td><strong>3. Network</strong></td><td><strong>Datagram</strong> (<code>[H<sub>n</sub> | H<sub>t</sub> | M]</code>)</td><td>Định tuyến gói tin <strong>giữa các máy trạm (host-to-host)</strong> từ nguồn tới đích: <code>IP, OSPF, BGP, ICMP</code></td><td><strong>Routers</strong> &amp; Hosts</td></tr>
                <tr><td><strong>2. Link</strong></td><td><strong>Frame</strong> (<code>[H<sub>l</sub> | H<sub>n</sub> | H<sub>t</sub> | M]</code>)</td><td>Truyền dữ liệu giữa <strong>2 nút kề nhau trực tiếp (neighboring elements)</strong>: <code>Ethernet 802.3, WiFi 802.11, PPP</code></td><td><strong>Link-layer Switches</strong>, Routers, Hosts</td></tr>
                <tr><td><strong>1. Physical</strong></td><td><strong>Bits</strong> ("on the wire")</td><td>Truyền tín hiệu vật lý (xung ánh sáng, điện, sóng vô tuyến)</td><td>Hubs/Repeaters, tất cả thiết bị</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Các khái niệm An ninh mạng nền tảng (Slides 62–65):</h4>
          <ul class="compact-list">
            <li><strong>Packet Sniffing:</strong> Nghe lén gói tin trên môi trường quảng bá (WiFi, shared Ethernet) bằng card mạng ở chế độ <em>promiscuous mode</em> (VD: Wireshark).</li>
            <li><strong>IP Spoofing:</strong> Giả mạo địa chỉ IP nguồn trong gói tin gửi đi.</li>
            <li><strong>Denial of Service (DoS / DDoS):</strong> Dùng mạng lưới máy ma (<em>botnet</em>) bắn lưu lượng rác làm cạn kiệt tài nguyên server hoặc băng thông.</li>
          </ul>
        `,
        examTrap: "Bẫy PDU & Thiết bị: Switch tầng 2 chuẩn CHỈ bóc mở đến Frame (Link layer), KHÔNG đọc hay sửa IP header (Network layer). Router bóc mở đến Datagram (Network layer), KHÔNG xử lý Transport layer (trừ NAT/Firewall middleboxes). Thứ tự búp bê Nga Matryoshka từ trên xuống bắt buộc là: Message -> Segment -> Datagram -> Frame.",
        keyTakeaway: "Hai tầng có trong OSI 7 tầng nhưng KHÔNG có trong Internet 5 tầng là Presentation và Session; nếu ứng dụng Internet cần các dịch vụ này thì tự cài đặt ở tầng Application."
      }
    ]
  },
  {
    id: "ch2",
    number: "Chapter 2",
    tier: "Core",
    title: "Application Layer",
    titleVi: "Tầng Ứng dụng: HTTP/1.1–2–3 (QUIC), Cookies, Web Cache, SMTP/IMAP, DNS, DASH/CDN & Sockets",
    slidesCount: 119,
    loTags: ["CORE EXAM", "119 Slides", "HTTP • DNS • Sockets"],
    summary: "Trọng tâm số 1 đề thi: Mô hình Client-Server vs P2P, yêu cầu dịch vụ giao vận, tính RTT của Non-persistent/Persistent HTTP, tiến hóa HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC over UDP), Cookies & Web Caching (Conditional GET 304), Email (SMTP push vs IMAP pull), phân giải tên miền DNS & các bản ghi RR, DASH/CDN và lập trình Socket UDP/TCP.",
    sections: [
      {
        id: "cn-ch2-s1",
        title: "2.1. App Architectures (Client-Server vs. P2P), Sockets & Transport Services",
        slideRef: "Chapter 2 • Slides 5–16",
        content: `
          <div class="grid-2">
            <div class="info-card">
              <h5>Client-Server Paradigm (Slide 6)</h5>
              <p><strong>Server:</strong> Luôn bật (<em>always-on</em>), có <strong>địa chỉ IP tĩnh cố định</strong>, thường đặt trong data centers để mở rộng quy mô.<br><strong>Clients:</strong> Chủ động liên lạc server, kết nối gián đoạn, IP động, <strong>KHÔNG giao tiếp trực tiếp với nhau</strong> (VD: Web HTTP, IMAP).</p>
            </div>
            <div class="info-card">
              <h5>Peer-to-Peer (P2P) Architecture (Slide 7)</h5>
              <p>Không cần server luôn bật; các máy đầu cuối (<em>peers</em>) giao tiếp trực tiếp. Đặc trưng vàng: <strong>Self-scalability (Tự mở rộng quy mô)</strong> — mỗi peer mới tham gia vừa tạo thêm nhu cầu tải, vừa đóng góp thêm năng lực phục vụ (upload capacity) cho hệ thống.</p>
            </div>
          </div>
          <h4>Định danh Tiến trình &amp; Yêu cầu Dịch vụ Giao vận (Slides 8–16):</h4>
          <ul class="compact-list">
            <li><strong>Process &amp; Socket:</strong> Tiến trình gửi/nhận thông điệp qua <strong>Socket</strong> ("cánh cửa" nối giữa tầng Application do dev điều khiển và tầng Transport do OS điều khiển). Để định danh duy nhất 1 tiến trình trên Internet, bắt buộc phải có cặp <strong><code>(IP Address + Port Number)</code></strong> (VD: HTTP = <code>80</code>, HTTPS = <code>443</code>, SMTP = <code>25</code>, DNS = <code>53</code>).</li>
            <li><strong>4 chiều yêu cầu dịch vụ của ứng dụng:</strong> (1) <em>Data integrity / Reliability</em> (Web, Email, File transfer cần 100% không mất mát; Audio/Video chịu mất gói được - <em>loss-tolerant</em>); (2) <em>Throughput</em> (Multimedia cần băng thông tối thiểu; <em>Elastic apps</em> dùng bao nhiêu cũng được); (3) <em>Timing / Delay</em> (VoIP, game tương tác cần trễ thấp); (4) <em>Security</em>.</li>
            <li><strong>TCP vs UDP không cung cấp gì?</strong> Cả <strong>TCP lẫn UDP đều KHÔNG đảm bảo Timing (độ trễ tối đa) và Minimum Throughput!</strong> Vanilla TCP/UDP cũng không mã hóa &rarr; dùng <strong>TLS</strong> được cài đặt ở <strong>Application Layer</strong> bọc phía trên TCP để có mã hóa, toàn vẹn và xác thực.</li>
          </ul>
        `,
        examTrap: "Bẫy hay gặp: (1) Ai là Client, ai là Server trong P2P? Tiến trình CHỦ ĐỘNG KHỞI TẠO kết nối trong phiên đó là Client, tiến trình CHỜ ĐƯỢC LIÊN LẠC là Server! (2) TLS nằm ở tầng nào theo Kurose & Ross Slide 16? Đáp án: Tầng Application (ứng dụng gọi thư viện TLS, rồi TLS gọi xuống TCP sockets).",
        keyTakeaway: "TCP cung cấp: Reliable transport, Flow control, Congestion control, Connection-oriented. UDP chỉ cung cấp: Unreliable, connectionless data transfer (nhưng không tốn RTT bắt tay và không bị kìm hãm tốc độ bởi congestion control)."
      },
      {
        id: "cn-ch2-s2",
        title: "2.2. Web & HTTP Evolution: Non-Persistent, Persistent HTTP/1.1, HTTP/2 & HTTP/3 (QUIC)",
        slideRef: "Chapter 2 • Slides 18–31, 49–57",
        content: `
          <p><strong>HTTP</strong> chạy trên TCP (HTTP/1.x, HTTP/2) hoặc QUIC/UDP (HTTP/3) và là giao thức <strong>Stateless (Phi trạng thái)</strong> — server không lưu thông tin về các request trước đó của client.</p>
          <h4>Công thức tính Thời gian phản hồi (Response Time) cho 1 trang HTML gốc + <code>N</code> đối tượng tham chiếu:</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Phiên bản / Chế độ HTTP</th><th>Cơ chế kết nối TCP &amp; Truyền tải</th><th>Số RTT cần thiết (chưa cộng thời gian truyền file)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Non-persistent HTTP (HTTP/1.0 tuần tự)</strong></td><td>Mỗi object mở 1 kết nối TCP mới (1 RTT bắt tay + 1 RTT GET/response) rồi đóng ngay.</td><td><strong><code>2 RTT</code> / object</strong> &rarr; Tổng trang (1 HTML + N ảnh) = <strong><code>2(N + 1) RTT</code></strong>.</td></tr>
                <tr><td><strong>Non-persistent với <code>M</code> kết nối TCP song song</strong></td><td>Tải file HTML gốc trước (<code>2 RTT</code>), sau đó tải <code>N</code> ảnh theo từng đợt <code>M</code> kết nối song song.</td><td><strong><code>2 + 2 &middot; &lceil;N / M&rceil; RTT</code></strong>.</td></tr>
                <tr><td><strong>Persistent HTTP/1.1 (Không Pipelining)</strong></td><td>Giữ 1 kết nối TCP mở: mất <code>1 RTT</code> bắt tay TCP + <code>1 RTT</code> lấy HTML gốc + mỗi ảnh tiếp theo mất <code>1 RTT</code> tuần tự.</td><td><strong><code>2 + N RTT</code></strong>.</td></tr>
                <tr><td><strong>Persistent HTTP/1.1 (Có Pipelining)</strong></td><td>Sau khi nhận HTML gốc (<code>2 RTT</code>), bắn liên tiếp <code>N</code> lệnh GET cho <code>N</code> ảnh ngay lập tức mà không chờ từng cái về.</td><td><strong><code>3 RTT</code></strong> (1 RTT TCP + 1 RTT HTML + 1 RTT cho cả chùm N ảnh). <em>Nhược điểm: Bị HOL Blocking do server trả FCFS!</em></td></tr>
                <tr><td><strong>HTTP/2 (RFC 7540 — Slides 49–52)</strong></td><td>Chạy trên 1 kết nối TCP; <strong>chia object thành các Frames nhỏ và đan xen (interleaving)</strong> theo độ ưu tiên client chọn + Server Push.</td><td>Giải quyết <strong>Application-layer HOL blocking</strong> (ảnh nhỏ không phải xếp hàng sau video lớn), nhưng <em>vẫn bị TCP-level HOL blocking</em> nếu mất 1 gói TCP!</td></tr>
                <tr><td><strong>HTTP/3 over QUIC / UDP (Slides 53–57)</strong></td><td>Chạy trên <strong>UDP</strong> qua giao thức tầng ứng dụng <strong>QUIC</strong>: đa luồng độc lập (mỗi stream kiểm soát lỗi riêng &rarr; triệt tiêu hoàn toàn HOL blocking), tích hợp sẵn TLS.</td><td>Thiết lập kết nối TCP+TLS gộp chung chỉ mất <strong><code>1 RTT</code></strong> (lần đầu) hoặc <strong><code>0-RTT</code></strong> (tái kết nối bằng Session Ticket)!</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>HTTP Methods &amp; Status Codes cần thuộc lòng (Slides 26–30):</strong> Methods: <code>GET</code> (dữ liệu đặt trên URL sau dấu <code>?</code>), <code>POST</code> (dữ liệu form nằm trong <em>entity body</em>), <code>HEAD</code> (server chỉ trả header, không trả object để debug), <code>PUT</code>. Status codes: <code>200 OK</code>, <code>301 Moved Permanently</code>, <code>304 Not Modified</code>, <code>400 Bad Request</code>, <code>404 Not Found</code>, <code>505 HTTP Version Not Supported</code>.</p>
        `,
        examTrap: "Bẫy tính RTT cực phổ biến: Đề hỏi tải 1 trang Web gồm 'base HTML file và 10 JPEG images' -> Tổng số object là 11 OBJECTS (không phải 10!). Với Non-persistent tuần tự: 2 * 11 = 22 RTT. Với Persistent không pipelining: 1 (TCP) + 1 (HTML) + 10 (images) = 12 RTT. Với Persistent có pipelining: 1 (TCP) + 1 (HTML) + 1 (10 images pipelined) = 3 RTT!",
        keyTakeaway: "HTTP/2 chạy trên TCP (chống HOL nhờ chia nhỏ frame đan xen nhưng mất gói TCP vẫn làm nghẽn mọi luồng); HTTP/3 chạy trên QUIC/UDP (khử sạch HOL ở mức stream và bắt tay bảo mật chỉ 1-RTT / 0-RTT)."
      },
      {
        id: "cn-ch2-s3",
        title: "2.3. Cookies, Web Caching (Proxy) & Conditional GET",
        slideRef: "Chapter 2 • Slides 32–48",
        content: `
          <h4>1. HTTP Cookies — Giữ trạng thái trên giao thức Stateless (Slides 32–41):</h4>
          <p>Cơ chế Cookie bắt buộc gồm đúng <strong>4 thành phần</strong>: (1) Dòng header <code>Set-cookie:</code> trong <strong>HTTP response</strong>; (2) Dòng header <code>Cookie:</code> trong các <strong>HTTP request</strong> kế tiếp; (3) Tệp lưu cookie trên máy người dùng do trình duyệt quản lý; (4) Cơ sở dữ liệu phía sau (<em>back-end database</em>) tại Web site. Phân biệt: <strong>First-party cookie</strong> đến từ trang người dùng chủ động truy cập; <strong>Third-party cookie</strong> đến từ máy chủ bên thứ ba (VD mạng quảng cáo <code>AdX.com</code> nhúng trong nhiều báo khác nhau) dùng header <code>Referrer:</code> + ID cookie để theo dõi hành vi xuyên trang.</p>
          <h4>2. Web Caches / Proxy Servers &amp; Bài toán Giảm nghẽn Đường truy cập (Slides 42–47):</h4>
          <p>Web Cache đóng <strong>cả 2 vai trò</strong>: là <em>Server</em> đối với trình duyệt client và là <em>Client</em> đối với Origin Server. Khi có tỉ lệ trúng bộ nhớ đệm <strong>Hit Rate = <code>h</code></strong> (và Miss Rate = <code>1 - h</code>):</p>
          <ul>
            <li>Lưu lượng thực tế đi qua đường Access Link từ Internet giảm xuống còn: <strong><code>R<sub>new</sub> = (1 - h) &times; R<sub>traffic</sub></code></strong> &rarr; Giảm mạnh cường độ sử dụng (utilization) trên access link từ ~97% (nghẽn hàng phút) xuống mức thấp (vài ms) mà không cần nâng cấp đường truyền đắt đỏ!</li>
            <li>Độ trễ trung bình toàn cục: <strong><code>Delay<sub>avg</sub> = h &times; Delay<sub>LAN_cache</sub> + (1 - h) &times; Delay<sub>Origin</sub></code></strong>.</li>
          </ul>
          <h4>3. Conditional GET — Kiểm chứng bản sao Cache còn mới không (Slide 48):</h4>
          <pre><code>Client/Cache &rarr; Server:  GET /fruit/kiwi.gif HTTP/1.1
                        Host: www.exotiquecuisine.com
                        If-modified-since: Wed, 9 Sep 2020 09:23:24

Server &rarr; Client/Cache:  HTTP/1.1 304 Not Modified
                        (Entity body TRỐNG RỖNG - không gửi lại file ảnh để tiết kiệm băng thông!)</code></pre>
        `,
        examTrap: "Bẫy Conditional GET: Trong phản hồi '304 Not Modified', phần thân thông điệp (entity body) CÓ chứa dữ liệu đối tượng không? -> TUYỆT ĐỐI KHÔNG (trống rỗng)! Và header 'If-Modified-Since' nằm ở REQUEST của client/cache, không phải ở response!",
        keyTakeaway: "Web Cache giải quyết đồng thời 2 mục tiêu: (1) Giảm thời gian phản hồi cho client vì ở gần hơn; (2) Giảm lưu lượng qua đường kết nối Internet (access link) của tổ chức."
      },
      {
        id: "cn-ch2-s4",
        title: "2.4. Electronic Mail (SMTP vs. IMAP) & Domain Name System (DNS)",
        slideRef: "Chapter 2 • Slides 59–83",
        content: `
          <h4>1. Hệ thống E-mail: SMTP (Push) vs. Mail Access Protocols (Pull) (Slides 59–66):</h4>
          <ul class="compact-list">
            <li>Gồm 3 thành phần: <strong>User Agents</strong> (Outlook, Apple Mail), <strong>Mail Servers</strong> (chứa <em>mailbox</em> và <em>outgoing message queue</em>), và giao thức <strong>SMTP (TCP port 25)</strong>.</li>
            <li><strong>Luồng đi của thư Alice &rarr; Bob:</strong> Alice UA &mdash;(<strong>SMTP</strong>)&rarr; Mail Server của Alice &mdash;(<strong>SMTP qua TCP persistent</strong>)&rarr; Mail Server của Bob &mdash;(<strong>IMAP hoặc HTTP</strong>)&rarr; Bob UA đọc thư.</li>
            <li><strong>So sánh trực diện HTTP vs SMTP (Slide 64):</strong> HTTP chủ yếu là <strong>Pull protocol</strong> (client kéo dữ liệu về), mỗi object đóng trong 1 response riêng; còn SMTP là <strong>Push protocol</strong> (client đẩy thư đi), yêu cầu mã hóa <strong>7-bit ASCII</strong>, kết thúc thư bằng chuỗi <code>CRLF.CRLF</code> (dấu chấm đứng riêng 1 dòng), và gom nhiều object vào chung 1 thông điệp đa phần (<em>multipart MIME</em>). <em>(Lưu ý: lệnh bắt tay <code>MAIL FROM: / RCPT TO:</code> của SMTP khác với dòng tiêu đề <code>From: / To:</code> nằm bên trong nội dung thư RFC 2822!)</em></li>
          </ul>
          <h4>2. DNS — Hệ thống Phân giải Tên miền Phân tán Phân cấp (Slides 68–83):</h4>
          <p>Chạy mặc định trên <strong>UDP port 53</strong> (dùng TCP 53 cho chuyển vùng/response lớn). Không tập trung hóa DNS vì tránh: <em>single point of failure, traffic volume, distant centralized DB, maintenance</em>. Ngoài dịch vụ dịch Hostname &rarr; IP, DNS còn làm: <strong>Host aliasing</strong>, <strong>Mail server aliasing</strong> và <strong>Load distribution</strong> (xoay vòng tập IP cho web server lớn).</p>
          <p><strong>Phân cấp máy chủ DNS:</strong> <strong>Root DNS Servers</strong> (13 cụm logic toàn cầu do ICANN quản lý) &rarr; <strong>Top-Level Domain (TLD) Servers</strong> (<code>.com, .edu, .vn</code>...) &rarr; <strong>Authoritative DNS Servers</strong> (máy chủ có thẩm quyền chứa bản ghi chính thức của tổ chức). Ngoài ra mỗi ISP có <strong>Local DNS Server</strong> (không thuộc cây phân cấp nghiêm ngặt) làm proxy &amp; cache cho client.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Loại Resource Record (RR): <code>(Name, Value, Type, TTL)</code></th><th><code>Name</code> là gì?</th><th><code>Value</code> trả về là gì?</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><code>Type = A</code></strong> (IPv4; <code>AAAA</code> cho IPv6)</td><td>Hostname đầy đủ (VD: <code>relay1.bar.foo.com</code>)</td><td><strong>Địa chỉ IP</strong> của máy chủ đó</td></tr>
                <tr><td><strong><code>Type = NS</code></strong></td><td>Tên miền (Domain, VD: <code>foo.com</code>)</td><td><strong>Hostname của Authoritative DNS Server</strong> quản lý miền đó (VD: <code>dns.foo.com</code>)</td></tr>
                <tr><td><strong><code>Type = CNAME</code></strong></td><td>Tên bí danh (Alias name, VD: <code>www.ibm.com</code>)</td><td><strong>Tên chuẩn thực sự (Canonical name)</strong> (VD: <code>servereast.backup2.ibm.com</code>)</td></tr>
                <tr><td><strong><code>Type = MX</code></strong></td><td>Tên miền nhận thư (VD: <code>foo.com</code>)</td><td><strong>Tên chuẩn của Mail Server</strong> gắn với tên miền đó</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy đề thi cực độc: (1) Tại sao Bob KHÔNG dùng SMTP để tải thư từ Mail Server của Bob về điện thoại? Vì SMTP là giao thức ĐẨY (push), muốn KÉO (pull) thư về phải dùng IMAP hoặc HTTP! (2) Phân biệt Iterated vs Recursive DNS query: Trong thực tế, từ Host tới Local DNS thường là Recursive, còn từ Local DNS đi hỏi Root -> TLD -> Authoritative là ITERATED ('Tôi không biết, nhưng hãy đi hỏi server X này'). Khi đăng ký domain mới tại Registrar, cặp bản ghi được chèn vào TLD server là (NS + A glue record của DNS server đó).",
        keyTakeaway: "Cả bản tin DNS Query và DNS Reply đều có CÙNG MỘT ĐỊNH DẠNG HEADER (12 bytes đầu với trường 16-bit Identification khớp nhau giữa câu hỏi và câu trả lời)."
      },
      {
        id: "cn-ch2-s5",
        title: "2.5. Video Streaming (DASH), CDNs & Socket Programming (UDP vs. TCP)",
        slideRef: "Chapter 2 • Slides 85–119",
        content: `
          <h4>1. Streaming Video với DASH &amp; Chiến lược đặt CDN (Slides 85–98, 118):</h4>
          <ul class="compact-list">
            <li><strong>Playout Buffering:</strong> Đệm dữ liệu phía client tạo độ trễ phát ban đầu để hấp thụ biến thiên độ trễ mạng (<strong>network jitter</strong>), giữ tốc độ phát khung hình ổn định.</li>
            <li><strong>DASH (Dynamic, Adaptive Streaming over HTTP):</strong> Server chia video thành nhiều đoạn nhỏ (<em>chunks</em>), mỗi đoạn được mã hóa sẵn ở nhiều mức tốc độ bit (<em>bitrates</em>) khác nhau và liệt kê URL trong tệp <strong>Manifest file</strong>. <strong>Trí thông minh nằm ở Client:</strong> Client tự đo băng thông định kỳ để quyết định <em>khi nào</em> xin chunk tiếp, xin ở <em>mức chất lượng nào</em> và tải từ <em>URL CDN nào</em> gần nhất.</li>
            <li><strong>2 Triết lý triển khai CDN (Slide 95):</strong> (1) <strong>Enter Deep</strong> (Akamai): đẩy hàng trăm nghìn cụm server nhỏ vào sâu bên trong hàng nghìn mạng Access ISPs sát người dùng; (2) <strong>Bring Home</strong> (Limelight, nhiều CDN lớn): đặt số lượng ít hơn (vài chục) các cụm cluster cực lớn tại các điểm IXP/POP gần nhưng nằm ngoài mạng Access ISPs (dễ bảo trì hơn nhưng độ trễ cao hơn chút). Cơ chế chuyển hướng client sang CDN thường dựa vào <strong>DNS Interception dùng bản ghi <code>CNAME</code></strong> (Slide 118).</li>
          </ul>
          <h4>2. Lập trình Socket Python: UDP (<code>SOCK_DGRAM</code>) vs. TCP (<code>SOCK_STREAM</code>) (Slides 100–109):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tiêu chí so sánh</th><th>UDP Socket (<code>SOCK_DGRAM</code>)</th><th>TCP Socket (<code>SOCK_STREAM</code>)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Bắt tay &amp; Kết nối</strong></td><td>Không kết nối (<em>No handshaking</em>). Không gọi <code>connect()</code>/<code>accept()</code>.</td><td>Client gọi <code>clientSocket.connect((host, port))</code> kích hoạt bắt tay 3 bước.</td></tr>
                <tr><td><strong>Số lượng Socket trên Server</strong></td><td>Chỉ có <strong>1 socket duy nhất</strong> phục vụ mọi client!</td><td>Có <strong>1 Welcoming Socket</strong> (chờ ở <code>listen()</code>) + tạo mới <strong>N Connection Sockets</strong> riêng cho từng client khi gọi <code>accept()</code>!</td></tr>
                <tr><td><strong>Gắn địa chỉ &amp; Hàm gửi/nhận</strong></td><td>Phải đính kèm tường minh <code>(IP, port)</code> vào <strong>từng gói</strong>: <code>sendto()</code> và <code>recvfrom()</code>.</td><td>Dòng byte liên tục không ranh giới bản tin: dùng <code>send()</code> và <code>recv()</code> trên <code>connectionSocket</code>.</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy đếm số lượng Socket ở Server: Một Web Server TCP đang mở cổng 80 lắng nghe và đang phục vụ đồng thời 5 kết nối TCP từ các trình duyệt. Hỏi trên tiến trình Server hiện có bao nhiêu TCP sockets đang mở? -> Đáp án: 1 (welcoming socket) + 5 (connection sockets) = 6 SOCKETS! Nếu là DNS Server chạy UDP phục vụ 5 clients thì chỉ có ĐÚNG 1 UDP SOCKET!",
        keyTakeaway: "Trong DASH, Server hoàn toàn thụ động (chỉ lưu các file chunk nhiều mức bitrate + manifest file), còn Client mới là bên chủ động thích nghi chọn bitrate và CDN server."
      }
    ]
  },
  {
    id: "ch3",
    number: "Chapter 3",
    tier: "Core",
    title: "Transport Layer",
    titleVi: "Tầng Giao vận: Mux/Demux, UDP Checksum, RDT, GBN vs. SR, TCP Seq/ACK, RTT, Flow & Congestion Control",
    slidesCount: 154,
    loTags: ["CORE EXAM", "154 Slides", "TCP • RDT • Congestion"],
    summary: "Chương dài nhất và nhiều bài tập tính toán nhất trong đề thi: Phân kênh 2-tuple UDP vs 4-tuple TCP, cộng bù 1 đảo bit UDP Checksum, tiến hóa RDT 1.0→3.0, hiệu suất Stop-and-Wait vs Pipelining (Go-Back-N & Selective Repeat), quy tắc đánh số byte TCP Seq/ACK, EWMA Timeout, 3-way Handshake, Flow Control (rwnd) và đồ thị răng cưa TCP Congestion Control (Slow Start, AIMD, Tahoe/Reno/CUBIC/BBR).",
    sections: [
      {
        id: "cn-ch3-s1",
        title: "3.1. Multiplexing/Demultiplexing & UDP (Header & 1's Complement Checksum)",
        slideRef: "Chapter 3 • Slides 4–38",
        content: `
          <p><strong>Network layer</strong> cung cấp giao tiếp luận lý giữa các <strong>hosts</strong> (như bưu điện chuyển thư giữa 2 ngôi nhà), còn <strong>Transport layer</strong> cung cấp giao tiếp luận lý giữa các <strong>processes</strong> (như người đại diện phát thư tận tay từng anh chị em trong nhà).</p>
          <h4>1. Phân biệt Demultiplexing không kết nối (UDP) và hướng kết nối (TCP) (Slides 20–25):</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>UDP Socket: Định danh bởi 2-Tuple</h5>
              <p>Chỉ dùng <strong><code>(Dest IP Address, Dest Port #)</code></strong>.<br>&rarr; Hai gói UDP đến từ <strong>2 máy nguồn khác nhau</strong> (khác Source IP / Source Port) nhưng có <strong>cùng Dest IP và Dest Port</strong> sẽ được chuyển vào <strong>CÙNG MỘT UDP Socket</strong> tại đích!</p>
            </div>
            <div class="info-card">
              <h5>TCP Socket: Định danh bởi 4-Tuple</h5>
              <p>Dùng đủ cả 4 trường <strong><code>(Source IP, Source Port, Dest IP, Dest Port)</code></strong>.<br>&rarr; Hai gói TCP có cùng Dest Port 80 nhưng khác Source IP hoặc khác Source Port sẽ được điều hướng vào <strong>HAI TCP Connection Sockets hoàn toàn riêng biệt</strong>!</p>
            </div>
          </div>
          <h4>2. Cấu trúc UDP Segment (8-byte Header) &amp; Internet Checksum (Slides 27–37):</h4>
          <ul class="compact-list">
            <li><strong>UDP Header cố định đúng 8 bytes (64 bits):</strong> gồm 4 trường, mỗi trường dài 16 bits (2 bytes): <code>Source Port (16b) | Dest Port (16b) | Length (16b — tổng số byte cả header + payload) | Checksum (16b)</code>.</li>
            <li><strong>Quy tắc tính 16-bit One's Complement Checksum (BẮT BUỘC NHỚ KHI THI ĐỀ ĐÓNG):</strong>
              <ol>
                <li>Cộng nhị phân các từ 16-bit lại với nhau (bao gồm cả pseudo-header IP, UDP header và data).</li>
                <li><strong>Wraparound Carry:</strong> Nếu phép cộng sinh ra bit nhớ (carry-out = <code>1</code>) tràn ra ngoài cột bit thứ 16 (MSB), phải <strong>đem cộng vòng bit <code>1</code> đó vào bit cuối cùng bên phải (LSB)</strong>!</li>
                <li><strong>Đảo bit (1's complement):</strong> Lấy kết quả tổng sau wraparound, đổi tất cả <code>0 &rarr; 1</code> và <code>1 &rarr; 0</code> để ra trường <code>Checksum</code> gửi đi.</li>
                <li><strong>Tại bên nhận:</strong> Cộng tất cả các từ 16-bit nhận được <em>cùng với trường Checksum</em>. Nếu không có lỗi phát hiện được, kết quả tổng (trước khi đảo) phải toàn bit 1: <strong><code>11111111 11111111</code></strong> (nếu xuất hiện bất kỳ bit <code>0</code> nào &rarr; chắc chắn có lỗi!).</li>
              </ol>
            </li>
          </ul>
        `,
        examTrap: "Bẫy Checksum: Nếu bên nhận tính tổng ra toàn số 1 (1111...1111), có khẳng định 100% gói tin KHÔNG bị lỗi không? -> KHÔNG! Nếu 2 từ 16-bit cùng bị lật bit đối xứng ở cùng vị trí cột (0->1 ở từ trên và 1->0 ở từ dưới, Slide 37), tổng vẫn không đổi nên Checksum bỏ sót lỗi!",
        keyTakeaway: "UDP không bắt tay (0 RTT setup), không duy trì trạng thái, header chỉ 8 bytes (TCP tối thiểu 20 bytes), không có congestion control — rất hợp cho DNS, SNMP, streaming và làm nền cho QUIC/HTTP/3."
      },
      {
        id: "cn-ch3-s2",
        title: "3.2. Reliable Data Transfer (RDT 1.0 → 3.0) & Pipelining (Go-Back-N vs. Selective Repeat)",
        slideRef: "Chapter 3 • Slides 40–78",
        content: `
          <h4>1. Chuỗi tiến hóa RDT (Stop-and-Wait — Slides 46–67):</h4>
          <ul class="compact-list">
            <li><strong><code>rdt1.0</code>:</strong> Kênh hoàn hảo không lỗi, không mất gói &rarr; Gửi và nhận thẳng, không cần ACK/Checksum.</li>
            <li><strong><code>rdt2.0</code>:</strong> Kênh có lỗi bit &rarr; Thêm <strong>Checksum + ACK + NAK</strong>. <em>Lỗi chí mạng (Fatal flaw):</em> Nếu chính gói ACK/NAK bị hỏng (garbled), bên gửi không biết bên nhận đã nhận được dữ liệu chưa!</li>
            <li><strong><code>rdt2.1</code>:</strong> Sửa lỗi hỏng ACK/NAK bằng cách thêm <strong>Sequence Number 1-bit (<code>0</code> và <code>1</code>)</strong> vào gói dữ liệu để bên nhận phát hiện và vứt bỏ gói trùng lặp (duplicate).</li>
            <li><strong><code>rdt2.2</code>:</strong> Giao thức <strong>NAK-free</strong> — bỏ hẳn NAK; thay vào đó bên nhận gửi lại ACK cho gói đúng gần nhất (<strong>Duplicate ACK</strong> đóng vai trò y hệt NAK!).</li>
            <li><strong><code>rdt3.0</code> (Alternating-bit protocol):</strong> Kênh vừa lỗi bit vừa <strong>mất gói (loss)</strong> &rarr; Bên gửi bổ sung <strong>Countdown Timer (Timeout)</strong> để phát lại. Hiệu suất sử dụng đường truyền cực thấp:
              <blockquote><code>U<sub>sender</sub> = (L / R) / (RTT + L / R)</code> &nbsp;&nbsp;(Với Pipelining <code>N</code> gói: <code>U<sub>sender</sub> = min(1, &nbsp;(N &middot; L / R) / (RTT + L / R))</code>)</blockquote>
            </li>
          </ul>
          <h4>2. Bảng đối chiếu trực diện Go-Back-N (GBN) vs. Selective Repeat (SR) (Slides 70–78):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Đặc trưng cơ chế</th><th>Go-Back-N (GBN)</th><th>Selective Repeat (SR)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Loại biên nhận (ACK)</strong></td><td><strong>Cumulative ACK (Tích lũy):</strong> <code>ACK(n)</code> xác nhận ĐÃ NHẬN ĐỦ mọi gói từ đầu đến hết <code>n</code>.</td><td><strong>Individual ACK (Đơn lẻ):</strong> <code>ACK(n)</code> chỉ xác nhận riêng gói <code>n</code> đã đến đúng.</td></tr>
                <tr><td><strong>Bộ đếm Timer ở Sender</strong></td><td>Chỉ dùng <strong>1 timer</strong> cho gói cũ nhất chưa được ACK (<em>oldest in-flight packet</em>).</td><td>Duy trì <strong>1 timer riêng cho từng gói</strong> chưa được ACK trong cửa sổ.</td></tr>
                <tr><td><strong>Khi xảy ra Timeout gói <code>n</code></strong></td><td>Phát lại gói <code>n</code> <strong>VÀ TẤT CẢ các gói có số thứ tự lớn hơn <code>n</code></strong> đã gửi trong cửa sổ!</td><td><strong>Chỉ phát lại ĐÚNG 1 gói <code>n</code></strong> bị timeout!</td></tr>
                <tr><td><strong>Xử lý gói đến không đúng thứ tự (Out-of-order) ở Receiver</strong></td><td>Cửa sổ nhận = <code>1</code> (chỉ nhớ <code>expectedseqnum</code>): thường <strong>hủy bỏ (discard)</strong> gói đến sớm và gửi lại <code>ACK(expectedseqnum - 1)</code>.</td><td>Cửa sổ nhận = <code>N</code>: <strong>lưu đệm (buffer)</strong> gói đến sớm và gửi ngay <code>ACK</code> riêng cho gói đó; chờ lấp đầy lỗ hổng mới giao lên tầng trên.</td></tr>
                <tr><td><strong>Ràng buộc Kích thước Cửa sổ <code>W</code> với Không gian Seq# (<code>k</code> bits &rarr; <code>2<sup>k</sup></code> số)</strong></td><td><strong><code>W &le; 2<sup>k</sup> - 1</code></strong></td><td><strong><code>W &le; 2<sup>k</sup> / 2 = 2<sup>k-1</sup></code></strong> (Cửa sổ tối đa bằng <strong>MỘT NỬA</strong> không gian số thứ tự để tránh nhận nhầm gói cũ phát lại là gói mới — Slide 77–78!)</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy công thức số bit Sequence Number: Đề cho trường Sequence Number dài k = 4 bits (có 2^4 = 16 số từ 0..15). Hỏi kích thước cửa sổ tối đa W_max là bao nhiêu? -> Nếu là Selective Repeat: W_max = 16 / 2 = 8! Nếu là Go-Back-N: W_max = 16 - 1 = 15! Đừng bao giờ nhầm hai con số này!",
        keyTakeaway: "TCP thực tế là sự lai ghép thông minh giữa GBN và SR: dùng Cumulative ACK và 1 timer cho gói cũ nhất giống GBN, nhưng Receiver có lưu đệm các segment đến sớm và Sender thường chỉ phát lại đúng 1 segment bị mất giống SR."
      },
      {
        id: "cn-ch3-s3",
        title: "3.3. TCP Segment Header, Byte-Stream Seq/ACK Numbers, EWMA RTT & Fast Retransmit",
        slideRef: "Chapter 3 • Slides 80–91",
        content: `
          <p><strong>TCP Header tối thiểu 20 bytes</strong> (có thể lên đến 60 bytes nếu có Options): gồm <code>Source Port (16b)</code>, <code>Dest Port (16b)</code>, <code>Sequence Number (32b)</code>, <code>Acknowledgement Number (32b)</code>, <code>Header Length (4b)</code>, các cờ <code>SYN, ACK, FIN, RST, ECE, CWR</code>, <code>Receive Window rwnd (16b)</code>, <code>Checksum (16b)</code>, <code>Urgent Pointer (16b)</code>.</p>
          <h4>1. Quy tắc Vàng tính TCP Sequence # và Cumulative ACK # (Slides 81–83):</h4>
          <ul>
            <li>TCP xem dữ liệu là dòng byte liên tục (<strong>byte stream</strong>), đánh số trên <strong>TỪNG BYTE dữ liệu</strong> chứ KHÔNG đánh số theo gói!</li>
            <li><strong><code>Sequence Number</code></strong> của một segment = <strong>Số thứ tự trong dòng byte của BYTE DỮ LIỆU ĐẦU TIÊN</strong> nằm trong segment đó. <em>(VD: ISN = 0, MSS = 1000 bytes &rarr; Gói 1: Seq = 0 [bytes 0..999]; Gói 2: Seq = 1000 [bytes 1000..1999]).</em></li>
            <li><strong><code>ACK Number</code></strong> = <strong>Số thứ tự của BYTE TIẾP THEO mà bên nhận đang mong chờ</strong> (tức là xác nhận tích lũy đã nhận đủ đến byte <code>ACK - 1</code>). <em>(VD: Đã nhận bytes 0..999 và nhận sớm bytes 2000..2999 nhưng thiếu gói 1000..1999 &rarr; Bên nhận VẪN gửi <code>ACK = 1000</code> lặp lại!).</em></li>
          </ul>
          <h4>2. Công thức Ước lượng RTT (EWMA) &amp; Khoảng thời gian Timeout (Slides 84–86):</h4>
          <p><code>SampleRTT</code> chỉ đo cho các segment truyền đi lần đầu (<strong>bỏ qua các gói phát lại</strong> để tránh nhập nhằng):</p>
          <blockquote>
            <code>EstimatedRTT = (1 - &alpha;) &middot; EstimatedRTT + &alpha; &middot; SampleRTT</code> &nbsp;&nbsp;<em>(chuẩn: <code>&alpha; = 0.125 = 1/8</code>)</em><br>
            <code>DevRTT = (1 - &beta;) &middot; DevRTT + &beta; &middot; |SampleRTT - EstimatedRTT|</code> &nbsp;&nbsp;<em>(chuẩn: <code>&beta; = 0.25 = 1/4</code>)</em><br>
            <code>TimeoutInterval = EstimatedRTT + 4 &middot; DevRTT</code>
          </blockquote>
          <h4>3. TCP Fast Retransmit (Phát lại nhanh — Slide 91):</h4>
          <p>Nếu Sender nhận được <strong>3 Duplicate ACKs</strong> cho cùng một số thứ tự <code>y</code> (tức là tổng cộng <strong>1 ACK gốc + 3 ACK trùng lặp = 4 gói ACK mang cùng giá trị <code>y</code></strong>), TCP hiểu rằng gói bắt đầu tại byte <code>y</code> đã bị mất nên <strong>phát lại ngay lập tức segment <code>y</code> TRƯỚC KHI timer hết hạn (timeout)</strong>!</p>
        `,
        examTrap: "Bẫy đếm số ACK trong Fast Retransmit: 'Triple duplicate ACKs' nghĩa là 3 ACK TRÙNG LẶP thêm sau 1 ACK đầu tiên (tổng là 4 gói ACK giống hệt nhau)! Và nhớ mẹo tính nhẩm đề đóng: alpha = 1/8 = 0.125, beta = 1/4 = 0.25, hệ số nhân độ lệch DevRTT trong TimeoutInterval là 4 (nhân 4 với 0.25 khử mẫu số cực chẵn!).",
        keyTakeaway: "Trong kịch bản Telnet hai chiều (Slide 83): Host A gửi 1 ký tự 'C' với Seq=42, ACK=79 -> Host B phản hồi vừa ACK vừa echo lại 'C' sẽ có Seq=79 (vì A đang chờ byte 79 của B) và ACK=43 (vì B đã nhận byte 42 của A, chờ byte 43)!"
      },
      {
        id: "cn-ch3-s4",
        title: "3.4. TCP Flow Control (rwnd) & Connection Management (3-Way Handshake & FIN Close)",
        slideRef: "Chapter 3 • Slides 93–106, 151–152",
        content: `
          <h4>1. Flow Control (Điều khiển luồng) vs. Congestion Control (Điều khiển tắc nghẽn):</h4>
          <ul class="compact-list">
            <li><strong>Flow Control (Slides 93–98):</strong> Ngăn 1 Sender gửi quá nhanh làm <strong>tràn bộ đệm nhận (<code>RcvBuffer</code>) của chính Receiver</strong> (khi tiến trình ứng dụng đọc chậm). Receiver thông báo chỗ trống còn lại qua trường <strong><code>rwnd = RcvBuffer - [LastByteRcvd - LastByteRead]</code></strong> trong TCP header.</li>
            <li><strong>Congestion Control (Slide 108):</strong> Ngăn quá nhiều Senders bơm dữ liệu làm <strong>nghẽn và tràn bộ đệm của các Routers nằm trong lõi mạng</strong>!</li>
            <li><strong>Giới hạn dữ liệu đang bay (In-flight data) thực tế của TCP Sender:</strong>
              <blockquote><code>LastByteSent - LastByteAcked &le; min(cwnd, rwnd)</code></blockquote>
            </li>
          </ul>
          <h4>2. Bắt tay 3 bước (TCP 3-Way Handshake — Slide 104):</h4>
          <p>Bắt tay 2 bước thất bại trên mạng thực tế vì gói yêu cầu kết nối cũ bị trễ/phát lại có thể tạo ra <strong>Half-open connection</strong> và chấp nhận dữ liệu trùng lặp (Slides 100–103). Quy trình 3 bước chuẩn:</p>
          <ol class="compact-list">
            <li><strong>Bước 1 (SYN):</strong> Client chọn ISN <code>x</code>, gửi <code>SYNbit=1, Seq=x</code>. <em>(Không được chứa dữ liệu ứng dụng!)</em></li>
            <li><strong>Bước 2 (SYNACK):</strong> Server chọn ISN <code>y</code>, cấp phát buffer/biến trạng thái, gửi <code>SYNbit=1, Seq=y, ACKbit=1, ACKnum=x+1</code>. <em>(Không chứa dữ liệu ứng dụng!)</em></li>
            <li><strong>Bước 3 (ACK):</strong> Client nhận SYNACK, cấp phát buffer, gửi <code>SYNbit=0, ACKbit=1, Seq=x+1, ACKnum=y+1</code>. <strong>Gói thứ 3 này ĐƯỢC PHÉP đính kèm ngay payload dữ liệu ứng dụng (VD: HTTP GET)!</strong></li>
          </ol>
          <p><strong>Đóng kết nối TCP (Slides 106, 152):</strong> Mỗi chiều đóng độc lập bằng cờ <code>FINbit=1</code> và nhận lại <code>ACK</code>. Bên chủ động đóng sau khi gửi ACK cuối sẽ ở trạng thái <strong><code>TIMED_WAIT</code></strong> (thường 30s – 2 phút = <code>2 &times; MSL</code>) để phòng gói ACK cuối bị mất cần gửi lại và để các gói cũ biến mất hẳn trên mạng.</p>
        `,
        examTrap: "Bẫy cực hay ra thi: (1) Gói SYN (bước 1) mặc dù có payload = 0 byte nhưng vẫn tiêu tốn 1 số thứ tự, nên Server trả lời ACKnum = x + 1! (2) Trong 3 gói bắt tay, gói nào được mang dữ liệu tầng ứng dụng? -> CHỈ GÓI THỨ 3 (gói 1 và gói 2 cấm mang data -> kẻ tấn công lợi dụng gửi hàng vạn gói SYN bước 1 giả mạo gọi là tấn công SYN Flood!). (3) Nếu rwnd = 0 thì Sender làm gì? Vẫn định kỳ gửi gói 1-byte thăm dò để biết khi nào rwnd > 0 trở lại!",
        keyTakeaway: "Flow control bảo vệ RECEIVER (dựa trên thông báo tường minh rwnd); Congestion control bảo vệ NETWORK CORE (dựa trên suy luận mất gói/độ trễ hoặc cờ ECN)."
      },
      {
        id: "cn-ch3-s5",
        title: "3.5. TCP Congestion Control: Slow Start, AIMD, Tahoe/Reno, CUBIC, BBR, ECN & Fairness",
        slideRef: "Chapter 3 • Slides 108–145, 153–154",
        content: `
          <h4>1. Ba trạng thái kinh điển của TCP Congestion Control (Slides 122–127):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Giai đoạn / Sự kiện</th><th>Điều kiện kích hoạt</th><th>Quy tắc cập nhật <code>cwnd</code> và <code>ssthresh</code></th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Slow Start (Khởi đầu chậm)</strong></td><td>Khi mới mở kết nối (<code>cwnd = 1 MSS</code>) hoặc sau <strong>Timeout</strong>, chừng nào <code>cwnd &lt; ssthresh</code></td><td>Cộng thêm <code>1 MSS</code> cho <strong>MỖI ACK mới</strong> nhận được &rArr; <strong>Tăng GẤP ĐÔI <code>cwnd</code> sau mỗi 1 RTT</strong> (tăng hàm mũ: 1 &rarr; 2 &rarr; 4 &rarr; 8 MSS...).</td></tr>
                <tr><td><strong>Congestion Avoidance (Tránh tắc nghẽn — AIMD)</strong></td><td>Khi <strong><code>cwnd &ge; ssthresh</code></strong></td><td>Cộng <code>MSS &times; (MSS / cwnd)</code> mỗi ACK &rArr; <strong>Tăng TUYẾN TÍNH đúng <code>+1 MSS</code> sau mỗi 1 RTT</strong> (<em>Additive Increase</em>).</td></tr>
                <tr><td><strong>Khi gặp TIMEOUT (Mất gói nặng)</strong></td><td>Cả <strong>TCP Tahoe VÀ TCP Reno</strong> đều xử lý giống hệt nhau!</td><td><code>ssthresh = cwnd / 2</code>;<br><strong><code>cwnd = 1 MSS</code></strong> &rarr; Quay về <strong>Slow Start</strong>!</td></tr>
                <tr><td><strong>Khi gặp 3 Duplicate ACKs (Mất gói nhẹ)</strong></td><td>Phân biệt rõ <strong>Tahoe</strong> vs. <strong>Reno</strong>!</td><td><strong>TCP Tahoe:</strong> Đặt <code>ssthresh = cwnd / 2</code> và <strong><code>cwnd = 1 MSS</code></strong> (về Slow Start).<br><strong>TCP Reno (Fast Recovery):</strong> Đặt <code>ssthresh = cwnd / 2</code>, cắt nửa cửa sổ <strong><code>cwnd = ssthresh</code></strong> (hoặc <code>ssthresh + 3 MSS</code> trong lúc Fast Recovery rồi hạ về <code>ssthresh</code> khi có ACK mới) và vào thẳng <strong>Congestion Avoidance</strong> (<em>Multiplicative Decrease</em>)!</td></tr>
              </tbody>
            </table>
          </div>
          <h4>2. Tiến hóa hiện đại: TCP CUBIC, TCP BBR, ECN &amp; Công thức Thông lượng / Công bằng (Slides 128–154):</h4>
          <ul class="compact-list">
            <li><strong>TCP CUBIC (Slides 128–129):</strong> Mặc định trên Linux; ghi nhớ đỉnh xảy ra mất gói <code>W<sub>max</sub></code>. Sau khi cắt nửa cửa sổ, tăng <code>W</code> theo <strong>hàm bậc ba (cube) của khoảng cách thời gian tới mốc <code>K</code></strong>: tăng nhanh khi còn xa <code>W<sub>max</sub></code>, chậm lại thận trọng khi sát <code>W<sub>max</sub></code>, rồi lại thăm dò nhanh khi vượt <code>W<sub>max</sub></code>.</li>
            <li><strong>TCP BBR (Bottleneck Bandwidth and RTT — Slides 133–136):</strong> Điều khiển dựa trên độ trễ &amp; băng thông thay vì chờ mất gói (<em>"keep the pipe just full enough, but no fuller"</em>), duy trì lượng dữ liệu bay xấp xỉ <strong>Bandwidth-Delay Product (<code>BDP = BtlBw &times; min_RTT</code>)</strong> để đạt thông lượng tối đa mà không gây trễ hàng đợi (bufferbloat).</li>
            <li><strong>ECN (Explicit Congestion Notification — Slide 137):</strong> Hỗ trợ từ mạng: Router đánh dấu <strong>2 bits trong IP header (ToS)</strong> khi sắp nghẽn &rarr; Receiver thấy liền bật cờ <strong><code>ECE</code></strong> trong TCP ACK báo về &rarr; Sender giảm nửa <code>cwnd</code> và bật cờ <strong><code>CWR</code></strong> xác nhận mà không cần đợi rớt gói!</li>
            <li><strong>Thông lượng trung bình &amp; Tính công bằng (Slides 138–140, 153):</strong> Nếu cửa sổ cực đại khi mất gói là <code>W</code> bytes, thông lượng AIMD dao động giữa <code>W/2</code> và <code>W</code> nên: <strong><code>Avg TCP Throughput = (3/4) &middot; W / RTT = 0.75 &middot; W / RTT</code></strong>. Khi <code>K</code> kết nối TCP chia sẻ link cổ chai <code>R</code> (cùng RTT), mỗi kết nối nhận công bằng <code>R / K</code>. <em>Nhưng nếu 1 ứng dụng mở nhiều kết nối TCP song song (VD trình duyệt mở 9 kết nối trên link đã có 1 kết nối khác), nó sẽ chiếm <code>9R/10</code> — không công bằng ở mức ứng dụng!</em></li>
          </ul>
        `,
        examTrap: "Bẫy đề thi kinh điển về đồ thị cwnd: Giả sử cwnd = 16 MSS thì gặp 3 Duplicate ACKs. Ở RTT kế tiếp sau khi khôi phục, cwnd của TCP Reno và TCP Tahoe là bao nhiêu? -> Cả hai đều cập nhật ssthresh = 16/2 = 8 MSS. Nhưng TCP Reno cắt về 8 MSS (rồi tăng tuyến tính 9, 10...), còn TCP Tahoe tụt hẳn về 1 MSS (rồi tăng mũ 2, 4, 8, sau đó mới tuyến tính 9, 10...)!",
        keyTakeaway: "Tốc độ gửi xấp xỉ của TCP tại một thời điểm là Rate ≈ cwnd / RTT (bytes/sec), và trung bình cả chu kỳ răng cưa AIMD là 0.75 * W_max / RTT."
      }
    ]
  },
  {
    id: "ch4",
    number: "Chapter 4",
    tier: "Core",
    title: "Network Layer: Data Plane",
    titleVi: "Tầng Mạng (Mặt phẳng Dữ liệu): Kiến trúc Router, LPM, IPv4/Fragmentation, CIDR, DHCP, NAT, IPv6 & OpenFlow",
    slidesCount: 102,
    loTags: ["CORE EXAM", "102 Slides", "CIDR • NAT • Fragmentation"],
    hasSubnetCalculator: true,
    hasNetworkCalculator: true,
    summary: "Trọng tâm tính toán số 2 trong đề đóng: Phân tách Data Plane vs Control Plane, bên trong Router (TCAM Longest Prefix Matching, Switching Fabrics, HOL blocking, Buffer Sizing, Scheduling FCFS/Priority/RR/WFQ), IPv4 Header & bài toán Phân mảnh (Fragmentation chia 8), quy hoạch Subnet CIDR & gộp tuyến, 4 bước DHCP broadcast, ánh xạ NAT, IPv6 40-byte header & Tunneling, Generalized Forwarding (Match+Action).",
    sections: [
      {
        id: "cn-ch4-s1",
        title: "4.1. Data Plane vs. Control Plane, Router Architecture & Longest Prefix Matching",
        slideRef: "Chapter 4 • Slides 4–29",
        content: `
          <div class="grid-2">
            <div class="info-card">
              <h5>Data Plane (Mặt phẳng Dữ liệu — Forwarding)</h5>
              <p>Chức năng <strong>cục bộ trên từng router (local, per-router)</strong>: quyết định chuyển gói tin vừa đến ở cổng vào (input port) sang cổng ra (output port) nào. Thực thi bằng <strong>phần cứng (hardware)</strong> ở thang thời gian <strong>nanoseconds</strong>.</p>
            </div>
            <div class="info-card">
              <h5>Control Plane (Mặt phẳng Điều khiển — Routing)</h5>
              <p>Logic <strong>toàn mạng (network-wide)</strong>: tính toán đường đi đầu-cuối và nạp bảng forwarding. Thực thi bằng <strong>phần mềm (software)</strong> ở thang <strong>milliseconds</strong> theo 2 hướng: <em>Per-router</em> (OSPF/BGP truyền thống) hoặc <em>SDN</em> (Remote Controller tập trung).</p>
            </div>
          </div>
          <h4>1. Quy tắc Longest Prefix Matching (LPM) &amp; Bộ nhớ TCAM (Slides 18–22):</h4>
          <p>Khi tra bảng chuyển tiếp (forwarding table) cho địa chỉ IP đích, nếu IP đích khớp với nhiều dòng tiền tố (prefix), router <strong>BẮT BUỘC chọn dòng có phần tiền tố khớp DÀI NHẤT (nhiều bit cố định nhất / mặt nạ <code>/x</code> lớn nhất)</strong>. Để đạt tốc độ đường truyền (line speed), các router dùng <strong>TCAM (Ternary Content Addressable Memory)</strong> tìm ra kết quả chỉ trong <strong>1 chu kỳ xung nhịp (1 clock cycle)</strong> bất kể bảng có hàng triệu mục!</p>
          <h4>2. Ba kiểu Kiến trúc Chuyển mạch (Switching Fabrics) &amp; HOL Blocking (Slides 23–29):</h4>
          <ul class="compact-list">
            <li><strong>Switching via Memory:</strong> Thế hệ 1 do CPU điều khiển; mỗi gói phải đi qua system bus <strong>2 lần</strong> (vào RAM rồi từ RAM ra cổng xuất) &rarr; tốc độ bị chặn bởi băng thông bộ nhớ.</li>
            <li><strong>Switching via a Bus:</strong> Input port chuyển thẳng sang output port qua 1 bus dùng chung không cần CPU can thiệp, nhưng tại mỗi thời điểm chỉ chuyển được 1 gói &rarr; bị giới hạn bởi băng thông bus.</li>
            <li><strong>Switching via an Interconnection Network (Crossbar / Clos):</strong> Nhiều đường ngang dọc cho phép <strong>chuyển song song nhiều gói cùng lúc</strong> nếu chúng đi ra các output ports khác nhau!</li>
            <li><strong>Input Port HOL (Head-of-the-Line) Blocking (Slide 29):</strong> Ngay cả với Crossbar, nếu 2 gói ở đầu 2 hàng đợi input cùng tranh chấp 1 output port, 1 gói phải chờ &rarr; làm <strong>chặn luôn gói đứng ngay phía sau nó</strong> dù gói sau đó muốn đi ra một output port đang hoàn toàn rảnh rỗi!</li>
          </ul>
        `,
        examTrap: "Bẫy dịch vụ IP (Best-Effort Service — Slides 10–12): Giao thức IP của Internet đảm bảo điều gì trong 4 yếu tố: Bandwidth, No Loss, In-Order Delivery, Timing? -> Đáp án: KHÔNG ĐẢM BẢO BẤT KỲ YẾU TỐ NÀO (None / No / No / No)! Nhưng chính sự tối giản này giúp Internet phổ biến toàn cầu.",
        keyTakeaway: "Switching via Crossbar là kiến trúc nhanh nhất nhờ tính song song; nếu fabric có tốc độ gấp N lần tốc độ đường dây (N * R_line) cho N cổng vào thì hầu như triệt tiêu được hàng đợi ở input ports."
      },
      {
        id: "cn-ch4-s2",
        title: "4.2. Output Buffering, Packet Scheduling (FCFS, Priority, RR, WFQ) & Net Neutrality",
        slideRef: "Chapter 4 • Slides 30–40",
        content: `
          <h4>1. Kích thước Bộ đệm (Buffer Sizing) &amp; Chính sách Đánh rơi/Đánh dấu Gói (Slides 30–33):</h4>
          <ul class="compact-list">
            <li><strong>Quy tắc truyền thống (RFC 3439):</strong> <code>Buffer = RTT &times; C</code> (với <code>C</code> là dung lượng link).</li>
            <li><strong>Khuyến nghị hiện đại khi có <code>N</code> luồng TCP độc lập đi qua:</strong> <strong><code>Buffer = (RTT &times; C) / &radic;N</code></strong>. <em>(Bộ đệm quá lớn gây hiện tượng <strong>Bufferbloat</strong> làm tăng vọt độ trễ RTT và khiến TCP phản ứng chậm chạp!).</em></li>
            <li><strong>Active Queue Management (Drop / Mark):</strong> <em>Tail drop</em> (đầy thì vứt gói mới đến), <em>Priority drop</em>, hoặc đánh dấu sớm báo nghẽn (<strong>RED / ECN</strong>) trước khi hàng đợi tràn hẳn.</li>
          </ul>
          <h4>2. Bốn cơ chế Lập lịch Gói tin (Packet Scheduling — Slides 34–37):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Thuật toán Lập lịch</th><th>Nguyên lý chọn gói phát tiếp theo</th><th>Ưu / Nhược điểm cần nhớ</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>FCFS (FIFO)</strong></td><td>Phát đúng theo thứ tự thời gian đến output port.</td><td>Đơn giản nhất nhưng không phân biệt dịch vụ thời gian thực (VoIP bị kẹt sau gói tải file).</td></tr>
                <tr><td><strong>Priority Scheduling</strong></td><td>Phân loại vào các hàng đợi ưu tiên; <strong>luôn phục vụ hết hàng ưu tiên cao trước</strong> rồi mới xét hàng thấp (trong cùng 1 mức dùng FCFS).</td><td>Tối ưu độ trễ cho gói điều khiển/VoIP, nhưng hàng ưu tiên thấp có thể bị <strong>đói tài nguyên (starvation)</strong>! (Non-preemptive: gói đang phát dở không bị cắt ngang).</td></tr>
                <tr><td><strong>Round Robin (RR)</strong></td><td>Quét vòng tròn tuần hoàn qua các lớp lưu lượng, mỗi lớp lấy 1 gói (nếu có).</td><td>Công bằng theo lượt và chống starvation, không cho phép gán tỷ trọng băng thông khác nhau.</td></tr>
                <tr><td><strong>Weighted Fair Queuing (WFQ)</strong></td><td>Tổng quát hóa RR: mỗi lớp <code>i</code> có trọng số <code>w<sub>i</sub></code>, được đảm bảo phần băng thông tối thiểu tỷ lệ thuận với trọng số.</td><td>Băng thông đảm bảo cho lớp <code>i</code> trên link <code>R</code> là: <strong><code>R<sub>i</sub> = R &times; (w<sub>i</sub> / &sum; w<sub>j</sub>)</code></strong> (chỉ chia giữa các hàng đang có gói!).</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Net Neutrality (Trung lập mạng — Slides 38–40):</strong> 3 nguyên tắc vàng (FCC 2015): <strong>No Blocking</strong> (không chặn nội dung hợp pháp), <strong>No Throttling</strong> (không bóp băng thông phân biệt ứng dụng), <strong>No Paid Prioritization</strong> (không bán làn đường ưu tiên thu phí).</p>
        `,
        examTrap: "Bẫy bài tập Priority Scheduling (Slide 35): Khi một gói ưu tiên thấp ĐANG ĐƯỢC TRUYỀN DỞ trên dây dẫn (in service) thì một gói ưu tiên cao vừa mới tới, router có ngắt ngang gói thấp để phát gói cao ngay không? -> KHÔNG (Non-preemptive)! Phải đợi gói đang truyền phát xong nốt bit cuối cùng rồi mới lấy gói ưu tiên cao ra phát!",
        keyTakeaway: "WFQ đảm bảo mỗi lớp lưu lượng i luôn nhận được tối thiểu phần băng thông (w_i / tổng w_j) * R ngay cả khi các lớp khác đang tải nặng tối đa."
      },
      {
        id: "cn-ch4-s3",
        title: "4.3. IPv4 Datagram Format & IPv4 Fragmentation Calculation",
        slideRef: "Chapter 4 • Slides 42–43, 100–101",
        content: `
          <h4>1. Cấu trúc IPv4 Header (Tối thiểu 20 bytes không tính Options — Slide 43):</h4>
          <p>Các trường quan trọng nhất: <code>Version (4b = 4)</code>, <code>Header Length (4b, tính theo từ 32-bit)</code>, <code>Type of Service / DiffServ + ECN (8b)</code>, <code>Total Datagram Length (16b, tính theo bytes = Header + Payload, tối đa 65,535 bytes)</code>, <code>16-bit Identifier</code> + <code>Flags (3b)</code> + <code>13-bit Fragment Offset</code> (phục vụ phân mảnh), <code>Time-to-Live TTL (8b — giảm 1 qua mỗi router, về 0 thì hủy gói và báo ICMP)</code>, <code>Upper-layer Protocol (8b — VD: 6 = TCP, 17 = UDP, 1 = ICMP)</code>, <code>Header Checksum (16b — phải tính lại ở MỌI router vì TTL thay đổi!)</code>, <code>Source IP (32b)</code>, <code>Destination IP (32b)</code>.</p>
          <h4>2. Công thức Giải nhanh Bài toán Phân mảnh IPv4 (IPv4 Fragmentation — Slides 100–101):</h4>
          <p>Khi một gói IPv4 lớn kích thước <code>L<sub>total</sub></code> bytes đi vào liên kết có <strong><code>MTU</code></strong> nhỏ hơn, router sẽ cắt gói thành nhiều mảnh nhỏ; việc <strong>ghép mảnh (reassembly) CHỈ diễn ra tại Host Đích cuối cùng</strong> (KHÔNG bao giờ ghép tại router trung gian!):</p>
          <ol class="compact-list">
            <li><strong>Payload gốc:</strong> <code>Data<sub>orig</sub> = L<sub>total</sub> - 20</code> (giả sử IP header chuẩn 20 bytes).</li>
            <li><strong>Payload tối đa mỗi mảnh phải chia hết cho 8:</strong> <strong><code>Data<sub>max</sub> = &lfloor;(MTU - 20) / 8&rfloor; &times; 8</code></strong>. <em>(VD kinh điển Slide 101: <code>MTU = 1500</code> &rarr; <code>1500 - 20 = 1480</code>; kiểm tra <code>1480 / 8 = 185</code> chẵn đẹp &rarr; mỗi mảnh mang tối đa <code>1480 bytes</code> data!).</em></li>
            <li><strong>Mọi mảnh sinh ra từ cùng gói gốc đều có:</strong> Cùng <code>16-bit Identifier = x</code>, và mỗi mảnh đều phải gắn <strong><code>20 bytes</code> IP header riêng</strong> (nên <code>Length của mảnh = Data_mảnh + 20</code>).</li>
            <li><strong>Cờ <code>fragflag</code> (More Fragments - MF):</strong> Tất cả các mảnh đầu/giữa có <strong><code>fragflag = 1</code></strong>; riêng mảnh <strong>CUỐI CÙNG có <code>fragflag = 0</code></strong>.</li>
            <li><strong><code>Fragment Offset</code>:</strong> Bằng <strong>(Vị trí byte dữ liệu đầu tiên của mảnh đó trong payload gốc) CHIA CHO 8</strong>!</li>
          </ol>
          <pre><code>Ví dụ chuẩn Slide 101: Gói gốc 4000 bytes (20B header + 3980B data) đi qua MTU = 1500 bytes:
- Mảnh 1: Data = 1480B (bytes 0..1479)    &rarr; Length = 1500 | ID = x | fragflag = 1 | offset = 0 / 8    = 0
- Mảnh 2: Data = 1480B (bytes 1480..2959) &rarr; Length = 1500 | ID = x | fragflag = 1 | offset = 1480 / 8 = 185
- Mảnh 3: Data = 1020B (bytes 2960..3979) &rarr; Length = 1040 | ID = x | fragflag = 0 | offset = 2960 / 8 = 370
(Kiểm tra: Tổng data = 1480 + 1480 + 1020 = 3980B; Tổng bytes truyền trên dây = 1500 + 1500 + 1040 = 4040B do thêm 2 IP headers = +40B!)</code></pre>
        `,
        examTrap: "3 Bẫy chết người trong bài tập Phân mảnh IPv4: (1) Quên trừ 20 bytes IP header khi chia MTU (lấy 1500/8 là SAI, phải lấy 1480/8 = 185!); (2) Nếu (MTU - 20) KHÔNG chia hết cho 8 (VD MTU = 500 -> 480 chia hết cho 8, nhưng nếu MTU = 520 -> 500 không chia hết cho 8 thì phải làm tròn xuống bội số của 8 gần nhất là 496 bytes data, nên Length mảnh 1 = 496 + 20 = 516 bytes, KHÔNG phải 520!); (3) Mảnh cuối cùng có Length = 1020 + 20 = 1040 bytes (đừng quên cộng lại 20 bytes IP header cho mảnh cuối!).",
        keyTakeaway: "Tại sao Fragment Offset phải chia cho 8? Vì trường Offset trong IPv4 header chỉ có 13 bits (tối đa 8191), trong khi Total Length có 16 bits (65,535 bytes) -> phải đo theo đơn vị khối 8-byte (65536 / 8 = 8192)!"
      },
      {
        id: "cn-ch4-s4",
        title: "4.4. Subnets, CIDR, Route Aggregation, DHCP & NAT",
        slideRef: "Chapter 4 • Slides 44–68",
        content: `
          <h4>1. Địa chỉ IP Interface, Công thức Đảo cô lập (Subnet Recipe) &amp; CIDR (Slides 44–62):</h4>
          <ul class="compact-list">
            <li>Địa chỉ IP gắn với từng <strong>giao diện mạng (interface)</strong> chứ không gắn với cả thiết bị (1 router nối 3 nhánh có 3 địa chỉ IP khác nhau).</li>
            <li><strong>Định nghĩa &amp; Mẹo đếm Subnet (Slide 47–49):</strong> Subnet là tập các interfaces có thể giao tiếp vật lý trực tiếp với nhau <strong>mà không đi qua bất kỳ router trung gian nào</strong>. <em>Mẹo đếm trên hình vẽ:</em> Tháo rời mọi chân interface khỏi host và router &rarr; mỗi "ốc đảo mạng" (island) kể cả <strong>đoạn dây điểm-nối-điểm nối giữa 2 routers</strong> đều là <strong>1 Subnet riêng</strong>!</li>
            <li><strong>CIDR (<code>a.b.c.d/x</code>):</strong> <code>x</code> bit đầu là <em>Subnet part</em>, <code>32 - x</code> bit cuối là <em>Host part</em> &rarr; Số IP khả dụng cho host trong một mạng <code>/x</code> là <strong><code>2<sup>32 - x</sup> - 2</code></strong> (trừ đi địa chỉ mạng toàn bit <code>0</code> và địa chỉ quảng bá <em>broadcast</em> toàn bit <code>1</code> ở phần host).</li>
            <li><strong>Route Aggregation (Gộp tuyến phân cấp — Slides 59–61):</strong> ISP gộp nhiều khối con liên tiếp (VD tám khối <code>200.23.16.0/23</code> .. <code>200.23.30.0/23</code>) thành 1 quảng bá duy nhất <code>200.23.16.0/20</code>. Nếu 1 tổ chức con chuyển sang ISP mới, ISP mới quảng bá tuyến cụ thể hơn <code>200.23.18.0/23</code> &rarr; Các router toàn cầu vẫn gửi đúng nhờ <strong>Longest Prefix Matching (<code>/23 &gt; /20</code>)</strong>!</li>
          </ul>
          <h4>2. DHCP (Dynamic Host Configuration Protocol — Slides 51–57):</h4>
          <p>Giao thức "plug-and-play" chạy ở <strong>Application Layer qua UDP (Client port 68, Server port 67)</strong> gồm <strong>4 bước (DORA)</strong>: (1) <strong>DHCP Discover</strong> (Client broadcast: <code>src 0.0.0.0:68 &rarr; dst 255.255.255.255:67</code>) &rarr; (2) <strong>DHCP Offer</strong> &rarr; (3) <strong>DHCP Request</strong> &rarr; (4) <strong>DHCP ACK</strong>. Ngoài cấp IP cho máy, DHCP còn trả về <strong>3 thông tin sống còn</strong>: <strong>Subnet Mask</strong>, <strong>IP của First-hop Router (Default Gateway)</strong>, và <strong>Tên + IP của Local DNS Server</strong>!</p>
          <h4>3. NAT (Network Address Translation — Slides 64–68):</h4>
          <p>Cho phép toàn bộ mạng LAN nội bộ dùng dải <strong>Private IP</strong> (<strong><code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code></strong>) chia sẻ chung <strong>1 địa chỉ Public IPv4 duy nhất</strong> phía WAN nhờ bảng <strong>NAT Translation Table</strong> ánh xạ cặp <code>(LAN IP, Src Port) &harr; (WAN NAT IP, New Port #)</code> (trường Port dài 16-bit nên hỗ trợ &gt; 60,000 kết nối đồng thời!). <em>Tranh cãi:</em> NAT bị coi là vi phạm nguyên lý phân tầng &amp; <strong>End-to-End Argument</strong> vì router tầng 3 lại can thiệp sửa số hiệu Port của tầng 4 và cản trở kết nối chủ động từ ngoài vào server nằm sau NAT (NAT traversal).</p>
        `,
        examTrap: "Bẫy đếm số Subnet kinh điển (Slide 49): Cho hình 3 routers nối nhau thành hình tam giác, mỗi router nối thêm 1 mạng LAN chứa các PC. Hỏi có tất cả bao nhiêu Subnets? -> Đáp án là 6 SUBNETS (3 mạng LAN + 3 đường nối trực tiếp giữa các cặp routers), rất nhiều sinh viên quên đếm 3 đường nối giữa các routers và chọn nhầm là 3!",
        keyTakeaway: "Bảng tra nhanh CIDR đề đóng: /24 = 256 IPs (254 hosts); /25 = 128 IPs (126 hosts); /26 = 64 IPs (62 hosts); /27 = 32 IPs (30 hosts); /28 = 16 IPs (14 hosts); /29 = 8 IPs (6 hosts); /30 = 4 IPs (2 hosts cho link nối 2 routers)."
      },
      {
        id: "cn-ch4-s5",
        title: "4.5. IPv6, Tunneling, Generalized Forwarding (OpenFlow) & Middleboxes",
        slideRef: "Chapter 4 • Slides 69–98",
        content: `
          <h4>1. IPv6 Datagram (40-byte Fixed Header) &amp; Chuyển đổi sang IPv6 bằng Tunneling (Slides 69–76):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Đặc điểm</th><th>IPv4</th><th>IPv6</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Độ dài Địa chỉ &amp; Header</strong></td><td><strong>32-bit</strong> address; Header biến thiên <strong>20–60 bytes</strong> (có trường Options trực tiếp).</td><td><strong>128-bit</strong> address; Header <strong>cố định đúng 40 bytes</strong> (Options đẩy sang <code>Next Header</code> để router xử lý cực nhanh).</td></tr>
                <tr><td><strong>Header Checksum</strong></td><td>Có (16-bit), phải tính lại ở mọi chặng router.</td><td><strong>LOẠI BỎ HOÀN TOÀN</strong> (để tăng tốc chuyển tiếp tại router; đã có tầng Link &amp; Transport lo!).</td></tr>
                <tr><td><strong>Phân mảnh tại Router</strong></td><td>Cho phép router cắt mảnh gói lớn.</td><td><strong>CẤM router trung gian phân mảnh!</strong> Nếu gói quá lớn, router hủy gói và gửi ICMPv6 <em>"Packet Too Big"</em> về nguồn.</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Tunneling (Đường hầm — Slides 71–74):</strong> Để các đảo mạng IPv6 giao tiếp qua hạ tầng lõi chỉ hiểu IPv4, router biên bọc <strong>toàn bộ gói IPv6 datagram làm phần Payload bên trong một gói IPv4 datagram mới</strong> (<em>"packet within a packet"</em>) để đi xuyên qua các router IPv4 rồi gỡ vỏ tại đầu bên kia đường hầm.</p>
          <h4>2. Generalized Forwarding ("Match + Action" / OpenFlow) &amp; IP Hourglass (Slides 78–97):</h4>
          <ul class="compact-list">
            <li>Thay vì chỉ tra IP đích, <strong>Flow Table</strong> trong OpenFlow khớp mẫu (<strong>Match</strong>) trên 10+ trường xuyên suốt <strong>Link + Network + Transport layers</strong> (Ingress Port, Src/Dst MAC, EthType, VLAN, Src/Dst IP, IP Proto, TCP/UDP Src/Dst Port) rồi thực thi <strong>Action</strong> (<code>Forward</code>, <code>Drop</code>, <code>Modify header</code>, hoặc <code>Encapsulate &amp; Send to Controller</code>), kèm <strong>Priority</strong> &amp; <strong>Counters</strong>.</li>
            <li><strong>Thống nhất 4 thiết bị bằng Match+Action (Slide 84):</strong> <em>Router</em> (match longest dst IP &rarr; forward); <em>Switch</em> (match dst MAC &rarr; forward/flood); <em>Firewall</em> (match IP + TCP/UDP port &rarr; permit/deny); <em>NAT</em> (match IP + port &rarr; rewrite IP + port).</li>
            <li><strong>IP Hourglass &amp; End-to-End Argument (Slides 92–96):</strong> IP đóng vai trò "eo đồng hồ cát hẹp" duy nhất ở tầng 3 kết nối vạn giao thức tầng trên với vạn công nghệ vật lý tầng dưới, trong khi các <strong>Middleboxes</strong> (NAT, Firewall, IDS, Load balancer, Cache, NFV) tạo nên phần "phình eo" hiện đại.</li>
          </ul>
        `,
        examTrap: "Bẫy OpenFlow cực tinh vi: OpenFlow Flow Table có thể khớp (match) những trường của tầng Application (như URL HTTP hay nội dung payload) không? -> KHÔNG! Chuẩn OpenFlow chỉ match các trường header của tầng 2 (Link), tầng 3 (Network) và tầng 4 (Transport)!",
        keyTakeaway: "Ba thứ bị cắt bỏ khỏi IPv6 header chính so với IPv4 để tối ưu tốc độ chuyển mạch phần cứng là: (1) Fragmentation fields, (2) Header Checksum, (3) Variable-length Options trong header chính."
      }
    ]
  },
  {
    id: "ch5",
    number: "Chapter 5",
    tier: "Core",
    title: "Network Layer: Control Plane",
    titleVi: "Tầng Mạng (Mặt phẳng Điều khiển): Dijkstra (LS), Bellman-Ford (DV), OSPF, BGP, SDN/OpenFlow, ICMP & SNMP/NETCONF",
    slidesCount: 121,
    loTags: ["CORE EXAM", "121 Slides", "Dijkstra • BGP • SDN"],
    summary: "Trọng tâm thuật toán & kiến trúc định tuyến: Thuật toán Link-State (Dijkstra) vs Distance-Vector (Bellman-Ford & Count-to-infinity), định tuyến phân cấp Autonomous Systems: Intra-AS (OSPF) vs Inter-AS (BGP Path-Vector, eBGP/iBGP, Policy, Hot-potato & quy tắc chọn tuyến), SDN Controller & OpenFlow messages, ICMP/Traceroute và Quản trị mạng (SNMP/MIB vs NETCONF/YANG).",
    sections: [
      {
        id: "cn-ch5-s1",
        title: "5.1. Routing Algorithms: Link-State (Dijkstra) vs. Distance-Vector (Bellman-Ford)",
        slideRef: "Chapter 5 • Slides 9–52",
        content: `
          <h4>1. Link-State (LS) — Thuật toán Dijkstra (Slides 13–30):</h4>
          <ul class="compact-list">
            <li><strong>Thông tin Toàn cục (Global):</strong> Mỗi nút quảng bá trạng thái liên kết (<em>Link-State Broadcast</em>) cho toàn mạng nên mọi router đều biết đầy đủ bản đồ đồ thị <code>G=(N, E)</code>.</li>
            <li><strong>Cách chạy Dijkstra từ đỉnh nguồn <code>u</code>:</strong> Khởi tạo <code>N' = {u}</code> và gán <code>D(v) = c<sub>u,v</sub></code> cho các láng giềng kề trực tiếp (bằng <code>&infin;</code> nếu không kề). Ở mỗi bước lặp: chọn đỉnh <code>w &notin; N'</code> có <code>D(w)</code> nhỏ nhất đưa vào <code>N'</code>, rồi cập nhật mọi láng giềng <code>v &notin; N'</code> kề <code>w</code> theo công thức: <strong><code>D(v) = min( D(v), &nbsp;D(w) + c<sub>w,v</sub> )</code></strong>.</li>
            <li><strong>Độ phức tạp &amp; Hiện tượng Dao động:</strong> Thuật toán tốn <code>n(n+1)/2 = O(n<sup>2</sup>)</code> phép so sánh (hoặc <code>O(n log n)</code> nếu dùng heap), độ phức tạp bản tin quảng bá <code>O(n<sup>2</sup>)</code> (chính xác <code>O(|N||E|)</code>). Nếu chi phí link phụ thuộc lưu lượng tải, LS có thể bị <strong>dao động định tuyến (route oscillations)</strong>.</li>
          </ul>
          <h4>2. Distance-Vector (DV) — Phương trình Quy hoạch động Bellman-Ford (Slides 32–51):</h4>
          <blockquote><code>D<sub>x</sub>(y) = min<sub>v &isin; Neighbors(x)</sub> { c<sub>x,v</sub> + D<sub>v</sub>(y) }</code></blockquote>
          <ul class="compact-list">
            <li><strong>Phi tập trung, Lặp, Bất đồng bộ &amp; Tự dừng (Decentralized, Iterative, Asynchronous, Self-stopping):</strong> Mỗi nút CHỈ trao đổi vector khoảng cách <code>D<sub>x</sub></code> với các <strong>láng giềng trực tiếp</strong> và CHỈ gửi thông báo khi vector khoảng cách ước lượng của chính nó có sự thay đổi!</li>
            <li><strong>Thay đổi chi phí liên kết (Slides 50–51):</strong> <em>"Good news travels fast"</em> (chi phí giảm thì hội tụ rất nhanh), nhưng <strong><em>"Bad news travels slow"</em> — Bài toán Đếm tới Vô cùng (Count-to-Infinity Problem)</strong>: Khi link tăng chi phí đột ngột (VD từ 4 lên 60), hai nút láng giềng <code>y</code> và <code>z</code> lừa lẫn nhau gây vòng lặp định tuyến (routing loop) tăng dần từng đơn vị cho tới khi vượt mốc chi phí đường vòng thực tế! (Có thể khắc phục cho vòng lặp 2 nút bằng <em>Poisoned Reverse</em>).</li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Tiêu chí so sánh (Slide 52)</th><th>Link-State (LS — Dijkstra)</th><th>Distance-Vector (DV — Bellman-Ford)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Thông tin mạng &amp; Bản tin</strong></td><td>Toàn cục; phát quảng bá <code>O(n<sup>2</sup>)</code> bản tin.</td><td>Chỉ biết láng giềng; chỉ trao đổi cục bộ giữa các nút kề.</td></tr>
                <tr><td><strong>Tốc độ hội tụ</strong></td><td>Nhanh <code>O(n<sup>2</sup>)</code>, nhưng có thể bị <em>oscillations</em>.</td><td>Hội tụ chậm, dễ bị <em>routing loops &amp; count-to-infinity</em>.</td></tr>
                <tr><td><strong>Độ bền vững khi 1 router lỗi/bị chiếm quyền (Robustness)</strong></td><td><strong>Cao hơn:</strong> Router hỏng chỉ quảng bá sai chi phí link của chính nó; mỗi nút tự tính bảng riêng nên lỗi ít lan rộng.</td><td><strong>Kém hơn:</strong> Router hỏng báo sai đường đi tới mọi đích &rarr; lỗi truyền dây chuyền đầu độc toàn mạng (hố đen lưu lượng)!</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy đọc Bảng định tuyến từ cây Dijkstra (Slide 27): Sau khi chạy xong Dijkstra từ đỉnh nguồn u, nếu đường ngắn nhất tới z là u -> x -> y -> z (với p(z) = y), hỏi trong Forwarding Table của u, gói đi z được đẩy ra liên kết (next-hop) nào? -> Phải truy ngược về CHẶNG ĐẦU TIÊN xuất phát từ u là liên kết (u, x), TUYỆT ĐỐI KHÔNG ghi (u, y)!",
        keyTakeaway: "Bellman-Ford là nền tảng của RIP/EIGRP (Distance-Vector), còn Dijkstra là nền tảng của OSPF/IS-IS (Link-State)."
      },
      {
        id: "cn-ch5-s2",
        title: "5.2. Scalable Routing: Intra-AS (OSPF) vs. Inter-AS (BGP Path-Vector, Policy & Hot-Potato)",
        slideRef: "Chapter 5 • Slides 54–76",
        content: `
          <p>Để giải quyết bài toán <strong>Quy mô (Scale)</strong> hàng tỷ IP và <strong>Quyền tự trị quản trị (Administrative Autonomy)</strong>, Internet gom các routers thành các <strong>Autonomous Systems (AS / Domains)</strong>.</p>
          <h4>1. Intra-AS Routing: OSPF (Open Shortest Path First — Slides 58–60):</h4>
          <ul class="compact-list">
            <li>Giao thức chuẩn mở dựa trên <strong>Link-State + Dijkstra</strong> (khác với RIP dựa trên DV).</li>
            <li>Các bản tin quảng bá trạng thái liên kết của OSPF được đóng gói <strong>TRỰC TIẾP bên trong IP Datagram (IP Protocol = 89)</strong> chứ KHÔNG chạy trên TCP hay UDP!</li>
            <li>Hỗ trợ xác thực bảo mật mọi bản tin, cho phép đa đường cùng chi phí (ECMP), và phân cấp 2 tầng <strong>Hierarchical OSPF</strong> gồm <strong>Backbone Area (Area 0)</strong> và các <strong>Local Areas</strong> nối qua <em>Area Border Routers</em> để giới hạn phạm vi flood LSA.</li>
          </ul>
          <h4>2. Inter-AS Routing: BGP (Border Gateway Protocol — Slides 62–76):</h4>
          <ul class="compact-list">
            <li><em>"Chất keo gắn kết toàn bộ Internet"</em> — là giao thức kiểu <strong>Path-Vector</strong> (chống vòng lặp AS triệt để), trao đổi bản tin (<code>OPEN, UPDATE, KEEPALIVE, NOTIFICATION</code>) qua kết nối bán cố định <strong>TCP (Port 179)</strong>.</li>
            <li><strong>eBGP vs. iBGP:</strong> <strong>eBGP</strong> chạy giữa 2 gateway routers thuộc 2 AS khác nhau để học thông tin khả dụng bên ngoài; <strong>iBGP</strong> chạy bên trong cùng 1 AS để phổ biến thông tin đó tới tất cả các routers nội bộ của AS.</li>
            <li><strong>Thuộc tính tuyến BGP (<code>Prefix + Attributes</code>):</strong> Quan trọng nhất là <strong><code>AS-PATH</code></strong> (danh sách các AS mà quảng bá đã đi qua — dùng phát hiện loop và đo số chặng AS) và <strong><code>NEXT-HOP</code></strong> (địa chỉ IP cụ thể của interface trên router biên chặng kế tiếp để bắt đầu sang AS kia — giúp kết hợp BGP với OSPF nội bộ!).</li>
          </ul>
          <h4>3. Quy tắc Thứ tự Ưu tiên Chọn Tuyến của BGP &amp; Hot-Potato Routing (Slides 72–76):</h4>
          <ol class="compact-list">
            <li><strong>Ưu tiên 1 — <code>Local Preference (LocalPref)</code>:</strong> Quyết định dựa trên <strong>Chính sách kinh tế/quản trị (Policy)</strong> của AS (cao nhất thắng).</li>
            <li><strong>Ưu tiên 2 — <code>Shortest AS-PATH</code>:</strong> Nếu cùng LocalPref, chọn đường đi qua ít AS trung gian nhất.</li>
            <li><strong>Ưu tiên 3 — <code>Closest NEXT-HOP Router</code> (Hot-Potato Routing — "Củ khoai nóng"):</strong> Nếu cùng độ dài AS-PATH, router nội bộ dùng OSPF chọn <strong>cổng biên (gateway) có chi phí nội miền (intra-AS cost) nhỏ nhất</strong> để "tống gói tin ra khỏi mạng mình càng sớm càng tốt", không cần quan tâm quãng đường liên miền bên ngoài dài hay ngắn!</li>
            <li><strong>Ưu tiên 4:</strong> Các tiêu chí phụ khác (BGP identifiers...).</li>
          </ol>
        `,
        examTrap: "3 câu hỏi bẫy BGP chắc chắn xuất hiện trong đề thi: (1) OSPF chạy trực tiếp trên IP, còn BGP chạy trên TCP port 179! (2) Trong Intra-AS yếu tố số 1 là Hiệu năng (Performance), còn trong Inter-AS (BGP) yếu tố thống trị số 1 là CHÍNH SÁCH (Policy - VD: ISP không quảng bá đường đi khiến mình phải chở lưu lượng quá cảnh miễn phí cho 2 nhà mạng đối thủ - Slide 73)! (3) Hot-potato routing có đảm bảo tổng chi phí đầu-cuối nhỏ nhất không? -> KHÔNG, nó chỉ tối thiểu hóa chi phí BÊN TRONG AS hiện tại!",
        keyTakeaway: "Thứ tự vàng khi chọn đường BGP: (1) Local Preference (Policy) -> (2) Shortest AS-PATH -> (3) Hot-Potato Routing (nhỏ nhất theo chi phí Intra-AS OSPF tới NEXT-HOP) -> (4) BGP ID."
      },
      {
        id: "cn-ch5-s3",
        title: "5.3. SDN Control Plane Architecture & OpenFlow Protocol Messages",
        slideRef: "Chapter 5 • Slides 78–100",
        content: `
          <p>Định tuyến truyền thống theo kiểu tích hợp dọc đóng kín (<em>monolithic router</em>), rất khó làm kỹ thuật lưu lượng (<strong>Traffic Engineering</strong> như chia tải đa đường hay định tuyến khác nhau theo nguồn) vì công cụ duy nhất chỉ là chỉnh trọng số link. <strong>SDN (Software-Defined Networking)</strong> phá vỡ giới hạn này dựa trên <strong>4 trụ cột đặc trưng (Slide 86)</strong>: (1) Chuyển tiếp dựa trên luồng tổng quát (<em>Generalized flow-based forwarding</em>); (2) Tách rời Data plane và Control plane; (3) Chức năng điều khiển nằm ở Controller bên ngoài switch; (4) Các ứng dụng điều khiển mạng khả lập trình (<em>Programmable control apps</em>).</p>
          <h4>Kiến trúc 3 tầng của SDN &amp; Hai giao diện API (Slides 87–96):</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>Northbound API (Hướng Bắc — Lên trên)</h5>
              <p>Giao diện kết nối giữa <strong>SDN Controller (Network OS</strong> như ONOS, OpenDaylight, Google ORION) với các <strong>Network-control Applications</strong> ở tầng trên (Routing, Access Control, Load Balancing) thông qua RESTful API / Intent.</p>
            </div>
            <div class="info-card">
              <h5>Southbound API (Hướng Nam — Xuống dưới)</h5>
              <p>Giao diện kết nối giữa <strong>SDN Controller</strong> với các <strong>Data-plane Switches</strong> phần cứng ở bên dưới (tiêu biểu là giao thức <strong>OpenFlow</strong> chạy trên TCP, hoặc NETCONF/SNMP).</p>
            </div>
          </div>
          <h4>Phân biệt 2 chiều Bản tin Giao thức OpenFlow (Slides 91–95):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Chiều truyền</th><th>Tên bản tin OpenFlow</th><th>Chức năng chính xác</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Controller &rarr; Switch</strong></td><td><code>Modify-state</code></td><td>Thêm, xóa hoặc sửa các dòng quy tắc (flow entries) trong bảng OpenFlow của switch.</td></tr>
                <tr><td><strong>Controller &rarr; Switch</strong></td><td><code>Packet-out</code></td><td>Controller ra lệnh cho switch phát một gói tin cụ thể đi ra một cổng (port) chỉ định.</td></tr>
                <tr><td><strong>Controller &rarr; Switch</strong></td><td><code>Features / Configure</code></td><td>Truy vấn tính năng phần cứng và đọc/gán tham số cấu hình cho switch.</td></tr>
                <tr><td><strong>Switch &rarr; Controller</strong></td><td><code>Packet-in</code></td><td>Chuyển gói tin không khớp luật nào (hoặc khớp luật gửi lên) từ switch lên cho Controller xử lý.</td></tr>
                <tr><td><strong>Switch &rarr; Controller</strong></td><td><code>Port-status</code></td><td>Thông báo cho Controller biết khi một cổng/liên kết trên switch vừa bị đứt (down) hoặc bật lên (up)!</td></tr>
                <tr><td><strong>Switch &rarr; Controller</strong></td><td><code>Flow-removed</code></td><td>Báo cáo một mục trong bảng luồng trên switch vừa bị xóa (ví dụ do hết hạn timeout).</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy đề thi rất hay tráo chiều bản tin OpenFlow và tráo Northbound/Southbound: Hãy nhớ như bản đồ địa lý: Apps ở trên đỉnh (Bắc -> Northbound API), Switches ở dưới đáy (Nam -> Southbound API). Khi đứt cáp tại Switch S1 (Slide 94): S1 gửi 'Port-status' LÊN Controller (Switch->Controller), sau đó ứng dụng Dijkstra tính lại bảng và Controller gửi 'Modify-state' XUỐNG các switches (Controller->Switch)!",
        keyTakeaway: "SDN Controller là 'tập trung về mặt luận lý' (logically centralized), nhưng khi triển khai thực tế luôn được cài đặt như một HỆ THỐNG PHÂN TÁN (distributed system) để đảm bảo hiệu năng, mở rộng quy mô và chịu lỗi (không bị single point of failure)."
      },
      {
        id: "cn-ch5-s4",
        title: "5.4. ICMP (Ping & Traceroute) and Network Management (SNMP/MIB vs. NETCONF/YANG)",
        slideRef: "Chapter 5 • Slides 102–120",
        content: `
          <h4>1. ICMP (Internet Control Message Protocol) &amp; Cơ chế Traceroute chuẩn Slide (Slides 102–103):</h4>
          <ul class="compact-list">
            <li>ICMP nằm ở tầng Network ngay "phía trên" IP (gói ICMP được đóng làm payload của IP datagram, <code>IP Protocol = 1</code>), mang <code>Type + Code + 8 bytes đầu của IP datagram gây lỗi</code>. Ví dụ: <code>Ping</code> gửi Echo Request (<code>Type 8, Code 0</code>) và nhận Echo Reply (<code>Type 0, Code 0</code>).</li>
            <li><strong>Cơ chế hoạt động của Traceroute (CỰC HAY HỎI TRẮC NGHIỆM):</strong>
              <ol>
                <li>Máy nguồn gửi từng bộ <strong>3 gói UDP segments</strong> hướng tới một số hiệu cổng đích không có ứng dụng nào dùng (<em>unlikely port number</em>), với trường IP <code>TTL = 1</code>, sau đó <code>TTL = 2</code>, <code>TTL = 3</code>...</li>
                <li>Khi bộ gói thứ <code>n</code> tới router thứ <code>n</code>, router giảm TTL về <code>0</code>, hủy gói và gửi trả về nguồn bản tin <strong>ICMP TTL Expired (<code>Type 11, Code 0</code>)</strong> kèm tên/IP của router đó &rarr; Nguồn đo được RTT tới chặng <code>n</code>!</li>
                <li><strong>Điều kiện dừng (Stopping criterion):</strong> Khi gói UDP chạm tới tận <strong>Host Đích cuối cùng</strong>, vì cổng UDP đích không mở nên Host Đích trả về <strong>ICMP Destination Port Unreachable (<code>Type 3, Code 3</code>)</strong> &rarr; Nguồn nhận được Type 3 Code 3 liền dừng chương trình!</li>
              </ol>
            </li>
          </ul>
          <h4>2. Quản trị Mạng: SNMP/MIB truyền thống vs. NETCONF/YANG hiện đại (Slides 105–120):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Đặc điểm</th><th>SNMP &amp; MIB (Slides 108–111)</th><th>NETCONF &amp; YANG (Slides 112–119)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Trọng tâm thiết kế</strong></td><td>Giám sát / truy vấn số liệu thống kê trên <strong>từng thiết bị riêng lẻ</strong> (dùng UDP).</td><td><strong>Cấu hình chủ động trên phạm vi toàn mạng</strong> (hỗ trợ <strong>atomic-commit / rollback</strong> đồng loạt trên nhiều thiết bị!).</td></tr>
                <tr><td><strong>Chế độ &amp; Bản tin chính</strong></td><td>2 chế độ: (1) <em>Request/Response</em> (<code>GetRequest, GetNextRequest, GetBulkRequest, SetRequest &rarr; Response</code>); (2) <em>Trap mode</em> (Agent tự bắn <strong><code>Trap</code></strong> báo sự cố bất thường lên Manager).</td><td>Mô hình RPC mã hóa bằng <strong>XML</strong> chạy trên kênh tin cậy bảo mật (<strong>TLS/SSH over TCP</strong>): <code>&lt;hello&gt;, &lt;get-config&gt;, &lt;edit-config&gt;, &lt;close-session&gt;</code>.</td></tr>
                <tr><td><strong>Ngôn ngữ dữ liệu</strong></td><td>Dữ liệu trạng thái lưu trong <strong>MIB</strong> định nghĩa bởi ngôn ngữ SMI.</td><td>Mô hình hóa cấu trúc, cú pháp và ràng buộc cấu hình hợp lệ bằng ngôn ngữ <strong>YANG</strong>.</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy Traceroute kinh điển: Trong Kurose & Ross (Slide 103), các gói thăm dò (probes) mà Traceroute phát đi là gói gì, và điều gì làm Traceroute dừng lại? -> Phát đi gói UDP (với TTL tăng dần 1, 2, 3...) và dừng lại khi nhận được ICMP 'Port Unreachable' (Type 3, Code 3) từ máy đích (KHÔNG phải dừng vì TTL Expired Type 11!).",
        keyTakeaway: "SNMP mạnh về đọc thống kê thiết bị qua MIB + cảnh báo Trap; NETCONF + YANG mạnh về quản lý cấu hình toàn mạng có giao dịch nguyên tử (atomic multi-device configuration) qua XML/TLS."
      }
    ]
  },
  {
    id: "ch6",
    number: "Chapter 6",
    tier: "Fundamental",
    title: "The Link Layer and LANs",
    titleVi: "Tầng Liên kết Dữ liệu & Mạng LAN: Mã dư CRC, Giao thức MAC (ALOHA, CSMA/CD), ARP, Switch, VLAN & Tổng hợp Web Request",
    slidesCount: 111,
    loTags: ["FUNDAMENTAL", "111 Slides", "CRC • MAC • ARP • Switch"],
    summary: "Kiểm soát lỗi bằng Parity 2D & chia đa thức Modulo-2 CRC, phân loại giao thức đa truy cập MAC (TDMA/FDMA, Slotted/Pure ALOHA, CSMA/CD với Binary Exponential Backoff), địa chỉ phẳng 48-bit MAC, giao thức ARP & bài toán đổi MAC giữ nguyên IP khi qua Router, Switch tự học 4 bước, 802.1Q VLAN, MPLS và kịch bản tổng hợp toàn bộ ngăn xếp 'A Day in the Life of a Web Request'.",
    sections: [
      {
        id: "cn-ch6-s1",
        title: "6.1. Link Services, Parity & CRC Modulo-2 Calculation, and MAC Protocols",
        slideRef: "Chapter 6 • Slides 4–39, 111",
        content: `
          <h4>1. Phát hiện và Sửa lỗi tại NIC: Parity 1D/2D &amp; CRC (Slides 9–16):</h4>
          <ul class="compact-list">
            <li><strong>Single-bit Parity (1D):</strong> Chỉ <em>phát hiện</em> lỗi 1 bit (số lẻ bit lỗi). <strong>Two-dimensional Parity (2D):</strong> Dóng giao điểm hàng và cột lỗi nên <strong>vừa phát hiện VỪA TỰ SỬA ĐƯỢC (correct) mọi lỗi đơn 1 bit</strong> mà không cần phát lại!</li>
            <li><strong>CRC (Cyclic Redundancy Check — Quy tắc tính tay đề đóng):</strong> Cho dữ liệu <code>D</code> và đa thức sinh <strong><code>G</code> dài <code>r + 1</code> bits</strong> (bậc <code>r</code>, bit đầu và cuối bằng 1):
              <ol>
                <li>Nối thêm <strong><code>r</code> chữ số <code>0</code></strong> vào đuôi của <code>D</code> (tương đương <code>D &middot; 2<sup>r</sup></code>).</li>
                <li>Thực hiện phép chia nhị phân không nhớ (<strong>phép trừ chính là phép <code>XOR</code></strong>: hai bit giống nhau ra <code>0</code>, khác nhau ra <code>1</code>) cho chuỗi <code>G</code>.</li>
                <li>Số dư thu được dài đúng <strong><code>r</code> bits chính là mã <code>R</code> (CRC)</strong> &rarr; Khung truyền đi là <code>&lt;D, R&gt;</code>. Tại bên nhận, đem <code>&lt;D, R&gt;</code> chia XOR cho <code>G</code>: nếu dư <code>= 0</code> là hợp lệ, khác <code>0</code> là có lỗi! (Phát hiện 100% lỗi cụm <em>burst errors</em> dài <code>&le; r</code> bits).</li>
              </ol>
            </li>
          </ul>
          <h4>2. Ba họ Giao thức Đa truy cập (Multiple Access Protocols — Slides 21–39):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Phân nhóm MAC</th><th>Giao thức tiêu biểu</th><th>Đặc tính hiệu năng &amp; Công thức cần thuộc</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1. Channel Partitioning</strong> (Chia kênh cố định)</td><td><strong>TDMA, FDMA</strong></td><td>Không bao giờ xung đột (collision-free), công bằng khi tải cao; nhưng <strong>lãng phí ở tải thấp</strong> (nếu chỉ có 1 nút hoạt động cũng chỉ được dùng <code>R / N</code> băng thông!).</td></tr>
                <tr><td><strong>2. Random Access</strong> (Truy cập ngẫu nhiên)</td><td><strong>Pure ALOHA</strong><br><strong>Slotted ALOHA</strong><br><strong>CSMA / CSMA/CD</strong></td><td>1 nút hoạt động được hưởng trọn tốc độ <code>R</code>; tải cao bị xung đột.<br>- Hiệu suất tối đa <strong>Pure ALOHA = <code>1 / (2e) &approx; 0.18 (18%)</code></strong>.<br>- Hiệu suất tối đa <strong>Slotted ALOHA = <code>1 / e &approx; 0.37 (37%)</code></strong> (gấp đôi Pure ALOHA!).<br>- <strong>Ethernet CSMA/CD:</strong> Nghe trước khi nói + Ngừng ngay &amp; phát <em>Jam signal</em> khi đụng độ + <strong>Binary Exponential Backoff</strong>: sau lần đụng độ thứ <code>m</code>, bốc ngẫu nhiên <code>K &isin; {0, 1, ..., 2<sup>m</sup> - 1}</code> (giới hạn <code>m &le; 10</code>) và chờ <code>K &times; 512 bit times</code>! Hiệu suất <code>&approx; 1 / (1 + 5 t<sub>prop</sub> / t<sub>trans</sub>)</code>.</td></tr>
                <tr><td><strong>3. Taking Turns</strong> (Luân phiên)</td><td><strong>Polling, Token Passing</strong></td><td>Kết hợp ưu điểm tải thấp &amp; tải cao; nhược điểm là <em>polling/token overhead</em> và <strong>Single Point of Failure</strong> (chết Master hoặc mất Token). <em>(DOCSIS cáp quang-đồng kết hợp cả FDM, TDM và Random Access!).</em></td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "Bẫy tính CRC & Backoff: (1) Nếu đa thức sinh G = 10011 (dài 5 bits) thì số bit CRC R cần nối thêm vào D là bao nhiêu bits? -> r = 5 - 1 = 4 BITS (KHÔNG phải 5 bits!). (2) Trong Ethernet CSMA/CD, sau lần va chạm thứ m = 3, nút chọn K ngẫu nhiên từ tập nào? -> {0, 1, 2, 3, 4, 5, 6, 7} (tức từ 0 đến 2^3 - 1 = 7, tổng cộng 8 giá trị!).",
        keyTakeaway: "Tại sao CSMA vẫn bị xung đột dù đã nghe kênh rảnh trước khi phát? Chính vì ĐỘ TRỄ TRUYỀN LAN VẬT LÝ (propagation delay t_prop): nút A vừa phát nhưng sóng chưa kịp chạy tới nút B nên B tưởng kênh rảnh và phát chồng lên!"
      },
      {
        id: "cn-ch6-s2",
        title: "6.2. MAC Addressing, ARP, Routing Across Subnets, Ethernet Switches & VLANs",
        slideRef: "Chapter 6 • Slides 41–82",
        content: `
          <h4>1. Địa chỉ 48-bit MAC vs. 32-bit IP &amp; Giao thức ARP (Slides 41–53):</h4>
          <ul class="compact-list">
            <li><strong>MAC Address (48 bits = 6 bytes viết dạng Hex, VD <code>1A-2F-BB-76-09-AD</code>):</strong> Cấu trúc <strong>phẳng (flat)</strong> gắn cứng vào ROM của NIC (như số CCCD &rarr; mang máy đi mạng nào MAC vẫn giữ nguyên). Ngược lại <strong>IP Address (32/128 bits)</strong> có cấu trúc <strong>phân cấp (hierarchical)</strong> như địa chỉ bưu điện &rarr; đổi mạng là phải đổi IP!</li>
            <li><strong>ARP (Address Resolution Protocol):</strong> Ánh xạ IP &rarr; MAC <em>chỉ cho các nút nằm trong CÙNG MỘT SUBNET</em>. Nếu chưa có trong ARP Table:
              <ul>
                <li><strong>ARP Query</strong> được gửi bằng khung <strong>Broadcast (<code>Dest MAC = FF-FF-FF-FF-FF-FF</code>)</strong> để mọi máy trong LAN đều đọc.</li>
                <li><strong>ARP Reply</strong> được máy có IP khớp gửi trả bằng khung <strong>Unicast</strong> trực tiếp về MAC của người hỏi!</li>
              </ul>
            </li>
            <li><strong>Quy luật Đi xuyên Subnet qua Router (A &rarr; Router R &rarr; B — Slides 48–53):</strong> Trong suốt hành trình từ A sang B, <strong><code>Source IP (A)</code> và <code>Dest IP (B)</code> GIỮ NGUYÊN KHÔNG ĐỔI</strong> (trừ khi có NAT), nhưng <strong><code>Source MAC</code> và <code>Dest MAC</code> THAY ĐỔI Ở MỌI CHẶNG LINK</strong>! <em>(Chặng 1: <code>Src MAC = A</code>, <code>Dst MAC = Cổng trái của R</code>; Chặng 2: <code>Src MAC = Cổng phải của R</code>, <code>Dst MAC = B</code>).</em></li>
          </ul>
          <h4>2. Ethernet 802.3, Self-Learning Switch &amp; 802.1Q VLAN (Slides 55–80):</h4>
          <ul class="compact-list">
            <li><strong>Ethernet 802.3:</strong> Dịch vụ <strong>Connectionless &amp; Unreliable</strong> (NIC nhận đúng không gửi ACK, lỗi CRC thì lặng lẽ vứt frame). Switched Ethernet hiện đại dùng liên kết điểm-điểm <strong>Full-duplex</strong> nên <strong>không còn xảy ra collision</strong> giữa các cổng switch!</li>
            <li><strong>4 Quy tắc của Switch Tự học (Self-learning Switch — Slide 66–67):</strong> Khi nhận 1 frame từ cổng <code>x</code> có <code>(Src MAC = S, Dst MAC = D)</code>:
              <ol>
                <li><strong>Learn (Học từ nguồn):</strong> Ghi ngay vào Switch Table cặp <code>(MAC S, cổng x, TTL)</code>.</li>
                <li><strong>Tra cứu đích <code>D</code>:</strong> Nếu <code>D</code> <strong>chưa có</strong> trong bảng (hoặc là broadcast) &rarr; <strong>Flood</strong> (nhân bản ra tất cả các cổng <em>trừ cổng <code>x</code> vừa nhận</em>).</li>
                <li>Nếu <code>D</code> có trong bảng ở cổng <code>y &ne; x</code> &rarr; <strong>Forward chọn lọc</strong> ra đúng cổng <code>y</code>.</li>
                <li>Nếu <code>D</code> có trong bảng ở chính cổng <code>x</code> &rarr; <strong>Filter / Drop</strong> (hủy frame vì đích đã ở cùng nhánh đó rồi).</li>
              </ol>
            </li>
            <li><strong>VLAN &amp; 802.1Q Trunking (Slides 75–80):</strong> Chia 1 switch vật lý thành nhiều miền quảng bá (broadcast domains) ảo cô lập. Lưu lượng nối các VLAN xuyên qua nhiều switch vật lý đi trên cổng <strong>Trunk Port</strong> được chèn thêm thẻ <strong>4-byte 802.1Q Tag</strong> (chứa <strong>12-bit VLAN ID</strong> &rarr; tối đa 4096 VLANs) và phải tính lại CRC. Muốn giao tiếp <em>giữa 2 VLAN khác nhau</em> bắt buộc phải đi qua <strong>Router (Layer 3)</strong>!</li>
          </ul>
        `,
        examTrap: "Bẫy kinh điển bậc nhất môn Mạng: Máy A (subnet 1) gửi gói HTTP tới Server B (subnet 2) qua Router R. Trên đoạn dây LAN nối từ A đến R, trường Destination IP và Destination MAC trong gói tin là của ai? -> Destination IP là của SERVER B, nhưng Destination MAC BẮT BUỘC là của CỔNG ROUTER R (tuyệt đối không bao giờ là MAC của B, vì A không thể ARP sang subnet khác)!",
        keyTakeaway: "Switch là thiết bị tầng 2 'plug-and-play' trong suốt (mỗi cổng là 1 collision domain riêng, nhưng toàn bộ switch vẫn là 1 broadcast domain chung trừ khi chia VLAN); Router là thiết bị tầng 3 chặn đứng các gói broadcast (tách biệt các broadcast domains)."
      },
      {
        id: "cn-ch6-s3",
        title: "6.3. MPLS, Datacenter Networks & Synthesis: A Day in the Life of a Web Request",
        slideRef: "Chapter 6 • Slides 84–108",
        content: `
          <h4>1. MPLS (Multiprotocol Label Switching) &amp; Datacenter Networks (Slides 84–98):</h4>
          <ul class="compact-list">
            <li><strong>MPLS ("Layer 2.5"):</strong> Chèn một tiêu đề <strong>4-byte MPLS header</strong> (chứa <strong>20-bit fixed-length Label</strong>, 3-bit Exp, 1-bit S, 8-bit TTL) nằm kẹp giữa Ethernet header và IP header. Các router hỗ trợ MPLS chuyển tiếp gói cực nhanh <strong>CHỈ dựa trên nhãn cố định (Label)</strong> mà không cần tra IP Longest Prefix Match, cho phép làm Traffic Engineering và chuyển hướng dự phòng cực nhanh (Fast Reroute).</li>
            <li><strong>Datacenter Spine-Leaf Topology:</strong> Các tủ rack chứa 20–40 blades nối lên <strong>Top-of-Rack (TOR / Leaf) switches</strong> rồi nối đa đường chéo lên tầng <strong>Spine / Core switches</strong> để tăng băng thông Đông-Tây và độ tin cậy, đứng trước là <strong>Application-layer Load Balancer</strong>, vận hành bằng SDN và ECN/RDMA (RoCE).</li>
          </ul>
          <h4>2. Tổng hợp Toàn bộ Môn học: "A Day in the Life of a Web Request" (Slides 100–107):</h4>
          <p>Khi một laptop vừa cắm dây Ethernet vào mạng trường học và gõ <code>http://www.google.com</code>, thứ tự chính xác các giao thức kích hoạt từ đầu đến cuối là:</p>
          <ol class="compact-list">
            <li><strong>Bước 1 — <code>DHCP</code> (qua UDP broadcast):</strong> Laptop chưa có gì cả &rarr; chạy 4 bước DHCP (Discover/Offer/Request/ACK) trên Ethernet broadcast; Switch tự học MAC của laptop. Kết thúc bước 1, laptop nhận được: <strong>IP của mình, Subnet Mask, IP của Default Gateway Router, và IP của DNS Server</strong>.</li>
            <li><strong>Bước 2 — <code>ARP</code> (trước cả khi gửi được DNS!):</strong> Laptop muốn gửi gói DNS Query ra ngoài Internet cho DNS Server, nên phải gửi qua First-hop Router, nhưng <em>chưa biết địa chỉ MAC của Router</em>! Laptop phát <strong>ARP Query broadcast</strong> hỏi MAC của IP Gateway Router &rarr; Router trả lời <strong>ARP Reply unicast</strong>.</li>
            <li><strong>Bước 3 — <code>DNS</code> (qua UDP port 53):</strong> Laptop đóng gói DNS Query vào UDP &rarr; IP &rarr; Ethernet gửi tới MAC của Router; Router định tuyến liên miền (nhờ bảng <strong>OSPF / BGP</strong> đã hội tụ sẵn) tới DNS Server &rarr; nhận về <strong>IP của <code>www.google.com</code></strong>.</li>
            <li><strong>Bước 4 — <code>TCP 3-Way Handshake</code> (port 80/443):</strong> Laptop mở socket TCP, gửi <code>SYN</code> &rarr; nhận <code>SYNACK</code> từ Google &rarr; gửi <code>ACK</code> thiết lập xong kết nối tin cậy.</li>
            <li><strong>Bước 5 — <code>HTTP Request / Reply</code>:</strong> Laptop đẩy bản tin <code>HTTP GET</code> vào TCP socket &rarr; Google Web Server trả về <code>HTTP 200 OK</code> chứa mã HTML hiển thị trang web!</li>
          </ol>
        `,
        examTrap: "Câu hỏi sắp xếp thứ tự kinh điển trong đề thi cuối kỳ: 'Khi máy mới cắm mạng mở trình duyệt truy cập www.google.com, thứ tự xuất hiện của gói tin đầu tiên thuộc từng giao thức là gì?' -> Thứ tự BẮT BUỘC là: DHCP -> ARP -> DNS -> TCP (SYN) -> HTTP! Rất nhiều bạn xếp DNS trước ARP là SAI, vì không có ARP lấy MAC của Default Gateway thì gói DNS không thể rời khỏi card mạng của laptop!",
        keyTakeaway: "Chuỗi 5 chữ vàng tổng kết cả môn Mạng máy tính: DHCP -> ARP -> DNS -> TCP -> HTTP."
      }
    ]
  },
  {
    id: "ch7",
    number: "Chapter 7",
    tier: "Fundamental",
    title: "Wireless and Mobile Networks",
    titleVi: "Mạng Không dây & Di động: SNR, Shannon, MIMO, QAM/OFDMA, WiFi 802.11 CSMA/CA (RTS/CTS, 4 MACs) & Kiến trúc 5G",
    slidesCount: 154,
    loTags: ["FUNDAMENTAL", "154 Slides", "WiFi 802.11 • 5G • Shannon"],
    summary: "Đặc trưng kênh vô tuyến (SNR dB, định lý Shannon, Path loss, Multipath, Hidden Terminal), MIMO (Spatial Diversity vs Multiplexing), điều chế QPSK/m-QAM & OFDMA Resource Blocks, giao thức WiFi 802.11 CSMA/CA (DIFS/SIFS, ACK, RTS/CTS & 4 trường địa chỉ MAC), kiến trúc 5G RAN + 5G Core (CUPS: UPF, AMF, SMF, GTP-U tunnel, Handover), Bluetooth & Vệ tinh LEO/GEO.",
    sections: [
      {
        id: "cn-ch7-s1",
        title: "7.1. Wireless Physical Layer: SNR, Shannon Capacity, Hidden Terminals, MIMO, QAM & OFDMA",
        slideRef: "Chapter 7 • Slides 17–58",
        content: `
          <h4>1. Tỷ số Tín hiệu trên Nhiễu (SNR) &amp; Định lý Dung lượng Kênh Shannon (Slides 17–21):</h4>
          <blockquote>
            <code>SNR<sub>dB</sub> = 10 &middot; log<sub>10</sub>( P<sub>signal</sub> / P<sub>noise</sub> )</code> &nbsp;&nbsp;&rArr;&nbsp;&nbsp; <code>C = B &middot; log<sub>2</sub>( 1 + SNR<sub>linear</sub> )</code> &nbsp;(bits/sec)
          </blockquote>
          <p><em>Lưu ý cực quan trọng:</em> Trong công thức Shannon, <code>B</code> tính bằng Hz và <strong><code>SNR</code> bắt buộc phải đổi từ dB ngược về tỷ số tuyến tính (<code>SNR<sub>linear</sub> = 10<sup>SNR<sub>dB</sub> / 10</sup></code>)</strong>! (VD: <code>SNR = 30 dB &rArr; tỷ số tuyến tính = 10<sup>3</sup> = 1000</code>; <code>SNR = 20 dB &rArr; 100</code>; <code>SNR = 0 dB &rArr; P<sub>signal</sub> = P<sub>noise</sub> &rArr; tỷ số = 1</code>).</p>
          <h4>2. Suy hao, Đa đường, Hidden Terminal, MIMO &amp; Điều chế Số (Slides 22–58):</h4>
          <ul class="compact-list">
            <li><strong>Ba thách thức đặc thù của sóng vô tuyến:</strong> (1) <em>Path loss</em> (suy hao công suất tỷ lệ với <code>(f &middot; d)<sup>n</sup></code>); (2) <em>Multipath propagation</em> (tín hiệu phản xạ đến đích lệch thời gian gây nhiễu); (3) <strong>Hidden Terminal Problem</strong>: A và B nghe thấy nhau, B và C nghe thấy nhau, nhưng <strong>A và C bị vật cản hoặc suy hao khoảng cách không nghe thấy nhau</strong> nên cùng phát làm nhiễu nát tín hiệu tại B!</li>
            <li><strong>MIMO (Multiple-Input Multiple-Output — Slides 28–33):</strong> Phân biệt 2 chế độ: <strong>Spatial Diversity</strong> gửi <em>cùng một luồng dữ liệu dư thừa</em> trên nhiều đường không gian để <strong>tăng độ tin cậy &amp; tầm phủ</strong>; còn <strong>Spatial Multiplexing</strong> gửi <em>các luồng dữ liệu độc lập khác nhau</em> song song trên các anten để <strong>nhân bội tốc độ truyền</strong>!</li>
            <li><strong>Adaptive Modulation (BPSK / QPSK / <code>m</code>-QAM — Slides 43–48):</strong> Mỗi ký hiệu (symbol) trong <strong><code>m</code>-QAM mã hóa <code>log<sub>2</sub>(m)</code> bits</strong> (BPSK = 1 bit, QPSK/4-QAM = 2 bits, 16-QAM = 4 bits, 64-QAM = 6 bits). Khi SNR cao &rarr; tự động nâng lên QAM bậc cao để tăng tốc độ; khi SNR thấp &rarr; hạ về QPSK/BPSK để giảm tỷ lệ lỗi bit (BER).</li>
            <li><strong>OFDM &amp; OFDMA (Slides 52–58):</strong> Chia kênh thành nhiều sóng mang con trực giao sát nhau không cần dải bảo vệ (guard bands). Trong 4G/5G và WiFi 6, <strong>OFDMA</strong> nhóm các ký hiệu theo lưới (Tần số &times; Thời gian) thành các <strong>Resource Blocks (RB)</strong> — đơn vị lập lịch nhỏ nhất cấp phát động cho từng thiết bị mỗi 1 ms.</li>
          </ul>
        `,
        examTrap: "Bẫy tính công thức Shannon trong đề đóng: Cho băng thông B = 10 MHz và SNR = 20 dB. Nhiều bạn thay thẳng log2(1 + 20) là SAI HOÀN TOÀN! Phải đổi 20 dB -> 10^(20/10) = 100, rồi tính C = 10 * 10^6 * log2(1 + 100) ≈ 10 * 6.66 = 66.6 Mbps!",
        keyTakeaway: "Tăng băng thông B làm dung lượng kênh C tăng TUYẾN TÍNH, trong khi tăng công suất phát (SNR) chỉ làm C tăng theo hàm LOGARIT."
      },
      {
        id: "cn-ch7-s2",
        title: "7.2. WiFi IEEE 802.11: CSMA/CA (DIFS/SIFS), RTS/CTS & 4-Address Frame Format",
        slideRef: "Chapter 7 • Slides 59–74, 99–101",
        content: `
          <h4>1. Tại sao WiFi 802.11 dùng CSMA/CA (Collision Avoidance) chứ KHÔNG dùng CSMA/CD?</h4>
          <p>Hai lý do cốt lõi: (1) Công suất tín hiệu tự phát tại anten mạnh lấn át hoàn toàn tín hiệu thu yếu ớt từ xa nên card WiFi rất khó vừa phát vừa nghe phát hiện va chạm; (2) Dù người gửi không thấy nhiễu ở chỗ mình thì va chạm vẫn có thể đang xảy ra ở bên nhận do <strong>Hidden Terminal</strong> và Fading!</p>
          <h4>2. Quy trình CSMA/CA với DIFS, SIFS, Link-Layer ACK &amp; RTS/CTS (Slides 61–64):</h4>
          <ul class="compact-list">
            <li><strong>Truyền cơ bản:</strong> Sender nghe kênh rảnh đủ khoảng thời gian <strong><code>DIFS</code></strong> &rarr; phát một mạch <em>toàn bộ</em> khung dữ liệu. Nếu kênh bận &rarr; chọn bộ đếm lùi ngẫu nhiên (<em>random backoff</em>, chỉ đếm lùi khi kênh rảnh, đóng băng khi kênh bận!). Receiver nhận đúng CRC liền chờ khoảng ngắn <strong><code>SIFS</code> (<code>SIFS &lt; DIFS</code> để ưu tiên tuyệt đối!)</strong> rồi gửi trả <strong>Link-layer <code>ACK</code></strong>.</li>
            <li><strong>Cơ chế đặt chỗ bằng RTS / CTS chống Hidden Terminal:</strong> Sender gửi khung nhỏ <strong><code>RTS</code> (Request-to-Send)</strong> chứa thời lượng chiếm kênh (<code>Duration</code>) lên AP &rarr; AP phát quảng bá <strong><code>CTS</code> (Clear-to-Send)</strong> cho mọi máy xung quanh (kể cả các nút ẩn không nghe được Sender!). Các nút khác nghe CTS liền cập nhật bộ đếm nhường kênh (NAV/defer), còn Sender an tâm truyền <code>DATA</code> và nhận <code>ACK</code>.</li>
          </ul>
          <h4>3. Bốn trường Địa chỉ MAC trong Khung 802.11 (Slides 71–72 — CỰC HAY RA THI!):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Trường Địa chỉ</th><th>Định nghĩa tổng quát</th><th>Khi Host H1 gửi lên AP (để ra Router R1)</th><th>Khi AP chuyển khung xuống Host H1 (từ Router R1)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong><code>Address 1</code></strong></td><td>MAC của thiết bị không dây <strong>NHẬN</strong> khung này</td><td><strong><code>AP MAC</code></strong></td><td><strong><code>H1 MAC</code></strong></td></tr>
                <tr><td><strong><code>Address 2</code></strong></td><td>MAC của thiết bị không dây <strong>PHÁT</strong> khung này</td><td><strong><code>H1 MAC</code></strong></td><td><strong><code>AP MAC</code></strong></td></tr>
                <tr><td><strong><code>Address 3</code></strong></td><td>MAC của <strong>giao diện Router</strong> nối với AP (hoặc nguồn/đích trên LAN dây)</td><td><strong><code>R1 MAC</code></strong></td><td><strong><code>R1 MAC</code></strong></td></tr>
                <tr><td><strong><code>Address 4</code></strong></td><td>Chỉ dùng trong chế độ <strong>Ad-hoc / WDS</strong> (cầu nối không dây)</td><td><em>Không sử dụng</em></td><td><em>Không sử dụng</em></td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Khám phá mạng (Association — Slides 100–101):</strong> <em>Passive Scanning (Beaconing)</em>: AP định kỳ phát quảng bá <code>Beacon frames</code> chứa SSID và MAC; <em>Active Scanning (Probing)</em>: Thiết bị chủ động phát quảng bá <code>Probe Request</code> và chờ <code>Probe Response</code> từ các AP.</p>
        `,
        examTrap: "Bẫy thứ tự 3 địa chỉ MAC của 802.11: Khác với Ethernet 802.3 chỉ có 2 MAC (Dest MAC, Src MAC), khung WiFi 802.11 có tới 3 MAC hoạt động vì AP chỉ là thiết bị tầng 2 (Router R1 hoàn toàn không biết sự tồn tại của AP)! Hãy nhớ câu thần chú cho 802.11: 'Addr 1 = Người nhận sóng; Addr 2 = Người phát sóng; Addr 3 = Cổng Router nối dây'!",
        keyTakeaway: "SIFS luôn ngắn hơn DIFS (SIFS < DIFS) để đảm bảo không một trạm nào đang chờ gửi dữ liệu mới có thể nhảy vào cướp kênh trước khi bên nhận kịp gửi trả khung CTS hoặc ACK!"
      },
      {
        id: "cn-ch7-s3",
        title: "7.3. 5G Architecture (RAN & CUPS Core), MAC Scheduling, DRX, Bluetooth & LEO Satellites",
        slideRef: "Chapter 7 • Slides 76–150",
        content: `
          <h4>1. Ngăn xếp 5G RAN (gNodeB), Lập lịch Vô tuyến &amp; Tiết kiệm năng lượng DRX (Slides 76–119):</h4>
          <ul class="compact-list">
            <li><strong>5G RAN User-plane pipeline (từ trên xuống):</strong> <strong><code>PDCP</code></strong> (nén IP header, mã hóa &amp; bảo vệ toàn vẹn) &rarr; <strong><code>RLC</code></strong> (cắt/ghép mảnh khung và truyền tin cậy cục bộ ARQ) &rarr; <strong><code>MAC</code></strong> (đệm, ghép kênh và lập lịch thời gian thực chu kỳ 1 ms) &rarr; <strong><code>PHY</code></strong> (mã hóa kênh, điều chế). Phần điều khiển cấu hình đường ống do <strong><code>RRC</code> (Radio Resource Control)</strong> đảm nhiệm.</li>
            <li><strong>4 chiến lược Lập lịch RB tại trạm gốc (Slides 111–114):</strong> (1) <em>Round Robin</em> (quay vòng mù kênh); (2) <em>Maximum Throughput (MT)</em>: chọn thiết bị có kênh tốt nhất <code>max {d<sub>ik</sub>(t)}</code> dựa trên báo cáo <strong>CQI</strong> (tối đa tổng thông lượng nhưng gây bỏ đói máy ở rìa cell); (3) <em>Blind Equal Throughput (BET)</em>; (4) <strong>Proportional Fairness (PF)</strong>: chọn <strong><code>max { d<sub>ik</sub>(t) / R<sub>i</sub>(t-1) }</code></strong> — cân bằng hoàn hảo giữa thông lượng cao và sự công bằng!</li>
            <li><strong>DRX (Discontinuous Reception — Slide 119):</strong> Thiết bị tắt bộ thu phát vô tuyến theo chu kỳ ngủ ngắn/dài (<em>short/long DRX sleep</em>) để tiết kiệm tới ~98–99% pin khi rỗi.</li>
          </ul>
          <h4>2. 5G Core Network (CUPS), Đường hầm GTP-U, Handover, Bluetooth &amp; LEO/GEO (Slides 121–150):</h4>
          <ul class="compact-list">
            <li><strong>CUPS (Control-Plane and User-Plane Separation):</strong>
              <ul>
                <li><strong>User Plane:</strong> Chỉ gồm <strong><code>UPF</code> (User Plane Function)</strong> đóng vai trò điểm neo chuyển tiếp lưu lượng người dùng ra Internet và bọc đường hầm <strong><code>GTP-U</code> (chạy trên UDP/IP qua giao diện N3)</strong> nối tới trạm gốc <code>gNodeB</code>.</li>
                <li><strong>Control Plane:</strong> <strong><code>AMF</code></strong> (quản lý truy cập, đăng ký &amp; di động), <strong><code>SMF</code></strong> (quản lý phiên PDU, cấp IP cho UE &amp; điều khiển UPF), <strong><code>AUSF</code> + <code>UDM</code></strong> (xác thực SIM &amp; quản lý dữ liệu thuê bao gốc).</li>
              </ul>
            </li>
            <li><strong>5G Handover (Slides 133–136):</strong> Khi UE di chuyển từ Source BS sang Target BS: Source BS thỏa thuận trước với Target BS, chuyển hướng tạm các gói đang dở sang Target BS đệm lại, sau đó Target BS báo <code>AMF/SMF</code> ra lệnh cho <strong><code>UPF</code> đổi đầu cuối đường hầm GTP-U sang Target BS</strong> (giữ nguyên IP của UE nên kết nối TCP không bị đứt!).</li>
            <li><strong>Bluetooth &amp; Vệ tinh:</strong> Bluetooth tạo mạng ad-hoc <strong>Piconet</strong> (&lt;10m, băng tần 2.4 GHz ISM, dùng <strong>Polling + TDM + FHSS nhảy tần 79 kênh</strong> chống nhiễu, tối đa <strong>8 thiết bị active</strong> = 1 Central + 7 Peripherals, không có tầng Network/Transport chuẩn Internet mà dùng L2CAP). Vệ tinh: <strong>GEO</strong> cao ~35,768 km đứng yên nhưng trễ lớn (<strong>RTT ~800 ms</strong>); <strong>LEO</strong> (như Starlink) bay thấp 550–1200 km có độ trễ cực thấp (<strong>RTT ~30 ms</strong>) nhưng di chuyển nhanh nên cần chòm hàng nghìn vệ tinh!</li>
          </ul>
        `,
        examTrap: "Bẫy kiến trúc 5G Core mới trong ấn bản thứ 9 (9th Edition): Đừng nhầm giữa AMF, SMF và UPF! UPF là thành phần DUY NHẤT xử lý gói dữ liệu người dùng (User Plane, nối đường hầm GTP-U/UDP tới gNodeB). Còn AMF lo đăng ký/di động và SMF lo thiết lập phiên/cấp IP (Control Plane)!",
        keyTakeaway: "Proportional Fairness tối đa hóa tỷ số (Tốc độ tức thời kỳ vọng d_ik(t) / Tốc độ trung bình đã nhận R_i(t-1)), vừa khai thác kênh tốt vừa không bỏ đói người dùng sóng yếu."
      }
    ]
  },
  {
    id: "ch8",
    number: "Chapter 8",
    tier: "Fundamental",
    title: "Security in Computer Networks",
    titleVi: "An ninh Mạng: Mật mã Đối xứng (AES), RSA, Xác thực Nonce, Chữ ký số/CA, Diffie-Hellman, PGP, TLS 1.3, IPsec, WPA2/3 & Firewall",
    slidesCount: 123,
    loTags: ["FUNDAMENTAL", "123 Slides", "RSA • TLS 1.3 • Firewall"],
    summary: "4 trụ cột an ninh mạng, mật mã khóa đối xứng (DES/AES) vs khóa công khai RSA (công thức tính khóa & mã hóa số nhỏ), giao thức xác thực Nonce chống Replay, Chữ ký số + Băm mật mã + CA, trao đổi khóa Diffie-Hellman, bảo mật Email PGP 3 khóa, TLS & TLS 1.3 (1-RTT/0-RTT, 4 khóa phiên), IPsec (Transport vs Tunnel, AH vs ESP), bảo mật WiFi (WPA2-PSK 4-way EAPOL vs 802.1x RADIUS) và Firewalls/IDS.",
    sections: [
      {
        id: "cn-ch8-s1",
        title: "8.1. Security Pillars, Symmetric Crypto (DES/AES), RSA Math & Diffie-Hellman",
        slideRef: "Chapter 8 • Slides 4–29, 54–55",
        content: `
          <p><strong>4 Trụ cột của An ninh Mạng (Slide 4):</strong> (1) <strong>Confidentiality (Tính bí mật)</strong> — mã hóa để chỉ người gửi và người nhận hiểu nội dung; (2) <strong>Authentication (Xác thực danh tính)</strong> — chứng minh đúng là người mình xưng danh; (3) <strong>Message Integrity (Toàn vẹn thông điệp)</strong> — phát hiện mọi sự sửa đổi trên đường truyền; (4) <strong>Access &amp; Availability (Tính sẵn sàng)</strong> — dịch vụ luôn truy cập được trước các cuộc tấn công DoS.</p>
          <h4>1. Mật mã Đối xứng (Symmetric Key: DES vs. AES) vs. Khóa Công khai (Public-Key: RSA):</h4>
          <ul class="compact-list">
            <li><strong>Symmetric Key (<code>K<sub>S</sub></code> chung cho cả mã hóa và giải mã — nhanh gấp &ge; 100 lần RSA):</strong> <strong>DES</strong> dùng khóa 56-bit, khối 64-bit (đã quá yếu, bẻ brute-force dưới 1 ngày); <strong>AES</strong> dùng khối <strong>128-bit</strong> với khóa <strong>128, 192 hoặc 256 bits</strong>.</li>
            <li><strong>5 Bước Tính Khóa &amp; Mã hóa RSA (BẮT BUỘC THUỘC ĐỂ GIẢI BÀI TẬP SỐ NHỎ — Slides 21–26):</strong>
              <ol>
                <li>Chọn 2 số nguyên tố <code>p, q</code> &rArr; Tính <strong><code>n = p &middot; q</code></strong> và <strong><code>z = (p - 1)(q - 1)</code></strong>.</li>
                <li>Chọn <code>e &lt; n</code> sao cho <strong><code>gcd(e, z) = 1</code></strong> (<code>e</code> và <code>z</code> nguyên tố cùng nhau).</li>
                <li>Tìm <code>d</code> sao cho <strong><code>(e &middot; d) mod z = 1</code></strong> (tức <code>e &middot; d - 1</code> chia hết cho <code>z</code>).</li>
                <li><strong>Public Key: <code>K<sup>+</sup> = (n, e)</code></strong> (công khai); <strong>Private Key: <code>K<sup>-</sup> = (n, d)</code></strong> (giữ bí mật).</li>
                <li><strong>Mã hóa bản rõ <code>m &lt; n</code>:</strong> <strong><code>c = m<sup>e</sup> mod n</code></strong> &nbsp;|&nbsp; <strong>Giải mã bản mã <code>c</code>:</strong> <strong><code>m = c<sup>d</sup> mod n</code></strong>.</li>
              </ol>
              <em>Tính chất đối xứng cực quý của RSA:</em> <code>K<sup>-</sup>(K<sup>+</sup>(m)) = K<sup>+</sup>(K<sup>-</sup>(m)) = m</code> (dùng khóa nào trước cũng khôi phục lại được <code>m</code>!). Vì RSA rất nặng về tính toán lũy thừa, thực tế người ta <strong>dùng RSA để trao đổi Khóa Phiên đối xứng (Session Key <code>K<sub>S</sub></code>)</strong>, rồi dùng AES với <code>K<sub>S</sub></code> để mã hóa dữ liệu!
            </li>
            <li><strong>Trao đổi khóa Diffie-Hellman (DH — Slides 54–55):</strong> Công khai số nguyên tố <code>p</code> và cơ số <code>g</code>. Alice chọn số bí mật <code>S<sub>A</sub></code> gửi <code>T<sub>A</sub> = g<sup>S<sub>A</sub></sup> mod p</code>; Bob chọn <code>S<sub>B</sub></code> gửi <code>T<sub>B</sub> = g<sup>S<sub>B</sub></sup> mod p</code> &rarr; Cả hai tự tính ra chung bí mật <strong><code>K = T<sub>B</sub><sup>S<sub>A</sub></sup> mod p = T<sub>A</sub><sup>S<sub>B</sub></sup> mod p = g<sup>S<sub>A</sub>S<sub>B</sub></sup> mod p</code></strong> mà không bao giờ gửi khóa qua mạng!</li>
          </ul>
        `,
        examTrap: "Bẫy tính RSA trong đề đóng (ví dụ chuẩn Slide 23: p = 5, q = 7): n = 35, z = 4 * 6 = 24. Nếu chọn e = 5 (nguyên tố cùng nhau với 24), tìm d bằng cách nhẩm bội của 24 cộng 1 chia hết cho 5: 24*1+1 = 25 -> 25 / 5 = 5 (d=5 trùng e) hoặc 24*6+1 = 145 -> d = 29! Đừng bao giờ nhầm công thức z = (p-1)(q-1) thành p*q!",
        keyTakeaway: "Độ an toàn của RSA dựa trên tính khó của bài toán PHÂN TÍCH MỘT SỐ LỚN n RA THỪA SỐ NGUYÊN TỐ (factoring), còn Diffie-Hellman dựa trên bài toán Logarit rời rạc (Discrete Logarithm)."
      },
      {
        id: "cn-ch8-s2",
        title: "8.2. Authentication (Nonce), Digital Signatures, CA, Secure Email (PGP) & TLS 1.3",
        slideRef: "Chapter 8 • Slides 31–73",
        content: `
          <h4>1. Xác thực chống Phát lại (Nonce), Chữ ký số &amp; Tổ chức Chứng thực CA (Slides 31–52):</h4>
          <ul class="compact-list">
            <li><strong>Tiến hóa xác thực <code>ap1.0 &rarr; ap5.0</code>:</strong> Xưng tên (<code>ap1.0</code>) bị mạo danh; kiểm tra IP (<code>ap2.0</code>) bị IP spoofing; gửi mật khẩu rõ hoặc cả <em>mật khẩu đã mã hóa cố định</em> (<code>ap3.0/3.1</code>) đều bị <strong>Playback / Replay Attack</strong> (Trudy thu gói tin rồi phát lại y nguyên)! &rArr; Giải pháp (<code>ap4.0/5.0</code>): Bên xác thực gửi một <strong><code>Nonce R</code> (con số chỉ dùng ĐÚNG MỘT LẦN trong đời)</strong> bắt đối phương mã hóa trả lại để chứng minh đang "sống" (live)!</li>
            <li><strong>Chữ ký số = Mã hóa Bản băm bằng KHÓA RIÊNG CỦA NGƯỜI GỬI:</strong> Bob băm thông điệp qua hàm băm mật mã một chiều (SHA-256/SHA-1/MD5, không bao giờ dùng Internet Checksum vì dễ giả mạo va chạm!) được digest <code>H(m)</code>, rồi ký bằng <strong>Private Key của chính Bob: <code>Signature = K<sub>B</sub><sup>-</sup>(H(m))</code></strong>. Ai cũng dùng <code>K<sub>B</sub><sup>+</sup></code> kiểm tra được &rarr; Đảm bảo <strong>Authentication + Message Integrity + Non-repudiation (Chống chối bỏ)</strong>!</li>
            <li><strong>Certification Authority (CA — chống Man-in-the-Middle ở <code>ap5.0</code>):</strong> CA xác minh danh tính thực của Bob rồi tạo chứng chỉ số gắn tên Bob với khóa công khai của Bob, được <strong>ký bằng khóa riêng của CA: <code>Cert<sub>B</sub> = K<sub>CA</sub><sup>-</sup>(Bob, K<sub>B</sub><sup>+</sup>)</code></strong>.</li>
          </ul>
          <h4>2. Bảo mật E-mail toàn diện (PGP — Dùng đúng 3 khóa! Slide 60) &amp; TLS 1.3 (Slides 62–73):</h4>
          <div class="grid-2">
            <div class="info-card">
              <h5>Secure Email: Alice gửi cho Bob (Slide 60)</h5>
              <p>Để đạt đủ cả <em>Bí mật + Toàn vẹn + Xác thực</em>, Alice dùng <strong>3 khóa</strong>:<br>1. <strong><code>K<sub>A</sub><sup>-</sup></code> (Private của Alice)</strong> ký lên bản băm <code>H(m)</code>.<br>2. <strong><code>K<sub>S</sub></code> (Khóa phiên đối xứng ngẫu nhiên)</strong> mã hóa cả gói <code>[m + K<sub>A</sub><sup>-</sup>(H(m))]</code>.<br>3. <strong><code>K<sub>B</sub><sup>+</sup></code> (Public của Bob)</strong> mã hóa khóa phiên <code>K<sub>S</sub></code> gửi kèm theo!</p>
            </div>
            <div class="info-card">
              <h5>TLS &amp; TLS 1.3 (Port 443 — Slides 66–73)</h5>
              <p>Sinh ra <strong>4 khóa phiên riêng biệt</strong> từ Master Secret: <code>K<sub>c</sub>, M<sub>c</sub></code> (Client&rarr;Server encrypt &amp; MAC) và <code>K<sub>s</sub>, M<sub>s</sub></code> (Server&rarr;Client encrypt &amp; MAC). Chia dòng byte thành các <strong>Records</strong>, đưa cả <code>Data + Record Type + TLS Seq#</code> vào tính MAC để chống <strong>reordering &amp; truncation attack</strong>! <strong>TLS 1.3</strong> bắt buộc dùng <strong>Diffie-Hellman</strong>, rút gọn bắt tay xuống còn <strong><code>1-RTT</code></strong> (hoặc <strong><code>0-RTT</code></strong> khi resume).</p>
            </div>
          </div>
        `,
        examTrap: "Bẫy chọn khóa cực kỳ hay nhầm trong phòng thi: Khi Alice gửi thư cho Bob: (1) Muốn BÍ MẬT (chỉ Bob đọc được) -> mã hóa bằng PUBLIC KEY CỦA BOB (K_B+); (2) Muốn KÝ XÁC THỰC (chứng minh chính Alice viết) -> ký bằng PRIVATE KEY CỦA ALICE (K_A-)! Tuyệt đối không bao giờ có chuyện Alice biết được Private Key của Bob (K_B-) hay mã hóa bí mật bằng K_A+!",
        keyTakeaway: "TLS sử dụng 4 khóa phiên độc lập (2 khóa mã hóa đối xứng + 2 khóa MAC cho hai chiều đi và về) và đánh số thứ tự TLS Sequence Number bên trong MAC để kẻ tấn công không thể tráo thứ tự hay cắt cụt dòng TCP."
      },
      {
        id: "cn-ch8-s3",
        title: "8.3. Network, Wireless & Operational Security: IPsec, WPA2/3 vs. 802.1x, Firewalls & IDS",
        slideRef: "Chapter 8 • Slides 75–123",
        content: `
          <h4>1. Bảo mật Tầng Mạng IPsec: Transport vs. Tunnel Mode &amp; AH vs. ESP (Slides 75–86):</h4>
          <ul class="compact-list">
            <li>IP gốc là phi kết nối, nhưng <strong>IPsec là hướng kết nối (connection-oriented)</strong> thông qua việc thiết lập các <strong>Security Associations (SA — đơn hướng, định danh bởi 32-bit SPI)</strong> bằng giao thức <strong>IKE (Internet Key Exchange)</strong>.</li>
            <li><strong>2 Chế độ:</strong> <strong>Transport Mode</strong> (giữa 2 hosts: giữ nguyên IP header gốc, chỉ mã hóa/xác thực phần <em>payload</em>); <strong>Tunnel Mode</strong> (dùng cho VPN giữa 2 routers/firewalls: <strong>mã hóa &amp; xác thực TOÀN BỘ gói IP gốc kể cả IP header gốc</strong>, rồi bọc thêm một IP header mới ở ngoài nối 2 đầu hầm VPN).</li>
            <li><strong>2 Giao thức:</strong> <strong><code>AH</code> (Authentication Header)</strong> chỉ cung cấp xác thực nguồn + toàn vẹn dữ liệu, <strong>KHÔNG MÃ HÓA (không có confidentiality)</strong>; còn <strong><code>ESP</code> (Encapsulation Security Protocol)</strong> cung cấp <strong>ĐỦ CẢ 3: Mã hóa bí mật + Toàn vẹn + Xác thực nguồn + Chống replay bằng Seq#</strong> (nên được dùng phổ biến hơn hẳn AH).</li>
          </ul>
          <h4>2. Bảo mật WiFi (WPA2/3-PSK vs. 802.1x Enterprise) &amp; Firewalls / IDS (Slides 88–122):</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Cơ chế / Thiết bị</th><th>Thành phần &amp; Nguyên lý hoạt động cốt lõi</th><th>Điểm nhấn bẫy thi trắc nghiệm</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>WiFi Personal (WPA2/3-PSK)</strong></td><td>Dùng chung 1 mật khẩu (Pre-Shared Key) giữa Client và AP. Chạy <strong>4-way EAPOL Handshake</strong> trao đổi nonces để sinh khóa phiên AES dùng 1 lần.</td><td>Mật khẩu gốc <strong>KHÔNG BAO GIỜ được gửi truyền qua sóng</strong> trong 4 bước bắt tay EAPOL!</td></tr>
                <tr><td><strong>WiFi Enterprise (IEEE 802.1x)</strong></td><td>Gồm 3 thực thể: <strong>Supplicant</strong> (thiết bị client), <strong>Authenticator</strong> (WiFi AP — chỉ làm trạm trung chuyển pass-through), và <strong>Authentication Server</strong> (<strong>RADIUS</strong>).</td><td>Giữa Client &harr; AP chạy <code>EAPoL</code>; giữa AP &harr; RADIUS chạy <code>RADIUS over UDP</code>; dùng <code>EAP-TTLS</code> dựng hầm TLS xác thực tài khoản riêng từng người trước rồi mới bắt tay 4 bước mã hóa sóng.</td></tr>
                <tr><td><strong>Stateless vs. Stateful Firewall &amp; App Gateway</strong></td><td>- <strong>Stateless Packet Filter:</strong> Lọc từng gói độc lập qua bảng ACL (Src/Dst IP, Port, Protocol, cờ <code>SYN/ACK</code>).<br>- <strong>Stateful Packet Filter:</strong> Có thêm bảng theo dõi trạng thái kết nối TCP thực tế (chặn gói <code>ACK=1</code> giả mạo không thuộc kết nối nào!).<br>- <strong>Application Gateway:</strong> Kiểm tra sâu tận dữ liệu ứng dụng &amp; xác thực user.</td><td>Trong ACL Stateless, chặn gói đi vào có <code>ACK = 0</code> (tức gói <code>SYN</code> đầu tiên có <code>SYN=1, ACK=0</code>) sẽ <strong>cấm bên ngoài khởi tạo kết nối TCP vào trong</strong>, nhưng vẫn cho máy bên trong kết nối ra ngoài (vì gói trả về có <code>ACK = 1</code>)!</td></tr>
                <tr><td><strong>IDS (Intrusion Detection System)</strong></td><td>Thực hiện <strong>Deep Packet Inspection (DPI)</strong> soi chuỗi ký tự độc hại bên trong payload và tương quan nhiều gói (phát hiện port scan, DoS).</td><td>Firewall chủ yếu lọc header tại biên để chặn; IDS đặt nhiều cảm biến (sensors) soi sâu nội dung payload để phát hiện/cảnh báo xâm nhập.</td></tr>
              </tbody>
            </table>
          </div>
        `,
        examTrap: "3 Bẫy đề thi Chương 8 rất dễ mất điểm: (1) Giao thức AH trong IPsec CÓ mã hóa dữ liệu không? -> KHÔNG, chỉ có ESP mới mã hóa! (2) Trong 802.1x Enterprise, WiFi AP gọi là gì? -> AP là AUTHENTICATOR (chỉ chuyển tiếp bản tin), Client mới là Supplicant, và RADIUS mới là Authentication Server! (3) Quy tắc ACL chặn gói TCP đi vào có 'ACK bit = 0' có tác dụng gì? -> Chặn người ngoài mở kết nối mới vào mạng nội bộ, nhưng cho phép lưu lượng phản hồi của các kết nối do mạng nội bộ mở ra ngoài!",
        keyTakeaway: "Trong chế độ IPsec ESP Tunnel Mode giữa hai router R1 và R2, kẻ nghe lén Trudy đứng giữa đường hầm KHÔNG THỂ thấy payload cũng như IP nguồn/đích thật sự của hai máy trạm bên trong (chỉ thấy IP bề ngoài của hai cổng router R1 và R2)."
      }
    ]
  }
];
