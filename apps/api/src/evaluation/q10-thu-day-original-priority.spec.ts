import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { doiChieuNgayThuChuDaoQ10TheoViec } from './q10-thu-day-original-priority';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const day = (date: string, zone = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);

const SOURCE_GROUP: Readonly<Record<DiaChi, readonly [string, string | null]>> = {
  DAN: ['THU_THEO_KIEP_SAT', '劫煞'],
  MAO: ['THU_THEO_NGUYET_HINH', '月刑'],
  THIN: ['THU_THIN_MUI_CAN_DUC_NGOAI_LE', null],
  TI: ['THU_THEO_KIEP_SAT', '劫煞'],
  NGO: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  MUI: ['THU_THIN_MUI_CAN_DUC_NGOAI_LE', null],
  THAN: ['THU_THEO_KIEP_SAT', '劫煞'],
  DAU: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  TUAT: ['THU_THEO_NGUYET_HINH', '月刑'],
  HOI: ['THU_THEO_KIEP_SAT', '劫煞'],
  TY: ['THU_CO_DAI_THOI_CON_DUC_NGOAI_LE', '大時'],
  SUU: ['THU_THEO_NGUYET_HINH', '月刑'],
};
const EXPLICIT_CHAPTER = [
  '寅申巳亥月值刼煞從刼煞論',
  '子午夘酉月值大時',
  '夘月丑',
  '戌月皆值月刑從月刑論',
  '辰未月與德合併止忌安',
];

describe('Q10 收日: actual month-specific PRIORITY over generic six-grade heuristic', () => {
  it('pins entire Hán Q10 34b–36a and original glyphs, including month-Mão priority over Đại Thời', () => {
    const bytes = readFileSync(
      resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'),
    );
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const original = bytes.toString('utf8');
    for (const phrase of EXPLICIT_CHAPTER) expect(original).toContain(phrase);
    expect(original).toContain('<pb:KR3g0051_WYG_010-34b>');
    expect(original).toContain('<pb:KR3g0051_WYG_010-35a>');
    expect(original).toContain('<pb:KR3g0051_WYG_010-36a>');
    expect(DIA_CHI_THEO_THU_TU).toHaveLength(12);
    expect(Object.keys(SOURCE_GROUP).sort()).toEqual([...DIA_CHI_THEO_THU_TU].sort());
    expect(SOURCE_GROUP[DiaChi.MAO]).toEqual(['THU_THEO_NGUYET_HINH', '月刑']);
    expect(SOURCE_GROUP[DiaChi.DAN]).toEqual(['THU_THEO_KIEP_SAT', '劫煞']);
  });

  it('365+366 actual dates 2026/2028: the whole 12 month-source cases apply on Thu, NOT unrelated officers', () => {
    const uses = new Map<DiaChi, number>();
    let thu = 0,
      other = 0,
      foundMatched = 0,
      foundAbsent = 0;
    for (const [start, n] of [
      ['2026-01-01', 365],
      ['2028-01-01', 366],
    ] as const)
      for (let i = 0; i < n; i++) {
        const b = day(congNgayDanSu(start, i));
        const result = doiChieuNgayThuChuDaoQ10TheoViec(b, 'Q11:SECTION_51');
        const month = b.q10.ngay.chiThangTaiGiuaNgay;
        const same = tinhThapNhiTruc(month, b.q10.ngay.chiNgay);
        expect(result.trucTaiGiuaNgay).toBe(same);
        expect(result.duocKetLuanNgay).toBe(false);
        expect(result.daXacDinhHangSauDang).toBe(false);
        expect(result.duocPhepGhiNenKy).toBe(false);
        expect(b.soLanTinhYeuToNgay).toBe(1);
        if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
          expect(result.trangThai).toBe('THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY');
          expect(result.nhanToChuDao).toBeNull();
          continue;
        }
        if (same !== ThapNhiTruc.THU) {
          expect(result.trangThai).toBe('KHONG_PHAI_NGAY_THU');
          expect(result.nhanToChuDao).toBeNull();
          other++;
          continue;
        }
        thu++;
        uses.set(month, (uses.get(month) || 0) + 1);
        const [expectedState, expectedFactor] = SOURCE_GROUP[month];
        expect(result.trangThai).toBe(expectedState);
        expect(result.nhanToChuDao).toBe(expectedFactor);
        const cert = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
        const factors = cert.cacMenhDeKy.filter((x) => x.chuHan === expectedFactor);
        expect(result.soLanNhanToTrongKyGocQ11).toBe(factors.length);
        if (expectedFactor) {
          expect(factors).toHaveLength(1);
          if (factors[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN') foundMatched++;
          if (factors[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN') foundAbsent++;
          expect(result.ketQuaNhanToTheoViec).toBe(
            factors[0]!.ketQuaDieuKien === 'KHOP_DIEU_KIEN'
              ? 'NHAN_TO_Q11_KHOP_KY_GOC'
              : factors[0]!.ketQuaDieuKien === 'KHONG_KHOP_DIEU_KIEN'
                ? 'NHAN_TO_Q11_KHONG_KHOP'
                : 'CHUA_DU_CHUNG_CU_Q11',
          );
        } else expect(result.ketQuaNhanToTheoViec).toBe('KHONG_DU_DIEU_KIEN_XET_NHAN_TO');
      }
    expect(uses.size).toBe(12);
    expect(thu).toBeGreaterThan(45);
    expect(other).toBeGreaterThan(600);
    expect(foundMatched).toBeGreaterThan(20);
    expect(foundAbsent).toBeGreaterThanOrEqual(0);
  }, 30000);

  it('REAL Q10 Thu+Ngọ 05/07/2028: YueDeHe Q5 present activates no-double-YiJi rule, never final Yi/Ji', () => {
    const date = '2028-07-05';
    const b = day(date);
    const result = doiChieuNgayThuChuDaoQ10TheoViec(b, 'Q11:SECTION_51');
    expect(result.trangThai).toBe('THU_CO_DAI_THOI_CON_DUC_NGOAI_LE');
    expect(result.nhanToChuDao).toBe('大時');
    expect(result.ketQuaNhanToTheoViec).toBe('NHAN_TO_Q11_KHOP_KY_GOC');
    expect(result.ducNguonQ5).toMatchObject({
      chuHanQ11: '月徳合',
      trangVietQ5: 400,
      maYeuToQ5: 'NGUYET_DUC_HOP',
      ketQuaMenhDeQ5: 'KHOP_DIEU_KIEN',
      nhanDinhQ10: 'DA_KHOA_GAP_DUC_CHO_QUY_TAC_THU_KHONG_DONG_CHU_NEN_KY',
      duocPhepGhiNenKy: false,
    });
    expect(result.duocKichHoatQuyTacThuKhongDongChuNenKy).toBe(true);
    expect(result.daKhoaNgoaiLeDuc).toBe(false);
    expect(result.duocKetLuanNgay).toBe(false);
    // No Q10 blanket waivers, even after this exact Q5 virtue is proven.
    const ordinary = doiChieuNgayThuChuDaoQ10TheoViec(day('2026-06-10'), 'Q11:SECTION_51');
    expect(ordinary.chiThangTheoTiet).toBe(DiaChi.NGO);
    expect(ordinary.ducNguonQ5?.ketQuaMenhDeQ5).toBe('KHONG_KHOP_DIEU_KIEN');
    expect(ordinary.duocKichHoatQuyTacThuKhongDongChuNenKy).toBe(false);
    const mao = doiChieuNgayThuChuDaoQ10TheoViec(day('2026-03-15'), 'Q11:SECTION_51');
    expect(mao.trangThai).toBe('THU_THEO_NGUYET_HINH');
    expect(mao.ducNguonQ5).toBeNull();
    expect(mao.duocKichHoatQuyTacThuKhongDongChuNenKy).toBe(false);
    const wrong = structuredClone(b);
    const pc31 = wrong.bonYeuToNguonQ5ChoPC31.cacYeuTo.find((x) => x.ma === 'NGUYET_DUC_HOP')!;
    Object.assign(pc31, { ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' });
    expect(() => doiChieuNgayThuChuDaoQ10TheoViec(wrong, 'Q11:SECTION_51')).toThrow(
      'hai chứng thư Q5',
    );
  });

  it('non-Ji original Q11 heading does not magically acquire Ji from a Q10 month factor', () => {
    let matched = false;
    for (let i = 0; i < 75; i++) {
      const b = day(congNgayDanSu('2026-02-01', i));
      if (
        b.q10.ngay.trucTaiGiuaNgay !== ThapNhiTruc.THU ||
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length
      )
        continue;
      const result = doiChieuNgayThuChuDaoQ10TheoViec(b, 'Q11:SECTION_17');
      if (!result.nhanToChuDao) continue;
      matched = true;
      expect(result.ketQuaNhanToTheoViec).toBe('NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY');
      expect(result.soLanNhanToTrongKyGocQ11).toBe(0);
      expect(result.duocKetLuanNgay).toBe(false);
    }
    expect(matched).toBe(true);
  });

  it('36 Jie boundaries in three IANA zones never assert a full-day Thu precedent', () => {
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
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(date, tz);
        const result = doiChieuNgayThuChuDaoQ10TheoViec(b, 'Q11:SECTION_51');
        expect(result.trangThai).toBe('THU_GIAO_TIET_CHUA_CHUNG_MINH_CA_NGAY');
        expect(result.nhanToChuDao).toBeNull();
        expect(result.duocKetLuanNgay).toBe(false);
      }
  });

  it('source identity fail closed, no forged factor or different Q11 heading', () => {
    const b = day('2026-04-15');
    expect(() => doiChieuNgayThuChuDaoQ10TheoViec(b, 'Q11:SECTION_00')).toThrow('Q10 ngày Thu');
    const wrong = structuredClone(b);
    Object.assign(wrong.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!, { chuHanKy: 'fake' });
    expect(() => doiChieuNgayThuChuDaoQ10TheoViec(wrong, 'Q11:SECTION_51')).toThrow('Q10 ngày Thu');
  });
});
