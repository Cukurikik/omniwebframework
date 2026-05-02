import json
import os

categories = [
    "Pengantar & Fondasi", 
    "Sintaks OMNI Language", 
    "Layer Sistem (Bare Metal)", 
    "Layer Network (Concurrency)", 
    "Layer Compute (Data/ML)", 
    "Layer Interface (UI)", 
    "Layer Business (Logic)", 
    "Perintah CLI", 
    "OMNI-NEXUS & Konfigurasi", 
    "Standard Library & Modul", 
    "Singularity Tier (Eksperimental)", 
    "Cloud & Deployment"
]

docs = []
doc_id = 1

def add_doc(cat_idx, title, content):
    global doc_id
    id_str = title.lower().replace(" ", "-").replace("(", "").replace(")", "").replace("/", "").replace("@", "").replace(".", "")
    docs.append({
        "id": f"doc-{doc_id}-{id_str}",
        "category": categories[cat_idx],
        "title": title,
        "content": content
    })
    doc_id += 1

# --- Cat 0: Pengantar & Fondasi (10)
add_doc(0, "Apa itu OMNI Framework?", "OMNI Framework adalah sistem runtime polylingual revolusioner yang menyatukan 15 bahasa pemrograman ke dalam satu runtime tunggal berbasis LLVM-Omni. Framework ini dirancang untuk mengeliminasi fragmentasi dalam rekayasa perangkat lunak modern dan melampaui kapabilitas ekosistem konvensional seperti Node.js, JVM, atau .NET.")
add_doc(0, "Visi dan Misi", "Mengakhiri microservice spaghetti dan serialization overhead. Developer dapat memilih bahasa terbaik untuk setiap domain dalam satu proyek, tanpa over-engineering.")
add_doc(0, "Universal AST (UAST)", "Semua 15 bahasa dipetakan ke dalam Universal Abstract Syntax Tree. UAST memungkinkan pemanggilan fungsi lintas bahasa dengan zero-copy data transfer.")
add_doc(0, "LLVM-Omni Compiler", "Backend kompilasi ini mengubah UAST menjadi instruksi mesin tingkat rendah yang dioptimalkan dengan pass vectorize, inline, dan unroll. Target: x86_64, ARM64, WASM32, RISC-V.")
add_doc(0, "Domain Layer Segregation", "Arsitektur Omni secara ketat mengkategorikan bahasa: System (C, C++, Rust), Network (Go, JS), Compute (Py, Julia, R), Interface (TS, Swift, HTML), Business (GraphQL, C#, Ruby, PHP).")
add_doc(0, "Prasyarat Instalasi", "Anda memerlukan Go 1.24+, Rust 2024 Edition, Node.js 22+, dan Git 2.40+ untuk membangun gateway dan runtime inti.")
add_doc(0, "Membangun dari Source", "Clone repo: `git clone https://github.com/Cukurikik/Omni.git`. Build Go gateway di `api/` dan Rust runtime di `omni-runtime/core/`.")
add_doc(0, "Aplikasi Hello World", "Buat file `hello.omni`. Dalam file tersebut, anda bisa mendeklarasikan `@rust` untuk string parsing dan `@go` untuk web server, lalu menghubungkannya di blok `main()`.")
add_doc(0, "Kinerja Zero-Copy", "Saat Rust memanggil Go atau sebaliknya, UAST memastikan objek di memori direferensikan via pointer (untuk data >1MB), menghindari biaya marshalling JSON atau gRPC.")
add_doc(0, "Memahami Ekosistem", "Ekosistem mencakup OMNI CLI untuk manajemen, OMNI-NEXUS untuk package, dan OMNI Cloud untuk deployment via unikernel.")

# --- Cat 1: Sintaks OMNI Language (10)
add_doc(1, "Struktur File .omni", "File dengan ekstensi `.omni` memfasilitasi penulisan kode lintas bahasa. Mulai dengan `module <nama>` dan blok bahasa spesifik dengan decorator f.e. `@rust`.")
add_doc(1, "Sistem Import & Use", "Gunakan `use @domain/module::{A, B}` untuk memanggil modul. Contoh: `use @system/crypto::{AES256}`.")
add_doc(1, "Deklarasi Struct", "Struct ditulis mirip Rust. Properti bersifat immutable by default. Tambahkan keyword `mutable` untuk mutabilitas eksplisit.")
add_doc(1, "Decorator Bahasa (@rust, @go dll)", "Awali sebuah blok fungsi dengan `@rust` atau `@go` untuk menginstruksikan Orchestrator menggunakan parser spesifik.")
add_doc(1, "Fungsi Publik (pub fn)", "Gunakan `pub fn <nama> (args) -> Type` untuk mengekspos fungsi agar bisa diakses oleh bahasa / layer lain dalam OMNI.")
add_doc(1, "Monadic Error Handling", "Tidak ada `try/catch`. OMNI memaksa developer menggunakan `Result<T, E>`. Contoh: `fn process() -> Result<Data, Error>`.")
add_doc(1, "Operator Tanda Tanya (?)", "Digunakan di belakang pemanggilan fungsi fallible untuk langsung mereturn Error jika gagal (Propagasi Error).")
add_doc(1, "Guard Clauses", "Gunakan `guard <condition> else { return Err(...) }` untuk validasi awal yang bersih dan mudah dibaca tanpa nested if.")
add_doc(1, "Immutability & mutable", "Semua variabel `let x = 5` bersifat konstan. Jika ingin data berubah: `let mutable count = 0`.")
add_doc(1, "Tipe Data Primitif", "Mendukung `String`, `UUID`, angka presisi spesifik (`u32`, `i64`, `f64`), boolean, dan struktur data built-in `List<T>`, `Map<K,V>`.")

# --- Cat 2: Layer Sistem (Bare Metal) (7)
add_doc(2, "Konsep System Layer", "Digunakan untuk Kernel I/O, operasi memori tingkat rendah, dan performa tinggi secara native tanpa garbage collection.")
add_doc(2, "Bahasa C (FFI Binding)", "Gunakan `@c` untuk driver perangkat atau FFI wrapper. Integrasi melalui interface `extern \"omni-c\" fn`.")
add_doc(2, "Bahasa C++ (Metaprogramming/GPU)", "C++ sangat cocok untuk template metaprogramming dan bindings GPU (CUDA/Metal). Deklarasi dengan `@cpp_template<T>`.")
add_doc(2, "Bahasa Rust (Memory Safe)", "Bahasa utama untuk memanipulasi struktur data kritis, cryptography, dan parser berkat Borrow Checker.")
add_doc(2, "Memory Ownership di OMNI", "Saat data dioper dari Rust ke bahasa layer atas, OMNI menggunakan `own<T>` (transfer ownership) atau `borrow<T>` (referensi).")
add_doc(2, "Akses Hardware Langsung", "Modul-modul di System Layer dapat diizinkan mengakses driver atau memori secara langsung jika dimanifestasikan di `[permissions]` Omnifile.")
add_doc(2, "Pembatasan Akses", "UI atau Business layer dilarang secara langsung mengakses instruksi System Layer tanpa melewati antarmuka proxy UAST.")

# --- Cat 3: Layer Network (Concurrency) (7)
add_doc(3, "Konsep Network & Concurrency", "Menangani ribuan koneksi konkuren, websockets, dan gateway dengan efisien berkat green threads atau async event loop.")
add_doc(3, "Bahasa Go (Goroutines)", "Manfaatkan `@go` untuk web server, HTTP/3, dan routing traffic mikro berkat scheduler goroutine yang teruji.")
add_doc(3, "Pembuatan Go HTTP Server", "Deklarasikan `service PaymentServer on :8443` di dalam blok `@go`. Gunakan `go::http::ListenAndServe`.")
add_doc(3, "Bahasa JavaScript (Async I/O)", "Sempurna untuk integrasi dengan ekosistem streaming, webhook non-blocking, serta manipulasi JSON yang terstruktur longgar.")
add_doc(3, "Event Loop Bridge", "Saat event loop JS memanggil fungsi Go, UAST menengahi agar runtime Node/V8 diisolasi tanpa blocking eksekusi utama.")
add_doc(3, "Lifecycle Request", "Setiap request dialirkan dari Go Gateway -> Handler Lintas Layer -> Pengumpulan Data (Compute/System) -> Response JS/Go.")
add_doc(3, "Middleware API", "Middleware seperti RateLimit, JWT Auth, dan struktur Logger didefinisikan secara deklaratif di blok route.")

# --- Cat 4: Layer Compute (Data/ML) (7)
add_doc(4, "Konsep Compute & ML", "Bahasa di layer ini didesain khusus untuk matematika kompleks, science pipeline, AI/ML tanpa membebani server utama.")
add_doc(4, "Bahasa Python (ML/Scripting)", "Pemuatan model TensorFlow, PyTorch dan pipeline ETL di dalam ruang lingkup `@python` menggunakan `py::` namespace.")
add_doc(4, "Bahasa Julia (HPC & SIMD)", "Digunakan untuk High-Performance Computing numerik. Eksekusi lebih cepat berkat makro `@julia_simd` langsung di LLVM.")
add_doc(4, "Bahasa R (Statistik)", "Pemodelan statistik berat, analisa regresi, A/B Testing dipanggil dari interface bisnis ke `r::stat` pipeline.")
add_doc(4, "Zero-Copy Tensor Bridge", "Data array multi-dimensi (Tensor) dibagikan antara Python dan C++ via memori bersama Universal AST, menghindari lambda payload limits.")
add_doc(4, "Offloading Tasks", "Komputasi berat ML / Analisa secara otomatis dijadwalkan pada thread pool terpisah dari event loop network (Go/JS).")
add_doc(4, "Inference Runtime", "Omni ML Module menjembatani ONNX atau SafeTensors dengan eksekusi secepat kedipan mata secara paralel melalui GPU interface layer Sistem.")

# --- Cat 5: Layer Interface (UI) (7)
add_doc(5, "Konsep Interface Layer", "Fokus penuh untuk render UI sisi server/klien, contract typesafe, atau jembatan komponen front-end framework modern.")
add_doc(5, "TypeScript (Type-Safe API)", "Deklarasi Interface, DTO untuk frontend, dan integrasi logic client-server secara kuat melalui `ts::` types.")
add_doc(5, "HTML Semantic & WASM", "Pendefinisian dokumen web responsif atau markup WebAssembly dengan `html_template`.")
add_doc(5, "Swift (Native Mobile/Apple)", "OMNI bisa mengompilasi logika bisnis langsung ke native target Apple (iOS/visionOS) menggunakan subset `swift::UIKit`.")
add_doc(5, "Isomorphic Logic", "Kode validasi (misal validasi email) ditulis sekali dan dirender langsung untuk backend API atau disuntik ke klien WASM.")
add_doc(5, "Data Binding lintas AST", "Perubahan model C# atau Rust langsung diterjemahkan ke tipe data TypeScript lewat LSP saat proses development.")
add_doc(5, "GraphQL via UI Layer", "UI Layer dapat menspesifikkan kueri spesifik yang kemudian di-resolve oleh Engine Go atau Business layer PHP secara aman.")

# --- Cat 6: Layer Business (Logic) (7)
add_doc(6, "Konsep Business Layer", "Pusat implementasi logika korporat, aturan bisnis, Domain-Driven Design (DDD), dan skema basis data tingkat tinggi.")
add_doc(6, "Bahasa C# (Enterprise & DDD)", "Membawa robustness dari arsitektur OOP dan CQRS ke dalam micro-monolith via namespace `cs::domain`.")
add_doc(6, "Bahasa Ruby (Conventions & Routing)", "Fokus produktivitas ekstrim. Sempurna untuk deklarasi DSL, skrip routing dinamis, dan integrasi webhook berkat `rb::route`.")
add_doc(6, "Bahasa PHP (Legacy Web Lifecycle)", "Mendukung migrasi kode CMS (seperti WordPress), skrip backend web sekuensial, dan interop cepat legacy via `php::web`.")
add_doc(6, "Bahasa GraphQL (Skema Contract)", "Bahasa deklaratif eksklusif untuk mendefinisikan API contract antara klien UI dengan resolusi backend data. Menggunakan decorator `@schema`.")
add_doc(6, "Event Sourcing", "Implementasi Event Sourcing di C# terintegrasi langsung dengan layer logging / memory pool di Rust.")
add_doc(6, "Aturan Domain Segregation Lanjutan", "Layer bisnis hanya dapat berinteraksi ke Database (lewat OMNI DB modul) dan merespons ke Interface layer, mengasingkannya dari network sockets mentah.")

# --- Cat 7: Perintah CLI (10)
add_doc(7, "omni init", "Membangun scaffolding proyek baru OMNI. Opsi `--template fintech` menghasilkan struktur siap rilis untuk industri tertentu.")
add_doc(7, "omni scan", "Menganalisa performa, static type checking, dan mendeteksi pelanggangan kebijakan lintas AST.")
add_doc(7, "omni fix", "Menerapkan linting, memperbaiki formatting antar-15 bahasa dan menyesuaikan konfigurasi otomatis.")
add_doc(7, "omni run", "Menjalankan aplikasi dari entry point misal `omni run hello.omni` untuk environment development.")
add_doc(7, "omni build", "Melakukan kompilasi bytecode IR UAST untuk mode testing atau staging.")
add_doc(7, "omni build --release", "Proses agregasi kompiler LLVM penuh menghasilkan file eksekuti machine code teroptimasi (production target).")
add_doc(7, "omni unikernel build", "Menghasilkan Unikernel (stand-alone OS) terkecil 3-8MB yang mampu langsung diboot di hypervisor modern.")
add_doc(7, "omni test", "Menjalankan unit test dan integration test untuk 15 bahasa secara paralel.")
add_doc(7, "omni bench", "Mem-profiling execution latency antar komponen layer, mendeteksi hambatan memory, dan zero-copy violation.")
add_doc(7, "omni profile", "Menjalankan CPU dan memory profiler, terintegrasi dengan flamegraph untuk analisis deep hardware resource.")

# --- Cat 8: OMNI-NEXUS & Konfigurasi (9)
add_doc(8, "Mengenal OMNI-NEXUS", "Kumpulan paket gabungan yang mengeliminasi NPM, Cargo, PyPI, atau RubyGems; menyediakan package universal dalam satu titik `nexus.omniframework.dev`.")
add_doc(8, "Omnifile.toml", "Manifest proyek utama pengganti package.json/Cargo.toml, mencakup Metadata, Dependencies, dan target kompilasi.")
add_doc(8, "[package] Metadata", "Blok yang mendefinisikan `name`, `version`, `authors`, `description`, `license`, dan `edition = \"omni-2025\"`.")
add_doc(8, "[dependencies] & [dev]", "Modul inti ditambahkan di sini misal `omni-std = \"^2.0\"`, begitu juga `omni-test` di blok dev-dependencies.")
add_doc(8, "[permissions] Sandbox", "Kontrol keamanan absolut: allow_net, allow_fs, allow_env, allow_thread membatasi apa yang aplikasi Anda bisa eksekusi.")
add_doc(8, "[build] Directives", "Konfigurasi LLVM target (wasm32, x86_64, aarch64), optimasi mode (release/debug), dan pilihan LLVM passes (vectorize, inline).")
add_doc(8, "omni get", "Instalasi module dengan `omni get <package>@<version>` yang secara instan meresolve UAST metadata dependensi.")
add_doc(8, "omni publish", "Unggah modul open source Anda ke NEXUS. Proyek diverifikasi secara ketat sebelum diterbitkan.")
add_doc(8, "omni doc", "Men-generate Auto-Documentation dari komentar `///` pada root module kode.")

# --- Cat 9: Standard Library & Modul (10)
add_doc(9, "omni-std", "Standard library untuk struktur data primitif, iterators, string manipulations, format.")
add_doc(9, "omni-runtime", "Fasilitas engine runtime untuk memanipulasi jadwal thread, pengalokasian memori, dan FFI bridging internal.")
add_doc(9, "omni-types", "Menangani interface traits, advanced generics, type inference linting untuk seluruh ecosystem bahasa.")
add_doc(9, "omni-crypto", "Akses efisien dan bare-metal ke library enkripsi modern (AES256, RSA, SHA512, Ed25519) melalui Rust Backend.")
add_doc(9, "omni-mem", "Opsi kontrol alokasi memori spesifik, per-pool allocators, slab cache langsung tanpa OS interference.")
add_doc(9, "omni-db", "Driver universal tingkat tinggi untuk koneksi asinkron PostgreSQL, MySQL, SQLite dan Redis teroptimasi gRPC/TCP.")
add_doc(9, "omni-cache & stream", "Modul caching (LRU, TTL, Distributed Red-Black tree) dan Kafka/RabbitMQ streams abstraction.")
add_doc(9, "omni-net & omni-auth", "Network protocols suite (HTTP/3, websockets) dengan plugin out-of-box JWT, OAuth2, SAML.")
add_doc(9, "omni-gpu", "Akses tingkat rendah untuk bind Vulcan, Metal, atau CUDA dari C++/Go tanpa bridging library eksternal manual.")
add_doc(9, "Premium Modules", "Tersedia modul Enterprise HFT (High-Frequency Trading) dan Bridge Integrasi Sistem Legacy (JVM/.NET).")

# --- Cat 10: Singularity Tier (Eksperimental) (8)
add_doc(10, "Pengantar Singularity", "Layer paling inovatif OMNI yang merupakan langkah menuju framework AI masa depan - self-healing dan AI-generated AST.")
add_doc(10, "omni-intent-ast", "Kompiler berfokus pada maksud (intent). Tulislah fungsionalitas secara alami, OMNI mentranslasikannya jadi UAST presisi ('Telepathy Engine').")
add_doc(10, "Telepathy Engine", "Menggunakan model Machine Learning terintegrasi di compiler untuk melengkapi kode lintas-bahasa tanpa LLM cloud.")
add_doc(10, "omni-immortality-mesh", "Jaringan auto recovery. Saat service fault terdeteksi, sub-node akan membangkitkan instance unikernel klon dalam hitungan 2ms.")
add_doc(10, "Self-Healing Runtime", "Sistem memori yang mendeteksi buffer overflow / corruptions dan merestore state aman tanpa server downtime.")
add_doc(10, "omni-interplanetary-dtp", "Protokol transmisi data latensi ekstrem (Deep Space Networking), dirancang untuk environment komunikasi putus-nyambung antar planet Bumi-Mars.")
add_doc(10, "omni-quantum-bridge", "Implementasi simulator state kuantum dan bridge interface komputer Qiskit ke dalam logic konvensional OMNI.")
add_doc(10, "AI-PGO Online Learning", "Performace Guided Optimizations langsung terapkan live-patching dengan memprediksi percabangan (Branch Predictions) berdasar statistik trafik.")

# --- Cat 11: Cloud & Deployment (8)
add_doc(11, "Konsep Unikernel", "Aplikasi OMNI dipaketkan tanpa Linux OS; kernel library disematkan secara custom: hasil file ~4MB dan boot langsung di hypervisor.")
add_doc(11, "OMNI Cloud", "Layanan Platform as a Service (PaaS) eksklusif untuk mengeksekusi Unikernel dengan cold-start di bawah 10 millisecond.")
add_doc(11, "omni cloud deploy", "Deploy perintah langsung `omni cloud deploy app.ukl` menuju cluster (misal: region id-jkt-1).")
add_doc(11, "Docker Containerization", "Mendukung fallback mode tradisional `docker build -t`. Performa OMNI tetap superior meskipun di-wrap dalam Container.")
add_doc(11, "Skrip VPS Legacy", "Gunakan `deploy-vps.sh` untuk mensetting OMNI di server bare-metal tradisional Ubuntu/Debian (sebagai init.d / systemd service).")
add_doc(11, "Horizontal Aggressive Scaling", "Gunakan `omni cloud scale --replicas N` untuk menugaskan beban. Kenaikan replika UAST Unikernel hampir tak membutuhkan overhead virtualisasi.")
add_doc(11, "omni cloud logs", "Streaming log UAST lintas-bahasa secar real-time menggabungkan trace Rust, log middleware Go, hingga exception C# dalam satu baris waktu.")
add_doc(11, "Service Level Agreement (SLA)", "Tier eksekusi: Best-Effort (Community), 99.9% up (Pro $29/mo), dan Limit tak terbatas eksklusif untuk plan Enterprise dengan dedicated engineer.")

with open("/app/lib/docs-data.json", "w", encoding="utf-8") as f:
    json.dump(docs, f, indent=2, ensure_ascii=False)

print(f"Generated {len(docs)} documents.")
