# LIBRARY-GITHUB-001
N3 isolated preview. Prior CI 49014222067 success. GitHub authenticated adapter implemented: session-only caller token, fixed repository/ref, non-force commit, head checks, readback. No actual credential or real card used. Forge integration and adapter tests pending. Public repository: explicit publication approval required. SQLite untouched.

## Authenticated write and migration gate

The authorized GitHub connector committed one entirely synthetic card and its catalog atomically on `codex/library-github-001-synthetic` at `f0f2a296a4abfcb3abfbf60556b18c4354418e83`. Both files were verified at the exact revision. The preview catalog has no entries and received no synthetic or real records. Credential-entry behavior was covered by a synthetic browser fixture on the Manager side.

Read-only migration preflight: 47 approved records, 47 unique IDs, 33 available local art sources, 14 missing art sources. No records published. Full-resolution art and frame fidelity remain pending. Arena branch reserved by another task. N3 and Beta promotion remain pending.

## Private migration batch — 2026-12-12

Continuation of governance checkpoint 8302cbc90e0e9af94f4063a7d50acee0693b6ad2 and Manager 64e2fa6a22f0ff6d70053fae9878236cf7f0372c. Read-only SQLite. Six PSD illustration layers isolated using 2,520 spatial samples per card compared with the historical composite. Selected layers matched 96–97% within the configured RGB tolerance. Chromium decoded and restored all 43 local records through the Forge reopen routine (38 normal, five ready) while preserving IDs, name, image and stored mode. Six pairs of compositions were generated with the approved Completo and Campo frames and visually checked. The fixture isolates the art/frame path and does not validate all Forge decorations or complete editor behavior.

Private batch: 43 packages with image and original record preserved in the local manifest. Four approved source records remain in a separate pending-art folder. 27 private packages exceed the current 900 kB direct-publication limit. The current Master editor produces normal cards when resaving, so full edit/save round-trip for the five ready cards remains pending. No real cards, data files, names or artwork were added to GitHub in this update. Arena, main, ERR-003 and SQLite unchanged.

Evidence SHA-256 (private files kept local):
```
f16e52072ef29164e9f40d04f763e8664b11be7144d693a36e3e0728ac271717 manifesto-privado.json
ff77a2dbcebacc2e78759925a48bfc74e7d470db47edff7e9a4183352ecb747e validacao.json
3fff9260230e11100c823704fee0f6ec0645dbb25c1245fa52a37482d52202ae composicoes.jpg
240f140075f41e7c6705a68362e91cdc5310b00c88878a17c0cb8e8d82555525 camadas.json
```

## Large image and Carta Pronta corrections

Manager implementation fbb02cba370ca71bf13fbf5ca9cea413534c3248 on `preview/library-forge-v1`. Source, field and full-card images are SHA-256-addressed binary blobs, with small references in the envelope and the catalog and card paths published by one non-forced ref update. Legacy inline images remain readable. Image bytes are preserved up to the local 16 MiB limit and verified against the pinned revision before reopen. Ready mode, identity, complete image and any existing field image are preserved during editing and saving.

Focused offline validation: 5 tests passed. The private batch round-trip covered 43 unchanged images including the 27 formerly oversized envelopes, and 5 ready-card edits retained their mode, identity and bytes. A simulated GitHub adapter exercised a 1,200,000-byte blob, raw readback and integrity rejection. No new authenticated remote write, real cards, Beta promotion or migration data. Four missing artworks and further improvements deferred. Original private batch and SQLite unchanged.
