window.CN_FLASHCARDS = [
  // ==================== CHAPTER 1 (8 Cards) ====================
  {
    id: "cn-fc-101",
    chapter: "ch1",
    category: "Access Networks",
    front: "How does Cable (HFC) access differ from DSL access in terms of medium sharing?",
    back: "<strong>Cable (HFC):</strong> Môi trường truyền dẫn <strong>DÙNG CHUNG (shared broadcast medium)</strong> giữa các hộ gia đình nối về CMTS (dùng FDM).<br><strong>DSL:</strong> Đường dây đồng điện thoại <strong>DÀNH RIÊNG (dedicated line)</strong> từ từng nhà nối thẳng về DSLAM tại Central Office. <em>(Ch.1 - Slides 14–16)</em>"
  },
  {
    id: "cn-fc-102",
    chapter: "ch1",
    category: "Network Core",
    front: "Distinguish Forwarding vs. Routing in the network core.",
    back: "- <strong>Forwarding (Switching — Data plane):</strong> Hành động <strong>cục bộ (local action)</strong> tại 1 router chuyển gói từ input link sang output link dựa vào bảng forwarding.<br>- <strong>Routing (Control plane):</strong> Hành động <strong>toàn mạng (global action)</strong> chạy thuật toán xác định đường đi nguồn-đích. <em>(Ch.1 - Slide 27)</em>"
  },
  {
    id: "cn-fc-103",
    chapter: "ch1",
    category: "Switching",
    front: "Compare Packet Switching vs. Circuit Switching (FDM/TDM) for bursty traffic.",
    back: "- <strong>Packet Switching:</strong> Chia sẻ tài nguyên theo nhu cầu (<em>statistical multiplexing</em>), không cần thiết lập cuộc gọi &rarr; cực hiệu quả cho dữ liệu bùng phát (<em>bursty data</em>), nhưng có thể bị <strong>queueing delay &amp; loss</strong>.<br>- <strong>Circuit Switching:</strong> Cấp phát cứng tài nguyên (FDM chia tần số, TDM chia khe thời gian) &rarr; đảm bảo băng thông nhưng <strong>lãng phí (idle)</strong> khi không truyền. <em>(Ch.1 - Slides 33–36)</em>"
  },
  {
    id: "cn-fc-104",
    chapter: "ch1",
    category: "Delay Formula",
    front: "Write the 4-component nodal delay formula and distinguish Transmission Delay vs. Propagation Delay.",
    back: "<code>d<sub>nodal</sub> = d<sub>proc</sub> + d<sub>queue</sub> + d<sub>trans</sub> + d<sub>prop</sub></code><br>- <strong>Transmission delay:</strong> <code>d<sub>trans</sub> = L / R</code> (thời gian đẩy hết <code>L</code> bits lên link tốc độ <code>R</code> bps — không phụ thuộc khoảng cách).<br>- <strong>Propagation delay:</strong> <code>d<sub>prop</sub> = d / s</code> (thời gian 1 bit lan truyền quãng đường <code>d</code> với vận tốc <code>s &approx; 2&times;10<sup>8</sup> m/s</code> — không phụ thuộc <code>L</code>). <em>(Ch.1 - Slides 48–49)</em>"
  },
  {
    id: "cn-fc-105",
    chapter: "ch1",
    category: "Queueing & Loss",
    front: "What is Traffic Intensity, and what happens when Traffic Intensity > 1?",
    back: "<strong>Traffic Intensity = <code>(L &middot; a) / R</code></strong> (với <code>a</code> là tốc độ gói đến trung bình pkt/s).<br>- Khi <code>La/R &rarr; 1</code>: trễ hàng đợi tăng vọt.<br>- Khi <strong><code>La/R &gt; 1</code></strong>: tốc độ bit đến vượt tốc độ phục vụ &rarr; hàng đợi tăng không giới hạn, độ trễ tiến tới <strong>&infin;</strong> và tràn bộ đệm gây <strong>Packet Loss</strong>! <em>(Ch.1 - Slides 52, 55)</em>"
  },
  {
    id: "cn-fc-106",
    chapter: "ch1",
    category: "Throughput",
    front: "State the end-to-end throughput formula when N connections share a backbone link of capacity R between servers (Rs) and clients (Rc).",
    back: "Thông lượng bị quyết định bởi <strong>Bottleneck Link</strong> (liên kết cổ chai nhỏ nhất):<br><strong><code>Throughput = min(R<sub>s</sub>, R<sub>c</sub>, R / N)</code></strong>. <em>(Ch.1 - Slides 56–58)</em>"
  },
  {
    id: "cn-fc-107",
    chapter: "ch1",
    category: "Layering & PDUs",
    front: "List the 5 layers of the Internet Protocol Stack and their exact PDU names from top to bottom.",
    back: "1. <strong>Application</strong> &rarr; <code>Message</code><br>2. <strong>Transport</strong> &rarr; <code>Segment</code><br>3. <strong>Network</strong> &rarr; <code>Datagram</code><br>4. <strong>Link</strong> &rarr; <code>Frame</code><br>5. <strong>Physical</strong> &rarr; <code>Bits</code> on the wire. <em>(Ch.1 - Slides 71–76)</em>"
  },
  {
    id: "cn-fc-108",
    chapter: "ch1",
    category: "OSI vs Internet",
    front: "Which 2 layers exist in the 7-layer ISO/OSI model but are missing from the 5-layer Internet stack?",
    back: "<strong>Presentation layer</strong> (biên dịch định dạng, mã hóa, nén) và <strong>Session layer</strong> (đồng bộ phiên, checkpoint, khôi phục trao đổi). Trong Internet, nếu cần thì tự cài đặt ở tầng <strong>Application</strong>! <em>(Ch.1 - Slide 86)</em>"
  },

  // ==================== CHAPTER 2 (14 Cards - CORE) ====================
  {
    id: "cn-fc-201",
    chapter: "ch2",
    category: "App Architectures",
    front: "Why does Peer-to-Peer (P2P) architecture exhibit 'self-scalability' compared to Client-Server?",
    back: "Trong P2P không cần server luôn bật; mỗi <strong>peer mới tham gia</strong> vừa mang theo nhu cầu tải (<em>service demand</em>), vừa đóng góp thêm <strong>năng lực phục vụ/upload (<em>service capacity</em>)</strong> cho toàn mạng. <em>(Ch.2 - Slides 6–7)</em>"
  },
  {
    id: "cn-fc-202",
    chapter: "ch2",
    category: "Sockets & Ports",
    front: "What uniquely identifies a communicating process on the Internet, and what are the default ports for HTTP, HTTPS, SMTP, and DNS?",
    back: "Cặp định danh: <strong><code>(IP Address + Port Number)</code></strong> gắn với Socket.<br>- <code>HTTP</code>: TCP <strong>80</strong> &nbsp;|&nbsp; <code>HTTPS</code>: TCP <strong>443</strong><br>- <code>SMTP</code>: TCP <strong>25</strong> &nbsp;|&nbsp; <code>DNS</code>: UDP (và TCP) <strong>53</strong>. <em>(Ch.2 - Slides 9–10)</em>"
  },
  {
    id: "cn-fc-203",
    chapter: "ch2",
    category: "Transport Services",
    front: "Which two service guarantees are NOT provided by either TCP or UDP? And where is TLS implemented?",
    back: "Cả TCP và UDP đều <strong>KHÔNG đảm bảo</strong>: (1) <strong>Timing / Delay guarantees</strong> và (2) <strong>Minimum throughput guarantees</strong>.<br><strong>TLS</strong> được cài đặt ở <strong>Application Layer</strong> (ứng dụng gọi thư viện TLS chạy đè lên TCP). <em>(Ch.2 - Slides 14, 16)</em>"
  },
  {
    id: "cn-fc-204",
    chapter: "ch2",
    category: "HTTP RTT Math",
    front: "Calculate the total RTTs (excluding transmission time) to fetch 1 base HTML file + N referenced images under Non-persistent vs. Persistent HTTP/1.1.",
    back: "Tổng cộng có <code>N + 1</code> đối tượng:<br>- <strong>Non-persistent (tuần tự):</strong> <code>2 RTT / object</code> &rArr; <strong><code>2(N + 1) RTT</code></strong>.<br>- <strong>Persistent HTTP/1.1 (không pipelining):</strong> <code>1 RTT (TCP) + (N + 1) RTT</code> &rArr; <strong><code>N + 2 RTT</code></strong>.<br>- <strong>Persistent HTTP/1.1 (có pipelining):</strong> <code>1 RTT (TCP) + 1 RTT (HTML) + 1 RTT (N ảnh gửi nối đuôi)</code> &rArr; <strong><code>3 RTT</code></strong>. <em>(Ch.2 - Slides 21–25)</em>"
  },
  {
    id: "cn-fc-205",
    chapter: "ch2",
    category: "HTTP Evolution",
    front: "How do HTTP/2 and HTTP/3 (QUIC) solve Head-of-Line (HOL) blocking differently?",
    back: "- <strong>HTTP/2 (over TCP):</strong> Chia object thành các <strong>frames nhỏ và đan xen (interleave)</strong> theo độ ưu tiên &rarr; khử HOL ở tầng ứng dụng, nhưng <em>mất 1 gói TCP vẫn làm nghẽn toàn bộ các luồng</em>.<br>- <strong>HTTP/3 (over QUIC / UDP):</strong> Đa luồng độc lập trên UDP, kiểm soát lỗi/mất gói <strong>tách biệt cho từng stream</strong> + bắt tay gộp chỉ mất <strong>1-RTT / 0-RTT</strong>! <em>(Ch.2 - Slides 49–57)</em>"
  },
  {
    id: "cn-fc-206",
    chapter: "ch2",
    category: "HTTP Messages",
    front: "Distinguish HTTP GET vs. POST vs. HEAD methods and recall status codes 200, 301, 304, 400, 404, 505.",
    back: "- <code>GET</code>: tham số gửi trên URL (sau <code>?</code>); <code>POST</code>: dữ liệu gửi trong <em>entity body</em>; <code>HEAD</code>: server chỉ trả header, bỏ trống body.<br>- <code>200 OK</code> | <code>301 Moved Permanently</code> | <code>304 Not Modified</code> | <code>400 Bad Request</code> | <code>404 Not Found</code> | <code>505 HTTP Version Not Supported</code>. <em>(Ch.2 - Slides 28, 30)</em>"
  },
  {
    id: "cn-fc-207",
    chapter: "ch2",
    category: "Cookies",
    front: "List the 4 components of HTTP Cookies and contrast First-party vs. Third-party cookies.",
    back: "<strong>4 thành phần:</strong> (1) Dòng <code>Set-cookie:</code> ở HTTP response; (2) Dòng <code>Cookie:</code> ở HTTP request kế; (3) File cookie trên trình duyệt user; (4) Back-end DB tại Web server.<br><strong>1st-party:</strong> từ trang user chủ động vào; <strong>3rd-party:</strong> từ trang nhúng (VD mạng quảng cáo <code>AdX.com</code>) theo dõi user xuyên nhiều website. <em>(Ch.2 - Slides 33, 37–40)</em>"
  },
  {
    id: "cn-fc-208",
    chapter: "ch2",
    category: "Web Caching",
    front: "How does Conditional GET work between a browser/cache and an origin Web server?",
    back: "1. Cache gửi HTTP GET kèm dòng header: <strong><code>If-modified-since: &lt;date&gt;</code></strong>.<br>2. Nếu bản lưu vẫn mới, server trả về <strong><code>HTTP/1.1 304 Not Modified</code> với phần entity body TRỐNG RỖNG</strong> để không tốn băng thông truyền lại file! <em>(Ch.2 - Slide 48)</em>"
  },
  {
    id: "cn-fc-209",
    chapter: "ch2",
    category: "Web Cache Math",
    front: "If an institution's traffic demand is R_req over an access link of capacity R_link, how does a Web Cache with hit rate h reduce access link utilization?",
    back: "Tỷ lệ miss là <code>(1 - h)</code> &rArr; Lưu lượng thực sự phải tải qua đường Access Link giảm còn <strong><code>(1 - h) &times; R<sub>req</sub></code></strong>.<br><strong><code>New Utilization = [(1 - h) &times; R<sub>req</sub>] / R<sub>link</sub></code></strong>, kéo độ trễ hàng đợi từ hàng phút xuống vài mili-giây! <em>(Ch.2 - Slides 44–47)</em>"
  },
  {
    id: "cn-fc-210",
    chapter: "ch2",
    category: "Email",
    front: "Contrast SMTP vs. HTTP and explain which protocols push vs. pull email from Alice to Bob.",
    back: "- <strong>SMTP (TCP port 25):</strong> Giao thức <strong>PUSH</strong> (đẩy thư từ Alice UA &rarr; Alice Mail Server &rarr; Bob Mail Server), mã 7-bit ASCII, đóng nhiều object trong 1 multipart msg, kết thúc bằng <code>CRLF.CRLF</code>.<br>- <strong>IMAP / HTTP:</strong> Giao thức <strong>PULL</strong> để Bob kéo thư từ Bob Mail Server về máy đọc (SMTP không thể dùng để pull!). <em>(Ch.2 - Slides 61–66)</em>"
  },
  {
    id: "cn-fc-211",
    chapter: "ch2",
    category: "DNS Hierarchy",
    front: "List the 3 levels of the DNS server hierarchy plus Local DNS, and contrast Iterated vs. Recursive DNS queries.",
    back: "- Phân cấp: <strong>Root DNS (13 cụm logic) &rarr; TLD DNS (.com, .edu...) &rarr; Authoritative DNS</strong> (+ <em>Local DNS của ISP</em> làm proxy/cache).<br>- <strong>Iterated query:</strong> Server được hỏi trả lời <em>\"Tôi không biết, hãy tự đi hỏi server X\"</em>.<br>- <strong>Recursive query:</strong> Server được hỏi gánh trọn trách nhiệm đi hỏi tiếp hộ client. <em>(Ch.2 - Slides 71–77)</em>"
  },
  {
    id: "cn-fc-212",
    chapter: "ch2",
    category: "DNS Records",
    front: "State the (Name, Value) meaning for the 4 core DNS Resource Record types: A, NS, CNAME, and MX.",
    back: "- <strong><code>A</code>:</strong> <code>(Hostname, IPv4 Address)</code><br>- <strong><code>NS</code>:</strong> <code>(Domain, Authoritative DNS Server Hostname)</code><br>- <strong><code>CNAME</code>:</strong> <code>(Alias Name, Real Canonical Hostname)</code><br>- <strong><code>MX</code>:</strong> <code>(Domain, Canonical Name of Mail Server)</code>. <em>(Ch.2 - Slide 79)</em>"
  },
  {
    id: "cn-fc-213",
    chapter: "ch2",
    category: "DASH & CDN",
    front: "How does DASH video streaming work, and how does 'Enter Deep' differ from 'Bring Home' in CDNs?",
    back: "- <strong>DASH:</strong> Server cắt video thành nhiều <em>chunks</em> ở nhiều mức bitrate liệt kê trong <strong>Manifest file</strong>; <strong>Client chủ động</strong> đo băng thông để chọn bitrate và nguồn tải phù hợp cho từng chunk.<br>- <strong>Enter Deep</strong> (Akamai): đặt hàng trăm nghìn server sâu trong các Access ISPs; <strong>Bring Home</strong>: đặt ít cụm lớn tại các điểm IXP/POP sát Access ISPs. <em>(Ch.2 - Slides 92–95)</em>"
  },
  {
    id: "cn-fc-214",
    chapter: "ch2",
    category: "Socket Programming",
    front: "Contrast Python UDP sockets (SOCK_DGRAM) vs. TCP sockets (SOCK_STREAM) on the server side.",
    back: "- <strong>UDP Server:</strong> Chỉ có <strong>1 socket duy nhất</strong>, đọc/ghi bằng <code>recvfrom()</code> và <code>sendto(data, clientAddr)</code>.<br>- <strong>TCP Server:</strong> Có <strong>1 Welcoming Socket</strong> (<code>listen()</code>) và mỗi khi <code>accept()</code> một client mới sẽ sinh ra <strong>1 Connection Socket riêng biệt</strong> (phục vụ <code>N</code> clients đồng thời &rArr; có <code>N + 1</code> TCP sockets!). <em>(Ch.2 - Slides 102–109)</em>"
  },

  // ==================== CHAPTER 3 (16 Cards - CORE) ====================
  {
    id: "cn-fc-301",
    chapter: "ch3",
    category: "Demultiplexing",
    front: "How does UDP demultiplexing (2-tuple) differ from TCP demultiplexing (4-tuple)?",
    back: "- <strong>UDP Socket:</strong> Chỉ định danh bằng <strong>2-tuple <code>(Dest IP, Dest Port)</code></strong> &rarr; gói từ 2 máy nguồn khác nhau gửi cùng tới cổng UDP đích sẽ vào <strong>cùng 1 socket</strong>.<br>- <strong>TCP Socket:</strong> Định danh bằng <strong>4-tuple <code>(Src IP, Src Port, Dest IP, Dest Port)</code></strong> &rarr; khác IP nguồn hoặc cổng nguồn sẽ vào <strong>2 sockets khác nhau</strong>! <em>(Ch.3 - Slides 21–25)</em>"
  },
  {
    id: "cn-fc-302",
    chapter: "ch3",
    category: "UDP Header",
    front: "What is the exact size and what are the 4 fields of a UDP segment header?",
    back: "Kích thước cố định <strong>8 bytes (64 bits)</strong> gồm 4 trường 16-bit:<br>1. <code>Source Port #</code> (2B)<br>2. <code>Dest Port #</code> (2B)<br>3. <code>Length</code> (2B — tổng độ dài cả UDP header + data tính bằng bytes)<br>4. <code>Checksum</code> (2B). <em>(Ch.3 - Slide 33)</em>"
  },
  {
    id: "cn-fc-303",
    chapter: "ch3",
    category: "UDP Checksum",
    front: "How do you compute the 16-bit Internet (UDP/TCP) One's Complement Checksum?",
    back: "1. Cộng nhị phân các từ 16-bit.<br>2. <strong>Wraparound carry:</strong> Nếu có bit nhớ tràn khỏi bit thứ 16, cộng vòng bit <code>1</code> đó vào bit cuối LSB.<br>3. <strong>Đảo tất cả các bit (<code>0&harr;1</code>)</strong> để ra Checksum.<br><em>(Bên nhận cộng toàn bộ các từ + Checksum ra <code>11111111 11111111</code> nếu không phát hiện lỗi).</em> <em>(Ch.3 - Slides 35–37)</em>"
  },
  {
    id: "cn-fc-304",
    chapter: "ch3",
    category: "RDT Evolution",
    front: "Summarize the exact mechanism introduced at each step from rdt2.0 -> rdt2.1 -> rdt2.2 -> rdt3.0.",
    back: "- <code>rdt2.0</code>: Checksum + ACK/NAK (lỗi chí mạng khi ACK/NAK bị hỏng).<br>- <code>rdt2.1</code>: Thêm <strong>Sequence # 1-bit (0, 1)</strong> để lọc gói trùng.<br>- <code>rdt2.2</code>: <strong>NAK-free</strong> — dùng <strong>Duplicate ACK</strong> của gói đúng gần nhất thay cho NAK.<br>- <code>rdt3.0</code>: Thêm <strong>Countdown Timer (Timeout)</strong> để chống mất gói trên đường truyền. <em>(Ch.3 - Slides 47–60)</em>"
  },
  {
    id: "cn-fc-305",
    chapter: "ch3",
    category: "Utilization Math",
    front: "Write the sender utilization U_sender formula for Stop-and-Wait (rdt3.0) vs. N-packet Pipelining.",
    back: "- <strong>Stop-and-Wait:</strong> <strong><code>U<sub>sender</sub> = (L / R) / (RTT + L / R)</code></strong><br>- <strong>Pipelining (cửa sổ <code>N</code> gói):</strong> <strong><code>U<sub>sender</sub> = min(1, &nbsp;(N &middot; L / R) / (RTT + L / R))</code></strong> (tăng hiệu suất lên gấp <code>N</code> lần!). <em>(Ch.3 - Slides 65–69)</em>"
  },
  {
    id: "cn-fc-306",
    chapter: "ch3",
    category: "GBN vs SR",
    front: "Contrast Go-Back-N (GBN) vs. Selective Repeat (SR) regarding ACK type, timers, out-of-order packets, and retransmission.",
    back: "- <strong>GBN:</strong> <em>Cumulative ACK</em>, 1 timer cho gói cũ nhất; Receiver vứt gói out-of-order &amp; lặp lại ACK cũ; Timeout gói <code>n</code> phải <strong>gửi lại gói <code>n</code> và mọi gói <code>&gt; n</code> trong cửa sổ</strong>.<br>- <strong>SR:</strong> <em>Individual ACK</em>, mỗi gói 1 timer riêng; Receiver <strong>lưu đệm (buffer)</strong> gói out-of-order; Timeout gói <code>n</code> <strong>chỉ gửi lại duy nhất gói <code>n</code></strong>. <em>(Ch.3 - Slides 70–76)</em>"
  },
  {
    id: "cn-fc-307",
    chapter: "ch3",
    category: "Window Size Limit",
    front: "Given a k-bit sequence number field (2^k possible seq numbers), what is the maximum window size W for Selective Repeat vs. Go-Back-N?",
    back: "- <strong>Selective Repeat (SR):</strong> <strong><code>W &le; 2<sup>k</sup> / 2 = 2<sup>k-1</sup></code></strong> (tối đa một nửa không gian số thứ tự để không nhận nhầm gói cũ phát lại là gói mới!).<br>- <strong>Go-Back-N (GBN):</strong> <strong><code>W &le; 2<sup>k</sup> - 1</code></strong>. <em>(Ch.3 - Slides 77–78)</em>"
  },
  {
    id: "cn-fc-308",
    chapter: "ch3",
    category: "TCP Seq & ACK",
    front: "How are TCP Sequence Numbers and Acknowledgement Numbers defined in a byte stream?",
    back: "- <strong>Sequence Number:</strong> Số thứ tự trong dòng byte của <strong>BYTE DỮ LIỆU ĐẦU TIÊN</strong> trong segment.<br>- <strong>Acknowledgement Number (Cumulative):</strong> Số thứ tự của <strong>BYTE TIẾP THEO mà bên nhận đang chờ</strong> (xác nhận đã nhận liền mạch mọi byte đến <code>ACK - 1</code>). <em>(Ch.3 - Slides 81–83)</em>"
  },
  {
    id: "cn-fc-309",
    chapter: "ch3",
    category: "TCP Timeout Math",
    front: "State the 3 formulas for TCP EstimatedRTT, DevRTT, and TimeoutInterval with their standard alpha and beta constants.",
    back: "1. <code>EstimatedRTT = (1 - &alpha;)&middot;EstimatedRTT + &alpha;&middot;SampleRTT</code> &nbsp;(<code>&alpha; = 0.125 = 1/8</code>)<br>2. <code>DevRTT = (1 - &beta;)&middot;DevRTT + &beta;&middot;|SampleRTT - EstimatedRTT|</code> &nbsp;(<code>&beta; = 0.25 = 1/4</code>)<br>3. <strong><code>TimeoutInterval = EstimatedRTT + 4 &middot; DevRTT</code></strong>. <em>(Ch.3 - Slides 85–86)</em>"
  },
  {
    id: "cn-fc-310",
    chapter: "ch3",
    category: "Fast Retransmit",
    front: "What triggers TCP Fast Retransmit, and how many total identical ACKs arrive at the sender?",
    back: "Kích hoạt khi Sender nhận được <strong>3 Duplicate ACKs</strong> (tức là 1 ACK bình thường đầu tiên + <strong>3 ACK trùng lặp kế tiếp = tổng cộng 4 gói ACK cùng giá trị</strong>) &rArr; Phát lại ngay segment nhỏ nhất chưa được ACK mà không cần chờ hết hạn Timeout! <em>(Ch.3 - Slide 91)</em>"
  },
  {
    id: "cn-fc-311",
    chapter: "ch3",
    category: "Flow vs Congestion",
    front: "Distinguish TCP Flow Control vs. Congestion Control and write the sender's combined in-flight data constraint.",
    back: "- <strong>Flow Control:</strong> Bảo vệ <strong>bộ đệm của Receiver</strong> không bị tràn thông qua trường <code>rwnd</code> gửi trong TCP header.<br>- <strong>Congestion Control:</strong> Bảo vệ <strong>các Routers trong lõi mạng</strong> không bị nghẽn thông qua biến <code>cwnd</code>.<br>&rArr; Ràng buộc kết hợp: <strong><code>LastByteSent - LastByteAcked &le; min(cwnd, rwnd)</code></strong>. <em>(Ch.3 - Slides 97, 108, 124)</em>"
  },
  {
    id: "cn-fc-312",
    chapter: "ch3",
    category: "3-Way Handshake",
    front: "Trace the 3 segments of the TCP 3-Way Handshake (flags, Seq, ACK) and state which segment can carry application payload.",
    back: "1. Client &rarr; Server: <code>SYN=1, Seq=x</code> (không mang data)<br>2. Server &rarr; Client: <code>SYN=1, ACK=1, Seq=y, ACKnum=x+1</code> (không mang data)<br>3. Client &rarr; Server: <code>SYN=0, ACK=1, Seq=x+1, ACKnum=y+1</code> (<strong>ĐƯỢC PHÉP mang ngay dữ liệu ứng dụng!</strong>). <em>(Ch.3 - Slide 104)</em>"
  },
  {
    id: "cn-fc-313",
    chapter: "ch3",
    category: "Slow Start vs AIMD",
    front: "Compare the cwnd growth rate in TCP Slow Start vs. Congestion Avoidance, and when does TCP switch between them?",
    back: "- <strong>Slow Start (<code>cwnd &lt; ssthresh</code>):</strong> Tăng <code>+1 MSS</code> mỗi ACK nhận được &rArr; <strong>GẤP ĐÔI <code>cwnd</code> sau mỗi RTT</strong> (hàm mũ).<br>- <strong>Congestion Avoidance (<code>cwnd &ge; ssthresh</code>):</strong> Tăng <code>MSS&middot;(MSS/cwnd)</code> mỗi ACK &rArr; <strong>CỘNG THÊM <code>+1 MSS</code> sau mỗi RTT</strong> (tuyến tính). <em>(Ch.3 - Slides 125–127)</em>"
  },
  {
    id: "cn-fc-314",
    chapter: "ch3",
    category: "Tahoe vs Reno",
    front: "How do TCP Tahoe and TCP Reno react differently to a Timeout vs. 3 Duplicate ACKs?",
    back: "- <strong>Khi bị Timeout:</strong> Cả Tahoe và Reno đều đặt <code>ssthresh = cwnd / 2</code> và <strong>reset <code>cwnd = 1 MSS</code></strong> (vào Slow Start).<br>- <strong>Khi gặp 3 Duplicate ACKs:</strong> Tahoe vẫn tụt về <code>cwnd = 1 MSS</code>; còn <strong>TCP Reno (Fast Recovery)</strong> đặt <code>ssthresh = cwnd / 2</code> và chỉ <strong>cắt nửa <code>cwnd = ssthresh</code></strong> (tiếp tục Congestion Avoidance)! <em>(Ch.3 - Slides 123, 127)</em>"
  },
  {
    id: "cn-fc-315",
    chapter: "ch3",
    category: "CUBIC, BBR & ECN",
    front: "Briefly explain the core ideas behind TCP CUBIC, TCP BBR, and ECN.",
    back: "- <strong>TCP CUBIC:</strong> Tăng cửa sổ theo hàm bậc 3 của thời gian tới mốc đạt đỉnh cũ <code>W<sub>max</sub></code> (nhanh khi xa <code>W<sub>max</sub></code>, chậm thận trọng khi gần <code>W<sub>max</sub></code>).<br>- <strong>TCP BBR:</strong> Dựa trên đo băng thông cổ chai &amp; <code>min_RTT</code> để giữ dữ liệu đang bay đúng bằng <strong>Bandwidth-Delay Product</strong> (ống vừa đầy nhưng không gây trễ hàng đợi).<br>- <strong>ECN:</strong> Router đánh dấu 2 bit IP ToS báo nghẽn &rarr; Receiver bật cờ <code>ECE</code> trong TCP ACK báo Sender giảm tốc trước khi mất gói. <em>(Ch.3 - Slides 128–137)</em>"
  },
  {
    id: "cn-fc-316",
    chapter: "ch3",
    category: "Throughput & Fairness",
    front: "State the average TCP AIMD throughput formula in terms of max window W and RTT, and explain TCP's parallel-connection fairness loophole.",
    back: "- <strong>Thông lượng trung bình AIMD:</strong> <strong><code>Avg Throughput = 0.75 &times; W / RTT</code></strong> (bytes/sec).<br>- <strong>Fairness:</strong> <code>K</code> kết nối TCP chia đều link <code>R</code> mỗi kết nối được <code>R/K</code>; nhưng ứng dụng mở nhiều kết nối TCP song song (VD 9 kết nối cạnh tranh với 1 kết nối khác) sẽ chiếm bất công <code>9R/10</code> băng thông! <em>(Ch.3 - Slides 138–140, 153)</em>"
  },

  // ==================== CHAPTER 4 (14 Cards - CORE) ====================
  {
    id: "cn-fc-401",
    chapter: "ch4",
    category: "Network Planes",
    front: "Contrast the Network Layer Data Plane vs. Control Plane in scope, implementation, and timescale.",
    back: "- <strong>Data Plane (Forwarding):</strong> Cục bộ từng router, thực thi bằng <strong>phần cứng (hardware)</strong> ở thang <strong>nanoseconds</strong>.<br>- <strong>Control Plane (Routing / SDN):</strong> Logic toàn mạng, thực thi bằng <strong>phần mềm (software)</strong> ở thang <strong>milliseconds</strong>. <em>(Ch.4 - Slides 6, 14)</em>"
  },
  {
    id: "cn-fc-402",
    chapter: "ch4",
    category: "Best-Effort IP",
    front: "What QoS guarantees does the Internet's 'Best-Effort' IP service model make regarding bandwidth, loss, ordering, and timing?",
    back: "<strong>KHÔNG đảm bảo bất kỳ tiêu chí nào (None!):</strong> không cam kết băng thông tối thiểu, có thể mất gói, gói có thể đến sai thứ tự, và không giới hạn độ trễ tối đa. <em>(Ch.4 - Slides 10–12)</em>"
  },
  {
    id: "cn-fc-403",
    chapter: "ch4",
    category: "LPM & TCAM",
    front: "State the Longest Prefix Matching (LPM) rule and identify the hardware memory used for 1-clock-cycle lookups.",
    back: "Khi địa chỉ IP đích khớp với nhiều dòng tiền tố trong bảng forwarding, router chọn dòng có <strong>số bit tiền tố khớp DÀI NHẤT (<code>/x</code> lớn nhất)</strong>.<br>Thực thi bằng phần cứng <strong>TCAM (Ternary Content Addressable Memory)</strong> tra cứu trong <strong>1 chu kỳ xung nhịp</strong>. <em>(Ch.4 - Slides 18–22)</em>"
  },
  {
    id: "cn-fc-404",
    chapter: "ch4",
    category: "Switching Fabrics",
    front: "Compare the 3 router switching fabrics (Memory, Bus, Crossbar) and explain Input Port HOL Blocking.",
    back: "- <strong>Memory:</strong> Qua system bus 2 lần dưới quyền CPU (chậm nhất).<br>- <strong>Bus:</strong> Dùng chung 1 đường bus nội bộ (nghẽn bus).<br>- <strong>Crossbar (Interconnection network):</strong> Chuyển song song nhiều gói ra các cổng khác nhau cùng lúc.<br>- <strong>Input HOL Blocking:</strong> Gói đứng đầu hàng đợi input bị chặn vì tranh chấp cổng ra, làm kẹt luôn gói đứng sau nó dù cổng ra của gói sau đang trống! <em>(Ch.4 - Slides 24–29)</em>"
  },
  {
    id: "cn-fc-405",
    chapter: "ch4",
    category: "Buffer & Scheduling",
    front: "Give the router buffer sizing rule for N TCP flows and contrast Priority, Round Robin, and WFQ scheduling.",
    back: "- Kích thước buffer khuyến nghị: <strong><code>B = (RTT &middot; C) / &radic;N</code></strong> (tránh <em>bufferbloat</em> gây trễ lớn).<br>- <strong>Priority:</strong> Phục vụ hết hàng ưu tiên cao trước (non-preemptive).<br>- <strong>Round Robin:</strong> Xoay vòng mỗi lớp 1 gói.<br>- <strong>WFQ:</strong> Đảm bảo băng thông tối thiểu cho lớp <code>i</code> theo trọng số: <code>R &times; w<sub>i</sub> / &sum;w<sub>j</sub></code>. <em>(Ch.4 - Slides 32–37)</em>"
  },
  {
    id: "cn-fc-406",
    chapter: "ch4",
    category: "IPv4 Header",
    front: "What is the standard size of an IPv4 header (without options), and why must its Header Checksum be recomputed at every router?",
    back: "Kích thước chuẩn: <strong>20 bytes</strong> (5 dòng &times; 32 bits).<br>Router phải tính lại <strong>IPv4 Header Checksum</strong> ở MỌI chặng vì trường <strong>TTL (Time-to-Live)</strong> bị trừ đi 1 mỗi khi đi qua một router! <em>(Ch.4 - Slide 43)</em>"
  },
  {
    id: "cn-fc-407",
    chapter: "ch4",
    category: "IPv4 Fragmentation",
    front: "Where are IPv4 fragments reassembled, and how do you calculate Data_max, fragflag, and Fragment Offset for a link with MTU?",
    back: "- Chỉ ghép mảnh tại <strong>Host Đích cuối cùng</strong>!<br>- <code>Data<sub>max</sub> = &lfloor;(MTU - 20) / 8&rfloor; &times; 8</code> bytes.<br>- <code>fragflag = 1</code> cho mọi mảnh đầu/giữa; <strong><code>fragflag = 0</code> cho mảnh cuối</strong>.<br>- <strong><code>Offset = (Byte dữ liệu bắt đầu của mảnh) / 8</code></strong>. <em>(Ch.4 - Slides 100–101)</em>"
  },
  {
    id: "cn-fc-408",
    chapter: "ch4",
    category: "Subnets & CIDR",
    front: "State the 'Island Recipe' for counting subnets and the usable host count formula for a CIDR block a.b.c.d/x.",
    back: "- <strong>Subnet Recipe:</strong> Tháo rời mọi giao diện khỏi các hosts và routers &rarr; mỗi ốc đảo mạng cô lập (kể cả đoạn dây nối 2 routers!) là <strong>1 Subnet</strong>.<br>- Mạng CIDR <code>/x</code> có <code>32 - x</code> host bits &rArr; tổng <code>2<sup>32-x</sup></code> địa chỉ, trong đó có <strong><code>2<sup>32-x</sup> - 2</code> địa chỉ gán được cho host</strong>. <em>(Ch.4 - Slides 47–50)</em>"
  },
  {
    id: "cn-fc-409",
    chapter: "ch4",
    category: "Route Aggregation",
    front: "How do CIDR Route Aggregation and Longest Prefix Matching work together when a customer switches ISPs?",
    back: "ISP cũ vẫn quảng bá khối gộp lớn (VD <code>200.23.16.0/20</code>), trong khi ISP mới quảng bá khối riêng cụ thể hơn của khách hàng đó (VD <code>200.23.18.0/23</code>). Mọi router Internet đều định tuyến đúng về ISP mới nhờ <strong>Longest Prefix Match (<code>/23 &gt; /20</code>)</strong>! <em>(Ch.4 - Slides 59–61)</em>"
  },
  {
    id: "cn-fc-410",
    chapter: "ch4",
    category: "DHCP",
    front: "List the 4 steps of DHCP, its transport protocol/ports, and the 4 pieces of configuration it returns to a client.",
    back: "- Chạy trên <strong>UDP</strong> (Client port <code>68</code>, Server port <code>67</code>), quảng bá tới <code>255.255.255.255</code>.<br>- <strong>4 bước (DORA):</strong> <code>Discover &rarr; Offer &rarr; Request &rarr; ACK</code>.<br>- <strong>4 thông tin trả về:</strong> (1) IP cấp cho client, (2) Subnet mask, (3) IP của <strong>First-hop Router (Default Gateway)</strong>, (4) Tên &amp; IP của <strong>DNS Server</strong>. <em>(Ch.4 - Slides 52–55)</em>"
  },
  {
    id: "cn-fc-411",
    chapter: "ch4",
    category: "NAT",
    front: "List the 3 private IPv4 address blocks, explain how NAT maps traffic, and state why NAT is architecturally controversial.",
    back: "- <strong>3 dải Private IP:</strong> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>.<br>- NAT ánh xạ cặp <code>(Private IP, Src Port) &harr; (Public NAT IP, New Port #)</code> trong bảng dịch NAT.<br>- <strong>Tranh cãi:</strong> Thiết bị tầng 3 nhưng can thiệp sửa số Port tầng 4, vi phạm <em>End-to-End Argument</em> và gây khó kết nối từ ngoài vào trong (NAT traversal). <em>(Ch.4 - Slides 64–68)</em>"
  },
  {
    id: "cn-fc-412",
    chapter: "ch4",
    category: "IPv6 vs IPv4",
    front: "State the IPv6 address size, fixed header size, and 3 key features removed from the IPv4 header to speed up routers.",
    back: "- Địa chỉ <strong>128 bits</strong>; Header cố định đúng <strong>40 bytes</strong>.<br>- <strong>3 thành phần bị loại bỏ:</strong> (1) <strong>Không phân mảnh</strong> tại router trung gian; (2) <strong>Không có Header Checksum</strong>; (3) Không để Options độ dài thay đổi trong header chính (chuyển sang <code>Next Header</code>). <em>(Ch.4 - Slides 69–70)</em>"
  },
  {
    id: "cn-fc-413",
    chapter: "ch4",
    category: "Tunneling & OpenFlow",
    front: "What is IPv6-in-IPv4 Tunneling, and what are the components of an OpenFlow Flow Table entry?",
    back: "- <strong>Tunneling:</strong> Đóng gói toàn bộ <strong>IPv6 datagram làm payload bên trong một IPv4 datagram</strong> để đi xuyên qua vùng mạng lõi IPv4.<br>- <strong>OpenFlow Entry:</strong> Gồm <strong>Match</strong> (khớp các trường header tầng 2/3/4, không khớp tầng 5) + <strong>Action</strong> (Forward, Drop, Modify, Send to Controller) + <strong>Stats/Counters + Priority</strong>. <em>(Ch.4 - Slides 71–74, 79–84)</em>"
  },
  {
    id: "cn-fc-414",
    chapter: "ch4",
    category: "Internet Architecture",
    front: "Explain the 'IP Hourglass' model, Middleboxes, and the End-to-End Argument (RFC 1958).",
    back: "- <strong>IP Hourglass:</strong> IP là \"eo hẹp\" duy nhất ở tầng mạng kết nối mọi giao thức tầng trên với mọi hạ tầng vật lý bên dưới.<br>- <strong>Middleboxes</strong> (NAT, Firewall, IDS, Load balancer, Cache) xử lý sâu hơn chức năng router chuẩn.<br>- <strong>End-to-End Argument:</strong> Trí thông minh và tính năng tin cậy hoàn chỉnh chỉ có thể đặt đúng đắn ở các <strong>điểm đầu cuối (network edge)</strong>. <em>(Ch.4 - Slides 88–96)</em>"
  },

  // ==================== CHAPTER 5 (14 Cards - CORE) ====================
  {
    id: "cn-fc-501",
    chapter: "ch5",
    category: "Dijkstra (LS)",
    front: "State the relaxation formula, time complexity, and potential traffic-dependent pitfall of Dijkstra's Link-State algorithm.",
    back: "- Cập nhật láng giềng <code>v &notin; N'</code> của đỉnh <code>w</code> vừa chọn: <strong><code>D(v) = min( D(v), &nbsp;D(w) + c<sub>w,v</sub> )</code></strong>.<br>- Độ phức tạp tính toán: <strong><code>O(n<sup>2</sup>)</code></strong> (hoặc <code>O(n log n)</code> với heap); bản tin quảng bá <code>O(n<sup>2</sup>)</code>.<br>- Nhược điểm khi trọng số phụ thuộc lưu lượng: <strong>Dao động tuyến (Route oscillations)</strong>. <em>(Ch.5 - Slides 14, 29–30)</em>"
  },
  {
    id: "cn-fc-502",
    chapter: "ch5",
    category: "Bellman-Ford (DV)",
    front: "Write the Bellman-Ford equation and list the 4 execution properties of the Distance-Vector routing algorithm.",
    back: "<strong><code>D<sub>x</sub>(y) = min<sub>v &isin; Neighbors(x)</sub> { c<sub>x,v</sub> + D<sub>v</sub>(y) }</code></strong><br>4 tính chất: <strong>Iterative</strong> (lặp), <strong>Asynchronous</strong> (bất đồng bộ), <strong>Distributed</strong> (phân tán chỉ nói chuyện với láng giềng), và <strong>Self-stopping</strong> (chỉ gửi bản tin khi DV của mình thực sự đổi). <em>(Ch.5 - Slides 32–35)</em>"
  },
  {
    id: "cn-fc-503",
    chapter: "ch5",
    category: "Count-to-Infinity",
    front: "Why does 'bad news travel slow' in Distance-Vector routing, causing the Count-to-Infinity problem?",
    back: "Khi một link tăng vọt chi phí hoặc đứt (VD <code>c(y,x): 4 &rarr; 60</code>), <code>y</code> nhìn thấy láng giềng <code>z</code> vẫn đang quảng bá đường cũ giá rẻ (<code>D<sub>z</sub>(x)=5</code>, thực chất là đường đi xuyên qua chính <code>y</code>!) nên <code>y</code> chọn đi vòng qua <code>z</code> với giá <code>6</code>, rồi <code>z</code> lại tăng lên <code>7</code>... tạo vòng lặp định tuyến đếm nhích dần lên tới ngưỡng! <em>(Ch.5 - Slides 50–51)</em>"
  },
  {
    id: "cn-fc-504",
    chapter: "ch5",
    category: "LS vs DV Robustness",
    front: "Which routing family—Link-State (LS) or Distance-Vector (DV)—is more robust against a malfunctioning/compromised router, and why?",
    back: "<strong>Link-State (LS) bền vững hơn hẳn!</strong> Trong LS, nút hỏng chỉ báo sai chi phí vài link gắn trực tiếp với nó và mỗi nút tự tính đường đi riêng. Trong DV, nút hỏng có thể quảng bá sai đường đi tới <em>tất cả mọi đích</em> và lỗi này lan truyền dây chuyền sang bảng tính của toàn mạng! <em>(Ch.5 - Slide 52)</em>"
  },
  {
    id: "cn-fc-505",
    chapter: "ch5",
    category: "OSPF",
    front: "What algorithm does OSPF use, how are OSPF messages encapsulated, and how does Hierarchical OSPF scale?",
    back: "- Dùng thuật toán <strong>Link-State + Dijkstra</strong> cho định tuyến nội miền (Intra-AS).<br>- Đóng gói <strong>TRỰC TIẾP trên IP</strong> (IP protocol 89, không qua TCP/UDP!), có xác thực bản tin.<br>- <strong>Hierarchical OSPF:</strong> Phân 2 cấp gồm <strong>Backbone Area</strong> và các <strong>Local Areas</strong> nối qua <em>Area Border Routers</em> để chỉ flood LSA trong phạm vi từng vùng. <em>(Ch.5 - Slides 58–60)</em>"
  },
  {
    id: "cn-fc-506",
    chapter: "ch5",
    category: "BGP Fundamentals",
    front: "What type of routing protocol is BGP, what transport port does it use, and how does eBGP differ from iBGP?",
    back: "- BGP là giao thức liên miền (Inter-AS) kiểu <strong>Path-Vector</strong>, chạy trên <strong>TCP port 179</strong> (4 loại bản tin: <code>OPEN, UPDATE, KEEPALIVE, NOTIFICATION</code>).<br>- <strong>eBGP:</strong> học thông tin khả dụng từ các AS láng giềng.<br>- <strong>iBGP:</strong> phân phối thông tin học được tới mọi router bên trong nội bộ AS. <em>(Ch.5 - Slides 63–66)</em>"
  },
  {
    id: "cn-fc-507",
    chapter: "ch5",
    category: "BGP Attributes",
    front: "Explain the exact purpose of the AS-PATH and NEXT-HOP attributes in a BGP route advertisement.",
    back: "- <strong><code>AS-PATH</code>:</strong> Danh sách chuỗi các AS mà quảng bá đã đi qua &rarr; dùng để <strong>phát hiện/chống vòng lặp AS</strong> và đếm số chặng AS.<br>- <strong><code>NEXT-HOP</code>:</strong> Địa chỉ IP cụ thể của giao diện router biên bắt đầu chặng AS kế tiếp &rarr; giúp các router nội bộ tra bảng <strong>Intra-AS (OSPF)</strong> để biết đường đẩy gói ra cổng biên đó! <em>(Ch.5 - Slides 67–71)</em>"
  },
  {
    id: "cn-fc-508",
    chapter: "ch5",
    category: "BGP Route Selection",
    front: "List the exact 3-step priority order BGP uses to select the best route among multiple paths, and define Hot-Potato Routing.",
    back: "1. <strong>Highest Local Preference (<code>LocalPref</code>)</strong> — quyết định bởi chính sách (Policy).<br>2. <strong>Shortest <code>AS-PATH</code></strong> (ít chặng AS nhất).<br>3. <strong>Closest <code>NEXT-HOP</code> router (Hot-Potato Routing):</strong> chọn cổng biên có <strong>chi phí nội miền (Intra-AS OSPF cost) nhỏ nhất</strong> để đẩy gói ra khỏi mạng mình nhanh nhất mà không bận tâm chi phí bên ngoài! <em>(Ch.5 - Slides 72, 75)</em>"
  },
  {
    id: "cn-fc-509",
    chapter: "ch5",
    category: "Intra vs Inter-AS",
    front: "Why does the Internet use different protocols for Intra-AS (OSPF) vs. Inter-AS (BGP) routing?",
    back: "3 lý do: (1) <strong>Policy:</strong> Inter-AS đặt chính sách kinh tế lên hàng đầu (ai được quá cảnh qua mạng ai), Intra-AS chung 1 chủ quản nên không cần lo policy; (2) <strong>Scale:</strong> Phân cấp giảm kích thước bảng định tuyến khổng lồ; (3) <strong>Performance:</strong> Intra-AS tối ưu hiệu năng thuần túy, Inter-AS ưu tiên chính sách hơn hiệu năng. <em>(Ch.5 - Slide 76)</em>"
  },
  {
    id: "cn-fc-510",
    chapter: "ch5",
    category: "SDN Architecture",
    front: "What are the 4 defining characteristics of SDN, and how does the Northbound API differ from the Southbound API?",
    back: "<strong>4 đặc trưng:</strong> Flow-based forwarding, tách Data/Control plane, Controller nằm ngoài switch, và ứng dụng điều khiển khả lập trình.<br>- <strong>Northbound API:</strong> Nối Controller lên các <em>Network-control Apps</em> (REST/Intent).<br>- <strong>Southbound API:</strong> Nối Controller xuống các <em>Data-plane Switches</em> (OpenFlow, NETCONF, SNMP). <em>(Ch.5 - Slides 86–90)</em>"
  },
  {
    id: "cn-fc-511",
    chapter: "ch5",
    category: "OpenFlow Messages",
    front: "Classify OpenFlow messages `Modify-state`, `Packet-out`, `Packet-in`, `Port-status`, and `Flow-removed` by direction.",
    back: "- <strong>Controller &rarr; Switch:</strong> <code>Modify-state</code> (thêm/xóa/sửa luật bảng flow), <code>Packet-out</code> (ép phát gói ra cổng chỉ định), <code>Configure/Features</code>.<br>- <strong>Switch &rarr; Controller:</strong> <code>Packet-in</code> (đẩy gói lạ lên hỏi Controller), <code>Port-status</code> (báo đứt/mở link), <code>Flow-removed</code>. <em>(Ch.5 - Slides 92–95)</em>"
  },
  {
    id: "cn-fc-512",
    chapter: "ch5",
    category: "ICMP & Traceroute",
    front: "How does Traceroute measure hop-by-hop RTTs using UDP and ICMP, and what exact ICMP message stops Traceroute?",
    back: "- Nguồn bắn các chùm 3 gói <strong>UDP</strong> tới cổng không mở với <code>TTL = 1, 2, 3...</code><br>- Router thứ <code>n</code> hạ TTL về 0, trả về <strong>ICMP TTL Expired (Type 11, Code 0)</strong>.<br>- Khi gói UDP chạm tới máy đích, máy đích trả về <strong>ICMP Port Unreachable (Type 3, Code 3)</strong> &rarr; nguồn dừng lại! <em>(Ch.5 - Slides 102–103)</em>"
  },
  {
    id: "cn-fc-513",
    chapter: "ch5",
    category: "SNMP & MIB",
    front: "What are the two operational modes of SNMP and the role of MIB?",
    back: "- <strong>MIB (Management Information Base):</strong> Kho biến trạng thái/bộ đếm vận hành trên thiết bị được quản lý.<br>- <strong>2 chế độ SNMP:</strong> (1) <em>Request/Response mode</em> (Manager gửi <code>Get/SetRequest</code>, Agent trả <code>Response</code>); (2) <em>Trap mode</em> (Agent chủ động bắn bản tin <strong><code>Trap</code></strong> báo sự cố đột xuất về Manager). <em>(Ch.5 - Slides 108–111)</em>"
  },
  {
    id: "cn-fc-514",
    chapter: "ch5",
    category: "NETCONF & YANG",
    front: "How do NETCONF and YANG improve upon SNMP for modern network configuration management?",
    back: "- <strong>NETCONF:</strong> Giao thức cấu hình chủ động toàn mạng theo mô hình RPC mã hóa <strong>XML trên TLS/SSH</strong>, hỗ trợ kiểm tra hợp lệ và <strong>atomic-commit / rollback đồng loạt trên nhiều thiết bị</strong> (<code>&lt;get-config&gt;, &lt;edit-config&gt;</code>).<br>- <strong>YANG:</strong> Ngôn ngữ mô hình hóa cấu trúc, cú pháp và ràng buộc dữ liệu cấu hình cho NETCONF. <em>(Ch.5 - Slides 112–119)</em>"
  },

  // ==================== CHAPTER 6 (6 Cards - FUNDAMENTAL) ====================
  {
    id: "cn-fc-601",
    chapter: "ch6",
    category: "Parity & CRC",
    front: "How does 2D Parity differ from 1D Parity, and how is an r-bit CRC remainder R computed with generator G?",
    back: "- <strong>1D Parity</strong> chỉ phát hiện lỗi 1 bit; <strong>2D Parity</strong> vừa phát hiện vừa <strong>tự sửa được lỗi 1 bit</strong>.<br>- <strong>CRC:</strong> Với đa thức sinh <code>G</code> dài <code>r + 1</code> bits, nối <strong><code>r</code> bit <code>0</code></strong> vào đuôi dữ liệu <code>D</code> rồi chia modulo-2 (phép trừ là <strong><code>XOR</code></strong> không nhớ) cho <code>G</code> &rarr; Số dư <code>r</code> bits chính là <code>R</code>. <em>(Ch.6 - Slides 13–16)</em>"
  },
  {
    id: "cn-fc-602",
    chapter: "ch6",
    category: "ALOHA & CSMA/CD",
    front: "State the maximum channel efficiency of Pure ALOHA vs. Slotted ALOHA, and explain Ethernet CSMA/CD Binary Exponential Backoff.",
    back: "- <strong>Pure ALOHA:</strong> <code>1 / (2e) &approx; 18%</code> &nbsp;|&nbsp; <strong>Slotted ALOHA:</strong> <code>1 / e &approx; 37%</code>.<br>- <strong>CSMA/CD Backoff:</strong> Khi phát hiện va chạm thì dừng ngay, phát <em>jam signal</em>, và sau lần va chạm thứ <code>m</code> bốc ngẫu nhiên hệ số chờ <strong><code>K &isin; {0, 1, ..., 2<sup>m</sup> - 1}</code></strong> (tối đa <code>m=10</code>). <em>(Ch.6 - Slides 27–32, 111)</em>"
  },
  {
    id: "cn-fc-603",
    chapter: "ch6",
    category: "MAC & ARP",
    front: "Contrast 48-bit MAC vs. 32-bit IP addresses, and state whether ARP Query and ARP Reply are broadcast or unicast.",
    back: "- <strong>MAC (48-bit):</strong> Địa chỉ <em>phẳng (flat)</em> cố định theo phần cứng (di động được giữa các LAN); <strong>IP (32-bit):</strong> Địa chỉ <em>phân cấp (hierarchical)</em> phụ thuộc subnet đang gắn vào.<br>- <strong>ARP Query:</strong> Gửi <strong>Broadcast</strong> (<code>FF-FF-FF-FF-FF-FF</code>); <strong>ARP Reply:</strong> Gửi <strong>Unicast</strong> trực tiếp về người hỏi! <em>(Ch.6 - Slides 41–47)</em>"
  },
  {
    id: "cn-fc-604",
    chapter: "ch6",
    category: "Routing Across Subnets",
    front: "When Host A sends an IP datagram to Host B across Router R, how do IP addresses and MAC addresses change from hop A->R to hop R->B?",
    back: "- <strong>Source IP (A) và Dest IP (B) GIỮ NGUYÊN KHÔNG ĐỔI</strong> suốt chặng đường (nếu không có NAT).<br>- <strong>Source MAC và Dest MAC ĐỔI Ở TỪNG CHẶNG:</strong> Chặng 1 có <code>Dst MAC = Cổng trái của R</code>; Chặng 2 có <code>Src MAC = Cổng phải của R, Dst MAC = B</code>. <em>(Ch.6 - Slides 48–53)</em>"
  },
  {
    id: "cn-fc-605",
    chapter: "ch6",
    category: "Switch & VLAN",
    front: "Summarize the 4 actions of a Self-Learning Ethernet Switch and the purpose of the IEEE 802.1Q VLAN tag.",
    back: "- <strong>Switch 4 hành động:</strong> (1) <em>Learn</em> <code>(Src MAC, cổng vào)</code>; (2) Chưa biết <code>Dst MAC</code> &rarr; <em>Flood</em> ra mọi cổng trừ cổng vào; (3) Biết ở cổng khác &rarr; <em>Forward</em> chọn lọc; (4) Biết ở chính cổng vào &rarr; <em>Filter/Drop</em>.<br>- <strong>802.1Q:</strong> Chèn nhãn <strong>4-byte</strong> (chứa <strong>12-bit VLAN ID</strong>) trên cổng <em>Trunk</em> nối VLAN xuyên qua nhiều switch. <em>(Ch.6 - Slides 66–67, 79–80)</em>"
  },
  {
    id: "cn-fc-606",
    chapter: "ch6",
    category: "Web Request Synthesis",
    front: "State the exact chronological order of the 5 protocols invoked when a newly plugged-in laptop opens http://www.google.com.",
    back: "Thứ tự chuẩn xác 100%:<br><strong>1. <code>DHCP</code></strong> (lấy IP, Mask, Gateway IP, DNS IP) &rarr; <strong>2. <code>ARP</code></strong> (hỏi MAC của Default Gateway!) &rarr; <strong>3. <code>DNS</code></strong> (phân giải IP Google) &rarr; <strong>4. <code>TCP</code></strong> (3-way handshake) &rarr; <strong>5. <code>HTTP</code></strong> (GET/200 OK). <em>(Ch.6 - Slides 100–107)</em>"
  },

  // ==================== CHAPTER 7 (6 Cards - FUNDAMENTAL) ====================
  {
    id: "cn-fc-701",
    chapter: "ch7",
    category: "SNR & Shannon",
    front: "Write the SNR (dB) and Shannon Channel Capacity formulas, and watch out for the dB conversion trap!",
    back: "- <code>SNR<sub>dB</sub> = 10 &middot; log<sub>10</sub>(P<sub>signal</sub> / P<sub>noise</sub>)</code><br>- <strong><code>C = B &middot; log<sub>2</sub>(1 + SNR<sub>linear</sub>)</code></strong> bps.<br><em>Bẫy đề đóng:</em> Phải đổi dB sang tỷ số tuyến tính <code>SNR<sub>linear</sub> = 10<sup>SNR<sub>dB</sub>/10</sup></code> trước khi cộng 1 (VD: 30 dB &rArr; 1000)! <em>(Ch.7 - Slides 20–21)</em>"
  },
  {
    id: "cn-fc-702",
    chapter: "ch7",
    category: "MIMO & Modulation",
    front: "Distinguish MIMO Spatial Diversity vs. Spatial Multiplexing, and state how many bits per symbol m-QAM carries.",
    back: "- <strong>Spatial Diversity:</strong> Phát <em>cùng dữ liệu dư thừa</em> qua nhiều đường để tăng độ tin cậy/tầm xa.<br>- <strong>Spatial Multiplexing:</strong> Phát <em>các luồng dữ liệu khác nhau</em> song song để nhân bội tốc độ bit.<br>- <strong><code>m</code>-QAM:</strong> Mỗi ký hiệu (symbol) tải <strong><code>log<sub>2</sub>(m)</code> bits</strong> (QPSK=2b, 16-QAM=4b, 64-QAM=6b). <em>(Ch.7 - Slides 28–33, 44–48)</em>"
  },
  {
    id: "cn-fc-703",
    chapter: "ch7",
    category: "802.11 CSMA/CA",
    front: "Why does WiFi 802.11 use CSMA/CA with link-layer ACKs instead of CSMA/CD, and how do DIFS, SIFS, and RTS/CTS work?",
    back: "- Không thể vừa phát vừa phát hiện va chạm do tín hiệu tự phát quá lớn và do <strong>Hidden Terminal</strong>.<br>- Nghe rảnh <code>DIFS</code> thì phát trọn frame; bên nhận chờ <strong><code>SIFS &lt; DIFS</code></strong> rồi trả ngay <code>ACK</code>.<br>- Đặt chỗ chống Hidden Terminal: Sender gửi <strong><code>RTS</code></strong> &rarr; AP phát quảng bá <strong><code>CTS</code></strong> khóa kênh cho mọi nút lân cận. <em>(Ch.7 - Slides 59–64)</em>"
  },
  {
    id: "cn-fc-704",
    chapter: "ch7",
    category: "802.11 MAC Addresses",
    front: "What do Address 1, Address 2, and Address 3 represent in an IEEE 802.11 WiFi frame when Host H1 transmits via AP to Router R1?",
    back: "- <strong><code>Address 1</code> (Receiver không dây):</strong> <code>AP MAC</code><br>- <strong><code>Address 2</code> (Transmitter không dây):</strong> <code>H1 MAC</code><br>- <strong><code>Address 3</code> (Giao diện Router nối với AP):</strong> <code>R1 MAC</code><br><em>(Address 4 chỉ dùng trong chế độ Ad-hoc).</em> <em>(Ch.7 - Slides 71–72)</em>"
  },
  {
    id: "cn-fc-705",
    chapter: "ch7",
    category: "5G RAN & Core",
    front: "List the 5G RAN user-plane sublayers and distinguish UPF, AMF, SMF, and AUSF/UDM in the 5G CUPS Core.",
    back: "- <strong>5G RAN stack:</strong> <code>PDCP</code> (nén IP/mã hóa) &rarr; <code>RLC</code> (cắt mảnh/ARQ) &rarr; <code>MAC</code> (lập lịch RB 1ms) &rarr; <code>PHY</code> (điều khiển bởi <code>RRC</code>).<br>- <strong>5G Core (CUPS):</strong> <strong><code>UPF</code></strong> là User Plane duy nhất (nối hầm <code>GTP-U/UDP</code> với gNodeB); Control Plane gồm <strong><code>AMF</code></strong> (truy cập/di động), <strong><code>SMF</code></strong> (phiên/cấp IP), <strong><code>AUSF/UDM</code></strong> (xác thực SIM). <em>(Ch.7 - Slides 84–91, 121–126)</em>"
  },
  {
    id: "cn-fc-706",
    chapter: "ch7",
    category: "PF, Bluetooth & LEO",
    front: "Compare Proportional Fairness scheduling, Bluetooth Piconet limits, and LEO vs. GEO satellite RTTs.",
    back: "- <strong>Proportional Fairness:</strong> Chọn <code>max { d<sub>ik</sub>(t) / R<sub>i</sub>(t-1) }</code> cân bằng thông lượng &amp; công bằng.<br>- <strong>Bluetooth Piconet:</strong> Tối đa <strong>8 thiết bị</strong> (1 Central polling + 7 Peripherals), nhảy tần FHSS 79 kênh ở 2.4 GHz.<br>- <strong>Vệ tinh:</strong> <strong>GEO</strong> (35,768 km, đứng yên, <code>RTT ~800 ms</code>) vs <strong>LEO</strong> (Starlink 550–1200 km, di chuyển nhanh, <code>RTT ~30 ms</code>). <em>(Ch.7 - Slides 114, 139–146)</em>"
  },

  // ==================== CHAPTER 8 (6 Cards - FUNDAMENTAL) ====================
  {
    id: "cn-fc-801",
    chapter: "ch8",
    category: "RSA & AES",
    front: "State the 5 equations of RSA key generation, encryption, and decryption, and explain why Session Keys (AES) are used in practice.",
    back: "- <code>n = p&middot;q</code>; &nbsp;<code>z = (p - 1)(q - 1)</code>; &nbsp;chọn <code>gcd(e, z) = 1</code>; &nbsp;tìm <code>(e&middot;d) mod z = 1</code>.<br>- Mã hóa: <strong><code>c = m<sup>e</sup> mod n</code></strong> &nbsp;|&nbsp; Giải mã: <strong><code>m = c<sup>d</sup> mod n</code></strong>.<br>- RSA tính lũy thừa chậm hơn AES (128/192/256-bit) hàng trăm lần &rArr; dùng RSA/DH trao đổi <strong>Symmetric Session Key <code>K<sub>S</sub></code></strong> rồi mã hóa dữ liệu bằng AES! <em>(Ch.8 - Slides 15, 21–28)</em>"
  },
  {
    id: "cn-fc-802",
    chapter: "ch8",
    category: "Nonce, Signatures & CA",
    front: "How do a Nonce, a Digital Signature, and a CA Certificate each defeat specific network attacks?",
    back: "- <strong>Nonce <code>R</code></strong> (số dùng 1 lần): Chống <strong>Playback / Replay attack</strong> (chứng minh thực thể đang live).<br>- <strong>Digital Signature <code>K<sub>B</sub><sup>-</sup>(H(m))</code></strong> (ký bản băm bằng <em>Private Key của người gửi</em>): Đảm bảo xác thực, toàn vẹn &amp; chống chối bỏ.<br>- <strong>CA Certificate <code>K<sub>CA</sub><sup>-</sup>(Bob, K<sub>B</sub><sup>+</sup>)</code>:</strong> Gắn danh tính với khóa công khai để chống <strong>Man-in-the-Middle</strong>! <em>(Ch.8 - Slides 39–52)</em>"
  },
  {
    id: "cn-fc-803",
    chapter: "ch8",
    category: "Diffie-Hellman & PGP",
    front: "How does Diffie-Hellman derive a shared secret, and which 3 keys does Alice use to send a fully secure PGP email to Bob?",
    back: "- <strong>Diffie-Hellman:</strong> Công khai <code>(p, g)</code>; trao đổi <code>g<sup>a</sup> mod p</code> và <code>g<sup>b</sup> mod p</code> để cùng tính ra <strong><code>g<sup>ab</sup> mod p</code></strong>.<br>- <strong>PGP Secure Email (3 khóa):</strong> (1) <strong><code>K<sub>A</sub><sup>-</sup></code></strong> ký lên <code>H(m)</code>; (2) <strong><code>K<sub>S</sub></code></strong> (khóa đối xứng mới) mã hóa thư+chữ ký; (3) <strong><code>K<sub>B</sub><sup>+</sup></code></strong> mã hóa khóa phiên <code>K<sub>S</sub></code>! <em>(Ch.8 - Slides 54–60)</em>"
  },
  {
    id: "cn-fc-804",
    chapter: "ch8",
    category: "TLS & TLS 1.3",
    front: "What are the 4 session keys in TLS, how does TLS prevent record reordering/truncation, and what changed in TLS 1.3?",
    back: "- <strong>4 khóa phiên:</strong> <code>K<sub>c</sub>, M<sub>c</sub></code> (Client&rarr;Server encrypt &amp; MAC) và <code>K<sub>s</sub>, M<sub>s</sub></code> (Server&rarr;Client encrypt &amp; MAC).<br>- Đưa <strong><code>Record Type + TLS Seq#</code></strong> vào phép tính MAC của từng record để chống đảo thứ tự &amp; cắt cụt kết nối.<br>- <strong>TLS 1.3:</strong> Bắt buộc dùng Diffie-Hellman, rút gọn còn 5 cipher suites AES, bắt tay chỉ mất <strong>1-RTT</strong> (hoặc <strong>0-RTT</strong> khi resume). <em>(Ch.8 - Slides 66–73)</em>"
  },
  {
    id: "cn-fc-805",
    chapter: "ch8",
    category: "IPsec & WiFi Security",
    front: "Contrast IPsec Transport vs. Tunnel mode, AH vs. ESP, and WPA2-PSK vs. 802.1x Enterprise WiFi.",
    back: "- <strong>IPsec:</strong> <em>Transport mode</em> chỉ bọc payload; <em>Tunnel mode</em> bọc mã hóa cả gói IP gốc + gắn IP header mới. <strong><code>AH</code> KHÔNG mã hóa</strong>, còn <strong><code>ESP</code> có mã hóa + toàn vẹn + xác thực</strong>.<br>- <strong>WiFi:</strong> <em>WPA2-PSK</em> dùng mật khẩu chung qua <strong>4-way EAPOL handshake</strong>; <em>802.1x Enterprise</em> gồm <strong>Supplicant (Client) &harr; Authenticator (AP) &harr; RADIUS Server</strong> (qua <code>EAP-TTLS</code>). <em>(Ch.8 - Slides 75–79, 91–101)</em>"
  },
  {
    id: "cn-fc-806",
    chapter: "ch8",
    category: "Firewalls & IDS",
    front: "Distinguish Stateless Packet Filters, Stateful Firewalls, Application Gateways, and IDS.",
    back: "- <strong>Stateless Filter:</strong> Lọc độc lập từng gói theo ACL (chặn inbound <code>ACK=0</code> để ngăn bên ngoài mở kết nối TCP mới).<br>- <strong>Stateful Filter:</strong> Theo dõi bảng trạng thái kết nối TCP đang mở (chặn gói <code>ACK=1</code> mạo danh vô nghĩa).<br>- <strong>Application Gateway:</strong> Kiểm tra dữ liệu ứng dụng &amp; user.<br>- <strong>IDS:</strong> Thực hiện <strong>Deep Packet Inspection (DPI)</strong> soi chữ ký mã độc trong payload &amp; tương quan đa gói. <em>(Ch.8 - Slides 112–121)</em>"
  }
];
