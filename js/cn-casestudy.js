window.CN_CASESTUDIES = [
  {
    id: "cn-cs-01",
    chapter: "ch1",
    lo: "Fundamental • Delay & Throughput",
    timeMinutes: 15,
    title: "Case 1: 4 Thành phần Độ trễ, Bài toán Đoàn xe Caravan & Bottleneck Throughput",
    slideRef: "Chapter 1 • Slides 48–58",
    promptEn: `Part A (Store-and-Forward Nodal Delay): Host A sends a 2,000-byte packet to Host B through 2 intermediate store-and-forward routers (3 links total):
• Link 1 (Access): d1 = 10 km, R1 = 10 Mbps, s = 2 × 10^8 m/s
• Link 2 (Backbone): d2 = 4,000 km, R2 = 1 Gbps, s = 2 × 10^8 m/s
• Link 3 (Access): d3 = 20 km, R3 = 100 Mbps, s = 2 × 10^8 m/s
Each router incurs d_proc = 0.05 ms and d_queue = 0.5 ms. Compute the exact end-to-end delay from the moment Host A begins transmitting the first bit until Host B receives the last bit.

Part B (Caravan Analogy — Slide 51): A 10-car caravan (10-bit packet) travels across two toll booths separated by 100 km. Each toll booth takes 1 minute to service 1 car, and cars propagate on the highway at 1,000 km/hr. Does the 1st car reach the 2nd toll booth BEFORE all 10 cars finish exiting the 1st toll booth? At what exact minute?

Part C (Bottleneck Throughput — Slide 58): 10 clients download a 150 MByte file simultaneously from 10 servers across a shared 120 Mbps core backbone link. Each server has Rs = 50 Mbps and each client has Rc = 20 Mbps. Compute per-client throughput and file download time.`,
    contextVi: "Bài tập tổng hợp rèn kỹ năng đổi đơn vị chuẩn xác 100% trong phòng thi đề đóng cho 4 nguồn độ trễ (L/R vs d/s), trực giác vật lý Caravan và thông lượng nút cổ chai.",
    rubric: [
      "Đổi đúng kích thước gói sang bits (2,000 × 8 = 16,000 bits) và tính riêng d_trans = L/R, d_prop = d/s trên cả 3 chặng.",
      "Cộng đủ độ trễ xử lý & hàng đợi tại 2 routers trung gian để ra tổng d_end-end chính xác đến 0.01 ms.",
      "Giải thích đúng nghịch lý Caravan tốc độ cao trên Slide 51 (bit đầu tới đích khi các bit cuối vẫn chưa rời nguồn).",
      "Áp dụng đúng công thức min(Rs, Rc, R/N) và nhân 8 bit/byte khi tính thời gian tải file 150 MBytes."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Tính chi tiết Độ trễ Đầu-Cuối qua 3 chặng</h4>
      <p>Kích thước gói: <code>L = 2,000 bytes &times; 8 = 16,000 bits = 1.6 &times; 10<sup>4</sup> bits</code>.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Chặng (Link)</th><th><code>d<sub>trans</sub> = L / R</code></th><th><code>d<sub>prop</sub> = d / s</code></th><th>Tổng trễ chặng</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Link 1 (10 km, 10 Mbps)</strong></td><td><code>16,000 / 10<sup>7</sup> = 1.60 ms</code></td><td><code>10<sup>4</sup> / (2&times;10<sup>8</sup>) = 0.05 ms</code></td><td><code>1.65 ms</code></td></tr>
            <tr><td><strong>Link 2 (4000 km, 1 Gbps)</strong></td><td><code>16,000 / 10<sup>9</sup> = 0.016 ms</code></td><td><code>(4&times;10<sup>6</sup>) / (2&times;10<sup>8</sup>) = 20.00 ms</code></td><td><code>20.016 ms</code></td></tr>
            <tr><td><strong>Link 3 (20 km, 100 Mbps)</strong></td><td><code>16,000 / 10<sup>8</sup> = 0.16 ms</code></td><td><code>(2&times;10<sup>4</sup>) / (2&times;10<sup>8</sup>) = 0.10 ms</code></td><td><code>0.26 ms</code></td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>Độ trễ tại <strong>2 routers trung gian</strong>: <code>2 &times; (d<sub>proc</sub> + d<sub>queue</sub>) = 2 &times; (0.05 + 0.50) = 1.10 ms</code>.</li>
        <li><strong>Tổng độ trễ đầu-cuối:</strong> <code>d<sub>end-end</sub> = 1.65 + 20.016 + 0.26 + 1.10 = <strong>23.026 ms</strong></code>!</li>
      </ul>
      <h4>2. Lời giải Part B — Đoàn xe Caravan (Slide 51)</h4>
      <ul>
        <li>Xe thứ nhất mất <code>1 phút</code> qua trạm thu phí 1, rồi chạy 100 km với vận tốc 1000 km/h mất <code>100 / 1000 = 0.1 giờ = 6 phút</code> &rArr; <strong>Xe thứ nhất chạm trạm thu phí 2 ở phút thứ <code>1 + 6 = 7</code>!</strong></li>
        <li>Trong khi đó, trạm thu phí 1 cần tới <code>10 &times; 1 = 10 phút</code> mới phục vụ xong cả 10 xe &rArr; <strong>CÓ! Ở phút thứ 7 khi xe đầu tiên đã tới trạm 2, vẫn còn <code>3 chiếc xe cuối</code> đang xếp hàng tại trạm 1!</strong> (Minh họa trực quan cho trường hợp <code>d<sub>trans</sub> &gt; d<sub>prop</sub></code>).</li>
      </ul>
      <h4>3. Lời giải Part C — Bottleneck Throughput (Slide 58)</h4>
      <ul>
        <li><code>Throughput mỗi client = min(R<sub>s</sub>, R<sub>c</sub>, R / 10) = min(50, 20, 120 / 10) = <strong>12 Mbps</strong></code> (đường trục 120 Mbps chia 10 là cổ chai).</li>
        <li>Thời gian tải file <code>150 MBytes = 150 &times; 8 = 1,200 Mbits</code>: <code>T = 1,200 Mbits / 12 Mbps = <strong>100 giây</strong></code>.</li>
      </ul>
    `
  },
  {
    id: "cn-cs-02",
    chapter: "ch2",
    lo: "Core • HTTP/1.1–3 & Web Caching",
    timeMinutes: 15,
    title: "Case 2: Phân tích RTT của HTTP/1.0, HTTP/1.1, HTTP/2, HTTP/3 (QUIC) & Bài toán Web Cache",
    slideRef: "Chapter 2 • Slides 21–25, 44–57",
    promptEn: `Part A (HTTP RTT & HOL Blocking Comparison): A client visits an HTTPS e-commerce page containing 1 base HTML file, 1 large promotional video banner (O1 = 10 Mbits), and 5 small product icons (O2..O6 = 10 Kbits each), all hosted on the same server with RTT = 50 ms.
1. Ignoring file transmission times, calculate the handshake + request/response latency (in ms) to retrieve all 6 referenced objects + base HTML under:
   (a) Non-persistent HTTP (1 sequential TCP connection, no TLS)
   (b) Persistent HTTP/1.1 without pipelining (no TLS)
   (c) Persistent HTTP/1.1 with pipelining + vanilla TLS (assume 1-RTT TCP + 1-RTT TLS) vs. HTTP/3 over QUIC (first visit vs. 0-RTT resumed visit).
2. Explain how HTTP/2 vs. HTTP/3 behave if O1..O6 are requested simultaneously over a 10 Mbps link and a single packet belonging to O1 is lost!

Part B (Web Cache Dimensioning — Slides 44–47): An enterprise LAN (1 Gbps) connects to the Internet via a 10 Mbps access link. Internal users generate 80 HTTP requests/sec, with average object size 120,000 bits. Internet origin RTT is 1.5 sec.
1. Compute the current access link utilization and explain why users experience massive delays.
2. What minimum local Web cache hit rate h is required to bring the access link utilization down to at most 0.60 (60%), and what is the resulting average end-to-end response time (assuming cache hits take 5 ms on the LAN and cache misses take 1.52 sec)?`,
    contextVi: "Chùm bài tập trọng tâm Chương 2 xuất hiện liên tục trong đề thi: vừa kiểm tra công thức đếm RTT qua các thế hệ HTTP/QUIC, vừa kiểm tra bài toán kinh tế kỹ thuật lắp đặt Web Cache.",
    rubric: [
      "Đếm đúng tổng số đối tượng là 1 (HTML) + 6 (O1..O6) = 7 objects và tính đúng số RTT cho từng chế độ.",
      "Chỉ rõ sự khác biệt cốt lõi giữa Application-layer HOL blocking (HTTP/2 giải quyết bằng frame interleaving) và Transport-layer TCP HOL blocking (chỉ HTTP/3 over QUIC/UDP giải quyết triệt để).",
      "Tính đúng cường độ tải ban đầu (9.6 Mbps / 10 Mbps = 0.96) và giải bất phương trình tìm Hit Rate tối thiểu h >= 0.375.",
      "Tính chính xác độ trễ trung bình có trọng số giữa Cache Hit và Cache Miss."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Đếm RTT &amp; Phân tích HOL Blocking qua 4 thế hệ HTTP</h4>
      <p>Tổng số đối tượng = <code>1 (base HTML) + 6 (O1..O6) = 7 objects</code>, với <code>1 RTT = 50 ms</code>:</p>
      <ul>
        <li><strong>(a) Non-persistent HTTP tuần tự:</strong> <code>2 &times; 7 = 14 RTTs = <strong>700 ms</strong></code>.</li>
        <li><strong>(b) Persistent HTTP/1.1 (không pipelining):</strong> <code>1 RTT (TCP) + 7 RTTs = 8 RTTs = <strong>400 ms</strong></code>.</li>
        <li><strong>(c) So sánh bắt tay bảo mật + Pipelining:</strong>
          <ul>
            <li><em>HTTP/1.1 Pipelining + TLS tách rời:</em> <code>1 RTT (TCP) + 1 RTT (TLS) + 1 RTT (HTML) + 1 RTT (6 objects pipelined) = 4 RTTs = <strong>200 ms</strong></code>.</li>
            <li><em>HTTP/3 over QUIC (lần truy cập đầu — 1-RTT setup):</em> Gộp bắt tay vận chuyển + TLS vào chung <code>1 RTT</code> + <code>1 RTT (HTML)</code> + <code>1 RTT (6 streams)</code> = <code>3 RTTs = <strong>150 ms</strong></code>.</li>
            <li><em>HTTP/3 over QUIC (tái kết nối 0-RTT với Session Ticket):</em> Gửi kèm GET HTML ngay trong gói đầu tiên! Chỉ mất <code>1 RTT (HTML) + 1 RTT (6 streams) = 2 RTTs = <strong>100 ms</strong></code>!</li>
          </ul>
        </li>
        <li><strong>Phân tích mất gói trên <code>O1</code> (10 Mbits trên link 10 Mbps tốn 1 giây truyền):</strong>
          <ul>
            <li>Ở <strong>HTTP/1.1</strong> (FCFS): 5 icon nhỏ <code>O2..O6</code> bị kẹt cứng sau lưng file <code>O1</code> suốt hơn 1 giây (HOL blocking nặng).</li>
            <li>Ở <strong>HTTP/2</strong>: Server cắt nhỏ và đan xen các frames nên bình thường <code>O2..O6</code> về rất nhanh; <strong>NHƯNG khi 1 gói TCP của <code>O1</code> bị mất</strong>, tầng TCP bên dưới giữ lại toàn bộ dòng byte chờ phát lại gói mất nên <strong>cả 5 icon <code>O2..O6</code> đều bị khựng lại (stalled)</strong>!</li>
            <li>Ở <strong>HTTP/3 (QUIC/UDP)</strong>: Mỗi đối tượng đi trên 1 <em>QUIC stream</em> độc lập &rarr; mất gói ở stream <code>O1</code> chỉ làm chờ riêng <code>O1</code>, còn <strong>5 icon <code>O2..O6</code> vẫn được giao lên trình duyệt hiển thị ngay lập tức</strong>!</li>
          </ul>
        </li>
      </ul>
      <h4>2. Lời giải Part B — Tính toán Hiệu quả Web Cache (Slides 44–47)</h4>
      <ol>
        <li><strong>Khi chưa có Cache:</strong> Tốc độ bit yêu cầu = <code>80 req/s &times; 120,000 bits = 9.60 Mbps</code>. Trên đường Access Link <code>10 Mbps</code>, cường độ sử dụng <strong><code>Utilization = 9.60 / 10 = 0.96 (96%)</code></strong> (sát ngưỡng 1 &rarr; hàng đợi tại router biên phình to gây trễ hàng chục giây đến hàng phút!).</li>
        <li><strong>Tìm Hit Rate <code>h</code> để <code>Utilization &le; 0.60</code>:</strong>
          <p>Lưu lượng còn đi qua Access Link là <code>(1 - h) &times; 9.60 Mbps &le; 0.60 &times; 10 = 6.00 Mbps</code> &rArr; <code>1 - h &le; 6.00 / 9.60 = 0.625</code> &rArr; <strong><code>h &ge; 0.375 (37.5%)</code></strong>!</p>
        </li>
        <li><strong>Thời gian phản hồi trung bình tại <code>h = 0.375</code>:</strong>
          <p><code>Delay<sub>avg</sub> = 0.375 &times; 0.005 s + 0.625 &times; 1.52 s = 0.001875 + 0.95 = <strong>0.952 giây</strong></code> (nhanh hơn cả thời gian tải 1 gói từ server gốc 1.5s và rẻ hơn nhiều so với nâng cấp đường truyền WAN!).</p>
        </li>
      </ol>
    `
  },
  {
    id: "cn-cs-03",
    chapter: "ch2",
    lo: "Core • DNS & CDN Redirection",
    timeMinutes: 15,
    title: "Case 3: Truy vết Phân giải DNS (Iterated vs. Recursive) & Thiết kế Bản ghi RR cho CDN",
    slideRef: "Chapter 2 • Slides 71–82, 118",
    promptEn: `Host Bob (bob.eng.vn) clicks a video URL http://stream.cineviet.com/movie99.mp4. Assume all DNS caches are initially EMPTY. cineviet.com outsources video delivery to a CDN provider fastcdn.net.
1. Trace step-by-step all DNS messages exchanged (using standard recursive host-to-local-DNS and iterated local-DNS-to-hierarchy queries) when  cineviet.com's authoritative DNS server uses a CNAME record pointing stream.cineviet.com to edge42.fastcdn.net. Count the exact number of DNS messages sent!
2. Write out the exact 4-tuple Resource Records (Name, Value, Type, TTL) needed across: (a) .com TLD server for cineviet.com, (b) cineviet.com authoritative server (including web redirect to CDN and incoming email @cineviet.com handled by mail.cineviet.com at 203.162.10.25), and (c) fastcdn.net authoritative server (mapping edge42.fastcdn.net to 104.18.9.50).`,
    contextVi: "Kết hợp sơ đồ truy vết DNS Slide 76 với cơ chế CDN DNS Redirection thực tế trên Slide 118 — giúp hiểu sâu cách A, NS, CNAME, MX phối hợp nhịp nhàng.",
    rubric: [
      "Truy vết đủ 2 vòng phân giải Iterated của Local DNS: vòng 1 cho stream.cineviet.com nhận về CNAME, vòng 2 cho edge42.fastcdn.net nhận về bản ghi A.",
      "Đếm chính xác số bản tin DNS trao đổi khi cache rỗng hoàn toàn.",
      "Viết đúng cú pháp chuẩn (Name, Value, Type, TTL) cho cả 4 loại bản ghi A, NS, CNAME, MX mà không nhầm lẫn cột Name và Value."
    ],
    solutionHtml: `
      <h4>1. Truy vết đầy đủ Luồng phân giải DNS kết hợp Chuyển hướng CDN (Slide 76 &amp; 118)</h4>
      <p>Khi cache hoàn toàn rỗng, quá trình diễn ra qua <strong>2 chặng tên miền</strong> (tổng cộng <strong>14 bản tin DNS</strong> = 1 cặp Recursive của Bob + 6 cặp Iterated của Local DNS):</p>
      <ol class="compact-list">
        <li><strong>Msg 1 (Recursive):</strong> Máy Bob hỏi Local DNS (<code>dns.eng.vn</code>): <em>"IP của <code>stream.cineviet.com</code> là gì?"</em></li>
        <li><strong>Msg 2 &amp; 3 (Iterated):</strong> Local DNS hỏi <strong>Root DNS</strong> &rarr; Root trả về NS + A của cụm <strong><code>.com</code> TLD DNS</strong>.</li>
        <li><strong>Msg 4 &amp; 5 (Iterated):</strong> Local DNS hỏi <strong><code>.com</code> TLD DNS</strong> &rarr; TLD trả về NS + A của <strong><code>dns.cineviet.com</code></strong>.</li>
        <li><strong>Msg 6 &amp; 7 (Iterated):</strong> Local DNS hỏi <strong><code>dns.cineviet.com</code></strong> &rarr; Trả về bản ghi <strong><code>CNAME</code></strong>: tên chuẩn thực sự là <strong><code>edge42.fastcdn.net</code></strong>!</li>
        <li><strong>Msg 8 &amp; 9 (Iterated — Vòng 2 sang nhánh <code>.net</code>):</strong> Local DNS hỏi <strong>Root DNS</strong> &rarr; Root chỉ sang cụm <strong><code>.net</code> TLD DNS</strong>.</li>
        <li><strong>Msg 10 &amp; 11 (Iterated):</strong> Local DNS hỏi <strong><code>.net</code> TLD DNS</strong> &rarr; TLD chỉ sang Authoritative DNS của CDN là <strong><code>dns.fastcdn.net</code></strong>.</li>
        <li><strong>Msg 12 &amp; 13 (Iterated):</strong> Local DNS hỏi <strong><code>dns.fastcdn.net</code></strong> &rarr; CDN DNS nhìn IP của <code>dns.eng.vn</code> biết Bob đang ở Việt Nam nên trả về bản ghi <strong><code>A</code></strong> của cụm nút biên gần Bob nhất: <strong><code>104.18.9.50</code></strong>!</li>
        <li><strong>Msg 14 (Recursive Reply):</strong> Local DNS lưu cache và trả IP <code>104.18.9.50</code> về cho máy Bob để Bob mở kết nối tải video trực tiếp từ CDN!</li>
      </ol>
      <h4>2. Bảng Thiết kế chuẩn các DNS Resource Records <code>(Name, Value, Type, TTL)</code></h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Máy chủ lưu trữ</th><th><code>Name</code></th><th><code>Value</code></th><th><code>Type</code></th><th>Ý nghĩa</th></tr>
          </thead>
          <tbody>
            <tr><td><strong><code>.com</code> TLD Server</strong></td><td><code>cineviet.com</code></td><td><code>dns.cineviet.com</code></td><td><strong><code>NS</code></strong></td><td>Chỉ định DNS có thẩm quyền của cineviet</td></tr>
            <tr><td><strong><code>.com</code> TLD Server</strong></td><td><code>dns.cineviet.com</code></td><td><code>203.162.10.2</code></td><td><strong><code>A</code></strong></td><td>Glue record cấp IP của máy chủ DNS trên</td></tr>
            <tr><td><strong><code>dns.cineviet.com</code></strong></td><td><code>stream.cineviet.com</code></td><td><code>edge42.fastcdn.net</code></td><td><strong><code>CNAME</code></strong></td><td>Bí danh chuyển hướng video sang mạng CDN</td></tr>
            <tr><td><strong><code>dns.cineviet.com</code></strong></td><td><code>cineviet.com</code></td><td><code>mail.cineviet.com</code></td><td><strong><code>MX</code></strong></td><td>Chỉ định máy chủ nhận thư <code>@cineviet.com</code></td></tr>
            <tr><td><strong><code>dns.cineviet.com</code></strong></td><td><code>mail.cineviet.com</code></td><td><code>203.162.10.25</code></td><td><strong><code>A</code></strong></td><td>Ánh xạ tên chuẩn Mail Server sang địa chỉ IP</td></tr>
            <tr><td><strong><code>dns.fastcdn.net</code></strong></td><td><code>edge42.fastcdn.net</code></td><td><code>104.18.9.50</code></td><td><strong><code>A</code></strong></td><td>IP thực tế của máy chủ biên CDN phát video</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "cn-cs-04",
    chapter: "ch3",
    lo: "Core • UDP Checksum & Demux",
    timeMinutes: 15,
    title: "Case 4: Tính tay UDP 16-bit One's Complement Checksum & Phân kênh 2-Tuple vs. 4-Tuple",
    slideRef: "Chapter 3 • Slides 20–25, 33–37",
    promptEn: `Part A (16-bit Internet Checksum Calculation): A UDP sender computes the checksum over three 16-bit words:
• Word 1: 01100110 01100000
• Word 2: 01010101 01010101
• Word 3: 10001111 00001100
1. Show the step-by-step binary addition (including any wraparound carry from the MSB) and write the final 16-bit Checksum transmitted by the sender.
2. Show how the receiver verifies the segment. Give a concrete example of a 2-bit transmission error in Words 1 and 2 that this checksum FAILS to detect!

Part B (Socket Demultiplexing): Web/DNS Server S (192.168.1.10) runs both a UDP DNS daemon on port 53 and a TCP HTTP daemon on port 80. Two clients A (10.0.0.1) and B (10.0.0.2) each send:
(i) a UDP query from source port 54321 to S:53; and
(ii) a TCP segment from source port 54321 to S:80 (after handshaking).
How many UDP sockets and how many TCP sockets exist on Server S, and which exact tuple identifies each socket?`,
    contextVi: "Rèn kỹ năng cộng nhị phân 16-bit có nhớ vòng (wraparound) và đảo bit không sai một cột nào trong phòng thi đề đóng.",
    rubric: [
      "Cộng đúng 2 từ đầu, sau đó cộng từ thứ 3 và thực hiện chính xác phép cộng vòng bit tràn (wraparound carry +1 vào LSB).",
      "Đảo toàn bộ 16 bits để ra đúng trường Checksum và chứng minh tổng tại bên nhận bằng 11111111 11111111.",
      "Chỉ ra đúng trường hợp lật 2 bit đối xứng cùng cột khiến tổng không đổi (Slide 37).",
      "Phân biệt rạch ròi 1 UDP socket (2-tuple) so với 3 TCP sockets (1 welcoming + 2 connection sockets 4-tuple)."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Tính từng bước 16-bit One's Complement Checksum</h4>
      <pre><code>Bước 1: Cộng Word 1 và Word 2:
    01100110 01100000   (Word 1)
  + 01010101 01010101   (Word 2)
  -------------------
    10111011 10110101   (Chưa tràn bit nhớ thứ 17)

Bước 2: Cộng tiếp với Word 3:
    10111011 10110101
  + 10001111 00001100   (Word 3)
  -------------------
  1 01001010 11000001   &larr; Sinh ra bit nhớ tràn ra ngoài (Carry-out = 1)!

Bước 3: Cộng vòng bit nhớ vào LSB (Wraparound Carry):
    01001010 11000001
  +                 1
  -------------------
    01001010 11000010   (Tổng bù 1 - One's complement sum)

Bước 4: Đảo tất cả các bit (1 &harr; 0) để ra Checksum gửi đi:
  Checksum = 10110101 00111101</code></pre>
      <ul>
        <li><strong>Kiểm chứng tại Receiver:</strong> Bên nhận lấy tổng 3 từ nhận được (<code>01001010 11000010</code>) cộng với <code>Checksum</code> (<code>10110101 00111101</code>) = <strong><code>11111111 11111111</code></strong> (không có bit <code>0</code> nào &rarr; chấp nhận gói!).</li>
        <li><strong>Ví dụ lỗi 2-bit lọt lưới (Slide 37):</strong> Xét bit cuối cùng (LSB) của Word 1 đang là <code>0</code> và LSB của Word 2 đang là <code>1</code>. Nếu nhiễu đường truyền làm lật đồng thời LSB của Word 1 thành <code>1</code> (<code>+1</code>) và LSB của Word 2 thành <code>0</code> (<code>-1</code>), tổng của hai từ hoàn toàn không thay đổi &rarr; Checksum bị đánh lừa!</li>
      </ul>
      <h4>2. Lời giải Part B — Đếm &amp; Định danh Socket trên Server <code>S</code></h4>
      <ul>
        <li><strong>Phía UDP (Port 53):</strong> Chỉ có <strong>ĐÚNG 1 UDP Socket</strong> định danh bởi 2-tuple <code>(192.168.1.10, 53)</code>. Cả hai gói truy vấn từ A và B (dù cùng cổng nguồn 54321) đều được đưa chung vào socket duy nhất này.</li>
        <li><strong>Phía TCP (Port 80):</strong> Có tất cả <strong>3 TCP Sockets</strong> đang mở:
          <ol>
            <li>1 <em>Welcoming Socket</em> lắng nghe tại cổng <code>80</code>.</li>
            <li>1 <em>Connection Socket</em> riêng cho Client A định danh bởi 4-tuple: <code>(10.0.0.1, 54321, 192.168.1.10, 80)</code>.</li>
            <li>1 <em>Connection Socket</em> riêng cho Client B định danh bởi 4-tuple: <code>(10.0.0.2, 54321, 192.168.1.10, 80)</code>.</li>
          </ol>
        </li>
      </ul>
    `
  },
  {
    id: "cn-cs-05",
    chapter: "ch3",
    lo: "Core • GBN/SR & TCP Seq/ACK",
    timeMinutes: 15,
    title: "Case 5: Truy vết Mất gói Go-Back-N vs. Selective Repeat & Đánh số Byte TCP Fast Retransmit",
    slideRef: "Chapter 3 • Slides 70–91",
    promptEn: `Part A (GBN vs. SR Packet Trace): Sender A transmits 6 packets (pkt0 through pkt5) to Receiver B with window size N = 4. Initially A sends pkt0, pkt1, pkt2, pkt3. Suppose pkt2 is LOST on the wire, while every other packet and ACK arrives without error (and ACKs return before any timeout occurs).
1. Trace the exact sequence of ACKs sent by Receiver B, which packets are discarded vs. buffered, when pkt4 and pkt5 get transmitted, and which packets are retransmitted on timeout under (i) Go-Back-N vs. (ii) Selective Repeat.

Part B (TCP Byte-Stream Seq/ACK & Fast Retransmit): Host A and Host B complete a TCP handshake where A's initial data byte starts at Seq = 1000 and B's starts at Seq = 5000. Host A pipelines 5 segments of 500 bytes each (S1..S5) to Host B (assume B has no data to send back). Suppose S2 is lost, while S1, S3, S4, S5 arrive in order at B.
1. Write the exact (Seq, Payload Bytes, Range) of S1..S5.
2. Write the exact ACK numbers returned by B upon receiving each of S1, S3, S4, S5, identify the exact moment Fast Retransmit fires at A, and state what ACK number B sends right after receiving the retransmitted S2!`,
    contextVi: "Bài toán đối chiếu giúp phân biệt tuyệt đối 3 giao thức rất dễ nhầm: Go-Back-N, Selective Repeat và cơ chế lai ghép thực tế của TCP!",
    rubric: [
      "Truy vết đúng GBN: trượt cửa sổ khi nhận ACK0, ACK1 để gửi tiếp pkt4, pkt5; Receiver vứt pkt3,4,5 và gửi 3 lần dup ACK1; Timeout phát lại cả 4 gói pkt2,3,4,5.",
      "Truy vết đúng SR: Receiver đệm pkt3,4,5 và gửi ACK3, ACK4, ACK5; cửa sổ gửi kẹt ở base=2 nên chỉ gửi tới pkt5 rồi chờ; Timeout chỉ phát lại duy nhất 1 gói pkt2.",
      "Ghi đúng Seq của S1..S5 (1000, 1500, 2000, 2500, 3000) và 4 gói ACK=1500 kích hoạt Fast Retransmit trước khi timeout.",
      "Tính đúng Cumulative ACK nhảy vọt lên 3500 ngay khi S2 phát lại lấp đầy lỗ hổng!"
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Đối chiếu Truy vết Go-Back-N vs. Selective Repeat (<code>N = 4</code>, mất <code>pkt2</code>)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Bước sự kiện</th><th>Go-Back-N (GBN — Slide 72)</th><th>Selective Repeat (SR — Slide 76)</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Nhận <code>pkt0, pkt1</code></strong></td><td>Giao <code>pkt0, pkt1</code>; gửi <code>ACK0, ACK1</code>. Sender nhận được liền trượt cửa sổ sang <code>[2..5]</code> và <strong>bắn tiếp <code>pkt4, pkt5</code></strong>!</td><td>Giao <code>pkt0, pkt1</code>; gửi <code>ACK0, ACK1</code>. Sender trượt cửa sổ sang <code>[2..5]</code> và <strong>bắn tiếp <code>pkt4, pkt5</code></strong>!</td></tr>
            <tr><td><strong>Nhận <code>pkt3, pkt4, pkt5</code> (khi thiếu <code>pkt2</code>)</strong></td><td>Receiver <strong>VỨT BỎ cả <code>pkt3, pkt4, pkt5</code></strong> và gửi lặp lại 3 lần <strong><code>ACK1, ACK1, ACK1</code></strong>!</td><td>Receiver <strong>LƯU ĐỆM <code>pkt3, pkt4, pkt5</code></strong> và gửi biên nhận riêng lẻ <strong><code>ACK3, ACK4, ACK5</code></strong>! (Sender đánh dấu đã nhận 3,4,5 nhưng <code>send_base</code> vẫn ghim ở 2).</td></tr>
            <tr><td><strong>Khi <code>pkt2</code> Timeout</strong></td><td>Sender phải phát lại <strong>CẢ 4 GÓI: <code>pkt2, pkt3, pkt4, pkt5</code></strong> (tổng 10 lượt truyền gói!).</td><td>Sender <strong>CHỈ PHÁT LẠI ĐÚNG 1 GÓI <code>pkt2</code></strong> (tổng chỉ 7 lượt truyền gói!). Khi nhận <code>pkt2</code>, Receiver giao một lèo <code>pkt2..pkt5</code> lên tầng trên!</td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Lời giải Part B — Đánh số Byte TCP &amp; Cú nhảy Cumulative ACK sau Fast Retransmit</h4>
      <ul>
        <li><strong>5 Segments gửi từ A (mỗi gói 500 bytes):</strong>
          <code>S1: Seq=1000</code> (bytes 1000..1499) &nbsp;|&nbsp; <strong><code>S2: Seq=1500</code> (bytes 1500..1999 — BỊ MẤT!)</strong> &nbsp;|&nbsp; <code>S3: Seq=2000</code> (2000..2499) &nbsp;|&nbsp; <code>S4: Seq=2500</code> (2500..2999) &nbsp;|&nbsp; <code>S5: Seq=3000</code> (3000..3499).</li>
        <li><strong>Chuỗi phản hồi của B (lưu đệm <code>S3, S4, S5</code> giống SR nhưng gửi Cumulative ACK giống GBN!):</strong>
          <ul>
            <li>Nhận <code>S1</code> &rarr; gửi <strong><code>ACK = 1500</code></strong> (ACK gốc).</li>
            <li>Nhận <code>S3</code> &rarr; phát hiện hổng byte 1500, đệm <code>S3</code> &rarr; gửi <strong><code>ACK = 1500</code></strong> (Dup ACK #1).</li>
            <li>Nhận <code>S4</code> &rarr; đệm <code>S4</code> &rarr; gửi <strong><code>ACK = 1500</code></strong> (Dup ACK #2).</li>
            <li>Nhận <code>S5</code> &rarr; đệm <code>S5</code> &rarr; gửi <strong><code>ACK = 1500</code></strong> (<strong>Dup ACK #3 — Triple Duplicate ACK!</strong>).</li>
          </ul>
        </li>
        <li><strong>Kích hoạt Fast Retransmit:</strong> Ngay khi nhận gói Dup ACK #3 (<code>ACK = 1500</code> lần thứ 4), Host A <strong>phát lại ngay lập tức một mình gói <code>S2 (Seq = 1500)</code></strong> mà không đợi hết giờ Timeout!</li>
        <li><strong>Cú nhảy ACK khi <code>S2</code> đến đích:</strong> Gói <code>S2</code> (1500..1999) lấp kín lỗ hổng nối liền với <code>S3, S4, S5</code> (2000..3499) đang nằm sẵn trong bộ đệm của B &rArr; Host B lập tức gửi trả <strong><code>ACK = 3500</code></strong> (xác nhận xong toàn bộ đến byte 3499)!</li>
      </ul>
    `
  },
  {
    id: "cn-cs-06",
    chapter: "ch3",
    lo: "Core • Congestion Control & RTT",
    timeMinutes: 15,
    title: "Case 6: Đồ thị Răng cưa TCP Congestion Control (Tahoe vs. Reno) & Tính EWMA Timeout",
    slideRef: "Chapter 3 • Slides 85–86, 122–127",
    promptEn: `Part A (TCP Tahoe vs. Reno cwnd Trace): A TCP connection begins at RTT 1 with cwnd = 1 MSS and initial ssthresh = 8 MSS.
• No loss occurs during RTTs 1 through 9.
• During RTT 9, packet loss is detected via triple duplicate ACKs.
• After recovery, transmission continues through RTT 13, and during RTT 13 a Timeout occurs!
Construct a side-by-side table showing (RTT #, cwnd in MSS, ssthresh in MSS, Phase) from RTT 1 to RTT 15 for (i) TCP Reno vs. (ii) TCP Tahoe.

Part B (EWMA Timeout Calculation): Initially EstimatedRTT = 80 ms and DevRTT = 8 ms (α = 0.125, β = 0.25). Two consecutive non-retransmitted segments yield SampleRTT_1 = 112 ms, followed by SampleRTT_2 = 97 ms. Compute EstimatedRTT, DevRTT, and TimeoutInterval after each sample.`,
    contextVi: "Dạng bài tập đếm từng vòng RTT trên đồ thị cwnd rất hay được tách thành 3–4 câu hỏi trắc nghiệm liên hoàn trong đề thi 60 câu.",
    rubric: [
      "Tăng mũ đúng trong Slow Start (1 -> 2 -> 4 -> 8) và chuyển chính xác sang tăng tuyến tính (+1 MSS mỗi RTT) ngay khi cwnd chạm ssthresh = 8 ở RTT 4.",
      "Tính đúng đỉnh cwnd = 13 MSS ở RTT 9 thì gặp 3 Dup ACKs -> ssthresh mới = floor(13/2) = 6 MSS (hoặc 6.5 MSS).",
      "Phân biệt đúng tại RTT 10: Reno đặt cwnd = 6 MSS (Congestion Avoidance), còn Tahoe reset cwnd = 1 MSS (Slow Start).",
      "Tính nhẩm phân số chuẩn xác 2 vòng cập nhật EWMA EstimatedRTT, DevRTT và TimeoutInterval."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Bảng Truy vết <code>cwnd</code> (đơn vị MSS) từ RTT 1 đến RTT 15</h4>
      <p><em>Quy ước số nguyên chuẩn phòng thi (lấy <code>ssthresh = &lfloor;cwnd / 2&rfloor;</code> tính theo MSS):</em> Từ RTT 1 &rarr; RTT 9 cả Tahoe và Reno chạy giống hệt nhau: RTT 1 (<code>1</code>) &rarr; RTT 2 (<code>2</code>) &rarr; RTT 3 (<code>4</code>) &rarr; RTT 4 (<code>8 = ssthresh</code>, chuyển sang Congestion Avoidance!) &rarr; RTT 5 (<code>9</code>) &rarr; RTT 6 (<code>10</code>) &rarr; RTT 7 (<code>11</code>) &rarr; RTT 8 (<code>12</code>) &rarr; <strong>RTT 9 (<code>cwnd = 12</code> hoặc nếu đếm RTT 1 bắt đầu gửi 1 thì ở RTT 8 là 11, RTT 9 là <code>12 MSS</code>)</strong>.</p>
      <p><em>Hãy kiểm tra từng nấc chính xác:</em> RTT 1: <code>1</code> | RTT 2: <code>2</code> | RTT 3: <code>4</code> | RTT 4: <code>8</code> | RTT 5: <code>9</code> | RTT 6: <code>10</code> | RTT 7: <code>11</code> | RTT 8: <code>12</code> | <strong>RTT 9: <code>13 MSS</code> &rarr; Gặp 3 Dup ACKs!</strong> Khi đó <code>ssthresh_new = &lfloor;13 / 2&rfloor; = 6 MSS</code> (nếu tính chính xác theo bytes là <code>6.5 MSS</code>; dưới đây ghi theo chuẩn nguyên <code>6 MSS</code>):</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Vòng RTT</th><th>TCP Reno: <code>(cwnd, ssthresh)</code> &amp; Trạng thái</th><th>TCP Tahoe: <code>(cwnd, ssthresh)</code> &amp; Trạng thái</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>RTT 1 &rarr; 4</strong></td><td><code>1 &rarr; 2 &rarr; 4 &rarr; 8</code> (<code>ssthresh=8</code>, Slow Start &rarr; chạm ngưỡng ở RTT 4)</td><td>Giống hệt Reno: <code>1 &rarr; 2 &rarr; 4 &rarr; 8</code> (<code>ssthresh=8</code>)</td></tr>
            <tr><td><strong>RTT 5 &rarr; 9</strong></td><td><code>9 &rarr; 10 &rarr; 11 &rarr; 12 &rarr; 13</code> (CA; cuối RTT 9 bị <strong>3 Dup ACKs</strong>!)</td><td>Giống hệt Reno: <code>9 &rarr; 10 &rarr; 11 &rarr; 12 &rarr; 13</code> (bị <strong>3 Dup ACKs</strong>!)</td></tr>
            <tr><td><strong>RTT 10</strong></td><td><strong><code>(6, 6)</code> — Fast Recovery &rarr; vào thẳng CA!</strong></td><td><strong><code>(1, 6)</code> — Tụt hẳn về 1 MSS (Slow Start)!</strong></td></tr>
            <tr><td><strong>RTT 11</strong></td><td><code>(7, 6)</code> — Congestion Avoidance (+1)</td><td><code>(2, 6)</code> — Slow Start (&times;2)</td></tr>
            <tr><td><strong>RTT 12</strong></td><td><code>(8, 6)</code> — Congestion Avoidance (+1)</td><td><code>(4, 6)</code> — Slow Start (&times;2)</td></tr>
            <tr><td><strong>RTT 13 (Timeout!)</strong></td><td><code>(9, 6)</code> &rarr; bị <strong>Timeout</strong> (<code>ssthresh = &lfloor;9/2&rfloor; = 4</code>)</td><td><code>(6, 6)</code> (vừa chạm ngưỡng 6) &rarr; bị <strong>Timeout</strong> (<code>ssthresh = 6/2 = 3</code>)</td></tr>
            <tr><td><strong>RTT 14</strong></td><td><strong><code>(1, 4)</code> — Timeout ép cả Reno về 1 MSS!</strong></td><td><strong><code>(1, 3)</code> — Slow Start</strong></td></tr>
            <tr><td><strong>RTT 15</strong></td><td><code>(2, 4)</code> — Slow Start (&times;2)</td><td><code>(2, 3)</code> — Slow Start (&times;2)</td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Lời giải Part B — Cập nhật 2 bước EWMA RTT (<code>&alpha; = 1/8, &beta; = 1/4</code>)</h4>
      <ul>
        <li><strong>Sau <code>SampleRTT_1 = 112 ms</code></strong> (từ <code>Est = 80, Dev = 8</code>):
          <ul>
            <li><code>Est_1 = 80 + (112 - 80)/8 = 80 + 32/8 = <strong>84 ms</strong></code>.</li>
            <li><code>Dev_1 = (3/4)&times;8 + (1/4)&times;|112 - 80| = 6 + 8 = <strong>14 ms</strong></code> <em>(nếu dùng <code>|112 - 84| = 28</code> thì <code>Dev_1 = 6 + 7 = 13 ms</code>)</em>.</li>
            <li><code>Timeout_1 = 84 + 4 &times; 14 = <strong>140 ms</strong></code> <em>(hoặc <code>84 + 52 = 136 ms</code>)</em>.</li>
          </ul>
        </li>
        <li><strong>Sau <code>SampleRTT_2 = 97 ms</code></strong> (từ <code>Est_1 = 84, Dev_1 = 14</code>):
          <ul>
            <li><code>Est_2 = 84 + (97 - 84)/8 = 84 + 13/8 = <strong>85.625 ms</strong></code>.</li>
            <li><code>Dev_2 = (3/4)&times;14 + (1/4)&times;|97 - 84| = 10.5 + 3.25 = <strong>13.75 ms</strong></code>.</li>
            <li><code>Timeout_2 = 85.625 + 4 &times; 13.75 = 85.625 + 55 = <strong>140.625 ms</strong></code>.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: "cn-cs-07",
    chapter: "ch4",
    lo: "Core • CIDR Subnetting & LPM",
    timeMinutes: 15,
    title: "Case 7: Quy hoạch Chia Subnet CIDR (VLSM), Gộp tuyến & Tra bảng TCAM Longest Prefix Matching",
    slideRef: "Chapter 4 • Slides 18–22, 47–61",
    promptEn: `Part A (VLSM CIDR Allocation): A university is allocated the CIDR block 195.10.24.0/23 (512 total IP addresses). Allocate non-overlapping variable-length CIDR subnets to satisfy four departments without wasting space (allocate largest to smallest):
• Dept A (Computer Science): needs at least 200 usable host IPs
• Dept B (Electrical Eng): needs at least 110 usable host IPs
• Dept C (Administration): needs at least 50 usable host IPs
• Link D (Point-to-point router link): needs 2 router interface IPs
For each subnet, specify (CIDR Network/Prefix, Subnet Mask, First Usable Host IP, Last Usable Host IP, Broadcast IP).

Part B (Route Aggregation & TCAM Longest Prefix Matching): An upstream backbone router holds the following 4 entries:
• 195.10.16.0/20 → Interface 0 (Aggregated ISP-1 block)
• 195.10.24.0/23 → Interface 1 (University main link)
• 195.10.25.128/26 → Interface 2 (Dept C dedicated backup link)
• 0.0.0.0/0 → Interface 3 (Default route)
Determine the exact outgoing interface (and matching prefix length) for packets destined to: (1) 195.10.25.140, (2) 195.10.24.99, (3) 195.10.22.5, and (4) 195.10.33.1.`,
    contextVi: "Bài toán thực chiến số 1 của Chương 4: giúp nắm chắc cách chia nhỏ một khối /23 thành các khối /24, /25, /26, /30 không chồng lấn và tra nhanh LPM theo octet thứ 3 & 4.",
    rubric: [
      "Sắp xếp đúng thứ tự từ lớn đến nhỏ: Dept A (/24 = 254 hosts), Dept B (/25 = 126 hosts), Dept C (/26 = 62 hosts), Link D (/30 = 2 hosts).",
      "Xác định đúng địa chỉ mạng, dải host khả dụng và địa chỉ broadcast của từng khối con không bị chồng chéo.",
      "Đổi nhanh octet thứ 3 & 4 sang nhị phân (hoặc khoảng thập phân) để chọn đúng dòng có tiền tố khớp dài nhất (LPM) cho cả 4 địa chỉ IP đích."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Bảng Quy hoạch Chia Subnet VLSM từ khối <code>195.10.24.0/23</code></h4>
      <p>Khối gốc <code>195.10.24.0/23</code> trải dài từ <code>195.10.24.0</code> đến <code>195.10.25.255</code> (gồm hai dải <code>.24.x</code> và <code>.25.x</code>). Chia lần lượt từ lớn tới nhỏ:</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Đơn vị (Nhu cầu)</th><th>Khối CIDR &amp; Mask</th><th>Số Host khả dụng</th><th>Dải Host khả dụng (First &rarr; Last)</th><th>Broadcast IP</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Dept A (&ge; 200)</strong></td><td><strong><code>195.10.24.0/24</code></strong><br><code>255.255.255.0</code></td><td><code>2<sup>8</sup> - 2 = 254</code></td><td><code>195.10.24.1</code> &rarr; <code>195.10.24.254</code></td><td><code>195.10.24.255</code></td></tr>
            <tr><td><strong>Dept B (&ge; 110)</strong></td><td><strong><code>195.10.25.0/25</code></strong><br><code>255.255.255.128</code></td><td><code>2<sup>7</sup> - 2 = 126</code></td><td><code>195.10.25.1</code> &rarr; <code>195.10.25.126</code></td><td><code>195.10.25.127</code></td></tr>
            <tr><td><strong>Dept C (&ge; 50)</strong></td><td><strong><code>195.10.25.128/26</code></strong><br><code>255.255.255.192</code></td><td><code>2<sup>6</sup> - 2 = 62</code></td><td><code>195.10.25.129</code> &rarr; <code>195.10.25.190</code></td><td><code>195.10.25.191</code></td></tr>
            <tr><td><strong>Link D (2 IPs)</strong></td><td><strong><code>195.10.25.192/30</code></strong><br><code>255.255.255.252</code></td><td><code>2<sup>2</sup> - 2 = 2</code></td><td><code>195.10.25.193</code> &rarr; <code>195.10.25.194</code></td><td><code>195.10.25.195</code></td></tr>
          </tbody>
        </table>
      </div>
      <p><em>(Phần không gian dự phòng còn dư để mở rộng sau này: từ <code>195.10.25.196</code> đến <code>195.10.25.255</code> = 60 IPs!).</em></p>
      <h4>2. Lời giải Part B — Tra cứu TCAM Longest Prefix Matching</h4>
      <ul>
        <li>Hiểu nhanh phạm vi 3 tiền tố đầu:
          <ul>
            <li><code>195.10.16.0/20</code>: 20 bits đầu cố định (octet 3 từ <code>16</code> đến <code>16 + 15 = 31</code>, tức <code>195.10.[16..31].x</code>).</li>
            <li><code>195.10.24.0/23</code>: 23 bits đầu cố định (octet 3 là <code>24..25</code>, tức <code>195.10.[24..25].x</code>).</li>
            <li><code>195.10.25.128/26</code>: 26 bits đầu cố định (<code>195.10.25.[128..191]</code>).</li>
          </ul>
        </li>
        <li><strong>(1) Đích <code>195.10.25.140</code>:</strong> Khớp cả <code>/20</code>, <code>/23</code>, và <code>/26</code> (vì 140 nằm trong <code>[128..191]</code>) &rArr; Chọn tiền tố dài nhất <strong><code>/26 &rarr; Interface 2</code></strong>!</li>
        <li><strong>(2) Đích <code>195.10.24.99</code>:</strong> Khớp <code>/20</code> và <code>/23</code> (không khớp <code>/26</code>) &rArr; Chọn <strong><code>/23 &rarr; Interface 1</code></strong>!</li>
        <li><strong>(3) Đích <code>195.10.22.5</code>:</strong> Octet 3 = <code>22</code> nằm trong <code>[16..31]</code> nên chỉ khớp <code>/20</code> (và <code>/0</code>) &rArr; Chọn <strong><code>/20 &rarr; Interface 0</code></strong>!</li>
        <li><strong>(4) Đích <code>195.10.33.1</code>:</strong> Octet 3 = <code>33</code> nằm ngoài <code>[16..31]</code> nên chỉ khớp tuyến mặc định <strong><code>0.0.0.0/0 &rarr; Interface 3</code></strong>!</li>
      </ul>
    `
  },
  {
    id: "cn-cs-08",
    chapter: "ch4",
    lo: "Core • IPv4 Fragmentation & NAT",
    timeMinutes: 15,
    title: "Case 8: Phân mảnh IPv4 Đa chặng (MTU 1500 → MTU 620) & Bảng Ánh xạ NAT",
    slideRef: "Chapter 4 • Slides 64–68, 100–101",
    promptEn: `Part A (Two-Stage IPv4 Fragmentation): Host S sends a single IPv4 datagram of total length 4,000 bytes (20-byte IPv4 header, ID = 777, no options) toward Host D:
• Hop 1 has MTU_1 = 1,500 bytes (exact Slide 101 scenario).
• Hop 2 further downstream has a smaller MTU_2 = 620 bytes!
1. Show the complete fragment table (Fragment #, Total Length, Payload Range, ID, fragflag MF, Fragment Offset) after Hop 1 (MTU = 1500).
2. Show what happens when the 1st fragment from Hop 1 (1,500 bytes) enters Hop 2 (MTU = 620)! (Hint: 620 - 20 = 600; check carefully whether 600 is divisible by 8!). Where are all resulting sub-fragments finally reassembled?

Part B (NAT Translation Table): Two laptops inside home LAN 192.168.1.0/24 (H1 = 192.168.1.10, H2 = 192.168.1.20) browse the same HTTPS server 142.250.1.99:443 through a NAT home router whose single public WAN IP is 203.113.50.8. Both laptops happen to pick the exact same ephemeral TCP source port 49152! Write out the NAT Translation Table entries and the 4 packet headers (outgoing from H1/H2, after NAT, incoming reply to NAT, after NAT to LAN) proving why no port collision occurs.`,
    contextVi: "Nâng tầm bài toán phân mảnh chuẩn Slide 101 lên phân mảnh nối tiếp 2 chặng (bẫy chia hết cho 8 cực hay!) kết hợp xử lý trùng cổng nguồn phía sau NAT.",
    rubric: [
      "Lập đúng bảng 3 mảnh sau Hop 1 (1500/offset 0/MF=1; 1500/offset 185/MF=1; 1040/offset 370/MF=0).",
      "Kiểm tra đúng 600 / 8 = 75 chẵn ở Hop 2 -> cắt mảnh 1 (1480B data) thành 3 mảnh con (600B, 600B, 280B data) và giữ fragflag MF = 1 cho CẢ 3 mảnh con vì phía sau vẫn còn Mảnh 2 & Mảnh 3!",
      "Khẳng định việc ghép mảnh CHỈ diễn ra một lần duy nhất tại Host Đích D.",
      "Lập đúng bảng NAT cấp 2 cổng WAN khác nhau (VD 60001 và 60002) giải quyết triệt để trùng cổng nguồn 49152 giữa H1 và H2."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Phân mảnh IPv4 qua 2 chặng liên tiếp</h4>
      <p><strong>Chặng 1 (<code>MTU_1 = 1500 bytes</code> &rArr; <code>Data_max = 1480B</code>, <code>1480 / 8 = 185</code>):</strong> Gói gốc <code>4000B = 20B hdr + 3980B data</code> tách thành 3 mảnh:</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Mảnh (Hop 1)</th><th>Total Length</th><th>Dải Byte Payload gốc</th><th>ID</th><th><code>fragflag (MF)</code></th><th><code>Fragment Offset</code></th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Mảnh 1</strong></td><td><code>1500 B</code> (20 + 1480)</td><td><code>Bytes 0 .. 1479</code></td><td><code>777</code></td><td><strong><code>1</code></strong></td><td><code>0 / 8 = <strong>0</strong></code></td></tr>
            <tr><td><strong>Mảnh 2</strong></td><td><code>1500 B</code> (20 + 1480)</td><td><code>Bytes 1480 .. 2959</code></td><td><code>777</code></td><td><strong><code>1</code></strong></td><td><code>1480 / 8 = <strong>185</strong></code></td></tr>
            <tr><td><strong>Mảnh 3</strong></td><td><code>1040 B</code> (20 + 1020)</td><td><code>Bytes 2960 .. 3979</code></td><td><code>777</code></td><td><strong><code>0</code></strong></td><td><code>2960 / 8 = <strong>370</strong></code></td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Chặng 2 — Khi Mảnh 1 (<code>1480B data</code>, đang có <code>MF = 1</code>) đi vào <code>MTU_2 = 620 bytes</code>:</strong><br>
      Ta có <code>620 - 20 = 600 bytes</code>. Kiểm tra chia hết cho 8: <code>600 / 8 = 75</code> (chẵn!). Vậy <code>1480B</code> tách thành <code>600 + 600 + 280 bytes</code>:</p>
      <ul>
        <li><strong>Mảnh 1.1:</strong> <code>Length = 620 B</code> (bytes <code>0..599</code>) &nbsp;|&nbsp; <code>ID = 777</code> &nbsp;|&nbsp; <code>MF = <strong>1</strong></code> &nbsp;|&nbsp; <code>Offset = 0 / 8 = <strong>0</strong></code>.</li>
        <li><strong>Mảnh 1.2:</strong> <code>Length = 620 B</code> (bytes <code>600..1199</code>) &nbsp;|&nbsp; <code>ID = 777</code> &nbsp;|&nbsp; <code>MF = <strong>1</strong></code> &nbsp;|&nbsp; <code>Offset = 600 / 8 = <strong>75</strong></code>.</li>
        <li><strong>Mảnh 1.3 (BẪY CỰC ĐỘC Ở CỜ MF!):</strong> <code>Length = 300 B</code> (20 hdr + 280 data, bytes <code>1200..1479</code>) &nbsp;|&nbsp; <code>ID = 777</code> &nbsp;|&nbsp; <strong><code>MF = 1</code> (VẪN PHẢI BẰNG 1 vì Mảnh 1 gốc có MF=1, đằng sau vẫn còn Mảnh 2 và Mảnh 3 của gói 4000B!)</strong> &nbsp;|&nbsp; <code>Offset = 1200 / 8 = <strong>150</strong></code>!</li>
        <li><em>(Tương tự Mảnh 2 tách thành 3 mảnh con với MF=1; riêng mảnh con cuối cùng của Mảnh 3 mới có <code>MF = 0</code>! Tất cả các mảnh con chỉ được gom ghép lại duy nhất tại <strong>Host Đích D</strong>!).</em></li>
      </ul>
      <h4>2. Lời giải Part B — Bảng Dịch NAT hóa giải trùng Source Port <code>49152</code></h4>
      <p>Khi gói tin của H1 và H2 đi ra WAN, Router NAT gán <strong>2 số hiệu cổng nguồn mới khác nhau</strong> phía WAN (ví dụ <code>60001</code> và <code>60002</code>):</p>
      <pre><code>NAT Translation Table (trên Router 203.113.50.8):
+---------------------------+---------------------------+
| WAN Side (Public IP:Port) | LAN Side (Private IP:Port)|
+---------------------------+---------------------------+
| 203.113.50.8 : 60001      | 192.168.1.10 : 49152 (H1) |
| 203.113.50.8 : 60002      | 192.168.1.20 : 49152 (H2) |
+---------------------------+---------------------------+</code></pre>
      <ul>
        <li><strong>Chiều đi từ H2:</strong> <code>Src 192.168.1.20:49152 &rarr; Dst 142.250.1.99:443</code> &mdash;(qua NAT)&rarr; <code>Src 203.113.50.8:60002 &rarr; Dst 142.250.1.99:443</code>.</li>
        <li><strong>Chiều về cho H2:</strong> Server trả về <code>Src 142.250.1.99:443 &rarr; Dst 203.113.50.8:60002</code> &mdash;(NAT tra cổng <code>60002</code>)&rarr; đổi đích chính xác về <code>Dst 192.168.1.20:49152</code> (không bao giờ nhầm sang H1!).</li>
      </ul>
    `
  },
  {
    id: "cn-cs-09",
    chapter: "ch5",
    lo: "Core • Dijkstra Link-State",
    timeMinutes: 15,
    title: "Case 9: Chạy Từng Bước Thuật toán Dijkstra trên Đồ thị 6 Đỉnh (Slide 26) & Lập Forwarding Table",
    slideRef: "Chapter 5 • Slides 13–27",
    promptEn: `Consider the canonical 6-router network G = (N, E) from Chapter 5 Slides 15–27 with nodes {u, v, w, x, y, z} and bidirectional link costs:
• c(u, v) = 2, c(u, x) = 1, c(u, w) = 5
• c(v, x) = 2, c(v, w) = 3
• c(x, w) = 3, c(x, y) = 1
• c(w, y) = 1, c(w, z) = 5
• c(y, z) = 2
1. Execute Dijkstra's Link-State algorithm starting at source node u. Draw the complete 6-step table (Step 0 through Step 5) showing N' and (D(n), p(n)) for every destination v, w, x, y, z.
2. From your final predecessor tree, construct the local Forwarding Table at router u (Destination → Outgoing Link (u, ?)) and list the exact end-to-end shortest path + total cost from u to every other router.`,
    contextVi: "Đồ thị 6 đỉnh kinh điển nhất trong giáo trình Kurose & Ross — nắm vững bảng 6 bước này sẽ giải quyết gọn mọi câu trắc nghiệm hỏi trạng thái trung gian của Dijkstra trong vòng 30 giây!",
    rubric: [
      "Khởi tạo đúng Step 0 (N'={u}) với 3 láng giềng trực tiếp v(2,u), w(5,u), x(1,u) và hai đỉnh không kề y(∞), z(∞).",
      "Chọn đúng thứ tự nạp đỉnh vào N': u -> x -> y -> v -> w -> z (hoặc v trước y khi hòa D=2 đều ra kết quả cuối cùng như nhau).",
      "Cập nhật chính xác D(w) giảm qua từng bước: 5,u -> 4,x -> 3,y và D(z) = 4,y.",
      "Trích xuất đúng Forwarding Table tại u: chỉ có đích v đi qua (u,v), còn cả 4 đích x, y, w, z đều đi qua (u,x)!"
    ],
    solutionHtml: `
      <h4>1. Bảng Chạy Từng Bước Thuật toán Dijkstra từ Nguồn <code>u</code> (Chuẩn Slide 26)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Step</th><th>Tập <code>N'</code></th><th><code>D(v), p(v)</code></th><th><code>D(w), p(w)</code></th><th><code>D(x), p(x)</code></th><th><code>D(y), p(y)</code></th><th><code>D(z), p(z)</code></th></tr>
          </thead>
          <tbody>
            <tr><td><strong>0 (Init)</strong></td><td><code>{u}</code></td><td><code>2, u</code></td><td><code>5, u</code></td><td><strong><code>1, u</code></strong> <em>(min)</em></td><td><code>&infin;</code></td><td><code>&infin;</code></td></tr>
            <tr><td><strong>1 (thêm x)</strong></td><td><code>{u, x}</code></td><td><code>2, u</code> <em>(hòa min)</em></td><td><code>4, x</code> <em>(1+3&lt;5)</em></td><td><em>đã chốt (1,u)</em></td><td><strong><code>2, x</code></strong> <em>(1+1, chọn)</em></td><td><code>&infin;</code></td></tr>
            <tr><td><strong>2 (thêm y)</strong></td><td><code>{u, x, y}</code></td><td><strong><code>2, u</code></strong> <em>(min)</em></td><td><code>3, y</code> <em>(2+1&lt;4)</em></td><td><em>—</em></td><td><em>đã chốt (2,x)</em></td><td><code>4, y</code> <em>(2+2)</em></td></tr>
            <tr><td><strong>3 (thêm v)</strong></td><td><code>{u, x, y, v}</code></td><td><em>đã chốt (2,u)</em></td><td><strong><code>3, y</code></strong> <em>(min(3, 2+3))</em></td><td><em>—</em></td><td><em>—</em></td><td><code>4, y</code></td></tr>
            <tr><td><strong>4 (thêm w)</strong></td><td><code>{u, x, y, v, w}</code></td><td><em>—</em></td><td><em>đã chốt (3,y)</em></td><td><em>—</em></td><td><em>—</em></td><td><strong><code>4, y</code></strong> <em>(min(4, 3+5))</em></td></tr>
            <tr><td><strong>5 (thêm z)</strong></td><td><code>{u, x, y, v, w, z}</code></td><td><strong><code>2, u</code></strong></td><td><strong><code>3, y</code></strong></td><td><strong><code>1, u</code></strong></td><td><strong><code>2, x</code></strong></td><td><em>đã chốt (<strong>4,y</strong>)</em></td></tr>
          </tbody>
        </table>
      </div>
      <h4>2. Cây Đường đi Ngắn nhất &amp; Bảng Chuyển tiếp (Forwarding Table) tại Router <code>u</code> (Slide 27)</h4>
      <ul>
        <li><strong>Tới <code>x</code>:</strong> Đường đi <code>u &rarr; x</code> (chi phí = <code>1</code>) &rArr; Cổng xuất: <strong><code>(u, x)</code></strong></li>
        <li><strong>Tới <code>v</code>:</strong> Đường đi <code>u &rarr; v</code> (chi phí = <code>2</code>) &rArr; Cổng xuất: <strong><code>(u, v)</code></strong></li>
        <li><strong>Tới <code>y</code>:</strong> Truy ngược <code>y &larr; x &larr; u</code> &rArr; Đường đi <code>u &rarr; x &rarr; y</code> (chi phí = <code>2</code>) &rArr; Cổng xuất: <strong><code>(u, x)</code></strong></li>
        <li><strong>Tới <code>w</code>:</strong> Truy ngược <code>w &larr; y &larr; x &larr; u</code> &rArr; Đường đi <code>u &rarr; x &rarr; y &rarr; w</code> (chi phí = <code>3</code>, rẻ hơn nhiều so với link trực tiếp <code>c(u,w)=5</code>!) &rArr; Cổng xuất: <strong><code>(u, x)</code></strong></li>
        <li><strong>Tới <code>z</code>:</strong> Truy ngược <code>z &larr; y &larr; x &larr; u</code> &rArr; Đường đi <code>u &rarr; x &rarr; y &rarr; z</code> (chi phí = <code>4</code>) &rArr; Cổng xuất: <strong><code>(u, x)</code></strong></li>
      </ul>
    `
  },
  {
    id: "cn-cs-10",
    chapter: "ch5",
    lo: "Core • Bellman-Ford & BGP Selection",
    timeMinutes: 15,
    title: "Case 10: Hội tụ Bellman-Ford Distance-Vector, Count-to-Infinity & Quy tắc Chọn Tuyến BGP",
    slideRef: "Chapter 5 • Slides 32–51, 67–75, 121",
    promptEn: `Part A (Distance-Vector Convergence & Count-to-Infinity — Slides 51, 121): Consider a 3-router triangle x, y, z with link costs c(x, y) = 2, c(y, z) = 1, and c(x, z) = 7.
1. Write the initial distance vectors Dx, Dy, Dz at t = 0 (before any neighbor exchange) and compute the exact converged distance tables after synchronous Bellman-Ford exchanges. How many iterations until convergence stops?
2. Now suppose link c(x, y) fails or degrades from 2 to 60. Trace the first 4 updates between y and z showing the Count-to-Infinity routing loop, and explain how Poisoned Reverse breaks this 2-node loop!

Part B (BGP Route Selection & Hot-Potato Routing — Slides 72, 75): Internal router R_in in AS 100 receives three candidate BGP routes via iBGP to reach destination prefix 138.16.0.0/16:
• Route A: LocalPref = 150, AS-PATH = [200, 500], NEXT-HOP = G1 (OSPF cost from R_in to G1 is 20).
• Route B: LocalPref = 200, AS-PATH = [300, 400, 500], NEXT-HOP = G2 (OSPF cost from R_in to G2 is 90).
• Route C: LocalPref = 200, AS-PATH = [350, 450, 500], NEXT-HOP = G3 (OSPF cost from R_in to G3 is 45).
1. Which route does R_in select and why?
2. Suppose Route B's AS-PATH were shortened to [300, 500] while keeping everything else identical. Which route wins then?`,
    contextVi: "Bao quát trọn vẹn 2 bài toán cốt lõi còn lại của Chương 5: cập nhật bảng Distance-Vector / Poisoned Reverse và áp dụng đúng thứ tự 3 bước chọn tuyến BGP.",
    rubric: [
      "Tính đúng bước hội tụ DV từ c(x,z)=7 giảm xuống Dx(z) = 2 + 1 = 3 qua y và tự dừng (self-stopping) sau 2 vòng trao đổi.",
      "Mô tả rõ vòng lặp bóng bàn y <-> z khi c(x,y) tăng lên 60 và cách Poisoned Reverse cho z báo Dz(x) = ∞ về phía y.",
      "Áp dụng đúng thứ tự ưu tiên BGP: (1) LocalPref cao nhất -> (2) AS-PATH ngắn nhất -> (3) Hot-Potato (OSPF cost tới NEXT-HOP nhỏ nhất) cho cả hai câu hỏi."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Hội tụ Bellman-Ford &amp; Hóa giải Count-to-Infinity</h4>
      <ul>
        <li><strong>Khởi tạo <code>t = 0</code>:</strong>
          <code>D<sub>x</sub> = [x:0, y:2, z:7]</code> &nbsp;|&nbsp; <code>D<sub>y</sub> = [x:2, y:0, z:1]</code> &nbsp;|&nbsp; <code>D<sub>z</sub> = [x:7, y:1, z:0]</code>.</li>
        <li><strong>Vòng 1 (nhận vector từ láng giềng):</strong>
          <ul>
            <li>Tại <code>x</code>: <code>D<sub>x</sub>(z) = min{ c(x,z)+0, &nbsp;c(x,y)+D<sub>y</sub>(z) } = min{ 7, &nbsp;2 + 1 } = <strong>3</strong></code> (qua <code>y</code>)! &rArr; <code>D<sub>x</sub> = [0, 2, 3]</code>.</li>
            <li>Tại <code>z</code>: <code>D<sub>z</sub>(x) = min{ 7, &nbsp;1 + 2 } = <strong>3</strong></code> (qua <code>y</code>)! &rArr; <code>D<sub>z</sub> = [3, 1, 0]</code>.</li>
            <li>Tại <code>y</code>: <code>D<sub>y</sub></code> không đổi <code>[2, 0, 1]</code> (vì <code>2 &lt; 7+1</code> và <code>1 &lt; 2+7</code>) nên <code>y</code> không cần phát tin mới.</li>
          </ul>
        </li>
        <li><strong>Vòng 2:</strong> <code>x</code> và <code>z</code> gửi vector mới <code>[0,2,3]</code> và <code>[3,1,0]</code> sang các láng giềng; không một nút nào tìm được đường ngắn hơn nữa &rarr; <strong>Thuật toán tự dừng (self-stopping) hoàn toàn!</strong></li>
        <li><strong>Khi <code>c(x, y)</code> vọt từ <code>2</code> lên <code>60</code> (không có Poisoned Reverse):</strong>
          <ol>
            <li>Trước sự cố, <code>z</code> đang nhớ <code>D<sub>z</sub>(x) = 3</code> (đi qua <code>y</code>!).</li>
            <li>Cập nhật 1 tại <code>y</code>: <code>D<sub>y</sub>(x) = min{ 60, &nbsp;c(y,z) + D<sub>z</sub>(x) } = min{ 60, &nbsp;1 + 3 } = <strong>4</strong></code> (đi ngược qua <code>z</code> — tạo routing loop!).</li>
            <li>Cập nhật 2 tại <code>z</code>: nhận <code>D<sub>y</sub>(x)=4</code> &rArr; cập nhật <code>D<sub>z</sub>(x) = min{ 7, &nbsp;1 + 4 } = <strong>5</strong></code> (vẫn qua <code>y</code>).</li>
            <li>Cập nhật 3 tại <code>y</code>: <code>D<sub>y</sub>(x) = 1 + 5 = <strong>6</strong></code> &rarr; Cập nhật 4 tại <code>z</code>: <code>D<sub>z</sub>(x) = min{ 7, &nbsp;1 + 6 } = <strong>7</strong></code> (lúc này <code>z</code> mới chuyển sang đi thẳng link <code>c(z,x)=7</code>, rồi báo cho <code>y</code> đặt <code>D<sub>y</sub>(x) = 1 + 7 = 8</code> thoát khỏi vòng lặp! Nếu <code>c(z,x) = 50</code> như Slide 51 thì phải đếm 47 vòng mới thoát!).</li>
          </ol>
          <strong>Poisoned Reverse khắc phục thế nào?</strong> Vì đường từ <code>z</code> tới <code>x</code> đi qua <code>y</code>, <code>z</code> sẽ nói dối với riêng <code>y</code> rằng <strong><code>D<sub>z</sub>(x) = &infin;</code></strong>! Ngay khi <code>c(x,y)</code> lên 60, <code>y</code> tính <code>min(60, 1 + &infin;) = 60</code> báo cho <code>z</code>, <code>z</code> chuyển ngay sang đường trực tiếp <code>7</code> và báo lại cho <code>y</code> chốt <code>8</code> chỉ sau 2 bước mà không hề bị lặp!
        </li>
      </ul>
      <h4>2. Lời giải Part B — Áp dụng Thứ tự 3 Bước Chọn Tuyến BGP</h4>
      <ol>
        <li><strong>Trường hợp gốc — Chọn <code>Route C</code>!</strong>
          <ul>
            <li><em>Bước 1 (Highest <code>LocalPref</code>):</em> Loại ngay <code>Route A</code> vì <code>LocalPref = 150 &lt; 200</code> (dù A có AS-PATH ngắn nhất và OSPF gần nhất — vì <strong>Policy luôn thắng Performance</strong>!). Còn lại B và C cùng <code>LocalPref = 200</code>.</li>
            <li><em>Bước 2 (Shortest <code>AS-PATH</code>):</em> Cả B <code>[300,400,500]</code> và C <code>[350,450,500]</code> đều dài bằng nhau (<code>3 AS hops</code>) &rarr; hòa!</li>
            <li><em>Bước 3 (Hot-Potato Routing — Closest <code>NEXT-HOP</code>):</em> So chi phí OSPF nội bộ từ <code>R_in</code> ra cổng biên: <code>cost(G3) = 45 &lt; cost(G2) = 90</code> &rArr; <strong><code>Route C</code> thắng!</strong></li>
          </ul>
        </li>
        <li><strong>Trường hợp sửa <code>Route B</code> có <code>AS-PATH = [300, 500]</code> (2 hops) — Chọn <code>Route B</code>!</strong>
          <p>Ở Bước 1, B và C vẫn hòa <code>LocalPref = 200</code>; nhưng sang <strong>Bước 2 (Shortest <code>AS-PATH</code>)</strong>, B chỉ có <code>2 AS hops &lt; 3 AS hops</code> của C nên <strong><code>Route B</code> thắng ngay tại Bước 2</strong> mà không cần xét tới Hot-Potato ở Bước 3 nữa!</p>
        </li>
      </ol>
    `
  },
  {
    id: "cn-cs-11",
    chapter: "ch6",
    lo: "Fundamental • CRC, Switch & Synthesis",
    timeMinutes: 15,
    title: "Case 11: Chia Đa thức Modulo-2 CRC, Bảng Tự học Switch & Tổng hợp 'A Day in the Life'",
    slideRef: "Chapter 6 • Slides 15–16, 65–70, 100–107",
    promptEn: `Part A (CRC Modulo-2 Division — Slide 16): Given data bits D = 101110 and 4-bit generator G = 1001 (r = 3):
1. Perform full binary modulo-2 (XOR) long division of D * 2^3 by G to find the 3-bit CRC R, and write the transmitted frame <D, R>.
2. Suppose noise flips the 5th bit from the left of <D, R> during transmission. Show how the receiver detects the error.

Part B (Multi-Switch Self-Learning & Web Request Synthesis — Slides 70, 100–107): Switch S1 connects Host A (port 1), Host B (port 2), and Router R (port 3, which runs DHCP server and connects to the Internet). Initially S1's switch table and A's ARP cache are completely empty. Host A plugs in and requests http://www.umass.edu.
Trace the exact protocol sequence (DHCP -> ARP -> DNS -> TCP -> HTTP), showing for each of the first 3 stages: (i) Ethernet Src MAC and Dst MAC, (ii) IP Src and Dst, and (iii) how S1 updates its Switch Table and whether S1 floods or selectively forwards each frame!`,
    contextVi: "Bài tổng hợp nối liền kiến thức vật lý/liên kết dữ liệu (CRC, Switch, ARP) với toàn bộ ngăn xếp giao thức TCP/IP.",
    rubric: [
      "Trình bày đúng phép chia XOR không nhớ cho D.2^3 = 101110000 chia G = 1001 ra số dư R = 011 và khung truyền 101110011.",
      "Chỉ rõ khi lật 1 bit thì phép chia XOR tại bên nhận cho số dư khác 000 nên phát hiện lỗi ngay.",
      "Truy vết đúng thứ tự DHCP -> ARP -> DNS -> TCP -> HTTP cùng sự tiến hóa của bảng Switch Table trên S1 từ Flood sang Selective Forward."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Chia tay Modulo-2 (XOR) tìm mã CRC</h4>
      <pre><code>Đa thức sinh G = 1001 (dài r+1 = 4 bits &rArr; bậc r = 3).
Nối 3 bit 0 vào D = 101110 &rArr; Số bị chia: 101110000

        101011   (Thương số - không dùng)
      ---------
1001 ) 101110000
     ^ 1001
       ----
        0101     (Bit đầu là 0 &rarr; XOR với 0000, hạ bit 0 tiếp theo)
      ^ 0000
        ----
         1010
       ^ 1001
         ----
          0110   (XOR với 0000, hạ bit 0 tiếp theo)
        ^ 0000
          ----
           1100
         ^ 1001
           ----
            1010 (Hạ bit 0 cuối cùng)
          ^ 1001
            ----
             011 &larr; Số dư 3-bit R = 011!</code></pre>
      <ul>
        <li><strong>Khung truyền đi:</strong> <code>&lt;D, R&gt; = <strong>101110 011</strong></code> (chia hết cho <code>1001</code> với dư <code>000</code>).</li>
        <li><strong>Khi lỗi bit thứ 5 từ trái sang</strong> (<code>1011<strong>0</strong>0011</code>, tức cộng XOR thêm đa thức lỗi đơn <code>E = 000010000 = x<sup>4</sup></code>): Vì <code>x<sup>4</sup> mod (x<sup>3</sup> + 1) = x &ne; 0</code>, bên nhận chia XOR ra số dư <code>010 &ne; 000</code> &rarr; <strong>Phát hiện lỗi 100% và hủy khung!</strong></li>
      </ul>
      <h4>2. Lời giải Part B — Truy vết Tổng hợp <code>DHCP &rarr; ARP &rarr; DNS &rarr; TCP &rarr; HTTP</code> qua Switch <code>S1</code></h4>
      <ol class="compact-list">
        <li><strong>Giai đoạn 1 — <code>DHCP</code>:</strong>
          <ul>
            <li><code>A</code> phát <em>DHCP Discover</em>: <code>IP: 0.0.0.0:68 &rarr; 255.255.255.255:67</code> | <code>Eth: MAC_A &rarr; FF-FF-FF-FF-FF-FF</code>.</li>
            <li><code>S1</code> nhận ở port 1 &rarr; <strong>Học <code>(MAC_A, port 1)</code></strong> và <strong>Flood</strong> ra port 2, 3 (vì đích là broadcast).</li>
            <li>Router <code>R</code> (port 3) trả <em>DHCP Offer</em> (và sau đó <em>DHCP ACK</em>) từ <code>MAC_R</code>: <code>S1</code> nhận ở port 3 &rarr; <strong>Học <code>(MAC_R, port 3)</code></strong>! Nếu gửi unicast tới <code>MAC_A</code>, <code>S1</code> <strong>Forward chọn lọc ra đúng port 1</strong> (Host B ở port 2 không hề nhận được!). Kết thúc bước 1: <code>A</code> có <code>IP_A</code>, biết <code>IP_R</code> (Gateway) và <code>IP_DNS</code>.</li>
          </ul>
        </li>
        <li><strong>Giai đoạn 2 — <code>ARP</code> (hỏi MAC của Gateway <code>IP_R</code>):</strong>
          <ul>
            <li><code>A</code> muốn gửi DNS ra ngoài subnet nên cần <code>MAC_R</code> &rarr; Phát <em>ARP Query</em>: <code>Eth: MAC_A &rarr; FF-FF-FF-FF-FF-FF</code> &rarr; <code>S1</code> <strong>Flood</strong> ra port 2, 3.</li>
            <li>Router <code>R</code> trả lời <em>ARP Reply Unicast</em>: <code>Eth: MAC_R &rarr; MAC_A</code> &rarr; <code>S1</code> đã biết <code>(MAC_A, port 1)</code> nên <strong>Forward chọn lọc ra duy nhất port 1</strong>!</li>
          </ul>
        </li>
        <li><strong>Giai đoạn 3 — <code>DNS</code>, tiếp nối <code>TCP</code> &amp; <code>HTTP</code>:</strong>
          <ul>
            <li><code>A</code> gửi <em>DNS Query</em>: <code>IP: IP_A &rarr; IP_DNS</code> (UDP 53) | <code>Eth: MAC_A &rarr; MAC_R</code>. Vì <code>S1</code> đã học <code>(MAC_R, port 3)</code> từ trước nên <strong>Forward chọn lọc thẳng ra port 3</strong> tới Router!</li>
            <li>Nhận được <code>IP_UMass</code> từ DNS Reply, <code>A</code> thực hiện <strong>TCP 3-Way Handshake</strong> (<code>SYN &rarr; SYNACK &rarr; ACK</code> tới <code>IP_UMass:80</code>, khung Ethernet vẫn mang <code>Dst MAC = MAC_R</code>), rồi gửi <strong><code>HTTP GET</code></strong> trên kết nối TCP và nhận trang web!</li>
          </ul>
        </li>
      </ol>
    `
  },
  {
    id: "cn-cs-12",
    chapter: "ch8",
    lo: "Fundamental • WiFi 802.11, RSA & Firewall",
    timeMinutes: 15,
    title: "Case 12: Khung 4-MAC & RTS/CTS của WiFi 802.11 + Tính Khóa RSA & Thiết kế Bảng Firewall ACL",
    slideRef: "Chapter 7 • Slides 63–64, 71–72 & Chapter 8 • Slides 21–23, 114–118",
    promptEn: `Part A (IEEE 802.11 Hidden Terminal RTS/CTS & 3/4-MAC Frame Conversion — Ch.7): Wireless stations H1 and H2 are associated with AP (MAC_AP), but a concrete wall blocks H1 and H2 from hearing each other directly. AP connects via a switch to border Router R1 (MAC_R1).
1. Trace the 4-frame RTS -> CTS -> DATA -> ACK exchange (noting DIFS vs SIFS) when H1 sends a packet to an Internet server S, explaining why H2 does not collide with H1's DATA frame.
2. Write the exact MAC addresses in (Address 1, Address 2, Address 3) of the 802.11 DATA frame sent by H1 to AP, and show the (Dest MAC, Src MAC) of the 802.3 Ethernet frame that AP forwards onto the wired LAN to R1.

Part B (RSA Cryptography & Border Firewall ACL Design — Ch.8):
1. Using primes p = 3 and q = 11, compute n and z. Choose public exponent e = 7 (verify gcd(7, z) = 1), find the private key exponent d, encrypt plaintext integer m = 5 into ciphertext c, and verify decryption c^d mod n = 5!
2. Design a concise Stateless Firewall ACL table for internal corporate network 222.22.0.0/16 that satisfies ALL three security policies (Slide 116):
   (i) Internal hosts may browse external HTTP Web servers (port 80), and receive their replies, but external hosts CANNOT initiate TCP connections into 222.22.0.0/16;
   (ii) Internal hosts may resolve external DNS names (UDP port 53) and receive DNS replies;
   (iii) All other incoming and outgoing traffic is blocked!`,
    contextVi: "Bài tổng kết hoàn hảo cho hai chương chuyên đề Không dây (Ch.7) và An ninh mạng (Ch.8): nắm chắc biến đổi khung 802.11 <-> 802.3, tính tay RSA số nguyên tố nhỏ và viết bảng luật ACL 5 dòng chuẩn Slide 116.",
    rubric: [
      "Giải thích đúng vai trò khung CTS phát quảng bá từ AP (chứa trường Duration) giúp nút ẩn H2 nghe thấy và hoãn phát.",
      "Điền đúng 802.11 (Addr1=MAC_AP, Addr2=MAC_H1, Addr3=MAC_R1) chuyển sang 802.3 (Dst=MAC_R1, Src=MAC_H1 — không còn MAC_AP!).",
      "Tính chính xác RSA với p=3, q=11: n=33, z=20, e=7 -> d=3; mã hóa m=5 ra c = 5^7 mod 33 = 14 và giải mã 14^3 mod 33 = 5.",
      "Thiết kế đúng bảng ACL 5 dòng có cờ ACK trên chiều TCP đi vào và kết thúc bằng dòng mặc định Deny All."
    ],
    solutionHtml: `
      <h4>1. Lời giải Part A — Đặt chỗ RTS/CTS &amp; Chuyển đổi Khung 802.11 &rarr; 802.3</h4>
      <ul>
        <li><strong>Trao đổi 4 khung chống Hidden Terminal (Ch.7 Slides 63–64):</strong>
          <ol>
            <li><code>H1</code> nghe kênh rảnh đủ <strong><code>DIFS</code></strong> &rarr; gửi khung ngắn <strong><code>RTS(duration)</code></strong> lên <code>AP</code> (<code>H2</code> bị tường chắn nên không nghe thấy RTS này).</li>
            <li><code>AP</code> chờ khoảng ngắn ưu tiên <strong><code>SIFS</code> (<code>SIFS &lt; DIFS</code>)</strong> &rarr; phát quảng bá <strong><code>CTS(duration)</code></strong>. Vì cả <code>H1</code> và <code>H2</code> đều nằm trong vùng phủ của <code>AP</code> nên <strong><code>H2</code> nghe rõ khung CTS</strong> và tự khóa kênh (defer/NAV) suốt khoảng thời gian <code>duration</code>!</li>
            <li><code>H1</code> nhận CTS, chờ <code>SIFS</code> &rarr; truyền an toàn toàn bộ khung <strong><code>DATA</code></strong> mà không sợ <code>H2</code> phát đè!</li>
            <li><code>AP</code> kiểm tra CRC đúng, chờ <code>SIFS</code> &rarr; phát trả <strong><code>ACK</code></strong> cho <code>H1</code>.</li>
          </ol>
        </li>
        <li><strong>Ánh xạ Địa chỉ MAC từ Không dây (802.11) sang Dây đồng (802.3 — Slide 72):</strong>
          <ul>
            <li><strong>Trên sóng WiFi (<code>H1 &rarr; AP</code>, khung 802.11):</strong> <code>Address 1 (Receiver) = <strong>MAC_AP</strong></code> &nbsp;|&nbsp; <code>Address 2 (Transmitter) = <strong>MAC_H1</strong></code> &nbsp;|&nbsp; <code>Address 3 (Router Interface) = <strong>MAC_R1</strong></code>.</li>
            <li><strong>Trên dây LAN (<code>AP &rarr; R1</code>, khung Ethernet 802.3):</strong> AP tháo bỏ vỏ 802.11 và đóng khung 802.3 với <code>Dest MAC = <strong>MAC_R1</strong></code> (lấy từ Addr 3) và <code>Src MAC = <strong>MAC_H1</strong></code> (lấy từ Addr 2)! <em>(Chú ý: <code>MAC_AP</code> biến mất hoàn toàn trên dây Ethernet — đối với Router R1, AP hoàn toàn trong suốt ở tầng 2!).</em></li>
          </ul>
        </li>
      </ul>
      <h4>2. Lời giải Part B.1 — Tính tay Khóa &amp; Mã hóa RSA (<code>p = 3, q = 11, e = 7, m = 5</code>)</h4>
      <ul>
        <li><code>n = p &middot; q = 3 &times; 11 = <strong>33</strong></code>; &nbsp;<code>z = (p - 1)(q - 1) = 2 &times; 10 = <strong>20</strong></code>.</li>
        <li>Với <code>e = 7</code> (<code>gcd(7, 20) = 1</code>), tìm <code>d</code> sao cho <code>(7 &middot; d) mod 20 = 1</code> &rArr; Thử <code>d = 3</code>: <code>7 &times; 3 = 21 = 20 + 1 &equiv; 1 (mod 20)</code> &rArr; <strong><code>d = 3</code></strong>! (Public key = <code>(33, 7)</code>, Private key = <code>(33, 3)</code>).</li>
        <li><strong>Mã hóa <code>m = 5</code> (mẹo tách lũy thừa không cần máy tính!):</strong>
          <code>5<sup>2</sup> = 25 &equiv; -8 (mod 33)</code> &rArr; <code>5<sup>3</sup> = 5 &times; 25 = 125 = 3&times;33 + 26 &equiv; -7 (mod 33)</code> &rArr; <code>5<sup>6</sup> &equiv; (-7)<sup>2</sup> = 49 &equiv; 16 (mod 33)</code> &rArr; <code>c = 5<sup>7</sup> mod 33 = (16 &times; 5) mod 33 = 80 mod 33 = <strong>14</strong></code>!</li>
        <li><strong>Kiểm chứng Giải mã <code>c = 14</code> với <code>d = 3</code>:</strong>
          <code>14<sup>2</sup> = 196 = 5&times;33 + 31 &equiv; -2 (mod 33)</code> &rArr; <code>m = 14<sup>3</sup> mod 33 &equiv; (-2) &times; 14 = -28 &equiv; 33 - 28 = <strong>5</strong></code> (khớp 100% bản rõ ban đầu!).</li>
      </ul>
      <h4>3. Lời giải Part B.2 — Thiết kế Bảng Luật Firewall ACL Chuẩn 5 Dòng (Ch.8 Slide 116)</h4>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Rule #</th><th>Action</th><th>Source IP</th><th>Dest IP</th><th>Protocol</th><th>Src Port</th><th>Dst Port</th><th>Flag Bit</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>1 (Out Web)</strong></td><td><code>ALLOW</code></td><td><code>222.22.0.0/16</code></td><td><code>outside 222.22/16</code></td><td><code>TCP</code></td><td><code>&gt; 1023</code></td><td><code>80</code></td><td><code>any</code></td></tr>
            <tr><td><strong>2 (In Web Reply)</strong></td><td><code>ALLOW</code></td><td><code>outside 222.22/16</code></td><td><code>222.22.0.0/16</code></td><td><code>TCP</code></td><td><code>80</code></td><td><code>&gt; 1023</code></td><td><strong><code>ACK</code></strong> <em>(chặn SYN mới!)</em></td></tr>
            <tr><td><strong>3 (Out DNS)</strong></td><td><code>ALLOW</code></td><td><code>222.22.0.0/16</code></td><td><code>outside 222.22/16</code></td><td><code>UDP</code></td><td><code>&gt; 1023</code></td><td><code>53</code></td><td><code>---</code></td></tr>
            <tr><td><strong>4 (In DNS Reply)</strong></td><td><code>ALLOW</code></td><td><code>outside 222.22/16</code></td><td><code>222.22.0.0/16</code></td><td><code>UDP</code></td><td><code>53</code></td><td><code>&gt; 1023</code></td><td><code>---</code></td></tr>
            <tr><td><strong>5 (Default Deny)</strong></td><td><strong><code>DENY</code></strong></td><td><code>all</code></td><td><code>all</code></td><td><code>all</code></td><td><code>all</code></td><td><code>all</code></td><td><code>all</code></td></tr>
          </tbody>
        </table>
      </div>
    `
  }
];
