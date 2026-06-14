# Rory Rinaldo Portfolio

Panduan singkat untuk install dan menjalankan project portfolio ini di local environment.

## Requirements

Pastikan sudah terinstall:

- Node.js
- npm

## Install Project

Clone atau copy project ini ke local directory, lalu masuk ke folder project:

```bash
cd rynaldo
```

Install semua dependency:

```bash
npm install
```

## Run Development Server

Jalankan project untuk development:

```bash
npm run serve
```

Setelah server aktif, buka URL local yang muncul di terminal, biasanya:

```text
http://localhost:8080
```

## Build Production

Build project untuk production:

```bash
npm run build
```

Hasil build akan dibuat di folder:

```text
dist
```

## Lint

Jalankan lint untuk mengecek format dan masalah kode:

```bash
npm run lint
```

## Troubleshooting

Jika muncul error cache seperti `EPERM` pada Windows, hentikan dev server terlebih dahulu, lalu hapus cache build:

```bash
rmdir /s /q node_modules\.cache
```

Setelah itu jalankan ulang:

```bash
npm run serve
```

