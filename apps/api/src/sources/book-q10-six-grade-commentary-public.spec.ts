import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import {
  LOI_DAN_SAU_DANG_Q10_HAN,
  lapChungCuSauDangNguonQ10,
} from '../evaluation/q10-six-grade-original-balance-source';
import { SachHiepKyController } from './book-public.controller';

const controller = new SachHiepKyController();

describe('D8 public Q10 original SIX-GRADE commentary and TWO scoped 專忌 examples: source only', () => {
  it('pins the exact Hán Q10 archive byte SHA and original folios for six grades and both scoped examples', () => {
    const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(raw).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = raw.toString('utf8');
    for (const folio of ['27a', '33b', '34a', '37b']) {
      expect(han).toContain('<pb:KR3g0051_WYG_010-' + folio + '>');
    }
    const withoutPageMarks = han.replace(/<pb:[^>]+>/g, '').replace(/[\s¶\u3000]/g, '');
    const original = controller.loiDanSauDangQ10();
    expect(original.nguyenVanHan).toBe(LOI_DAN_SAU_DANG_Q10_HAN);
    expect(withoutPageMarks).toContain(original.nguyenVanHan);
    for (const example of original.chungCu.haiViDuChuyenKyTheoViec) {
      expect(withoutPageMarks).toContain(example.cauHanNguyenVan);
    }
  });

  it('source API is EXACTLY six original grades + two separately scoped examples, NEVER a day tier or book verdict', () => {
    const result = controller.loiDanSauDangQ10();
    const direct = lapChungCuSauDangNguonQ10();
    expect(result).toEqual({
      quyen: 10,
      maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a',
      trangHan: ['WYG_010-33b', 'WYG_010-34a'],
      nguyenVanHan: LOI_DAN_SAU_DANG_Q10_HAN,
      chungCu: direct,
      phamVi: 'NGUYEN_VAN_HAN_SAU_DANG_CHUA_DU_ORACLE_NGAY',
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
    expect(result.chungCu.cauNguonNghiepVu).toHaveLength(6);
    expect(result.chungCu.haiViDuChuyenKyTheoViec).toHaveLength(2);
    expect(
      result.chungCu.haiViDuChuyenKyTheoViec.map((row) => [
        row.chuHanYeuTo,
        row.cacViecHan.length,
        row.duocPhepGhiKy,
      ]),
    ).toEqual([
      ['土府', 15, false],
      ['血支', 1, false],
    ]);
    expect(
      result.chungCu.cauNguonNghiepVu.every((r) => !r.duocPhepGanDangChoNgay && !r.duocPhepPhoChu),
    ).toBe(true);
    expect(result.chungCu.chuaKhoaToanBoChuyenKyTheoViec).toBe(true);
    expect(result.chungCu.ketQuaPhanDangTrongNgay).toBe(
      'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG',
    );
    for (const key of ['ngayDanSu', 'ngayTot', 'diem', 'gioTot', 'tuyenNgay', 'ngaySinh']) {
      expect(result).not.toHaveProperty(key);
      expect(result.chungCu).not.toHaveProperty(key);
    }
  });

  it('no SSR or dates: source excerpt leaves 31 post-balancing PC clauses entirely separate', () => {
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_01').maKhoan).toBe('Q10:PHO_CHU_01');
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_23').chiTietSaiKhac?.ma).toBe(
      'Q10_PHO_CHU_PC23_VIET_OMISSION',
    );
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_30').chiTietSaiKhac?.ma).toBe(
      'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
    );
    expect(controller.loiDanSauDangQ10().chungCu.duocKetLuanNgay).toBe(false);
  });
});

describe('HTTP GET /book/volumes/10/six-grade-commentary: NO input/date or rule API', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });

  it('real Nest HTTP returns exact read-only source, does not expose /knowledge, keeps old Q10 source GET separate', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const response = await fetch(base + '/book/volumes/10/six-grade-commentary');
    expect(response.status).toBe(200);
    const json = (await response.json()) as ReturnType<typeof controller.loiDanSauDangQ10>;
    expect(json).toEqual(controller.loiDanSauDangQ10());
    expect(json.duocKetLuanNgay).toBe(false);
    expect(json.chungCu.ketQuaPhanDangTrongNgay).toBe('CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG');
    const old = await fetch(base + '/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_23');
    expect(old.status).toBe(200);
    expect(
      ((await old.json()) as ReturnType<typeof controller.nguyenVanHanQ10>).chiTietSaiKhac?.ma,
    ).toBe('Q10_PHO_CHU_PC23_VIET_OMISSION');
  });
});
