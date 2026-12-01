import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { taoPhienBanKhoNguonHiepKy } from './hiep-ky-source-build-revision';
import {
  BON_NGUYET_BIEU_HAU_THO_VUONG,
  kiemTraBonNguyetBieuHauThoVuong,
} from './hiep-ky-q20-q31-after-earth-month-headings';

const CHUNG_CU_DOC_DOC_LAP = [
  {
    quyen: 22,
    thang: 3,
    vietIn: 367,
    vietPdf: 368,
    tep: 'KR3g0051_021.txt',
    sha: 'c6811132942bd838528140f73d9f70722216141702e54b11ee248daab3851f31',
    folio: 'WYG_021-2b',
    chuMauHan: '巳午',
    coMauViet: true,
  },
  {
    quyen: 25,
    thang: 6,
    vietIn: 451,
    vietPdf: 453,
    tep: 'KR3g0051_024.txt',
    sha: '96b95ad5b6711753a1e54d1acff7605cba63409333bbf84980da3b84642a7bfe',
    folio: 'WYG_024-2b',
    chuMauHan: '巳午',
    coMauViet: true,
  },
  {
    quyen: 28,
    thang: 9,
    vietIn: 535,
    vietPdf: 538,
    tep: 'KR3g0051_027.txt',
    sha: 'fe897ecabf590ea4717ab419a07fe46df590b729110df4151f9feaa7337d0637',
    folio: 'WYG_027-2a',
    chuMauHan: '己午',
    coMauViet: false,
  },
  {
    quyen: 31,
    thang: 12,
    vietIn: 622,
    vietPdf: 625,
    tep: 'KR3g0051_030.txt',
    sha: 'f8cf5e238118df08e96adc1b247a016866b9db312d4e3e66bf73653eb4614394',
    folio: 'WYG_030-2b',
    chuMauHan: '巳午',
    coMauViet: false,
  },
] as const;

describe('Q20–31 four original monthly headers: 土王用事後 and 母倉 source discrepancy', () => {
  it('a single versioned source registry preserves all four source headers, two omissions and ZERO date oracles', () => {
    const revision = taoPhienBanKhoNguonHiepKy();
    expect(revision.soTieuDeNguyetBieuSauThoVuongCoNguon).toBe(4);
    expect(revision.soTieuDeNguyetBieuChuaDongNhatMauThuong).toBe(2);
    expect(revision.soOracleRanhNgaySauThoVuongQ20Q31).toBe(0);
    expect(revision.soOracleNgayMauThuongQ5).toBe(0);
    expect(revision.duocPhepKetLuanNgay).toBe(false);
    expect(revision.fingerprintSha256).toMatch(/^[a-f0-9]{64}$/);
  });
  it('four Hán book archives are BYTE-EXACT pin and their original paragraph belongs to the correct folio', () => {
    for (const row of CHUNG_CU_DOC_DOC_LAP) {
      const archive = readFileSync(resolve(process.cwd(), 'src/sources/source-archive', row.tep));
      const sha = createHash('sha256').update(archive).digest('hex');
      expect(sha).toBe(row.sha);
      expect(HAN_CORPUS_MANIFEST.find((x) => x.quyen === row.quyen)).toMatchObject({
        tep: row.tep,
        sha256: row.sha,
      });
      const lines = archive.toString('utf8').split(/\r?\n/);
      const lineIndex = lines.findIndex((x) => x.includes('土王用事後忌修造動土'));
      expect(lineIndex).toBeGreaterThan(0);
      const original = lines[lineIndex]!;
      expect(original).toContain('土王用事後忌修造動土' + row.chuMauHan + '日添母倉');
      const folio = lines
        .slice(0, lineIndex)
        .reverse()
        .find((x) => x.startsWith('<pb:'));
      expect(folio).toBe('<pb:KR3g0051_' + row.folio + '>¶');
    }
  });

  it('exact Vietnamese Tập II header pages preserve the two omissions and Q28 己/巳 ambiguity', () => {
    expect(BON_NGUYET_BIEU_HAU_THO_VUONG).toHaveLength(4);
    expect(kiemTraBonNguyetBieuHauThoVuong()).toEqual([]);
    for (const [index, row] of CHUNG_CU_DOC_DOC_LAP.entries()) {
      const actual = BON_NGUYET_BIEU_HAU_THO_VUONG[index]!;
      expect(actual).toMatchObject({
        quyen: row.quyen,
        thangTiet: row.thang,
        trangVietIn: row.vietIn,
        trangVietPdf: row.vietPdf,
        banHan: {
          tep: row.tep,
          folio: row.folio,
          chuGoc: '土王用事後忌修造動土' + row.chuMauHan + '日添母倉',
        },
        tinhTrangChuHanMauThuong: row.chuMauHan,
      });
      expect(actual.banViet.chuThemMauThuong !== null).toBe(row.coMauViet);
      expect(actual.banViet.chuKy).toContain('Sau Thổ vượng dụng sự:');
      expect(actual.duocXacNhanRanhSauThoVuong).toBe(false);
      expect(actual.duocXacNhanMauThuongTheoNgay).toBe(false);
      expect(actual.duocKetLuanNgay).toBe(false);
    }
    expect(BON_NGUYET_BIEU_HAU_THO_VUONG[2]!.saiKhac).toBe(
      'HAN_GHI_己午_VIET_LUOC_CAU_THEM_MAU_THUONG',
    );
    expect(BON_NGUYET_BIEU_HAU_THO_VUONG[3]!.saiKhac).toBe('VIET_LUOC_CAU_THEM_MAU_THUONG');
  });

  it('source admission refuses a forged after-Earth day oracle, a fabricated Vietnamese clause or a repaired Hán glyph', () => {
    const rows = BON_NGUYET_BIEU_HAU_THO_VUONG;
    const corrupted = [
      rows.map((r, i) => (i === 0 ? { ...r, duocXacNhanRanhSauThoVuong: true } : r)),
      rows.map((r, i) => (i === 1 ? { ...r, duocXacNhanMauThuongTheoNgay: true } : r)),
      rows.map((r, i) =>
        i === 2 ? { ...r, banHan: { ...r.banHan, chuGoc: '土王用事後忌修造動土巳午日添母倉' } } : r,
      ),
      rows.map((r, i) =>
        i === 2
          ? { ...r, banViet: { ...r.banViet, chuThemMauThuong: 'Ngày Tị Ngọ thêm Mẫu thương' } }
          : r,
      ),
      rows.map((r, i) => (i === 3 ? { ...r, duocKetLuanNgay: true } : r)),
      rows.map((r, i) =>
        i === 0
          ? { ...r, banViet: { ...r.banViet, chuKy: 'Sau Thổ vượng dụng sự: mọi việc đều kỵ' } }
          : r,
      ),
      rows.slice(0, 3),
    ];
    for (const forged of corrupted) {
      expect(
        kiemTraBonNguyetBieuHauThoVuong(forged as unknown as typeof BON_NGUYET_BIEU_HAU_THO_VUONG),
      ).not.toEqual([]);
    }
  });
});
