import { BadRequestException } from '@nestjs/common';
import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { SachHiepKyController } from './book-public.controller';

const controller = new SachHiepKyController();

describe('D1.5 Q33 source-intake: new building vs rear/front repair without day divination', () => {
  it('new construction only reads the single original 開山立向 clause', () => {
    const result = controller.phanLoaiChungCuTuTaoQ33({ loai: 'LAM_MOI' });
    expect(result).toMatchObject({
      quyen: 33,
      phamVi: 'CHI_PHAN_LOAI_MENH_DE_TU_TAO_KHONG_CHON_NGAY',
      tinhHuongNguon: 'KHAI_SON_LAP_HUONG_MOI',
      maMenhDePhaiDoc: ['Q33:KHAI_SON_LAP_HUONG:MOI'],
      soMenhDePhaiDoc: 1,
      thieuNguCanh: [],
      canBoSungNguonQ2Q3Q8Q10: true,
      duocPhepKetLuanNgay: false,
    });
    expect(result.menhDeNguonPhaiDoc).toHaveLength(1);
    expect(result.menhDeNguonPhaiDoc[0]).toMatchObject({
      trangViet: 742,
      trangPdfViet: 745,
      trangHan: 'WYG_032-39b',
      duocPhepKetLuanNgay: false,
    });
    expect(JSON.stringify(result)).not.toContain('ngayTot');
    expect(JSON.stringify(result)).not.toContain('namSinh');
  });

  it('rear repair returns the exact 修山 original sources, without any source from 立向', () => {
    const result = controller.phanLoaiChungCuTuTaoQ33({
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_SAU',
    });
    expect(result.tinhHuongNguon).toBe('TU_SON_NHA_CU_PHIA_SAU');
    expect(result.maMenhDePhaiDoc).toEqual([
      'Q33:TU_SON:SAU_NHA_CU',
      'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
      'Q33:TU_SON:TAM_SAT_O_HUONG',
    ]);
    expect(result.soMenhDePhaiDoc).toBe(3);
    expect(result.menhDeNguonPhaiDoc.every((x) => x.duocPhepKetLuanNgay === false)).toBe(true);
    expect(result.canBoSungNguonQ2Q3Q8Q10).toBe(true);
  });

  it('front repair returns 修向 original sources, not the rear-only hazard', () => {
    const result = controller.phanLoaiChungCuTuTaoQ33({
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_TRUOC',
      nhaHaiPhia: false,
    });
    expect(result.tinhHuongNguon).toBe('TU_HUONG_NHA_CU_PHIA_TRUOC');
    expect(result.maMenhDePhaiDoc).toEqual([
      'Q33:TU_HUONG:TRUOC_NHA_CU',
      'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
      'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
    ]);
    expect(result.soMenhDePhaiDoc).toBe(3);
    expect(result.thieuNguCanh).toEqual([]);
  });

  it('houses both before and behind require 中宮 clause independently of rear/front', () => {
    for (const viTriTuSua of ['PHIA_SAU', 'PHIA_TRUOC'] as const) {
      const result = controller.phanLoaiChungCuTuTaoQ33({
        loai: 'SUA_NHA_DANG_O',
        viTriTuSua,
        nhaHaiPhia: true,
      });
      expect(result.soMenhDePhaiDoc).toBe(4);
      expect(result.maMenhDePhaiDoc).toContain('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
      const core = result.menhDeNguonPhaiDoc.find(
        (item) => item.id === 'Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU',
      );
      expect(core).toMatchObject({
        scope: 'TRUNG_CUNG',
        trangViet: 742,
        trangPdfViet: 745,
        trangHan: 'WYG_032-40a',
        duocPhepKetLuanNgay: false,
      });
    }
  });

  it('missing repair placement is reported as missing CONTEXT rather than an empty safe-day result', () => {
    for (const input of [
      { loai: 'SUA_NHA_DANG_O' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'KHAC', nhaHaiPhia: true },
    ]) {
      const result = controller.phanLoaiChungCuTuTaoQ33(input);
      expect(result).toMatchObject({
        quyen: 33,
        tinhHuongNguon: 'CHUA_KHOA_PHAM_VI_THUC_TE',
        soMenhDePhaiDoc: 0,
        maMenhDePhaiDoc: [],
        thieuNguCanh: ['viTriTuSua'],
        duocPhepKetLuanNgay: false,
      });
      expect(result.menhDeNguonPhaiDoc).toEqual([]);
    }
  });

  it('malformed body, DOB, direction angle and date input are all rejected without echoing personal fields', () => {
    const invalid: unknown[] = [
      null,
      undefined,
      [],
      {},
      false,
      'LAM_MOI',
      { loai: 'NAM_SINH_CHON_NGAY' },
      { loai: 'LAM_MOI', viTriTuSua: 'PHIA_SAU' },
      { loai: 'LAM_MOI', nhaHaiPhia: false },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'HUONG_DONG' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', nhaHaiPhia: 'true' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', ngayDanSu: '2026-12-15' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', namSinh: 1987 },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_TRUOC', doHuong: 150 },
    ];
    for (const input of invalid) {
      try {
        controller.phanLoaiChungCuTuTaoQ33(input);
        throw new Error('Invalid input accepted: ' + JSON.stringify(input));
      } catch (error) {
        expect(error).toBeInstanceOf(BadRequestException);
        expect((error as BadRequestException).getStatus()).toBe(400);
        expect((error as Error).message).not.toContain('1987');
        expect((error as Error).message).not.toContain('2026-12-15');
      }
    }
  });
});

describe('D1.5 actual HTTP POST /book/volumes/33/construction-source-scope', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('HTTP POST returns source text and exact context, never an auspicious civil-day verdict', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const url = await app.getUrl();
    const response = await fetch(url + '/book/volumes/33/construction-source-scope', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        loai: 'SUA_NHA_DANG_O',
        viTriTuSua: 'PHIA_SAU',
        nhaHaiPhia: true,
      }),
    });
    expect(response.status).toBe(200);
    const result = (await response.json()) as ReturnType<typeof controller.phanLoaiChungCuTuTaoQ33>;
    expect(result.tinhHuongNguon).toBe('TU_SON_NHA_CU_PHIA_SAU');
    expect(result.soMenhDePhaiDoc).toBe(4);
    expect(result.maMenhDePhaiDoc).toContain('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
    expect(result.menhDeNguonPhaiDoc[0]?.trichHan).toContain('住屋欲扵屋後修造');
    expect(result.duocPhepKetLuanNgay).toBe(false);
    expect(result.canBoSungNguonQ2Q3Q8Q10).toBe(true);
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('ngayXau');
    expect(result).not.toHaveProperty('namSinh');
    const normalBook = await fetch(url + '/book/volumes/33/source-evidence');
    expect(normalBook.status).toBe(200);
  }, 30000);

  it('HTTP POST refuses personal birth year, date, unsafe extra keys and GET does not accept repair input', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const url = await app.getUrl();
    const request = async (payload: object) =>
      fetch(url + '/book/volumes/33/construction-source-scope', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
    for (const invalid of [
      { loai: 'LAM_MOI', namSinh: 1990 },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_TRUOC', ngayDanSu: '2026-11-30' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', doHuong: 270 },
    ]) {
      const response = await request(invalid);
      expect(response.status).toBe(400);
      const body = JSON.stringify(await response.json());
      expect(body).not.toContain('1990');
      expect(body).not.toContain('2026-11-30');
      expect(body).not.toContain('270');
    }
    const get = await fetch(url + '/book/volumes/33/construction-source-scope');
    expect(get.status).toBe(404);
  }, 30000);
});
