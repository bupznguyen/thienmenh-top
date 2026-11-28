# Thiên Mệnh — thienmenh.top

Source code of [thienmenh.top](https://thienmenh.top), a Vietnamese astrology
and fortune-telling platform: Tử Vi birth charts, Tarot draws, auspicious-date
picking (Cát Nhật), family/feng-shui guidance (Gia Đạo) and compatibility
scoring — plus a knowledge library and an AI-tips column (Mẹo Vặt AI).

**Live:** https://thienmenh.top

## Highlights

- **100% static** — hand-written HTML/CSS/JS, no framework, no build step.
  Deployed on Cloudflare Pages; `_headers` and `_redirects` included.
- **657 pages** generated around structured Vietnamese astrology content:
  the 60 Hoa Giáp cycle, 12 con giáp, zodiac signs, dream interpretation,
  name meanings, sao giải hạn, văn khấn and more.
- Interactive tools run entirely in the browser: Tử Vi chart casting,
  Tarot spread, compatibility scoring, perpetual calendar (lịch vạn niên).
- SEO-first: per-page meta/OG tags, `sitemap.xml`, semantic HTML,
  Vietnamese-language content throughout.

## Structure

| Path | Content |
| --- | --- |
| `index.html` | Home page with the main tools |
| `la-so-tu-vi/`, `tarot/`, `xem-ngay-tot/` | Core fortune tools |
| `60-hoa-giap/`, `12-con-giap/`, `cung-hoang-dao/` | Reference cycles & signs |
| `kien-thuc/`, `giai-ma-giac-mo/`, `y-nghia-ten/` | Knowledge library |
| `meo-vat-ai/` | AI tips column |
| `_headers`, `_redirects` | Cloudflare Pages config |

## Notes

Image assets (illustrations, card art) are excluded from this repo to keep
it light — the deployed site serves them from the same tree. The code is
MIT-licensed; the site's written content and artwork are © the author.

## Author

Nguyen Phuoc Toan — [thienmenh.top](https://thienmenh.top) ·
[GitHub](https://github.com/bupznguyen)
