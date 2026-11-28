const TOPICS = [
  { id: "all", label: "Tất cả" },
  { id: "git", label: "1. Git Workflow" },
  { id: "docker", label: "2. Docker & Dockerfile" },
  { id: "compose", label: "3. Docker Compose" },
  { id: "cicd", label: "4. CI/CD & GHCR" },
  { id: "debug", label: "5. Debug & Vận hành" }
];

const CARDS = [
  /* ===================== 1. GIT WORKFLOW ===================== */
  {
    id: "git-1",
    topic: "git",
    category: "Git",
    code: "Merge vs Rebase",
    question: "Khi nào nên dùng Merge Commit thay vì Rebase, và làm sao gộp nhánh feature vào main mà giữ nguyên dấu vết phân nhánh?",
    context: "Tình huống: Nhánh main đã được push lên remote cho cả nhóm dùng chung; bạn vừa hoàn thành một nhánh tính năng và cần gộp vào main.",
    core: [
      "<strong>Quy tắc vàng:</strong> Không bao giờ <code>rebase</code> hay <code>reset --hard</code> để viết lại lịch sử của nhánh dùng chung (<code>main</code>) sau khi đã push, vì sẽ làm lệch lịch sử của người khác.",
      "<code>git merge --no-ff &lt;nhánh&gt;</code> luôn tạo một <strong>merge commit</strong> (2 parent), giữ rõ thời điểm một tính năng được tích hợp vào nhánh chính — ngay cả khi fast-forward khả thi.",
      "Nếu 2 nhánh đã phân kỳ (cả 2 đều có commit mới), <code>git merge &lt;nhánh&gt;</code> mặc định tạo merge commit."
    ],
    example: "Gộp nhánh feature/payment vào main và quan sát cây lịch sử:",
    codeBlocks: [
      {
        label: "Gộp nhánh & kiểm tra đồ thị commit",
        code: `git checkout main
git pull origin main
git merge --no-ff feature/payment
git log --oneline --graph --all -n 10`
      }
    ],
    steps: [
      "Đứng ở nhánh nhận (<code>main</code>) và cập nhật mới nhất.",
      "Chạy <code>git merge --no-ff &lt;ten-nhanh&gt;</code>.",
      "Kiểm tra bằng <code>git log --oneline --graph</code> để xác nhận có nhánh rẽ và merge commit."
    ]
  },
  {
    id: "git-2",
    topic: "git",
    category: "Git",
    code: "Merge Conflict",
    question: "Cơ chế xảy ra xung đột (Merge Conflict) là gì và quy trình giải quyết dứt điểm không để sót lỗi?",
    context: "Tình huống: Hai nhánh cùng sửa vào một vị trí trong cùng một tệp (ví dụ CHANGELOG.md hoặc cấu hình), Git dừng merge và báo CONFLICT.",
    core: [
      "Conflict xảy ra khi Git không thể tự quyết định chọn phiên bản nào vì cả hai nhánh đều thay đổi cùng vùng dòng kể từ commit chung gần nhất (base).",
      "Trong tệp xung đột, đoạn giữa <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> và <code>=======</code> là code của nhánh hiện tại; đoạn giữa <code>=======</code> và <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; nhánh-kia</code> là code từ nhánh được gộp vào.",
      "Phải xoá sạch cả 3 dòng đánh dấu (<code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>) trước khi stage và commit."
    ],
    example: "Giữ cả hai dòng cập nhật của hai nhánh trong CHANGELOG.md:",
    codeBlocks: [
      {
        label: "Trước & sau khi sửa xung đột",
        code: `# --- Trong file khi bị conflict ---
<<<<<<< HEAD
- Bổ sung healthcheck endpoint
=======
- Thêm báo cáo doanh thu tháng
>>>>>>> feature/report

# --- Sau khi sửa (xoá hết marker, giữ cả 2 dòng) ---
- Bổ sung healthcheck endpoint
- Thêm báo cáo doanh thu tháng

# Đánh dấu đã xử lý & hoàn tất merge:
git add CHANGELOG.md
git commit`
      }
    ],
    steps: [
      "Chạy <code>git status</code> để liệt kê đúng những tệp đang ở trạng thái <em>both modified</em>.",
      "Mở từng tệp, chọn giữ 1 bên hoặc gộp cả 2 bên theo ngữ cảnh logic, xoá hết các marker.",
      "Chạy <code>git diff --check</code> (đảm bảo không còn conflict marker) rồi <code>git add</code> &amp; <code>git commit</code>."
    ]
  },
  {
    id: "git-3",
    topic: "git",
    category: "Git",
    code: "Git Revert",
    question: "Làm sao hoàn tác một commit gây lỗi (ví dụ commit lỡ tắt test) trên nhánh đã push mà KHÔNG làm mất lịch sử?",
    context: "Tình huống: Một commit cũ trước đây đã vô hiệu hoá unit test để build nhanh, giờ cần khôi phục lại trạng thái trước commit đó.",
    core: [
      "<strong>git revert &lt;hash&gt;</strong> tạo ra một commit MỚI mang nội dung đảo ngược đúng thay đổi của commit mục tiêu. Lịch sử cũ vẫn nguyên vẹn nên hoàn toàn an toàn khi <code>git push</code>.",
      "Tránh nhầm lẫn với <code>git reset --hard</code>: reset cắt bỏ commit khỏi lịch sử, nếu đã push lên remote sẽ buộc phải force-push (nguy hiểm trên nhánh chung)."
    ],
    example: "Tìm hash commit lỗi và đảo ngược thay đổi:",
    codeBlocks: [
      {
        label: "Tìm & revert commit lỗi",
        code: `git log --oneline -n 10
# Giả sử commit lỗi là 8e01f97 "Temp disable tests"

git show 8e01f97          # Xem trước thay đổi sẽ bị đảo ngược
git revert 8e01f97        # Tạo commit hoàn tác mới`
      }
    ],
    steps: [
      "Dùng <code>git log --oneline</code> và <code>git show &lt;hash&gt;</code> xác định chính xác commit cần hoàn tác.",
      "Chạy <code>git revert &lt;hash&gt;</code> (nếu có conflict với các commit sau đó thì sửa như merge conflict rồi <code>git revert --continue</code>).",
      "Chạy lại test/build ngay sau khi revert để chứng minh chức năng đã phục hồi."
    ]
  },
  {
    id: "git-4",
    topic: "git",
    category: "Git",
    code: "Untrack Secret",
    question: "Khi lỡ commit tệp .env chứa mật khẩu lên Git, làm sao ngừng theo dõi mà vẫn giữ tệp ở máy local và chặn commit lại?",
    context: "Lưu ý: Chỉ thêm `.env` vào `.gitignore` là KHÔNG đủ nếu tệp đó đã từng được Git track trước đó!",
    core: [
      "<code>.gitignore</code> chỉ có tác dụng với các tệp <em>untracked</em> (chưa từng được đưa vào Git). Một khi tệp đã commit, Git vẫn tiếp tục theo dõi mọi sửa đổi của nó.",
      "Lệnh <code>git rm --cached &lt;file&gt;</code> xoá tệp khỏi Git index (staging) để từ commit này trở đi repo không còn chứa nó, nhưng giữ nguyên tệp trên ổ đĩa của bạn.",
      "<strong>Lưu ý bảo mật thực tế:</strong> Tệp cũ vẫn nằm trong lịch sử commit cũ; trong dự án thật ngoài việc untrack, bạn bắt buộc phải <strong>đổi mật khẩu / xoay (rotate) secret</strong> đã lộ."
    ],
    example: "Gỡ tracking .env, cập nhật .gitignore và giữ lại .env.example làm mẫu:",
    codeBlocks: [
      {
        label: "Ngừng theo dõi .env & kiểm chứng",
        code: `git rm --cached .env

# Thêm vào .gitignore (chú ý KHÔNG ignore .env.example):
printf "\\n.env\\n*.env.local\\n" >> .gitignore

git add .gitignore
git commit -m "Stop tracking .env and update .gitignore"

# Kiểm chứng: lệnh dưới phải không trả về .env
git ls-files | grep -E "(^|/)\\.env$"`
      }
    ],
    steps: [
      "Chạy <code>git rm --cached .env</code> (hoặc đường dẫn tương ứng như <code>config/.env</code>).",
      "Thêm pattern vào <code>.gitignore</code>, đảm bảo <code>.env.example</code> vẫn được track.",
      "Commit và kiểm tra lại bằng <code>git ls-files</code>."
    ]
  },
  {
    id: "git-5",
    topic: "git",
    category: "Git",
    code: "Git Tagging",
    question: "Sự khác nhau giữa Lightweight Tag và Annotated Tag là gì, và tại sao CI/CD hay dùng Annotated Tag?",
    context: "Tình huống: Bạn cần gắn nhãn phiên bản `v1.0.0` cho một mốc release và đẩy lên remote để kích hoạt pipeline hoặc lưu vết.",
    core: [
      "<strong>Lightweight tag</strong> (<code>git tag v1.0.0</code>) chỉ là một con trỏ tên gắn vào commit, không chứa metadata.",
      "<strong>Annotated tag</strong> (<code>git tag -a v1.0.0 -m \"...\"</code>) là một Git object đầy đủ lưu tên người tạo, email, ngày giờ và thông điệp chú thích — chuẩn cho phát hành phần mềm.",
      "Lệnh <code>git push origin main</code> <strong>không tự động đẩy tag</strong>. Bạn phải đẩy rõ ràng bằng <code>git push origin v1.0.0</code> (hoặc <code>--tags</code>)."
    ],
    example: "Tạo annotated tag trỏ vào commit hiện tại và kiểm tra trên remote:",
    codeBlocks: [
      {
        label: "Tạo, kiểm tra và push tag",
        code: `git tag -a v1.0.0 -m "Release version 1.0.0"
git show v1.0.0                 # Xem metadata + commit được gắn tag
git push origin v1.0.0          # Đẩy riêng tag lên remote
git ls-remote --tags origin     # Xác nhận tag đã có trên server`
      }
    ],
    steps: [
      "Kiểm tra <code>git log -n 1</code> đảm bảo HEAD đang trỏ đúng commit muốn phát hành.",
      "Tạo annotated tag bằng <code>git tag -a &lt;ten-tag&gt; -m \"...\"</code>.",
      "Push tag lên remote và kiểm tra lại bằng <code>git ls-remote --tags origin</code>."
    ]
  },

  /* ===================== 2. DOCKER & DOCKERFILE ===================== */
  {
    id: "docker-1",
    topic: "docker",
    category: "Docker CLI",
    code: "Idempotent Script",
    question: "Các cờ cốt lõi khi chạy container production/staging bằng Docker CLI và cách viết script chạy lại nhiều lần không lỗi?",
    context: "Tình huống: Nếu chạy `docker run --name my-web ...` lần thứ hai khi container cũ vẫn tồn tại, Docker sẽ báo lỗi Conflict tên container.",
    core: [
      "Các cờ quan trọng: <code>-d</code> (chạy nền), <code>--name</code> (đặt tên cố định), <code>-p &lt;host&gt;:&lt;container&gt;</code> (ánh xạ cổng), <code>-e KEY=VAL</code> (biến môi trường), <code>--restart unless-stopped</code> (tự bật lại khi crash hoặc reboot máy, trừ khi bị stop thủ công).",
      "<strong>Tính idempotent (chạy nhiều lần không lỗi):</strong> Trước khi <code>docker run</code>, dọn container cũ trùng tên bằng <code>docker rm -f &lt;tên&gt; >/dev/null 2>&1 || true</code>."
    ],
    example: "Script bash/sh chuẩn chạy lại nhiều lần không lỗi cho Nginx static & PostgreSQL:",
    codeBlocks: [
      {
        label: "Mẫu script chạy Nginx & PostgreSQL idempotent",
        code: `#!/bin/sh
set -e

# 1. Static web (gắn read-only :ro)
docker rm -f my-nginx >/dev/null 2>&1 || true
docker run -d \\
  --name my-nginx \\
  --restart unless-stopped \\
  -p 8081:80 \\
  -v "$(pwd)/public:/usr/share/nginx/html:ro" \\
  nginx:1.27-alpine

# 2. PostgreSQL với named volume giữ dữ liệu
docker rm -f my-postgres >/dev/null 2>&1 || true
docker run -d \\
  --name my-postgres \\
  --restart unless-stopped \\
  -p 5433:5432 \\
  -e POSTGRES_DB=appdb \\
  -e POSTGRES_USER=appuser \\
  -e POSTGRES_PASSWORD=secret \\
  -v pgdata:/var/lib/postgresql/data \\
  postgres:16-alpine`
      }
    ],
    steps: [
      "Đặt <code>set -e</code> để script dừng ngay nếu có lỗi bất thường ở lệnh <code>docker run</code>.",
      "Dùng <code>docker rm -f ... || true</code> để lệnh xoá không làm fail script ở lần chạy đầu tiên.",
      "Chạy thử script 2 lần liên tiếp và kiểm tra bằng <code>docker ps</code> + <code>docker inspect</code>."
    ]
  },
  {
    id: "docker-2",
    topic: "docker",
    category: "Docker CLI",
    code: "Volumes & :ro",
    question: "Phân biệt Bind Mount và Named Volume trong Docker? Khi nào nên gắn chế độ chỉ đọc (:ro)?",
    context: "Tình huống: Bạn cần lưu dữ liệu Database lâu dài qua nhiều lần xoá/tạo lại container, đồng thời gắn file cấu hình Nginx từ host vào container.",
    core: [
      "<strong>Bind Mount</strong> (<code>-v /path/on/host:/path/in/container</code>): Ánh xạ trực tiếp một thư mục/tệp cụ thể trên máy host (thường dùng cho source code dev, tệp cấu hình <code>nginx.conf</code>, trang tĩnh).",
      "<strong>Named Volume</strong> (<code>-v db_data:/var/lib/postgresql/data</code>): Do Docker quản lý vòng đời trong vùng lưu trữ nội bộ; dễ backup, hiệu năng tốt hơn trên macOS/Windows và không phụ thuộc đường dẫn máy host.",
      "<strong>Chế độ chỉ đọc (<code>:ro</code>):</strong> Ngăn tiến trình bên trong container sửa hoặc xoá nhầm tệp cấu hình/tài nguyên trên máy chủ."
    ],
    example: "Kiểm tra mount và chứng minh Named Volume tồn tại sau khi xoá container:",
    codeBlocks: [
      {
        label: "Kiểm tra thông tin Mount & Volume",
        code: `# Xem loại mount và quyền RW (false = read-only):
docker inspect my-nginx --format '{{json .Mounts}}'

# Liệt kê tất cả named volumes đang có:
docker volume ls

# Xoá container KHÔNG làm mất named volume:
docker rm -f my-postgres
docker volume ls | grep pgdata   # Vẫn còn nguyên`
      }
    ],
    steps: [
      "Dùng <strong>Named Volume</strong> cho dữ liệu stateful (PostgreSQL, MySQL, Redis).",
      "Dùng <strong>Bind Mount + <code>:ro</code></strong> cho file config/static assets mà container chỉ cần đọc."
    ]
  },
  {
    id: "docker-3",
    topic: "docker",
    category: "Dockerfile",
    code: "Multi-stage Build",
    question: "Multi-stage Dockerfile giải quyết vấn đề gì và cách thiết kế để image runtime gọn nhẹ, an toàn?",
    context: "Tình huống: Một project Java/Node/Go cần SDK, trình biên dịch và công cụ build (~700 MB–1 GB), nhưng khi chạy production chỉ cần runtime + file nhị phân/JAR.",
    core: [
      "<strong>Multi-stage build</strong> dùng nhiều lệnh <code>FROM ... AS &lt;tên&gt;</code> trong cùng một Dockerfile: stage đầu chứa đầy đủ SDK để biên dịch; stage cuối bắt đầu lại từ base image gọn nhẹ (<code>jre-alpine</code>, <code>nginx:alpine</code>, <code>distroless</code>) và chỉ <code>COPY --from=build</code> thành phẩm.",
      "<strong>Lợi ích kép:</strong> (1) Giảm dung lượng image từ hàng trăm MB/GB xuống còn ~20–200 MB; (2) Giảm bề mặt tấn công vì image production không có compiler, source code, hay package manager thừa."
    ],
    example: "Ví dụ Multi-stage Dockerfile cho ứng dụng Java Gradle (từ ~700MB xuống ~190MB):",
    codeBlocks: [
      {
        label: "Dockerfile (2 giai đoạn: Build JDK -> Runtime JRE)",
        code: `# Stage 1: Build artifact
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app
COPY gradlew settings.gradle build.gradle ./
COPY gradle ./gradle
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon || true
COPY src ./src
RUN ./gradlew bootJar --no-daemon -x test

# Stage 2: Runtime gọn nhẹ
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/build/libs/app.jar /app/app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]`
      }
    ],
    steps: [
      "Đặt tên cho stage build bằng <code>AS build</code>.",
      "Chọn base runtime nhỏ nhất đáp ứng được (ví dụ <code>-jre-alpine</code> thay vì <code>-jdk</code>).",
      "Sau khi <code>docker build</code>, kiểm tra kích thước bằng <code>docker images</code>."
    ]
  },
  {
    id: "docker-4",
    topic: "docker",
    category: "Dockerfile",
    code: "Layer Caching",
    question: "Tại sao thứ tự lệnh COPY trong Dockerfile lại quyết định tốc độ build lại (rebuild), và sắp xếp thế nào cho tối ưu?",
    context: "Tình huống: Mỗi lần bạn sửa 1 dòng code trong `src/`, Docker lại tải lại toàn bộ thư viện Maven/Gradle/npm từ đầu mất vài phút.",
    core: [
      "Docker build từng instruction thành một <strong>layer</strong> và cache lại. Khi một layer bị thay đổi (ví dụ nội dung tệp được <code>COPY</code> thay đổi), <strong>mọi layer phía sau nó đều mất cache</strong> và phải chạy lại.",
      "<strong>Nguyên tắc vàng:</strong> Đặt các tệp ít thay đổi nhất lên trên (<code>package.json</code>, <code>build.gradle</code>, <code>go.mod</code>) → chạy lệnh tải dependencies → rồi mới <code>COPY src/</code> ở gần cuối."
    ],
    example: "So sánh cách viết sai (chậm) và cách viết đúng (tận dụng cache):",
    codeBlocks: [
      {
        label: "Tối ưu cache cho Node.js / Java",
        code: `# CÁCH CHẬM: sửa 1 file trong src/ là npm ci phải tải lại từ đầu
COPY . .
RUN npm ci

# CÁCH NHANH: tách riêng manifest trước
COPY package.json package-lock.json ./
RUN npm ci
COPY src ./src
RUN npm run build`
      }
    ],
    steps: [
      "Copy riêng file khai báo thư viện trước.",
      "Chạy bước cài/tải dependencies.",
      "Copy mã nguồn và biên dịch ở các dòng cuối cùng của build stage."
    ]
  },
  {
    id: "docker-5",
    topic: "docker",
    category: "Dockerfile",
    code: "Non-root User",
    question: "Tại sao không nên chạy ứng dụng trong container với quyền root, và cách cấu hình user thường trên Alpine/Debian?",
    context: "Mặc định bên trong Docker container tiến trình chạy dưới `root` (UID 0). Nếu ứng dụng bị lỗ hổng RCE hoặc container breakout, rủi ro leo thang đặc quyền rất cao.",
    core: [
      "Tạo một system user không có đặc quyền ở runtime stage và chuyển bằng chỉ thị <code>USER &lt;ten-user&gt;</code> trước <code>ENTRYPOINT</code>/<code>CMD</code>.",
      "<strong>Điểm hay quên:</strong> Các lệnh <code>COPY</code> trước đó mặc định gán chủ sở hữu là <code>root</code>. Nếu ứng dụng cần ghi vào thư mục làm việc, phải dùng <code>COPY --chown=app:app</code> hoặc <code>RUN chown</code> trước khi chuyển sang <code>USER app</code>."
    ],
    example: "Tạo non-root user trên Alpine Linux và trên Debian/Ubuntu:",
    codeBlocks: [
      {
        label: "Non-root user trong Dockerfile & cách kiểm chứng",
        code: `# Trên Alpine (nginx:alpine, temurin:17-jre-alpine):
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --chown=appuser:appgroup --from=build /app/app.jar /app/app.jar
USER appuser

# Trên Debian/Ubuntu:
# RUN groupadd -r appgroup && useradd -r -g appgroup appuser

# Kiểm chứng sau khi chạy container:
docker exec <container_name> id
# Kết quả đúng: uid=100(appuser) gid=101(appgroup) (KHÔNG phải uid=0 root)`
      }
    ],
    steps: [
      "Tạo group &amp; user hệ thống ở stage runtime.",
      "Đặt quyền sở hữu tệp cần thiết bằng <code>--chown</code>.",
      "Đặt <code>USER &lt;tên&gt;</code> ngay trước <code>EXPOSE</code> / <code>ENTRYPOINT</code> và verify bằng <code>docker exec ... id</code>."
    ]
  },
  {
    id: "docker-6",
    topic: "docker",
    category: "Dockerfile",
    code: "ARG vs ENV",
    question: "Phân biệt ARG và ENV trong Dockerfile? Làm sao nhúng thông tin phiên bản (tag/commit) từ CI vào ứng dụng khi chạy?",
    context: "Tình huống: Bạn muốn API `/api/version` trả về đúng tên tag Git được build ở CI (ví dụ `release-1`), trong khi build cục bộ mặc định là `dev`.",
    core: [
      "<strong>ARG</strong> chỉ tồn tại <strong>lúc build</strong> (<code>docker build --build-arg KEY=VAL</code>); khi container chạy lên biến <code>ARG</code> không còn trong môi trường.",
      "<strong>ENV</strong> được lưu lại trong image và tồn tại cả <strong>lúc build lẫn lúc container chạy</strong> (có thể bị ghi đè khi chạy bằng <code>docker run -e KEY=VAL</code>).",
      "<strong>Mẫu kết hợp chuẩn:</strong> Khai báo <code>ARG APP_VERSION=dev</code> rồi gán <code>ENV APP_VERSION=${APP_VERSION}</code> ở <strong>stage cuối cùng</strong> (lưu ý: <code>ARG</code> khai báo ở stage 1 không tự truyền sang stage 2!)."
    ],
    example: "Truyền version động từ lúc build vào runtime:",
    codeBlocks: [
      {
        label: "Dockerfile & lệnh build truyền ARG",
        code: `# Trong runtime stage của Dockerfile:
ARG APP_VERSION=dev
ENV APP_VERSION=\${APP_VERSION}

# Khi build trên máy hoặc trong CI:
docker build --build-arg APP_VERSION=v1.2.0 -t my-app:v1.2.0 .

# Kiểm chứng trong container:
docker run --rm my-app:v1.2.0 env | grep APP_VERSION
# -> APP_VERSION=v1.2.0`
      }
    ],
    steps: [
      "Nhớ đặt cặp <code>ARG</code> + <code>ENV</code> ở đúng stage runtime cuối (sau lệnh <code>FROM</code> cuối).",
      "Luôn gán giá trị mặc định (như <code>=dev</code>) để khi build không truyền <code>--build-arg</code> ứng dụng vẫn chạy bình thường."
    ]
  },

  /* ===================== 3. DOCKER COMPOSE ===================== */
  {
    id: "compose-1",
    topic: "compose",
    category: "Compose",
    code: "Service DNS",
    question: "Trong Docker Compose, vì sao dùng localhost để kết nối từ App sang Database luôn bị lỗi Connection refused?",
    context: "Tình huống: Khi chạy cục bộ trên máy thật, DB_HOST=localhost hoạt động bình thường; nhưng đưa vào Docker Compose thì container App không kết nối được Postgres.",
    core: [
      "Mỗi container có <strong>network namespace riêng</strong> (IP riêng, loopback <code>127.0.0.1</code> riêng). Vì vậy <code>localhost</code> bên trong container App chỉ trỏ về chính container App.",
      "Khi các service cùng thuộc một Docker network (mặc định của Compose hoặc custom network tự khai báo), Docker cung cấp <strong>DNS nội bộ</strong>: bạn kết nối tới container khác bằng chính <strong>tên service</strong> (ví dụ <code>DB_HOST=db</code>) và <strong>cổng nội bộ của container</strong> (<code>5432</code>, không phải cổng đã map ra host)."
    ],
    example: "Cách khai báo network & biến kết nối đúng giữa app và db:",
    codeBlocks: [
      {
        label: "Kết nối đúng qua tên service trong docker-compose.yml",
        code: `services:
  db:
    image: postgres:16-alpine
    networks: [backend-net]

  app:
    build: ./app
    environment:
      DB_HOST: db       # ĐÚNG: tên service, KHÔNG dùng localhost
      DB_PORT: 5432     # Cổng bên trong container db
    networks: [backend-net]

networks:
  backend-net:`
      }
    ],
    steps: [
      "Kiểm tra <code>DB_HOST</code> hoặc upstream trong Nginx: phải khớp chính xác tên key dưới <code>services:</code>.",
      "Đảm bảo hai service có chung ít nhất một network."
    ]
  },
  {
    id: "compose-2",
    topic: "compose",
    category: "Compose",
    code: ".env & Config",
    question: "Cách tách mật khẩu và cổng động ra tệp .env trong Docker Compose để triển khai linh hoạt nhiều môi trường?",
    context: "Nguyên tắc 12-Factor App: Không ghi cứng mật khẩu, tên DB, hay cổng host vào file cấu hình được commit lên Git.",
    core: [
      "Docker Compose tự động đọc tệp <code>.env</code> nằm cùng thư mục với <code>docker-compose.yml</code> để thay thế các biểu thức <code>${TEN_BIEN}</code> (variable interpolation).",
      "Commit tệp mẫu <code>.env.example</code> (chứa tên đầy đủ các khoá và giá trị giả định) lên Git, đồng thời đưa <code>.env</code> thật vào <code>.gitignore</code>.",
      "Hỗ trợ giá trị mặc định phòng hờ bằng cú pháp <code>${PORT:-8080}</code> nếu cần."
    ],
    example: "Tách 4 biến cấu hình chuẩn giữa .env.example và docker-compose.yml:",
    codeBlocks: [
      {
        label: ".env.example & docker-compose.yml",
        code: `# --- .env.example (commit lên Git) ---
DB_NAME=myapp
DB_USER=myuser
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
  app:
    build: ./app
    environment:
      DB_NAME: \${DB_NAME}
      DB_USER: \${DB_USER}
      DB_PASSWORD: \${DB_PASSWORD}
    ports:
      - "\${APP_PORT}:8080"`
      }
    ],
    steps: [
      "Chạy <code>docker compose config</code> để xem Compose đã giải mã (render) đúng giá trị từ <code>.env</code> chưa.",
      "Thử đổi <code>APP_PORT</code> và <code>DB_PASSWORD</code> trong <code>.env</code> rồi chạy lại để xác nhận không còn chỗ nào bị hardcode."
    ]
  },
  {
    id: "compose-3",
    topic: "compose",
    category: "Compose",
    code: "Volume & Down",
    question: "Sự khác nhau giữa `docker compose down` và `docker compose down -v` đối với dữ liệu Database?",
    context: "Tình huống: Bạn vừa khởi động lại stack Compose hoặc nâng cấp version code của app, nhưng dữ liệu người dùng vừa tạo bị biến mất sạch.",
    core: [
      "<code>docker compose down</code> dừng và xoá các <strong>container</strong> và <strong>network</strong> do Compose tạo ra, nhưng <strong>GIỮ NGUYÊN các named volume</strong> khai báo ở mục <code>volumes:</code> cấp gốc.",
      "<code>docker compose down -v</code> (thêm cờ <code>--volumes</code>) sẽ <strong>XOÁ SẠCH toàn bộ named volume</strong>, biến DB thành trạng thái trống hoàn toàn — chỉ dùng khi muốn reset môi trường test từ đầu.",
      "Khai báo named volume và custom network ở cấp gốc (cùng cấp với <code>services:</code>) giúp quản lý tên tường minh và chia sẻ giữa các service."
    ],
    example: "Kiểm chứng tính bền vững dữ liệu qua chu kỳ down -> up:",
    codeBlocks: [
      {
        label: "Chu kỳ kiểm tra persistence",
        code: `docker compose up -d --build
# Tạo dữ liệu qua API hoặc SQL...

docker compose down          # Dừng & xoá container (KHÔNG dùng -v)
docker compose up -d         # Bật lại -> dữ liệu cũ VẪN CÒN

# Chỉ khi muốn xoá trắng DB để test khởi tạo lại từ đầu:
docker compose down -v`
      }
    ],
    steps: [
      "Luôn kiểm tra kỹ có khai báo <code>volumes:</code> ở cả trong service (<code>db_data:/var/lib/postgresql/data</code>) lẫn cấp gốc (<code>volumes: db_data:</code>).",
      "Cẩn thận khi dùng cờ <code>-v</code> trên môi trường có dữ liệu quan trọng."
    ]
  },
  {
    id: "compose-4",
    topic: "compose",
    category: "Compose",
    code: "Healthcheck",
    question: "Tại sao `depends_on: [db]` vẫn làm App crash ở lần khởi động đầu tiên trên volume trống, và cách xử lý triệt để?",
    context: "Khi volume DB trống, PostgreSQL mất vài giây để chạy `initdb` rồi restart nội bộ trước khi thực sự nhận kết nối TCP cổng 5432.",
    core: [
      "<code>depends_on</code> dạng danh sách ngắn chỉ chờ container <code>db</code> chuyển sang trạng thái <em>running</em>, chứ không chờ tiến trình Postgres bên trong sẵn sàng nhận query.",
      "<strong>Giải pháp chuẩn:</strong> Thêm khối <code>healthcheck:</code> cho <code>db</code> (dùng <code>pg_isready</code>) và cho <code>app</code>, rồi dùng điều kiện <code>depends_on: db: condition: service_healthy</code>.",
      "<strong>Lưu ý công cụ check:</strong> Image tối giản như <code>eclipse-temurin:17-jre-alpine</code> thường <strong>không cài sẵn <code>curl</code></strong> nhưng có sẵn <strong><code>wget</code></strong> (BusyBox). Cần chọn đúng công cụ có trong image hoặc cài thêm nếu cần."
    ],
    example: "Cấu hình healthcheck cho PostgreSQL và Spring Boot/HTTP service trên Alpine:",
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
      "Dùng <code>$$</code> trong Compose YAML khi muốn truyền biến môi trường của container vào shell bên trong (tránh Compose nội suy từ <code>.env</code>).",
      "Test trên volume trống: <code>docker compose down -v &amp;&amp; docker compose up -d</code>, kiểm tra <code>RestartCount</code> của app phải bằng <code>0</code>."
    ]
  },
  {
    id: "compose-5",
    topic: "compose",
    category: "Compose",
    code: "Proxy & Limits",
    question: "Mô hình chuẩn đặt Backend & DB sau Reverse Proxy (Nginx): mở cổng thế nào và giới hạn RAM ra sao?",
    context: "Trong production, không nên phơi trực tiếp cổng Database (5432) hay Backend (8080) ra ngoài máy chủ nếu đã có Reverse Proxy đứng trước.",
    core: [
      "<strong>Cô lập cổng (Port Isolation):</strong> Chỉ service <code>proxy</code> khai báo <code>ports: [\"8080:80\"]</code> (hoặc <code>80:80</code>, <code>443:443</code>). Các service <code>app</code> và <code>db</code> bỏ hẳn mục <code>ports:</code>, chỉ giao tiếp qua mạng nội bộ Docker.",
      "<strong>Chính sách khởi động lại:</strong> Đặt <code>restart: unless-stopped</code> cho mọi service để hệ thống tự phục hồi khi server reboot hoặc container gặp sự cố.",
      "<strong>Giới hạn bộ nhớ (Resource Limits):</strong> Đặt <code>mem_limit: 512m</code> (Compose v2 standalone) để tránh một service rò rỉ RAM làm treo toàn bộ máy chủ."
    ],
    example: "Cấu hình Nginx proxy + giới hạn tài nguyên app:",
    codeBlocks: [
      {
        label: "Compose + Nginx upstream chuẩn",
        code: `# --- docker-compose.yml ---
  app:
    build: ./app
    restart: unless-stopped
    mem_limit: 512m
    # Không mở ports ra host

  proxy:
    image: nginx:1.27-alpine
    restart: unless-stopped
    ports:
      - "8080:80"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      app:
        condition: service_healthy

# --- nginx/default.conf ---
server {
    listen 80;
    location / {
        proxy_pass http://app:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
}`
      }
    ],
    steps: [
      "Kiểm tra <code>docker compose ps</code>: chỉ có <code>proxy</code> hiện ánh xạ cổng ra <code>0.0.0.0:8080</code>.",
      "Kiểm tra giới hạn RAM bằng <code>docker stats --no-stream</code> hoặc <code>docker inspect &lt;app&gt; --format '{{.HostConfig.Memory}}'</code>."
    ]
  },

  /* ===================== 4. CI/CD & GHCR ===================== */
  {
    id: "cicd-1",
    topic: "cicd",
    category: "CI/CD",
    code: "GitHub Actions CI",
    question: "Cấu trúc một pipeline CI chuẩn trên GitHub Actions gồm những bước nào để vừa nhanh vừa tin cậy?",
    context: "Mỗi khi có code mới push lên `main` hoặc mở Pull Request vào `main`, CI cần tự động chạy test, tối ưu cache thư viện và đóng gói artifact.",
    core: [
      "<strong>Trigger:</strong> Kết hợp <code>push</code> và <code>pull_request</code> vào nhánh chính để chặn lỗi ngay từ bước review PR.",
      "<strong>Thứ tự chuẩn:</strong> Checkout mã (<code>actions/checkout@v4</code>) → Setup ngôn ngữ + bật <code>cache</code> dependencies (<code>actions/setup-java@v4</code> với <code>cache: gradle</code>/<code>maven</code>, hoặc <code>setup-node@v4</code> với <code>cache: npm</code>) → Chạy test → Build sản phẩm → Lưu artifact (<code>actions/upload-artifact@v4</code>).",
      "Nếu dự án nằm trong thư mục con (ví dụ <code>app/</code> hoặc <code>backend/</code>), đặt <code>defaults.run.working-directory</code> để tránh lỗi không tìm thấy file build."
    ],
    example: "Workflow CI cho dự án Java/Gradle nằm trong thư mục app/:",
    codeBlocks: [
      {
        label: ".github/workflows/ci.yml",
        code: `name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: app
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
      "Đảm bảo tên action dùng phiên bản ổn định (như <code>@v4</code>).",
      "Kiểm tra tab <strong>Actions</strong> sau khi push xem bước cache có hit ở lần chạy thứ 2 và Artifacts có xuất hiện không."
    ]
  },
  {
    id: "cicd-2",
    topic: "cicd",
    category: "CI/CD",
    code: "GHCR & Permissions",
    question: "Cách đăng nhập và đẩy Docker image lên GitHub Container Registry (GHCR) trong GitHub Actions không cần tạo PAT thủ công?",
    context: "Tình huống: Workflow báo lỗi `denied: permission_denied` hoặc thiếu secret khi login `ghcr.io`.",
    core: [
      "GitHub Actions cấp sẵn token tự động <code>${{ secrets.GITHUB_TOKEN }}</code> — không cần tạo Personal Access Token (PAT) riêng nếu đẩy vào cùng repository.",
      "Bắt buộc khai báo khối <code>permissions:</code> ở workflow hoặc job với <code>contents: read</code> và <code>packages: write</code> thì <code>GITHUB_TOKEN</code> mới có quyền ghi lên GHCR.",
      "Mặc định package mới đẩy lên GHCR có chế độ <strong>Private</strong>; nếu muốn người khác hoặc máy triển khai pull không cần login, phải vào <em>Packages &rarr; Package settings &rarr; Change visibility &rarr; Public</em>."
    ],
    example: "Cấu hình trigger theo tag release-* và đăng nhập GHCR chuẩn:",
    codeBlocks: [
      {
        label: "Permissions & Login GHCR",
        code: `on:
  push:
    tags:
      - 'release-*'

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
      "Kiểm tra repo settings mục <em>Workflow permissions</em> hoặc khai báo trực tiếp <code>permissions: packages: write</code> trong YAML.",
      "Sau khi push thành công, thử kéo image ở chế độ ẩn danh (<code>docker logout ghcr.io &amp;&amp; docker pull ...</code>) để chắc chắn visibility đã là Public nếu cần."
    ]
  },
  {
    id: "cicd-3",
    topic: "cicd",
    category: "CI/CD",
    code: "Lowercase Owner",
    question: "Tại sao đẩy image lên ghcr.io/${{ github.repository_owner }}/... hay bị lỗi khi tên tài khoản GitHub có chữ in hoa?",
    context: "Lỗi kinh điển: `invalid reference format: repository name must be lowercase` khi chạy `docker/build-push-action`.",
    core: [
      "Đặc tả OCI / Docker Registry (bao gồm Docker Hub và GHCR) <strong>bắt buộc tên image phải viết hoàn toàn bằng chữ thường</strong> (lowercase).",
      "Trong khi đó, <code>github.repository_owner</code> giữ nguyên chữ in hoa nếu tài khoản GitHub của bạn có chữ hoa (ví dụ <code>NguyenVanA</code>).",
      "Cách khắc phục gọn nhẹ: dùng bash parameter expansion <code>${GITHUB_REPOSITORY_OWNER,,}</code> để chuyển toàn bộ sang chữ thường, hoặc dùng <code>docker/metadata-action@v5</code>."
    ],
    example: "Chuẩn hoá tên owner sang chữ thường trước khi build & push:",
    codeBlocks: [
      {
        label: "Chuyển lowercase cho GHCR tag",
        code: `      - name: Lowercase repository owner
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
      "Chú ý cả tham số <code>context:</code> — phải trỏ đúng tới thư mục chứa <code>Dockerfile</code> (ví dụ <code>./app</code> thay vì <code>.</code>).",
      "Luôn kiểm tra log step build xem tên image cuối cùng đã viết thường toàn bộ chưa."
    ]
  },
  {
    id: "cicd-4",
    topic: "cicd",
    category: "CI/CD",
    code: "CD Gate & Tags",
    question: "Làm sao đảm bảo chỉ đẩy Docker image khi test xanh, gắn đồng thời tag :latest và nhúng tên tag vào phiên bản app?",
    context: "Trong quy trình CD chuẩn, không bao giờ được phép đẩy một Docker image mà bộ kiểm thử của nó đang thất bại.",
    core: [
      "<strong>Quality Gate:</strong> Tách job <code>test</code> và job <code>release</code> với <code>needs: test</code> (hoặc chạy step test trước step build-push trong cùng job) — nếu test fail, pipeline dừng ngay lập tức.",
      "<strong>Multi-tag:</strong> Truyền nhiều tag cách nhau bởi dấu xuống dòng (<code>|</code>) trong <code>docker/build-push-action</code> để vừa lưu tag phiên bản (<code>:release-1</code>) vừa cập nhật con trỏ <code>:latest</code>.",
      "<strong>Nhúng version:</strong> Truyền <code>build-args: APP_VERSION=${{ github.ref_name }}</code> vào Dockerfile để ứng dụng biết chính xác nó được build từ tag nào."
    ],
    example: "Pipeline tách job test -> release, gắn multi-tag và build-args:",
    codeBlocks: [
      {
        label: "Pipeline CD chuẩn (needs: test + multi-tag + build-args)",
        code: `jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run: { working-directory: app }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: '17', cache: gradle }
      - run: chmod +x gradlew && ./gradlew test --no-daemon

  release:
    needs: test
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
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
          build-args: |
            APP_VERSION=\${{ github.ref_name }}
          tags: |
            ghcr.io/\${{ steps.meta.outputs.owner }}/my-app:\${{ github.ref_name }}
            ghcr.io/\${{ steps.meta.outputs.owner }}/my-app:latest`
      }
    ],
    steps: [
      "Đảm bảo Dockerfile đã khai báo <code>ARG APP_VERSION=dev</code> và <code>ENV APP_VERSION=${APP_VERSION}</code> ở stage cuối.",
      "Kiểm thử sau phát hành: kéo image về chạy và gọi endpoint version để xác nhận khớp tên tag."
    ]
  },
  {
    id: "cicd-5",
    topic: "cicd",
    category: "CI/CD",
    code: "File Permissions",
    question: "Tại sao script hoặc `./gradlew` chạy bình thường trên Windows nhưng lên Linux CI / Docker lại báo `Permission denied`?",
    context: "Hệ thống file trên Windows (NTFS) không phân biệt bit quyền thực thi (executable bit +x) như Linux/macOS.",
    core: [
      "Git lưu chế độ file dưới dạng <code>100644</code> (không có quyền thực thi) hoặc <code>100755</code> (có quyền thực thi <code>+x</code>).",
      "Nếu tệp được tạo/commit từ Windows, nó thường mang mode <code>100644</code>. Khi runner Linux (GitHub Actions hoặc Dockerfile) chạy trực tiếp <code>./gradlew</code> hay <code>./deploy.sh</code> sẽ gặp lỗi <code>Permission denied</code>.",
      "Cách sửa triệt để tận gốc trên Git: <code>git update-index --chmod=+x &lt;đường-dẫn&gt;</code> và commit lại."
    ],
    example: "Kiểm tra mode hiện tại trong Git và bật quyền thực thi chuẩn:",
    codeBlocks: [
      {
        label: "Fix quyền thực thi lưu vào Git index",
        code: `# Kiểm tra mode hiện tại (100644 là chưa có +x):
git ls-files --stage app/gradlew

# Cấp quyền thực thi và lưu vào Git:
chmod +x app/gradlew
git update-index --chmod=+x app/gradlew
git commit -m "Make gradlew executable"

# Kiểm tra lại (phải thành 100755):
git ls-files --stage app/gradlew`
      }
    ],
    steps: [
      "Luôn kiểm tra <code>git ls-files --stage</code> với các file <code>*.sh</code>, <code>gradlew</code>, <code>mvnw</code>.",
      "Trong Dockerfile và CI YAML vẫn có thể thêm <code>chmod +x</code> trước khi chạy để phòng hờ."
    ]
  },

  /* ===================== 5. DEBUG & VẬN HÀNH ===================== */
  {
    id: "debug-1",
    topic: "debug",
    category: "Debug",
    code: "Bottom-up Debug",
    question: "Phương pháp chẩn đoán theo tầng (Bottom-up) khi một hệ thống multi-container `Proxy -> App -> DB` không chạy?",
    context: "Đừng đoán mò hay sửa loạn nhiều file cùng lúc: trong hệ thống nhiều tầng, lỗi ở tầng dưới (DB) sẽ kéo theo lỗi dây chuyền ở tầng trên (App, Proxy).",
    core: [
      "<strong>Bước 1 (Trạng thái tổng):</strong> <code>docker compose ps</code> xem container nào <code>Exit</code>, <code>Restarting</code> hoặc <code>unhealthy</code>.",
      "<strong>Bước 2 (Kiểm tra từ dưới lên):</strong> Xem log <code>db</code> trước → đảm bảo DB lên và nhận kết nối → xem log <code>app</code> → đảm bảo app lên và kết nối được DB → cuối cùng mới kiểm tra <code>proxy</code>.",
      "<strong>Bước 3 (Kiểm chứng mạng nội bộ):</strong> Đứng trong container proxy gọi thử trực tiếp sang app để khoanh vùng lỗi nằm ở Nginx config hay ở App."
    ],
    example: "Chuỗi lệnh chẩn đoán bài bản từng tầng:",
    codeBlocks: [
      {
        label: "Quy trình debug theo chuỗi DB -> App -> Proxy",
        code: `docker compose ps
docker compose logs --tail=50 db
docker compose logs --tail=50 app
docker compose logs --tail=50 proxy

# Kiểm tra từ bên trong container proxy có chạm tới app không:
docker compose exec proxy wget -qO- http://app:8080/actuator/health`
      }
    ],
    steps: [
      "Đọc kỹ dòng thông báo lỗi đầu tiên (root cause) trong log thay vì đọc các dòng stack trace kéo theo phía sau.",
      "Sửa từng nguyên nhân một rồi chạy kiểm chứng lại bằng lệnh cụ thể."
    ]
  },
  {
    id: "debug-2",
    topic: "debug",
    category: "Debug",
    code: "4 Lỗi kinh điển",
    question: "Nhận diện nhanh 4 lỗi cấu hình kinh điển khi nối `Nginx Proxy -> Backend App -> PostgreSQL` trong Compose?",
    context: "Đây là 4 lỗi xảy ra thường xuyên nhất trong thực tế vận hành Docker Compose có reverse proxy.",
    core: [
      "<strong>1. Lệch tên biến giữa .env và Compose:</strong> Ví dụ <code>.env</code> đặt <code>DB_PASSWORD=...</code> nhưng Compose lại viết <code>${DB_PASS}</code> → container nhận giá trị rỗng và báo lỗi thiếu mật khẩu khi khởi tạo.",
      "<strong>2. Trùng cổng Host:</strong> Cả <code>proxy</code> (<code>8080:80</code>) và <code>app</code> (<code>8080:8080</code>) cùng bind vào cổng <code>8080</code> của máy chủ → Docker báo <code>port is already allocated</code>.",
      "<strong>3. App gọi DB qua localhost:</strong> Đặt <code>DB_HOST=localhost</code> trong container App → log App báo <code>Connection to localhost:5432 refused</code>.",
      "<strong>4. Nginx proxy_pass sai cổng upstream:</strong> Nginx cấu hình <code>proxy_pass http://app:8081;</code> trong khi App lắng nghe cổng <code>8080</code> → gọi qua Proxy trả về <code>502 Bad Gateway</code>."
    ],
    example: "Ánh xạ triệu chứng trong log → nguyên nhân gốc:",
    codeBlocks: [
      {
        label: "Bảng đối chiếu Triệu chứng -> Nguyên nhân",
        code: `# Triệu chứng 1 (logs db): "Database is uninitialized and superuser password is not specified"
# -> Kiểm tra tên biến \${...} ở service db có khớp .env không.

# Triệu chứng 2 (compose up): "Bind for 0.0.0.0:8080 failed: port is already allocated"
# -> Chỉ giữ ports: ở proxy, xoá ports: khỏi app/db.

# Triệu chứng 3 (logs app): "Connection to localhost:5432 refused"
# -> Đổi DB_HOST từ localhost thành tên service (db).

# Triệu chứng 4 (logs proxy): "connect() failed (111: Connection refused) while connecting to upstream" -> 502
# -> Kiểm tra cổng trong proxy_pass http://app:<port>; có khớp server.port của app không.`
      }
    ],
    steps: [
      "Dùng <code>docker compose config</code> để phát hiện ngay các biến môi trường bị nội suy thành chuỗi rỗng.",
      "Đảm bảo sơ đồ cổng khớp nhau từng chặng: Host <code>8080</code> &rarr; Proxy <code>80</code> &rarr; App <code>8080</code> &rarr; DB <code>5432</code>."
    ]
  },
  {
    id: "debug-3",
    topic: "debug",
    category: "Debug",
    code: "Port Conflict",
    question: "Cách xử lý khi gặp lỗi `port is already allocated` hoặc `address already in use` trên Linux / Docker?",
    context: "Thường gặp khi quên tắt một container test cũ hoặc một project Compose ở thư mục khác đang chiếm cùng cổng 8080/5432.",
    core: [
      "Chỉ một tiến trình/container được quyền lắng nghe trên một cặp IP:Port của máy chủ tại cùng thời điểm.",
      "<strong>Cách truy vết:</strong> Dùng <code>docker ps</code> để xem container nào đang giữ cổng (cột <code>PORTS</code>). Nếu không phải Docker container, dùng <code>ss -ltnp</code> (Linux) để tìm PID tiến trình hệ thống đang giữ cổng."
    ],
    example: "Tìm và giải phóng cổng đang bị chiếm dụng:",
    codeBlocks: [
      {
        label: "Truy vết & giải phóng cổng",
        code: `# 1. Liệt kê container đang chạy và cổng đang chiếm:
docker ps --format "table {{.Names}}\\t{{.Ports}}"

# 2. Kiểm tra tất cả cổng TCP đang mở trên máy Linux:
ss -ltnp | grep :8080

# 3. Dừng container lẻ hoặc stack Compose cũ:
docker rm -f <ten_container>
docker compose -f <duong_dan_cu>/docker-compose.yml down`
      }
    ],
    steps: [
      "Kiểm tra bằng <code>docker ps</code> trước (90% do container cũ chưa dọn).",
      "Dừng sạch stack cũ bằng <code>docker compose down</code> thay vì giết tiến trình bừa bãi."
    ]
  },
  {
    id: "debug-4",
    topic: "debug",
    category: "Debug",
    code: "Rate Limit & Push",
    question: "Cách xử lý lỗi Docker Hub `toomanyrequests: You have reached your pull rate limit` và lỗi `git push` bị từ chối khi khởi tạo repo?",
    context: "Hai lỗi hạ tầng hay gặp khi làm việc trong mạng dùng chung (văn phòng/phòng lab) hoặc khi đẩy lịch sử Git có sẵn lên repo mới.",
    core: [
      "<strong>Docker Hub Rate Limit:</strong> Docker Hub giới hạn số lượt pull ẩn danh theo IP (ví dụ 100 pulls/6 giờ/IP). Khi nhiều máy chung NAT cùng pull sẽ chạm ngưỡng ngay → chạy <code>docker login</code> bằng tài khoản Docker Hub cá nhân để tăng hạn mức.",
      "<strong>Git push bị từ chối (Updates were rejected / repository not empty):</strong> Xảy ra khi repo remote vừa tạo lỡ có sẵn commit (như file README.md mặc định) khác nhánh với máy local. Nếu là repo mới tinh cần đẩy bundle/lịch sử gốc lên, phải tạo lại repo hoàn toàn rỗng; tuyệt đối không lạm dụng <code>--force</code> trên nhánh đã có code chung."
    ],
    example: "Đăng nhập Docker Hub và kiểm tra remote trước khi push:",
    codeBlocks: [
      {
        label: "Xử lý pull rate limit & kiểm tra remote",
        code: `# Đăng nhập Docker Hub cá nhân:
docker login

# Kiểm tra trạng thái remote trước khi push:
git remote -v
git fetch origin
git status`
      }
    ],
    steps: [
      "Với rate limit: đăng nhập Docker Hub hoặc chuyển sang mirror/registry khác nếu có.",
      "Với repo mới: luôn bỏ chọn <em>Add a README file</em> và <em>Add .gitignore</em> khi tạo repo trống trên GitHub để import lịch sử có sẵn."
    ]
  },
  {
    id: "debug-5",
    topic: "debug",
    category: "Debug",
    code: "Actions Not Firing",
    question: "Đã push tệp workflow lên GitHub nhưng tab Actions trống trơn không chạy — cần kiểm tra những điểm nào?",
    context: "Một workflow không chạy thường do 1 trong 4 nguyên nhân: sai thư mục, sai tên nhánh/tag filter, cú pháp YAML lỗi, hoặc repo chưa bật Actions.",
    core: [
      "<strong>1. Đúng đường dẫn:</strong> Tệp phải nằm chính xác trong <code>.github/workflows/&lt;ten&gt;.yml</code> (hoặc <code>.yaml</code>), chú ý dấu chấm đầu <code>.github</code> và chữ <code>s</code> ở <code>workflows</code>.",
      "<strong>2. Quyền Actions trên repo:</strong> Vào <em>Settings &rarr; Actions &rarr; General</em>, đảm bảo đã chọn <strong>Allow all actions and reusable workflows</strong>.",
      "<strong>3. Khớp điều kiện <code>on:</code>:</strong> Nếu workflow chỉ đặt <code>tags: ['release-*']</code> thì push commit thường lên <code>main</code> sẽ KHÔNG chạy; nếu đặt <code>branches: [main]</code> thì push lên nhánh khác cũng không chạy.",
      "<strong>4. Lỗi cú pháp YAML:</strong> Thụt lề sai bằng Tab thay vì Space sẽ làm workflow không hợp lệ."
    ],
    example: "Kiểm tra nhanh đường dẫn và cú pháp YAML trước khi push:",
    codeBlocks: [
      {
        label: "Kiểm tra workflow hợp lệ ở local",
        code: `# 1. Kiểm tra đường dẫn có đúng .github/workflows/ không:
git ls-files .github/workflows/

# 2. Kiểm tra YAML syntax nhanh bằng Python (nếu có PyYAML):
python3 -c "import yaml,glob; [yaml.safe_load(open(f)) for f in glob.glob('.github/workflows/*.yml')]; print('YAML valid')"

# 3. Nhớ push cả tag nếu trigger là tags:
git push origin release-1`
      }
    ],
    steps: [
      "Kiểm tra tab <strong>Actions</strong> xem có thông báo lỗi YAML hay nút bật Actions không.",
      "Kiểm tra <code>Settings &gt; Actions &gt; General</code> và xác nhận điều kiện <code>on:</code> khớp với thao tác push bạn vừa thực hiện."
    ]
  }
];

const STORAGE_KEY = "devops_general_flashcards_v1";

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
