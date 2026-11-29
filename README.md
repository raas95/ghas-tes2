# ghas-tes2

Repo uji yang dijaga oleh [security-hub](https://github.com/raas95/security-hub) (reusable workflow `security-gate.yml`: TruffleHog, Semgrep, Trivy, notifikasi PR/Telegram).

- `main` — bersih, gate diharapkan **lolos**.
- `test/vulnerable-sample` — sengaja berisi kode & dependency rentan, gate diharapkan **gagal**.
