const TOPICS = [
  { id: "all", label: "Tất cả" },
  { id: "git-linux", label: "1. Git & Linux/VPS" },
  { id: "docker", label: "2. Docker & Compose" },
  { id: "cicd-debug", label: "3. CI/CD & Debug" },
  { id: "react", label: "4. Frontend React" },
  { id: "springboot", label: "5. Backend Spring Boot" },
  { id: "mysql", label: "6. Database MySQL" },
  { id: "ai", label: "7. Prompt & Dùng AI" }
];

const CARDS = [
  /* ===================== 1. GIT & LINUX / VPS ===================== */
  {
    id: "git-1",
    topic: "git-linux",
    category: "Git",
    code: "Merge vs Rebase",
    question: "Khi nào nên dùng Merge Commit thay vì Rebase, và làm sao gộp nhánh feature vào main mà giữ nguyên dấu vết phân nhánh?",
    context: "Nhánh main đã được push lên remote cho cả nhóm dùng chung; bạn vừa hoàn thành một nhánh tính năng và cần gộp vào main.",
    core: [
      "<strong>Quy tắc vàng:</strong> Không bao giờ <code>rebase</code> hay <code>reset --hard</code> để viết lại lịch sử của nhánh dùng chung (<code>main</code>) sau khi đã push, vì sẽ làm lệch lịch sử của đồng đội.",
      "<code>git merge --no-ff &lt;nhánh&gt;</code> luôn tạo một <strong>merge commit</strong> (2 parent), giữ rõ thời điểm tính năng được tích hợp vào nhánh chính — ngay cả khi fast-forward khả thi."
    ],
    example: "Gộp nhánh feature/payment vào main và quan sát đồ thị commit:",
    codeBlocks: [
      {
        label: "Gộp nhánh & xem đồ thị lịch sử",
        code: `git checkout main
git pull origin main
git merge --no-ff feature/payment
git log --oneline --graph --all -n 10`
      }
    ],
    steps: [
      "Đứng ở nhánh nhận (<code>main</code>) và kéo code mới nhất.",
      "Chạy <code>git merge --no-ff &lt;ten-nhanh&gt;</code>.",
      "Kiểm tra bằng <code>git log --oneline --graph</code> để xác nhận có nhánh rẽ và merge commit."
    ]
  },
  {
    id: "git-2",
    topic: "git-linux",
    category: "Git",
    code: "Merge Conflict",
    question: "Cơ chế xảy ra xung đột (Merge Conflict) là gì và quy trình giải quyết dứt điểm không để sót dấu marker?",
    context: "Hai nhánh cùng sửa vào một vị trí trong cùng một tệp (ví dụ CHANGELOG.md hoặc file cấu hình), Git dừng merge và báo CONFLICT.",
    core: [
      "Conflict xảy ra khi hai nhánh cùng thay đổi cùng vùng dòng kể từ commit chung gần nhất (base).",
      "Đoạn giữa <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> và <code>=======</code> là code nhánh hiện tại; đoạn giữa <code>=======</code> và <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; nhánh-kia</code> là code từ nhánh gộp vào.",
      "Bắt buộc xoá sạch cả 3 dòng đánh dấu trước khi stage và commit."
    ],
    example: "Giữ cả hai dòng cập nhật của hai nhánh trong CHANGELOG.md:",
    codeBlocks: [
      {
        label: "Trước & sau khi xử lý xung đột",
        code: `# --- Trong file khi bị conflict ---
<<<<<<< HEAD
- Bổ sung healthcheck endpoint
=======
- Thêm báo cáo doanh thu tháng
>>>>>>> feature/report

# --- Sau khi sửa (xoá hết marker, giữ cả 2 dòng) ---
- Bổ sung healthcheck endpoint
- Thêm báo cáo doanh thu tháng

git add CHANGELOG.md && git commit`
      }
    ],
    steps: [
      "Chạy <code>git status</code> để liệt kê chính xác tệp đang ở trạng thái <em>both modified</em>.",
      "Mở tệp, chọn hoặc gộp nội dung hợp lý, xoá sạch các marker.",
      "Chạy <code>git diff --check</code> rồi <code>git add</code> &amp; <code>git commit</code>."
    ]
  },
  {
    id: "git-3",
    topic: "git-linux",
    category: "Git",
    code: "Git Revert",
    question: "Làm sao hoàn tác một commit gây lỗi trên nhánh đã push mà KHÔNG làm mất lịch sử?",
    context: "Một commit cũ đã vô hiệu hoá unit test hoặc sửa sai cấu hình trên main đã push lên remote.",
    core: [
      "<strong>git revert &lt;hash&gt;</strong> tạo một commit MỚI đảo ngược đúng thay đổi của commit mục tiêu, giữ nguyên lịch sử cũ nên hoàn toàn an toàn khi push.",
      "Ngược lại, <code>git reset --hard</code> cắt bỏ lịch sử, nếu đã push sẽ buộc phải force-push (nguy hiểm trên nhánh chung)."
    ],
    example: "Tìm hash commit lỗi và tạo commit hoàn tác:",
    codeBlocks: [
      {
        label: "Tìm & revert commit lỗi",
        code: `git log --oneline -n 10
git show 8e01f97          # Xem trước thay đổi sẽ bị đảo ngược
git revert 8e01f97        # Tạo commit hoàn tác mới`
      }
    ],
    steps: [
      "Dùng <code>git log --oneline</code> và <code>git show</code> xác định đúng commit.",
      "Chạy <code>git revert &lt;hash&gt;</code> và chạy lại test ngay để xác nhận phục hồi."
    ]
  },
  {
    id: "git-4",
    topic: "git-linux",
    category: "Git",
    code: "Untrack Secret",
    question: "Khi lỡ commit tệp .env chứa mật khẩu lên Git, làm sao ngừng theo dõi mà vẫn giữ tệp ở máy local?",
    context: "Chỉ thêm `.env` vào `.gitignore` là KHÔNG đủ nếu tệp đó đã từng được Git track trước đó.",
    core: [
      "<code>.gitignore</code> chỉ bỏ qua các tệp <em>untracked</em>.",
      "<code>git rm --cached &lt;file&gt;</code> gỡ tệp khỏi Git index (từ commit mới trở đi repo không còn chứa nó) nhưng vẫn giữ tệp trên đĩa.",
      "<strong>Bảo mật thực tế:</strong> Tệp cũ vẫn nằm trong lịch sử commit trước đó — cần <strong>xoay (rotate) mật khẩu / API key</strong> đã lộ."
    ],
    example: "Gỡ tracking .env, cập nhật .gitignore và giữ lại .env.example làm mẫu:",
    codeBlocks: [
      {
        label: "Ngừng theo dõi .env & kiểm chứng",
        code: `git rm --cached .env
printf "\\n.env\\n*.env.local\\n" >> .gitignore
git add .gitignore
git commit -m "Stop tracking .env and update .gitignore"
git ls-files | grep -E "(^|/)\\.env$"`
      }
    ],
    steps: [
      "Chạy <code>git rm --cached .env</code>.",
      "Thêm <code>.env</code> vào <code>.gitignore</code> (không ignore <code>.env.example</code>).",
      "Commit và kiểm tra lại bằng <code>git ls-files</code>."
    ]
  },
  {
    id: "git-5",
    topic: "git-linux",
    category: "Git",
    code: "Git Tagging",
    question: "Khác biệt giữa Lightweight Tag và Annotated Tag, và cách đẩy tag phát hành lên remote?",
    context: "Bạn cần gắn nhãn phiên bản v1.0.0 để đánh dấu bản phát hành và kích hoạt pipeline release.",
    core: [
      "<strong>Lightweight tag</strong> (<code>git tag v1.0.0</code>) chỉ là con trỏ tên gắn vào commit.",
      "<strong>Annotated tag</strong> (<code>git tag -a v1.0.0 -m \"...\"</code>) lưu đủ người tạo, ngày giờ, thông điệp — là chuẩn cho phát hành.",
      "<code>git push origin main</code> không tự đẩy tag; phải chạy <code>git push origin v1.0.0</code>."
    ],
    example: "Tạo annotated tag và kiểm tra trên remote:",
    codeBlocks: [
      {
        label: "Tạo & push annotated tag",
        code: `git tag -a v1.0.0 -m "Release v1.0.0"
git show v1.0.0
git push origin v1.0.0
git ls-remote --tags origin`
      }
    ],
    steps: [
      "Kiểm tra <code>HEAD</code> đang đứng đúng commit cần release.",
      "Tạo tag có chú thích bằng <code>-a ... -m ...</code> rồi push riêng tag lên remote."
    ]
  },
  {
    id: "linux-1",
    topic: "git-linux",
    category: "Linux",
    code: "Permissions & User",
    question: "Đọc chuỗi quyền `-rw-r-----` trên Linux, nguyên tắc cấp quyền tối thiểu (sudo) và phân biệt `chmod` vs `chown`?",
    context: "Khi deploy app lên Ubuntu Server, rất hay gặp lỗi Permission denied do sai chủ sở hữu thư mục hoặc thiếu quyền thực thi.",
    core: [
      "10 ký tự đầu của <code>ls -l</code>: ký tự 1 là loại (<code>-</code> file, <code>d</code> thư mục); 3 nhóm tiếp theo là <strong>Owner (u)</strong> – <strong>Group (g)</strong> – <strong>Others (o)</strong>, mỗi nhóm gồm <code>r</code>(4), <code>w</code>(2), <code>x</code>(1). Ví dụ <code>-rw-r-----</code> = <code>640</code>.",
      "<code>chown user:group path</code> đổi chủ sở hữu; <code>chmod 750 path</code> đổi quyền đọc/ghi/chạy.",
      "Trên server không chạy app bằng <code>root</code>: tạo user riêng (<code>adduser deploy</code>), cấp <code>usermod -aG sudo deploy</code> khi cần quản trị và kiểm tra bằng <code>sudo -l</code>."
    ],
    example: "Cấp quyền thư mục deploy đúng chuẩn cho user dịch vụ:",
    codeBlocks: [
      {
        label: "Phân quyền thư mục & kiểm tra user",
        code: `sudo adduser deploy
sudo usermod -aG sudo deploy
sudo chown -R deploy:www-data /var/www/myapp
sudo chmod 750 /var/www/myapp
ls -lah /var/www/myapp`
      }
    ],
    steps: [
      "Dùng <code>ls -lah</code> xem chủ sở hữu và 10 ký tự quyền.",
      "Đảm bảo file config chứa mật khẩu không mở quyền đọc cho <code>others</code> (<code>600</code> hoặc <code>640</code>)."
    ]
  },
  {
    id: "linux-2",
    topic: "git-linux",
    category: "Linux",
    code: "Network & UFW",
    question: "Chẩn đoán mạng Linux theo tầng (IP → Route → DNS → Port) và thứ tự cấu hình tường lửa UFW để không tự khoá SSH?",
    context: "Nếu bạn bật `ufw enable` khi chính sách mặc định là deny mà chưa allow SSH trước, bạn sẽ mất quyền truy cập VPS ngay lập tức.",
    core: [
      "<strong>4 bước khoanh vùng sự cố mạng:</strong> (1) Có IP chưa (<code>ip -brief a</code>) → (2) Có đường đi ra gateway chưa (<code>ip route</code>) → (3) Phân giải tên miền được chưa (<code>dig</code>/<code>nslookup</code>, kiểm tra <code>/etc/hosts</code> &rarr; <code>systemd-resolved</code>) → (4) Cổng có tiến trình đang nghe không (<code>ss -ltnp</code>).",
      "<strong>Thứ tự vàng khi cấu hình UFW:</strong> đặt mặc định chặn chiều vào → mở cổng SSH (<code>22</code>, tốt nhất giới hạn theo IP quản trị) → mở HTTP/HTTPS (<code>80/443</code>) → sau cùng mới <code>ufw enable</code>."
    ],
    example: "Thiết lập firewall an toàn và kiểm tra cổng đang lắng nghe:",
    codeBlocks: [
      {
        label: "Cấu hình UFW & chẩn đoán mạng",
        code: `# Thứ tự cấu hình UFW an toàn:
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'   # Mở 80 và 443
sudo ufw enable
sudo ufw status verbose

# Chẩn đoán mạng từ dưới lên:
ip -brief a
ip route
ss -ltnp`
      }
    ],
    steps: [
      "Luôn kiểm tra <code>ufw show added</code> trước khi gõ <code>ufw enable</code>.",
      "Không mở thẳng cổng backend (<code>8080</code>) hay database (<code>3306</code>/<code>5432</code>) ra Internet — chỉ mở <code>80/443</code> qua Reverse Proxy."
    ]
  },
  {
    id: "linux-3",
    topic: "git-linux",
    category: "Linux",
    code: "Process & RAM",
    question: "Đọc đúng RAM còn trống trong `free -h`, phân biệt `SIGTERM` vs `SIGKILL` và biến app thành dịch vụ `systemd`?",
    context: "Thấy cột `free` trong `free -h` còn 200MB không có nghĩa server sắp hết RAM; và dùng `kill -9` bừa bãi có thể làm hỏng dữ liệu DB.",
    core: [
      "Trong <code>free -h</code>, Linux tận dụng RAM nhàn rỗi làm <code>buff/cache</code> và sẽ trả lại ngay khi app cần — hãy nhìn cột <strong><code>available</code></strong>, đừng nhìn cột <code>free</code>.",
      "<code>kill &lt;pid&gt;</code> gửi <strong>SIGTERM (15)</strong> cho phép tiến trình đóng kết nối, lưu file tử tế (graceful shutdown). <code>kill -9 &lt;pid&gt;</code> gửi <strong>SIGKILL (9)</strong> ép kernel giết ngay lập tức, chỉ dùng khi tiến trình bị treo cứng.",
      "Viết file unit <code>/etc/systemd/system/myapp.service</code> giúp app tự khởi động lại khi crash hoặc reboot server."
    ],
    example: "File systemd unit chuẩn cho Spring Boot/Node API:",
    codeBlocks: [
      {
        label: "/etc/systemd/system/myapp.service",
        code: `[Unit]
Description=Backend API Service
After=network.target mysql.service

[Service]
User=deploy
WorkingDirectory=/var/www/myapp
ExecStart=/usr/bin/java -jar /var/www/myapp/app.jar
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target

# Kích hoạt:
# sudo systemctl daemon-reload && sudo systemctl enable --now myapp
# sudo journalctl -u myapp -f`
      }
    ],
    steps: [
      "Dùng <code>free -h</code> (cột <code>available</code>) và <code>df -h</code> để kiểm tra tài nguyên trước khi kết luận quá tải.",
      "Luôn thử <code>SIGTERM</code> trước, chỉ dùng <code>SIGKILL</code> khi bất khả kháng."
    ]
  },
  {
    id: "linux-4",
    topic: "git-linux",
    category: "Linux / VPS",
    code: "SSH Key & Proxy",
    question: "Tại sao phải dùng SSH Keypair thay mật khẩu trên VPS và đặt Nginx Reverse Proxy trước cổng 8080?",
    context: "Một VPS mới mở cổng 22 lên Internet thường bị hàng nghìn lượt bot dò mật khẩu ngay trong ngày đầu tiên.",
    core: [
      "<strong>SSH Keypair (<code>ed25519</code>):</strong> Private key nằm trên máy bạn, chỉ public key được chép lên <code>~/.ssh/authorized_keys</code> trên server — gần như miễn nhiễm brute-force mật khẩu.",
      "<strong>Nginx Reverse Proxy:</strong> Backend chỉ lắng nghe nội bộ <code>127.0.0.1:8080</code>; Nginx đón traffic ở cổng <code>80/443</code>, chấm dứt SSL/TLS (HTTPS), nén gzip, giới hạn request và chuyển tiếp qua <code>proxy_pass</code> kèm header <code>X-Real-IP</code>."
    ],
    example: "Tạo SSH key và cấu hình Nginx server block chuẩn:",
    codeBlocks: [
      {
        label: "SSH ed25519 & Nginx Reverse Proxy",
        code: `# Trên máy cá nhân:
ssh-keygen -t ed25519
ssh-copy-id deploy@<server_ip>

# /etc/nginx/sites-available/myapp
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    }
}`
      }
    ],
    steps: [
      "Kiểm tra cấu hình Nginx trước khi reload bằng <code>sudo nginx -t</code>.",
      "Reload không rớt kết nối bằng <code>sudo systemctl reload nginx</code>."
    ]
  },

  /* ===================== 2. DOCKER & COMPOSE ===================== */
  {
    id: "docker-1",
    topic: "docker",
    category: "Docker CLI",
    code: "Idempotent Script",
    question: "Các cờ cốt lõi khi chạy container bằng Docker CLI và cách viết script chạy lại nhiều lần không lỗi?",
    context: "Chạy `docker run --name my-web ...` lần thứ hai khi container cũ vẫn tồn tại sẽ báo lỗi Conflict tên container.",
    core: [
      "Các cờ quan trọng: <code>-d</code> (nền), <code>--name</code>, <code>-p &lt;host&gt;:&lt;container&gt;</code>, <code>-e KEY=VAL</code>, <code>--restart unless-stopped</code>.",
      "<strong>Idempotent:</strong> Trước khi <code>docker run</code>, dọn container cũ trùng tên bằng <code>docker rm -f &lt;tên&gt; >/dev/null 2>&1 || true</code>."
    ],
    example: "Script chạy Nginx static (:ro) và Database có named volume:",
    codeBlocks: [
      {
        label: "Script chạy container idempotent",
        code: `#!/bin/sh
set -e

docker rm -f my-nginx >/dev/null 2>&1 || true
docker run -d --name my-nginx --restart unless-stopped \\
  -p 8081:80 -v "$(pwd)/public:/usr/share/nginx/html:ro" nginx:1.27-alpine

docker rm -f my-db >/dev/null 2>&1 || true
docker run -d --name my-db --restart unless-stopped \\
  -p 3307:3306 -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=appdb \\
  -v dbdata:/var/lib/mysql mysql:8.0`
      }
    ],
    steps: [
      "Đặt <code>set -e</code> để phát hiện lỗi ngay.",
      "Chạy thử script 2 lần liên tiếp và kiểm tra bằng <code>docker ps</code>."
    ]
  },
  {
    id: "docker-2",
    topic: "docker",
    category: "Docker CLI",
    code: "Volumes & :ro",
    question: "Phân biệt Bind Mount và Named Volume trong Docker? Khi nào cần gắn chế độ chỉ đọc (:ro)?",
    context: "Lớp writable của container sẽ bị xoá sạch khi container bị xoá (`docker rm`).",
    core: [
      "<strong>Bind Mount</strong> (<code>-v /host/path:/container/path</code>): Gắn trực tiếp thư mục/file cụ thể trên host (thích hợp cho file cấu hình Nginx, static files, code dev).",
      "<strong>Named Volume</strong> (<code>-v mysql-data:/var/lib/mysql</code>): Docker quản lý vòng đời độc lập với container — xoá container KHÔNG làm mất dữ liệu.",
      "<strong>Chế độ chỉ đọc (<code>:ro</code>):</strong> Ngăn tiến trình trong container sửa đổi nhầm file cấu hình hoặc tài nguyên trên host."
    ],
    example: "Kiểm tra thông tin Mount và vòng đời Named Volume:",
    codeBlocks: [
      {
        label: "Inspect mount & volume",
        code: `docker inspect my-nginx --format '{{json .Mounts}}'
docker volume ls
docker rm -f my-db
docker volume ls | grep dbdata   # Named volume vẫn còn`
      }
    ],
    steps: [
      "Dùng Named Volume cho dữ liệu stateful (MySQL, PostgreSQL, Redis).",
      "Dùng Bind Mount kèm <code>:ro</code> cho config và static assets."
    ]
  },
  {
    id: "docker-3",
    topic: "docker",
    category: "Dockerfile",
    code: "Multi-stage Build",
    question: "Multi-stage Dockerfile giải quyết vấn đề gì và giúp giảm dung lượng image ra sao?",
    context: "Image single-stage chứa cả JDK/Node compiler + source code thường nặng ~700MB–1GB và chứa nhiều công cụ thừa khi chạy production.",
    core: [
      "<strong>Multi-stage build</strong> chia Dockerfile thành nhiều giai đoạn <code>FROM ... AS builder</code>: giai đoạn đầu biên dịch mã nguồn; giai đoạn cuối bắt đầu từ base runtime siêu nhẹ (<code>jre-alpine</code>, <code>nginx:alpine</code>) và chỉ <code>COPY --from=builder</code> sản phẩm đầu ra.",
      "Giảm kích thước image 3–5x và loại bỏ trình biên dịch/source code khỏi môi trường chạy thật."
    ],
    example: "Multi-stage Dockerfile cho Spring Boot (giảm từ ~700MB xuống ~190MB):",
    codeBlocks: [
      {
        label: "Dockerfile (2 stages: Build -> Runtime)",
        code: `FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY gradlew settings.gradle build.gradle ./
COPY gradle ./gradle
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon || true
COPY src ./src
RUN ./gradlew bootJar --no-daemon -x test

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/build/libs/*.jar /app/app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]`
      }
    ],
    steps: [
      "Đặt alias <code>AS build</code> ở stage biên dịch.",
      "Kiểm tra kích thước image cuối bằng <code>docker images</code>."
    ]
  },
  {
    id: "docker-4",
    topic: "docker",
    category: "Dockerfile",
    code: "Layer Caching",
    question: "Thứ tự các lệnh COPY trong Dockerfile ảnh hưởng thế nào đến tốc độ build lại?",
    context: "Mỗi lần sửa một file nhỏ trong `src/`, Docker lại tải lại toàn bộ thư viện Maven/Gradle/npm từ đầu.",
    core: [
      "Docker cache từng layer từ trên xuống dưới. Khi một layer đổi (file COPY thay đổi), <strong>toàn bộ các layer đứng sau nó bị mất cache</strong>.",
      "<strong>Nguyên tắc:</strong> Đặt những thứ ít đổi lên trước (<code>package.json</code>, <code>build.gradle</code>) → tải dependencies → rồi mới <code>COPY src/</code> ở gần cuối."
    ],
    example: "Tối ưu layer cache cho Node/React hoặc Java:",
    codeBlocks: [
      {
        label: "Tách manifest khỏi source code",
        code: `# CHẬM: sửa 1 file src/ làm mất cache npm ci
COPY . .
RUN npm ci

# NHANH: sửa src/ vẫn giữ nguyên cache node_modules
COPY package.json package-lock.json ./
RUN npm ci
COPY src ./src
RUN npm run build`
      }
    ],
    steps: [
      "Copy riêng lockfile/build file trước bước cài thư viện.",
      "Chỉ copy thư mục mã nguồn ngay trước bước build."
    ]
  },
  {
    id: "docker-5",
    topic: "docker",
    category: "Dockerfile",
    code: "Non-root User",
    question: "Cách tạo và chạy container bằng user thường (non-root) trong Dockerfile để tăng bảo mật?",
    context: "Mặc định tiến trình trong container chạy dưới UID 0 (`root`), tiềm ẩn rủi ro bảo mật nếu ứng dụng bị khai thác.",
    core: [
      "Tạo system group/user ở runtime stage rồi chuyển bằng <code>USER &lt;tên&gt;</code> trước <code>ENTRYPOINT</code>.",
      "Dùng <code>COPY --chown=user:group</code> hoặc <code>chown</code> trước lệnh <code>USER</code> để user thường có quyền đọc/ghi file cần thiết."
    ],
    example: "Cấu hình non-root user trên Alpine và kiểm chứng bằng `id`:",
    codeBlocks: [
      {
        label: "Non-root user trong Dockerfile",
        code: `RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --chown=appuser:appgroup --from=build /app/app.jar /app/app.jar
USER appuser

# Kiểm chứng sau khi chạy:
docker exec <container> id
# -> uid=100(appuser) gid=101(appgroup)`
      }
    ],
    steps: [
      "Tạo user không đặc quyền ở runtime stage.",
      "Xác nhận bằng <code>docker exec &lt;name&gt; whoami</code> không trả về <code>root</code>."
    ]
  },
  {
    id: "docker-6",
    topic: "docker",
    category: "Dockerfile",
    code: "ARG vs ENV",
    question: "Phân biệt ARG và ENV trong Dockerfile và cách truyền version động từ CI vào ứng dụng?",
    context: "Muốn `/api/version` trả về tên tag build từ CI (như `v1.2.0`), còn build local mặc định là `dev`.",
    core: [
      "<strong>ARG</strong> chỉ tồn tại <strong>lúc build</strong> (<code>--build-arg</code>) và không tự truyền qua các stage sau của multi-stage build.",
      "<strong>ENV</strong> lưu lại vào image và tồn tại <strong>lúc runtime</strong> (có thể ghi đè bằng <code>docker run -e</code>).",
      "Đặt cặp <code>ARG APP_VERSION=dev</code> + <code>ENV APP_VERSION=${APP_VERSION}</code> ở <strong>stage cuối</strong>."
    ],
    example: "Nhúng version từ build-arg vào biến môi trường runtime:",
    codeBlocks: [
      {
        label: "ARG -> ENV ở stage cuối",
        code: `# Trong stage runtime cuối cùng:
ARG APP_VERSION=dev
ENV APP_VERSION=\${APP_VERSION}

# Build & kiểm tra:
docker build --build-arg APP_VERSION=v1.2.0 -t my-app:v1.2.0 .
docker run --rm my-app:v1.2.0 env | grep APP_VERSION`
      }
    ],
    steps: [
      "Khai báo <code>ARG</code> ở đúng stage dùng tới nó.",
      "Luôn đặt giá trị mặc định hợp lý cho build local."
    ]
  },
  {
    id: "compose-1",
    topic: "docker",
    category: "Compose",
    code: "Service DNS",
    question: "Vì sao dùng `localhost` để kết nối từ container App sang container Database trong Docker Compose luôn bị Connection refused?",
    context: "Chạy cục bộ ngoài Docker thì `localhost:3306` chạy bình thường, nhưng vào Compose thì báo từ chối kết nối.",
    core: [
      "Mỗi container có network namespace (loopback <code>127.0.0.1</code>) riêng. <code>localhost</code> trong container App là chính container App.",
      "Trong cùng Docker network, các service giao tiếp qua <strong>DNS nội bộ theo tên service</strong> (ví dụ <code>db:3306</code> hoặc <code>db:5432</code>) và dùng cổng nội bộ của container."
    ],
    example: "Khai báo network & host kết nối chuẩn giữa Spring Boot và MySQL:",
    codeBlocks: [
      {
        label: "docker-compose.yml (service DNS)",
        code: `services:
  db:
    image: mysql:8.0
    networks: [app-net]
  api:
    build: ./api
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/appdb
    networks: [app-net]

networks:
  app-net:`
      }
    ],
    steps: [
      "Kiểm tra hostname trong URL/env khớp chính xác tên service dưới <code>services:</code>.",
      "Đảm bảo các service liên quan dùng chung ít nhất 1 network."
    ]
  },
  {
    id: "compose-2",
    topic: "docker",
    category: "Compose",
    code: ".env & Config",
    question: "Cách tách mật khẩu, tên DB và cổng ra tệp `.env` + `.env.example` trong Docker Compose?",
    context: "Tuyệt đối không hardcode mật khẩu thật trong `docker-compose.yml` vì file này được commit lên Git.",
    core: [
      "Docker Compose tự đọc file <code>.env</code> cùng thư mục để nội suy <code>${TEN_BIEN}</code>.",
      "Commit <code>.env.example</code> (chứa danh sách khoá + giá trị mẫu), đồng thời đưa <code>.env</code> vào <code>.gitignore</code>."
    ],
    example: "Tách cấu hình linh hoạt cho mọi môi trường:",
    codeBlocks: [
      {
        label: ".env.example & docker-compose.yml",
        code: `# --- .env.example ---
DB_NAME=appdb
DB_USER=appuser
DB_PASSWORD=change_me
APP_PORT=8080

# --- docker-compose.yml ---
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: \${DB_NAME}
      POSTGRES_USER: \${DB_USER}
      POSTGRES_PASSWORD: \${DB_PASSWORD}
  api:
    build: ./api
    ports:
      - "\${APP_PORT}:8080"`
      }
    ],
    steps: [
      "Chạy <code>docker compose config</code> để kiểm tra giá trị sau khi nội suy biến.",
      "Thử đổi cổng/mật khẩu trong <code>.env</code> để chắc chắn không còn chỗ hardcode."
    ]
  },
  {
    id: "compose-3",
    topic: "docker",
    category: "Compose",
    code: "Volume & Down",
    question: "Khác biệt giữa `docker compose down` và `docker compose down -v` đối với dữ liệu Database?",
    context: "Cần nâng cấp container app nhưng giữ nguyên toàn bộ bảng dữ liệu đang có trong DB.",
    core: [
      "<code>docker compose down</code> dừng và xoá container + network, nhưng <strong>giữ nguyên named volume</strong>.",
      "<code>docker compose down -v</code> xoá sạch cả named volume — chỉ dùng khi muốn reset DB về trạng thái trống hoàn toàn."
    ],
    example: "Chu trình kiểm chứng dữ liệu bền vững:",
    codeBlocks: [
      {
        label: "Down giữ volume vs down -v xoá volume",
        code: `docker compose up -d --build
# Thêm dữ liệu test...
docker compose down          # Tắt container, giữ DB
docker compose up -d         # Dữ liệu cũ vẫn còn nguyên

docker compose down -v       # Chỉ chạy khi muốn xoá trắng DB`
      }
    ],
    steps: [
      "Khai báo named volume ở cả service và mục <code>volumes:</code> cấp gốc.",
      "Không gõ nhầm <code>-v</code> trên môi trường có dữ liệu thật."
    ]
  },
  {
    id: "compose-4",
    topic: "docker",
    category: "Compose",
    code: "Healthcheck",
    question: "Tại sao `depends_on: [db]` vẫn làm App lỗi ở lần khởi động đầu tiên trên volume trống, và cách cấu hình `service_healthy`?",
    context: "Database mới khởi tạo trên volume rỗng mất vài giây chạy init script trước khi thực sự nhận kết nối.",
    core: [
      "<code>depends_on</code> mặc định chỉ chờ container DB chạy (running), không chờ DB sẵn sàng nhận query.",
      "Thêm <code>healthcheck:</code> cho DB (<code>pg_isready</code> / <code>mysqladmin ping</code>) và App, rồi đặt <code>depends_on: db: condition: service_healthy</code>.",
      "Chú ý base image tối giản (như Alpine JRE) thường có <code>wget</code> chứ không cài sẵn <code>curl</code>."
    ],
    example: "Healthcheck cho DB & Spring Boot với `start_period`:",
    codeBlocks: [
      {
        label: "Healthcheck + condition: service_healthy",
        code: `services:
  db:
    image: postgres:16-alpine
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \$\$POSTGRES_USER -d \$\$POSTGRES_DB"]
      interval: 5s
      timeout: 5s
      retries: 10
      start_period: 10s

  app:
    build: ./app
    depends_on:
      db:
        condition: service_healthy
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://localhost:8080/actuator/health | grep -q '\"status\":\"UP\"'"]
      interval: 10s
      timeout: 5s
      retries: 6
      start_period: 25s`
      }
    ],
    steps: [
      "Dùng <code>$$</code> trong YAML để tránh Compose nội suy nhầm biến nội bộ container.",
      "Test bằng <code>docker compose down -v &amp;&amp; docker compose up -d</code>, kiểm tra <code>RestartCount == 0</code>."
    ]
  },
  {
    id: "compose-5",
    topic: "docker",
    category: "Compose",
    code: "Proxy & Limits",
    question: "Thiết kế Compose Production chuẩn: cô lập cổng sau Nginx Reverse Proxy, chính sách restart và giới hạn RAM?",
    context: "Không nên mở cổng DB và Backend trực tiếp ra máy chủ nếu đã có Reverse Proxy phía trước.",
    core: [
      "Chỉ <code>proxy</code> mở <code>ports: [\"8080:80\"]</code> (hoặc <code>80/443</code>); <code>app</code> và <code>db</code> không mở ports ra host.",
      "Đặt <code>restart: unless-stopped</code> cho mọi service.",
      "Giới hạn bộ nhớ cho app bằng <code>mem_limit: 512m</code> để chống OOM lan sang các dịch vụ khác."
    ],
    example: "Compose + Nginx proxy_pass chuẩn:",
    codeBlocks: [
      {
        label: "Proxy cô lập cổng & mem_limit",
        code: `  app:
    build: ./app
    restart: unless-stopped
    mem_limit: 512m

  proxy:
    image: nginx:1.27-alpine
    restart: unless-stopped
    ports: ["8080:80"]
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      app:
        condition: service_healthy`
      }
    ],
    steps: [
      "Xác nhận qua <code>docker compose ps</code> chỉ có <code>proxy</code> mở cổng host.",
      "Kiểm tra RAM limit qua <code>docker stats --no-stream</code>."
    ]
  },

  /* ===================== 3. CI/CD & DEBUG ===================== */
  {
    id: "cicd-1",
    topic: "cicd-debug",
    category: "CI/CD",
    code: "GitHub Actions CI",
    question: "Cấu trúc một pipeline CI chuẩn trên GitHub Actions gồm những bước nào để chạy nhanh và chặn lỗi sớm?",
    context: "Cần tự động lint, chạy unit test, cache dependencies và lưu artifact mỗi khi push lên main hoặc mở PR.",
    core: [
      "Xếp thứ tự theo nguyên tắc <strong>fail-fast</strong>: bước nhanh/rẻ chạy trước (Checkout → Lint → Unit Test → Build → Upload Artifact).",
      "Bật <code>cache</code> trong <code>actions/setup-java@v4</code> / <code>setup-node@v4</code> giúp giảm thời gian build nhiều lần.",
      "Dùng <code>defaults.run.working-directory</code> nếu mã nguồn nằm trong thư mục con."
    ],
    example: "Pipeline CI hoàn chỉnh cho dự án backend:",
    codeBlocks: [
      {
        label: ".github/workflows/ci.yml",
        code: `name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }

jobs:
  build-test:
    runs-on: ubuntu-latest
    defaults:
      run: { working-directory: app }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'
          cache: gradle
      - run: chmod +x gradlew && ./gradlew test --no-daemon
      - run: ./gradlew bootJar --no-daemon
      - uses: actions/upload-artifact@v4
        with:
          name: app-jar
          path: app/build/libs/*.jar`
      }
    ],
    steps: [
      "Push workflow lên nhánh chính và mở PR thử để xác nhận cả 2 trigger đều chạy.",
      "Kiểm tra cache hit ở lần chạy thứ hai trong tab Actions."
    ]
  },
  {
    id: "cicd-2",
    topic: "cicd-debug",
    category: "CI/CD",
    code: "GHCR & Permissions",
    question: "Cách đẩy Docker image lên GitHub Container Registry (GHCR) bằng `GITHUB_TOKEN` và công khai image?",
    context: "Pipeline báo lỗi `denied: permission_denied` hoặc người khác không `docker pull` được image vừa đẩy.",
    core: [
      "Dùng sẵn <code>${{ secrets.GITHUB_TOKEN }}</code> kèm khối <code>permissions: contents: read, packages: write</code> — không cần tạo PAT thủ công.",
      "Package mới đẩy lên GHCR mặc định là <strong>Private</strong>; muốn pull không cần login phải vào <em>Packages &rarr; Package settings &rarr; Change visibility &rarr; Public</em>."
    ],
    example: "Trigger theo tag release-* và đăng nhập GHCR:",
    codeBlocks: [
      {
        label: "Permissions & Login GHCR",
        code: `on:
  push:
    tags: ['release-*']

permissions:
  contents: read
  packages: write

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}`
      }
    ],
    steps: [
      "Khai báo tường minh <code>permissions: packages: write</code>.",
      "Kiểm tra pull ẩn danh: <code>docker logout ghcr.io &amp;&amp; docker pull ...</code>."
    ]
  },
  {
    id: "cicd-3",
    topic: "cicd-debug",
    category: "CI/CD",
    code: "Lowercase Owner",
    question: "Lỗi `repository name must be lowercase` khi đẩy image lên GHCR với `github.repository_owner`?",
    context: "Tài khoản GitHub có chữ hoa (ví dụ `NguyenVanA`) làm câu lệnh `docker/build-push-action` bị fail.",
    core: [
      "Đặc tả OCI / Docker Registry bắt buộc tên image phải viết <strong>chữ thường hoàn toàn</strong>.",
      "Chuyển sang chữ thường bằng bash <code>${GITHUB_REPOSITORY_OWNER,,}</code> trước bước build-push, đồng thời kiểm tra đúng tham số <code>context:</code> trỏ tới thư mục chứa Dockerfile."
    ],
    example: "Chuẩn hoá owner chữ thường trong GitHub Actions:",
    codeBlocks: [
      {
        label: "Lowercase owner step",
        code: `      - name: Lowercase owner
        id: meta
        run: echo "owner=\${GITHUB_REPOSITORY_OWNER,,}" >> "\$GITHUB_OUTPUT"

      - name: Build and push
        uses: docker/build-push-action@v6
        with:
          context: ./app
          push: true
          tags: ghcr.io/\${{ steps.meta.outputs.owner }}/my-app:\${{ github.ref_name }}`
      }
    ],
    steps: [
      "Kiểm tra log build step xem tên image đích đã lowercase chưa.",
      "Đảm bảo <code>context</code> khớp vị trí thư mục chứa Dockerfile."
    ]
  },
  {
    id: "cicd-4",
    topic: "cicd-debug",
    category: "CI/CD",
    code: "CD Gate & Secrets",
    question: "Cách thiết kế CD chuẩn: chỉ phát hành khi test xanh (`needs:`), gắn multi-tag (`:latest`) và bảo mật Environment Secrets?",
    context: "Không bao giờ đẩy image lỗi lên registry và không để workflow đọc nhầm secret của môi trường production khi đang chạy test PR.",
    core: [
      "Tách job <code>test</code> và job <code>release</code> nối bằng <code>needs: test</code>.",
      "Gắn đồng thời tag phiên bản (<code>${{ github.ref_name }}</code>) và <code>:latest</code>, truyền <code>build-args</code> cho version.",
      "Phân cấp Secrets theo <strong>Environment Secrets</strong> (staging/production) thay vì dùng chung tràn lan, kết hợp yêu cầu reviewer duyệt tay trước khi deploy production."
    ],
    example: "CD Gate với needs: test, multi-tag và build-args:",
    codeBlocks: [
      {
        label: "Pipeline CD tách job + multi-tag",
        code: `  release:
    needs: test
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write }
    steps:
      - uses: actions/checkout@v4
      - id: meta
        run: echo "owner=\${GITHUB_REPOSITORY_OWNER,,}" >> "\$GITHUB_OUTPUT"
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          context: ./app
          push: true
          build-args: APP_VERSION=\${{ github.ref_name }}
          tags: |
            ghcr.io/\${{ steps.meta.outputs.owner }}/my-app:\${{ github.ref_name }}
            ghcr.io/\${{ steps.meta.outputs.owner }}/my-app:latest`
      }
    ],
    steps: [
      "Tạo GitHub Environments (staging, production) trong Settings repo.",
      "Kiểm tra chiến lược deploy (Recreate vs Blue-Green/Rolling) tuỳ yêu cầu downtime."
    ]
  },
  {
    id: "cicd-5",
    topic: "cicd-debug",
    category: "CI/CD",
    code: "File Permissions",
    question: "Vì sao `./gradlew` hay `*.sh` chạy được trên Windows nhưng lên Linux CI lại báo `Permission denied`?",
    context: "Windows không phân biệt bit quyền thực thi (`+x`) nên khi commit từ Windows, file thường mang mode `100644`.",
    core: [
      "Git lưu chế độ thực thi bằng mode <code>100755</code> (có <code>+x</code>) hoặc <code>100644</code> (không có <code>+x</code>).",
      "Cấp quyền thực thi lưu thẳng vào Git index bằng <code>git update-index --chmod=+x &lt;file&gt;</code>."
    ],
    example: "Sửa lỗi Permission denied tận gốc trong Git:",
    codeBlocks: [
      {
        label: "Cấp quyền +x trong Git",
        code: `git ls-files --stage app/gradlew          # Nếu là 100644 sẽ lỗi trên Linux
chmod +x app/gradlew
git update-index --chmod=+x app/gradlew
git commit -m "Enable execute permission for gradlew"
git ls-files --stage app/gradlew          # Phải thành 100755`
      }
    ],
    steps: [
      "Kiểm tra mode với <code>git ls-files --stage</code>.",
      "Vẫn nên giữ <code>chmod +x</code> trong Dockerfile/CI như lớp bảo vệ thứ hai."
    ]
  },
  {
    id: "debug-1",
    topic: "cicd-debug",
    category: "Debug",
    code: "Bottom-up Debug",
    question: "Phương pháp chẩn đoán từ dưới lên (Bottom-up) khi stack `Proxy -> App -> DB` không hoạt động?",
    context: "Trong hệ thống nhiều tầng, lỗi ở DB sẽ kéo theo hàng loạt stack trace giả ở App và 502 ở Nginx.",
    core: [
      "<strong>Thứ tự chuẩn:</strong> <code>docker compose ps</code> → xem log <code>db</code> → xem log <code>app</code> → xem log <code>proxy</code>.",
      "Đứng bên trong container proxy gọi thử sang app bằng <code>docker compose exec proxy wget -qO- http://app:8080/...</code> để tách lỗi Nginx khỏi lỗi App."
    ],
    example: "Chuỗi lệnh khoanh vùng lỗi nhanh trong 1 phút:",
    codeBlocks: [
      {
        label: "Debug theo chuỗi DB -> App -> Proxy",
        code: `docker compose ps
docker compose logs --tail=50 db
docker compose logs --tail=50 app
docker compose logs --tail=50 proxy
docker compose exec proxy wget -qO- http://app:8080/actuator/health`
      }
    ],
    steps: [
      "Đọc dòng lỗi đầu tiên (root cause), không hoảng loạn bởi stack trace dài bên dưới.",
      "Sửa từng lỗi một rồi kiểm chứng lại ngay."
    ]
  },
  {
    id: "debug-2",
    topic: "cicd-debug",
    category: "Debug",
    code: "4 Lỗi kinh điển",
    question: "4 lỗi cấu hình hay gặp nhất trong stack `Nginx -> Backend -> Database` và dấu hiệu nhận biết trong log?",
    context: "Sửa xong lỗi này lại lộ lỗi khác vì chưa đối chiếu hết luồng từ ngoài vào trong.",
    core: [
      "<strong>1. Lệch tên biến .env:</strong> Compose dùng <code>${DB_PASS}</code> trong khi <code>.env</code> đặt <code>DB_PASSWORD</code> → DB báo chưa đặt mật khẩu.",
      "<strong>2. Trùng cổng host:</strong> Cả <code>proxy</code> và <code>app</code> đều bind <code>8080</code> → lỗi <code>port is already allocated</code>.",
      "<strong>3. App gọi DB qua localhost:</strong> Đặt <code>DB_HOST=localhost</code> → <code>Connection to localhost:5432 refused</code>.",
      "<strong>4. Nginx proxy_pass sai port upstream:</strong> Trỏ <code>http://app:8081</code> khi app chạy <code>8080</code> → <code>502 Bad Gateway</code>."
    ],
    example: "Kiểm tra đồng bộ cấu hình trước khi chạy:",
    codeBlocks: [
      {
        label: "Soi cấu hình sau nội suy",
        code: `docker compose config
# Kiểm tra: Host :8080 -> Proxy :80 -> proxy_pass http://app:8080 -> DB_HOST=db:5432`
      }
    ],
    steps: [
      "Chạy <code>docker compose config</code> phát hiện ngay biến rỗng.",
      "Đối chiếu cổng từng chặng từ ngoài vào trong."
    ]
  },
  {
    id: "debug-3",
    topic: "cicd-debug",
    category: "Debug",
    code: "Port Conflict",
    question: "Xử lý lỗi `port is already allocated` hoặc `address already in use` trên Docker / Linux?",
    context: "Thường do một container test cũ hoặc project khác đang chiếm cùng cổng.",
    core: [
      "Dùng <code>docker ps</code> xem container nào đang giữ cổng; hoặc <code>ss -ltnp</code> xem tiến trình Linux giữ cổng.",
      "Dừng sạch stack cũ bằng <code>docker compose down</code> hoặc <code>docker rm -f &lt;tên&gt;</code>."
    ],
    example: "Truy vết & giải phóng cổng:",
    codeBlocks: [
      {
        label: "Tìm & giải phóng cổng bận",
        code: `docker ps --format "table {{.Names}}\\t{{.Ports}}"
ss -ltnp | grep :8080
docker rm -f <ten_container>`
      }
    ],
    steps: [
      "Luôn <code>docker compose down</code> khi chuyển qua chạy stack khác trên cùng cổng.",
      "Không kill tiến trình hệ thống khi chưa kiểm tra rõ PID thuộc dịch vụ nào."
    ]
  },
  {
    id: "debug-4",
    topic: "cicd-debug",
    category: "Debug",
    code: "Rate Limit & Push",
    question: "Xử lý lỗi Docker Hub `toomanyrequests: You have reached your pull rate limit` và `git push` bị từ chối lúc khởi tạo?",
    context: "Gặp nhiều trong mạng NAT dùng chung IP hoặc khi đẩy lịch sử Git có sẵn lên repo mới tạo sẵn README.",
    core: [
      "<strong>Docker rate limit:</strong> Chạy <code>docker login</code> bằng tài khoản Docker Hub cá nhân để tăng hạn mức pull.",
      "<strong>Git push rejected:</strong> Khi import lịch sử có sẵn lên repo mới, repo đích phải hoàn toàn rỗng (không tạo sẵn README/.gitignore). Tuyệt đối không force-push lên nhánh chung đang làm việc."
    ],
    example: "Đăng nhập Docker Hub & kiểm tra remote:",
    codeBlocks: [
      {
        label: "Login Docker Hub & kiểm tra Git remote",
        code: `docker login
git remote -v
git fetch origin && git status`
      }
    ],
    steps: [
      "Đăng nhập Docker Hub trước khi pull nhiều image trong môi trường dùng chung IP.",
      "Khi tạo repo mới để import code, luôn để trống 100%."
    ]
  },
  {
    id: "debug-5",
    topic: "cicd-debug",
    category: "Debug",
    code: "Actions Not Firing",
    question: "Đã push tệp workflow nhưng tab GitHub Actions không chạy — cần kiểm tra 4 điểm nào?",
    context: "Pipeline im lặng sau khi push code hoặc push tag.",
    core: [
      "<strong>1.</strong> Đường dẫn phải chính xác là <code>.github/workflows/*.yml</code>.",
      "<strong>2.</strong> Trong <em>Settings &rarr; Actions &rarr; General</em> đã bật <strong>Allow all actions and reusable workflows</strong>.",
      "<strong>3.</strong> Điều kiện <code>on:</code> (<code>branches</code> / <code>tags</code>) khớp đúng thứ bạn vừa push.",
      "<strong>4.</strong> Cú pháp YAML không bị lỗi thụt lề bằng Tab."
    ],
    example: "Kiểm tra nhanh file workflow & cú pháp YAML:",
    codeBlocks: [
      {
        label: "Kiểm tra file workflow hợp lệ",
        code: `git ls-files .github/workflows/
python3 -c "import yaml,glob; [yaml.safe_load(open(f)) for f in glob.glob('.github/workflows/*.yml')]; print('OK')"`
      }
    ],
    steps: [
      "Kiểm tra mục Actions trong tab Settings của repo.",
      "Nếu trigger theo tag, nhớ chạy <code>git push origin &lt;tag&gt;</code>."
    ]
  },

  /* ===================== 4. FRONTEND REACT ===================== */
  {
    id: "react-1",
    topic: "react",
    category: "React",
    code: "State & Immutability",
    question: "Vì sao KHÔNG được sửa trực tiếp state (array/object) trong React, và cách cập nhật state bất biến + dùng `key` đúng?",
    context: "Gặp lỗi gõ `items.push(newItem); setItems(items);` nhưng giao diện không render lại, hoặc dùng index làm `key` làm mất dữ liệu input khi xoá dòng.",
    core: [
      "React so sánh state theo tham chiếu nông (<code>Object.is</code>). Nếu mutate trực tiếp cùng một object/array, tham chiếu không đổi nên React bỏ qua re-render.",
      "Luôn tạo bản sao mới bằng spread (<code>[...prev, item]</code>, <code>{...prev, name}</code>), <code>map</code>, hoặc <code>filter</code>; dùng functional update <code>setCount(c => c + 1)</code> khi state mới phụ thuộc state cũ.",
      "<strong><code>key</code> trong danh sách:</strong> Phải dùng ID duy nhất và ổn định (như <code>item.id</code>), tránh dùng index mảng nếu danh sách có thêm/xoá/sắp xếp."
    ],
    example: "Cập nhật mảng và object lồng nhau đúng chuẩn bất biến:",
    codeBlocks: [
      {
        label: "Immutable state updates trong React",
        code: `// Thêm item vào mảng:
setTasks((prev) => [...prev, newTask]);

// Cập nhật 1 thuộc tính của item theo id:
setTasks((prev) =>
  prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
);

// Xoá item:
setTasks((prev) => prev.filter((t) => t.id !== id));

// Render list với key ổn định:
{tasks.map((task) => <TaskRow key={task.id} task={task} />)}`
      }
    ],
    steps: [
      "Tuyệt đối không dùng <code>push</code>, <code>splice</code>, <code>sort</code> trực tiếp trên state hiện tại.",
      "Dùng functional updater <code>prev => ...</code> khi cập nhật nhiều lần liên tiếp hoặc bên trong closure."
    ]
  },
  {
    id: "react-2",
    topic: "react",
    category: "React",
    code: "useEffect & Cleanup",
    question: "Cách dùng `useEffect` gọi API an toàn: tránh vòng lặp vô hạn, tránh race condition và dọn dẹp khi component unmount?",
    context: "Lỗi kinh điển: quên dependency array làm component gọi API liên tục treo trình duyệt, hoặc chuyển trang nhanh gây cập nhật nhầm dữ liệu cũ.",
    core: [
      "<strong>Dependency array:</strong> <code>[]</code> chạy 1 lần lúc mount; <code>[id]</code> chạy lại mỗi khi <code>id</code> đổi; bỏ hẳn mảng sẽ chạy sau MỌI lần render (rất dễ gây vòng lặp vô hạn nếu bên trong có <code>setState</code>).",
      "<strong>Cleanup function (<code>return () => ...</code>):</strong> Chạy trước khi effect chạy lại lần kế tiếp và khi component unmount — dùng để huỷ <code>setInterval</code>, event listener, hoặc huỷ HTTP request bằng <code>AbortController</code>."
    ],
    example: "Fetch dữ liệu theo userId kèm AbortController tránh race condition:",
    codeBlocks: [
      {
        label: "useEffect + AbortController + Cleanup",
        code: `useEffect(() => {
  const controller = new AbortController();
  setLoading(true);
  setError(null);

  fetch(\`/api/users/\${userId}\`, { signal: controller.signal })
    .then((res) => {
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return res.json();
    })
    .then((data) => setUser(data))
    .catch((err) => {
      if (err.name !== "AbortError") setError(err.message);
    })
    .finally(() => setLoading(false));

  return () => controller.abort();
}, [userId]);`
      }
    ],
    steps: [
      "Mọi biến state/props đọc bên trong <code>useEffect</code> đều phải có mặt trong dependency array.",
      "Luôn có hàm cleanup cho timer, subscription và fetch async."
    ]
  },
  {
    id: "react-3",
    topic: "react",
    category: "React",
    code: "Forms & Async UI",
    question: "Xử lý Form chuẩn trong React: Controlled Component, Validation và quản lý 3 trạng thái Loading / Error / Empty?",
    context: "Người dùng bấm nút Lưu liên tục tạo ra 3 request trùng nhau, hoặc trang bị crash trắng khi dữ liệu API trả về rỗng/lỗi.",
    core: [
      "<strong>Controlled Component:</strong> Giá trị input do React state quản lý (<code>value={form.name}</code> + <code>onChange</code>), giúp validate realtime và reset form dễ dàng.",
      "<strong>Chống double-submit:</strong> Khóa nút submit (<code>disabled={submitting}</code>) trong lúc chờ API trả về.",
      "Luôn thiết kế đủ 4 trạng thái giao diện: <em>Loading</em> (đang tải), <em>Error</em> (báo lỗi rõ + nút thử lại), <em>Empty</em> (không có dữ liệu), và <em>Success</em>."
    ],
    example: "Form submit async an toàn với trạng thái lỗi và loading:",
    codeBlocks: [
      {
        label: "Controlled Form + Double-submit guard",
        code: `const [name, setName] = useState("");
const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState("");

async function handleSubmit(e) {
  e.preventDefault();
  if (!name.trim()) return setError("Tên không được để trống");

  setSubmitting(true);
  setError("");
  try {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() })
    });
    if (!res.ok) throw new Error("Tạo thất bại");
    setName("");
  } catch (err) {
    setError(err.message);
  } finally {
    setSubmitting(false);
  }
}`
      }
    ],
    steps: [
      "Luôn gọi <code>e.preventDefault()</code> trong <code>onSubmit</code>.",
      "Validate cả ở Frontend (UX nhanh) lẫn Backend (bảo mật)."
    ]
  },
  {
    id: "react-4",
    topic: "react",
    category: "React",
    code: "Auth & Interceptor",
    question: "Cách Frontend React giao tiếp REST API có JWT: gắn Bearer token, xử lý CORS và tự động Refresh Token khi gặp 401?",
    context: "Khi Access Token hết hạn (15 phút), API trả về 401 Unauthorized; người dùng không nên bị đá ra màn hình đăng nhập nếu Refresh Token vẫn còn hạn.",
    core: [
      "<strong>Request Interceptor (Axios/Fetch wrapper):</strong> Tự động đính kèm header <code>Authorization: Bearer &lt;accessToken&gt;</code> vào mọi request cần xác thực.",
      "<strong>Response Interceptor:</strong> Khi gặp <code>401</code> (và chưa từng retry), gọi <code>/api/auth/refresh</code> một lần duy nhất (dùng hàng đợi hoặc biến promise dùng chung nếu nhiều API cùng fail 401 lúc đó), lưu Access Token mới rồi thực thi lại request ban đầu.",
      "Nếu refresh cũng fail (401/403) → xoá token và điều hướng về <code>/login</code>. Lưu ý CORS khi gửi HttpOnly cookie cần <code>withCredentials: true</code>."
    ],
    example: "Axios Response Interceptor xử lý 401 & retry chuẩn:",
    codeBlocks: [
      {
        label: "apiClient.js (Axios Interceptor)",
        code: `api.interceptors.request.use((config) => {
  const token = tokenStore.getAccessToken();
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const { data } = await axios.post("/api/auth/refresh", {}, { withCredentials: true });
        tokenStore.setAccessToken(data.accessToken);
        original.headers.Authorization = \`Bearer \${data.accessToken}\`;
        return api(original);
      } catch {
        tokenStore.clear();
        window.location.assign("/login");
      }
    }
    return Promise.reject(err);
  }
);`
      }
    ],
    steps: [
      "Luôn gắn cờ <code>_retry = true</code> để tránh vòng lặp vô hạn khi chính API refresh trả 401.",
      "Nếu nhiều request song song bị 401 cùng lúc, dùng chung một <code>refreshPromise</code>."
    ]
  },
  {
    id: "react-5",
    topic: "react",
    category: "React",
    code: "State & Performance",
    question: "Khi nào cần Lifting State Up / Context API, và khi nào mới nên dùng `useMemo`, `useCallback`, `React.memo`?",
    context: "Lạm dụng `useMemo`/`useCallback` khắp nơi làm code rối và tốn thêm bộ nhớ mà không nhanh hơn, trong khi prop-drilling 5 cấp làm app khó bảo trì.",
    core: [
      "<strong>Lifting State Up:</strong> Khi 2 component anh em cần chia sẻ/đồng bộ dữ liệu, đưa state lên cha chung gần nhất.",
      "<strong>Context API:</strong> Dùng cho dữ liệu toàn cục ít thay đổi tần suất cao (Theme, Auth User, Ngôn ngữ). Nếu state đổi liên tục (như gõ phím, animation), tách Context nhỏ hoặc dùng Zustand/Redux.",
      "<strong>Tối ưu render:</strong> Chỉ dùng <code>useMemo</code> cho phép tính thực sự nặng hoặc giữ ổn định tham chiếu truyền xuống component con đã bọc <code>React.memo</code> (kèm <code>useCallback</code> cho callback)."
    ],
    example: "Giữ ổn định tham chiếu khi truyền xuống list con được memo hóa:",
    codeBlocks: [
      {
        label: "useMemo + useCallback đúng ngữ cảnh",
        code: `const filtered = useMemo(
  () => products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
  [products, query]
);

const handleDelete = useCallback((id) => {
  setProducts((prev) => prev.filter((p) => p.id !== id));
}, []);

return <ProductTable items={filtered} onDelete={handleDelete} />;`
      }
    ],
    steps: [
      "Đo hiệu năng bằng React DevTools Profiler trước khi tối ưu.",
      "Ưu tiên tách component nhỏ và đẩy state xuống gần nơi sử dụng nhất."
    ]
  },
  {
    id: "react-6",
    topic: "react",
    category: "React",
    code: "Protected Routes",
    question: "Cách tổ chức Routing và Protected Route phân quyền theo Role trong React Router?",
    context: "Người dùng chưa đăng nhập hoặc không phải ADMIN gõ thẳng URL `/admin` trên trình duyệt phải bị chặn và chuyển hướng hợp lý.",
    core: [
      "Tạo wrapper component (như <code>&lt;ProtectedRoute allowedRoles={['ADMIN']} /&gt;</code>) kiểm tra trạng thái đăng nhập (đợi <code>authLoading</code> xong mới quyết định!) và role.",
      "Lưu ý bảo mật: Bảo vệ Route ở React chỉ phục vụ <strong>UX</strong> (ẩn giao diện), người dùng vẫn có thể gọi thẳng API — <strong>Backend bắt buộc phải kiểm tra quyền lại một lần nữa</strong>."
    ],
    example: "ProtectedRoute dùng Outlet của React Router:",
    codeBlocks: [
      {
        label: "ProtectedRoute.jsx",
        code: `function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p>Đang kiểm tra phiên đăng nhập...</p>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }
  return <Outlet />;
}`
      }
    ],
    steps: [
      "Dùng <code>replace</code> khi redirect để nút Back trình duyệt không quay lại trang bị chặn.",
      "Khi deploy SPA (Nginx), nhớ cấu hình <code>try_files $uri /index.html;</code> để F5 ở đường dẫn con không bị 404."
    ]
  },

  /* ===================== 5. BACKEND SPRING BOOT ===================== */
  {
    id: "sb-1",
    topic: "springboot",
    category: "Spring Boot",
    code: "Architecture & DI",
    question: "Kiến trúc phân tầng (Controller → Service → Repository) và lý do nên dùng Constructor Injection trong Spring Boot?",
    context: "Viết code truy vấn DB trực tiếp trong Controller hoặc dùng `@Autowired` trên field khiến code khó viết Unit Test và dễ bị NullPointerException.",
    core: [
      "<strong>Phân tầng rõ trách nhiệm (SRP):</strong> <code>Controller</code> chỉ nhận HTTP/validate DTO/trả Status Code; <code>Service</code> chứa logic nghiệp vụ &amp; <code>@Transactional</code>; <code>Repository</code> giao tiếp DB; dùng <strong>DTO</strong> tách biệt với <strong>Entity</strong> để không lộ cấu trúc DB.",
      "<strong>Constructor Injection:</strong> Khai báo dependency là <code>private final</code> (kết hợp <code>@RequiredArgsConstructor</code> của Lombok) giúp bắt buộc đủ dependency lúc khởi tạo, bất biến và dễ truyền Mock khi test mà không cần bật Spring Context."
    ],
    example: "Service chuẩn dùng Constructor Injection + DTO:",
    codeBlocks: [
      {
        label: "ProductService.java",
        code: `@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public ProductResponse getById(Long id) {
        Product p = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + id));
        return ProductResponse.from(p);
    }
}`
      }
    ],
    steps: [
      "Không bao giờ trả trực tiếp JPA <code>@Entity</code> ra API nếu thực thể có mật khẩu hoặc quan hệ lồng nhau (dễ gây lỗi tuần tự hoá vòng lặp JSON).",
      "Ưu tiên <code>private final</code> + Constructor Injection thay cho field <code>@Autowired</code>."
    ]
  },
  {
    id: "sb-2",
    topic: "springboot",
    category: "Spring Boot",
    code: "RESTful API",
    question: "Thiết kế RESTful API chuẩn: URI danh từ, tính Idempotent của HTTP Methods và chọn đúng HTTP Status Code?",
    context: "Tránh thiết kế kiểu RPC như `POST /createStudent`, `GET /getAllStudents`, hay mọi lỗi đều trả `200 OK` kèm `{error: true}`.",
    core: [
      "<strong>URI biểu diễn tài nguyên (danh từ số nhiều):</strong> <code>GET /api/students</code>, <code>POST /api/students</code>, <code>PUT /api/students/{id}</code>, <code>PATCH /api/students/{id}</code>, <code>DELETE /api/students/{id}</code>.",
      "<strong>Idempotent:</strong> <code>GET</code> (Safe &amp; Idempotent), <code>PUT</code> &amp; <code>DELETE</code> (Idempotent — gọi nhiều lần cùng kết quả trạng thái cuối), <code>POST</code> (Không idempotent — mỗi lần tạo 1 bản ghi mới).",
      "<strong>Status Code chuẩn:</strong> <code>200 OK</code>, <code>201 Created</code> (+ header <code>Location</code>), <code>204 No Content</code> (DELETE), <code>400 Bad Request</code> (validate sai), <code>401 Unauthorized</code> (chưa đăng nhập), <code>403 Forbidden</code> (thiếu quyền), <code>404 Not Found</code>, <code>409 Conflict</code> (trùng email/username)."
    ],
    example: "Controller trả về đúng 201 Created + Location và 204 No Content:",
    codeBlocks: [
      {
        label: "StudentController.java",
        code: `@PostMapping
public ResponseEntity<StudentDto> create(@Valid @RequestBody CreateStudentReq req) {
    StudentDto created = studentService.create(req);
    URI location = ServletUriComponentsBuilder.fromCurrentRequest()
        .path("/{id}").buildAndExpand(created.id()).toUri();
    return ResponseEntity.created(location).body(created);
}

@DeleteMapping("/{id}")
public ResponseEntity<Void> delete(@PathVariable Long id) {
    studentService.delete(id);
    return ResponseEntity.noContent().build();
}`
      }
    ],
    steps: [
      "Phân biệt rõ <code>PUT</code> (cập nhật toàn bộ resource) và <code>PATCH</code> (cập nhật một phần).",
      "Phân biệt <code>401</code> (chưa xác thực danh tính) với <code>403</code> (đã biết là ai nhưng không có quyền)."
    ]
  },
  {
    id: "sb-3",
    topic: "springboot",
    category: "Spring Boot",
    code: "Validation & Advice",
    question: "Cách validate dữ liệu đầu vào với `@Valid` và gom xử lý lỗi tập trung bằng `@RestControllerAdvice`?",
    context: "Viết `try-catch` lặp lại trong hàng chục Controller làm mã nguồn phình to và mỗi API trả về một kiểu JSON lỗi khác nhau.",
    core: [
      "Gắn Bean Validation (<code>@NotBlank</code>, <code>@Email</code>, <code>@Min</code>, <code>@Size</code>) lên Request DTO và đặt <code>@Valid</code> ở tham số <code>@RequestBody</code> — Spring tự ném <code>MethodArgumentNotValidException</code> nếu sai.",
      "Dùng một class đánh dấu <code>@RestControllerAdvice</code> chứa các method <code>@ExceptionHandler</code> để bắt từng loại Custom Exception (như <code>ResourceNotFoundException</code>) và trả về cấu trúc JSON lỗi đồng nhất."
    ],
    example: "GlobalExceptionHandler xử lý cả lỗi nghiệp vụ lẫn lỗi @Valid:",
    codeBlocks: [
      {
        label: "GlobalExceptionHandler.java",
        code: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ErrorResponse("NOT_FOUND", ex.getMessage(), Instant.now()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors()
            .forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));
        return ResponseEntity.badRequest().body(errors);
    }
}`
      }
    ],
    steps: [
      "Tạo Custom Exception rõ nghĩa kế thừa <code>RuntimeException</code> thay vì <code>throw new Exception()</code> chung chung.",
      "Không bao giờ trả raw stack trace ra JSON ở môi trường Production (chỉ log ở server)."
    ]
  },
  {
    id: "sb-4",
    topic: "springboot",
    category: "Spring Boot",
    code: "AOP & Logging",
    question: "Ứng dụng Spring AOP tách các mối quan tâm xuyên suốt (Cross-cutting Concerns) và cấu hình Logging chuẩn với SLF4J + MDC?",
    context: "Không dùng `System.out.println()` trong production vì thiếu timestamp, thiếu log level, không ghi ra file và làm chậm I/O đồng bộ.",
    core: [
      "<strong>Spring AOP:</strong> Tách logging, đo hiệu năng, kiểm tra quyền ra khỏi nghiệp vụ chính qua <code>@Aspect</code>, <code>PointCut</code> (chỉ vị trí áp dụng) và <code>Advice</code> (<code>@Before</code>, <code>@AfterReturning</code>, <code>@Around</code>).",
      "<strong>SLF4J + Lombok (<code>@Slf4j</code>):</strong> 5 mức log từ chi tiết đến nghiêm trọng: <code>TRACE</code> &rarr; <code>DEBUG</code> (chỉ Dev) &rarr; <code>INFO</code> &rarr; <code>WARN</code> &rarr; <code>ERROR</code>.",
      "<strong>MDC (Mapped Diagnostic Context):</strong> Gắn <code>requestId</code> / <code>userId</code> cho từng HTTP request trong Filter để truy vết toàn bộ log của một lượt gọi giữa hàng nghìn log đồng thời."
    ],
    example: "Aspect đo thời gian chạy bằng Custom Annotation @TrackTime + @Slf4j:",
    codeBlocks: [
      {
        label: "PerformanceAspect.java",
        code: `@Aspect
@Component
@Slf4j
public class PerformanceAspect {

    @Around("@annotation(com.example.annotation.TrackTime)")
    public Object measure(ProceedingJoinPoint pjp) throws Throwable {
        long start = System.currentTimeMillis();
        try {
            return pjp.proceed();
        } finally {
            long elapsed = System.currentTimeMillis() - start;
            log.info("Method {} executed in {} ms", pjp.getSignature().toShortString(), elapsed);
        }
    }
}`
      }
    ],
    steps: [
      "Khi log lỗi, luôn truyền cả exception object: <code>log.error(\"Lỗi xử lý đơn {}:\", orderId, ex);</code> để giữ nguyên stack trace.",
      "Dùng JSON logging (Logstash encoder) khi đẩy log về hệ thống tập trung (ELK/Loki)."
    ]
  },
  {
    id: "sb-5",
    topic: "springboot",
    category: "Spring Boot",
    code: "Unit Test 3 tầng",
    question: "Phân biệt chiến lược Unit Test cho 3 tầng Repository (`@DataJpaTest`), Service (`Mockito`) và Controller (`@WebMvcTest`)?",
    context: "Chạy toàn bộ `@SpringBootTest` + DB thật cho mỗi test case khiến bộ test chạy hàng phút và dễ hỏng do dữ liệu bẩn.",
    core: [
      "Viết test theo cấu trúc <strong>Given – When – Then</strong>.",
      "<strong>Repository (<code>@DataJpaTest</code>):</strong> Chỉ load JPA + H2 in-memory DB, tự động rollback sau mỗi test.",
      "<strong>Service (<code>@ExtendWith(MockitoExtension.class)</code>):</strong> KHÔNG bật Spring Context, KHÔNG chạm DB — dùng <code>@Mock</code> cho Repository và <code>@InjectMocks</code> cho Service.",
      "<strong>Controller (<code>@WebMvcTest(XController.class)</code>):</strong> Chỉ load Web layer + <code>MockMvc</code> để test routing, status code, JSON serialization và validation, mock Service bằng <code>@MockBean</code> / <code>@MockitoBean</code>."
    ],
    example: "Unit Test tầng Service (không chạm DB) theo Given-When-Then:",
    codeBlocks: [
      {
        label: "UserServiceTest.java",
        code: `@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock private UserRepository userRepository;
    @InjectMocks private UserService userService;

    @Test
    void getUser_WhenNotExist_ShouldThrowNotFound() {
        // Given
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        // When & Then
        assertThrows(ResourceNotFoundException.class, () -> userService.getById(99L));
        verify(userRepository).findById(99L);
    }
}`
      }
    ],
    steps: [
      "Đo độ bao phủ bằng <strong>JaCoCo</strong> (loại trừ DTO/Entity/Config khỏi báo cáo để con số phản ánh đúng business logic).",
      "Luôn test cả Happy Case lẫn Edge Case / Exception Case."
    ]
  },
  {
    id: "sb-6",
    topic: "springboot",
    category: "Spring Boot",
    code: "Security & JWT",
    question: "Cấu hình `SecurityFilterChain` cho REST API dùng JWT (Spring Security 6 / Boot 3.x) gồm những điểm chốt nào?",
    context: "Mặc định khi thêm `spring-boot-starter-security`, mọi endpoint bị chặn bởi trang `/login` stateful và CSRF protection khiến `POST` API từ React bị lỗi 403.",
    core: [
      "<strong>4 cấu hình cốt lõi cho JWT Stateless API:</strong> (1) Tắt CSRF (<code>csrf.disable()</code>); (2) Bật CORS cho phép domain Frontend; (3) Đặt <code>SessionCreationPolicy.STATELESS</code>; (4) Chèn custom <code>JwtAuthenticationFilter</code> (kế thừa <code>OncePerRequestFilter</code>) đứng <strong>trước</strong> <code>UsernamePasswordAuthenticationFilter</code>.",
      "Mật khẩu bắt buộc hash một chiều bằng <code>BCryptPasswordEncoder</code>.",
      "Phân quyền chi tiết bằng <code>requestMatchers(...).hasRole(\"ADMIN\")</code> hoặc Method Security <code>@EnableMethodSecurity</code> + <code>@PreAuthorize(\"hasRole('ADMIN') or #id == authentication.principal.id\")</code>."
    ],
    example: "SecurityConfig chuẩn Spring Boot 3.x:",
    codeBlocks: [
      {
        label: "SecurityConfig.java",
        code: `@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {
    private final JwtAuthFilter jwtAuthFilter;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**", "/actuator/health").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
}`
      }
    ],
    steps: [
      "Lưu ý <code>hasRole(\"ADMIN\")</code> tự thêm tiền tố <code>ROLE_</code> khi so với authority trong DB, còn <code>hasAuthority(\"ROLE_ADMIN\")</code> so khớp chính xác chuỗi.",
      "Secret Key ký JWT (HS256/HS512) phải dài tối thiểu 256 bit và đọc từ biến môi trường."
    ]
  },
  {
    id: "sb-7",
    topic: "springboot",
    category: "Spring Boot",
    code: "Access & Refresh",
    question: "Tại sao phải tách Access Token (ngắn hạn) + Refresh Token (lưu DB/HttpOnly Cookie) và cách Revoke khi đăng xuất?",
    context: "Access Token là JWT stateless nên khi người dùng bấm Logout hoặc bị lộ token, server không thể thu hồi trực tiếp nếu không có cơ chế kiểm soát.",
    core: [
      "<strong>Access Token:</strong> Sống ngắn (5–30 phút), gửi kèm mỗi request qua <code>Authorization: Bearer ...</code>, không lưu DB để verify nhanh.",
      "<strong>Refresh Token:</strong> Sống dài (vài ngày/tuần), lưu trong <strong>Database</strong> (hoặc Redis) gắn với user và cờ <code>revoked</code>, gửi về client qua <strong>HttpOnly Cookie</strong> (chống XSS đọc trộm).",
      "<strong>Thu hồi (Revoke):</strong> Đánh dấu <code>revoked = true</code> cho Refresh Token trong DB khi logout/đổi mật khẩu; với Access Token đang còn vài phút hiệu lực có thể kết hợp danh sách đen <code>jti</code> trên Redis (TTL bằng thời gian còn lại) hoặc <code>tokenVersion</code>."
    ],
    example: "Xác thực & xoay vòng Refresh Token ở Service:",
    codeBlocks: [
      {
        label: "RefreshTokenService.java (logic cốt lõi)",
        code: `public RefreshToken verifyUsable(String tokenStr) {
    RefreshToken rt = refreshTokenRepo.findByToken(tokenStr)
        .orElseThrow(() -> new UnauthorizedException("Refresh token không tồn tại"));
    if (rt.isRevoked() || rt.getExpiryDate().isBefore(Instant.now())) {
        throw new UnauthorizedException("Phiên đăng nhập đã hết hạn hoặc bị thu hồi");
    }
    return rt;
}`
      }
    ],
    steps: [
      "Khi đổi mật khẩu hoặc phát hiện bất thường, gọi <code>revokeAllByUser(userId)</code>.",
      "Luôn đặt TTL ngắn cho Access Token để giới hạn thiệt hại tối đa nếu token bị lộ."
    ]
  },
  {
    id: "sb-8",
    topic: "springboot",
    category: "Spring Boot",
    code: "SOLID & Patterns",
    question: "Áp dụng thực tế các nguyên lý SOLID và Design Pattern (Singleton, Factory, Adapter, Strategy) trong Spring Boot?",
    context: "Không học thuộc định nghĩa suông: biết cách thiết kế code dễ mở rộng (ví dụ thêm cổng thanh toán MoMo/VNPay mà không sửa code cũ).",
    core: [
      "<strong>DIP + OCP + Strategy Pattern:</strong> Service phụ thuộc vào Interface (<code>PaymentGateway</code>) thay vì class cụ thể. Muốn thêm phương thức thanh toán mới chỉ cần tạo class mới <code>@Service</code> implement interface đó — Spring tự inject vào <code>Map&lt;String, PaymentGateway&gt;</code>.",
      "<strong>Singleton:</strong> Mặc định mọi <code>@Bean</code> / <code>@Service</code> trong Spring là Singleton trong ApplicationContext (chú ý <strong>không lưu trạng thái mutable theo user</strong> ở field của Service!).",
      "<strong>Adapter:</strong> Bọc SDK bên thứ 3 (như thư viện thanh toán/AI) thành interface thống nhất của hệ thống để dễ đổi nhà cung cấp."
    ],
    example: "Tự động chọn Strategy qua Spring Map Injection (loại bỏ chuỗi if-else dài):",
    codeBlocks: [
      {
        label: "PaymentService dùng Map Injection (OCP + DIP)",
        code: `public interface PaymentGateway { void pay(long amount); }

@Service("VNPAY") public class VnPayGateway implements PaymentGateway { ... }
@Service("MOMO")  public class MomoGateway  implements PaymentGateway { ... }

@Service
@RequiredArgsConstructor
public class CheckoutService {
    private final Map<String, PaymentGateway> gateways;

    public void checkout(String method, long amount) {
        PaymentGateway gw = Optional.ofNullable(gateways.get(method))
            .orElseThrow(() -> new BadRequestException("Unsupported method"));
        gw.pay(amount);
    }
}`
      }
    ],
    steps: [
      "Thấy chuỗi <code>if/else</code> hoặc <code>switch</code> dài theo loại đối tượng → cân nhắc chuyển sang Strategy + Map Injection.",
      "Giữ Service stateless để tránh lỗi race condition khi nhiều request chạy đồng thời trên Singleton bean."
    ]
  },

  /* ===================== 6. DATABASE MYSQL ===================== */
  {
    id: "mysql-1",
    topic: "mysql",
    category: "MySQL",
    code: "Schema & Types",
    question: "Những nguyên tắc vàng khi thiết kế bảng MySQL (InnoDB): khoá chính, khoá ngoại, kiểu dữ liệu tiền tệ & thời gian?",
    context: "Dùng `FLOAT`/`DOUBLE` lưu tiền gây sai số thập phân (0.1 + 0.2 = 0.30000000000000004), còn thiếu `INDEX` ở khoá ngoại làm JOIN chậm dần theo thời gian.",
    core: [
      "<strong>Engine & Charset:</strong> Luôn dùng <code>InnoDB</code> (hỗ trợ Transaction ACID &amp; Foreign Key) và charset <code>utf8mb4</code> (lưu đủ tiếng Việt + emoji).",
      "<strong>Kiểu dữ liệu chuẩn:</strong> Tiền tệ dùng <code>DECIMAL(15,2)</code> (hoặc <code>BIGINT</code> lưu đơn vị nhỏ nhất); ID dùng <code>BIGINT UNSIGNED AUTO_INCREMENT</code>; cờ boolean dùng <code>TINYINT(1)</code>; thời gian dùng <code>TIMESTAMP</code> hoặc <code>DATETIME(6)</code>.",
      "Tạo <code>INDEX</code> cho các cột thường xuất hiện trong <code>WHERE</code>, <code>JOIN ON</code>, <code>ORDER BY</code> (lưu ý tránh index bừa bãi lên bảng ghi quá nhiều)."
    ],
    example: "Tạo bảng orders chuẩn InnoDB có Foreign Key & Composite Index:",
    codeBlocks: [
      {
        label: "DDL MySQL chuẩn Production",
        code: `CREATE TABLE orders (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    total_amount DECIMAL(15, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_orders_user_status (user_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`
      }
    ],
    steps: [
      "Không bao giờ dùng <code>FLOAT</code>/<code>DOUBLE</code> cho tiền bạc hoặc số liệu tài chính.",
      "Với Composite Index <code>(a, b)</code>, MySQL tận dụng tốt cho truy vấn lọc <code>a</code> hoặc <code>a AND b</code> (quy tắc Leftmost Prefix)."
    ]
  },
  {
    id: "mysql-2",
    topic: "mysql",
    category: "MySQL / JDBC",
    code: "SQL Injection",
    question: "Phân biệt `Statement`, `PreparedStatement` và `CallableStatement` trong JDBC — vì sao `PreparedStatement` chống được SQL Injection?",
    context: "Nối chuỗi SQL kiểu `\"SELECT * FROM users WHERE name='\" + input + \"'\"` cho phép kẻ tấn công nhập `' OR '1'='1` để đọc sạch bảng.",
    core: [
      "<strong>Statement:</strong> Ghép chuỗi SQL trực tiếp → <strong>rất dễ bị SQL Injection</strong>, database phải biên dịch lại câu lệnh mỗi lần chạy.",
      "<strong>PreparedStatement:</strong> Dùng dấu <code>?</code> làm placeholder. SQL và dữ liệu tham số được gửi tách biệt — database biên dịch cấu trúc câu SQL trước, dữ liệu truyền vào chỉ được xử lý như giá trị thuần túy chứ không thể biến thành cú pháp lệnh SQL.",
      "<strong>CallableStatement:</strong> Chuyên dùng để gọi Stored Procedure biên dịch sẵn trong DB, hỗ trợ cả tham số <code>IN</code>, <code>OUT</code>, <code>INOUT</code>."
    ],
    example: "Truy vấn an toàn bằng PreparedStatement (và tránh lỗi tương tự ở JPQL/Native Query):",
    codeBlocks: [
      {
        label: "PreparedStatement & CallableStatement",
        code: `// AN TOÀN với PreparedStatement (index tham số bắt đầu từ 1):
String sql = "SELECT id, email FROM users WHERE email = ? AND status = ?";
try (PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, emailInput);
    ps.setString(2, "ACTIVE");
    try (ResultSet rs = ps.executeQuery()) { /* ... */ }
}

// Trong Spring Data JPA (@Query): luôn dùng :paramName thay vì nối chuỗi +`
      }
    ],
    steps: [
      "Dùng <code>try-with-resources</code> để tự động đóng <code>ResultSet</code>, <code>PreparedStatement</code>, <code>Connection</code> theo đúng thứ tự ngược lại.",
      "Áp dụng cùng nguyên tắc cho Native SQL / JPQL: luôn dùng bind parameter <code>:name</code>."
    ]
  },
  {
    id: "mysql-3",
    topic: "mysql",
    category: "MySQL / TX",
    code: "Transaction & ACID",
    question: "4 tính chất ACID của Transaction, cơ chế `setAutoCommit(false)` và lưu ý quan trọng với `@Transactional` trong Spring Boot?",
    context: "Nghiệp vụ chuyển tiền (trừ tài khoản A + cộng tài khoản B) không được phép dừng ở trạng thái chỉ trừ tiền mà chưa cộng.",
    core: [
      "<strong>ACID:</strong> <em>Atomicity</em> (tất cả hoặc không gì), <em>Consistency</em> (dữ liệu hợp lệ trước &amp; sau), <em>Isolation</em> (các giao dịch đồng thời không làm nhiễu nhau), <em>Durability</em> (đã commit là lưu vĩnh viễn).",
      "Trong JDBC thuần, <code>autoCommit</code> mặc định là <code>true</code> (mỗi lệnh SQL commit ngay). Phải gọi <code>conn.setAutoCommit(false)</code> → chạy các lệnh → thành công thì <code>conn.commit()</code>, lỗi thì <code>conn.rollback()</code> trong <code>catch</code>.",
      "<strong>Bẫy Spring <code>@Transactional</code>:</strong> Mặc định Spring chỉ rollback khi gặp <strong>Unchecked Exception</strong> (<code>RuntimeException</code> / <code>Error</code>), KHÔNG tự rollback với Checked Exception trừ khi khai báo <code>@Transactional(rollbackFor = Exception.class)</code>; và gọi tự thân (self-invocation <code>this.methodB()</code>) trong cùng class sẽ bỏ qua proxy <code>@Transactional</code>!"
    ],
    example: "Mẫu JDBC Transaction an toàn và @Transactional trong Spring:",
    codeBlocks: [
      {
        label: "Spring @Transactional chuẩn",
        code: `@Service
public class TransferService {
    @Transactional(rollbackFor = Exception.class)
    public void transfer(Long fromId, Long toId, BigDecimal amount) {
        accountRepo.debit(fromId, amount);
        accountRepo.credit(toId, amount); // Nếu lỗi bất kỳ -> rollback cả debit
    }
}`
      }
    ],
    steps: [
      "Đặt <code>@Transactional(readOnly = true)</code> cho các hàm chỉ đọc dữ liệu để tối ưu Hibernate dirty-checking.",
      "Tránh gọi API bên ngoài (HTTP/AI) kéo dài bên trong một database transaction để không giữ lock DB quá lâu."
    ]
  },
  {
    id: "mysql-4",
    topic: "mysql",
    category: "MySQL",
    code: "Isolation Levels",
    question: "Phân biệt 3 lỗi đọc đồng thời (Dirty Read, Non-repeatable Read, Phantom Read) và mức cô lập mặc định của MySQL InnoDB?",
    context: "Khi hàng nghìn request chạy song song trên cùng bảng tồn kho/số dư, dữ liệu đọc ra có thể sai lệch nếu mức cô lập quá lỏng.",
    core: [
      "<strong>Dirty Read:</strong> Đọc dữ liệu chưa commit của transaction khác (nếu bên kia rollback thì dữ liệu đọc được là giả).",
      "<strong>Non-repeatable Read:</strong> Trong cùng 1 transaction, đọc cùng 1 dòng 2 lần ra 2 giá trị khác nhau do transaction khác vừa <code>UPDATE</code> &amp; commit.",
      "<strong>Phantom Read:</strong> Trong cùng 1 transaction, chạy lại cùng câu <code>SELECT WHERE ...</code> xuất hiện thêm/bớt dòng do transaction khác vừa <code>INSERT</code>/<code>DELETE</code> &amp; commit.",
      "<strong>4 mức cô lập:</strong> <code>READ UNCOMMITTED</code> → <code>READ COMMITTED</code> (chặn Dirty) → <code>REPEATABLE READ</code> (<strong>mặc định của MySQL InnoDB</strong>, chặn cả Non-repeatable) → <code>SERIALIZABLE</code> (an toàn nhất nhưng chậm nhất)."
    ],
    example: "Kiểm tra mức cô lập hiện tại và xử lý trừ tồn kho an toàn (Lock / Atomic Update):",
    codeBlocks: [
      {
        label: "Kiểm tra Isolation & cập nhật tồn kho an toàn",
        code: `-- Xem isolation level hiện tại của MySQL:
SELECT @@transaction_isolation;

-- Cách cập nhật tồn kho an toàn chống Race Condition (Atomic UPDATE):
UPDATE products
SET stock = stock - 1
WHERE id = ? AND stock >= 1;`
      }
    ],
    steps: [
      "Khi xử lý trừ tiền / trừ tồn kho đồng thời cao, dùng <code>Atomic UPDATE ... WHERE stock >= qty</code> hoặc <code>SELECT ... FOR UPDATE</code> (Pessimistic Lock) / <code>@Version</code> (Optimistic Lock)."
    ]
  },
  {
    id: "mysql-5",
    topic: "mysql",
    category: "MySQL / JPA",
    code: "N+1 & EXPLAIN",
    question: "Lỗi `N+1 Query` trong Spring Data JPA là gì, cách phát hiện và dùng `EXPLAIN` kiểm tra Index trong MySQL?",
    context: "Lấy danh sách 100 đơn hàng nhưng Hibernate âm thầm bắn 1 câu lấy orders + 100 câu lấy customer, làm DB nghẽn nặng.",
    core: [
      "<strong>Lỗi N+1 Query:</strong> Xảy ra khi fetch <code>N</code> bản ghi cha rồi lặp qua từng phần tử truy cập quan hệ <code>LAZY</code> (<code>order.getCustomer()</code>), tạo thêm <code>N</code> câu SELECT riêng lẻ.",
      "<strong>Cách khắc phục:</strong> Dùng <code>JOIN FETCH</code> trong JPQL hoặc <code>@EntityGraph</code> (hoặc <code>@BatchSize</code>), kết hợp phân trang <code>Pageable</code> để không tải toàn bộ bảng lên RAM.",
      "<strong><code>EXPLAIN SELECT ...</code> trong MySQL:</strong> Nhìn cột <code>type</code> (tránh <code>ALL</code> — Full Table Scan trên bảng lớn; ưu tiên <code>ref</code>, <code>range</code>, <code>const</code>) và cột <code>key</code> (index thực sự được dùng)."
    ],
    example: "Sửa N+1 bằng JOIN FETCH & kiểm tra query bằng EXPLAIN:",
    codeBlocks: [
      {
        label: "JOIN FETCH & EXPLAIN",
        code: `// Trong OrderRepository:
@Query("SELECT o FROM Order o JOIN FETCH o.customer WHERE o.status = :status")
List<Order> findWithCustomerByStatus(@Param("status") String status);

-- Trong MySQL CLI để kiểm tra có ăn Index không:
EXPLAIN SELECT * FROM orders WHERE user_id = 42 AND status = 'PAID';`
      }
    ],
    steps: [
      "Bật <code>spring.jpa.show-sql=true</code> ở môi trường dev để đếm số lượng SQL thực tế cho 1 API call.",
      "Lưu ý: Không dùng <code>JOIN FETCH</code> với collection <code>@OneToMany</code> kết hợp phân trang <code>Pageable</code> (Hibernate sẽ phân trang trên RAM gây cảnh báo <code>HHH90003004</code>) — hãy tách query ID trước hoặc dùng <code>@BatchSize</code>."
    ]
  },

  /* ===================== 7. PROMPT & DÙNG AI HIỆU QUẢ ===================== */
  {
    id: "ai-1",
    topic: "ai",
    category: "Prompting",
    code: "5 Thành phần Prompt",
    question: "Cấu trúc một Prompt hiệu quả gồm 5 thành phần nào để AI trả lời đúng trọng tâm ngay lần đầu?",
    context: "Prompt chung chung kiểu \"Viết cho tôi code login Spring Boot\" khiến AI tự bịa phiên bản cũ, thiếu bảo mật và không khớp dự án của bạn.",
    core: [
      "<strong>1. Role (Vai trò):</strong> Định vị góc nhìn chuyên gia (VD: Senior Backend Engineer chuyên Spring Boot 3.3).",
      "<strong>2. Goal / Task (Mục tiêu):</strong> Nhiệm vụ rõ ràng, cụ thể.",
      "<strong>3. Context (Ngữ cảnh):</strong> Tech stack, phiên bản, kiến trúc hiện có, log lỗi hoặc đoạn code liên quan.",
      "<strong>4. Constraints (Ràng buộc):</strong> Điều cấm/bắt buộc (VD: không dùng library A, phải stateless, bảo mật OWASP).",
      "<strong>5. Output Format (Định dạng):</strong> Code hoàn chỉnh kèm giải thích ngắn, bảng so sánh, hoặc JSON theo schema."
    ],
    example: "So sánh Prompt yếu và Prompt chuẩn 5 thành phần:",
    codeBlocks: [
      {
        label: "Mẫu Prompt chuẩn cho kỹ sư phần mềm",
        code: `[Role] Bạn là Senior DevOps & Spring Boot Engineer.
[Context] Dự án dùng Spring Boot 3.3, Java 17, MySQL 8, chạy trong Docker Compose trên eclipse-temurin:17-jre-alpine.
[Task] Hãy viết cấu hình healthcheck cho service app và db để app chỉ khởi động khi MySQL sẵn sàng nhận kết nối.
[Constraints] Image app không cài sẵn curl; không hardcode mật khẩu trong YAML.
[Output] Trả về đoạn YAML mẫu cho docker-compose.yml và giải thích từng dòng.`
      }
    ],
    steps: [
      "Luôn cung cấp phiên bản công nghệ (Java 17, Spring Boot 3.x, React 18...) vì cú pháp giữa các version khác nhau rất nhiều.",
      "Đưa log lỗi thật hoặc snippet code vào Context thay vì mô tả bằng lời."
    ]
  },
  {
    id: "ai-2",
    topic: "ai",
    category: "Prompting",
    code: "Prompt Nâng cao",
    question: "Khi nào nên dùng Few-shot, Chain-of-Thought (CoT) và chia nhỏ tác vụ (Prompt Chaining) thay vì hỏi một câu khổng lồ?",
    context: "Yêu cầu AI viết trọn vẹn một hệ thống lớn trong một lượt thường sinh ra code chắp vá, quên xử lý lỗi biên và sai logic nghiệp vụ.",
    core: [
      "<strong>Few-shot Prompting:</strong> Đưa 2–3 ví dụ Input &rarr; Output mẫu trong prompt để AI bắt đúng định dạng, văn phong hoặc quy tắc đặt tên của codebase.",
      "<strong>Chain-of-Thought (CoT):</strong> Yêu cầu AI <em>\"phân tích nguyên nhân từng bước trước khi đề xuất sửa\"</em> với các bài toán debug, thuật toán hoặc thiết kế kiến trúc — giảm hẳn lỗi suy luận nhảy cóc.",
      "<strong>Chia nhỏ &amp; Lặp (Iterative):</strong> Bước 1 chốt thiết kế/schema &rarr; Bước 2 viết từng module &rarr; Bước 3 viết unit test &amp; review bảo mật."
    ],
    example: "Áp dụng Chain-of-Thought khi nhờ AI debug hệ thống lỗi:",
    codeBlocks: [
      {
        label: "Prompt Debug theo chuỗi suy luận",
        code: `Hãy suy luận từng bước trước khi kết luận:
1. Đọc log lỗi bên dưới và liệt kê các giả thuyết nguyên nhân gốc có thể xảy ra.
2. Cho biết cần chạy thêm lệnh kiểm tra nào để loại trừ từng giả thuyết.
3. Chỉ đề xuất phương án sửa sau khi đã xác định rõ nguyên nhân.

Log lỗi:
<dán log thực tế vào đây>`
      }
    ],
    steps: [
      "Nếu output AI quá dài hoặc lan man, tách nhỏ yêu cầu theo từng lớp (DB &rarr; API &rarr; UI).",
      "Dùng Few-shot ngay khi cần output tuân thủ một mẫu code/JSON đặc thù."
    ]
  },
  {
    id: "ai-3",
    topic: "ai",
    category: "AI Literacy",
    code: "Kiểm chứng AI",
    question: "Phân biệt Ảo giác (Hallucination) và Thiên kiến (Bias), và quy trình 4 bước kiểm chứng để không trở thành 'copy-paste mù quáng'?",
    context: "AI có thể tự tin bịa ra tên thư viện không tồn tại, cờ CLI sai phiên bản (VD dùng cú pháp Spring Security 5 cho Boot 3) hoặc bỏ qua lỗ hổng bảo mật.",
    core: [
      "<strong>Hallucination (Ảo giác):</strong> AI sinh ra thông tin sai sự thật (API giả, flag sai, trích dẫn không có thật) nhưng giọng văn cực kỳ thuyết phục.",
      "<strong>Bias (Thiên kiến):</strong> Tái tạo định kiến từ dữ liệu huấn luyện (lệch về công bằng/đại diện).",
      "<strong>4 bước kiểm chứng bắt buộc (Giữ – Sửa – Bỏ):</strong> (1) Đối chiếu tài liệu chính thức; (2) Chạy biên dịch &amp; test thực tế; (3) Kiểm tra bảo mật/biến môi trường/edge cases; (4) Hiểu rõ từng dòng trước khi đưa vào repo."
    ],
    example: "Tư duy phản biện 'Giữ - Sửa - Bỏ' trong thực tế DevOps:",
    codeBlocks: [
      {
        label: "Ví dụ kiểm chứng gợi ý của AI",
        code: `# AI gợi ý healthcheck:
test: ["CMD", "curl", "-f", "http://localhost:8080/actuator/health"]

# Kỹ sư kiểm chứng thực tế:
# -> Phát hiện base image jre-alpine KHÔNG có curl!
# -> SỬA thành: wget -qO- http://localhost:8080/actuator/health | grep -q UP
# -> BỎ cờ mặc định không có start_period để tránh app bị đánh dấu unhealthy lúc đang boot.`
      }
    ],
    steps: [
      "Không bao giờ dán lệnh phá huỷ (<code>rm -rf</code>, <code>DROP</code>, <code>git push --force</code>) từ AI mà chưa đọc kỹ.",
      "Luôn giữ nguyên tắc: <strong>bạn là người chịu trách nhiệm cuối cùng</strong> với mọi dòng code được commit."
    ]
  },
  {
    id: "ai-4",
    topic: "ai",
    category: "AI Engineering",
    code: "Spring AI & Coupling",
    question: "Cách tích hợp LLM vào Backend chuẩn kiến trúc: Loosely Coupled `ChatModel`, Hybrid Runtime (Local vs Cloud) và tối ưu chi phí Token?",
    context: "Gọi thẳng SDK của một vendor (OpenAI/Gemini) khắp Service khiến khi muốn đổi model hoặc chạy Ollama nội bộ phải sửa toàn bộ codebase.",
    core: [
      "<strong>Loosely Coupled:</strong> Service chỉ phụ thuộc vào abstraction interface (như <code>ChatModel</code> / <code>ChatClient</code> của Spring AI). Đổi provider chỉ cần đổi config.",
      "<strong>Hybrid Runtime bằng Spring Profiles:</strong> Môi trường <code>local</code> dùng <strong>Ollama</strong> (zero token cost, dữ liệu nhạy cảm không rời máy); môi trường <code>cloud</code> dùng API Cloud (chất lượng cao, SLA tốt).",
      "<strong>Quản trị Token &amp; Temperature:</strong> Đặt <code>temperature</code> thấp (<code>0.0–0.3</code>) cho tác vụ trích xuất dữ liệu/code; rút gọn prompt, giới hạn <code>maxTokens</code> và log <code>Usage</code> để kiểm soát chi phí."
    ],
    example: "Chuyển đổi Local Ollama vs Cloud API qua application profiles:",
    codeBlocks: [
      {
        label: "application-local.properties & AIService",
        code: `# application-local.properties (Dev/Test miễn phí, bảo mật nội bộ)
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.options.model=qwen2.5:7b
spring.ai.ollama.chat.options.temperature=0.2

// AIService.java (không phụ thuộc cứng vào nhà cung cấp cụ thể)
@Service
@RequiredArgsConstructor
public class AIService {
    private final ChatModel chatModel;
    public String ask(String prompt) { return chatModel.call(prompt); }
}`
      }
    ],
    steps: [
      "Dùng tiếng Việt thường tốn nhiều token hơn tiếng Anh (~1.5–3x) — luôn đo token trên dữ liệu thật trước khi lên production.",
      "Không để API key của LLM trong source code; truyền qua biến môi trường."
    ]
  },
  {
    id: "ai-5",
    topic: "ai",
    category: "AI Engineering",
    code: "Streaming & JSON",
    question: "Làm sao giảm độ trễ cảm nhận bằng Streaming SSE và ép LLM trả về dữ liệu JSON chuẩn (Structured Output) trước khi lưu DB?",
    context: "Nếu dùng `call()` blocking chờ AI sinh xong toàn bộ mới trả JSON, người dùng phải đợi 15–20s; còn để AI trả text tự do thì rất khó lưu vào MySQL/Postgres.",
    core: [
      "<strong>Streaming SSE (<code>Flux&lt;String&gt;</code> + <code>TEXT_EVENT_STREAM_VALUE</code>):</strong> Trả từng token ngay khi model sinh ra, giảm <em>TTFT (Time To First Token)</em> từ hàng chục giây xuống dưới 1 giây.",
      "<strong>Structured Output (<code>BeanOutputConverter&lt;T&gt;</code>):</strong> Tự chèn JSON Schema vào prompt để LLM trả JSON khớp Java Record, rồi parse thành object type-safe.",
      "<strong>Defensive AI ETL:</strong> Kết quả từ AI mang tính xác suất — luôn <code>try-catch</code> lỗi parse (trả 422), validate nghiệp vụ (null/âm/ngày hợp lệ) và áp dụng Human-in-the-loop (HITL) với tác vụ quan trọng trước khi ghi DB."
    ],
    example: "Endpoint Streaming SSE & trích xuất Record có cấu trúc:",
    codeBlocks: [
      {
        label: "Stream SSE + BeanOutputConverter",
        code: `// 1. Streaming SSE endpoint
@GetMapping(value = "/api/v1/ai/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
public Flux<String> stream(@RequestParam String prompt) {
    return chatClient.prompt().user(prompt).stream().content();
}

// 2. Structured Output -> Java Record
BeanOutputConverter<BookingDetails> conv = new BeanOutputConverter<>(BookingDetails.class);
String raw = chatModel.call(prompt + "\\n" + conv.getFormatInstructions());
BookingDetails details = conv.convert(raw); // Sau đó validate rule trước khi save JPA!`
      }
    ],
    steps: [
      "Luôn nhắc trong prompt chỉ xuất JSON thuần (strip markdown fence <code>```json</code> nếu model local lỡ chèn vào).",
      "Không bao giờ tin tưởng mù quáng dữ liệu AI trích xuất mà bỏ qua bước validate domain rules."
    ]
  },
  {
    id: "ai-6",
    topic: "ai",
    category: "AI Agents & RAG",
    code: "Agent, Memory, RAG",
    question: "Phân biệt Chatbot thường vs AI Agent (Function Calling), cơ chế `ChatMemory` và kiến trúc `RAG` giảm ảo giác?",
    context: "LLM API vốn Stateless (quên sạch lượt chat trước) và không biết dữ liệu nội bộ công ty hay tồn kho thời gian thực.",
    core: [
      "<strong>ChatMemory:</strong> Lưu lịch sử theo <code>conversationId</code> qua <code>MessageChatMemoryAdvisor</code> (Dev dùng <code>InMemoryChatMemory</code>; Production dùng <code>JdbcChatMemory</code> / Vector DB để không mất khi restart server).",
      "<strong>AI Agent &amp; Function Calling:</strong> LLM KHÔNG tự chạy code Java/SQL — nó đọc JSON Schema + <code>@Description</code> của các <code>@Tool</code>, đề xuất tên hàm &amp; tham số, còn Backend thực thi cục bộ và trả kết quả lại vào vòng lặp <em>Observe &rarr; Think &rarr; Act</em>.",
      "<strong>RAG (Retrieval-Augmented Generation):</strong> Chia nhỏ tài liệu (Chunking) &rarr; chuyển thành Vector (Embeddings) lưu vào Vector DB (như <code>pgvector</code>) &rarr; tìm đoạn văn bản gần nhất theo <strong>Cosine Similarity</strong> &rarr; bơm vào prompt để trả lời chính xác, chi phí thấp hơn nhiều so với Fine-tuning."
    ],
    example: "Khai báo Tool với Metadata rõ ràng để LLM không gọi nhầm hàm:",
    codeBlocks: [
      {
        label: "Định nghĩa @Tool chuẩn cho AI Agent",
        code: `@Component
public class InventoryTools {
    @Tool(description = "Kiểm tra số lượng tồn kho thực tế theo mã SKU sản phẩm. Chỉ gọi khi đã có mã SKU rõ ràng.")
    public int checkStock(
        @ToolParam(description = "Mã SKU sản phẩm viết hoa, ví dụ SKU-102") String sku
    ) {
        return inventoryService.getAvailableStock(sku);
    }
}`
      }
    ],
    steps: [
      "Nguyên tắc sống còn của RAG: dùng <strong>cùng một Embedding Model</strong> cho cả lúc nạp dữ liệu (Ingestion) và lúc truy vấn (Retrieval).",
      "Mô tả <code>description</code> của Tool càng rõ ràng, tỷ lệ LLM gọi sai Tool càng thấp."
    ]
  },
  {
    id: "ai-7",
    topic: "ai",
    category: "AI Ops & MCP",
    code: "MCP & LLMOps",
    question: "Giao thức MCP (Model Context Protocol) giải quyết bài toán gì và vai trò của LLMOps (Langfuse / OpenTelemetry) trên Production?",
    context: "Khi vận hành AI thật: khó gỡ lỗi chuỗi Agent gọi nhiều Tool, chi phí token tăng vọt hoặc muốn sửa prompt mà không phải build/deploy lại backend.",
    core: [
      "<strong>MCP (Model Context Protocol):</strong> Chuẩn kết nối mở giữa <em>MCP Client</em> (IDE, Chat App, Agent) và <em>MCP Server</em> cung cấp <strong>Tools</strong> (hành động), <strong>Resources</strong> (dữ liệu đọc như DB schema/file), và <strong>Prompts</strong> chuẩn qua <code>stdio</code> hoặc HTTP/SSE — viết 1 lần dùng cho nhiều AI client.",
      "<strong>LLMOps với Langfuse + OpenTelemetry (OTLP):</strong> Theo dõi toàn bộ cây truy vết (<em>Trace</em> &rarr; <em>Observations</em>), đo độ trễ và chi phí USD theo từng user/endpoint, quản lý Prompt tách rời khỏi code và đánh giá chất lượng đầu ra (<em>LLM-as-a-Judge</em> + User Feedback)."
    ],
    example: "3 trụ cột giám sát hệ thống AI trên Production:",
    codeBlocks: [
      {
        label: "Checklist vận hành AI Production",
        code: `1. Tracing (OTLP -> Langfuse): Bắt trọn prompt đầu vào, tool calls và vòng lặp ReAct bị treo.
2. Cost & Latency Guardrails: Giới hạn maxSteps cho Agent (tránh loop vô tận) + cảnh báo token spike.
3. Prompt Management & Eval: Tách prompt khỏi code để cập nhật/A-B test không cần redeploy.`
      }
    ],
    steps: [
      "Với MCP Server kết nối Database, luôn giới hạn quyền truy vấn (chỉ đọc hoặc whitelist bảng) để tránh AI chạy nhầm lệnh phá dữ liệu.",
      "Đặt giới hạn số vòng lặp tối đa cho Agent (max iterations) và timeout cho từng Tool."
    ]
  }
];

const STORAGE_KEY = "fullstack_devops_ai_flashcards_v2";

const state = {
  topic: "all",
  onlyUnlearned: false,
  viewMode: "deck",
  order: CARDS.map((_, i) => i),
  cursor: 0,
  flipped: false,
  known: new Set()
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (Array.isArray(saved.known)) {
      const validIds = new Set(CARDS.map((c) => c.id));
      state.known = new Set(saved.known.filter((id) => validIds.has(id)));
    }
  } catch (_) {}
}

function saveKnown() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ known: [...state.known] }));
  } catch (_) {}
}

function getFilteredIndices() {
  return state.order.filter((idx) => {
    const card = CARDS[idx];
    if (state.topic !== "all" && card.topic !== state.topic) return false;
    if (state.onlyUnlearned && state.known.has(card.id)) return false;
    return true;
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildBackHtml(card) {
  let html = "";
  if (card.core && card.core.length) {
    html += `<div class="answer-section">
      <h3>Kiến thức cốt lõi</h3>
      <ul>${card.core.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>`;
  }
  if (card.example) {
    html += `<div class="answer-section">
      <h3>Ví dụ thực tế</h3>
      <p>${escapeHtml(card.example)}</p>
    </div>`;
  }
  if (card.codeBlocks && card.codeBlocks.length) {
    html += card.codeBlocks.map((blk) => `
      <div class="code-wrap">
        <div class="code-header">
          <span>${escapeHtml(blk.label)}</span>
          <button type="button" class="copy-btn" data-copy>Sao chép</button>
        </div>
        <pre tabindex="0"><code>${escapeHtml(blk.code)}</code></pre>
      </div>
    `).join("");
  }
  if (card.steps && card.steps.length) {
    html += `<div class="answer-section">
      <h3>Phương pháp giải &amp; Kiểm chứng</h3>
      <ol>${card.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    </div>`;
  }
  return html;
}

function copyText(text, btn) {
  const done = () => {
    btn.textContent = "Đã chép";
    setTimeout(() => { btn.textContent = "Sao chép"; }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, onDone) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    onDone();
  } catch (_) {}
  document.body.removeChild(ta);
}

function renderTopicFilters() {
  const container = document.getElementById("topic-filters");
  container.innerHTML = TOPICS.map((t) => {
    const count = t.id === "all"
      ? CARDS.length
      : CARDS.filter((c) => c.topic === t.id).length;
    const active = state.topic === t.id;
    return `<button type="button" class="filter-btn" data-topic="${t.id}" aria-pressed="${active}">
      ${escapeHtml(t.label)} (${count})
    </button>`;
  }).join("");
}

function renderProgress() {
  const total = CARDS.length;
  const done = state.known.size;
  const pct = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("progress-label").innerHTML =
    `Đã nắm: <strong>${done} / ${total}</strong> thẻ (${pct}%)`;
  document.getElementById("progress-fill").style.width = `${pct}%`;
}

function announce(msg) {
  const el = document.getElementById("live-announcer");
  el.textContent = "";
  requestAnimationFrame(() => { el.textContent = msg; });
}

function setFlipped(flipped) {
  state.flipped = flipped;
  const cardEl = document.getElementById("flashcard");
  const frontEl = document.getElementById("card-front");
  const backEl = document.getElementById("card-back");

  cardEl.classList.toggle("is-flipped", flipped);
  if (flipped) {
    frontEl.setAttribute("inert", "");
    backEl.removeAttribute("inert");
  } else {
    backEl.setAttribute("inert", "");
    frontEl.removeAttribute("inert");
  }
}

function renderDeck() {
  const indices = getFilteredIndices();
  const stage = document.getElementById("deck-stage");
  const emptyState = document.getElementById("empty-state");
  const nav = document.getElementById("deck-nav");
  const dots = document.getElementById("card-dots");

  if (indices.length === 0) {
    stage.hidden = true;
    nav.hidden = true;
    dots.hidden = true;
    emptyState.hidden = false;
    return;
  }

  stage.hidden = false;
  nav.hidden = false;
  dots.hidden = false;
  emptyState.hidden = true;

  if (state.cursor >= indices.length) state.cursor = indices.length - 1;
  if (state.cursor < 0) state.cursor = 0;

  const card = CARDS[indices[state.cursor]];
  const isKnown = state.known.has(card.id);

  const badgesHtml = `
    <span class="tag tag--dark">${escapeHtml(card.category)}</span>
    <span class="tag">${escapeHtml(card.code)}</span>
    ${isKnown ? '<span class="tag">Đã nắm</span>' : ""}
  `;
  document.getElementById("front-badges").innerHTML = badgesHtml;
  document.getElementById("back-badges").innerHTML = badgesHtml;
  document.getElementById("front-question").textContent = card.question;
  document.getElementById("front-context").innerHTML = card.context
    ? `<div class="card-prompt-box"><strong>Bối cảnh thực tế</strong>${escapeHtml(card.context)}</div>`
    : "";
  document.getElementById("back-content").innerHTML = buildBackHtml(card);

  setFlipped(state.flipped);

  document.getElementById("card-counter").textContent = `${state.cursor + 1} / ${indices.length}`;
  document.getElementById("prev-btn").disabled = state.cursor === 0;
  document.getElementById("next-btn").disabled = state.cursor === indices.length - 1;

  const markBtn = document.getElementById("mark-known-btn");
  const markNavBtn = document.getElementById("mark-known-nav-btn");
  markBtn.setAttribute("aria-pressed", String(isKnown));
  markNavBtn.setAttribute("aria-pressed", String(isKnown));
  markBtn.textContent = isKnown ? "Đã nắm (bỏ đánh dấu)" : "Đánh dấu đã nắm";
  markNavBtn.textContent = isKnown ? "Đã nắm" : "Chưa nắm";

  dots.innerHTML = indices.map((cardIdx, pos) => {
    const c = CARDS[cardIdx];
    const knownCls = state.known.has(c.id) ? " is-known" : "";
    const currentAttr = pos === state.cursor ? ' aria-current="true"' : "";
    return `<button type="button" class="dot-btn${knownCls}" data-jump="${pos}"${currentAttr} aria-label="Thẻ ${pos + 1}: ${escapeHtml(c.code)}">${pos + 1}</button>`;
  }).join("");
}

function renderList() {
  const listSection = document.getElementById("list-section");
  const indices = getFilteredIndices();
  if (indices.length === 0) {
    listSection.innerHTML = `<div class="empty-state">
      <p><strong>Không có thẻ nào khớp bộ lọc hiện tại.</strong></p>
      <button type="button" id="list-clear-filters-btn">Hiện toàn bộ thẻ</button>
    </div>`;
    return;
  }

  listSection.innerHTML = indices.map((idx, pos) => {
    const card = CARDS[idx];
    const isKnown = state.known.has(card.id);
    return `<article class="list-card">
      <div class="list-card-head">
        <div>
          <div class="badge-row">
            <span class="tag tag--dark">${escapeHtml(card.category)}</span>
            <span class="tag">${escapeHtml(card.code)}</span>
            <span class="tag">#${pos + 1}</span>
          </div>
          <h2>${escapeHtml(card.question)}</h2>
        </div>
        <div class="list-card-actions">
          <button type="button" data-list-known="${card.id}" aria-pressed="${isKnown}">
            ${isKnown ? "Đã nắm" : "Đánh dấu nắm"}
          </button>
          <button type="button" data-list-study="${pos}">Học thẻ này</button>
        </div>
      </div>
      ${card.context ? `<div class="card-prompt-box"><strong>Bối cảnh thực tế</strong>${escapeHtml(card.context)}</div>` : ""}
      <div class="list-card-body">${buildBackHtml(card)}</div>
    </article>`;
  }).join("");
}

function renderAll() {
  renderTopicFilters();
  renderProgress();
  const isList = state.viewMode === "list";
  document.getElementById("flashcard-section").hidden = isList;
  document.getElementById("list-section").hidden = !isList;
  document.getElementById("view-mode-btn").setAttribute("aria-pressed", String(isList));
  document.getElementById("view-mode-btn").textContent = isList ? "Quay lại thẻ lật" : "Dạng danh sách";
  document.getElementById("toggle-unlearned-btn").setAttribute("aria-pressed", String(state.onlyUnlearned));

  if (isList) {
    renderList();
  } else {
    renderDeck();
  }
}

function toggleKnownCurrent() {
  const indices = getFilteredIndices();
  if (!indices.length) return;
  const card = CARDS[indices[state.cursor]];
  if (state.known.has(card.id)) {
    state.known.delete(card.id);
    announce(`Đã bỏ đánh dấu thẻ ${card.code}`);
  } else {
    state.known.add(card.id);
    announce(`Đã đánh dấu nắm thẻ ${card.code}`);
  }
  saveKnown();
  renderAll();
}

function goCard(delta) {
  const indices = getFilteredIndices();
  if (!indices.length) return;
  const next = Math.max(0, Math.min(indices.length - 1, state.cursor + delta));
  if (next !== state.cursor) {
    state.cursor = next;
    state.flipped = false;
    renderDeck();
    const card = CARDS[indices[state.cursor]];
    announce(`Thẻ ${state.cursor + 1} trên ${indices.length}: ${card.code}`);
  }
}

function shuffleOrder() {
  for (let i = state.order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
  }
  state.cursor = 0;
  state.flipped = false;
  renderAll();
  announce("Đã xáo trộn thứ tự bộ thẻ");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("topic-filters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-topic]");
    if (!btn) return;
    state.topic = btn.dataset.topic;
    state.cursor = 0;
    state.flipped = false;
    renderAll();
    announce(`Đang lọc nhóm ${btn.textContent.trim()}`);
  });

  document.getElementById("toggle-unlearned-btn").addEventListener("click", () => {
    state.onlyUnlearned = !state.onlyUnlearned;
    state.cursor = 0;
    state.flipped = false;
    renderAll();
  });

  document.getElementById("view-mode-btn").addEventListener("click", () => {
    state.viewMode = state.viewMode === "deck" ? "list" : "deck";
    renderAll();
  });

  document.getElementById("shuffle-btn").addEventListener("click", shuffleOrder);

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    state.known.clear();
    state.order = CARDS.map((_, i) => i);
    state.cursor = 0;
    state.flipped = false;
    state.onlyUnlearned = false;
    saveKnown();
    renderAll();
    announce("Đã đặt lại toàn bộ tiến độ học");
  });

  document.getElementById("clear-filters-btn").addEventListener("click", () => {
    state.topic = "all";
    state.onlyUnlearned = false;
    state.cursor = 0;
    state.flipped = false;
    renderAll();
  });

  document.getElementById("flashcard").addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-wrap")?.querySelector("code");
      if (codeEl) copyText(codeEl.textContent, copyBtn);
      return;
    }

    if (e.target.closest("[data-flip]")) {
      setFlipped(!state.flipped);
      return;
    }

    if (e.target.closest("button, pre, code")) return;
    if (window.getSelection && window.getSelection().toString().length > 0) return;
    setFlipped(!state.flipped);
  });

  document.getElementById("mark-known-btn").addEventListener("click", toggleKnownCurrent);
  document.getElementById("mark-known-nav-btn").addEventListener("click", toggleKnownCurrent);
  document.getElementById("prev-btn").addEventListener("click", () => goCard(-1));
  document.getElementById("next-btn").addEventListener("click", () => goCard(1));

  document.getElementById("card-dots").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump]");
    if (!btn) return;
    state.cursor = Number(btn.dataset.jump);
    state.flipped = false;
    renderDeck();
  });

  document.getElementById("list-section").addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const codeEl = copyBtn.closest(".code-wrap")?.querySelector("code");
      if (codeEl) copyText(codeEl.textContent, copyBtn);
      return;
    }
    const knownBtn = e.target.closest("[data-list-known]");
    if (knownBtn) {
      const id = knownBtn.dataset.listKnown;
      if (state.known.has(id)) state.known.delete(id);
      else state.known.add(id);
      saveKnown();
      renderAll();
      return;
    }
    const studyBtn = e.target.closest("[data-list-study]");
    if (studyBtn) {
      state.cursor = Number(studyBtn.dataset.listStudy);
      state.flipped = false;
      state.viewMode = "deck";
      renderAll();
      return;
    }
    if (e.target.id === "list-clear-filters-btn") {
      state.topic = "all";
      state.onlyUnlearned = false;
      renderAll();
    }
  });

  const refDialog = document.getElementById("ref-dialog");
  document.getElementById("open-ref-btn").addEventListener("click", () => {
    refDialog.showModal();
  });
  document.getElementById("close-ref-btn").addEventListener("click", () => {
    refDialog.close();
  });
  refDialog.addEventListener("click", (e) => {
    if (e.target === refDialog) refDialog.close();
  });

  document.addEventListener("keydown", (e) => {
    if (refDialog.open) return;
    if (state.viewMode !== "deck") return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goCard(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goCard(1);
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      setFlipped(!state.flipped);
    } else if (e.key === " " && tag !== "BUTTON") {
      e.preventDefault();
      setFlipped(!state.flipped);
    } else if (e.key === "m" || e.key === "M") {
      e.preventDefault();
      toggleKnownCurrent();
    } else if (e.key === "s" || e.key === "S") {
      e.preventDefault();
      shuffleOrder();
    }
  });

  loadState();
  renderAll();
});
