import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  MENH_DE_TU_PHUONG_Q33,
  kiemTraMenhDeTuPhuongQ33,
  traNhomNguonTuPhuongQ33,
  type MenhDeNguonTuPhuongQ33,
} from './hiep-ky-q33-direction-source';
import { LoaiNguon } from './source-reference';

const original = readFileSync(
  resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_032.txt'),
  'utf8',
);

function exactFolio(folio: string): string {
  const begin = original.split('<pb:KR3g0051_' + folio + '>¶')[1];
  if (!begin) throw new Error('No exact original Hán folio ' + folio);
  return begin.split('<pb:KR3g0051_')[0]!;
}

function mutate(
  index: number,
  patch: Partial<MenhDeNguonTuPhuongQ33>,
): readonly MenhDeNguonTuPhuongQ33[] {
  return MENH_DE_TU_PHUONG_Q33.map((row, i) => (i === index ? { ...row, ...patch } : row));
}

describe('D1.3 Q33 tu phương three classes Vietnamese pp744–746 / pinned Han 論修山', () => {
  it('8 source statements, each quote exists verbatim on its Hán folio, no full-day oracle', () => {
    expect(MENH_DE_TU_PHUONG_Q33).toHaveLength(8);
    expect(kiemTraMenhDeTuPhuongQ33()).toEqual([]);
    expect(MENH_DE_TU_PHUONG_Q33.every((x) => x.duocPhepKetLuanNgay === false)).toBe(true);
    for (const row of MENH_DE_TU_PHUONG_Q33) {
      expect(exactFolio(row.folio)).toContain(row.trichHan);
      expect(row.trangPdfViet).toBe(row.trangInViet + 3);
      expect(row.tieuDeViet).toBe('Bàn về tu sơn phương');
      expect(row.tenHan).toBe('論修山');
      expect(row.nguon[0]).toMatchObject({
        loaiNguon: LoaiNguon.BAN_VIET,
        tap: 2,
        quyen: 33,
        trang: row.trangInViet,
        daXacMinh: true,
      });
      expect(row.nguon[1]).toMatchObject({
        loaiNguon: LoaiNguon.HAN_BAN,
        quyen: 33,
        muc: '論修山',
        daXacMinh: true,
      });
    }
  });

  it('classifies three textual TYPES without evaluating a direction, date or personal birth-year', () => {
    expect(traNhomNguonTuPhuongQ33('KHONG_LOI_KHONG_HUNG')).toMatchObject({
      nhom: 'KHONG_LOI_KHONG_HUNG',
      maMenhDeLienQuan: ['Q33:TU_PHUONG:LOAI_MOT_KHONG_LOI'],
      duocPhepKetLuanNgay: false,
    });
    expect(traNhomNguonTuPhuongQ33('CAT_THAN')).toMatchObject({
      nhom: 'CAT_THAN',
      maMenhDeLienQuan: ['Q33:TU_PHUONG:LOAI_HAI_CAT_THAN', 'Q33:TU_PHUONG:PHU_CAT_KHONG_NEN_KHAC'],
      duocPhepKetLuanNgay: false,
    });
    expect(traNhomNguonTuPhuongQ33('HUNG_SAT')).toMatchObject({
      nhom: 'HUNG_SAT',
      maMenhDeLienQuan: ['Q33:TU_PHUONG:LOAI_BA_HUNG_SAT'],
      duocPhepKetLuanNgay: false,
    });
  });

  it('unknown spatial class never becomes a default auspicious direction', () => {
    expect(traNhomNguonTuPhuongQ33('CHUA_KHAO_SAT')).toEqual({
      nhom: 'CHUA_KHAO_SAT',
      maMenhDeLienQuan: [],
      ketQua: 'CHUA_DU_NGU_CANH_VA_ORACLE_TU_PHUONG',
      duocPhepKetLuanNgay: false,
    });
    for (const invalid of [null, [], {}, 'CAT_THAN_TU_SINH', '', true, 100]) {
      expect(traNhomNguonTuPhuongQ33(invalid)).toEqual({
        loai: 'LOI_CAU_TRUC',
        duocPhepKetLuanNgay: false,
      });
    }
  });

  it('distinguishes hard no-repair source category and treatable category EXCEPT major bans', () => {
    const hard = MENH_DE_TU_PHUONG_Q33[2]!;
    expect(hard.id).toBe('Q33:TU_PHUONG:PHUONG_KHONG_THE_TU_NGUON');
    expect(hard.trichHan).toContain('必不可修');
    expect(hard.tomTatPhanBiet).toContain('Thái tuế kèm sát');
    const soft = MENH_DE_TU_PHUONG_Q33[6]!;
    expect(soft.id).toBe('Q33:TU_PHUONG:LOAI_BA_HUNG_SAT');
    expect(soft.trichHan).toContain('戊巳嵗破');
    expect(soft.tomTatPhanBiet).toContain('loại trừ');
    expect(soft.duocPhepKetLuanNgay).toBe(false);
  });

  it('requires Middle Palace → year → month → day order, never a month before year', () => {
    expect(MENH_DE_TU_PHUONG_Q33[0]?.trichHan).toContain('先定中宫');
    expect(MENH_DE_TU_PHUONG_Q33[1]?.trichHan).toContain('先查此字何年可修次查何月可修');
    expect(MENH_DE_TU_PHUONG_Q33[1]?.trichHan).toContain('然後擇吉日');
    expect(MENH_DE_TU_PHUONG_Q33[1]?.duocPhepKetLuanNgay).toBe(false);
  });

  it('original language says not to use cát supporting versus sát suppression simultaneously', () => {
    const last = MENH_DE_TU_PHUONG_Q33[7]!;
    expect(last.trichHan).toContain('二者不可並行');
    expect(last.tomTatPhanBiet).toContain('hai phép không thể đồng hành');
    expect(last.duocPhepKetLuanNgay).toBe(false);
  });

  it('rejects a fake source quote, a shifted folio/page, wrong context, extra or missing ID', () => {
    const row = MENH_DE_TU_PHUONG_Q33[0]!;
    for (const bad of [
      mutate(0, { duocPhepKetLuanNgay: true as never }),
      mutate(0, { trichHan: '一天一日吉' }),
      mutate(0, { folio: 'WYG_032-41a' }),
      mutate(0, { trangInViet: 745, trangPdfViet: 748 }),
      mutate(0, { nhom: 'CAT_THAN' }),
      mutate(0, { nguyenVan: 'FAKE' } as never),
      mutate(0, { nguon: [row.nguon[0], { ...row.nguon[1], daXacMinh: false }] }),
      mutate(0, { id: MENH_DE_TU_PHUONG_Q33[1]!.id }),
      MENH_DE_TU_PHUONG_Q33.slice(1),
    ]) {
      expect(kiemTraMenhDeTuPhuongQ33(bad).length).toBeGreaterThan(0);
    }
  });

  it('does not claim Q33 directions are date-selected and does not expose pseudo-oracle result', () => {
    const all = MENH_DE_TU_PHUONG_Q33;
    expect(all.every((x) => x.duocPhepKetLuanNgay === false)).toBe(true);
    const result = traNhomNguonTuPhuongQ33('CAT_THAN');
    expect(result.duocPhepKetLuanNgay).toBe(false);
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('ngayXau');
    expect(result).not.toHaveProperty('phuongTot');
  });
});
