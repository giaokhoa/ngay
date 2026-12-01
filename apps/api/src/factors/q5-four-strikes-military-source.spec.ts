import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { LoaiNguon } from '../sources/source-reference';
import {
  doiChieuTuKichNguonQ5,
  kiemTraBangGocTuKichQ5,
  NGUON_TU_KICH_Q5,
} from './q5-four-strikes-military-source';

// Independent oracle transcribed from Vietnamese I pp430–431 / PDF437–438
// and Hán Q5 WYG_005-38b..39a; NOT imported from the runtime source table.
const seasonToJi: Readonly<Record<DiaChi, DiaChi>> = {
  [DiaChi.DAN]: DiaChi.TUAT,
  [DiaChi.MAO]: DiaChi.TUAT,
  [DiaChi.THIN]: DiaChi.TUAT,
  [DiaChi.TI]: DiaChi.SUU,
  [DiaChi.NGO]: DiaChi.SUU,
  [DiaChi.MUI]: DiaChi.SUU,
  [DiaChi.THAN]: DiaChi.THIN,
  [DiaChi.DAU]: DiaChi.THIN,
  [DiaChi.TUAT]: DiaChi.THIN,
  [DiaChi.HOI]: DiaChi.MUI,
  [DiaChi.TY]: DiaChi.MUI,
  [DiaChi.SUU]: DiaChi.MUI,
};

describe('D4 Q5 original 四擊 source-day witness: Xuân Tuất/Hạ Sửu/Thu Thìn/Đông Mùi', () => {
  it('locks ORIGINAL Hán archive bytes plus a literal Hán clause, not just production constants', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_005.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    );
    const text = bytes.toString('utf8');
    const from = text.indexOf('通書曰四擊者');
    const to = text.indexOf('○考原', from);
    expect(from).toBeGreaterThan(0);
    expect(to).toBeGreaterThan(from);
    // The scanned Hán line can interrupt characters with ¶, so verify
    // the ORIGINAL prefix before interpreting the following 考原 discussion.
    const normalized = text.slice(from, to + 100).replace(/[¶\u3000\s]/g, '');
    expect(normalized.startsWith('通書曰四擊者春戌夏丑秋辰冬未其日忌軍事○考原')).toBe(true);
    const marker = text.lastIndexOf('<pb:KR3g0051_WYG_', from);
    expect(text.slice(marker, from)).toContain('WYG_005-38b');
    expect(NGUON_TU_KICH_Q5.trangIn).toEqual([430, 431]);
    expect(NGUON_TU_KICH_Q5.trangPdf).toEqual([437, 438]);
    expect(NGUON_TU_KICH_Q5.mucQ11).toEqual(['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22']);
    expect(() => kiemTraBangGocTuKichQ5()).not.toThrow();
  });

  it('12 monthly branch contexts ×60 Can-Chi day branches = 720 independent source checks, no score or annotation', () => {
    let positives = 0,
      negatives = 0;
    for (const month of DIA_CHI_THEO_THU_TU)
      for (let i = 0; i < 60; i++) {
        const branch = DIA_CHI_THEO_THU_TU[i % 12]!;
        const proof = doiChieuTuKichNguonQ5(month, branch, false);
        const matching = seasonToJi[month] === branch;
        expect(proof.ketQuaDieuKien).toBe(matching ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');
        expect(proof.chiTuKich).toBe(seasonToJi[month]);
        expect(proof.thamChieu.map((ref) => ref.loaiNguon)).toEqual([
          LoaiNguon.BAN_VIET,
          LoaiNguon.HAN_BAN,
        ]);
        expect(proof.duocKetLuanNgay).toBe(false);
        if (matching) positives++;
        else negatives++;
      }
    expect([positives, negatives]).toEqual([60, 660]);
  });

  it('rejects source-tamper instead of silently accepting a hand-edited Q5 seasonal registry', () => {
    const source = NGUON_TU_KICH_Q5;
    const changes: object[] = [
      { ...source, hanSha256: 'forged' },
      { ...source, chuNguon: '通書曰四擊者春戌夏丑秋辰冬未其日宜軍事' },
      { ...source, trangIn: [430, 432] },
      { ...source, trangPdf: [436, 438] },
      { ...source, hanFolio: ['38b', '39b'] },
      { ...source, mucQ11: ['Q11:SECTION_20', 'Q11:SECTION_22'] },
      { ...source, duocKetLuanNgay: true },
    ];
    for (const forged of changes) {
      expect(() => kiemTraBangGocTuKichQ5(forged as typeof source)).toThrow('Q5 四擊');
    }
  });

  it('Jie/absent calendar inputs remain UNKNOWN, never false or fully confirmed', () => {
    for (const month of DIA_CHI_THEO_THU_TU)
      for (const day of DIA_CHI_THEO_THU_TU) {
        for (const condition of [true, undefined]) {
          const p = doiChieuTuKichNguonQ5(month, day, condition);
          expect(p.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
          expect(p.chiTuKich).toBeNull();
          expect(p.duocKetLuanNgay).toBe(false);
        }
      }
    expect(doiChieuTuKichNguonQ5(undefined, DiaChi.TUAT, false).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
    expect(doiChieuTuKichNguonQ5(DiaChi.DAN, undefined, false).ketQuaDieuKien).toBe(
      'CHUA_DU_CHUNG_CU',
    );
  });
});
