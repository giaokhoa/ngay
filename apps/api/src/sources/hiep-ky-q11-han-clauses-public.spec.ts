import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { SachHiepKyController } from './book-public.controller';
import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';

const book = new SachHiepKyController();

describe('D8: ONE Hán original-clauses source endpoint, 73 sections without 73 date evaluators', () => {
  it('all 73 match source registry and return one selected original raw Yi/Ji without verdict', () => {
    for (const section of DANH_MUC_73_DUNG_SU_Q11) {
      const data = book.nguyenVanHanQ11(section.maMucNguon);
      expect(data.quyen).toBe(11);
      expect(data.maMucNguon).toBe(section.maMucNguon);
      expect(data.tieuDeHan).toBe(section.tieuDeHan);
      expect(data.trangHanMoDau).toBe('WYG_011-' + section.trangHanMoDau);
      expect(data.kyHan.startsWith('忌')).toBe(true);
      expect(data.nenHan === null || data.nenHan.startsWith('宜')).toBe(true);
      expect(data.duocPhepPhoChu).toBe(false);
      expect(data.daKhoaCuPhapToanMuc).toBe(false);
      expect(Array.isArray(data.dauHieuNguPhapGoc)).toBe(true);
      const sourceText = data.nenHan ?? '';
      for (const x of data.dauHieuNguPhapGoc) {
        const raw =
          x.phia === 'YI' ? sourceText : x.phia === 'JI' ? data.kyHan : data.ghiChuCuoiQuyenHan;
        expect(raw?.slice(x.viTri, x.viTri + x.chuHanNguon.length)).toBe(x.chuHanNguon);
        expect(x.phamVi).toBe('DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA');
      }
      expect(data.duocKetLuanNgay).toBe(false);
      expect(data.phamVi).toBe('NGUYEN_VAN_HAN_Q11_KHONG_PHAI_ORACLE_Q10_HAY_DICH_VIET_DAY_DU');
      expect(data).not.toHaveProperty('ngayTot');
      expect(data).not.toHaveProperty('ngayDuocChon');
      expect(data).not.toHaveProperty('ngaySinh');
    }
  });

  it('§12 宣政事 source exists in book while code has no crosswalk', () => {
    expect(DANH_MUC_73_DUNG_SU_Q11[11]!.coVerticalHienTai).toBe(false);
    const han = book.nguyenVanHanQ11('Q11:SECTION_12');
    expect(han.nenHan).toContain('又天恩與驛馬天馬建日併者');
    expect(han.kyHan).toContain('忌月破平日收日閉日');
    expect(han.duocKetLuanNgay).toBe(false);
  });

  it('six no-宜 headings have cross-section Q11 note, not fabricated Ji or good-day conclusions', () => {
    const without = [30, 37, 38, 47, 48, 67] as const;
    for (const number of without) {
      const source = book.nguyenVanHanQ11('Q11:SECTION_' + String(number).padStart(2, '0'));
      expect(source.nenHan).toBeNull();
      expect(source.ghiChuCuoiQuyenHan).toContain('無宜日');
      expect(source.ghiChuCuoiQuyenHan).toContain('除所忌之外無日不宜也');
      expect(source.duocKetLuanNgay).toBe(false);
    }
    expect(book.nguyenVanHanQ11('Q11:SECTION_71').ghiChuCuoiQuyenHan).toBeNull();
    expect(book.nguyenVanHanQ11('Q11:SECTION_67').kyHan).toBe('忌招搖咸池八風九坎觸水龍');
  });

  it('invalid section ID cannot silently fall back to an unrelated heading', () => {
    for (const invalid of [undefined, '', 'Q11:SECTION_00', 'Q11:SECTION_74', 'Q10:PHO_CHU_23']) {
      expect(() => book.nguyenVanHanQ11(invalid)).toThrow('Cần mã nguồn Q11');
    }
  });
});

describe('GET /book/volumes/11/original-clauses is ONE source lookup, not an activity/date API', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });
  it('HTTP serves Hán paragraphs for unmapped §12 and cross-note §67, preserving existing catalog endpoints', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const source = await fetch(
      base + '/book/volumes/11/original-clauses?maMucNguon=Q11%3ASECTION_12',
    );
    expect(source.status).toBe(200);
    const han = (await source.json()) as ReturnType<typeof book.nguyenVanHanQ11>;
    expect(han.nenHan).toContain('宜天徳月徳');
    expect(han.duocKetLuanNgay).toBe(false);
    expect(han.duocPhepPhoChu).toBe(false);
    const noYi = await fetch(
      base + '/book/volumes/11/original-clauses?maMucNguon=Q11%3ASECTION_67',
    );
    expect(noYi.status).toBe(200);
    const omission = (await noYi.json()) as ReturnType<typeof book.nguyenVanHanQ11>;
    expect(omission.nenHan).toBeNull();
    expect(omission.ghiChuCuoiQuyenHan).toContain('除所忌之外無日不宜也');
    const invalid = await fetch(base + '/book/volumes/11/original-clauses');
    expect(invalid.status).toBe(400);
    expect((await fetch(base + '/book/volumes/11/sections')).status).toBe(200);
    expect((await fetch(base + '/book/volumes')).status).toBe(200);
  });
});
