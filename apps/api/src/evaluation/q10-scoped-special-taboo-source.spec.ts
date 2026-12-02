import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapChungCuSauDangNguonQ10 } from './q10-six-grade-original-balance-source';
import { layHaiViDuChuyenKyTheoViecQ10 } from './q10-scoped-special-taboo-source';

const calendar = new TinhLichService(
  new TinhTietKhiService(),
  new TinhThoVuongService(new TinhTietKhiService()),
);
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (value: string) =>
  lapBoChungCuNguonQ10Q11TheoNgay(value, zone, calendar, factors, rules);

// Hand transcribed independently from exact original WYG_010-27a, with
// 15 separate Hán action lexemes. No Q11 mapping/implicit Ji is inferred.
const thoPhu15 = [
  '營建宮室',
  '修宮室',
  '繕城郭',
  '築隄防',
  '興造動土',
  '修倉庫',
  '修置產室',
  '開渠穿井',
  '安碓磑',
  '補垣',
  '修飾垣墻',
  '平治道塗',
  '破屋壞垣',
  '栽種',
  '破土',
] as const;

describe('D4 Q10 專忌 two original Hán activity-scoped examples, NOT all-days Ji', () => {
  it('exact original Q10 Hán byte SHA/folios and original contiguous 15+1 action phrases', () => {
    const raw = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(raw).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const han = raw.toString('utf8');
    for (const folio of ['27a', '37b', '33b', '34a']) {
      expect(han).toContain('<pb:KR3g0051_WYG_010-' + folio + '>');
    }
    const contiguous = han.replace(/<pb:[^>]+>/g, '').replace(/[\s¶\u3000]/g, '');
    expect(contiguous).toContain('又為土府專忌' + thoPhu15.join(''));
    expect(contiguous).toContain('又為血支專忌針刺');
    expect(contiguous).toContain('除建破等日條例簡易及專忌之日無庸分别外餘分為六等');
  });

  it('exact TWO explicitly named original source examples, ordered 15 construction scopes and ONE acupuncture scope', () => {
    const data = layHaiViDuChuyenKyTheoViecQ10();
    expect(data).toHaveLength(2);
    expect(data.map((r) => [r.chuHanYeuTo, r.trangHan])).toEqual([
      ['土府', 'WYG_010-27a'],
      ['血支', 'WYG_010-37b'],
    ]);
    expect(data[0]!.cacViecHan).toEqual(thoPhu15);
    expect(data[1]!.cacViecHan).toEqual(['針刺']);
    expect(data[0]!.cauHanNguyenVan).toBe('又為土府專忌' + thoPhu15.join(''));
    expect(data[1]!.cauHanNguyenVan).toBe('又為血支專忌針刺');
    expect(new Set(thoPhu15).size).toBe(15);
    for (const r of data) {
      expect(r.loai).toBe('VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY');
      expect(r.duocPhepGhiKy).toBe(false);
      expect(r.duocPhepBoQuaCanBang).toBe(false);
      expect(r.duocKetLuanNgay).toBe(false);
      expect(Object.isFrozen(r)).toBe(true);
      expect(Object.isFrozen(r.cacViecHan)).toBe(true);
    }
    expect(lapChungCuSauDangNguonQ10().chuaKhoaToanBoChuyenKyTheoViec).toBe(true);
  });

  it('both original examples stay lexical SOURCE regardless of real day, local Jie, six-grade applicability, or selected work', () => {
    for (const date of ['2026-02-04', '2026-11-29', '2028-02-29']) {
      const b = day(date);
      const pc01 = b.nguonSauKhoanConLaiQ10.pc01;
      const lexicon = pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec;
      expect(lexicon).toEqual(layHaiViDuChuyenKyTheoViecQ10());
      expect(pc01.sauDangLoiDanNguon.chuaKhoaToanBoChuyenKyTheoViec).toBe(true);
      expect(pc01.sauDangLoiDanNguon.chuaKhoaNgoaiLeTheoViec).toBe(true);
      expect(pc01.sauDangLoiDanNguon.duocPhepPhoChu).toBe(false);
      expect(pc01.sauDangLoiDanNguon.duocKetLuanNgay).toBe(false);
      expect(pc01.daKhoaPhepCanCuoi).toBe(false);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    }
  }, 90000);

  it('29 real Q10/Q11 source days retain exactly ONE factor calculation and no work-specific Ji verdict', () => {
    const spy = vi.fn((args: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(args));
    for (let i = 0; i < 29; i++) {
      const date = congNgayDanSu('2026-11-01', i);
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, { tinh: spy }, rules);
      expect(b.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec).toEqual(
        layHaiViDuChuyenKyTheoViecQ10(),
      );
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b.q11.theoMuc).toHaveLength(73);
      expect(b.nguonSauKhoanConLaiQ10.duocKetLuanNgay).toBe(false);
    }
    expect(spy).toHaveBeenCalledTimes(29);
  }, 90000);

  it('same Q10/Q11 original-source integrity gate rejects forged target glyphs, fake completion and fabricated Ji permission', () => {
    const date = '2026-11-29';
    const b = day(date);
    const pair = calendar.tinhCanChiNgay(date);
    const factorSnapshot = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: pair.can,
      chiNgay: pair.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(b, pair, factorSnapshot, calendar)).not.toThrow();
    const mutations: Array<(x: typeof b) => void> = [
      (x) =>
        Object.assign(
          x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec[0]!,
          {
            chuHanYeuTo: '血支',
          },
        ),
      (x) =>
        Object.assign(
          x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec[0]!,
          {
            trangHan: 'WYG_010-37b',
          },
        ),
      (x) =>
        Object.assign(
          x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec[1]!,
          {
            cacViecHan: ['嫁娶'],
          },
        ),
      (x) =>
        Object.assign(
          x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon.haiViDuChuyenKyTheoViec[1]!,
          {
            duocPhepGhiKy: true,
          },
        ),
      (x) =>
        Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
          chuaKhoaToanBoChuyenKyTheoViec: false,
        }),
      (x) =>
        Object.assign(x.nguonSauKhoanConLaiQ10.pc01.sauDangLoiDanNguon, {
          duocKetLuanNgay: true,
        }),
    ];
    for (const mutate of mutations) {
      const fake = structuredClone(b);
      mutate(fake);
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, pair, factorSnapshot, calendar)).toThrow();
    }
  }, 90000);
});
