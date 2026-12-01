import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { congNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { Mua } from '../calendar/domain/season';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';
import {
  NGUON_MAU_THUONG_Q5,
  kiemTraNguonMauThuongQ5,
  xetRanhSauThoVuongNguonQ5,
} from './q5-mau-thuong-after-earth-source';

const history = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'));
const han = history.toString('utf8');
const q10 = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
).toString('utf8');

describe('D2.2/D4 Q5 母倉 — original "after earth reign" source, not legacy DURING flag', () => {
  const earth = new TinhThoVuongService(new TinhTietKhiService());

  it('source archive is exactly revision-pinned Q5 and has both original clauses at WYG_005-26b', () => {
    const actual = createHash('sha256').update(history).digest('hex');
    expect(actual).toBe('93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4');
    expect(HAN_CORPUS_MANIFEST.find((row) => row.quyen === 5)).toMatchObject({
      tep: 'KR3g0051_005.txt',
      sha256: actual,
    });
    expect(han).toContain('<pb:KR3g0051_WYG_005-26b>¶');
    expect(han).toContain('如遇土王¶\n後則以巳午為之');
    expect(han).toContain('春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午');
    expect(NGUON_MAU_THUONG_Q5.banViet).toEqual({
      tap: 1,
      quyen: 5,
      trangIn: [415, 416],
      trangPdf: [422, 423],
      cauGoc: 'Sau Thổ vượng là Tị Ngọ',
    });
    // Q10 WYG_010-11a has a DIFFERENT transcription glyph 己午.
    // Preserve the discrepancy; do not auto-normalize it into Q5 巳午.
    expect(q10).toContain('土王後之己午日');
    expect(q10).not.toContain('土王後之巳午日');
    expect(kiemTraNguonMauThuongQ5()).toEqual([]);
  });

  it('four seasonal lookup sets and TI/NGO from original wording, NEVER a completed date verdict', () => {
    expect(NGUON_MAU_THUONG_Q5.chiTheoMua).toEqual({
      [Mua.XUAN]: [DiaChi.HOI, DiaChi.TY],
      [Mua.HA]: [DiaChi.DAN, DiaChi.MAO],
      [Mua.THU]: [DiaChi.THIN, DiaChi.TUAT, DiaChi.SUU, DiaChi.MUI],
      [Mua.DONG]: [DiaChi.THAN, DiaChi.DAU],
    });
    expect(NGUON_MAU_THUONG_Q5.chiSauThoVuong).toEqual([DiaChi.TI, DiaChi.NGO]);
    expect(NGUON_MAU_THUONG_Q5.duocPhepGhiNhanNhanToQ11).toBe(false);
    expect(NGUON_MAU_THUONG_Q5.duocPhepKetLuanNgay).toBe(false);
    expect(NGUON_MAU_THUONG_Q5.mucQ11DangChan).toEqual([
      'Q11:SECTION_53',
      'Q11:SECTION_68',
      'Q11:SECTION_69',
      'Q11:SECTION_70',
    ]);
  });

  it('four 2026 Q1 civil-date intervals: before/start/after-start/last/Lap remain distinct from the Q5 "after" predicate', () => {
    const expected = [
      ['2026-01-17', '2026-02-04'],
      ['2026-04-17', '2026-05-05'],
      ['2026-07-20', '2026-08-07'],
      ['2026-10-20', '2026-11-07'],
    ] as const;
    expect(
      earth.tinhCacKhoangThoVuong(2026, 'Asia/Ho_Chi_Minh').map((r) => [r.tuNgay, r.denTruocNgay]),
    ).toEqual(expected.map((x) => [...x]));
    for (const [start, end] of expected) {
      expect(soSanhNgayDanSu(end, start)).toBe(18);
      const rows = [
        [congNgayDanSu(start, -1), 'NGOAI_18_NGAY_THO_VUONG', false, false],
        [start, 'NGAY_DAU_18_NGAY', true, false],
        [congNgayDanSu(start, 1), 'SAU_NGAY_DAU_TRUOC_LAP', true, true],
        [congNgayDanSu(end, -1), 'SAU_NGAY_DAU_TRUOC_LAP', true, true],
        [end, 'NGAY_LAP', false, false],
      ] as const;
      for (const [day, region, during, afterStart] of rows) {
        const result = xetRanhSauThoVuongNguonQ5(day, 'Asia/Ho_Chi_Minh', earth);
        expect(result.vungRanh).toBe(region);
        expect(result.dangThoVuongQ1).toBe(during);
        expect(result.daQuaNgayBatDau).toBe(afterStart);
        expect(result.ketQuaMenhDeMauThuong).toBe('CHUA_DU_CHUNG_CU');
        expect(result.duocPhepGhiNhanNhanToQ11).toBe(false);
        expect(result.duocPhepKetLuanNgay).toBe(false);
      }
    }
  });

  it('at 2026 Lập Xuân boundary IANA timezone changes calendar date, not the scope of the source claim', () => {
    const cases = [
      { zone: 'Asia/Ho_Chi_Minh', start: '2026-01-17', lap: '2026-02-04' },
      { zone: 'Asia/Shanghai', start: '2026-01-17', lap: '2026-02-04' },
      { zone: 'UTC', start: '2026-01-16', lap: '2026-02-03' },
      { zone: 'America/Los_Angeles', start: '2026-01-16', lap: '2026-02-03' },
    ] as const;
    for (const c of cases) {
      const atStart = xetRanhSauThoVuongNguonQ5(c.start, c.zone, earth);
      expect(atStart).toMatchObject({
        ngayBatDau: c.start,
        ngayLap: c.lap,
        vungRanh: 'NGAY_DAU_18_NGAY',
        dangThoVuongQ1: true,
        ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
      });
      const atNext = xetRanhSauThoVuongNguonQ5(congNgayDanSu(c.start, 1), c.zone, earth);
      expect(atNext).toMatchObject({
        vungRanh: 'SAU_NGAY_DAU_TRUOC_LAP',
        dangThoVuongQ1: true,
        daQuaNgayBatDau: true,
        ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
      });
      const atLap = xetRanhSauThoVuongNguonQ5(c.lap, c.zone, earth);
      expect(atLap).toMatchObject({
        vungRanh: 'NGAY_LAP',
        dangThoVuongQ1: false,
        ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
      });
    }
  });

  it('a legacy DURING factor can be produced independently, but cannot be promoted to a source Yi for Q11', () => {
    const service = new TinhYeuToNgayService();
    const factors = service.tinh({
      chiThang: DiaChi.THIN,
      canNgay: ThienCan.GIAP,
      chiNgay: DiaChi.TI,
      dangThoVuong: true,
    });
    expect(factors.some((x) => x.ma === MaYeuTo.MAU_THUONG)).toBe(true);
    const source = xetRanhSauThoVuongNguonQ5('2026-04-17', 'Asia/Ho_Chi_Minh', earth);
    expect(source.dangThoVuongQ1).toBe(true);
    expect(source.daQuaNgayBatDau).toBe(false);
    expect(source.duocPhepGhiNhanNhanToQ11).toBe(false);
  });

  it('fails closed for altered Hán/Viet wording, pages, seasonal set, source policy or a fake release of the Q11 blocker', () => {
    const q5 = NGUON_MAU_THUONG_Q5;
    const cases: readonly unknown[] = [
      { ...q5, banViet: { ...q5.banViet, cauGoc: 'Trong Thổ vượng là Tị Ngọ' } },
      { ...q5, banViet: { ...q5.banViet, trangIn: [416, 417] } },
      { ...q5, banHan: { ...q5.banHan, cauGoc: '如遇土王時則以巳午為之' } },
      { ...q5, banHan: { ...q5.banHan, sha256: 'FAKE' } },
      { ...q5, chiTheoMua: { ...q5.chiTheoMua, [Mua.XUAN]: [DiaChi.TI, DiaChi.NGO] } },
      { ...q5, chiSauThoVuong: [DiaChi.HOI, DiaChi.TY] },
      { ...q5, mucQ11DangChan: q5.mucQ11DangChan.slice(1) },
      { ...q5, duocPhepGhiNhanNhanToQ11: true },
      { ...q5, duocPhepKetLuanNgay: true },
      { ...q5, trangThai: 'FULL_ORACLE_Q5' },
    ];
    for (const corrupted of cases) {
      expect(kiemTraNguonMauThuongQ5(corrupted as typeof q5)).not.toEqual([]);
    }
  });
});
