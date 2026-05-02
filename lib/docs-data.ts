export const categories = [
  "Sintaks Dasar OMNI",
  "Bahasa System (C, C++, Rust)",
  "Bahasa Network (Go, JS, TS)",
  "Bahasa Compute (Python, Julia, R)",
  "Bahasa Business (C#, Ruby, PHP)",
  "Bahasa Interface (HTML, Swift, GQL)",
  "OMNI Core API",
  "NEXUS Package Manager",
  "API Reference: Core Modules"
];

export const docsData = [
  // 1. Sintaks Dasar OMNI
  { id: "doc-1", category: "Sintaks Dasar OMNI", title: "Struktur File .omni", content: "File `.omni` adalah entry point universal. Anda bisa menggabungkan berbagai blok bahasa menggunakan decorator.\n\nContoh:\n```omni\nmodule Main;\n\n@rust\nfn calculate() -> i32 {\n    return 42;\n}\n\n@go\nservice Api {\n    // go code\n}\n```" },
  { id: "doc-2", category: "Sintaks Dasar OMNI", title: "Sistem Modul", content: "Gunakan `use` untuk mengimpor modul dari file lain atau dari NEXUS Registry.\n\n```omni\nuse @nexus/std::fs;\nuse ./models::User;\n```" },
  { id: "doc-3", category: "Sintaks Dasar OMNI", title: "Cross-Language Call", content: "Anda bisa memanggil fungsi Rust dari Go secara langsung. UAST menangani mapping memori.\n\n```omni\n@rust\npub fn encrypt(data: String) -> String {\n    // logika\n}\n\n@go\nfn handler() {\n    res := encrypt(\"rahasia\")\n}\n```" },
  { id: "doc-4", category: "Sintaks Dasar OMNI", title: "Manajemen Memori Zero-Copy", content: "OMNI menggunakan model ownership mirip Rust. Ketika mem-passing data besar antar bahasa, tidak perlu khawatir tentang serialisasi JSON. OMNI secara otomatis mengoper pointer `own<T>` atau `borrow<T>`." },
  { id: "doc-5", category: "Sintaks Dasar OMNI", title: "Error Handling Lintas Bahasa", content: "Error yang terjadi di Python dapat ditangkap di Go berkat standarisasi Result<T, E>.\n\n```omni\nlet res = python_logic()?;\n```" },
  { id: "doc-6", category: "Sintaks Dasar OMNI", title: "Definisi Struct Global", content: "Struct yang didefinisikan secara global akan di-compile dan bisa dipakai semua bahasa.\n\n```omni\nstruct User {\n  id: u32,\n  name: String\n}\n```" },
  { id: "doc-7", category: "Sintaks Dasar OMNI", title: "Monadic Context", content: "Menjamin semua mutasi state memiliki side effects eksplisit, menghasilkan kode yang 100% diprediksi oleh compiler." },
  { id: "doc-8", category: "Sintaks Dasar OMNI", title: "Aturan Immutability", content: "Secara default semuanya konstan. Gunakan keyword `mutable` untuk mengizinkan perubahan referensi." },
  { id: "doc-9", category: "Sintaks Dasar OMNI", title: "Generics Lintas Bahasa", content: "Bisa membuat tipe \n```omni\nstruct Wrapper<T> { data: T }\n```\nyang diinterpretasi Go sebagai Generics, dan C++ sebagai Template." },
  { id: "doc-10", category: "Sintaks Dasar OMNI", title: "Interface/Traits", content: "Kontrak API didefinisikan via `interface` yang bisa dibaca dan diturunkan ke kelas C#, atau struct Go." },
  { id: "doc-11", category: "Sintaks Dasar OMNI", title: "Pattern Matching", content: "Konsep pemrosesan cabang logika yang modern (seperti `match` di Rust) diinjeksi ke level AST." },
  { id: "doc-12", category: "Sintaks Dasar OMNI", title: "Komentar Auto-Docs", content: "Mulailah baris dengan `///` untuk secara otomatis mengekspor ke registry dokumentasi." },
  { id: "doc-13", category: "Sintaks Dasar OMNI", title: "Anotasi Keamanan", content: "Anda bisa memblokir jaringan atau akses file di scope tertentu lewat makro `#![deny_net]`." },

  // 2. Bahasa System
  { id: "doc-14", category: "Bahasa System (C, C++, Rust)", title: "Menulis Fungsi C", content: "Gunakan `@c` untuk performa bare-metal. Cocok untuk driver.\n\n```c\n@c\nint fast_add(int a, int b) {\n    return a + b;\n}\n```" },
  { id: "doc-15", category: "Bahasa System (C, C++, Rust)", title: "Akses Pointer Memory Raw (C++)", content: "C++ di Omni mendukung manipulasi langsung.\n\n```cpp\n@cpp\nvoid process(int* arr) {\n  // SIMD intrinsics\n}\n```" },
  { id: "doc-16", category: "Bahasa System (C, C++, Rust)", title: "Rust: Safe Concurrency", content: "Rust otomatis menggunakan thread pool OMNI.\n\n```rust\n@rust\npub fn safe_thread() {\n  let handle = thread::spawn(|| { /* async task */ });\n}\n```" },
  { id: "doc-17", category: "Bahasa System (C, C++, Rust)", title: "Interop C++ & Rust", content: "C++ dan Rust dapat berbagi class abstrak lewat tabel virtual yang dibuat oleh LLVM-Omni." },
  { id: "doc-18", category: "Bahasa System (C, C++, Rust)", title: "Rust Borrowing dari Go", content: "UAST memastikan objek dari layer Network (Go) dipinjam secara aman ke layer System (Rust)." },
  { id: "doc-19", category: "Bahasa System (C, C++, Rust)", title: "Inline Assembly C++", content: "Akses intrinsik LLVM langsung via `asm!()`." },
  { id: "doc-20", category: "Bahasa System (C, C++, Rust)", title: "Rust: Macro System", content: "Mendukung deklarasi declarative macros milik rust." },
  { id: "doc-21", category: "Bahasa System (C, C++, Rust)", title: "C: Integrasi Libc", content: "Library POSIX otomatis diroute ke API UAST yang terisolasi aman (Sandbox)." },
  { id: "doc-22", category: "Bahasa System (C, C++, Rust)", title: "C++: STL Mapping", content: "std::vector di C++ dipetakan secara zero-copy menjadi Array OMNI." },
  { id: "doc-23", category: "Bahasa System (C, C++, Rust)", title: "Kompilasi LLVM IR", content: "Sistem language dikompilasi hingga Intermediate Representation secara direct." },
  { id: "doc-24", category: "Bahasa System (C, C++, Rust)", title: "Manajemen Pointer C", content: "Pointer raw dibungkus dalam tipe aman saat melintasi border UAST." },
  { id: "doc-25", category: "Bahasa System (C, C++, Rust)", title: "Rust: Traits Implementation", content: "Buat implementasi logic system interface OMNI secara asinkron tanpa mutex berlebih." },

  // 3. Bahasa Network
  { id: "doc-26", category: "Bahasa Network (Go, JS, TS)", title: "Go: Routing HTTP Super Cepat", content: "Go di OMNI berjalan tanpa garbage collector mandiri, memanfaatkan GC pusat OMNI Runtime.\n\n```go\n@go\nfunc GetUser(w ResponseWriter, r Request) {\n    w.Write([]byte(\"Halo\"))\n}\n```" },
  { id: "doc-27", category: "Bahasa Network (Go, JS, TS)", title: "TypeScript: Type Safety Backend", content: "TS dieksekusi secara native via kompilasi AOT, bukan engine V8!\n\n```typescript\n@ts\nexport function validate(token: string): boolean {\n    return token.length > 10;\n}\n```" },
  { id: "doc-28", category: "Bahasa Network (Go, JS, TS)", title: "JavaScript: Event Loop Asinkron", content: "JS digabung dalam model M:N threading untuk penanganan async callback tinggi." },
  { id: "doc-29", category: "Bahasa Network (Go, JS, TS)", title: "Go: WebSockets", content: "Penanganan persistent connection ribuan client.\n\n```go\n@go\nfunc handleWS(c *omni.WSConn) {}\n```" },
  { id: "doc-30", category: "Bahasa Network (Go, JS, TS)", title: "TypeScript DTOs", content: "Deklarasi tipe yang dapat dishare dengan frontend HTML." },
  { id: "doc-31", category: "Bahasa Network (Go, JS, TS)", title: "JavaScript: JSON Manipulation", content: "Akses native ke pemrosesan manipulasi string dan konversi JSON JSON yang lebih ringan." },
  { id: "doc-32", category: "Bahasa Network (Go, JS, TS)", title: "Go Channel ke Rust", content: "Go channels bisa direferensikan dan dipompakan sinyal MPSC dari Rust!" },
  { id: "doc-33", category: "Bahasa Network (Go, JS, TS)", title: "TS: Decorators di HTTP", content: "Bisa menggunakan `@Get('/api')` layaknya framework javascript konvensional." },
  { id: "doc-34", category: "Bahasa Network (Go, JS, TS)", title: "Middleware Auth Go", content: "Penggunaan JWT handler sebelum masuk ke layer bisnis." },
  { id: "doc-35", category: "Bahasa Network (Go, JS, TS)", title: "JS: Node Compat Mode", content: "Modul dasar node bisa dipolyfill otomatis." },
  { id: "doc-36", category: "Bahasa Network (Go, JS, TS)", title: "TS: Fetch API Lanjutan", content: "Library fetch UAST untuk outbound network dengan connection pooling." },
  { id: "doc-37", category: "Bahasa Network (Go, JS, TS)", title: "Go: Context Cancellation", content: "Context dialirkan melintasi semua bahasa OMNI. Jika C++ stuck, request Go tetap aman." },

  // 4. Bahasa Compute
  { id: "doc-38", category: "Bahasa Compute (Python, Julia, R)", title: "Python: Pemrosesan AI/ML", content: "Gunakan PyTorch/Tensorflow yang dialokasikan di native thread OMNI.\n\n```python\n@python\ndef predict(weights, input):\n    return weights * input\n```" },
  { id: "doc-39", category: "Bahasa Compute (Python, Julia, R)", title: "Julia: Matematika Presisi Tinggi", content: "Di OMNI, Julia secara JIT mengoptimalkan AST langsung menjadi hardware vektor.\n\n```julia\n@julia\nfunction compute(x)\n   x^2 + 2x\nend\n```" },
  { id: "doc-40", category: "Bahasa Compute (Python, Julia, R)", title: "R: Analisis Statistik", content: "Panggil fungsi R langsung dari C# untuk backend analytics.\n\n```R\n@r\nval <- mean(c(1,2,3))\n```" },
  { id: "doc-41", category: "Bahasa Compute (Python, Julia, R)", title: "Python/C++ Tensor Share", content: "Satu alokasi memori besar untuk image matrix (Opencv C++) langsung terbaca oleh Python tanpa overhead buffer kopi." },
  { id: "doc-42", category: "Bahasa Compute (Python, Julia, R)", title: "Julia: Makro @simd LLVM", content: "Optimasi CPU parallel loops ke tingkat cycle instruksi prosesor." },
  { id: "doc-43", category: "Bahasa Compute (Python, Julia, R)", title: "Panda DataFrame Interop", content: "Tipe Dataframe dipetakan ke list primitif UAST." },
  { id: "doc-44", category: "Bahasa Compute (Python, Julia, R)", title: "R: Visualisasi Data Buffer", content: "Output library grafik di R distream ke UI sebagai binary array (sebagai format PNG/SVG in-memory)." },
  { id: "doc-45", category: "Bahasa Compute (Python, Julia, R)", title: "Python: NLP Transformers", content: "Akses library NLP langsung melalui layer Compute." },
  { id: "doc-46", category: "Bahasa Compute (Python, Julia, R)", title: "GPU Offload", content: "Python model bisa dieksekusi secara native via OpenCL C++ yang sudah diprecompile." },
  { id: "doc-47", category: "Bahasa Compute (Python, Julia, R)", title: "Julia: Differential Equations", content: "Solusi persaman untuk physics engine game." },
  { id: "doc-48", category: "Bahasa Compute (Python, Julia, R)", title: "R: A/B Testing Modules", content: "Testing framework algoritma untuk marketing dashboard." },
  { id: "doc-49", category: "Bahasa Compute (Python, Julia, R)", title: "Jupyter Integritas UAST", content: "Bisa terkoneksi dengan OMNI-REPL lewat remote socket untuk debugging." },

  // 5. Bahasa Business
  { id: "doc-50", category: "Bahasa Business (C#, Ruby, PHP)", title: "C#: Domain Driven Design", content: "Bangun arsitektur CQRS, Mediator, Entities dengan C# Type safety.\n\n```csharp\n@cs\npublic class Transaction {\n    public void Save() {}\n}\n```" },
  { id: "doc-51", category: "Bahasa Business (C#, Ruby, PHP)", title: "PHP: Eksekusi Kecepatan Cahaya", content: "Omni JIT mengubah kode PHP lawas menjadi AOT C++, membuatnya super kencang.\n\n```php\n@php\nfunction invoice($sum) {\n   return $sum * 1.1;\n}\n```" },
  { id: "doc-52", category: "Bahasa Business (C#, Ruby, PHP)", title: "Ruby: DSL Konfigurasi", content: "Ideal untuk pembuatan language-meta rules di logic keuangan bisnis." },
  { id: "doc-53", category: "Bahasa Business (C#, Ruby, PHP)", title: "C#: LINQ to UAST", content: "Fungsi .Where() diterjemahkan LLVM jadi proses stream array." },
  { id: "doc-54", category: "Bahasa Business (C#, Ruby, PHP)", title: "PHP: Integrasi Driver Database", content: "Driver DB layer (seperti omni-pg) dibinding ke PDO Interface standar sehingga code PHP existing tidak perlu ditulis ulang." },
  { id: "doc-55", category: "Bahasa Business (C#, Ruby, PHP)", title: "Ruby: Active Record Mock", content: "Sistem mirip ActiveRecord dibinding ke ORM UAST." },
  { id: "doc-56", category: "Bahasa Business (C#, Ruby, PHP)", title: "C#: Dependency Injecection", content: "Sistem IoC (Inversion of Control) langsung dari OMNI global container." },
  { id: "doc-57", category: "Bahasa Business (C#, Ruby, PHP)", title: "Pola Repository C#", content: "Pengambilan layer abstraksi Storage di atas Database module OMNI." },
  { id: "doc-58", category: "Bahasa Business (C#, Ruby, PHP)", title: "Ruby: Middleware Webhooks", content: "Skrip handling external api callbacks (misal Stripe)." },
  { id: "doc-59", category: "Bahasa Business (C#, Ruby, PHP)", title: "PHP & Laravel Routes Polyfill", content: "Integrasi parsial untuk logic yang ingin dimigrasi secara bertahap." },
  { id: "doc-60", category: "Bahasa Business (C#, Ruby, PHP)", title: "Event Sourcing Framework", content: "Kombinasi CQRS di C# diflus ke Redis OMNI." },
  { id: "doc-61", category: "Bahasa Business (C#, Ruby, PHP)", title: "PHP: WordPress WP_Query Engine", content: "UAST dapat mengeksekusi subset logic CMS terkenal dengan efisiensi memori tinggi." },

  // 6. Bahasa Interface
  { id: "doc-62", category: "Bahasa Interface (HTML, Swift, GQL)", title: "GraphQL: Schema API", content: "Memusatkan contract antarmuka dengan GraphQL.\n\n```graphql\n@graphql\ntype User {\n  id: ID!\n  name: String\n}\n```" },
  { id: "doc-63", category: "Bahasa Interface (HTML, Swift, GQL)", title: "HTML: Server Side Engine", content: "Syntax HTML yang dilengkapi interpolation C-like.\n\n```html\n@html\n<h1>{{ ctx.title }}</h1>\n```" },
  { id: "doc-64", category: "Bahasa Interface (HTML, Swift, GQL)", title: "Swift: Ekspor Native Apple", content: "Swift UAST mempermudah porting business model OMNI ke Aplikasi iOS SDK.\n\n```swift\n@swift\nstruct Response {\n  let code: Int\n}\n```" },
  { id: "doc-65", category: "Bahasa Interface (HTML, Swift, GQL)", title: "GraphQL Resolvers Lintas Bahasa", content: "Resolver Mutation/Query dapat dijawab langsung oleh metode Rust, C#, maupun Go." },
  { id: "doc-66", category: "Bahasa Interface (HTML, Swift, GQL)", title: "HTML WASM Bindings", content: "Output target file untuk aplikasi interface front-end berukuran super minim." },
  { id: "doc-67", category: "Bahasa Interface (HTML, Swift, GQL)", title: "Swift: macOS Widget Binding", content: "Pembuatan utilitas desktop dengan kernel Omni." },
  { id: "doc-68", category: "Bahasa Interface (HTML, Swift, GQL)", title: "HTML: Komponen Form Data", content: "Penerjemahan multipart-data post ke UAST struct." },
  { id: "doc-69", category: "Bahasa Interface (HTML, Swift, GQL)", title: "GraphQL: Subscriptions via Go WebSockets", content: "Sistem realtime update diatur auto-magic oleh UAST Gateway." },
  { id: "doc-70", category: "Bahasa Interface (HTML, Swift, GQL)", title: "Swift: SwiftUI Preview Interface", content: "Deklarasi UI untuk output renderer layer." },
  { id: "doc-71", category: "Bahasa Interface (HTML, Swift, GQL)", title: "HTML CSS Pre-processing", content: "Menjalankan Tailwind JIT saat proses UAST Build Time." },
  { id: "doc-72", category: "Bahasa Interface (HTML, Swift, GQL)", title: "GraphQL API Gateway", content: "Manajemen rate-limit via directive schema di OMNI." },
  { id: "doc-73", category: "Bahasa Interface (HTML, Swift, GQL)", title: "Swift: DataCore Integration", content: "Sinkronisasi OMNI local database ke Cloud UAST core." },

  // 7. OMNI Core API
  { id: "doc-74", category: "OMNI Core API", title: "omni.http: Modul Jaringan", content: "Modul `omni.http` menyediakan abstraksi tingkat tinggi untuk komunikasi HTTP/S. Modul ini dioptimalkan untuk performa tinggi melalui gateway Go dan Rust.\n\nContoh Penggunaan:\n```omni\nuse @core/http;\n\nfn main() {\n    let res = http::get(\"https://api.omni.dev/v1/status\")?;\n    log::info(\"Status: {}\", res.body);\n}\n```" },
  { id: "doc-75", category: "OMNI Core API", title: "omni.db: Akses Database", content: "Standard Query Interface untuk PostgreSQL, MySQL, dan SQLite. Mendukung bind parameter otomatis untuk mencegah SQL Injection.\n\nContoh:\n```omni\nuse @core/db;\n\nfn fetch_user(id: u32) {\n    let users = db::query(\"SELECT * FROM users WHERE id = $1\", [id])?;\n}\n```" },
  { id: "doc-76", category: "OMNI Core API", title: "omni.fs: Manajemen File", content: "Akses filesystem yang aman di dalam sandbox OMNI. Membutuhkan izin `allow_fs` di dalam `Omnifile.toml`.\n\nFitur:\n- Read/Write asinkron\n- Streaming data besar\n- Statistik file native" },

  // API Reference modules
  { 
    id: "api-http-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.http (Reference)", 
    content: "## Overview\nModul `omni.http` adalah antarmuka utama untuk semua operasi jaringan HTTP. Modul ini secara otomatis menangani connection pooling dan TLS termination di layer System.\n\n### Function Signatures\n\n#### `get(url: string, options?: RequestOptions): HttpResponse`\nMelakukan permintaan HTTP GET.\n\n#### `post(url: string, body: any, options?: RequestOptions): HttpResponse`\nMelakukan permintaan HTTP POST.\n\n#### `listen(port: number, handler: (req: HttpRequest) => HttpResponse): void`\nMembuat server HTTP di port spesifik.\n\n### Types\n```typescript\ninterface RequestOptions {\n  headers?: Map<string, string>;\n  timeout_ms?: number;\n  verify_ssl?: boolean;\n}\n\ninterface HttpResponse {\n  status_code: number;\n  body: string | Buffer;\n  headers: Map<string, string>;\n}\n```" 
  },
  { 
    id: "api-db-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.db (Reference)", 
    content: "## Overview\nUniversal Database Driver yang mendukung multiple backends dengan satu sintaks UAST.\n\n### Function Signatures\n\n#### `connect(uri: string): DbConnection`\nInisialisasi koneksi ke database.\n\n#### `query(sql: string, params: any[]): Promise<DbResult>`\nMenjalankan kueri SQL dengan parameter binding.\n\n#### `transaction(callback: (tx: DbTransaction) => void): boolean`\nMenjalankan operasi di dalam scope transaksi ACID.\n\n### Code Snippet\n```omni\n@go\nlet db_conn = db::connect(process::env(\"DATABASE_URL\"));\nlet results = db_conn.query(\"SELECT name FROM products WHERE price > ?\", [100]);\n```" 
  },
  { 
    id: "api-fs-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.fs (Reference)", 
    content: "## Overview\nAntarmuka I/O File System dengan jaminan keamanan Sandbox. Semua akses harus dideklarasikan di manifest aplikasi.\n\n### Function Signatures\n\n#### `read_file(path: string): Result<string, FsError>`\nMembaca seluruh isi file sebagai string.\n\n#### `write_file(path: string, data: string | Buffer): void`\nMenulis data ke target file (overwrite).\n\n#### `exists(path: string): boolean`\nMemeriksa keberadaan file atau direktori." 
  },
  { 
    id: "api-crypto-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.crypto (Reference)", 
    content: "## Overview\nModul kriptografi tingkat tinggi yang memanfaatkan instruksi CPU native (AES-NI) untuk enkripsi performa maksimal.\n\n### Function Signatures\n\n#### `encrypt_aes(data: Buffer, key: Buffer): Buffer`\nEnkripsi data menggunakan algoritma AES-256-GCM.\n\n#### `hash_sha256(data: string): string`\nMenghasilkan checksum SHA-256 hex string.\n\n#### `verify_password(password: string, hash: string): boolean`\nMenggunakan algoritma Argon2id untuk verifikasi kredensial aman." 
  },
  { 
    id: "api-events-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.events (Reference)", 
    content: "## Overview\nSistem Bus Event universal yang memungkinkan komunikasi Pub/Sub antar bahasa tanpa overhead jaringan.\n\n### Function Signatures\n\n#### `publish(topic: string, payload: any): void`\nMengirim pesan ke topik tertentu.\n\n#### `subscribe(topic: string, handler: (data: any) => void): Subscription`\nMendengarkan pesan pada topik." 
  },
  { 
    id: "api-ai-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.ai (Reference)", 
    content: "## Overview\nAntarmuka inferensi AI bawaan yang menjalankan model LLM/Vision lokal di edge node OMNI.\n\n### Function Signatures\n\n#### `infer(prompt: string, model?: string): Prediction`\nMenjalankan prompt ke model AI internal.\n\n#### `tokenize(text: string): number[]`\nMengonversi teks menjadi representasi vektor numerik." 
  },
  { 
    id: "api-time-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.time (Reference)", 
    content: "## Overview\nModul manipulasi waktu presisi tinggi yang menjamin sinkronisasi antar layer bahasa.\n\n### Function Signatures\n\n#### `now(): u64`\nMengambil timestamp Unix dalam milidetik.\n\n#### `monotonic(): u64`\nMengambil waktu monotonic.\n\n#### `sleep(ms: number): void`\nMenunda eksekusi secara asinkron tanpa memblokir thread pool." 
  },
  { 
    id: "api-log-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.log (Reference)", 
    content: "## Overview\nSistem telemetri terpusat.\n\n### Function Signatures\n\n#### `info(message: string, ...args: any[]): void` \n#### `error(message: string, ...args: any[]): void` \n#### `debug(message: string): void`" 
  },
  { 
    id: "api-env-ref", 
    category: "API Reference: Core Modules", 
    title: "Module: omni.env (Reference)", 
    content: "## Overview\nAkses aman ke variabel lingkungan.\n\n### Function Signatures\n\n#### `get(key: string): string | null` \n#### `require(key: string): string`" 
  },
  { id: "doc-77", category: "OMNI Core API", title: "omni.crypto (Hardware AES)", content: "API Kripto standar, pemanggilan dari node dan rust mendapatkan speed yang identik." },
  { id: "doc-78", category: "OMNI Core API", title: "omni.env Vars", content: "Pengaksesan ENV terenkripsi saat proses release unikernel." },
  { id: "doc-79", category: "OMNI Core API", title: "omni.time / Chrono", content: "Sistem presisi waktu monotonic dan Date/Timezone manipulation engine lintas bahasa." },
  { id: "doc-80", category: "OMNI Core API", title: "omni.log Telemetry", content: "Logging dengan level TRACE, DEBUG, INFO, ERROR yang dipompa ke OTEL/Prometheus." },
  { id: "doc-81", category: "OMNI Core API", title: "omni.events Pub/Sub", content: "Sinyal inter-layer. Rust layer publish -> JS layer subscribe!" },
  { id: "doc-82", category: "OMNI Core API", title: "omni.mem (Memory Pools)", content: "Level C/C++ API untuk memesan Pool Allocator demi kompulasi realtime." },
  { id: "doc-83", category: "OMNI Core API", title: "omni.test", content: "Framework testing assertion untuk ke 15 bahasa. Jalankan via `omni test`." },
  { id: "doc-84", category: "OMNI Core API", title: "omni.net (TCP/UDP)", content: "Library Socket low level. Cocok dipakai bersama Go & Rust." },
  { id: "doc-85", category: "OMNI Core API", title: "omni.ai / Telepathy AST", content: "Modul pemanggilan Inferensi Model internal ke node edge OMNI." },

  // 8. NEXUS Package Manager
  { id: "doc-86", category: "NEXUS Package Manager", title: "Perintah omni get", content: "Unduh paket.\n\n`omni get express@4 --target=go` (Bisa mempolifyll lib eksternal ke gateway UAST)." },
  { id: "doc-87", category: "NEXUS Package Manager", title: "Perintah omni publish", content: "Mengunggah paket open source ke NEXUS Global Registry." },
  { id: "doc-88", category: "NEXUS Package Manager", title: "Omnifile.toml Manifest", content: "Mengatur Nama, Versi, Author, serta Dependencies." },
  { id: "doc-89", category: "NEXUS Package Manager", title: "Build Directives", content: "Spesifik target cpu architecture, optimize flag level (-O3, -Os)." },
  { id: "doc-90", category: "NEXUS Package Manager", title: "Perintah omni scan", content: "Lakukan Security Audit pipeline lokal sebelum mempaket unikernel." },
  { id: "doc-91", category: "NEXUS Package Manager", title: "Perintah omni unikernel build", content: "Hasil build dikemas dalam VM linux mini (Unikernel) yang besarnya hanya ~4MB, bisa boot ke hypervisor dalam milidetik." },
  { id: "doc-92", category: "NEXUS Package Manager", title: "Opsi --target=wasm32", content: "Kompilasi paket jadi file modul WASM independen." },
  { id: "doc-93", category: "NEXUS Package Manager", title: "omni cloud deploy", content: "Kirim build final menuju infrastruktur bare-metal OMNI Cloud." },
  { id: "doc-94", category: "NEXUS Package Manager", title: "Private Registry", content: "Setting repo perusahaan lewat konfig global `omni config registry set ...`" },
  { id: "doc-95", category: "NEXUS Package Manager", title: "omni bench", content: "Benchmark layer per layer lewat file omni.test.ts/rs/c" },
  { id: "doc-96", category: "NEXUS Package Manager", title: "omni profile", content: "Ekstak flamegraph dari aktifitas UAST JIT Engine." },
  { id: "doc-97", category: "NEXUS Package Manager", title: "omni fix & format", content: "Standarisasi kode Linter universal untuk ke-15 bahasa skaligus." }
];
