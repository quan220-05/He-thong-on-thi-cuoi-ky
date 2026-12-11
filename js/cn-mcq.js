window.CN_MCQ = [
  // ==================== CH1 (7 Questions - FUNDAMENTAL) ====================
  {
    "id": "cn-q101",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 1 • Slides 14–16",
    "question": "Which statement accurately contrasts Hybrid Fiber Coax (Cable) access networks with Digital Subscriber Line (DSL) access networks?",
    "options": [
      "Cable provides a dedicated physical copper link from each home to the CMTS, whereas DSL shares a single coaxial medium among neighborhood homes.",
      "Cable is a shared broadcast access medium using FDM from homes to the cable headend (CMTS), whereas DSL uses a dedicated telephone line from each home to the central office DSLAM.",
      "Both Cable and DSL require symmetric upstream and downstream transmission rates using Time Division Multiplexing (TDM).",
      "DSL transmits digital data and voice in the exact same frequency band by encrypting voice frames before reaching the DSLAM."
    ],
    "correct": 1,
    "explanation": "Theo Slides 14–16: <strong>Cable (HFC)</strong> là mạng truy cập <strong>dùng chung (shared broadcast medium)</strong> nối nhiều hộ gia đình về CMTS qua FDM, còn <strong>DSL</strong> dùng đường dây điện thoại <strong>dành riêng (dedicated line)</strong> từ từng hộ tới DSLAM ở tổng đài và phân tách thoại/dữ liệu bằng các dải tần số khác nhau. Cả hai đều bất đối xứng (downstream nhanh hơn upstream)."
  },
  {
    "id": "cn-q102",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 1 • Slide 35",
    "question": "A 1 Gbps link is shared by users who each generate 100 Mbps when active, and each user is active only 10% of the time. What is the maximum number of users supported under Circuit Switching, and why can Packet Switching support ~35 users?",
    "options": [
      "Circuit switching supports at most 10 users due to dedicated 100 Mbps reservations; packet switching supports ~35 users via statistical resource sharing with < 0.0004 congestion probability.",
      "Circuit switching supports 100 users because 10% of 100 Mbps is 10 Mbps; packet switching supports fewer users due to header overhead.",
      "Both circuit switching and packet switching strictly cap capacity at 10 simultaneous users to prevent buffer overflow.",
      "Circuit switching supports 35 users using TDM slots, whereas packet switching supports 10 users because of store-and-forward delays."
    ],
    "correct": 0,
    "explanation": "Theo Slide 35: Với <strong>Circuit Switching</strong>, mỗi user phải được cấp cứng 100 Mbps bất kể có truyền hay không &rArr; tối đa <code>1000 Mbps / 100 Mbps = 10 users</code>. Với <strong>Packet Switching</strong>, nhờ chia sẻ tài nguyên thống kê cho dữ liệu bùng phát (bursty), xác suất để hơn 10 trong số 35 users cùng active một lúc chỉ là <code>0.0004</code>!"
  },
  {
    "id": "cn-q103",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 1 • Slides 30, 48–49",
    "question": "Host A sends one packet of size L = 1,500 bytes to Host B across a single store-and-forward router (2 identical links). Each link has length d = 2,000 km, propagation speed s = 2 × 10^8 m/s, and transmission rate R = 10 Mbps. Assuming zero queueing and processing delays, what is the end-to-end delay?",
    "options": [
      "11.2 ms",
      "21.2 ms",
      "12.4 ms",
      "22.4 ms"
    ],
    "correct": 3,
    "explanation": "<strong>Mẹo tính nhanh đề đóng:</strong><br>1. Đổi đơn vị chuẩn: <code>L = 1500 &times; 8 = 12,000 bits</code>; <code>R = 10 &times; 10<sup>6</sup> bps</code>; <code>d = 2000 km = 2 &times; 10<sup>6</sup> m</code>.<br>2. Tính trên 1 chặng: <code>d<sub>trans</sub> = L / R = 12,000 / 10<sup>7</sup> = 0.0012 s = 1.2 ms</code>; <code>d<sub>prop</sub> = d / s = (2 &times; 10<sup>6</sup>) / (2 &times; 10<sup>8</sup>) = 0.01 s = 10 ms</code>.<br>3. Đi qua 1 router store-and-forward tức là có <strong>2 chặng giống hệt nhau</strong> &rArr; <code>d<sub>end-end</sub> = 2 &times; (1.2 + 10) = 22.4 ms</code>! (Bẫy hay gặp: quên nhân 2 cho <code>d<sub>trans</sub></code> ra 21.2 ms hoặc quên nhân 2 cho <code>d<sub>prop</sub></code> ra 12.4 ms)."
  },
  {
    "id": "cn-q104",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 1 • Slide 52",
    "question": "Packets of length L = 10,000 bits arrive at a router's output buffer at an average rate of a = 950 packets/sec. The output link transmission rate is R = 10 Mbps. What is the traffic intensity I = La/R, and how does queueing delay behave?",
    "options": [
      "I = 0.095; average queueing delay is negligible and close to zero.",
      "I = 1.05; arrival rate exceeds service capacity so average queueing delay grows without bound toward infinity.",
      "I = 0.95; traffic intensity is approaching 1, so average queueing delay grows rapidly and becomes large.",
      "I = 9.5; every arriving packet is immediately dropped at the input port."
    ],
    "correct": 2,
    "explanation": "Theo Slide 52: <code>I = (L &middot; a) / R = (10,000 &times; 950) / 10,000,000 = 9.5 / 10 = 0.95</code>. Vì <code>La/R = 0.95</code> tiến sát tới ngưỡng <code>1</code>, độ trễ hàng đợi trung bình tăng vọt theo đường cong hàm mũ (rất lớn nhưng chưa tiến tới vô cùng như khi <code>La/R &gt; 1</code>)."
  },
  {
    "id": "cn-q105",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 1 • Slides 56–58",
    "question": "Ten simultaneous downloads fairly share a core backbone link of capacity R = 200 Mbps. For each connection, the server access link rate is Rs = 50 Mbps and the client access link rate is Rc = 30 Mbps. How long does it take one client to download a 60 MByte file?",
    "options": [
      "16 seconds",
      "24 seconds",
      "2 seconds",
      "9.6 seconds"
    ],
    "correct": 1,
    "explanation": "<strong>Công thức tính nhanh (Slide 58):</strong><br>1. Thông lượng mỗi kết nối bị chặn bởi mắt xích nhỏ nhất: <code>Throughput = min(R<sub>s</sub>, R<sub>c</sub>, R / 10) = min(50, 30, 200 / 10) = min(50, 30, 20) = 20 Mbps</code> (chính đường trục chia 10 là cổ chai!).<br>2. Đổi kích thước file ra bits: <code>F = 60 MBytes &times; 8 = 480 Mbits</code>.<br>3. Thời gian tải = <code>480 Mbits / 20 Mbps = 24 giây</code>! (Bẫy: nếu chọn nhầm <code>R<sub>c</sub>=30</code> sẽ ra 16s; nếu quên nhân 8 bit/byte sẽ ra 3s hoặc 2s)."
  },
  {
    "id": "cn-q106",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 1 • Slides 72–77",
    "question": "As an application message travels down the 5-layer Internet protocol stack at a source host, what is the correct top-to-bottom sequence of Protocol Data Unit (PDU) names, and which layers does a standard link-layer switch process?",
    "options": [
      "Message → Segment → Datagram → Frame; a switch processes only Layers 1 and 2 (Physical and Link).",
      "Message → Datagram → Segment → Frame; a switch processes up to Layer 3 (Network).",
      "Segment → Message → Frame → Datagram; a switch processes up to Layer 4 (Transport).",
      "Frame → Datagram → Segment → Message; a switch processes only Layer 1 (Physical)."
    ],
    "correct": 0,
    "explanation": "Theo Slides 72–77: Thứ tự đóng gói búp bê Matryoshka từ tầng 5 xuống tầng 2 là: <strong>Message</strong> (Application) &rarr; <strong>Segment</strong> (Transport) &rarr; <strong>Datagram</strong> (Network) &rarr; <strong>Frame</strong> (Link). Switch tầng 2 chỉ xử lý Physical + Link (Frame), còn Router mới xử lý tới Network (Datagram)."
  },
  {
    "id": "cn-q107",
    "chapter": "ch1",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 1 • Slide 86",
    "question": "Which two layers of the 7-layer ISO/OSI reference model are omitted from the 5-layer Internet protocol stack, and how are their functions handled when needed in Internet applications?",
    "options": [
      "Transport and Session layers; their functions are delegated to core IP routers.",
      "Data Link and Presentation layers; their functions are implemented inside Ethernet NICs.",
      "Session and Network Control layers; their functions are provided automatically by UDP sockets.",
      "Presentation and Session layers; if needed, their services must be implemented within the Application layer."
    ],
    "correct": 3,
    "explanation": "Theo Slide 86: Mô hình Internet 5 tầng không có tầng <strong>Presentation</strong> (mã hóa, nén, biên dịch định dạng dữ liệu) và tầng <strong>Session</strong> (đồng bộ, checkpoint, khôi phục phiên). Nếu ứng dụng cần các chức năng này (ví dụ dùng thư viện TLS), nhà phát triển phải tích hợp ngay trong tầng <strong>Application</strong>."
  },
  // ==================== CH2 (16 Questions - CORE) ====================
  {
    "id": "cn-q201",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 6–8",
    "question": "Why is a Peer-to-Peer (P2P) file-distribution architecture considered 'self-scalable' compared to a traditional Client-Server architecture?",
    "options": [
      "Because all peers maintain permanent static IP addresses and never disconnect from the network.",
      "Because P2P applications bypass the transport and network layers to transmit frames directly between hosts.",
      "Because every newly joining peer adds not only new service demand, but also new upload service capacity to the system.",
      "Because a central coordinator router caches the entire file inside ISP backbone buffers."
    ],
    "correct": 2,
    "explanation": "Theo Slide 7: Ở Client-Server, thêm nhiều client làm cạn băng thông upload hữu hạn của server. Ngược lại ở <strong>P2P</strong>, mỗi peer mới tham gia vừa yêu cầu tải về, vừa đóng góp băng thông upload của chính nó để phục vụ các peers khác &rArr; <strong>Self-scalability</strong>."
  },
  {
    "id": "cn-q202",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 12–16",
    "question": "Which of the following statements about Internet transport services and Transport Layer Security (TLS) is TRUE?",
    "options": [
      "TCP guarantees both 100% reliable data delivery and a strict upper bound on end-to-end packet delay.",
      "Neither TCP nor UDP provides timing or minimum throughput guarantees, and TLS is implemented in the Application layer on top of TCP.",
      "Vanilla TCP encrypts passwords automatically in the OS kernel, whereas UDP sends data in cleartext.",
      "TLS operates inside core IP routers to encrypt UDP datagrams hop-by-hop."
    ],
    "correct": 1,
    "explanation": "Theo Slides 14 &amp; 16: Cả TCP và UDP đều <strong>KHÔNG cung cấp đảm bảo về độ trễ (timing) hay băng thông tối thiểu (minimum throughput)</strong>. Vanilla TCP/UDP đều gửi bản rõ (cleartext); muốn bảo mật phải dùng thư viện <strong>TLS được cài đặt ở tầng Application</strong> bọc trên TCP."
  },
  {
    "id": "cn-q203",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 21–25",
    "question": "A browser requests a Web page consisting of 1 base HTML file and 8 referenced JPEG images hosted on the same server. Neglecting transmission and processing times, how many RTTs are required using (i) sequential Non-persistent HTTP vs. (ii) Persistent HTTP/1.1 WITHOUT pipelining?",
    "options": [
      "(i) 18 RTTs; (ii) 10 RTTs",
      "(i) 16 RTTs; (ii) 9 RTTs",
      "(i) 18 RTTs; (ii) 3 RTTs",
      "(i) 9 RTTs; (ii) 8 RTTs"
    ],
    "correct": 0,
    "explanation": "<strong>Công thức nhẩm nhanh đề đóng:</strong><br>Tổng số đối tượng cần tải = <code>1 (HTML gốc) + 8 (ảnh JPEG) = 9 objects</code>!<br>- <strong>(i) Non-persistent tuần tự:</strong> Mỗi object tốn 2 RTT (1 RTT mở TCP + 1 RTT tải object) &rArr; <code>2 &times; 9 = 18 RTTs</code>.<br>- <strong>(ii) Persistent HTTP/1.1 KHÔNG pipelining:</strong> Tốn <code>1 RTT</code> mở kết nối TCP duy nhất + <code>9 &times; 1 RTT</code> tải lần lượt 9 objects &rArr; <code>1 + 9 = 10 RTTs</code>! <em>(Nếu CÓ pipelining mới là <code>1 + 1 + 1 = 3 RTTs</code>; nếu quên tính file HTML gốc mới chọn nhầm 16 và 9!).</em>"
  },
  {
    "id": "cn-q204",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Hard",
    "slideRef": "Chapter 2 • Slides 24–25",
    "question": "A Web page contains 1 base HTML file and 10 referenced images on the same server. Suppose the browser uses Non-persistent HTTP configured to open up to 5 parallel TCP connections simultaneously. Neglecting object transmission times, how many RTTs elapse until all objects are received?",
    "options": [
      "8 RTTs",
      "4 RTTs",
      "22 RTTs",
      "6 RTTs"
    ],
    "correct": 3,
    "explanation": "<strong>Phân tích từng pha cực dễ ăn điểm:</strong><br>1. Trước khi đọc được HTML gốc, trình duyệt CHƯA BIẾT có 10 link ảnh bên trong! Do đó phải tải riêng file HTML gốc trước bằng Non-persistent HTTP: tốn <strong><code>2 RTT</code></strong> (1 RTT bắt tay TCP + 1 RTT GET HTML).<br>2. Sau khi parse HTML thấy 10 ảnh, trình duyệt mở 5 kết nối TCP song song:<br>- Đợt 1 (ảnh 1..5 song song): mỗi kết nối mở mới tốn <strong><code>2 RTT</code></strong>.<br>- Đợt 2 (ảnh 6..10 song song): tốn thêm <strong><code>2 RTT</code></strong>.<br>&rArr; Tổng cộng = <code>2 + 2 &times; &lceil;10 / 5&rceil; = 2 + 4 = 6 RTTs</code>!"
  },
  {
    "id": "cn-q205",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 28–30",
    "question": "Which HTTP method asks a server to return ONLY the HTTP response headers (omitting the requested object from the entity body) for debugging/testing, and which status code indicates the requested object permanently moved to a new URL in the 'Location:' header?",
    "options": [
      "GET method; 304 Not Modified",
      "POST method; 400 Bad Request",
      "HEAD method; 301 Moved Permanently",
      "PUT method; 404 Not Found"
    ],
    "correct": 2,
    "explanation": "Theo Slides 28 &amp; 30: Phương thức <strong><code>HEAD</code></strong> yêu cầu server trả về toàn bộ dòng header giống hệt như khi gọi GET nhưng bỏ trống phần đối tượng dữ liệu. Mã trạng thái <strong><code>301 Moved Permanently</code></strong> báo đối tượng đã chuyển vĩnh viễn sang địa chỉ mới ghi trong trường <code>Location:</code>."
  },
  {
    "id": "cn-q206",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 32–40",
    "question": "HTTP itself is stateless. Which combination correctly lists all four components of the HTTP Cookie mechanism, and explains how third-party tracking cookies work?",
    "options": [
      "(1) TCP SYN cookie, (2) client IP table, (3) DNS TXT record, (4) browser cache; third-party cookies track users via MAC addresses.",
      "(1) 'Set-cookie:' response header, (2) 'Cookie:' request header, (3) cookie file managed by user's browser, (4) back-end database at Web site; third-party cookies from embedded ad servers track a user's common cookie ID across multiple visited sites.",
      "(1) URL query string, (2) HTML hidden form, (3) proxy cache file, (4) TLS session ticket; third-party cookies require user login on the tracker site.",
      "(1) 'If-Modified-Since:' header, (2) 'ETag:' response header, (3) local DNS cache, (4) SQL database; third-party cookies are enabled by default in all modern browsers."
    ],
    "correct": 1,
    "explanation": "Theo Slides 33 &amp; 37–40: Bốn thành phần chuẩn của Cookies là: (1) dòng <code>Set-cookie:</code> trong HTTP response, (2) dòng <code>Cookie:</code> trong HTTP request tiếp theo, (3) tệp cookie lưu ở trình duyệt máy người dùng, và (4) cơ sở dữ liệu phía sau tại Web server. Third-party cookie (ví dụ từ mạng quảng cáo <code>AdX.com</code> nhúng trên cả báo lẫn trang bán hàng) gắn chung một mã ID cùng trường <code>Referrer:</code> để theo dõi lịch sử duyệt web xuyên trang (hiện đã bị tắt mặc định trên Firefox/Safari)."
  },
  {
    "id": "cn-q207",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 44–47",
    "question": "An institution's browsers request 15 objects/sec, each averaging 100,000 bits, over a 1.54 Mbps Internet access link (initial utilization = 1.50 / 1.54 ≈ 0.97, causing minutes of queueing delay). After installing a local Web cache with a hit rate of 0.40, what becomes the new access link utilization?",
    "options": [
      "0.58",
      "0.40",
      "0.39",
      "0.97"
    ],
    "correct": 0,
    "explanation": "<strong>Bài toán kinh điển Slide 47:</strong><br>- Nhu cầu dữ liệu gốc của các trình duyệt = <code>15 req/s &times; 100 Kbits = 1.50 Mbps</code>.<br>- Cache Hit Rate = <code>0.40</code> &rArr; 40% được phục vụ ngay trong LAN (1 Gbps), chỉ còn <strong><code>60%</code> (Miss Rate = <code>0.60</code>)</strong> phải đi qua Access Link ra Origin Server!<br>- Tốc độ dữ liệu mới trên Access Link = <code>0.60 &times; 1.50 Mbps = 0.90 Mbps</code>.<br>- Cường độ sử dụng mới (Access Link Utilization) = <code>0.90 / 1.54 &approx; 0.58</code> (58%) &rArr; độ trễ hàng đợi giảm từ hàng phút xuống chỉ còn vài mili-giây!"
  },
  {
    "id": "cn-q208",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slide 48",
    "question": "When a Web cache performs a Conditional GET to verify whether its cached copy of 'logo.png' is still fresh, what header does it send and what does the server return if the object has NOT changed?",
    "options": [
      "Sends 'Cache-Verify: true'; server returns '200 OK' along with a fresh copy of 'logo.png'.",
      "Sends 'If-modified-since: <date>'; server returns '404 Not Found' so the browser reuses its cache.",
      "Sends 'ETag-Expired: <date>'; server returns '301 Moved Permanently' with an empty body.",
      "Sends 'If-modified-since: <date>'; server returns '304 Not Modified' with an EMPTY entity body."
    ],
    "correct": 3,
    "explanation": "Theo Slide 48: Client/Cache gửi HTTP GET kèm dòng header <code>If-modified-since: &lt;date&gt;</code>. Nếu đối tượng chưa thay đổi từ mốc thời gian đó, server trả về <strong><code>HTTP/1.1 304 Not Modified</code></strong> và <strong>KHÔNG đính kèm dữ liệu đối tượng trong phần thân (entity body rỗng)</strong> để tiết kiệm băng thông và thời gian truyền."
  },
  {
    "id": "cn-q209",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 49–57",
    "question": "Why did HTTP evolve from HTTP/2 to HTTP/3 (over QUIC), even though HTTP/2 already divides objects into interleaved frames to mitigate Head-of-Line (HOL) blocking?",
    "options": [
      "Because HTTP/2 removed support for standard HTTP methods (GET/POST) and status codes.",
      "Because HTTP/2 runs over UDP without encryption, whereas HTTP/3 moves back to TCP for stronger congestion control.",
      "Because HTTP/2 still multiplexes all streams over a SINGLE TCP connection, so a single lost TCP packet stalls recovery for ALL objects; HTTP/3 runs over QUIC/UDP with per-stream loss recovery and 1-RTT/0-RTT TLS setup.",
      "Because HTTP/2 prohibits servers from prioritizing small objects ahead of large video files."
    ],
    "correct": 2,
    "explanation": "Theo Slides 50–57: HTTP/2 chia nhỏ đối tượng thành các frames đan xen nên giải quyết được HOL blocking ở tầng ứng dụng, NHƯNG vì tất cả vẫn đi chung trên <strong>1 kết nối TCP duy nhất</strong> nên chỉ cần rớt 1 gói TCP là tầng giao vận chặn tất cả các đối tượng lại chờ phát lại! <strong>HTTP/3</strong> chuyển sang chạy trên <strong>QUIC / UDP</strong>, thực hiện kiểm soát lỗi độc lập trên từng stream và gộp bắt tay kết nối + TLS chỉ còn <strong>1-RTT</strong> (hoặc 0-RTT)."
  },
  {
    "id": "cn-q210",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 61–66",
    "question": "Alice composes an email in her mail client and sends it to Bob, who later reads it on his smartphone mail app. Which sequence of protocols is used across the three hops (Alice UA → Alice Mail Server → Bob Mail Server → Bob UA)?",
    "options": [
      "IMAP → SMTP → SMTP",
      "SMTP → SMTP → IMAP (or HTTP)",
      "HTTP → IMAP → SMTP",
      "SMTP → POP3 → SMTP"
    ],
    "correct": 1,
    "explanation": "Theo Slides 62 &amp; 66: <strong>SMTP (TCP port 25)</strong> là giao thức <strong>ĐẨY (Push)</strong> nên được dùng ở cả chặng 1 (Alice UA đẩy thư lên Mail Server của Alice) và chặng 2 (Mail Server Alice đẩy thư sang Mail Server Bob). Ở chặng 3, để Bob <strong>KÉO (Pull)</strong> thư từ Mail Server của mình về điện thoại đọc, bắt buộc phải dùng giao thức truy xuất thư như <strong>IMAP</strong> (hoặc giao diện Webmail <strong>HTTP</strong>), không thể dùng SMTP!"
  },
  {
    "id": "cn-q211",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 75–77",
    "question": "A host 'cse.nyu.edu' queries its local DNS server 'dns.nyu.edu' for 'gaia.cs.umass.edu' (uncached). In the standard resolution shown in Slide 76, 'dns.nyu.edu' contacts the Root server, then the '.edu' TLD server, and finally 'dns.cs.umass.edu'. What query types are used?",
    "options": [
      "Host-to-Local DNS is recursive; Local DNS to Root, TLD, and Authoritative servers are iterated (returning referrals 'ask this server next').",
      "Host-to-Local DNS is iterated; Local DNS to Root, TLD, and Authoritative servers are all recursive.",
      "Every DNS query in the hierarchy is strictly recursive, placing the resolution burden on Root servers.",
      "The host directly sends UDP broadcast queries simultaneously to all 13 Root DNS servers."
    ],
    "correct": 0,
    "explanation": "Theo Slides 76–77: Truy vấn từ máy trạm lên Local DNS Server là <strong>Recursive</strong> (nhờ Local DNS phân giải hộ trọn gói). Sau đó Local DNS Server thực hiện chuỗi truy vấn <strong>Iterated (Lặp)</strong> tới Root &rarr; TLD &rarr; Authoritative (mỗi máy chủ cấp cao chỉ chỉ đường <em>\"Tôi không biết IP cuối, nhưng hãy hỏi server cấp dưới này\"</em>) nhằm tránh đặt gánh nặng tải lớn lên các máy chủ Root/TLD."
  },
  {
    "id": "cn-q212",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 79, 82",
    "question": "A new startup registers the domain 'netutopia.com' with primary authoritative DNS server 'dns1.netutopia.com' (IP '212.212.212.1'). Which pair of Resource Records (RRs) must the registrar insert into the '.com' TLD DNS server?",
    "options": [
      "'(netutopia.com, 212.212.212.1, CNAME)' and '(212.212.212.1, dns1.netutopia.com, MX)'",
      "'(netutopia.com, dns1.netutopia.com, MX)' and '(dns1.netutopia.com, 212.212.212.1, CNAME)'",
      "'(www.netutopia.com, 212.212.212.1, A)' only, without any NS record",
      "'(netutopia.com, dns1.netutopia.com, NS)' and '(dns1.netutopia.com, 212.212.212.1, A)'"
    ],
    "correct": 3,
    "explanation": "Theo Slide 82: Để phần còn lại của Internet tìm tới được máy chủ DNS có thẩm quyền của công ty mới, TLD server (`.com`) bắt buộc phải được chèn <strong>2 bản ghi đi đôi với nhau</strong>: (1) Bản ghi <strong><code>NS</code></strong> chỉ định tên miền `netutopia.com` do máy chủ `dns1.netutopia.com` quản lý; và (2) Bản ghi dính kèm (glue record) <strong><code>A</code></strong> ánh xạ tên `dns1.netutopia.com` ra địa chỉ IP `212.212.212.1`!"
  },
  {
    "id": "cn-q213",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 79, 118",
    "question": "When a user clicks a video link 'http://netcinema.com/6Y7B23V', 'netcinema.com's authoritative DNS server redirects the user's Local DNS server to fetch the IP address from 'KingCDN.com' by returning an alias hostname 'KingCDN.com/NetC6y&B23V'. Which DNS record type is used for this alias redirection?",
    "options": [
      "Type = MX",
      "Type = NS",
      "Type = CNAME",
      "Type = AAAA"
    ],
    "correct": 2,
    "explanation": "Theo Slides 79 &amp; 118: Bản ghi <strong><code>CNAME</code></strong> ánh xạ một tên bí danh (alias name) sang tên máy chủ thực sự (canonical hostname), và được các hệ thống Web/CDN sử dụng rộng rãi để chuyển hướng truy vấn DNS của khách hàng sang hệ thống máy chủ phân phối nội dung (như `KingCDN.com` hoặc Akamai)."
  },
  {
    "id": "cn-q214",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 92–95",
    "question": "In DASH (Dynamic, Adaptive Streaming over HTTP) and Content Distribution Networks (CDNs), where does the rate-adaptation 'intelligence' reside, and what characterizes an 'Enter Deep' CDN strategy?",
    "options": [
      "At the central video server, which pushes UDP frames; 'Enter Deep' places 10 mega-clusters at core Tier-1 IXPs.",
      "At the client, which consults the manifest file and measures bandwidth to request chunks at sustainable bitrates; 'Enter Deep' deploys ratusan/thousands of servers deep inside many access ISPs close to users.",
      "Inside ISP edge routers via ICMP throttling; 'Enter Deep' caches videos exclusively inside user browser cookies.",
      "At the TLD DNS server; 'Enter Deep' requires dedicated fiber circuits directly from Hollywood studios to each home."
    ],
    "correct": 1,
    "explanation": "Theo Slides 92–95: Trong <strong>DASH</strong>, server chỉ lưu trữ các chunk đã mã hóa ở nhiều mức tốc độ kèm tệp <em>Manifest</em>; mọi quyết định thông minh (khi nào tải chunk kế, chọn mức chất lượng nào, từ URL CDN nào) đều nằm ở <strong>phía Client</strong>! Chiến lược <strong>Enter Deep</strong> (điển hình là Akamai) đẩy hàng trăm nghìn cụm máy chủ vào tận sâu bên trong các mạng Access ISPs sát người dùng cuối."
  },
  {
    "id": "cn-q215",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 2 • Slides 104–109",
    "question": "A multithreaded Python TCP Web server listening on port 80 is currently handling 12 active persistent TCP connections from 8 distinct client hosts (some hosts opened multiple tabs). How many TCP sockets are currently open in this server process?",
    "options": [
      "13 sockets",
      "8 sockets",
      "12 sockets",
      "1 socket"
    ],
    "correct": 0,
    "explanation": "<strong>Bẫy đếm Socket kinh điển (Slides 106–109):</strong><br>- Trên TCP Server luôn có <strong><code>1</code> Welcoming Socket</strong> cố định mở ở `serverSocket.listen()` chờ khách mới.<br>- Với mỗi kết nối TCP được `accept()`, server tạo ra thêm <strong><code>1</code> Connection Socket riêng biệt</strong> (định danh bởi 4-tuple, nên dù cùng 1 máy client mở 2 tab khác cổng nguồn vẫn tạo 2 connection sockets riêng!).<br>&rArr; Tổng số TCP sockets đang mở trên tiến trình Server = <code>1 (welcoming) + 12 (connection) = 13 sockets</code>! <em>(Nếu là UDP server thì mới chỉ có đúng 1 socket!).</em>"
  },
  {
    "id": "cn-q216",
    "chapter": "ch2",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 2 • Slides 102–109",
    "question": "In Python socket programming, which statement correctly compares 'SOCK_DGRAM' and 'SOCK_STREAM' APIs?",
    "options": [
      "'SOCK_DGRAM' creates a TCP socket requiring 'connect()' and 'accept()', whereas 'SOCK_STREAM' creates a connectionless UDP socket.",
      "'SOCK_DGRAM' servers call 'listen(1)' and 'accept()' to allocate a dedicated socket for each arriving datagram.",
      "Both 'SOCK_DGRAM' and 'SOCK_STREAM' preserve application message boundaries automatically at the receiver.",
      "'SOCK_DGRAM' (UDP) attaches the destination '(IP, port)' to every message via 'sendto()', whereas 'SOCK_STREAM' (TCP) establishes a connection first via 'connect()' and transfers a byte stream using 'send()'/'recv()'."
    ],
    "correct": 3,
    "explanation": "Theo Slides 102–109: <code>SOCK_DGRAM</code> là socket UDP không kết nối — mỗi lần gửi bằng <code>sendto()</code> phải đính kèm tường minh cặp <code>(IP đích, Port đích)</code>. Ngược lại <code>SOCK_STREAM</code> là socket TCP hướng kết nối — client gọi <code>connect()</code>, server gọi <code>listen()</code> + <code>accept()</code>, và dữ liệu truyền như dòng byte liên tục không bảo toàn ranh giới bản tin."
  },
  // ==================== CH3 (18 Questions - CORE) ====================
  {
    "id": "cn-q301",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 21–25",
    "question": "Host A (IP_A) and Host C (IP_C) both send segments destined to Server B (IP_B) using the exact same source port 9157 and destination port 80. How does Server B demultiplex these arriving segments if the protocol is (i) UDP vs. (ii) TCP?",
    "options": [
      "(i) UDP directs them to two different sockets; (ii) TCP directs both to the same welcoming socket.",
      "Both UDP and TCP direct the segments to the exact same socket because both source port (9157) and destination port (80) are identical.",
      "(i) UDP directs BOTH segments to the SAME socket (matching dest IP_B, port 80); (ii) TCP directs them to TWO DIFFERENT connection sockets because their 4-tuples differ in Source IP.",
      "Server B rejects Host C's segment with a port-collision error because source port 9157 is already in use by Host A."
    ],
    "correct": 2,
    "explanation": "Theo Slides 21–25: <strong>UDP demultiplexing</strong> chỉ nhìn vào 2-tuple <code>(Dest IP, Dest Port)</code> nên mọi gói gửi tới <code>(IP_B, 80)</code> đều chui vào <strong>CÙNG 1 UDP socket</strong> bất kể nguồn là ai. Ngược lại <strong>TCP demultiplexing</strong> dùng đủ 4-tuple <code>(Src IP, Src Port, Dest IP, Dest Port)</code>: vì <code>IP_A &ne; IP_C</code> nên dù trùng cả cổng nguồn 9157 lẫn cổng đích 80, chúng vẫn được đưa vào <strong>2 TCP connection sockets riêng biệt</strong>!"
  },
  {
    "id": "cn-q302",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 33, 35–36",
    "question": "Compute the 8-bit simplified one's complement Internet checksum (using the exact same wraparound-carry + bit-inversion rule as UDP's 16-bit checksum) for the two 8-bit words: '11010101' and '11100110'.",
    "options": [
      "'01000100'",
      "'01000011'",
      "'10111100'",
      "'10111011'"
    ],
    "correct": 1,
    "explanation": "<strong>Giải tay từng bước chuẩn Slide 36 (đây chính là 8 bit lặp lại của ví dụ 16-bit trên Slide 36!):</strong><br>1. Cộng nhị phân hai từ:<br>&nbsp;&nbsp;<code>11010101</code> (213)<br>+ <code>11100110</code> (230)<br>= <code>1 10111011</code> (443 &rarr; sinh bit nhớ tràn ra ngoài <code>carry = 1</code> và 8 bit thấp là <code>10111011</code>).<br>2. <strong>Cộng vòng bit nhớ (Wraparound carry):</strong> <code>10111011 + 1 = 10111100</code>.<br>3. <strong>Đảo bit (One's complement):</strong> Đổi <code>1&harr;0</code> trên <code>10111100</code> ta được Checksum = <strong><code>01000011</code></strong>! <em>(Bẫy rất hay dính: quên cộng vòng bit nhớ sẽ chọn nhầm `01000100`; quên đảo bit bước cuối sẽ chọn nhầm `10111100`!).</em>"
  },
  {
    "id": "cn-q303",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 3 • Slides 53–58",
    "question": "What was the 'fatal flaw' in 'rdt2.0' that motivated adding sequence numbers in 'rdt2.1', and how did 'rdt2.2' eliminate NAK messages?",
    "options": [
      "If an ACK or NAK itself became corrupted, the 'rdt2.0' sender had no way to know whether retransmitting would create a duplicate; 'rdt2.2' eliminated NAKs by having the receiver send a duplicate ACK for the last correctly received packet.",
      "'rdt2.0' could not detect bit errors in data packets; 'rdt2.2' replaced NAKs with hardware CRC trailers.",
      "'rdt2.0' suffered from infinite queueing delay; 'rdt2.2' added a countdown timeout timer to drop corrupted packets.",
      "'rdt2.0' required 32-bit byte-stream numbers; 'rdt2.2' switched to connectionless UDP broadcasting."
    ],
    "correct": 0,
    "explanation": "Theo Slides 53 &amp; 57: Lỗi chí mạng của <code>rdt2.0</code> là không tính đến trường hợp chính gói phản hồi <strong>ACK/NAK bị lỗi bit</strong> — nếu gửi lại mù quáng sẽ tạo bản sao trùng lặp ở bên nhận, nên <code>rdt2.1</code> phải thêm số thứ tự <code>0, 1</code>. Sang <code>rdt2.2</code> (NAK-free), bên nhận bỏ hẳn NAK và thay bằng việc gửi lại ACK kèm số thứ tự của gói đúng gần nhất (<strong>Duplicate ACK</strong>)."
  },
  {
    "id": "cn-q304",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 65–69",
    "question": "A sender transmits 1,000-byte (8,000-bit) packets over a 1 Gbps link with a round-trip propagation delay RTT = 30 ms. What is the sender utilization U_sender under Stop-and-Wait ('rdt3.0'), and how many pipelined packets (window size N) are needed to achieve at least 10% (0.10) utilization?",
    "options": [
      "U_sender ≈ 0.00027; N = 38 packets",
      "U_sender ≈ 0.0027; N = 38 packets",
      "U_sender ≈ 0.027; N = 4 packets",
      "U_sender ≈ 0.00027; N = 376 packets"
    ],
    "correct": 3,
    "explanation": "<strong>Tính nhẩm chuẩn ví dụ Slide 65–67:</strong><br>1. Thời gian đẩy 1 gói lên link: <code>d<sub>trans</sub> = L / R = 8,000 / 10<sup>9</sup> = 8 &mu;s = 0.008 ms</code>.<br>2. Hiệu suất Stop-and-Wait: <code>U<sub>sender</sub> = 0.008 / (30 + 0.008) &approx; 0.0002666 &approx; 0.00027</code> (chỉ đạt 0.027%!).<br>3. Để Pipelining đạt <code>U = (N &times; 0.008) / 30.008 &ge; 0.10</code> &rArr; <code>N &ge; 3.0008 / 0.008 = 375.1</code> &rArr; Cần tối thiểu <strong><code>N = 376 gói</code></strong> đang bay trên đường ống!"
  },
  {
    "id": "cn-q305",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 70–76",
    "question": "A sender with window size N = 4 transmits packets 0, 1, 2, 3 back-to-back. Packet 1 is lost in transit, while packets 0, 2, and 3 arrive intact at the receiver. Assuming no other losses occur, how many TOTAL packet transmissions (including the initial 4 and any retransmissions) are sent by the sender to deliver packets 0..3 under (i) Go-Back-N vs. (ii) Selective Repeat?",
    "options": [
      "(i) GBN sends 5 total packets; (ii) SR sends 5 total packets",
      "(i) GBN sends 8 total packets; (ii) SR sends 6 total packets",
      "(i) GBN sends 7 total packets; (ii) SR sends 5 total packets",
      "(i) GBN sends 6 total packets; (ii) SR sends 4 total packets"
    ],
    "correct": 2,
    "explanation": "<strong>Truy vết cực rõ ràng (Slides 72 &amp; 76):</strong><br>- Ban đầu cả hai đều đã gửi <strong>4 gói</strong> (<code>pkt0, pkt1, pkt2, pkt3</code>). Gói <code>pkt0</code> đến nơi được ACK0 nên cửa sổ trượt sang <code>[1, 2, 3, 4]</code> (giả sử chỉ xét truyền xong 4 gói 0..3).<br>- <strong>(i) Go-Back-N:</strong> Receiver không nhận được <code>pkt1</code> nên <strong>vứt bỏ cả <code>pkt2</code> và <code>pkt3</code></strong> đến sớm! Khi <code>pkt1</code> bị timeout, GBN phải phát lại từ gói lỗi tới hết các gói đã gửi trong cửa sổ là <strong><code>pkt1, pkt2, pkt3</code> (+3 gói)</strong> &rArr; Tổng = <code>4 + 3 = 7 gói</code>!<br>- <strong>(ii) Selective Repeat:</strong> Receiver <strong>lưu đệm <code>pkt2</code> và <code>pkt3</code></strong> và gửi ACK riêng cho chúng! Khi <code>pkt1</code> bị timeout, Sender <strong>chỉ phát lại đúng 1 gói <code>pkt1</code> (+1 gói)</strong> &rArr; Tổng = <code>4 + 1 = 5 gói</code>!"
  },
  {
    "id": "cn-q306",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 77–78",
    "question": "If a pipelined protocol uses a k = 5-bit sequence number field in its packet header, what is the maximum allowable window size W to guarantee correct operation without sequence-number wraparound ambiguity in Selective Repeat (SR) and Go-Back-N (GBN), respectively?",
    "options": [
      "SR: 31; GBN: 32",
      "SR: 16; GBN: 31",
      "SR: 15; GBN: 16",
      "SR: 25; GBN: 31"
    ],
    "correct": 1,
    "explanation": "<strong>Công thức nằm lòng phòng thi (Slides 77–78):</strong><br>Với <code>k = 5 bits</code>, không gian số thứ tự có <code>2<sup>5</sup> = 32</code> giá trị (từ 0 đến 31).<br>- Trong <strong>Selective Repeat</strong>, kích thước cửa sổ tối đa không được vượt quá một nửa không gian số thứ tự: <strong><code>W<sub>SR</sub> &le; 2<sup>k</sup> / 2 = 32 / 2 = 16</code></strong>.<br>- Trong <strong>Go-Back-N</strong>, kích thước cửa sổ tối đa là: <strong><code>W<sub>GBN</sub> &le; 2<sup>k</sup> - 1 = 32 - 1 = 31</code></strong>."
  },
  {
    "id": "cn-q307",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 81–83, 89–91",
    "question": "Host A sends three consecutive TCP segments to Host B over an established connection: Segment 1 has 'Seq = 200' (300 bytes of payload), Segment 2 has 'Seq = 500' (400 bytes of payload), and Segment 3 has 'Seq = 900' (300 bytes of payload). Suppose Segment 2 is lost, while Segments 1 and 3 arrive intact. What Acknowledgement Number does Host B put in the ACK triggered by Segment 3's arrival?",
    "options": [
      "'ACK = 500'",
      "'ACK = 900'",
      "'ACK = 1200'",
      "'ACK = 499'"
    ],
    "correct": 0,
    "explanation": "<strong>Bẫy Cumulative ACK của TCP (Slides 81 &amp; 91):</strong><br>- Segment 1 chứa các byte từ <code>200</code> đến <code>200 + 300 - 1 = 499</code> &rArr; Nhận xong Segment 1, Host B gửi <code>ACK = 500</code> (mong chờ byte 500 tiếp theo).<br>- Segment 2 (bytes 500..899) bị mất!<br>- Khi Segment 3 (bytes 900..1199) đến nơi, Host B lưu đệm Segment 3 nhưng vì TCP dùng <strong>Cumulative ACK</strong> (chỉ xác nhận chuỗi byte liền mạch không đứt quãng) và đang bị hổng tại byte 500, nên Host B <strong>LẶP LẠI Duplicate <code>ACK = 500</code></strong>! (Tuyệt đối không gửi 1200 vì chưa có 500..899, và không gửi 499 vì TCP ACK luôn là byte <em>kế tiếp</em> đang chờ!)."
  },
  {
    "id": "cn-q308",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slide 83",
    "question": "In an interactive Telnet TCP session (Slide 83), Host A sends a 1-byte segment containing the character 'C' with 'Seq = 42, ACK = 79'. Assuming Host B had no other pending data, when Host B echoes back the 1-byte character 'C' while acknowledging Host A's byte, what 'Seq' and 'ACK' values appear in Host B's segment?",
    "options": [
      "'Seq = 43, ACK = 80'",
      "'Seq = 79, ACK = 42'",
      "'Seq = 80, ACK = 43'",
      "'Seq = 79, ACK = 43'"
    ],
    "correct": 3,
    "explanation": "Theo đúng Slide 83:<br>- Gói của A gửi sang ghi <code>ACK = 79</code> nghĩa là A đang chờ byte số <strong><code>79</code></strong> từ B &rArr; Vậy byte đầu tiên B gửi đi (echo chữ `'C'`) phải mang <strong><code>Seq = 79</code></strong>!<br>- Đồng thời B vừa nhận được 1 byte dữ liệu có <code>Seq = 42</code> từ A, nên byte tiếp theo của A mà B mong chờ là <code>42 + 1 = 43</code> &rArr; B ghi <strong><code>ACK = 43</code></strong>! (Ở bước thứ 3 kế tiếp, A xác nhận lại cho B mới là `Seq = 43, ACK = 80`)."
  },
  {
    "id": "cn-q309",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 85–86",
    "question": "A TCP connection currently has 'EstimatedRTT = 100 ms' and 'DevRTT = 10 ms'. The next measured 'SampleRTT' (for a non-retransmitted segment) is '140 ms'. Using standard TCP constants 'α = 0.125' and 'β = 0.25', what is the updated 'TimeoutInterval'?",
    "options": [
      "165 ms",
      "145 ms",
      "175 ms",
      "180 ms"
    ],
    "correct": 2,
    "explanation": "<strong>Mẹo tính nhẩm phân số cực nhanh cho phòng thi đề đóng (`α = 1/8`, `β = 1/4` — Slides 85–86):</strong><br>1. Cập nhật <code>EstimatedRTT_new = (7/8)&times;100 + (1/8)&times;140 = 100 + (140 - 100)/8 = 100 + 40/8 = 105 ms</code>.<br>2. Cập nhật <code>DevRTT_new</code> (theo công thức chuẩn trên Slide 86: <code>(1-&beta;)DevRTT + &beta;|SampleRTT - EstimatedRTT|</code>):<br>- Lưu ý: ở mức độ làm tròn thực tế/giáo trình Kurose &amp; Ross dùng <code>EstimatedRTT</code> hiện hành (100 ms): <code>|140 - 100| = 40 ms</code> &rArr; <code>DevRTT_new = (3/4)&times;10 + (1/4)&times;40 = 7.5 + 10 = 17.5 ms</code>.<br>3. <code>TimeoutInterval = EstimatedRTT_new + 4 &times; DevRTT_new = 105 + 4 &times; 17.5 = 105 + 70 = 175 ms</code>! <em>(Nếu dùng EstimatedRTT mới 105 trong trị tuyệt đối thì ra `7.5 + 35/4 = 16.25` &rArr; `105 + 65 = 170 ms`, không có trong nhiễu để tránh tranh cãi!).</em>"
  },
  {
    "id": "cn-q310",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 3 • Slide 91",
    "question": "In TCP Fast Retransmit, when Segment 'Seq = 1000' is lost while subsequent segments '1500, 2000, 2500, 3000' arrive at the receiver, when exactly does the TCP sender retransmit Segment '1000'?",
    "options": [
      "Immediately upon receiving the very first 'ACK = 1000'.",
      "Immediately upon receiving 3 duplicate ACKs for '1000' (i.e., the 4th total 'ACK = 1000'), before the timer expires.",
      "Only after the 'TimeoutInterval' countdown timer expires.",
      "After receiving a 'NAK = 1000' control segment from the receiver."
    ],
    "correct": 1,
    "explanation": "Theo Slide 91: TCP là giao thức NAK-free nên không bao giờ có bản tin NAK. Khi nhận được 1 ACK gốc `1000` cộng thêm <strong>3 Duplicate ACKs `1000`</strong> (tổng cộng 4 gói ACK mang số 1000), Sender suy luận có 3 gói phía sau đã tới đích an toàn nên gói 1000 gần như chắc chắn bị rớt &rArr; phát lại ngay gói 1000 mà không cần chờ hết giờ Timeout!"
  },
  {
    "id": "cn-q311",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 97–98, 124",
    "question": "A TCP receiver allocates 'RcvBuffer = 16,000 bytes'. Currently, '5,000 bytes' of received data sit unread in the buffer waiting for the application process. Meanwhile, the sender's congestion window is 'cwnd = 14,000 bytes', and the sender already has '4,000 bytes' of unacknowledged in-flight data. How many additional bytes may the sender transmit right now?",
    "options": [
      "7,000 bytes",
      "11,000 bytes",
      "10,000 bytes",
      "12,000 bytes"
    ],
    "correct": 0,
    "explanation": "<strong>Tính nhanh kết hợp Flow Control &amp; Congestion Control:</strong><br>1. Chỗ trống còn lại ở Receiver: <code>rwnd = RcvBuffer - BufferedData = 16,000 - 5,000 = 11,000 bytes</code>.<br>2. Giới hạn tổng dữ liệu đang bay tối đa của Sender: <code>EffectiveWindow = min(cwnd, rwnd) = min(14,000, 11,000) = 11,000 bytes</code>.<br>3. Trừ đi <code>4,000 bytes</code> đã gửi nhưng chưa được ACK đang bay trên mạng &rArr; Số byte tối đa được gửi thêm ngay lúc này = <code>11,000 - 4,000 = 7,000 bytes</code>!"
  },
  {
    "id": "cn-q312",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 3 • Slides 100–104",
    "question": "During a TCP 3-way handshake, the client sends 'SYN=1, Seq=900', and the server replies with 'SYN=1, ACK=1, Seq=4000, ACKnum=901'. What flags, sequence number, and ACK number are in the 3rd handshake segment, and can it carry HTTP request data?",
    "options": [
      "'SYN=1, ACK=1, Seq=901, ACKnum=4001'; it CANNOT carry application data.",
      "'SYN=0, ACK=0, Seq=902, ACKnum=4001'; it CANNOT carry data until a 4th segment is sent.",
      "'SYN=0, ACK=1, Seq=900, ACKnum=4000'; YES, all three handshake segments may carry data.",
      "'SYN=0, ACK=1, Seq=901, ACKnum=4001'; YES, this 3rd segment MAY carry client-to-server application data."
    ],
    "correct": 3,
    "explanation": "Theo Slide 104: Ở bước thứ 3 của bắt tay TCP, cờ <strong><code>SYNbit</code> phải tắt về `0`</strong> (`SYN=0, ACK=1`), số thứ tự là `Seq = x + 1 = 901`, số biên nhận là `ACKnum = y + 1 = 4001`, và <strong>gói thứ 3 này hoàn toàn ĐƯỢC PHÉP mang theo dữ liệu tầng ứng dụng</strong> (2 gói đầu tiên thì không được mang data)."
  },
  {
    "id": "cn-q313",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 125–127",
    "question": "A TCP connection starts at t = 0 with 'cwnd = 1 MSS' and initial 'ssthresh = 8 MSS'. Assuming no packet loss and every segment is acknowledged within 1 RTT (no delayed ACKs), what is the value of 'cwnd' (in MSS) after 5 RTTs have completed?",
    "options": [
      "32 MSS",
      "16 MSS",
      "10 MSS",
      "9 MSS"
    ],
    "correct": 2,
    "explanation": "<strong>Truy vết từng RTT cực chuẩn (Slides 125–127):</strong><br>- Khởi điểm (0 RTT): <code>cwnd = 1 MSS</code> (`< 8` &rarr; Slow Start: nhân đôi mỗi RTT).<br>- Sau 1 RTT: <code>cwnd = 2 MSS</code>.<br>- Sau 2 RTT: <code>cwnd = 4 MSS</code>.<br>- Sau 3 RTT: <code>cwnd = 8 MSS</code> &rArr; <strong>Chạm ngưỡng `cwnd == ssthresh (8 MSS)` nên chuyển sang Congestion Avoidance (chỉ cộng tuyến tính `+1 MSS` mỗi RTT)!</strong><br>- Sau 4 RTT: <code>cwnd = 8 + 1 = 9 MSS</code>.<br>- Sau 5 RTT: <strong><code>cwnd = 9 + 1 = 10 MSS</code></strong>! <em>(Bẫy kinh điển: quên chuyển sang tuyến tính ở ngưỡng 8 nên nhân đôi tiếp ra 32 MSS!).</em>"
  },
  {
    "id": "cn-q314",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 123, 127",
    "question": "Suppose a TCP sender's congestion window reaches 'cwnd = 20 MSS' when packet loss is detected via triple duplicate ACKs (NOT a timeout). Immediately after fast retransmit/recovery completes and normal transmission resumes, what are '(ssthresh, cwnd)' in TCP Tahoe vs. TCP Reno?",
    "options": [
      "Tahoe: '(10 MSS, 10 MSS)'; Reno: '(10 MSS, 1 MSS)'",
      "Tahoe: '(10 MSS, 1 MSS)'; Reno: '(10 MSS, 10 MSS)'",
      "Tahoe: '(1 MSS, 1 MSS)'; Reno: '(20 MSS, 10 MSS)'",
      "Both Tahoe and Reno reset to '(10 MSS, 1 MSS)' on triple duplicate ACKs."
    ],
    "correct": 1,
    "explanation": "Theo Slides 123 &amp; 127: Khi mất gói ở `cwnd = 20 MSS`, cả hai đều cập nhật ngưỡng <code>ssthresh = cwnd / 2 = 10 MSS</code>. Tuy nhiên với sự kiện <strong>3 Duplicate ACKs</strong>: <strong>TCP Tahoe</strong> không phân biệt với timeout nên đập thẳng `cwnd` về <strong>`1 MSS`</strong> (Slow Start); ngược lại <strong>TCP Reno</strong> dùng Fast Recovery nên chỉ cắt nửa cửa sổ về <strong>`cwnd = ssthresh = 10 MSS`</strong> rồi đi tiếp tuyến tính (AIMD)!"
  },
  {
    "id": "cn-q315",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slides 128–136",
    "question": "How does TCP BBR (Bottleneck Bandwidth and RTT) fundamentally differ from loss-based congestion control algorithms like TCP Reno and TCP CUBIC?",
    "options": [
      "Instead of driving buffers to overflow, BBR estimates bottleneck bandwidth and 'min_RTT' to regulate in-flight data around the Bandwidth-Delay Product ('keeping the pipe just full enough, but no fuller').",
      "BBR disables congestion control completely and blasts UDP datagrams at the sender's local NIC line rate.",
      "BBR intentionally fills bottleneck router buffers until packet loss occurs, then reduces 'cwnd' using a cubic polynomial.",
      "BBR requires every Internet router along the path to rewrite the TCP 'rwnd' field on every hop."
    ],
    "correct": 0,
    "explanation": "Theo Slides 133–136: Các thuật toán dựa trên mất gói (Reno, CUBIC) liên tục tăng tốc bơm đầy tràn bộ đệm của link cổ chai cho đến khi rớt gói mới giảm, gây trễ hàng đợi cao. <strong>TCP BBR</strong> đo tốc độ nhận thực tế qua ACK và <code>min_RTT</code> để giữ lượng dữ liệu bay xấp xỉ đúng <strong>Bandwidth-Delay Product</strong> — đạt thông lượng cực đại ngay tại điểm bắt đầu tạo hàng đợi mà không gây trễ thừa!"
  },
  {
    "id": "cn-q316",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 3 • Slide 137",
    "question": "How does Explicit Congestion Notification (ECN) signal incipient router congestion to a TCP sender without dropping packets?",
    "options": [
      "The congested router sends an ICMP Source Quench packet directly back to the TCP sender.",
      "The router sends an OpenFlow 'Packet-in' message directly to the client's web browser.",
      "The congested router modifies the TCP 'Seq' number to zero and drops the returning ACK.",
      "The congested router marks two bits in the IP datagram's ToS field; the destination host sees this mark and sets the 'ECE' (ECN-Echo) bit in its returning TCP ACK to tell the sender to halve 'cwnd'."
    ],
    "correct": 3,
    "explanation": "Theo Slide 137: Router không gửi tin trực tiếp về nguồn mà đánh dấu <strong>2 bits ECN trong trường ToS của IP header</strong> trên gói dữ liệu đang đi tới đích. Khi gói đến Host Đích, TCP bên nhận đọc dấu này và bật cờ <strong><code>ECE</code></strong> trong gói TCP ACK gửi về nguồn; TCP nguồn nhận được liền giảm cửa sổ nghẽn và bật cờ <code>CWR</code> xác nhận."
  },
  {
    "id": "cn-q317",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 3 • Slide 153",
    "question": "Ignoring slow start, a steady-state AIMD TCP connection experiences packet loss whenever its window reaches 'W = 64,000 bytes' over a path with constant 'RTT = 40 ms'. What is the connection's average TCP throughput?",
    "options": [
      "1.6 Mbps",
      "12.8 Mbps",
      "9.6 Mbps",
      "6.4 Mbps"
    ],
    "correct": 2,
    "explanation": "<strong>Áp dụng công thức thông lượng trung bình AIMD (Slide 153):</strong><br>1. Cửa sổ dao động tuyến tính giữa `W/2 = 32,000 bytes` và `W = 64,000 bytes` &rArr; Kích thước cửa sổ trung bình là <code>(3/4)W = 0.75 &times; 64,000 = 48,000 bytes</code>.<br>2. Đổi sang bits: <code>48,000 &times; 8 = 384,000 bits</code>.<br>3. Chia cho <code>RTT = 0.04 s</code>: <code>Throughput = 384,000 / 0.04 = 9,600,000 bps = 9.6 Mbps</code>! <em>(Bẫy: quên nhân 0.75 ra 12.8 Mbps; quên nhân 8 bit/byte ra 1.2 hoặc 1.6 Mbps).</em>"
  },
  {
    "id": "cn-q318",
    "chapter": "ch3",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 3 • Slides 138–140",
    "question": "An existing FTP transfer uses 1 TCP connection across a 100 Mbps bottleneck link. A newly launched Web browser opens 4 parallel TCP connections across that same bottleneck link (assuming identical RTTs). Roughly how much bandwidth will the Web browser capture in steady state?",
    "options": [
      "50 Mbps (fair 50-50 split per application)",
      "80 Mbps (4/5 of the link capacity)",
      "20 Mbps (1/5 of the link capacity)",
      "25 Mbps (1/4 of the link capacity)"
    ],
    "correct": 1,
    "explanation": "Theo Slide 140: Cơ chế công bằng của TCP chia đều băng thông trên <strong>TỪNG KẾT NỐI TCP (`R / K`)</strong> chứ không chia theo ứng dụng! Tổng cộng trên link cổ chai lúc này có <code>K = 1 + 4 = 5</code> kết nối TCP &rArr; mỗi kết nối nhận `100 / 5 = 20 Mbps`, nên trình duyệt mở 4 kết nối song song chiếm tới <strong><code>4 &times; 20 = 80 Mbps</code></strong> (80% đường truyền), chỉ chừa lại 20 Mbps cho FTP!"
  },
  // ==================== CH4 (16 Questions - CORE) ====================
  {
    "id": "cn-q401",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 5–6, 14",
    "question": "Which statement accurately distinguishes the Network Layer Data Plane from the Control Plane?",
    "options": [
      "The Data Plane is a local, per-router function implemented in hardware (nanosecond timescale) that forwards arriving datagrams from input to output ports, whereas the Control Plane is network-wide software logic (millisecond timescale) determining end-to-end routes.",
      "The Data Plane runs network-wide Dijkstra/BGP software in milliseconds, whereas the Control Plane performs per-router hardware forwarding in nanoseconds.",
      "Both the Data Plane and Control Plane reside exclusively inside end-user web browsers.",
      "The Data Plane guarantees zero packet loss and constant latency, while the Control Plane encrypts TCP payloads."
    ],
    "correct": 0,
    "explanation": "Theo Slides 6 &amp; 14: <strong>Data Plane (Forwarding)</strong> là chức năng cục bộ của từng router, thực thi bằng phần cứng ở tốc độ <strong>nanoseconds</strong>. <strong>Control Plane (Routing / SDN)</strong> là logic toàn mạng tính toán bảng định tuyến, thực thi bằng phần mềm ở thang <strong>milliseconds</strong>."
  },
  {
    "id": "cn-q402",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slides 18–22",
    "question": "A router's TCAM forwarding table contains four prefix entries:\n• Entry 0: '11001000 00010111 00010* ****' → Interface 0\n• Entry 1: '11001000 00010111 00011000 ****' → Interface 1\n• Entry 2: '11001000 00010111 00011* ********' → Interface 2\n• Entry 3: 'otherwise' → Interface 3\nTo which output link interfaces are packets with destination IPs (A) '11001000 00010111 00011000 10101010' and (B) '11001000 00010111 00011110 00000001' forwarded?",
    "options": [
      "(A) → Interface 2; (B) → Interface 2",
      "(A) → Interface 1; (B) → Interface 3",
      "(A) → Interface 0; (B) → Interface 1",
      "(A) → Interface 1; (B) → Interface 2"
    ],
    "correct": 3,
    "explanation": "<strong>Bài tập chuẩn Slide 18–21 về Longest Prefix Matching (LPM):</strong><br>- Với địa chỉ <strong>(A)</strong> (`...00011000 10101010`): Khớp với cả Entry 1 (24 bits đầu `...00011000`) lẫn Entry 2 (21 bits đầu `...00011`). Theo quy tắc khớp tiền tố DÀI NHẤT (24 &gt; 21), router chọn <strong>Interface 1</strong>!<br>- Với địa chỉ <strong>(B)</strong> (`...00011110 00000001`): Byte thứ 3 là `00011110` nên KHÔNG khớp Entry 1 (`00011000`), nhưng khớp 21 bits đầu của Entry 2 (`00011***`) &rArr; chọn <strong>Interface 2</strong>!"
  },
  {
    "id": "cn-q403",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 24–29",
    "question": "Among the three router switching fabric architectures, which one permits multiple packets to be forwarded in parallel simultaneously (provided they target different output ports), and what causes Head-of-the-Line (HOL) blocking at input ports?",
    "options": [
      "Switching via Memory; HOL blocking occurs when the CPU cache misses an ARP entry.",
      "Switching via a shared Bus; HOL blocking occurs only when an output link cable is unplugged.",
      "Switching via an Interconnection Network (Crossbar); HOL blocking occurs when a packet at the front of an input queue waits for a busy output port, blocking packets behind it destined for idle output ports.",
      "Switching via Memory; HOL blocking occurs when IPv6 packets exceed 40 bytes."
    ],
    "correct": 2,
    "explanation": "Theo Slides 27 &amp; 29: Chuyển mạch qua mạng liên kết chéo (<strong>Crossbar / Interconnection network</strong>) cho phép truyền song song nhiều gói cùng lúc tới các cổng xuất khác nhau. Tuy nhiên, nếu 2 gói đầu hàng ở 2 cổng vào cùng muốn ra 1 cổng xuất, gói thua phải chờ và làm <strong>chặn đứng gói nằm ngay sau nó</strong> dù cổng xuất của gói sau đang rảnh — đó là <strong>Input Port HOL Blocking</strong>!"
  },
  {
    "id": "cn-q404",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slide 37",
    "question": "A router output link of capacity R = 100 Mbps uses Weighted Fair Queuing (WFQ) across three active traffic classes with weights w1 = 5, w2 = 3, and w3 = 2. If all three queues are continuously backlogged with packets, what minimum bandwidth is guaranteed to Class 2?",
    "options": [
      "33.3 Mbps",
      "30 Mbps",
      "50 Mbps",
      "20 Mbps"
    ],
    "correct": 1,
    "explanation": "<strong>Công thức WFQ (Slide 37):</strong><br>Tổng trọng số các hàng đợi đang có gói = <code>w<sub>1</sub> + w<sub>2</sub> + w<sub>3</sub> = 5 + 3 + 2 = 10</code>.<br>Phần băng thông đảm bảo cho Class 2 = <code>R &times; (w<sub>2</sub> / &sum;w<sub>j</sub>) = 100 Mbps &times; (3 / 10) = 30 Mbps</code>!"
  },
  {
    "id": "cn-q405",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slide 32",
    "question": "According to the modern buffer sizing recommendation in Slide 32 for a core router link of capacity C = 10 Gbps carrying N = 100 independent TCP flows with an average RTT = 200 ms, roughly how much buffer memory should be provisioned (and why avoid excessive buffering)?",
    "options": [
      "200 Mbits (using 'RTT * C / sqrt(N)'); excessive buffering ('bufferbloat') causes long queueing delays and sluggish TCP congestion response.",
      "2.0 Gbits; larger buffers always strictly improve real-time VoIP latency.",
      "20 Gbits (using 'RTT * C * sqrt(N)'); smaller buffers break Longest Prefix Matching.",
      "10 Kbits; core routers never buffer more than a single Ethernet frame."
    ],
    "correct": 0,
    "explanation": "<strong>Tính nhanh theo Slide 32:</strong><br>- Quy tắc cổ điển RFC 3439: `RTT * C = 0.2 s * 10 Gbps = 2 Gbits`.<br>- Quy tắc hiện đại khi có `N` luồng TCP độc lập: <strong><code>B = (RTT &times; C) / &radic;N = 2 Gbits / &radic;100 = 2000 Mbits / 10 = 200 Mbits</code></strong>. Để buffer quá lớn sẽ gây hiện tượng <em>bufferbloat</em> làm RTT phình to, hại ứng dụng thời gian thực."
  },
  {
    "id": "cn-q406",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Hard",
    "slideRef": "Chapter 4 • Slides 100–101",
    "question": "An IPv4 datagram of total length '4,000 bytes' (20-byte IPv4 header + 3,980 bytes payload) enters a link with 'MTU = 1,500 bytes' (Slide 101). Into how many fragments is it split, and what are '(Total Length, fragflag, Fragment Offset)' of the 3rd (final) fragment?",
    "options": [
      "3 fragments; '(Length = 1020, fragflag = 0, Offset = 370)'",
      "3 fragments; '(Length = 1040, fragflag = 0, Offset = 370)'",
      "3 fragments; '(Length = 1040, fragflag = 1, Offset = 2960)'",
      "3 fragments; '(Length = 1000, fragflag = 0, Offset = 375)'"
    ],
    "correct": 1,
    "explanation": "<strong>Bài toán kinh điển Slide 101 (cực hay thi!):</strong><br>1. Dữ liệu gốc = `4000 - 20 = 3980 bytes`. Dữ liệu tối đa mỗi mảnh = `1500 - 20 = 1480 bytes` (chia hết cho 8: `1480 / 8 = 185`).<br>2. <strong>Mảnh 1:</strong> `1480B data` (bytes `0..1479`) &rArr; `Length = 1500, fragflag = 1, Offset = 0/8 = 0`.<br>3. <strong>Mảnh 2:</strong> `1480B data` (bytes `1480..2959`) &rArr; `Length = 1500, fragflag = 1, Offset = 1480/8 = 185`.<br>4. <strong>Mảnh 3 (cuối):</strong> Dữ liệu còn lại = `3980 - 2960 = 1020B data` (bytes `2960..3979`).<br>- Phải cộng thêm `20B` IPv4 header riêng cho mảnh 3 &rArr; <strong>`Length = 1020 + 20 = 1040 bytes`</strong>! (Bẫy A quên cộng 20B!).<br>- Là mảnh cuối cùng nên <strong>`fragflag = 0`</strong>.<br>- Byte bắt đầu là `2960` chia cho 8 &rArr; <strong>`Offset = 2960 / 8 = 370`</strong>! (Bẫy C quên chia 8!)."
  },
  {
    "id": "cn-q407",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Hard",
    "slideRef": "Chapter 4 • Slides 100–101",
    "question": "An IPv4 datagram of total length '1,200 bytes' (20-byte header) traverses a link whose 'MTU = 520 bytes'. What are the '(Total Length, Fragment Offset)' of the 1st fragment and 2nd fragment?",
    "options": [
      "1st: '(520, 0)'; 2nd: '(520, 62.5)'",
      "1st: '(520, 0)'; 2nd: '(520, 65)'",
      "1st: '(516, 0)'; 2nd: '(516, 62)'",
      "1st: '(512, 0)'; 2nd: '(512, 64)'"
    ],
    "correct": 2,
    "explanation": "<strong>Bẫy đề đóng phân loại điểm 9–10 (khi `MTU - 20` KHÔNG chia hết cho 8!):</strong><br>1. `MTU - 20 = 520 - 20 = 500 bytes`. Vì `500 / 8 = 62.5` (KHÔNG nguyên, mà trường Offset 13-bit bắt buộc là số nguyên nhân 8!), nên payload mỗi mảnh đầu phải làm tròn xuống bội số lớn nhất của 8 không vượt quá 500:<br>&rArr; <code>Data<sub>max</sub> = &lfloor;500 / 8&rfloor; &times; 8 = 62 &times; 8 = 496 bytes</code>!<br>2. <strong>Mảnh 1:</strong> `Data = 496B` (bytes `0..495`) &rArr; <code>Total Length = 496 + 20 = 516 bytes</code>, <code>Offset = 0</code>.<br>3. <strong>Mảnh 2:</strong> `Data = 496B` (bytes `496..991`) &rArr; <code>Total Length = 496 + 20 = 516 bytes</code>, <code>Offset = 496 / 8 = 62</code>!"
  },
  {
    "id": "cn-q408",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slides 47–49",
    "question": "Three routers (R1, R2, R3) are interconnected in a triangle via three point-to-point links (R1–R2, R2–R3, R3–R1). Additionally, each router has one Ethernet LAN interface connected to a local switch serving 20 desktop PCs. According to the 'island recipe' (Slide 48–49), how many IP subnets exist in this topology?",
    "options": [
      "3 subnets",
      "6 subnets",
      "9 subnets",
      "63 subnets"
    ],
    "correct": 1,
    "explanation": "Theo đúng Slide 48–49: Khi tháo rời mọi chân interface ra khỏi các hosts và routers (Switch tầng 2 vẫn giữ nguyên nối dây LAN), ta thu được: <strong>3 ốc đảo mạng LAN</strong> gắn với 3 switches + <strong>3 ốc đảo liên kết điểm-điểm</strong> nối trực tiếp giữa 3 cặp routers (`R1-R2`, `R2-R3`, `R3-R1`) &rArr; Tổng cộng có chính xác <strong><code>3 + 3 = 6 Subnets</code></strong>!"
  },
  {
    "id": "cn-q409",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slide 50",
    "question": "Given the CIDR subnet block '200.23.16.0/23', how many total IPv4 addresses and usable host addresses does it contain, and what is its broadcast address?",
    "options": [
      "256 total, 254 usable hosts; broadcast '200.23.16.255'",
      "512 total, 510 usable hosts; broadcast '200.23.17.255'",
      "1024 total, 1022 usable hosts; broadcast '200.23.19.255'",
      "512 total, 510 usable hosts; broadcast '200.23.16.255'"
    ],
    "correct": 1,
    "explanation": "<strong>Mẹo tính CIDR `/23` trong 10 giây (Slide 50):</strong><br>1. Số bit dành cho Host = `32 - 23 = 9 bits` &rArr; Tổng số IP = `2^9 = 512` địa chỉ; Số IP gán được cho Host = `512 - 2 = 510 hosts`.<br>2. Một khối `/23` gộp đúng <strong>2 mạng `/24` liên tiếp</strong> bắt đầu từ số chẵn `16`: đó là `200.23.16.0..255` và `200.23.17.0..255`.<br>3. Vậy địa chỉ mạng là `200.23.16.0` và địa chỉ <strong>Broadcast</strong> (toàn bit 1 ở 9 bit cuối) là <strong>`200.23.17.255`</strong>! (Bẫy D chọn nhầm `.16.255` — đó chỉ là IP hợp lệ thứ 256 nằm giữa khối `/23`!)."
  },
  {
    "id": "cn-q410",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slides 58–61",
    "question": "'Fly-By-Night-ISP' owns '200.23.16.0/20' (subdivided into 8 blocks '/23' for Organizations 0..7) and advertises only the aggregated prefix '200.23.16.0/20'. Later, Organization 1 ('200.23.18.0/23') switches to 'ISPs-R-Us' ('199.31.0.0/16'), which now advertises both '199.31.0.0/16' and '200.23.18.0/23'. How do external Internet routers handle a packet destined to '200.23.18.45'?",
    "options": [
      "They drop the packet due to conflicting overlapping BGP prefix advertisements.",
      "They send it to 'Fly-By-Night-ISP' because '/20' covers a larger address block than '/23'.",
      "Organization 1 is forced to renumber all its internal hosts into '199.31.x.x'.",
      "They route it accurately to 'ISPs-R-Us' because '200.23.18.0/23' is a longer (23-bit > 20-bit) prefix match than '200.23.16.0/20'."
    ],
    "correct": 3,
    "explanation": "Theo Slides 60–61: Địa chỉ `200.23.18.45` khớp với cả `200.23.16.0/20` (20 bits) của ISP cũ lẫn `200.23.18.0/23` (23 bits) của ISP mới. Nhờ quy tắc <strong>Longest Prefix Matching</strong>, mọi router trên Internet đều chọn tiền tố dài hơn (`/23 > /20`) và chuyển gói chính xác về `ISPs-R-Us` mà khách hàng không cần đổi lại IP!"
  },
  {
    "id": "cn-q411",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 52–55",
    "question": "When a newly booted host sends a 'DHCP Discover' message, what are the IP source/destination addresses and UDP ports used, and what vital info besides its own IP can DHCP provide?",
    "options": [
      "'Src: 127.0.0.1:67 → Dst: 255.255.255.255:68' over TCP; provides MAC address and BGP AS-PATH.",
      "'Src: 192.168.1.1:53 → Dst: 0.0.0.0:80' over UDP; provides only the host's 32-bit IP address.",
      "'Src: 0.0.0.0:68 → Dst: 255.255.255.255:67' over UDP; also provides subnet mask, first-hop router (default gateway) IP, and local DNS server name/IP.",
      "'Src: 0.0.0.0:67 → Dst: 224.0.0.1:68' over ICMP; provides the router's 48-bit MAC address directly without ARP."
    ],
    "correct": 2,
    "explanation": "Theo Slides 54–55: Máy mới khởi động chưa có IP nên đặt <code>Src IP = 0.0.0.0</code>, cổng nguồn DHCP Client = <code>68</code>, phát quảng bá tới <code>Dst IP = 255.255.255.255</code>, cổng đích DHCP Server = <code>67</code> qua <strong>UDP</strong>. Ngoài IP cấp phát, DHCP còn trả về <strong>Subnet Mask, IP của First-hop Router (Default Gateway), và IP của Local DNS Server</strong> (lưu ý: DHCP trả IP của Gateway chứ KHÔNG trả MAC của Gateway — máy vẫn phải chạy ARP sau đó!)."
  },
  {
    "id": "cn-q412",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slides 64–68",
    "question": "Inside a home LAN '10.0.0.0/24' behind a NAT router with WAN IP '138.76.29.7', Host '10.0.0.1' sends an HTTP request from source port '3345' to Web server '128.119.40.186:80'. The NAT router maps this flow to WAN port '5001'. When the Web server sends its HTTP reply back to the NAT router, what '(Source IP:Port → Dest IP:Port)' does the packet carry BEFORE and AFTER crossing the NAT router?",
    "options": [
      "Before NAT: '128.119.40.186:80 → 10.0.0.1:3345'; After NAT: '138.76.29.7:5001 → 10.0.0.1:3345'",
      "Before NAT: '128.119.40.186:80 → 138.76.29.7:5001'; After NAT: '128.119.40.186:80 → 10.0.0.1:3345'",
      "Before NAT: '128.119.40.186:80 → 138.76.29.7:3345'; After NAT: '138.76.29.7:80 → 10.0.0.1:5001'",
      "Before NAT: '138.76.29.7:5001 → 128.119.40.186:80'; After NAT: '10.0.0.1:3345 → 128.119.40.186:80'"
    ],
    "correct": 1,
    "explanation": "Theo đúng hình minh họa Slide 67: Web Server ngoài Internet hoàn toàn không biết sự tồn tại của IP nội bộ `10.0.0.1` nên gói phản hồi từ Server về tới cổng WAN của NAT có <code>Src = 128.119.40.186:80 &rarr; Dst = 138.76.29.7:5001</code>. Khi đi xuyên qua NAT vào mạng LAN, NAT tra bảng dịch và đổi lại <strong>địa chỉ ĐÍCH</strong> thành <code>Dst = 10.0.0.1:3345</code> (giữ nguyên `Src = 128.119.40.186:80`)!"
  },
  {
    "id": "cn-q413",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 65, 68",
    "question": "Which of the following IP addresses belongs to one of the three RFC 1918 private IPv4 address blocks used behind NAT routers?",
    "options": [
      "'172.20.14.9'",
      "'172.32.10.5'",
      "'192.169.1.10'",
      "'11.0.0.1'"
    ],
    "correct": 0,
    "explanation": "<strong>3 dải Private IPv4 bắt buộc phải thuộc chính xác từng con số (Slide 65):</strong><br>1. <code>10.0.0.0/8</code> (`10.0.0.0` &rarr; `10.255.255.255`) &rArr; loại `11.0.0.1`.<br>2. <code>172.16.0.0/12</code> (`172.16.0.0` &rarr; <strong>`172.31.255.255`</strong>) &rArr; <strong>`172.20.14.9` nằm gọn trong dải `[16..31]` nên ĐÚNG!</strong> (Còn `172.32.10.5` đã vượt sang `32` nên là Public IP — bẫy rất hay ra!).<br>3. <code>192.168.0.0/16</code> (`192.168.0.0` &rarr; `192.168.255.255`) &rArr; loại `192.169.1.10`."
  },
  {
    "id": "cn-q414",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 69–74",
    "question": "Compared to IPv4, which three features were deliberately REMOVED from the fixed 40-byte IPv6 base header to accelerate router processing, and how do two IPv6 islands communicate across legacy IPv4 routers?",
    "options": [
      "TTL/Hop Limit, Source Address, and Flow Label were removed; IPv4 routers translate IPv6 to MAC frames.",
      "Upper-layer protocol and Version fields were removed; IPv6 requires replacing all fibers simultaneously on a 'flag day'.",
      "Destination IP, Priority, and Payload Length were removed; routers dual-cast packets over UDP port 6.",
      "Header Checksum, router-level Fragmentation/Reassembly, and in-header variable Options were removed; IPv6 datagrams are encapsulated inside IPv4 datagrams via Tunneling."
    ],
    "correct": 3,
    "explanation": "Theo Slides 70–74: IPv6 dùng header cố định <strong>40 bytes</strong> (địa chỉ 128-bit) và bỏ hẳn 3 thứ gây chậm router của IPv4: (1) <strong>Không có Header Checksum</strong>, (2) <strong>Cấm phân mảnh tại router trung gian</strong>, (3) Bỏ Options biến thiên khỏi header chính (đưa vào `Next Header`). Khi đi qua vùng mạng IPv4, router biên dùng kỹ thuật <strong>Tunneling</strong> đóng gói toàn bộ gói IPv6 làm payload bên trong gói IPv4."
  },
  {
    "id": "cn-q415",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 4 • Slides 79–84",
    "question": "In OpenFlow Generalized Forwarding ('Match + Action'), across which protocol layers can a switch flow table match packet header fields, and which unified behaviors can Match+Action emulate?",
    "options": [
      "Only Layer 3 IP destination prefixes; it can only emulate traditional IP routers.",
      "Exclusively Application-layer HTTP URLs and SQL queries; it replaces Web caches and DNS servers.",
      "Link, Network, and Transport layer header fields (NOT Application-layer payload); it unifies Router, Layer-2 Switch, Firewall, and NAT behaviors.",
      "Physical-layer QAM constellation phases and TLS private keys."
    ],
    "correct": 2,
    "explanation": "Theo Slides 81 &amp; 84: Một dòng luật trong bảng luồng OpenFlow có thể khớp (Match) trên các trường header của <strong>cả 3 tầng: Link (Src/Dst MAC, VLAN, EthType), Network (Src/Dst IP, Proto, ToS) và Transport (TCP/UDP Src/Dst Port)</strong> — nhưng KHÔNG đọc sâu vào nội dung tầng Application. Mô hình Match+Action hợp nhất cả 4 thiết bị: Router, Switch, Firewall và NAT!"
  },
  {
    "id": "cn-q416",
    "chapter": "ch4",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 4 • Slides 92–96",
    "question": "In Internet architecture, what is meant by the 'thin waist' of the IP Hourglass and the 'End-to-End Argument' (RFC 1958)?",
    "options": [
      "TCP is the single thin waist protocol, and all encryption/reliability must be performed hop-by-hop inside core ISP switches.",
      "IP is the single universal network-layer protocol ('thin waist') connecting diverse upper protocols over diverse physical links, while complex intelligence (like reliable delivery) belongs at the network endpoints rather than hidden inside the core.",
      "Ethernet 802.3 is the thin waist, and middleboxes like NAT strictly enforce the pure end-to-end principle without modifying headers.",
      "DNS is the thin waist, and routers must reassemble and inspect application files at every hop."
    ],
    "correct": 1,
    "explanation": "Theo Slides 92–96: <em>\"The goal is connectivity, the tool is the Internet Protocol (eo đồng hồ cát duy nhất ở tầng 3), and the intelligence is end to end rather than hidden in the network.\"</em> Các tính năng phức tạp như truyền tin cậy chỉ có thể thực thi trọn vẹn và chính xác tại các thiết bị đầu cuối (network edge)."
  },
  // ==================== CH5 (15 Questions - CORE) ====================
  {
    "id": "cn-q501",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 13–26",
    "question": "Consider Dijkstra's Link-State algorithm starting from source node 'u' on a graph with direct link costs: 'c(u,x)=1', 'c(u,v)=2', 'c(u,w)=5', 'c(x,v)=2', 'c(x,y)=1', 'c(x,w)=3', 'c(y,w)=1', 'c(y,z)=2'. After Initialization (Step 0: 'N'={u}') and Step 1 (adding 'x' to 'N'), what are '(D(v), D(w), D(y))' at the end of Step 1?",
    "options": [
      "'D(v)=3, D(w)=5, D(y)=1'",
      "'D(v)=2, D(w)=4, D(y)=2'",
      "'D(v)=2, D(w)=5, D(y)=∞'",
      "'D(v)=3, D(w)=4, D(y)=2'"
    ],
    "correct": 1,
    "explanation": "<strong>Chạy tay 2 bước đầu đồ thị kinh điển Slide 15–19:</strong><br>- <strong>Step 0 (`N'={u}`):</strong> `D(x)=1,u`; `D(v)=2,u`; `D(w)=5,u`; `D(y)=∞`; `D(z)=∞`.<br>- <strong>Step 1:</strong> Đỉnh ngoài `N'` nhỏ nhất là `x` (`D(x)=1`) &rArr; Đưa `x` vào `N'={u,x}` và cập nhật các láng giềng của `x` chưa thuộc `N'`:<br>&nbsp;&nbsp;• `D(v) = min(2, D(x)+c(x,v)) = min(2, 1+2) = 2` (giữ nguyên đường trực tiếp `2,u` — bẫy D cộng nhầm thành 3!).<br>&nbsp;&nbsp;• `D(w) = min(5, D(x)+c(x,w)) = min(5, 1+3) = 4` (cập nhật thành `4,x`!).<br>&nbsp;&nbsp;• `D(y) = min(∞, D(x)+c(x,y)) = min(∞, 1+1) = 2` (cập nhật thành `2,x`!).<br>&rArr; Kết thúc Step 1: <strong>`D(v)=2, D(w)=4, D(y)=2`</strong>!"
  },
  {
    "id": "cn-q502",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 26–27",
    "question": "Continuing on the exact Slide 26–27 network from source 'u', suppose Dijkstra finishes with shortest-path predecessors: 'p(v)=u', 'p(x)=u', 'p(y)=x', 'p(w)=y', and 'p(z)=y'. In router 'u's local forwarding table, which outgoing link from 'u' is used to forward packets destined to 'w' and 'z'?",
    "options": [
      "Outgoing link '(u, y)'",
      "Outgoing link '(u, w)'",
      "Outgoing link '(y, z)'",
      "Outgoing link '(u, x)'"
    ],
    "correct": 3,
    "explanation": "<strong>Bẫy đọc bảng Forwarding Table từ cây đường đi ngắn nhất (Slide 27):</strong><br>Truy ngược chuỗi nút cha `p(.)` từ đích `z` (hoặc `w`) về gốc `u`:<br><code>z &larr; y &larr; x &larr; u</code> &rArr; Đường đi đầy đủ từ `u` tới `z` là <strong>`u -> x -> y -> z`</strong> (và tới `w` là `u -> x -> y -> w`).<br>Do đó, bước nhảy đầu tiên (next-hop outgoing link) xuất phát trực tiếp từ `u` cho cả `x, y, w, z` đều là liên kết <strong><code>(u, x)</code></strong>! (`u` thậm chí không có dây nối trực tiếp tới `y`!)."
  },
  {
    "id": "cn-q503",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 29–30",
    "question": "For a network of 'n' routers, what is the worst-case computational complexity of a straightforward (unheaped) implementation of Dijkstra's algorithm, and when can Link-State routing suffer from route oscillations?",
    "options": [
      "'O(n)' comparisons; oscillations occur whenever link costs are static integers.",
      "'O(2^n)' comparisons; oscillations occur only when Poisoned Reverse is enabled.",
      "'O(n^2)' comparisons ('n(n+1)/2'); oscillations can occur when link costs depend dynamically on carried traffic volume.",
      "'O(log n)' comparisons; Link-State is mathematically immune to route oscillations."
    ],
    "correct": 2,
    "explanation": "Theo Slides 29–30: Cài đặt cơ bản của Dijkstra kiểm tra các đỉnh chưa thuộc `N'` qua `n` vòng lặp tốn `n(n+1)/2 = O(n^2)` phép so sánh (dùng priority queue/heap giảm còn `O(n log n)`). Nếu chi phí liên kết phụ thuộc vào lượng lưu lượng đi qua (congestion/traffic-dependent metrics), các router có thể đồng loạt đảo hướng lưu lượng qua lại gây <strong>dao động định tuyến (oscillations)</strong>."
  },
  {
    "id": "cn-q504",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 32–33",
    "question": "Router 'u' has three direct neighbors 'v, x, w' with direct link costs 'c(u,v) = 2', 'c(u,x) = 1', and 'c(u,w) = 5' (Slide 33). 'u' receives distance vectors from its neighbors reporting their estimated costs to destination 'z': 'Dv(z) = 5', 'Dx(z) = 3', and 'Dw(z) = 3'. Using the Bellman-Ford equation, what is 'Du(z)' and which neighbor is 'u's next hop to 'z'?",
    "options": [
      "'Du(z) = 3' via neighbor 'x'",
      "'Du(z) = 4' via neighbor 'x'",
      "'Du(z) = 7' via neighbor 'v'",
      "'Du(z) = 8' via neighbor 'w'"
    ],
    "correct": 1,
    "explanation": "<strong>Áp dụng trực tiếp phương trình Bellman-Ford (Slide 33):</strong><br><code>D<sub>u</sub>(z) = min { c(u,v) + D<sub>v</sub>(z), &nbsp;c(u,x) + D<sub>x</sub>(z), &nbsp;c(u,w) + D<sub>w</sub>(z) }</code><br><code>= min { 2 + 5, &nbsp;1 + 3, &nbsp;5 + 3 } = min { 7, 4, 8 } = 4</code>.<br>Đạt cực tiểu tại nhánh đi qua láng giềng <strong>`x`</strong> nên chi phí mới là <code>4</code> và next-hop là <strong>`x`</strong>!"
  },
  {
    "id": "cn-q505",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 50–52",
    "question": "In the classic 3-node network ('x—y—z' triangle with 'c(y,x)=4', 'c(y,z)=1', 'c(z,x)=50', Slide 51), initially 'Dy(x)=4' and 'Dz(x)=5' (via 'y'). Suddenly link 'c(y,x)' degrades from '4' to '60'. Without Poisoned Reverse, what happens on 'y's very first recomputation, and what is this phenomenon called?",
    "options": [
      "'y' sees 'z' still advertising 'Dz(x) = 5', so 'y' mistakenly sets 'Dy(x) = min(60, 1 + 5) = 6' via 'z', creating a routing loop that increments '6, 7, 8...' up to '51' ('bad news travels slow' / Count-to-Infinity).",
      "'y' immediately sets 'Dy(x) = 51' via 'z' in one step ('good news travels fast').",
      "'y' floods a Link-State LSA packet to reset 'z's table to infinity immediately.",
      "Both 'y' and 'z' drop all routing tables and switch to BGP port 179."
    ],
    "correct": 0,
    "explanation": "Theo Slide 51: Vì trong DV `y` không biết rằng con đường `Dz(x) = 5` mà `z` quảng bá thực chất lại đi xuyên qua chính `y`! Nên khi link `c(y,x)` vọt lên `60`, `y` ngây thơ tính `Dy(x) = min(60, c(y,z) + Dz(x)) = min(60, 1 + 5) = 6` (đi qua `z`)! Sau đó `z` lại tính `1 + 6 = 7` (đi qua `y`)... Cứ thế bóng bàn qua lại tăng từng nấc 1 cho tới 50–51 — chính là <strong>Count-to-Infinity Problem</strong>!"
  },
  {
    "id": "cn-q506",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 52, 58–60",
    "question": "Which statement correctly describes OSPF (Open Shortest Path First) and its robustness advantage as a Link-State protocol?",
    "options": [
      "OSPF is a Distance-Vector protocol encapsulated inside UDP port 520, exchanging vectors every 30 seconds.",
      "In OSPF, a single malfunctioning router advertising a wrong link cost corrupts every router's calculation for all destinations equally, making it less robust than DV.",
      "OSPF is a Path-Vector inter-AS protocol running over TCP port 179 between rival Tier-1 ISPs.",
      "OSPF is a Link-State protocol using Dijkstra's algorithm whose messages are carried DIRECTLY inside IP datagrams (not UDP/TCP), supporting authentication and two-level Backbone/Area hierarchy."
    ],
    "correct": 3,
    "explanation": "Theo Slides 52 &amp; 58–60: <strong>OSPF</strong> là giao thức Intra-AS dùng <strong>Link-State + Dijkstra</strong>, đóng gói bản tin <strong>trực tiếp vào IP datagram</strong> (không dùng TCP hay UDP!), có xác thực bảo mật và phân cấp 2 mức (Backbone + Local Areas). Giao thức LS bền vững (robust) hơn DV vì mỗi nút tự tính bảng riêng chứ không truyền tiếp bảng đường đi đã tính sai."
  },
  {
    "id": "cn-q507",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 63–67",
    "question": "How do BGP peers exchange routing messages, what routing paradigm does BGP use to prevent inter-AS loops, and what is the role of eBGP vs. iBGP?",
    "options": [
      "Over UDP port 53 using Distance-Vector; eBGP routes inside an AS while iBGP connects different ISPs.",
      "Directly over Ethernet frames using Link-State flooding; eBGP and iBGP both run Dijkstra across the entire global Internet.",
      "Over semi-permanent TCP connections (port 179) as a Path-Vector protocol carrying 'AS-PATH' and 'NEXT-HOP'; eBGP obtains reachability from neighboring ASes while iBGP propagates it to all internal routers within the AS.",
      "Over ICMP Echo messages; BGP ignores policy and always selects the path with minimum propagation delay."
    ],
    "correct": 2,
    "explanation": "Theo Slides 63–67: <strong>BGP</strong> mở phiên kết nối bán cố định qua <strong>TCP (cổng 179)</strong> và là giao thức <strong>Path-Vector</strong> (quảng bá danh sách đầy đủ `AS-PATH` nên phát hiện và chặn vòng lặp AS ngay lập tức). <strong>eBGP</strong> chạy giữa các AS láng giềng, còn <strong>iBGP</strong> phổ biến thông tin đường đi ra ngoài đó cho toàn bộ các router nội bộ trong AS."
  },
  {
    "id": "cn-q508",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Hard",
    "slideRef": "Chapter 5 • Slides 72, 75",
    "question": "Router '2d' inside 'AS2' learns via iBGP about two valid BGP routes to external prefix 'X' that have the same 'LocalPref' and the same 'AS-PATH' length:\n• Route 1 exits via gateway '2a' ('NEXT-HOP = 2a'), with OSPF intra-AS cost from '2d' to '2a' equal to '201'.\n• Route 2 exits via gateway '2c' ('NEXT-HOP = 2c'), with OSPF intra-AS cost from '2d' to '2c' equal to '263' (even though '2c's external fiber to 'X' has lower latency).\nWhich gateway does '2d' choose, and what is this rule called?",
    "options": [
      "Gateway '2c', using End-to-End Global Latency Optimization.",
      "Gateway '2a', using Hot-Potato Routing (choosing the 'NEXT-HOP' with the smallest intra-domain cost '201 < 263' without worrying about inter-domain cost).",
      "Router '2d' splits packets 50-50 across '2a' and '2c' by default.",
      "Gateway '2c', because BGP always prefers higher OSPF link weights."
    ],
    "correct": 1,
    "explanation": "<strong>Tình huống nguyên bản trên Slide 72 &amp; 75:</strong><br>Thứ tự chọn tuyến BGP: (1) Highest `LocalPref` &rarr; (2) Shortest `AS-PATH` &rarr; (3) <strong>Closest `NEXT-HOP` router (Hot-Potato Routing)</strong>.<br>Vì hai đường có cùng `LocalPref` và cùng độ dài `AS-PATH`, router `2d` áp dụng <strong>Hot-Potato Routing</strong>: tra bảng OSPF nội bộ thấy đường ra cổng `2a` tốn `201` rẻ hơn ra cổng `2c` (`263`), nên chọn ngay <strong>`2a`</strong> để đẩy \"củ khoai nóng\" ra khỏi mạng `AS2` với chi phí nội bộ thấp nhất!"
  },
  {
    "id": "cn-q509",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 73–76",
    "question": "Provider ISP 'B' peers with both Provider 'A' and Provider 'C'. Customer network 'w' is a paying customer of 'A' ('A' advertises path 'Aw' to 'B' and 'C'). Why does ISP 'B' deliberately choose NOT to advertise the path 'BAw' to ISP 'C', and what principle does this illustrate?",
    "options": [
      "Because none of 'C', 'A', or 'w' are 'B's paying customers—if 'B' advertised 'BAw' to 'C', 'B' would carry transit traffic 'CBAw' for free! This illustrates that Policy dominates over Performance in Inter-AS routing.",
      "Because BGP prohibits 'AS-PATH' lengths greater than 2 hops.",
      "Because 'B's routers cannot run eBGP and iBGP at the same time.",
      "Because OSPF link weights forbid routing between two provider networks."
    ],
    "correct": 0,
    "explanation": "Theo Slides 73 &amp; 76: Quy tắc kinh doanh thực tế của các ISP là chỉ chở lưu lượng có đầu đi hoặc đầu đến là khách hàng trả tiền cho mình (không làm trạm trung chuyển quá cảnh miễn phí cho hai ISP ngang hàng khác). Bằng cách không quảng bá `BAw` sang `C`, `B` buộc `C` phải tự đi đường khác tới `w` — chứng minh trong <strong>Inter-AS routing, Chính sách (Policy) là yếu tố chi phối tối cao</strong>!"
  },
  {
    "id": "cn-q510",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 83–85",
    "question": "Why is flexible Traffic Engineering (such as splitting 'u'-to-'z' traffic across two disjoint paths, or routing 'blue' vs. 'red' flows from 'w' to 'z' differently) difficult or impossible with traditional per-router Link-State/Distance-Vector routing, yet straightforward with SDN?",
    "options": [
      "Traditional routers lack output buffers, whereas SDN switches store terabytes of video cache.",
      "Traditional OSPF forbids changing link weights after a router is manufactured.",
      "SDN eliminates all physical links and transmits packets via satellite broadcast.",
      "Traditional routing forwards purely on destination IP along a single least-cost tree where link weights are the only clumsy 'control knobs', whereas SDN uses a logically centralized controller to install generalized multi-field Match+Action flow rules."
    ],
    "correct": 3,
    "explanation": "Theo Slides 83–86: Định tuyến truyền thống chỉ chuyển tiếp dựa trên <strong>địa chỉ IP đích</strong> theo cây đường đi ngắn nhất, với công cụ điều chỉnh duy nhất là đổi trọng số link (ảnh hưởng dây chuyền toàn mạng và không thể phân biệt 2 luồng khác nguồn cùng tới 1 đích tại cùng 1 nút). <strong>SDN</strong> tách Control Plane lên Controller và nạp bảng luồng <em>Generalized Forwarding (Match+Action)</em> nên lập trình được mọi đường đi tùy ý!"
  },
  {
    "id": "cn-q511",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 88–90, 96",
    "question": "In the 3-layer SDN architecture, how is the SDN Controller implemented for scalability/fault-tolerance, and which APIs sit above and below it?",
    "options": [
      "As a single monolithic desktop PC; Southbound REST API above to apps, and Northbound OpenFlow API below to switches.",
      "Embedded separately inside each NIC; Eastbound API to browsers and Westbound API to DNS.",
      "Logically centralized but physically implemented as a distributed system; Northbound API (e.g., REST/Intent) connects UP to network-control applications, while Southbound API (e.g., OpenFlow, NETCONF) connects DOWN to data-plane switches.",
      "As an unauthenticated UDP broadcast daemon replacing IP headers."
    ],
    "correct": 2,
    "explanation": "Theo Slides 88–90 &amp; 96: SDN Controller (như ONOS, Google ORION) mang tính <strong>tập trung luận lý (logically centralized) nhưng được cài đặt như một hệ thống phân tán</strong> để chịu lỗi và mở rộng quy mô. Phía trên nó giao tiếp với các ứng dụng điều khiển qua <strong>Northbound API</strong> (RESTful/Intent), phía dưới nó điều khiển các thiết bị chuyển mạch qua <strong>Southbound API</strong> (OpenFlow, NETCONF, SNMP)."
  },
  {
    "id": "cn-q512",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Medium",
    "slideRef": "Chapter 5 • Slides 92–95",
    "question": "In an OpenFlow-controlled SDN network (Slides 94–95), when a physical link attached to Switch 's1' suddenly fails, which OpenFlow message does 's1' send UP to the SDN controller, and which OpenFlow message does the controller send DOWN to update switches' flow tables after Dijkstra recomputes paths?",
    "options": [
      "'s1' sends 'Modify-state' up; Controller sends 'Port-status' down.",
      "'s1' sends 'Port-status' up (Switch → Controller); Controller sends 'Modify-state' down (Controller → Switch).",
      "'s1' sends 'Packet-out' up; Controller sends 'Packet-in' down.",
      "'s1' sends 'SNMP SetRequest' up; Controller sends 'ICMP Redirect' down."
    ],
    "correct": 1,
    "explanation": "Theo đúng kịch bản từng bước trên Slides 94–95:<br>1. Khi đứt cáp, Switch `s1` phát hiện thay đổi trạng thái cổng liền gửi bản tin bất đồng bộ <strong><code>Port-status</code></strong> (chiều Switch &rarr; Controller) báo lên SDN Controller.<br>2. Controller báo ứng dụng Dijkstra tính lại đường đi và bảng luồng mới, rồi gửi bản tin <strong><code>Modify-state</code></strong> (chiều Controller &rarr; Switch) xuống thêm/sửa/xóa các mục trong bảng OpenFlow của các switches!"
  },
  {
    "id": "cn-q513",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 102–103",
    "question": "In the standard Unix/Internet 'traceroute' implementation described in Slide 103, what probe packets does the source transmit, what message do intermediate routers return, and what exact message causes 'traceroute' to terminate upon reaching the destination host?",
    "options": [
      "Sends sets of 3 UDP segments (to an unlikely port) with 'TTL = 1, 2, 3...'; routers return ICMP 'TTL Expired' (Type 11, Code 0); destination host returns ICMP 'Port Unreachable' (Type 3, Code 3) to stop.",
      "Sends TCP SYN packets to port 80; routers return TCP RST; destination returns HTTP 200 OK.",
      "Sends ARP broadcast frames with increasing VLAN IDs; routers return ARP replies; destination returns DHCP ACK.",
      "Sends BGP KEEPALIVE messages; routers return ICMP Echo Reply (Type 0, Code 0); destination drops the packet silently."
    ],
    "correct": 0,
    "explanation": "Theo Slide 103: Nguồn gửi từng đợt 3 gói <strong>UDP</strong> tới một cổng đích không sử dụng với `TTL = 1`, rồi `TTL = 2`, `TTL = 3`... Router thứ `n` hạ TTL về 0 sẽ hủy gói và trả về <strong>ICMP TTL Expired (Type 11, Code 0)</strong>. Khi gói chạm tới tận máy Đích, vì không có tiến trình nào mở cổng UDP đó nên máy Đích trả về <strong>ICMP Destination Port Unreachable (Type 3, Code 3)</strong> — báo hiệu cho nguồn dừng Traceroute!"
  },
  {
    "id": "cn-q514",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 108–111",
    "question": "In SNMP (Simple Network Management Protocol), when an exceptional event (such as a sudden link interface failure or overheating) occurs on a managed router, how does the router's SNMP agent immediately alert the managing server without waiting to be polled?",
    "options": [
      "By sending an SNMP 'GetBulkRequest' message.",
      "By broadcasting an ARP request with MAC '00-00-00-00-00-00'.",
      "By modifying the manager's YANG schema via '<edit-config>'.",
      "By sending an unsolicited SNMP 'Trap' message from the agent to the managing server."
    ],
    "correct": 3,
    "explanation": "Theo Slides 108–109: SNMP có 2 chế độ: chế độ hỏi-đáp (`GetRequest / SetRequest -> Response`) do Manager chủ động hỏi, và chế độ cảnh báo tức thời (<em>Trap mode</em>) trong đó Agent trên thiết bị tự động bắn bản tin <strong><code>Trap</code></strong> lên Manager ngay khi xảy ra sự kiện bất thường."
  },
  {
    "id": "cn-q515",
    "chapter": "ch5",
    "lo": "Core",
    "difficulty": "Easy",
    "slideRef": "Chapter 5 • Slides 112–120",
    "question": "Compared with traditional CLI scripting and per-device SNMP polling, what key advantages do NETCONF and YANG provide for modern network management?",
    "options": [
      "NETCONF sends unencrypted binary UDP packets to read single MIB counters faster than hardware.",
      "NETCONF replaces IP routing protocols with manual static MAC tables, while YANG encrypts WiFi frames.",
      "YANG specifies structured configuration data models, while NETCONF uses XML-encoded RPCs over secure TLS/SSH to validate, activate, and atomically commit (or roll back) configurations across multiple network devices.",
      "YANG is an ICMP error-reporting code, and NETCONF is a stateless firewall packet filter."
    ],
    "correct": 2,
    "explanation": "Theo Slides 112–120: <strong>YANG</strong> là ngôn ngữ mô hình hóa dữ liệu cấu hình chặt chẽ (kiểm tra ràng buộc cú pháp/ngữ nghĩa), còn <strong>NETCONF</strong> vận chuyển các thao tác RPC (`<get-config>`, `<edit-config>`) mã hóa bằng <strong>XML qua kênh bảo mật TLS/SSH</strong>, nổi bật nhất ở khả năng <strong>cấu hình nguyên tử toàn mạng (atomic-commit / rollback đồng loạt trên nhiều thiết bị)</strong>."
  },
  // ==================== CH6 (6 Questions - FUNDAMENTAL) ====================
  {
    "id": "cn-q601",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Hard",
    "slideRef": "Chapter 6 • Slides 15–16",
    "question": "Compute the 3-bit Cyclic Redundancy Check (CRC) remainder 'R' for the 6-bit data word 'D = 101110' using the 4-bit generator polynomial 'G = 1001' ('r = 3', modulo-2 XOR division).",
    "options": [
      "'R = 101'",
      "'R = 011'",
      "'R = 110'",
      "'R = 001'"
    ],
    "correct": 1,
    "explanation": "<strong>Giải tay phép chia XOR Modulo-2 cực gọn (Slide 16):</strong><br>1. Đa thức sinh `G = 1001` có `r + 1 = 4 bits` &rArr; bậc `r = 3`, nối thêm **3 số 0** vào đuôi `D`: số bị chia là `101110 000`.<br>2. Chia XOR từng bước từ trái sang phải:<br>&nbsp;&nbsp;• `1011` XOR `1001` = `0010` &rarr; hạ bit `1` xuống thành `0101` (bit đầu là 0 nên chưa chia `1001`, hoặc dịch sang bit 1): hạ tiếp bit `0` thành `1010`.<br>&nbsp;&nbsp;• `1010` XOR `1001` = `0011` &rarr; hạ 2 bit `00` xuống thành `1100`.<br>&nbsp;&nbsp;• `1100` XOR `1001` = `0101` &rarr; hạ nốt bit `0` cuối cùng xuống thành `1010`.<br>&nbsp;&nbsp;• `1010` XOR `1001` = <strong>`011`</strong>!<br>(Kiểm tra nhanh bằng đa thức: `D*x^3 = x^8 + x^6 + x^5 + x^4`. Do `x^3 ≡ 1 (mod x^3+1)` nên `x^8 = x^2`, `x^6 = 1`, `x^5 = x^2`, `x^4 = x` &rArr; tổng XOR `= (x^2 + x^2) + x + 1 = x + 1` tức nhị phân 3-bit là **`011`** — chuẩn xác 100% trong 5 giây!)."
  },
  {
    "id": "cn-q602",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 6 • Slides 27–32, 111",
    "question": "What are the maximum theoretical channel utilization efficiencies of Pure ALOHA and Slotted ALOHA, and from what integer set does an Ethernet CSMA/CD NIC randomly pick its backoff multiplier 'K' immediately after experiencing its 'm = 4'-th consecutive collision?",
    "options": [
      "Pure ALOHA: 37%, Slotted ALOHA: 74%; 'K' chosen from '{0, 1, 2, 3, 4}'",
      "Pure ALOHA: 18% ('1/2e'), Slotted ALOHA: 37% ('1/e'); 'K' chosen from '{0, 1, 2, ..., 15}'",
      "Pure ALOHA: 18%, Slotted ALOHA: 37%; 'K' chosen from '{0, 1, 2, ..., 16}'",
      "Pure ALOHA: 50%, Slotted ALOHA: 100%; 'K' chosen from '{1, 2, 4, 8}'"
    ],
    "correct": 1,
    "explanation": "Theo Slides 27, 28, 32 &amp; 111:<br>- Hiệu suất cực đại của <strong>Pure ALOHA</strong> là <code>1 / (2e) &approx; 0.18 (18%)</code>, còn <strong>Slotted ALOHA</strong> nhờ đồng bộ khe thời gian nên tăng gấp đôi lên <code>1 / e &approx; 0.37 (37%)</code>.<br>- Trong thuật toán <strong>Binary Exponential Backoff</strong> của Ethernet CSMA/CD, sau lần đụng độ thứ `m`, nút chọn ngẫu nhiên `K` từ tập <code>{0, 1, 2, ..., 2<sup>m</sup> - 1}</code>. Với `m = 4`, `2^4 - 1 = 15` &rArr; tập chọn là <strong>`{0, 1, 2, ..., 15}`</strong> (gồm 16 giá trị; bẫy C dư số 16!)."
  },
  {
    "id": "cn-q603",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 6 • Slides 45–53",
    "question": "Host A ('IP_A', 'MAC_A') in Subnet 1 sends an IP datagram to Host B ('IP_B', 'MAC_B') in Subnet 2 via Router R (whose Subnet-1 interface has 'IP_R1, MAC_R1' and Subnet-2 interface has 'IP_R2, MAC_R2', no NAT). While the frame is traversing Subnet 1 from Host A to Router R, what are '(Src IP, Dst IP, Src MAC, Dst MAC)'?",
    "options": [
      "'Src IP = IP_A, Dst IP = IP_R1, Src MAC = MAC_A, Dst MAC = MAC_R1'",
      "'Src IP = IP_A, Dst IP = IP_B, Src MAC = MAC_A, Dst MAC = MAC_B'",
      "'Src IP = IP_R1, Dst IP = IP_B, Src MAC = MAC_R1, Dst MAC = MAC_B'",
      "'Src IP = IP_A, Dst IP = IP_B, Src MAC = MAC_A, Dst MAC = MAC_R1'"
    ],
    "correct": 3,
    "explanation": "<strong>Câu hỏi kinh điển bậc nhất Chương 6 (Slides 48–50):</strong><br>- Ở tầng 3 (Network), gói IP hướng từ nguồn cuối tới đích cuối nên <strong><code>Src IP = IP_A</code> và <code>Dst IP = IP_B</code> giữ nguyên không đổi</strong>!<br>- Nhưng ở tầng 2 (Link), khung Ethernet trên Subnet 1 chỉ có nhiệm vụ đưa gói tới chặng kế tiếp là cổng trái của Router R &rArr; A dùng ARP hỏi MAC của `IP_R1` và đóng khung với <strong><code>Src MAC = MAC_A</code>, <code>Dst MAC = MAC_R1</code></strong>! (Sang chặng 2 từ R tới B sẽ đổi thành `Src MAC = MAC_R2, Dst MAC = MAC_B`)."
  },
  {
    "id": "cn-q604",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 6 • Slides 65–68",
    "question": "An initially EMPTY self-learning Ethernet switch has 4 ports (1, 2, 3, 4) connected to Hosts A, B, C, and D respectively. Trace these 3 consecutive frames:\n1. Host A (port 1) sends a frame to Host C (port 3).\n2. Host C (port 3) replies with a frame to Host A (port 1).\n3. Host B (port 2) sends a frame to Host A (port 1).\nWhich frames are FLOODED out multiple ports, and which are SELECTIVELY FORWARDED out a single port?",
    "options": [
      "All 3 frames are flooded until an administrator manually configures the switch table.",
      "Frame 1 is flooded (ports 2,3,4), while Frame 2 (port 1 only) and Frame 3 (port 1 only) are both selectively forwarded!",
      "Frames 1 and 3 are flooded, while only Frame 2 is selectively forwarded.",
      "Frame 1 is selectively forwarded, while Frames 2 and 3 are dropped."
    ],
    "correct": 1,
    "explanation": "<strong>Truy vết bảng Switch tự học cực hay (Slides 66–68):</strong><br>- <strong>Frame 1 (`A -> C` vào cổng 1):</strong> Bảng đang rỗng &rarr; Switch <strong>học `(A, port 1)`</strong>. Vì chưa biết `C` ở đâu nên <strong>FLOOD</strong> ra cổng 2, 3, 4.<br>- <strong>Frame 2 (`C -> A` vào cổng 3):</strong> Switch <strong>học `(C, port 3)`</strong>. Tra đích `A` ĐÃ CÓ trong bảng ở `port 1` &rArr; <strong>SELECTIVELY FORWARD</strong> ra duy nhất `port 1`!<br>- <strong>Frame 3 (`B -> A` vào cổng 2):</strong> Switch <strong>học `(B, port 2)`</strong>. Tra đích `A` ĐÃ CÓ trong bảng từ bước 1 ở `port 1` &rArr; <strong>SELECTIVELY FORWARD</strong> ra duy nhất `port 1` (KHÔNG cần flood frame 3 — bẫy C rất dễ nhầm!)."
  },
  {
    "id": "cn-q605",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 6 • Slides 77–80",
    "question": "When a port-based Virtual LAN (VLAN) spans two physical Ethernet switches connected via a single Trunk link, how do the switches identify which VLAN a frame crossing the trunk belongs to?",
    "options": [
      "By rewriting the IPv4 ToS field and running BGP over the trunk link.",
      "By encapsulating frames using IEEE 802.1Q, which inserts a 4-byte VLAN tag (containing a 12-bit VLAN ID) into the Ethernet header and recomputes the CRC.",
      "By broadcasting an ARP query before every single trunk frame.",
      "By replacing the 48-bit source MAC address with the switch's serial number."
    ],
    "correct": 1,
    "explanation": "Theo Slides 79–80: Khung Ethernet đi qua cổng <strong>Trunk Port</strong> nối giữa các switch vật lý phải dùng chuẩn <strong>IEEE 802.1Q</strong>: switch gửi chèn thêm trường thẻ <strong>4 bytes</strong> (2-byte TPID `81-00` + 2-byte TCI chứa <strong>12-bit VLAN ID</strong> và 3-bit Priority) kèm tính lại CRC; switch nhận đọc VLAN ID rồi gỡ thẻ trước khi giao ra cổng access."
  },
  {
    "id": "cn-q606",
    "chapter": "ch6",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 6 • Slides 100–107",
    "question": "In the Chapter 6 synthesis ('A day in the life of a web request'), a student plugs a fresh laptop into a school Ethernet switch and enters 'http://www.google.com'. What is the exact chronological order in which these five protocols are first used by the laptop?",
    "options": [
      "DHCP → ARP → DNS → TCP → HTTP",
      "ARP → DHCP → TCP → DNS → HTTP",
      "DHCP → DNS → ARP → TCP → HTTP",
      "DNS → DHCP → ARP → HTTP → TCP"
    ],
    "correct": 0,
    "explanation": "Theo Slides 102–107: (1) <strong>DHCP</strong> chạy đầu tiên (qua Ethernet broadcast) để lấy IP của máy, IP Default Gateway và IP DNS Server &rarr; (2) Trước khi gửi được gói DNS ra ngoài mạng, máy BẮT BUỘC phải chạy <strong>ARP</strong> để lấy địa chỉ MAC của Default Gateway Router! &rarr; (3) Gửi truy vấn <strong>DNS</strong> lấy IP của `www.google.com` &rarr; (4) Bắt tay 3 bước <strong>TCP</strong> &rarr; (5) Gửi <strong>HTTP GET</strong>!"
  },
  // ==================== CH7 (6 Questions - FUNDAMENTAL) ====================
  {
    "id": "cn-q701",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 7 • Slides 20–21",
    "question": "A wireless radio channel has bandwidth 'B = 20 MHz' and a received Signal-to-Noise Ratio of 'SNR = 30 dB'. Using Shannon's channel capacity formula 'C = B * log2(1 + SNR_linear)' (note: 'log2(1001) ≈ 10'), what is the maximum theoretical data rate 'C'?",
    "options": [
      "≈ 99 Mbps",
      "≈ 200 Mbps",
      "≈ 600 Mbps",
      "≈ 20 Mbps"
    ],
    "correct": 1,
    "explanation": "<strong>Bẫy đổi đơn vị dB kinh điển trong công thức Shannon (Slides 20–21):</strong><br>1. Đổi `SNR` từ decibel (dB) sang tỷ số công suất tuyến tính: <code>30 dB = 10 &middot; log<sub>10</sub>(SNR<sub>linear</sub>) &rArr; SNR<sub>linear</sub> = 10<sup>30/10</sup> = 10<sup>3</sup> = 1000</code>!<br>2. Thay vào công thức Shannon: <code>C = 20 MHz &times; log<sub>2</sub>(1 + 1000) = 20 &times; 10<sup>6</sup> &times; log<sub>2</sub>(1001) &approx; 20 &times; 10 = 200 Mbps</code>! <em>(Bẫy A quên đổi dB mà thay thẳng `log2(1 + 30) ≈ 4.95` nhân 20 ra 99 Mbps — sai hoàn toàn!).</em>"
  },
  {
    "id": "cn-q702",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 7 • Slides 28–33, 44–48",
    "question": "In wireless physical-layer transmission, how does MIMO Spatial Diversity differ from MIMO Spatial Multiplexing, and how many bits are encoded in each 64-QAM symbol?",
    "options": [
      "Spatial Diversity sends independent streams to boost throughput, while Spatial Multiplexing sends redundant copies; 64-QAM encodes 64 bits/symbol.",
      "Both modes transmit only 1 bit per symbol using BPSK over coaxial cable.",
      "Spatial Diversity sends redundant copies of the same stream across multiple paths to improve reliability/range, while Spatial Multiplexing sends different independent streams in parallel to increase data rate; 64-QAM encodes 'log2(64) = 6' bits/symbol.",
      "Spatial Diversity eliminates multipath reflections physically, and 64-QAM encodes 8 bits/symbol."
    ],
    "correct": 2,
    "explanation": "Theo Slides 29–32 &amp; 46: <strong>Spatial Diversity</strong> truyền thông tin dư thừa song song qua các đường không gian để tăng SNR, độ tin cậy và cự ly phủ sóng; còn <strong>Spatial Multiplexing</strong> truyền các luồng dữ liệu độc lập `x1, x2` cùng lúc để nhân bội thông lượng. Với điều chế `m`-QAM, mỗi ký hiệu mang `log2(m)` bits &rArr; `64-QAM` mang `log2(64) = 6 bits/symbol`."
  },
  {
    "id": "cn-q703",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 7 • Slides 59–64",
    "question": "Why does IEEE 802.11 WiFi use CSMA/CA (with explicit link-layer 'ACK's after 'SIFS' and optional 'RTS/CTS') instead of Ethernet's CSMA/CD?",
    "options": [
      "Because WiFi frames have no CRC field to detect bit errors.",
      "Because strong local transmit power overwhelms weak incoming signals and Hidden Terminals/fading prevent a sender from hearing collisions occurring at the receiver; 'SIFS < DIFS' prioritizes ACKs/CTS, and the AP's broadcast 'CTS' reserves the channel among hidden nodes.",
      "Because 'DIFS' is shorter than 'SIFS', allowing new data frames to preempt ongoing ACKs.",
      "Because WiFi operates in full-duplex point-to-point fiber channels where collisions are impossible."
    ],
    "correct": 1,
    "explanation": "Theo Slides 59–64: Thiết bị WiFi không thể dùng CSMA/CD vì công suất phát tại chỗ quá lớn so với sóng thu và vì bài toán <strong>Hidden Terminal</strong> (A và C không nghe thấy nhau nhưng đâm sầm vào nhau tại AP B). Do đó 802.11 phải dùng <code>SIFS &lt; DIFS</code> để bên nhận ưu tiên trả ngay `ACK`, kết hợp đặt chỗ `RTS` &rarr; AP phát quảng bá `CTS` cho mọi trạm ẩn xung quanh nhường kênh."
  },
  {
    "id": "cn-q704",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 7 • Slides 71–72",
    "question": "Wireless Host 'H1' transmits an IP datagram destined for an Internet server through WiFi Access Point 'AP', which is wired via an Ethernet switch to Router 'R1' (Slide 72). In the IEEE 802.11 frame sent over the air from 'H1' to 'AP', what MAC addresses are placed in '(Address 1, Address 2, Address 3)'?",
    "options": [
      "'Address 1 = AP MAC', 'Address 2 = H1 MAC', 'Address 3 = R1 MAC'",
      "'Address 1 = R1 MAC', 'Address 2 = H1 MAC', 'Address 3 = AP MAC'",
      "'Address 1 = H1 MAC', 'Address 2 = AP MAC', 'Address 3 = R1 MAC'",
      "'Address 1 = Broadcast FF:FF...', 'Address 2 = H1 MAC', 'Address 3 = Google Server MAC'"
    ],
    "correct": 0,
    "explanation": "<strong>Quy tắc 3 địa chỉ MAC của khung 802.11 (Slides 71–72):</strong><br>- <strong><code>Address 1</code></strong> = Thiết bị không dây trực tiếp NHẬN khung sóng này = <strong><code>AP MAC</code></strong>.<br>- <strong><code>Address 2</code></strong> = Thiết bị không dây trực tiếp PHÁT khung sóng này = <strong><code>H1 MAC</code></strong>.<br>- <strong><code>Address 3</code></strong> = Giao diện Router `R1` nối với mạng LAN của AP = <strong><code>R1 MAC</code></strong> (nhờ có Address 3 mà AP mới biết điền `Dst MAC = R1 MAC` khi chuyển đổi sang khung Ethernet 802.3!)."
  },
  {
    "id": "cn-q705",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 7 • Slides 114, 121–126",
    "question": "In 5G cellular networks (9th Edition), which Core Network function handles User-Plane packet forwarding via 'GTP-U' UDP tunnels to the 'gNodeB', and how does Proportional Fairness (PF) MAC scheduling select a device 'i' for Resource Block 'k'?",
    "options": [
      "'AMF' forwards user-plane packets; PF picks 'min { Ri(t-1) }' blindly ignoring channel quality.",
      "'UDM' tunnels packets directly over BGP; PF uses unweighted Round Robin.",
      "'AUSF' forwards user-plane packets; PF strictly assigns all Resource Blocks to the single closest user.",
      "'UPF' (User Plane Function) forwards user-plane traffic via GTP-U tunnels (while 'AMF'/'SMF' sit in the separated Control Plane - CUPS); PF selects 'max { dik(t) / Ri(t-1) }' to balance high channel rate with fairness."
    ],
    "correct": 3,
    "explanation": "Theo Slides 114 &amp; 121–126: Kiến trúc 5G Core tách bạch hoàn toàn Mặt phẳng Điều khiển và Dữ liệu (<strong>CUPS</strong>): <strong><code>UPF</code> (User Plane Function)</strong> là thành phần duy nhất chuyển tiếp gói dữ liệu người dùng qua đường hầm <code>GTP-U/UDP</code> nối với trạm `gNodeB`, còn `AMF` (di động/truy cập) và `SMF` (quản lý phiên/cấp IP) nằm ở Control Plane. Bộ lập lịch <strong>Proportional Fairness</strong> tối đa hóa tỷ số <code>d<sub>ik</sub>(t) / R<sub>i</sub>(t-1)</code>."
  },
  {
    "id": "cn-q706",
    "chapter": "ch7",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 7 • Slides 139–146",
    "question": "Which statement accurately compares Bluetooth Piconets and LEO vs. GEO satellite networks?",
    "options": [
      "A Bluetooth piconet supports up to 254 peers communicating directly via CSMA/CD, and GEO satellites have lower RTT (~30 ms) than LEO satellites (~800 ms).",
      "Bluetooth uses TCP/IP routing across 5 GHz channels, while LEO satellites remain stationary over a single country.",
      "A Bluetooth piconet supports up to 8 active devices (1 central polling master + up to 7 peripherals) using TDM and frequency hopping across 79 channels in 2.4 GHz; LEO satellites (550–1200 km, e.g., Starlink) achieve ~30 ms RTT compared to ~800 ms RTT for stationary GEO satellites (35,768 km).",
      "Both GEO and LEO satellites orbit at 35,768 km with ~5 ms RTT."
    ],
    "correct": 2,
    "explanation": "Theo Slides 139–141 &amp; 146: Mạng <strong>Bluetooth Classic Piconet</strong> chứa tối đa <strong>8 thiết bị</strong> (1 Central + tối đa 7 Peripherals, giao tiếp qua Central bằng Polling + TDM và nhảy tần FHSS trên 79 kênh băng tần 2.4 GHz ISM). Vệ tinh quỹ đạo thấp <strong>LEO</strong> (550–1200 km) đạt độ trễ <strong>RTT ~30 ms</strong> (nhưng bay 27,000 km/h nên cần chòm hàng nghìn vệ tinh), thấp hơn vượt trội so với vệ tinh địa tĩnh <strong>GEO</strong> ở độ cao 35,768 km (<strong>RTT ~800 ms</strong>)."
  },
  // ==================== CH8 (6 Questions - FUNDAMENTAL) ====================
  {
    "id": "cn-q801",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 8 • Slides 21–23",
    "question": "In RSA public-key cryptography, Bob chooses primes 'p = 5' and 'q = 7', computing 'n = 35' and 'z = (p-1)(q-1) = 24'. If Bob chooses public exponent 'e = 5', which private exponent 'd' satisfies '(e * d) mod z = 1' (with 'd != e'), and what ciphertext 'c' is produced when encrypting message 'm = 2'?",
    "options": [
      "'d = 11'; ciphertext 'c = 10'",
      "'d = 29'; ciphertext 'c = 32'",
      "'d = 7'; ciphertext 'c = 25'",
      "'d = 19'; ciphertext 'c = 32'"
    ],
    "correct": 1,
    "explanation": "<strong>Tính nhẩm RSA số nhỏ chuẩn Slide 23:</strong><br>1. Kiểm tra điều kiện khóa riêng `(e * d) mod 24 = 1` với `e = 5`:<br>- Thử `d = 29`: `5 * 29 = 145`. Vì `24 * 6 = 144` nên `145 mod 24 = 1` (thỏa mãn hoàn hảo, đúng ví dụ `d = 29` trên Slide 23! Các đáp án `5*11=55 mod 24 = 7`, `5*7=35 mod 24 = 11`, `5*19=95 mod 24 = 23` đều sai!).<br>2. Mã hóa bản rõ `m = 2`: <strong><code>c = m<sup>e</sup> mod n = 2<sup>5</sup> mod 35 = 32 mod 35 = 32</code></strong>!"
  },
  {
    "id": "cn-q802",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 8 • Slides 35–52",
    "question": "Why does encrypting a static password fail to secure authentication protocol 'ap3.1', how does a 'Nonce' fix it, and how does a Certification Authority (CA) sign Bob's public-key certificate to prevent Man-in-the-Middle attacks?",
    "options": [
      "Trudy can still mount a Playback (Replay) attack by recording and resending the encrypted password packet; a once-in-a-lifetime challenge 'Nonce R' proves liveness, and a CA binds Bob's identity to 'K_B+' by signing the certificate with the CA's own PRIVATE key ('K_CA-').",
      "Trudy cracks AES in 1 ms; a Nonce compresses the password; CA encrypts Bob's private key with Bob's public key.",
      "Encrypted passwords exceed MTU; a Nonce is a permanent 48-bit MAC address; CA signs certificates with Bob's private key.",
      "Replay attacks only affect UDP; CA signs certificates using the Internet 16-bit checksum."
    ],
    "correct": 0,
    "explanation": "Theo Slides 37–40 &amp; 51–52: Dù mật khẩu được mã hóa nhưng nếu gói tin giống nhau ở mọi phiên thì Trudy chỉ cần thu lại và phát lại (<strong>Playback/Replay attack</strong>) là qua mặt được Bob! Dùng số <strong>Nonce `R`</strong> (dùng đúng 1 lần) bắt Alice mã hóa trả về sẽ chứng minh Alice đang thực sự trực tuyến (live). Để chống Trudy tráo khóa công khai giả (MitM), <strong>CA dùng Private Key của CA (`K_CA-`)</strong> ký lên chứng chỉ chứa `(Tên Bob, K_B+)`."
  },
  {
    "id": "cn-q803",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 8 • Slides 57–60",
    "question": "Alice wants to send a secure PGP-style e-mail 'm' to Bob providing ALL THREE properties: confidentiality, sender authentication, and message integrity (Slide 60). Which exact keys does Alice use and in what roles?",
    "options": [
      "Alice signs 'H(m)' with Bob's public key 'K_B+', encrypts the message with 'K_S', and encrypts 'K_S' with Alice's private key 'K_A-'.",
      "Alice hashes 'm' with the 16-bit UDP checksum and encrypts it twice with 'K_A+' and 'K_B+'.",
      "Alice encrypts the entire large message directly with Bob's private key 'K_B-' and signs 'H(m)' with 'K_A+'.",
      "Alice signs 'H(m)' with Alice's private key 'K_A-', encrypts '[m + signature]' with a newly generated symmetric session key 'K_S', and encrypts 'K_S' with Bob's public key 'K_B+'."
    ],
    "correct": 3,
    "explanation": "<strong>Quy tắc 3 khóa của Secure Email (Slide 60 — cấm nhầm!):</strong><br>1. <strong>Toàn vẹn + Xác thực người gửi:</strong> Alice băm `H(m)` rồi ký bằng <strong>Private Key của chính Alice (`K_A-`)</strong> (vì chỉ một mình Alice có `K_A-`!).<br>2. <strong>Bí mật hiệu năng cao:</strong> Alice sinh khóa đối xứng dùng 1 lần <strong>`K_S`</strong> để mã hóa gói `[m + chữ ký]`.<br>3. <strong>Trao đổi khóa phiên bí mật cho riêng Bob:</strong> Alice mã hóa `K_S` bằng <strong>Public Key của Bob (`K_B+`)</strong> (để chỉ một mình Bob có `K_B-` mới mở lấy được `K_S`!)."
  },
  {
    "id": "cn-q804",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 8 • Slides 66–73",
    "question": "Which statement accurately describes Transport Layer Security (TLS) record protection and the improvements introduced in TLS 1.3?",
    "options": [
      "TLS uses a single shared key for both directions and relies solely on TCP sequence numbers; TLS 1.3 requires a 3-RTT RSA handshake.",
      "TLS operates inside Layer-2 switches using 56-bit DES; TLS 1.3 expanded cipher suite choices from 5 to 37.",
      "TLS derives 4 distinct keys ('Kc, Mc, Ks, Ms') and incorporates 'TLS Sequence #' and 'Record Type' into each record's MAC to defeat TCP reordering and truncation attacks; TLS 1.3 mandates Diffie-Hellman and completes its handshake in 1 RTT (or 0 RTT on resumption).",
      "TLS encrypts the IP and TCP headers so NAT routers cannot read port numbers."
    ],
    "correct": 2,
    "explanation": "Theo Slides 66–73: TLS tách riêng <strong>4 khóa phiên</strong> (mã hóa &amp; MAC riêng cho chiều Client&rarr;Server và chiều Server&rarr;Client). Vì TCP header không được mã hóa, Trudy có thể tráo số Seq TCP hoặc giả gói FIN cắt cụt kết nối (truncation attack), nên TLS đưa cả <strong>`Record Type + TLS Seq#`</strong> vào phép tính MAC của từng Record. <strong>TLS 1.3</strong> cắt giảm từ 37 xuống 5 bộ mã chuẩn AES, bắt buộc dùng Diffie-Hellman và rút gọn bắt tay xuống <strong>1-RTT</strong> (hoặc 0-RTT)."
  },
  {
    "id": "cn-q805",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Easy",
    "slideRef": "Chapter 8 • Slides 75–79, 95–98",
    "question": "Which statement correctly pairs IPsec VPN behavior with IEEE 802.1x Enterprise WiFi security terminology?",
    "options": [
      "IPsec 'AH' encrypts the entire datagram; in 802.1x, the WiFi AP is the Authentication Server storing all user passwords.",
      "IPsec 'ESP' in Tunnel Mode encrypts and authenticates the entire original IP datagram (header + payload) inside a new outer IP header; in 802.1x Enterprise WiFi, the client is the Supplicant, the WiFi AP is the Authenticator (relay), and a RADIUS server is the Authentication Server.",
      "IPsec Transport Mode hides original source/destination IP addresses from sniffers; WPA2-PSK transmits the cleartext WiFi password in every beacon frame.",
      "Both IPsec 'AH' and 'ESP' are connectionless protocols that never use Security Associations (SAs) or sequence numbers."
    ],
    "correct": 1,
    "explanation": "Theo Slides 75–79 &amp; 97–98: Trong IPsec, giao thức `AH` KHÔNG mã hóa, chỉ có <strong>`ESP`</strong> mới vừa mã hóa vừa xác thực/toàn vẹn; và ở <strong>Tunnel Mode</strong> (VPN giữa 2 routers), toàn bộ gói IP gốc (cả IP header bên trong) đều được mã hóa rồi bọc ngoài bằng IP header mới. Trong <strong>802.1x Enterprise WiFi</strong>: Thiết bị người dùng gọi là <em>Supplicant</em>, WiFi AP gọi là <em>Authenticator</em> (chuyển tiếp bản tin), và máy chủ <em>RADIUS</em> là <em>Authentication Server</em>."
  },
  {
    "id": "cn-q806",
    "chapter": "ch8",
    "lo": "Fundamental",
    "difficulty": "Medium",
    "slideRef": "Chapter 8 • Slides 113–121",
    "question": "An organization's border Stateless Packet-Filtering Firewall has an inbound ACL rule that blocks all incoming TCP segments with 'ACK bit = 0' (while allowing incoming TCP segments with 'ACK bit = 1'), and an outbound rule allowing all outgoing TCP traffic. What policy does this achieve, and why is a Stateful firewall or IDS still needed?",
    "options": [
      "It prevents external hosts from initiating new TCP connections INTO the internal network (since initial 'SYN' packets have 'ACK=0'), while allowing internal hosts to initiate connections OUTWARD; however, a Stateless filter blindly admits bogus incoming 'ACK=1' packets with no active connection (solved by Stateful tracking) and cannot do Deep Packet Inspection of payloads (done by IDS).",
      "It blocks internal users from browsing outside Websites, while allowing external users to initiate SSH into internal hosts.",
      "It blocks all UDP DNS replies and forces all internal traffic to use ICMP.",
      "It automatically inspects application-layer payload strings for malware signatures without needing an IDS."
    ],
    "correct": 0,
    "explanation": "<strong>Phân tích quy tắc ACL kinh điển trên Slides 114–121:</strong><br>- Gói mở kết nối TCP đầu tiên (`SYN`) luôn có `SYN=1, ACK=0`. Chặn mọi gói đi từ ngoài vào có `ACK=0` sẽ <strong>cấm tiệt người ngoài chủ động mở kết nối mới vào trong</strong>, trong khi máy nội bộ mở kết nối ra ngoài thì gói trả về của server ngoài đều có `ACK=1` nên đi qua bình thường!<br>- Tuy nhiên, Stateless filter vẫn cho lọt các gói tấn công giả mạo bật sẵn `ACK=1` dù chưa từng có kết nối nào mở &rarr; cần <strong>Stateful Packet Filter</strong> theo dõi bảng kết nối thực tế, và cần <strong>IDS (Deep Packet Inspection)</strong> để soi chữ ký mã độc bên trong phần payload!"
  }
];
