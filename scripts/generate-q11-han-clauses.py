#!/usr/bin/env python3
"""Rebuild a SOURCE-ONLY Q11 Hán raw Yi/Ji ledger from pinned WYG.

Prerequisite: pnpm --filter @ngay/api build
Run: python3 scripts/generate-q11-han-clauses.py
Never parse raw Yi/Ji words into date facts, rank dates, or infer Q10 exceptions.
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "apps/api/src/sources/source-archive/KR3g0051_011.txt"
TARGET = ROOT / "apps/api/src/sources/hiep-ky-q11-han-clause-ledger.ts"
PINNED = "b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be"


def index_from_compiled_typescript() -> list[dict]:
    source = (
        "const {DANH_MUC_73_DUNG_SU_Q11}=require("
        "'./apps/api/dist/sources/hiep-ky-q11-73-sections.js');"
        "process.stdout.write(JSON.stringify(DANH_MUC_73_DUNG_SU_Q11.map("
        "({so,maMucNguon,tieuDeHan,tenHan,trangHanMoDau})=>"
        "({so,maMucNguon,tieuDeHan,tenHan,trangHanMoDau}))));"
    )
    return json.loads(subprocess.check_output(["node", "-e", source], cwd=ROOT, text=True))


def extract_raw_clauses() -> tuple[list[dict], str]:
    data = ARCHIVE.read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    if digest != PINNED:
        raise ValueError(f"Q11 pinned source SHA-256 changed: {digest}")
    lines = data.decode("utf-8").splitlines()
    index = index_from_compiled_typescript()
    if len(index) != 73:
        raise ValueError("Exact original Q11 heading count must be 73")
    begin = next(
        i for i, line in enumerate(lines)
        if line.removesuffix("¶").strip("　 ") == "祭祀" and i > 60
    )
    lines = lines[begin:]
    positions = []
    cursor = 0
    for source in index:
        heading = source["tieuDeHan"]
        hits = [
            i for i in range(cursor, len(lines))
            if lines[i].removesuffix("¶").strip("　 ") == heading
        ]
        if len(hits) != 1:
            raise ValueError(f"Q11 title missing or duplicate: {source['so']} {heading}")
        cursor = hits[0] + 1
        positions.append(hits[0])
    clauses = []
    note_parts = []
    for item, start in zip(index, positions):
        ordinal = item["so"]
        end = positions[ordinal] if ordinal < 73 else len(lines)
        before_heading = lines[:start]
        pages = re.findall(r"<pb:KR3g0051_WYG_011-(\d+[ab])>", "\n".join(before_heading))
        # First heading is immediately after the 6a page marker in before-heading
        if not pages:
            prefix = data.decode("utf-8").splitlines()
            full_position = next(
                i for i, line in enumerate(prefix)
                if line.removesuffix("¶").strip("　 ") == item["tieuDeHan"]
                and i > 60
            )
            pages = re.findall(r"<pb:KR3g0051_WYG_011-(\d+[ab])>", "\n".join(prefix[:full_position]))
        if not pages or pages[-1] != item["trangHanMoDau"]:
            raise ValueError(f"Page anchor mismatch for section {ordinal}: {pages[-1:]}")
        parts = {"YI": [], "JI": []}
        mode = None
        count = {"YI": 0, "JI": 0}
        for raw_line in lines[start + 1 : end]:
            if raw_line.startswith("<pb:") or raw_line.strip(" ¶　") == "":
                continue
            if raw_line.startswith("欽定協紀辨方書卷十一"):
                continue
            if raw_line.startswith("　右"):
                if ordinal != 73:
                    raise ValueError("Global Q11 conclusion cannot occur before section 73")
                mode = "NOTE"
            if mode == "NOTE":
                note_parts.append(raw_line.removesuffix("¶").lstrip("　"))
                continue
            if raw_line.startswith("　宜"):
                count["YI"] += 1
                mode = "YI"
            elif raw_line.startswith("　忌"):
                count["JI"] += 1
                mode = "JI"
            if mode is None:
                raise ValueError(f"Text without Yi/Ji heading: {ordinal} {raw_line}")
            parts[mode].append(raw_line.removesuffix("¶").lstrip("　"))
        if count["YI"] not in (0, 1) or count["JI"] != 1:
            raise ValueError(f"Yi/Ji count corrupted: {ordinal} {count}")
        clauses.append(
            {
                "so": ordinal,
                "maMucNguon": item["maMucNguon"],
                "tieuDeHan": item["tieuDeHan"],
                "trangHanMoDau": item["trangHanMoDau"],
                "nenHan": "".join(parts["YI"]) if parts["YI"] else None,
                "kyHan": "".join(parts["JI"]),
            }
        )
    absent = [section["so"] for section in clauses if section["nenHan"] is None]
    if absent != [30, 37, 38, 47, 48, 67]:
        raise ValueError(f"Unexpected Q11 sections without explicit Yi clause: {absent}")
    note = "".join(note_parts)
    expected = "無宜日除所忌之外無日不宜也"
    if expected not in note or "療目針刺" not in note or "鼓鑄苫蓋" not in note:
        raise ValueError("Q11 cross-section conclusion on six no-Yi sections is missing")
    return clauses, note


def emit_typescript(clauses: list[dict], note: str) -> None:
    data = json.dumps(clauses, ensure_ascii=False, indent=2)
    conclusion = json.dumps(note, ensure_ascii=False)
    text = """/**
 * GENERATED SOURCE DATA — not Q11 executable Yi/Ji rules.
 *
 * Rebuild: pnpm --filter @ngay/api build
 *          python3 scripts/generate-q11-han-clauses.py
 * Pinned Hán WYG Q11 SHA256 b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be.
 * No translation of Vietnamese passages or complete Q10/73-section oracle is implied.
 */
import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';

export interface NguyenVanHanMucQ11 {
  so: number;
  maMucNguon: string;
  tieuDeHan: string;
  trangHanMoDau: string;
  /** null means no explicit 宜 paragraph; Q11 conclusion may still allow days. */
  nenHan: string | null;
  /** Original 忌 paragraph, including 忌無, not a chosen-day verdict. */
  kyHan: string;
}

export const NGUYEN_VAN_HAN_73_MUC_Q11: readonly NguyenVanHanMucQ11[] = Object.freeze(
""" + data + """
);

export const LOI_KET_CHUNG_HAN_Q11 =
  """ + conclusion + """;

export function layNguyenVanHanMucQ11(maMucNguon: string): NguyenVanHanMucQ11 | null {
  const source = NGUYEN_VAN_HAN_73_MUC_Q11.find((item) => item.maMucNguon === maMucNguon);
  if (!source) return null;
  const catalog = DANH_MUC_73_DUNG_SU_Q11[source.so - 1];
  if (
    !catalog ||
    catalog.maMucNguon !== source.maMucNguon ||
    catalog.tieuDeHan !== source.tieuDeHan ||
    catalog.trangHanMoDau !== source.trangHanMoDau ||
    !source.kyHan.startsWith('忌')
  ) {
    throw new Error('Q11 source Hán paragraph ledger differs from pinned 73-section index');
  }
  return source;
}
"""
    TARGET.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    result, final_note = extract_raw_clauses()
    emit_typescript(result, final_note)
    print("SOURCE-ONLY Hán Q11 clauses:", len(result), "no-explicit-宜:", sum(x["nenHan"] is None for x in result))
    print("SHA256:", PINNED)
