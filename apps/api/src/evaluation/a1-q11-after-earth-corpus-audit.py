#!/usr/bin/env python3
"""A1/#440: offline original-book Han corpus audit, NOT a civil-date oracle.

Usage:
  python3 apps/api/src/evaluation/a1-q11-after-earth-corpus-audit.py \
    /tmp/hk-a1-corpus /tmp/hk-a1-q14-wiki.txt

36 pinned KR3g0051 files = prefatory 000 + 35 volumes (Q14 missing).
Q14 is checked separately against a pinned Wikisource raw revision.
No Vietnamese source file or original-day witness is replaced by this audit.
"""

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

REVISION_HAN = "8b5522eb0299afbd575f1cb556e972c71c40c42a"
SHA_Q14 = "0db8d3d973392758282bfb49b98e71de30447114d8a8bf06ff54ebeaf01c3c8e"

# Hard-pinned source file SHA values (not derived from the code under test).
SHA_KANRIPO = """
000 13ef22d1c11005082767497552a2b6696559acb2bbd58aacdcd89622b397c36c
001 fe400a1eecb1e4060984db0a8bb993578e575ca5e1cf4c2fa4caf293f5ea3cc2
002 033682d16e14732d358ec6d0cd6b95475231ed0bb220ca1b6effa82e4de2ad8d
003 44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616
004 e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae
005 93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4
006 f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a
007 2f0e4c0363754cbb50a52d188954d37b3904fa851580176753feafd90c649a35
008 d62e8b9f210b9ee4a808743151762319ea1308ec894264dab050bad19c913e70
009 22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a
010 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5
011 b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be
012 0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb
013 6642f93abd1cb85fdb0968685499526bd5a6c7cce7f7a1c393de42413f2f4dea
014 e0aac45435964210ef9a6a2d38e98d65224847548317f51ad62f8245f0f67608
015 d0bb3b04f21a504279fee87a122e889766fe4ee3451be514b4e022533619c37f
016 86648101863d863f8a337a59d0d1618315fce8cd24ab4ba2e8aaebf66cac7a1f
017 8bd8c76673aa91038b34c84dde7324bb07a6b0ff433f02c9e54ebf90962bd1cc
018 5a3890c138a316591610c160ae3e6ed4c70cfd49c13ed85e8abce696aa46c20c
019 7956e6476e51bae012401f410f8a231be68a61a9ac73157ae0aa81b958d10f35
020 cea650c6d5c9f0fd9c36768daee5350fbae1067aac6b84e43b235f5dab63344b
021 c6811132942bd838528140f73d9f70722216141702e54b11ee248daab3851f31
022 343ad7832817a00be1e0ca564899238ac91ce36e64b0981b3f783a6a3b922f96
023 689200f954c68caeaacc93eea3e3511c3eabe4d79afc032862785ed62afd1468
024 96b95ad5b6711753a1e54d1acff7605cba63409333bbf84980da3b84642a7bfe
025 ec4527ea7672dc8d816b5154c740ad7a0f2631de7d3639bcc6a266a8f6ec6a48
026 d9d313ca80daed661b1c9a8ce99056754a78c9cac58a3de2160c22019eaa134b
027 fe897ecabf590ea4717ab419a07fe46df590b729110df4151f9feaa7337d0637
028 4bb1c2ce1bbe5287106495a3cfe79a9a561e2048935f2d4463cebd7f3c4f4b0c
029 45523a5fb5f1e9f48142cad155679574f4c94f8013d62509b525ccf38aa77f1f
030 f8cf5e238118df08e96adc1b247a016866b9db312d4e3e66bf73653eb4614394
031 6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce
032 adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87
033 f604b900815e06feae28fd0e494ff9abbc3defbc4c68ba43219b1b8c159c2edd
034 e070a1551d9aa8711c9089520a87713842c5a7345aa145e8b660e0cc5f95b2e7
035 29d12ddcc928e0f7d696968ceea496eeb46750b963cf85cc67115c6ca37283bc
""".strip()
PIN = dict(row.split() for row in SHA_KANRIPO.splitlines())

# Independent expected counts from pinned Hán text after removing
# WYG page tags and line breaks. 15 Q11 propositions are not merely
# 10 contiguous substrings in the raw OCR/transcription layout.
EXPECTED = {
    "土王用事後": {"011": 15, "021": 1, "024": 1, "027": 1, "030": 1},
    "土王後": {"005": 2, "010": 1},
    "土王用事": {"001": 1, "010": 2, "011": 15, "021": 1,
             "024": 1, "027": 1, "030": 1, "034": 1},
    "土旺一十八日": {"032": 1},
    # Only literal string checks, NOT proof that no implicit calendar
    # formula could exist under another lexical spelling.
    "土王用事日": {},
    "土王日": {},
}


def goc_chu(raw: bytes) -> str:
    van = raw.decode("utf-8")
    van = re.sub(r"<pb:[^>]+>", "", van)
    return re.sub(r"[\s¶]", "", van)


def tinh_sha(raw: bytes) -> str:
    return hashlib.sha256(raw).hexdigest()


def kiem_nguon(root: Path, q14: Path) -> dict:
    if len(PIN) != 36:
        raise ValueError("Pinned Hán corpus does not contain exactly 36 text files")
    if root.joinpath(".git").exists():
        revision = subprocess.check_output(
            ["git", "-C", str(root), "rev-parse", "HEAD"], text=True
        ).strip()
        if revision != REVISION_HAN:
            raise ValueError(f"Wrong Kanripo revision: {revision}")
    expected_names = {f"KR3g0051_{i}.txt" for i in PIN}
    actual_names = {p.name for p in root.glob("KR3g0051_*.txt")}
    if actual_names != expected_names:
        raise ValueError(f"Missing or extra Hán corpus files: {actual_names ^ expected_names}")
    text_by_file = {}
    for id_volume, sha in PIN.items():
        raw = root.joinpath(f"KR3g0051_{id_volume}.txt").read_bytes()
        if tinh_sha(raw) != sha:
            raise ValueError(f"Wrong exact Hán source SHA: KR3g0051_{id_volume}.txt")
        text_by_file[id_volume] = goc_chu(raw)
    raw_q14 = q14.read_bytes()
    if tinh_sha(raw_q14) != SHA_Q14:
        raise ValueError("Wrong pinned Q14 Wikisource revision RAW checksum")
    if any(word in raw_q14.decode("utf-8") for word in ("土王", "土旺", "用事後")):
        raise ValueError("Q14 source is no longer free of the original phrases")
    for pattern, expected in EXPECTED.items():
        actual = {id_volume: txt.count(pattern) for id_volume, txt in text_by_file.items()
                  if txt.count(pattern)}
        if actual != expected:
            raise ValueError(f"Text mismatch for {pattern}: got {actual}; expected {expected}")
    if "土王後之己午日" not in text_by_file["010"]:
        raise ValueError("Do not normalize Hán Q10 己午 to 巳午")
    if "土王用事後忌修造動土己午日添母倉" not in text_by_file["027"]:
        raise ValueError("Do not normalize Hán Q28 己午 to 巳午")
    if "如遇土王後則以巳午為之" not in text_by_file["005"]:
        raise ValueError("Do not normalize Hán Q5 巳午 to 己午")
    if "餘十八日為土王用事" not in text_by_file["001"]:
        raise ValueError("Q1 WYG_001-29b source phrase is missing")
    if "木山春旺除土旺一十八日之外" not in text_by_file["032"]:
        raise ValueError("Q33 WYG_032-18a separate 18-day use was changed")
    if "猶土王用事忌動土之義" not in text_by_file["034"]:
        raise ValueError("Q35 WYG_034-49a analogy was changed")
    return {
        "source": "欽定協紀辨方書",
        "kanripo_revision": REVISION_HAN,
        "pinned_text_files": len(PIN),
        "q14_raw_sha256": SHA_Q14,
        "text_occurrences": EXPECTED,
        "source_day_oracle_cho_hau": "CHUA_DU_CHUNG_CU",
        "permission_to_label_q11_day": False,
        "remarks": "Corpus lexical coverage is not a dated original-day witness.",
    }


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: a1-q11-after-earth-corpus-audit.py <kanripo-repo> <q14-pinned-raw>",
              file=sys.stderr)
        return 2
    try:
        result = kiem_nguon(Path(sys.argv[1]), Path(sys.argv[2]))
    except (ValueError, OSError, subprocess.CalledProcessError) as ex:
        print("SOURCE_AUDIT_FAIL:", ex, file=sys.stderr)
        return 1
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
