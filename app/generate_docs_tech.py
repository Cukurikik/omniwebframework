import json
import os

categories = [
  "Sintaks Dasar OMNI",
  "Bahasa System (C, C++, Rust)",
  "Bahasa Network (Go, JS, TS)",
  "Bahasa Compute (Python, Julia, R)",
  "Bahasa Business (C#, Ruby, PHP)",
  "Bahasa Interface (HTML, Swift, GQL)",
  "OMNI Core API",
  "NEXUS Package Manager"
]

docs = []
doc_id = 1

def add_doc(category, title, content):
    global doc_id
    safe_id = f"doc-{doc_id}"
    docs.append({
        "id": safe_id,
        "category": category,
        "title": title,
        "content": content
    })
    doc_id += 1

# Category 1: Sintaks Dasar OMNI
add_doc("Sintaks Dasar OMNI", "Struktur File `.omni`", "File `.omni` adalah entry point universal. Anda bisa menggabungkan berbagai blok bahasa menggunakan decorator.\n\nContoh:\n```omni\nmodule Main;\n\n@rust\nfn calculate() -> i32 {\n    return 42;\n}\n\n@go\nservice Api {\n    // ...\n}\n```")
add_doc("Sintaks Dasar OMNI", "Sistem Modul", "Gunakan `use` untuk mengimpor modul dari file lain atau dari NEXUS Registry.\n\n```omni\nuse @nexus/std::fs;\nuse ./models::User;\n```")
add_doc("Sintaks Dasar OMNI", "Cross-Language Call", "Anda bisa memanggil fungsi Rust dari Go secara langsung. UAST menangani mapping memori.\n\n```omni\n@rust\npub fn encrypt(data: String) -> String {\n    // logika\n}\n\n@go\nfn handler() {\n    res := encrypt(\"rahasia\")\n}\n```")
add_doc("Sintaks Dasar OMNI", "Manajemen Memori Zero-Copy", "OMNI menggunakan model ownership mirip Rust. Ketika mem-passing data besar antar bahasa, Anda tidak perlu khawatir tentang serialisasi JSON. OMNI secara otomatis mengoper pointer `own<T>` atau `borrow<T>`.")
add_doc("Sintaks Dasar OMNI", "Error Handling Lintas Bahasa", "Error yang terjadi di Python dapat ditangkap di Go berkat standarisasi Result<T, E>.\n\n```omni\nlet res = python_logic()?;\n```")
for i in range(5, 13):
    add_doc("Sintaks Dasar OMNI", f"Fitur Lanjutan {i}", f"Penjelasan mengenai fitur bahasa inti bagian {i}. Mendukung trait, interface, dan generics antar AST.")

# Category 2: Bahasa System
add_doc("Bahasa System (C, C++, Rust)", "Menulis Fungsi C", "Gunakan `@c` untuk performa bare-metal. Cocok untuk driver.\n\n```c\n@c\nint fast_add(int a, int b) {\n    return a + b;\n}\n```")
add_doc("Bahasa System (C, C++, Rust)", "Akses Pointer Memory Raw di C++", "C++ di Omni mendukung manipulasi langsung.\n\n```cpp\n@cpp\nvoid process(int* arr) {\n  // SIMD intrinsics\n}\n```")
add_doc("Bahasa System (C, C++, Rust)", "Rust: Safe Concurrency", "Rust otomatis menggunakan thread pool OMNI.\n\n```rust\n@rust\npub fn safe_thread() {\n  let handle = thread::spawn(|| { println!(\"Safe!\"); });\n}\n```")
add_doc("Bahasa System (C, C++, Rust)", "Rust: Borrowing UAST", "UAST memastikan bahwa objek dari Go jika dipinjam oleh Rust mengikuti aturan lifetime.")
add_doc("Bahasa System (C, C++, Rust)", "Interop C++ & Rust", "C++ dan Rust dapat berbagi class abstrak lewat tabel virtual yang dibuat oleh LLVM-Omni.")
for i in range(5, 13):
    add_doc("Bahasa System (C, C++, Rust)", f"Sistem API Reference {i}", f"Dokumentasi API sistem tingkat rendah untuk manajemen heap, threading, dan akses GPU menggunakan bahasa sistem.")

# Category 3: Bahasa Network
add_doc("Bahasa Network (Go, JS, TS)", "Go: Routing HTTP Sangat Cepat", "Go layer di OMNI berjalan tanpa garbage collector mandiri, digabung dengan runtime OMNI.\n\n```go\n@go\nfunc GetUser(w ResponseWriter, r Request) {\n    w.Write([]byte(\"Halo\"))\n}\n```")
add_doc("Bahasa Network (Go, JS, TS)", "TypeScript: Type Safety Backend", "TS dieksekusi secara native via kompilasi AOT, bukan V8.\n\n```typescript\n@ts\nexport function validate(token: string): boolean {\n    return token.length > 10;\n}\n```")
add_doc("Bahasa Network (Go, JS, TS)", "JavaScript: Event Driven", "JS cocok untuk scripting logic yang asinkron.")
add_doc("Bahasa Network (Go, JS, TS)", "Go & WebSockets", "Penanganan persistent connection ribuan client.\n\n```go\n@go\nfunc handleWS(c *omni.WSConn) {}\n```")
add_doc("Bahasa Network (Go, JS, TS)", "TypeScript DTOs", "Deklarasi tipe untuk data transfer ke frontend.\n\n```typescript\n@ts\ninterface User { id: number; name: string; }\n```")
for i in range(5, 13):
    add_doc("Bahasa Network (Go, JS, TS)", f"Networking API {i}", f"Dokumentasi seputar Socket, TCP/UDP streams, HTTP/3, dan QUIC di dalam env Network.")

# Category 4: Bahasa Compute
add_doc("Bahasa Compute (Python, Julia, R)", "Python: Pemrosesan AI/ML", "Integrasi langsung dengan PyTorch/Tensorflow, tetapi berjalan di native thread.\n\n```python\n@python\ndef predict(model_data, input):\n    return model_data * input\n```")
add_doc("Bahasa Compute (Python, Julia, R)", "Julia: Matematika Cepat", "Kode Julia di OMNI dikompilasi menjadi machine code.\n\n```julia\n@julia\nfunction compute(x)\n   x^2 + 2x\nend\n```")
add_doc("Bahasa Compute (Python, Julia, R)", "R: Statistik Kustom", "Digunakan untuk analytic data pipeline.\n\n```R\n@r\nmean_val <- mean(c(1,2,3))\n```")
add_doc("Bahasa Compute (Python, Julia, R)", "Berbagi Tensor C++ ke Python", "Gunakan OmniTensor untuk passing tanpa copy.")
add_doc("Bahasa Compute (Python, Julia, R)", "Python Pandas Interop", "DataFrame dapat dibaca dari Go sebagai native struct array.")
for i in range(5, 13):
    add_doc("Bahasa Compute (Python, Julia, R)", f"Data Science Pipeline {i}", f"Panduan manipulasi data besar (Big Data processing) menggunakan Python/Julia di OMNI.")

# Category 5: Bahasa Business
add_doc("Bahasa Business (C#, Ruby, PHP)", "C#: Domain Driven Design", "Gunakan C# untuk pattern enterprise.\n\n```csharp\n@cs\npublic class OrderService {\n    public void Process() {}\n}\n```")
add_doc("Bahasa Business (C#, Ruby, PHP)", "PHP: Migrasi Legacy", "Omni mampu mengeksekusi PHP secara AOT, membuatnya 10x lebih cepat dari PHP tradisional.\n\n```php\n@php\nfunction process_payment($amount) {\n   return $amount * 0.9;\n}\n```")
add_doc("Bahasa Business (C#, Ruby, PHP)", "Ruby: Ekspresif DSL", "Sintaks ruby bisa dipakai untuk konfigurasi dinamis atau template logic.")
add_doc("Bahasa Business (C#, Ruby, PHP)", "C# LINQ inside UAST", "Fitur LINQ di C# dipetakan menjadi filter iterator native yang sangat cepat.")
add_doc("Bahasa Business (C#, Ruby, PHP)", "PHP & MySQL", "Menggunakan driver Omni-DB, PHP dapat melakukan kueri secara non-blocking.")
for i in range(5, 12):
    add_doc("Bahasa Business (C#, Ruby, PHP)", f"Business Logic API {i}", f"Penggunaan bahasa enterprise untuk mendefinisikan rules engine dan logic transaksi yang kompleks.")

# Category 6: Bahasa Interface
add_doc("Bahasa Interface (HTML, Swift, GQL)", "GraphQL: Deklarasi Skema", "Gunakan GraphQL untuk API Layer.\n\n```graphql\n@graphql\ntype Query {\n  users: [User]\n}\n```")
add_doc("Bahasa Interface (HTML, Swift, GQL)", "HTML: Server-Side Templates", "HTML langsung terintegrasi dengan data UAST.\n\n```html\n@html\n<div>{{ user.name }}</div>\n```")
add_doc("Bahasa Interface (HTML, Swift, GQL)", "Swift: iOS Native Export", "Potongan fungsi Swift dapat dicompile Omni ke iOS native library.\n\n```swift\n@swift\nfunc getLabel() -> String {\n  return \"Omni App\"\n}\n```")
add_doc("Bahasa Interface (HTML, Swift, GQL)", "GraphQL Resolvers in Go", "Resolvers untuk schema GraphQL dapat ditulis di layer Go dengan sangat rapi.")
add_doc("Bahasa Interface (HTML, Swift, GQL)", "HTML Component System", "Buat UI komponen modular tanpa butuh node.js.")
for i in range(5, 12):
    add_doc("Bahasa Interface (HTML, Swift, GQL)", f"Frontend Engine v{i}", f"Cara memanfaatkan sistem rendering Interface OMNI untuk menghasilkan balasan UI dengan sangat cepat.")

# Category 7: OMNI Core API
add_doc("OMNI Core API", "omni.http Module", "Fungsi bawaan untuk melakukan pemanggilan HTTP keluar dari layer manapun.")
add_doc("OMNI Core API", "omni.db Module", "Koneksi multi-database (Postgres, Mongo, Redis).")
add_doc("OMNI Core API", "omni.fs Module", "Akses File System asinkron. Wajib di-allow di Omnifile.toml.")
add_doc("OMNI Core API", "omni.crypto", "Implementasi AES, RSA, SHA terenkripsi hardware.")
add_doc("OMNI Core API", "omni.env", "Membaca Environment Variable.")
for i in range(5, 13):
    add_doc("OMNI Core API", f"Core Module: {i}", f"Penjelasan function standard library OMNI yang ada di ekosistem default.")

# Category 8: NEXUS Package Manager
add_doc("NEXUS Package Manager", "Menginstal Paket", "Gunakan `omni get package_name`.")
add_doc("NEXUS Package Manager", "Mempublikasikan Paket", "Ketik `omni publish` untuk mengunggah kreasi Anda.")
add_doc("NEXUS Package Manager", "Struktur Omnifile.toml", "Spesifikasi metadata proyek dan permissions (Net, FS, Env).")
add_doc("NEXUS Package Manager", "Security Sandboxing", "Paket NEXUS tidak dapat secara otomatis mengeksekusi script. Harus disetujui lewat ruleset permissions.")
add_doc("NEXUS Package Manager", "Membuat Private Registry", "Penggunaan di level enterprise via OMNI Nexus Private Server.")
for i in range(5, 13):
    add_doc("NEXUS Package Manager", f"Nexus CI/CD Pipeline {i}", f"Integrasi NEXUS dengan github actions atau omni cloud deploy.")

# Generasi file .ts
ts_code = 'import { ReactNode } from "react";\n\n'
ts_code += "export const categories = [\n"
for c in categories:
    ts_code += f'  "{c}",\n'
ts_code += "];\n\n"

ts_code += "export const docsData = [\n"
for d in docs:
    ts_code += f'  {{\n    id: "{d["id"]}",\n    category: "{d["category"]}",\n    title: "{d["title"]}",\n    content: `{d["content"].replace("`", "\\`")}`\n  }},\n'
ts_code += "];\n"

with open("/app/lib/docs-data.ts", "w", encoding="utf-8") as f:
    f.write(ts_code)

print(f"Generated {len(docs)} documents.")
