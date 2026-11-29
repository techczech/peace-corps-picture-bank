# Peace Corps picture bank

[Browse the gallery](https://techczech.github.io/peace-corps-picture-bank/)

A collection of **722 line drawings** from Peace Corps language-training CD-ROMs. The drawings cover everyday activities, objects and conversations. They include artwork from the Czech textbook *Česky s Jimem a Annou*, including the portraits of Jim and Anna. The source CD names her Anne Brown.

## Files

- [Collection CSV](collection.csv) and [collection JSON](collection.json) list each drawing, its subject, category, source disc and disc-relative path. They also record the source format, country when documented, kit, known copies and conversion notes. The [metadata folder](metadata/) contains the same records as individual CSV and JSON files.
- [Full-size PNGs](images/png/) are available for every drawing. PICT files were recovered with a QuickDraw parser, then converted from PDF to PNG.
- [TIFF downloads](images/original/) accompany 381 drawings. These include 57 byte-for-byte originals and 324 copies with the original image pixels preserved and application metadata removed. The metadata record identifies those copies.
- [The held-back inventory](held-back.csv) records 60 candidates removed after reviewing the drawings and 17 legacy files that still render blank. It omits filenames for photographs, uncertain portraits and blank images.

The style cluster groups drawings by visible stroke traits. The outlier score is a percentile from 0 to 1 based on distance to the ten nearest drawings in those traits. A higher score indicates a less common combination of traits in this collection. Source formats and conversion can affect the result.

## Provenance and rights

The drawings come from Peace Corps language-training CD-ROMs from the 1990s, including *Pictures - Language* and the *Language and Cross-Cultural Resource Kit* (LCRK). The LCRK CD notes are dated 1997. The kit describes its picture bank as material developed by Peace Corps language programmes for teaching and classroom activities. The kit acknowledgements credit **Stephen Thewlis** as editor and compiler and **Larry Statan** with designing the CD-ROM and creating the picture-file systems. The disc documents examined give no credits for individual drawings or general reuse licence.

Dominik Lukeš, a member of the LCRK design team, states that the drawings were made for the US Peace Corps and that he holds any remaining rights in this release. Under US law, works prepared by federal officers or employees as part of their official duties are generally outside US copyright protection. The disc records establish the teaching context and do not establish the employment status of each illustrator. [17 U.S.C. § 101](https://uscode.house.gov/us/usc/t17/s101/), [17 U.S.C. § 105](https://uscode.house.gov/us/usc/t17/s105/).

To the extent that Dominik Lukeš holds copyright or related rights in the released material, he dedicates those rights to the public domain under [CC0 1.0 Universal](LICENSE). The Peace Corps name describes the source of the collection. The gallery is an independent publication and implies no Peace Corps endorsement.

## Selection

The starting inventory contained 1,000 drawing rows, representing 808 unique candidates after exact decoded-pixel deduplication. The Czech textbook concordance supplied four further candidates. This release combines copies of the same drawing and retains alternate poses, layouts and dialogue balloons where they change the illustration.

Photographs, portraits of real people, agency graphics, logos, maps and potential third-party material were excluded. The wider disc inventory had already identified 1,527 files as photographs of real people, agency graphics, maps or logos outside the candidate pool. The final visual review also set aside material with unclear provenance or content. The held-back inventory covers that review and the blank legacy conversions.

The current selection defers 29 drawings whose source filenames or folders explicitly identify Russian or African material. It retains drawings from other programmes and drawings whose country could not be established. Where there is evidence for a country association, the metadata records it and gives the reason. Photographs and photographic reproductions are excluded.
