# Claude Video Starter

Projek video yang sudah siap. Anda cuma beritahu Claude apa yang anda mahu, dan Claude buatkan videonya. Boleh dibuat dari **phone sahaja**.

## Apa dalam repo ini?

| Dalam repo | Maksudnya dalam bahasa mudah |
|---|---|
| **Remotion** (`package.json`, `src/`) | Mesin yang tukar kod jadi video. Anda tak perlu faham kodnya |
| **`src/Promo.tsx`** | Video contoh menegak 9:16 untuk Reels dan TikTok. Teks dan warna boleh diubah |
| **`.claude/skills/buat-video`** | Buku resipi: ajar Claude cara ubah dan render video di sini |
| **`.claude/skills/brand-saya`** | Borang kosong untuk warna, font dan gaya bahasa anda. **Isi fail ini dahulu** |
| **`.claude/skills/voiceover`** | Resipi suara latar: AI suara BM lelaki/perempuan (percuma), atau rakaman suara anda sendiri, dengan sari kata ikut masa sebenar |
| **`models/kecil/`** | Model suara Kecil TTS (≈8 MB setiap satu), sudah ada dalam repo supaya berfungsi dari phone |
| **`.claude/skills/remotion-...`** | Skill rasmi Remotion untuk asas, caption dan render |
| **`.claude/settings.json`** | Pasang semua alat secara automatik bila session Claude bermula |
| **`videos/`** | Tempat video siap disimpan |
| **`public/`** | Tempat letak gambar dan logo anda yang kecil |
| **`CLAUDE.md`** | Pesanan ringkas kepada Claude: jawab dalam Bahasa Melayu yang mudah |

## Cara guna dari phone

1. **Salin repo ini.** Buka halaman ini di Safari atau Chrome, tekan **Use this template**, kemudian **Create a new repository**. Beri nama dan tekan **Create**.
2. **Beri akses kepada Claude.** Di github.com buka Settings, Applications, Claude, Configure. Di *Repository access* tambah repo anda, kemudian tekan **Save**. Jangan sentuh bahagian **Danger zone** di bawah.
3. **Buka app Claude.** Pilih menu, **Code**, **New session**, tekan **No repository** dan pilih repo anda.
4. **Taip arahan pertama**, contohnya:
   > Tukar tajuk video kepada "Selamat Hari Raya", tukar warna latar kepada hijau, kemudian render video.
5. **Ambil video.** Claude simpan video dalam folder `videos/`. Buka folder itu di app GitHub atau github.com dan download ke phone.

## Suara latar (voice-over) percuma

Taip dalam session Claude, contohnya:
> Buat video 15 saat dengan suara latar perempuan. Skrip: "..."

Claude akan:
1. Semak sebutan nama jenama (boleh dibetulkan dalam `scripts/vo/pronunciation.json`)
2. Jana suara dengan **Kecil TTS**: `yati` (perempuan) atau `michael` (lelaki). Percuma, tiada API key, jalan dalam cloud
3. Ukur tempoh suara sebenar, kemudian susun teks, animasi dan sari kata ikut suara
4. Campur suara, muzik dan bunyi kesan secara berasingan, kemudian render MP4

Nak guna suara sendiri? Rakam dengan Voice Memos (berhenti sekejap antara ayat), upload ke session, dan minta Claude guna rakaman itu.

Arahan teknikal: `npm run vo:setup`, `npm run vo:check`, `npm run vo`, `npm run vo:record`, `npm run vo:sfx`. Lihat `.claude/skills/voiceover/SKILL.md`.

Sudah diuji dalam session cloud Claude Code (17 Dis 2026): model dimuat turun, suara yati dan michael dijana (kira-kira 2 saat), dan video 9:16 dengan suara, sari kata dan muzik dirender (kira-kira 30 saat setiap satu). Model suara disimpan dalam repo (`models/kecil/`), jadi session baru tak perlu muat turun lagi.

Pilihan tambahan: **Edge TTS** (`npm run vo:edge`, suara `ms-MY-YasminNeural` / `ms-MY-OsmanNeural`). Ia perlukan internet ke Microsoft, tiada jaminan dan tiada lesen komersial yang jelas. Jangan guna untuk skrip sulit.

Kredit wajib bila guna suara AI: *Voice: Kecil TTS by Suarify, CC BY 4.0.*

## Tips

- Beri **satu arahan pada satu masa**. Contohnya tukar teks dahulu, kemudian warna.
- Isi `brand-saya` dahulu supaya setiap video ikut gaya anda. Taip: *"Tolong isi fail brand-saya. Brand saya ialah ..."*
- Simpan gambar atau video besar dalam **Google Drive**. GitHub tidak terima satu fail melebihi 100MB.
- Video pendek (bawah 20 saat) lebih cepat render dan jimat had penggunaan Claude Pro anda.

## Perlu ada

- Akaun **Claude Pro**
- Akaun **GitHub** (percuma)
- App **Claude** dalam phone

## Lesen Remotion

Remotion percuma untuk individu dan syarikat kecil. Syarikat yang lebih besar perlu lesen. Lihat https://www.remotion.dev/license
