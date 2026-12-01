import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { timLyDoChuaDuNguPhapNguonQ11 } from './q11-source-grammar-boundary';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const yeuTo = new TinhYeuToNgayService();
const quyTac = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
// Q5 original Tianen list (Việt Tập I p404–405, Hán WYG_005-18b..19a).
// Independently handwritten oracle; not computed from production factors.
const THIEN_AN_CO_DINH = new Set([
  'GIAP:TY',
  'AT:SUU',
  'BINH:DAN',
  'DINH:MAO',
  'MAU:THIN',
  'KY:MAO',
  'CANH:THIN',
  'TAN:TI',
  'NHAM:NGO',
  'QUY:MUI',
  'KY:DAU',
  'CANH:TUAT',
  'TAN:HOI',
  'NHAM:TY',
  'QUY:SUU',
]);

const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, yeuTo, quyTac);

// Expected clauses are entered from Vietnamese Tập I printed p845/846/847/856
// and pinned Hán WYG_011-7b/8a/9a/19a independently of the compiler arrays.
const expected = [
  {
    ma: 'Q11:SECTION_06',
    han: '頒詔',
    hanPage: '7b',
    vietPage: 845,
    phrase: '又天恩與驛馬天馬建日併者',
    left: ['天恩'],
    right: ['驛馬', '天馬', '建日'],
    offset: 19,
  },
  {
    ma: 'Q11:SECTION_09',
    han: '詔命公卿招賢',
    hanPage: '8a',
    vietPage: 846,
    phrase: '又月恩四相時徳吉期天喜與驛馬天馬併者',
    left: ['月恩', '四相', '時徳', '吉期', '天喜'],
    right: ['驛馬', '天馬'],
    offset: 21,
  },
  {
    ma: 'Q11:SECTION_12',
    han: '宣政事',
    hanPage: '9a',
    vietPage: 847,
    phrase: '又天恩與驛馬天馬建日併者',
    left: ['天恩'],
    right: ['驛馬', '天馬', '建日'],
    offset: 19,
  },
  {
    ma: 'Q11:SECTION_46',
    han: '修倉庫',
    hanPage: '19a',
    vietPage: 856,
    phrase: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
    left: ['收日', '母倉', '六合', '五富', '天倉'],
    right: ['月徳', '四相', '時徳', '開日'],
    offset: 19,
  },
] as const;

describe('D4 一個原書 kernel: 4 source-only compound 又…與…併者 clauses', () => {
  it('khóa từng chữ, trang nguồn, phía YI, offset và hai nhóm Không được xem là những Nên độc lập', () => {
    for (const entry of expected) {
      const book = layNguyenVanHanMucQ11(entry.ma)!;
      const propositions = layCauGhepNguonQ11(entry.ma);
      expect(book).toMatchObject({
        tieuDeHan: entry.han,
        trangHanMoDau: entry.hanPage,
      });
      expect(propositions).toHaveLength(1);
      const clause = propositions[0]!;
      expect(clause).toMatchObject({
        maMucNguon: entry.ma,
        tenHan: entry.han,
        trangViet: entry.vietPage,
        trangHanMoDau: entry.hanPage,
        phiaVanBanHan: 'YI',
        chuHanNguon: entry.phrase,
        viTriTrongDoanNen: entry.offset,
        dauHieuGhep: '又_與_併者',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
        phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM',
      });
      expect(book.nenHan!.slice(entry.offset, entry.offset + entry.phrase.length)).toBe(
        entry.phrase,
      );
      expect(clause.nhomTruoc).toEqual({
        chuHan: entry.left.join(''),
        cacThanhPhanHan: [...entry.left],
        viTriTrongDoanNen: entry.offset + 1,
      });
      expect(clause.nhomSau).toEqual({
        chuHan: entry.right.join(''),
        cacThanhPhanHan: [...entry.right],
        viTriTrongDoanNen: entry.offset + 1 + entry.left.join('').length + 1,
      });
      expect(clause.dieuKien).toEqual({
        loai: 'VA',
        cac: [
          { loai: 'CHUA_KHOA', maDieuKienNguon: entry.ma + ':NHOM_TRUOC' },
          { loai: 'CHUA_KHOA', maDieuKienNguon: entry.ma + ':NHOM_SAU' },
        ],
      });
      const firstFactor = entry.left[0];
      const offsetFactor = book.nenHan!.indexOf(firstFactor, entry.offset);
      expect(
        timLyDoChuaDuNguPhapNguonQ11(entry.ma, TacDongDungSu.NEN, 'YEU_TO', {
          maMucNguon: entry.ma,
          tacDong: TacDongDungSu.NEN,
          chuNguonHan: firstFactor,
          viTriTrongDoan: offsetFactor,
          hinhThuc: 'TEN_GOC',
          phamVi: 'TRICH_CHU_NGUON_HAN_CHUA_PHAI_DU_PHEP_LUAN',
        }),
      ).toBe('AND_CONJUNCTION_NEEDS_COMPOSITION');
    }
    expect(layCauGhepNguonQ11('Q11:SECTION_17')).toEqual([]);
    expect(layCauGhepNguonQ11('Q11:SECTION_37')).toEqual([]);
    expect(layCauGhepNguonQ11('Q11:SECTION_64')).toEqual([]);
  });

  it('365 ngày: bốn câu giữ nguyên ngữ pháp, §§6/12 chỉ phủ định Nghi khi vắng Thiên Ân', () => {
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const compound = b.q11.theoMuc.filter((row) => row.menhDeToHop.length > 0);
      expect(compound.map((row) => row.maMucNguon)).toEqual(expected.map((x) => x.ma));
      expect(b.soLanTinhYeuToNgay).toBe(1);
      const day = lich.tinhCanChiNgay(date);
      for (const row of compound) {
        expect(row.menhDeToHop).toEqual(layCauGhepNguonQ11(row.maMucNguon));
        expect(row.menhDeToHop[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        if (
          ['Q11:SECTION_06', 'Q11:SECTION_09', 'Q11:SECTION_12', 'Q11:SECTION_46'].includes(
            row.maMucNguon,
          )
        ) {
          // Grammar AST stays UNKNOWN for all four. But §6/12 Q5's
          // necessary 天恩 member can refute only the ORIGINAL joined Yi
          // when it is absent; this NEVER authorizes an annotated Yi.
          const cert = row.chungNhanTronMenhDeNguon!;
          const tianenAbsent = !THIEN_AN_CO_DINH.has(day.can + ':' + day.chi);
          const isTianenJoined =
            row.maMucNguon === 'Q11:SECTION_06' || row.maMucNguon === 'Q11:SECTION_12';
          expect(cert.daKhoaVanBanHaiChungBan).toBe(true);
          if (isTianenJoined) {
            expect(cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien).toBe(
              tianenAbsent ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
            );
          } else {
            // All absence of B-side members may disprove 9/46, but never
            // a positive Yi; grammar AST itself stays UNKNOWN.
            expect(['KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU']).toContain(
              cert.cacMenhDeNen.at(-1)!.ketQuaDieuKien,
            );
          }
          expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(
            [...cert.cacMenhDeNen, ...cert.cacMenhDeKy].every(
              (c) => c.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU',
            ),
          );
          expect(cert.duocKetLuanNgay).toBe(false);
        } else {
          expect(row.chungNhanTronMenhDeNguon).toBeNull();
        }
        expect(row.daKhoaToanBoMucQ11).toBe(false);
        expect(row.menhDeToHop[0]?.duocKetLuanNgay).toBe(false);
      }
      expect(b).not.toHaveProperty('ngayTot');
      expect(b).not.toHaveProperty('duocKetLuanNgay');
    }
  }, 90000);

  it('ngày→mục và mục→ngày giữ cùng object câu ghép cho cả mục không vertical §12', () => {
    const dates = Array.from({ length: 20 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => yeuTo.tinh(input));
    const result = traChungCuHaiChieuQ11(
      dates,
      tz,
      { lich, yeuTo: { tinh: spy }, quyTac },
      'Q11:SECTION_12',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    for (const [i, day] of result.theoNgay.entries()) {
      expect(day.chiTietMucCoCauGhep.map((r) => r.maMucNguon)).toEqual(expected.map((x) => x.ma));
      const original = result.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(original.menhDeToHop).toBe(
        day.chiTietMucCoCauGhep.find((r) => r.maMucNguon === 'Q11:SECTION_12')!.menhDeToHop,
      );
      expect(original.nenCoChungCu).toEqual([]);
      expect(original.kyCoChungCu).toEqual([]);
      expect(original.menhDeToHop[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toContain(dates[i]);
    }
  }, 20000);

  it('cổng nguồn Q10/Q11 chặn mọi tráo nhóm, đảo kết quả, giả Nên và xóa câu ghép', () => {
    const day = '2026-11-29';
    const b = bundle(day);
    const canChiNgay = lich.tinhCanChiNgay(day);
    const sourceFactors = yeuTo.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChiNgay.can,
      chiNgay: canChiNgay.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    for (const entry of expected) {
      const index = Number(entry.ma.slice(-2)) - 1;
      const original = b.q11.theoMuc[index]!.menhDeToHop[0]!;
      const edits = [
        [],
        [{ ...original, chuHanNguon: '又天恩併者' }],
        [{ ...original, phiaVanBanHan: 'JI' }],
        [{ ...original, viTriTrongDoanNen: 0 }],
        [{ ...original, nhomTruoc: { ...original.nhomTruoc, cacThanhPhanHan: ['天徳'] } }],
        [{ ...original, nhomSau: { ...original.nhomSau, chuHan: '建日' } }],
        [{ ...original, dauHieuGhep: 'HOAC' }],
        [{ ...original, ketQuaDieuKien: 'KHOP_DIEU_KIEN' }],
        [{ ...original, duocKetLuanNgay: true }],
      ];
      for (const replacement of edits) {
        const fake = structuredClone(b);
        Object.assign(fake.q11.theoMuc[index]!, { menhDeToHop: replacement });
        expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChiNgay, sourceFactors)).toThrow(
          'Q11 bị giả câu ghép nguyên thư',
        );
      }
    }
  });
});
