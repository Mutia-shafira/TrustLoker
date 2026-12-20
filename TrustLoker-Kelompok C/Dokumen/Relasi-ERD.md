# Relasi ERD TrustLoker

Kardinalitas dibaca dari ujung sumber dan target pada ERD Lucid. Beberapa relasi logis tidak memiliki kolom FK eksplisit dalam gambar sumber. Skema perlu diselaraskan sebelum implementasi.

| Sumber | Kardinalitas sumber | Relasi | Target | Kardinalitas target |
|---|---|---|---|---|
| students | 1 | melaporkan | reports | 0..* |
| admins | 1 | mencatat | audit_logs | 0..* |
| admins | 0..1 | menerapkan | sanctions | 0..* |
| companies | 1 | memiliki | trust_scores | 1 |
| companies | 0..1 | menangguhkan | sanctions | 0..* |
| admins | 0..1 | meninjau | detection_results | 0..* |
| admins | 0..1 | mengelola | detection_rules | 0..* |
| companies | 1 | mengajukan | verification_submissions | 0..* |
| students | 1 | berelasi | listing_activities | 0..* |
| reports | 1 | hak jawab | right_of_replies | 0..1 |
| companies | 1 | mewakili | company_users | 0..* |
| job_listings | 1 | hasil deteksi | detection_results | 0..* |
| job_listings | 1 | riwayat | listing_histories | 0..* |
| users | 1 | menerima | notifications | 0..* |
| users | 1 | is a | admins | 0..1 |
| job_listings | 1 | dilamar | applications | 0..* |
| job_listings | 1 | dilaporkan | reports | 0..* |
| detection_rules | 1 | berdasar rule | detection_results | 0..* |
| companies | 1 | memasang | job_listings | 0..* |
| companies | 1 | dicek | registration_checks | 0..* |
| trust_scores | 1 | riwayat skor | score_histories | 0..* |
| admins | 0..1 | meninjau | verification_submissions | 0..* |
| users | 1 | is a | company_users | 0..1 |
| admins | 0..1 | memutuskan | reports | 0..* |
| reports | 0..1 | menghasilkan | sanctions | 0..* |
| job_listings | 1 | berelasi | listing_activities | 0..* |
| students | 1 | melamar | applications | 0..* |
| job_listings | 0..1 | mencabut | sanctions | 0..* |
| users | 1 | is a | students | 0..1 |