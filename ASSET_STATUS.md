# Asset status

## Merch Collection: Hội Chợ Mùi Xuân (`assets/merch/`, 2026-12-04)

Source: `Merch Collection materials/` (kept untouched). Copies are resized WebP. Mockups were levelled so their studio paper reads white; the page blends them with `mix-blend-mode: multiply`.

| Production file | Source | Class |
|---|---|---|
| box-front, box-open-closed, lixi-five-flat, lixi-with-note, lixi-five-open, bag-and-numbers, lo-to-tickets, guide-booklets, combo-lineup | `MOCKUP/…` (HỘP LÔ TÔ_FRONT, hộp all, 5 BAO LÌ XÌ, BAO LÌ XÌ VÀ NOTE, SET 5 BAO LÌ XÌ, TÚI VẢI & CỤC SỐ, VÉ LÔ TÔ, MOCK 8, DÀN SET COMBO) | Product mockup |
| {combo-lineup,box-front,lixi-five-flat,lo-to-tickets,bag-and-numbers,guide-booklets,lixi-with-note}-square | the mockups above made square at 1200×1200 for the collection strip: each photo’s own edge row stretched into the padding (no recolouring); combo-lineup keeps only its box (top) and envelope row (bottom), the middle bag/ticket band dropped | Product mockup, collection |
| combo-lineup-cutout | `combo-lineup-square` with the white background made transparent: the box and five envelopes are masked by shape, no recolouring | Product mockup (cut-out), merch cards on Home, Dự án, Đồng hành and Tình nguyện viên |
| lixi-env-{red,green,yellow,pink,blue} | `MOCKUP/SET LÌ XÌ HỘI/SET 5 BAO LÌ XÌ.png`, one front each with its flap, paper flood-filled to transparent, then the grey paper edge and shadow trimmed | Product mockup (cut-out) |
| lixi-note | `MOCKUP/SET LÌ XÌ HỘI/BAO LÌ XÌ VÀ NOTE.png`, the note card cropped | Product mockup |
| lixi-note-tall | `lixi-note` rotated 90° clockwise for the envelope hover (note slides straight up) | Product mockup |
| box3d-{lid-top,tray-inside,bottom} | `MOCKUP/SET LÔ TÔ MÙI XUÂN/hộp all.png`, three flat faces (sleeve top, open tray, base) cropped square at 800×800 | Product mockup, textures for the 3D box (sleeve + sliding tray) |
| box3d-side-{front,back} | `VỎ HỘP.pdf` (print file supplied by the user, 2026-12-15): the logo side panel and the “poet.npo” side panel, turned upright, 192px tall | Print design, the two sides of the 3D box sleeve |
| box3d-year | `RUỘT HỘP.pdf` (same supply): the tray end wall with “Xuân Đinh Mùi 2027”, turned upright, 192px tall | Print design, tray end wall |
| lixi-note-{red,green,yellow,pink,blue}-tall | `MOCKUP/A4_NOTE LÌ XÌ.pdf`, five of its six cards (matched to each envelope’s art), turned 90° clockwise. Supersedes `lixi-note-tall` on the page | Print design, envelope notes |
| box3d-sleeve-bottom | `VỎ HỘP.pdf`, the “Thân mến POET” panel. Replaces the green `box3d-bottom` on the 3D sleeve | Print design, sleeve bottom |
| hero-expand-{room,stage}-{1440,2400}, hero-expand-narrow | `New materials/hero-expand/hero-expand-source.png` (2621×1570, designer-expanded campaign photo, title not baked in); room = full frame, stage = 2.5:1 crop, narrow = portrait crop | Campaign photo, merch hero (since 2026-12-15) |
| hero-poster-room-{1440,2400}, hero-poster-stage-{1440,2400} | `Ig/1.png` rows 4170–9177 (room) and 4170–8240 (stage), side walls mirrored outwards so the group sits clear of the title and the box stays in frame; no recolouring | Campaign photo, merch hero (stage for viewports 2:1 and wider) |
| hero-poster-wide-{1440,2400}, hero-poster-narrow | `Ig/1.png`, cropped below the baked-in title so the page sets the name in HTML; every face kept (wide: unused since 2026-12-15; narrow: 5800×4900 from x 1250) | Campaign photo, merch hero |
| poster-li-xi-hoi, poster-lo-to, poster-combo | `Ig/2.png`, `Ig/3.png`, `Ig/4.png` scaled to 1200 wide, baked-in text kept | Campaign posters, sideways shoot section (no visible title) |
| loi-ngo-text-square | `MOCKUP/A3_LỜI NGỎ.pdf` page 2 (the text side; page 1 is the “Hội Chợ Mùi Xuân” illustration), rendered with pdf.js at 4×, one card of the 4×3 print grid cut on its own deckle edge and centred on the sheet’s red at 1200×1200 | Product art, collection strip |
| loi-ngo-combo-square | same PDF, page 1 (illustrated side). Superseded on the page by `loi-ngo-text-square`; kept as the front-side shot | Product art, unused |
| co-lo-to-{5,7,13,21,22,24,38,52,71,83,89,90} | `MOCKUP/BO GÓC_CỜ LÔ TÔ.pdf` (90 vector pages, one counter each), rendered with pdf.js, 220×220 with transparent corners | Product art, closing playground |
| lo-to-bag | `MOCKUP/SET COMBO/TÚI VẢI & CỤC SỐ.png`, bag cropped and its grey backdrop keyed out (flood fill from the edges), counters beside it removed, 700 wide | Product art, stage: the bag you drag to spill counters |
| ve-lo-to-{blue,pink,green,yellow} | `MOCKUP/SET COMBO/VÉ LÔ TÔ.png`, each ticket cropped inside its edge, 420×558 | Product art, stage: tickets bursting from the box |
| ve-lo-to-{color}-print | `ve-lo-to-*` with the paper and tile inks repainted to the print values of `BO GÓC_CỜ LÔ TÔ.pdf` (the mockup photo dims them); no exposure or grade change | Product art, stage: supersedes `ve-lo-to-*` on the page |
| lo-to-bag-clean | `túi rút.png` (supplied by the user, 2026-12-15): the bag alone, cropped, 800 wide | Product art, stage: supersedes `lo-to-bag` on the page |
| poster-cover | `Merch Collection materials/Ig/1.png`, resized to 1200x1500, no colour change | Campaign poster: fixed cover of the photo strip; printed “Pre-Order 29.11.2026” replaced with “Mở bán 18.12.2026” (design source still has the old date) |
| bag-and-numbers-white, -square | `MOCKUP/SET COMBO/TÚI VẢI & CỤC SỐ.png`: product pixels unchanged, only the studio paper re-based to white (soft shadow kept) | Collection tile; supersedes the whitened `bag-and-numbers` |
| combo-loi-ngo, -square | `MOCKUP/SET COMBO/MOCK 7.png`: cards unchanged, studio paper re-based to white (soft shadow kept). The card prints “Hội Chợ Mùa Xuân”, not “Mùi” | Collection tile after the box |
| photo-street-table, photo-street-lion | `Ig/6.png`, its two frames split apart | Campaign photo |
| photo-friends-lo-to, photo-table-play, photo-street-pair | `Ig/IMG_6829.jpg`, `Ig/IMG_6852.jpg`, `Ig/6.png` | Campaign photo |
| `assets/editorial/hoi-cho-mui-xuan-{640,1280,1920}` | `Ig/IMG_6829.jpg`, 3:2 crop | Former Home carousel cover |
| `assets/editorial/hoi-cho-mui-xuan-hero-{1280,2560}` | `Ig/IMG_6852.jpg`, whole photo, resized only | Home carousel cover |
| `assets/editorial/hoi-cho-mui-xuan-typo.webp` | `TYPO.png`, trimmed and resized | Home carousel and merch hero title |
| el-* (9 Mùi elements), el-coins-kite, el-question | `KEY VISUAL/9 MÙI ELEMENT/PNG`, `KEY VISUAL/LÌ XÌ ELEMENTS` | Brand/campaign graphic |
| rinh-tet-ve-nha-typo | “Rinh Tết về nhà!” lettering supplied in chat (2077×919 PNG, transparent), trimmed and resized to 378 px wide | Campaign lettering |
| merch-nudge-sticker | `rinh-tet-ve-nha-typo` over `kv-cover-lo-to`, with a backing in the box-cover red (#dc3836, sampled from `box-front`) that follows their outline, a cream outline round “Tết” and a white die-cut rim; artwork itself not recoloured | Merch nudge sticker in the page corner |
| merch-nudge-sticker-yellow | same artwork as merch-nudge-sticker; thick white die-cut stroke, "Rinh … về nhà!" lettering recoloured to palette green (#1d9764), "Tết" stays red | Merch nudge sticker (trial, 2026-12-15) |
| kv-xuc-xac, kv-o-an-quan, kv-ca-ke, kv-dung-dang, kv-bit-mat, kv-cover-lo-to | `KEY VISUAL/Final KV` | Campaign illustration |
| loi-ngo-card-red | `MOCKUP/A3_LỜI NGỎ.pdf` page 1 (the “Hội Chợ Mùi Xuân” illustrated side), one card cut from the 4×3 print grid, 410×250 | Print design, the combo’s red lời ngỏ card in the combo peek on the stage |
| loi-ngo-card-text | `MOCKUP/A3_LỜI NGỎ.pdf` page 2 (the “Lời ngỏ” text side), the top-left card of the print grid cut around its deckle edge, 410×250 | Print design, the back of the combo’s lời ngỏ card in the combo peek (it turns to this side) |
| lo-to-guide-cut | `guide-booklets` (from `MOCKUP/`), the right booklet (Hướng dẫn cách chơi / Vài câu hò lô tô side) cut out of its white studio backdrop column by column at the paper's top and bottom edges (no shadow halo), 640×481 | Product mockup, the lô tô guide booklet in the combo peek and behind the tickets in the lô tô chapter |
| lo-to-booklet-cut | `guide-booklets` (from `MOCKUP/`), the left booklet (Lời ngỏ / Thân mến / Mùi Xuân side) cut out of its white studio backdrop by its warm paper edge (the near-white Lời ngỏ panel kept whole), 640×504 | Product mockup, superseded by `lo-to-guide-cut` (the user asked for the how-to-play side); kept |
| box3d-tray-empty | `RUỘT HỘP.pdf` (print file supplied by the user, 2026-12-15): the tray floor panel (green, POET logo, “poet.npo”), squared on its own green to 800×800 | Print design, the tray floor once the lô tô set is out of the 3D box |

Copy: scent names, verses and set contents come from `Copywriting MÙI XUÂN.docx` (first verse version per scent); prices, product names, envelope names and the pre-order date from `Ig/1–4.png`; the combo line in the stage and the closing words from `CONCEPT HỘI CHỢ _MÙI_ XUÂN (2).md` (section 03). The shoot strip follows the `Ig/` file order. The scent-to-illustration pairing on the page is an editorial choice (the element files are numbered, not named); `el-cay-dao` ↔ “Sắc hoa đầu mùa” and `el-hoa-mai` ↔ “Mưa xuân ghé ngõ” are the least certain.

Left in staging: `KEY VISUAL/Sketch KV` (drafts), `LOGO MỚI` (POET logo already in `assets/brand`), `MOCK 9/10` and `Thiết kế chưa có tên` (duplicates), PSD/AI working files.
| guide-trifold, guide-trifold-square, guide-trifold-howto | `HDSD.png` (the user's own transparent cut-out, 5255×3543), trimmed to its alpha bounds; howto is the right leaflet; `guide-trifold-howto-bright` is that leaflet with its grey paper lifted to match the tickets, and is the one the peek uses. Replaces `guide-booklets*` and `lo-to-guide-cut` | Product mockup, collection and lô tô peek |
