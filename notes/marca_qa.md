# Marca QA — Paraguay models

**Updated:** 2026-12-03 (America/Asunción)  
**Map:** [`data/marca_aliases.json`](../data/marca_aliases.json) (v6, 2026-12-03) + [YAML twin](../data/marca_aliases.yaml)  
**Pipeline:** `marca_normalize.canonical_marca` used by `normalize_marca` in `build_report_2026_YTD.py`, `write_site_models_csv` in `build_report_month.py`, and `export_volume.py`.

## Rule
1. Auto-apply **only** aliases in the versioned map.
2. Before each push: run similarity scan; new suspicious groups → this file + proposed map entries.
3. Never invent dubious merges (BYD≠BYTON, MITSUBISHI≠MITSUBISHI FUSO, etc.).

## Mercedes (ene–sep 2026) before → after
| raw | units before |
|---|---:|
| `MERCEDES BENZ` | 4078 |
| `MERCEDES-BENZ` | 268 |
| `MERCEDEZ BENZ` | 28 |
| `MERCEDES - BENZ` | 22 |
| `MERCEDES` | 14 |
| `MERCEDES BENEZ` | 1 |
| `MERECEDES BENZ` | 7 |
| **sum** | **4418** |

After canonical: **`MERCEDES-BENZ` = 4418** (single marca).

## Applied merges this republish (units moved)

| alias | marca_oficial | units |
|---|---|---:|
| `MERCEDES BENZ` | `MERCEDES-BENZ` | 4078 |
| `S/M` | `SIN MARCA` | 214 |
| `MERCEDEZ BENZ` | `MERCEDES-BENZ` | 28 |
| `MERCEDES - BENZ` | `MERCEDES-BENZ` | 22 |
| `` | `SIN MARCA` | 14 |
| `MERCEDES` | `MERCEDES-BENZ` | 14 |
| `VOLSKWAGEN` | `VOLKSWAGEN` | 14 |
| `TOYOYA` | `TOYOTA` | 8 |
| `BMW X1` | `BMW` | 7 |
| `MERECEDES BENZ` | `MERCEDES-BENZ` | 7 |
| `E-Z-GO` | `EZGO` | 7 |
| `MITSUBUSHI` | `MITSUBISHI` | 7 |
| `TOTOTA` | `TOYOTA` | 7 |
| `ZUZUKI` | `SUZUKI` | 7 |
| `DOGDE` | `DODGE` | 7 |
| `MINI COOPER` | `MINI` | 7 |
| `TOTOYA` | `TOYOTA` | 7 |
| `TOYATA` | `TOYOTA` | 7 |
| `HYUNDIA` | `HYUNDAI` | 7 |
| `KENTO` | `KENTON` | 7 |
| `MITSUBISHII` | `MITSUBISHI` | 7 |
| `HUYNDAI` | `HYUNDAI` | 7 |
| `DEEPAL SO5` | `DEEPAL` | 3 |
| `.` | `SIN MARCA` | 2 |
| `S/N` | `SIN MARCA` | 1 |
| `AVATR 11` | `AVATR` | 1 |
| `BUILD YOUR DREAMS` | `BYD` | 1 |
| `BUILD YOUR DREAMS.` | `BYD` | 1 |
| `DODGE CHARGER` | `DODGE` | 1 |
| `VOLSWAGEN` | `VOLKSWAGEN` | 1 |
| `MERCEDES BENEZ` | `MERCEDES-BENZ` | 1 |
| `-` | `SIN MARCA` | 1 |
| `CHANGAM` | `CHANGAN` | 1 |
| `CF MOTO` | `CFMOTO` | 7 |

## Proposed (NOT auto-applied)

| from | to | units | reason |
|---|---|---:|---|
| `RANGE ROVER` | `LAND ROVER` | 7 | RANGE ROVER is a Land Rover product line; often declared as marca. Confirm before merge. |
| `ROVER` | `LAND ROVER` | 7 | Ambiguous (classic Rover vs Land Rover). Low volume; review rows before merge. |
| `FUSO` | `MITSUBISHI FUSO` | 12 | Likely commercial truck brand; keep separate from MITSUBISHI passenger. Merge FUSO↔MITSUBISHI FUSO only. |
| `SPORTAGE` | `KIA` | 7 | Model name used as marca (Kia Sportage). Prefer fixing modelo parser; brand merge is secondary. |
| `VOYAH DREAMER` | `VOYAH` | 8 | Model leaked into marca field. |
| `MITSUBISHI FUSO` | `None` | 40 | Do NOT merge into MITSUBISHI — distinct commercial brand/line. |

## Suspicious near-matches still distinct after map

| key_a | canon_a | key_b | canon_b | ratio |
|---|---|---|---|---:|
| `CF MOTO` (7) | `CF MOTO` | `CFMOTO` (74) | `CFMOTO` | 0.92 |

## do_not_merge
See `do_not_merge` in `data/marca_aliases.json`.



## 2026-12-03 (Max) — aliases de novembro e marcas estranhas

Typo aliases added to the canonical map (apply in every year; in the published models they only appeared in 2026-11). Earlier years already had the official brand in `MARCA ITEM` even when the description typo'd it.

| alias | marca_oficial | units (2026-11) | row after merge |
|---|---|---:|---|
| `HYUINDAI` | `HYUNDAI` | 1 | TUCSON ICE usado: 76 → 77 |
| `TOIYOTA` | `TOYOTA` | 1 | IST ICE usado: 135 → 136 |
| `MERCE3DES BENZ` | `MERCEDES-BENZ` | 1 | ML 350 ICE usado: 1 → 2 |
| `LINK CO` | `LYNK CO` | 1 | 900 MODEL PHEV nuevo: new row under LYNK CO |

### Odd brands — leave as declared (Max 2026-12-03)

Not added to the map. Keep the Aduana marca as published:

| marca | 2026-11 (published) |
|---|---|
| `212` | ADVENTURER ICE 2 + NAVIGATOR ICE 1 (nuevo) |
| `BMF` | (sin modelo) ICE nuevo 2 |
| `YU HE` | (sin modelo) ICE nuevo 1 |
| `ARCBOX` | (sin modelo) PHEV nuevo 2 (maybe ARCFOX; not merged) |
| `SEGWAY POW` | POWERSPORTS UT6M ICE usado 1, recreativo |
| `M` | (sin modelo) ICE 1 |


## 2026-12-03 (Max) — G9 marca BYD → GEELY (RIDDARA RD6)

Line-level override, not a typo alias. February 2026 despacho `26DA000000061434` item 2 was declared BYD; the text is a Radar Horizon / Riddara RD6 BEV (VIN `LA71CUG39S0152964`). Published as **GEELY** / **RIDDARA RD6** / BEV. Item 1 of the same despacho (BYD Yuan Plus) is unchanged. No new entries in `marca_aliases.json`.

Brand QA after rebuild of 2025-08, 2025-12, 2026-01, 2026-02, 2026-05, 2026-06, 2026-07, 2026-09, 2026-10 and 2026-11: every published `marca` already matches `canonical_marca`. `scan_suspicious` only repeats pre-existing pairs (including ARCBOX vs ARCFOX, still not merged per the odd-brands decision above).

Related model work from the same approval (not brand-map changes): Honda E:NS1/E:NP2, Chevrolet SPARK EUV, ArcFox T1 / ALPHA S5 / ALPHA T5, Toyota BZ3X, BYD Seagull, unify `RIDDARA RD6 PLUG-IN` → model RIDDARA RD6 (trims in `edicion`), iCAUR 03T LUXURY Nov subtipo REEV. G3 and G11 left `(sin modelo)`. See `classificacao.md` and `data/audit/bev_sin_modelo_riddara_icaur_2026-12-03.csv`.

## How to extend
1. Add `"ALIAS": "CANONICAL"` under `aliases` in `data/marca_aliases.json` (and mirror in `.yaml`).
2. Bump `version` / `updated`.
3. Re-run: `python3 -c "from marca_normalize import reaggregate_all_models; reaggregate_all_models()"` from `ev-paraguay/dados`.
4. Publish monthly `data/models/*.csv` (+ assemble workflow for `Paraguay_models.csv`).
