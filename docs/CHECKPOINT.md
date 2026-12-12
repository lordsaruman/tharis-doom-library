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

## P1 — authenticated browser write and reopen

Manager source `fbb02cba370ca71bf13fbf5ca9cea413534c3248`; P0 evidence `72d20ce9382de32fb664cc9f13e81a6462d880a6`; queue reference `b8216ed`. The five approved offline tests were reused without rerun. Chromium used the existing authorized GitHub session, the actual Forge save/reopen handlers, IndexedDB draft persistence and the production session, adapter and Library reader modules from the pinned Manager commit. A loopback fixture routed only the preview ref to the isolated synthetic branch and disallowed writes to any other ref. The full Manager shell was outside this fixture. Two harness initialization issues and one local module-path issue were corrected before the first successful write; each failed attempt left the synthetic ref unchanged. Production code required no change.

The browser published and loaded a wholly synthetic Carta Pronta on `codex/library-github-001-synthetic` at `5d0f44b3341d00eb2cfd64f0a8a1bbf01ff8f0d2`. The commit contains exactly one binary PNG, one card envelope and the synthetic catalog update. After Library load, the Forge reopened the same ID and unmodified PNG in `ready` mode. PNG: 760 × 760, 1,988,280 bytes, SHA-256 `b29c95ca12b014261ab7b89603b5304bb36e67c649eacb8c04e5c47abf3d5590`. Independent Git blob read matched the browser hash and length. The public preview catalog has zero cards. No real migration or Beta promotion.

## Arena functional handoff

Arena reference `403299580ad999a6200632b6af6269a3ed8eaf22`. The existing resolver joins public gallery rows and creature records by image filename and accepts optional Campo data URLs up to 65,536 characters. The controller already shows Campo on the board and uses Completo for inspection and image-error fallback. Prepare one approved-only projection at an immutable Library SHA. For each eligible creature, keep its canonical UUID and existing `<uuid>.webp` gallery key; supply a verified complete render at that key. Render the Completo frame for normal creatures instead of treating a bare illustration as a full card. Preserve original ready-card pixels as the source for its complete rendition. Map `power` to `attack`, preserve the integer cost, defense and life ranges, and keep the existing trait representation without new gameplay rules. Preserve validated Campo images in the resolver contract, with the existing complete-image fallback for absent or unsupported Campo. Reject mismatched UUIDs, nonapproved records and corrupt references before switching the snapshot. Retain the last verified catalog if the new projection is incomplete. The next N3 validates eligibility, pinned hashes, board/inspection, legacy fallback, fixed tutorial decks and match isolation before Beta. No Arena files, refs or reservation modified.

## Private Arena projection

References: Library checkpoint `b67961fc1759c70062c836d5144fea3cc9823bd2`, canonical queue `ac133e8`, Manager `fbb02cba370ca71bf13fbf5ca9cea413534c3248`, Arena contract `403299580ad999a6200632b6af6269a3ed8eaf22`. P1 evidence reused without rerun. The four unmatched sources and approved private SQLite/input files were left untouched.

The local projection contains 43 approved gallery rows and 43 decoded Completo WebP assets. It preserves 43 UUIDs, 30 existing gallery keys and uses the same UUID-based filename convention for 13 cards absent from the inspected Arena index. The Manager renderer produced normal cards with their appropriate complete frames; five ready cards used the original already-composed art as the projection source. The 27 eligible creatures each have a newly rendered Campo using the Manager renderer and approved frame. The 16 spells remain in the gallery and are excluded from creature records. The largest Campo data URL was 64,871 characters, within the Arena limit of 65,536.

All 43 Completo and 27 Campo hashes matched local readback. The pinned Arena resolver accepted all 27 creature records. A focal test of its existing image selection code confirmed Campo on the board, Completo on inspection and Completo on Campo image error for each creature. The browser used local pinned resources, rather than a deployed Arena. This handoff supplies gallery rows, image files, creature snapshot, manifest, render sheet and validation report in a private local package. No repository received any card, image, private catalog, Arena code or Beta deployment.

Manifest SHA-256: `f4fcae52c12be7baaf58170c0ed4a73ca74c257c7e221939e47bd7d5c9be4882`. Validation report SHA-256: `4e9f1888f259f186e53a6ca7ba0fa556d4bd94e40338e6d8dc71c5204b2d2cf1`.

### Remaining N3 and Beta gates

- Reconcile the active Arena reservation and current HEAD before integrating. Merge the approved projection by UUID into a staging catalog while preserving existing eligible entries, fixed tutorial decks and match snapshots. Keep the last verified snapshot on source/hash failure.
- Verify all staged images at intended display resolutions, plus selection, placement, inspection, missing Campo fallback, camera/mobile, and the existing Arena engine and tutorial regressions. Confirm gallery/creature eligibility and no unapproved or private fields in the publication projection.
- Record human publication scope for the approved set and the four deferred entries. Run N3 on the integrated revisions; promote Beta only after that gate and verify the deployed commits and assets.
