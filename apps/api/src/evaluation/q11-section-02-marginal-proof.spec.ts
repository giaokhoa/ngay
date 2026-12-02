import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { layMuoNgayUngVienVoLocGocQ5Q9 } from './q11-q5-q9-vo-loc-candidate-negative';
import { layBangThuongSocQ9GhimNguon } from './q11-q6-q9-shangshuo-original-source';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  CAC_LOAI_NGOAI_LE_VO_LOC_Q10,
  lapChungCuPhuChuCauPhucA2,
  PHU_CHU_CAU_PHUC_Q11_GOC,
} from './q11-section-02-marginal-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const yeuTo = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const ngay = (d: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, zone, lich, yeuTo, dungSu);

// Independent ORIGINAL-book oracle: not computed from implementation tables.
const Q5_TEN = [
  [ThienCan.GIAP, DiaChi.THIN], // 甲辰
  [ThienCan.AT, DiaChi.TI], // 乙巳
  [ThienCan.BINH, DiaChi.THAN], // 丙申
  [ThienCan.DINH, DiaChi.HOI], // 丁亥
  [ThienCan.MAU, DiaChi.TUAT], // 戊戌
  [ThienCan.KY, DiaChi.SUU], // 己丑
  [ThienCan.CANH, DiaChi.THIN], // 庚辰
  [ThienCan.TAN, DiaChi.TI], // 辛巳
  [ThienCan.NHAM, DiaChi.THAN], // 壬申
  [ThienCan.QUY, DiaChi.HOI], // 癸亥
] as const;
const Q9_YEAR_STEM = [
  [ThienCan.GIAP, ThienCan.QUY, DiaChi.HOI], // 甲年癸亥
  [ThienCan.AT, ThienCan.KY, DiaChi.TI], // 乙年己巳
  [ThienCan.BINH, ThienCan.AT, DiaChi.HOI], // 丙年乙亥
  [ThienCan.DINH, ThienCan.TAN, DiaChi.TI], // 丁年辛巳
  [ThienCan.MAU, ThienCan.DINH, DiaChi.HOI], // 戊年丁亥
  [ThienCan.KY, ThienCan.QUY, DiaChi.TI], // 己年癸巳
  [ThienCan.CANH, ThienCan.KY, DiaChi.HOI], // 庚年己亥
  [ThienCan.TAN, ThienCan.AT, DiaChi.TI], // 辛年乙巳
  [ThienCan.NHAM, ThienCan.TAN, DiaChi.HOI], // 壬年辛亥
  [ThienCan.QUY, ThienCan.DINH, DiaChi.TI], // 癸年丁巳
] as const;

function timNgay(
  predicate: (pair: ReturnType<TinhLichService['tinhCanChiNgay']>) => boolean,
  tuNgay = '2026-03-01',
): string {
  for (let i = 0; i < 120; i++) {
    const date = congNgayDanSu(tuNgay, i);
    if (predicate(lich.tinhCanChiNgay(date))) return date;
  }
  throw new Error('Fixture 60 Can Chi không có ngày cần thiết');
}

describe('A2 Q11 §2 entire (禄空上朔等日) is ONE unresolved cross-volume clause', () => {
  it('pins five exact Hán source bytes and Q5/Q6/Q9/Q10/Q11 folio text independently', () => {
    for (const [id, sha] of [
      ['005', '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4'],
      ['006', 'f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a'],
      ['009', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['010', '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5'],
      ['011', 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be'],
    ] as const) {
      const raw = readFileSync(
        resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_' + id + '.txt'),
      );
      expect(createHash('sha256').update(raw).digest('hex')).toBe(sha);
      const text = raw.toString('utf8');
      if (id === '005') {
        expect(text).toContain('<pb:KR3g0051_WYG_005-54b>');
        expect(text).toContain('填實則不空非不論年月而概以此十日為禄空也');
      }
      if (id === '006') {
        expect(text).toContain('<pb:KR3g0051_WYG_006-70b>');
        expect(text).toContain('歴例曰陽¶\n年以年干加寅順數至亥隂年以年干加丑順數至巳');
      }
      if (id === '009') {
        expect(text).toContain('<pb:KR3g0051_WYG_009-33a>');
        expect(text).toContain('無禄　　　　　　甲辰　乙巳　丙申　丁亥　戊戌　己丑　庚辰');
        expect(text).toContain('上朔　　　　　　甲年癸亥　乙年己巳　丙年乙亥');
      }
      if (id === '010') {
        expect(text).toContain('<pb:KR3g0051_WYG_010-67a>');
        expect(text).toContain('惟癸亥為干支俱盡日雖值天月二徳歳月太陽填');
        expect(text).toContain('上朔　四離　四絶　晦日¶');
        expect(text).toContain('與徳合赦願併猶忌以下並同');
        expect(text).toContain('凡吉凶相抵不註忌祈福亦不註忌求嗣');
      }
      if (id === '011') {
        expect(text).toContain('<pb:KR3g0051_WYG_011-6b>');
        expect(text).toContain(PHU_CHU_CAU_PHUC_Q11_GOC);
      }
    }
    expect(layMuoNgayUngVienVoLocGocQ5Q9()).toEqual(Q5_TEN.map(([can, chi]) => ({ can, chi })));
    const table = layBangThuongSocQ9GhimNguon();
    for (const [yearStem, can, chi] of Q9_YEAR_STEM) expect(table[yearStem]).toEqual({ can, chi });
    expect(CAC_LOAI_NGOAI_LE_VO_LOC_Q10).toHaveLength(7);
  });

  it('10 Q5 candidate / 50 noncandidate original pairs: FALSE on one operand never FALSE on §2', () => {
    const candidate = timNgay((p) => Q5_TEN.some(([c, b]) => p.can === c && p.chi === b));
    const noncandidate = timNgay((p) => !Q5_TEN.some(([c, b]) => p.can === c && p.chi === b));
    const quyHoi = timNgay((p) => p.can === ThienCan.QUY && p.chi === DiaChi.HOI);
    for (const [d, expected] of [
      [candidate, 'CHUA_DU_CHUNG_CU'],
      [noncandidate, 'KHONG_KHOP_DIEU_KIEN'],
      [quyHoi, 'CHUA_DU_CHUNG_CU'],
    ] as const) {
      const bundle = ngay(d);
      const witness = lapChungCuPhuChuCauPhucA2(bundle);
      expect(witness.voLoc.trangThaiToanHang).toBe(expected);
      expect(witness.voLoc.duocQuyetDinhNgoaiLe).toBe(false);
      expect(witness.voLoc.quyHoiCanChiCuTan).toBe(
        lich.tinhCanChiNgay(d).can === ThienCan.QUY && lich.tinhCanChiNgay(d).chi === DiaChi.HOI,
      );
      expect(witness.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
      expect(witness.daKhoaHetPhamViDangNgay).toBe(false);
      expect(witness.dieuKhoanPhoChuLienQuan.map((x) => x.maKhoan)).toEqual([
        'Q10:PHO_CHU_01',
        'Q10:PHO_CHU_04',
        'Q10:PHO_CHU_05',
        'Q10:PHO_CHU_06',
        'Q10:PHO_CHU_12',
      ]);
      expect(
        witness.dieuKhoanPhoChuLienQuan.every(
          (x) => x.ketQuaTheoNgay === 'CHUA_DU_CHUNG_CU' && x.chuHanNguon.startsWith('凡'),
        ),
      ).toBe(true);
      expect(witness.lyDoChuaKhoa).toContain('Q11_CHU_DANG_NGAY_CHUA_CO_TAP_DONG_KIN');
      expect(witness.duocPhepPhoChu).toBe(false);
      expect(witness.duocKetLuanNgay).toBe(false);
    }
    let co = 0;
    let khong = 0;
    for (let i = 0; i < 60; i++) {
      const d = congNgayDanSu('2026-03-01', i);
      const pair = lich.tinhCanChiNgay(d);
      const candidate = Q5_TEN.some(([can, chi]) => can === pair.can && chi === pair.chi);
      const witness = lapChungCuPhuChuCauPhucA2(ngay(d));
      expect(witness.voLoc.trangThaiToanHang).toBe(
        candidate ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
      );
      expect(witness.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
      if (candidate) co++;
      else khong++;
    }
    expect(co).toBe(10);
    expect(khong).toBe(50);
  }, 90000);

  it('both Q5 and every Q9 annual-stem candidate FALSE still leave the whole 等日 clause UNKNOWN', () => {
    const withoutEither = timNgay(
      (pair) =>
        !Q5_TEN.some(([can, chi]) => can === pair.can && chi === pair.chi) &&
        !Q9_YEAR_STEM.some(([, can, chi]) => can === pair.can && chi === pair.chi),
    );
    const result = lapChungCuPhuChuCauPhucA2(ngay(withoutEither));
    expect(result.voLoc.trangThaiToanHang).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(result.thuongSoc.trangThaiToanHang).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(result.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
    expect(result.daKhoaHetPhamViDangNgay).toBe(false);
    expect(result.lyDoChuaKhoa).toContain('Q11_CHU_DANG_NGAY_CHUA_CO_TAP_DONG_KIN');
    expect(result.duocKetLuanNgay).toBe(false);
  }, 90000);

  it('a Q9 named Thượng Sóc match still never asserts §2 Kị or Q10 annotation', () => {
    // Original Q9: 丙-year -> 乙亥, year 2026 after February per existing source guard.
    const matching = timNgay((pair) => pair.can === ThienCan.AT && pair.chi === DiaChi.HOI);
    const result = lapChungCuPhuChuCauPhucA2(ngay(matching));
    expect(result.thuongSoc.trangThaiToanHang).toBe('KHOP_DIEU_KIEN');
    expect(result.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
    expect(result.duocPhepPhoChu).toBe(false);
  }, 90000);

  it('Jan/Feb (including leap day) and all 12 original Jie in 3 IANA zones remain §2 UNKNOWN', () => {
    const zones = ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'];
    const terms = [
      TietKhi.LAP_XUAN,
      TietKhi.KINH_TRAP,
      TietKhi.THANH_MINH,
      TietKhi.LAP_HA,
      TietKhi.MANG_CHUNG,
      TietKhi.TIEU_THU,
      TietKhi.LAP_THU,
      TietKhi.BACH_LO,
      TietKhi.HAN_LO,
      TietKhi.LAP_DONG,
      TietKhi.DAI_TUYET,
      TietKhi.TIEU_HAN,
    ];
    for (const zone of zones) {
      for (const date of ['2026-01-15', '2026-02-04', '2028-02-29']) {
        const witness = lapChungCuPhuChuCauPhucA2(ngay(date, zone));
        expect(witness.thuongSoc.namThangMotHaiChuaQuyetMoc).toBe(true);
        expect(witness.thuongSoc.trangThaiToanHang).toBe('CHUA_DU_CHUNG_CU');
        expect(witness.lyDoChuaKhoa).toContain('Q6_Q9_THIEU_MOC_DOI_CAN_NAM_THANG_1_2');
        expect(witness.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
      }
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const bundle = ngay(date, zone);
        const witness = lapChungCuPhuChuCauPhucA2(bundle);
        expect(bundle.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(witness.voLoc.duocQuyetDinhNgoaiLe).toBe(false);
        expect(witness.trangThaiToanPhuChu).toBe('CHUA_DU_CHUNG_CU');
        expect(witness.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('anti-tamper: reject a forged admitted note, Q10 balance, detached PC12 or mismatched day', () => {
    const patch: Array<(b: ReturnType<typeof ngay>) => void> = [
      (b) =>
        Object.assign(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[14]!, {
          ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!.cacMenhDeKy[14]!, {
          loai: 'YEU_TO',
        }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { phuChuGocQ11Muc02: 'KHONG_KHOP_DIEU_KIEN' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' }),
      (b) => Object.assign(b.voLocUngVienQ5Q9, { ngoaiLeDienThucTheoNamThang: 'KHOP_DIEU_KIEN' }),
      (b) => Object.assign(b.thuongSocQ6Q9, { ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' }),
      (b) => Object.assign(b.thuongSocQ6Q9, { duocPhepPhoChu: true }),
      (b) => Object.assign(b.quanHeCauPhucCauTuPC12, { tinhTrangCanBang: 'DA_CAN_BANG' }),
      (b) => Object.assign(b.quanHeCauPhucCauTuPC12, { voLocNguon: { ...b.voLocUngVienQ5Q9 } }),
      (b) => Object.assign(b.quanHeCauPhucCauTuPC12, { ngayDanSu: '2026-11-30' }),
      (b) => Object.assign(b.q10.ngay, { muiGio: 'UTC' }),
      (b) => Object.assign(b, { soLanTinhYeuToNgay: 2 }),
    ];
    for (const tamper of patch) {
      const bundle = ngay('2026-11-29');
      tamper(bundle);
      expect(() => lapChungCuPhuChuCauPhucA2(bundle)).toThrow();
    }
  }, 90000);
});
