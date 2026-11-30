import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { LIEN_THONG_MUC_NGUON_Q10 } from './q10-annotation-unified-shadow';
import { doiChieuPC18NgoaiLeCuoiHoiTheoNgay } from './q10-pc18-wedding-exception-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const day = (d: string, tz = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, factors, activities);
const hoi = (c: DiaChi) => (c === DiaChi.HOI ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('Q10 PC18: wedding has six target uses and THREE exception guards, no inferred Ji suppression', () => {
  it('pins Q10 Hán WYG_010-75a..75b/Viet p836; 7 Q11 text-only sections', () => {
    const q10 = DIEU_LE_PHO_CHU_Q10[17]!;
    expect(q10).toMatchObject({
      so: 18,
      trangViet: 836,
      trangHan: ['75a', '75b'],
      nguyenVanHan:
        '凡吉凶相抵不註忌嫁娶亦不註忌冠帶結婚姻納采問名進人口般移安牀如遇徳猶忌之日則仍註忌遇不將而不註忌嫁娶者亦仍註忌遇亥日厭對八專四忌四窮而仍註忌嫁娶者止註所忌之事其不忌者仍不註忌',
    });
    const b = day('2026-11-29');
    const proof = b.ngoaiLeCuoiHoiPC18;
    expect(proof).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_18',
      maNguon: 'Q11:SECTION_27',
      sauDichKhongKy: [
        'Q11:SECTION_18',
        'Q11:SECTION_25',
        'Q11:SECTION_26',
        'Q11:SECTION_28',
        'Q11:SECTION_29',
        'Q11:SECTION_31',
      ],
      phepNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      ngoaiLeBatTuong: 'CHUA_CO_ORACLE_KY_DA_DUOC_PHEP_LUOC_Q10',
      duocPhepBoChuKy: false,
      duocKetLuanNgay: false,
    });
    expect(
      proof.q11CacMuc.map((r) => [
        r.maMucNguon,
        r.trangViet,
        r.trangHanMoDau,
        r.soNghiGoc,
        r.soKyGoc,
      ]),
    ).toEqual([
      ['Q11:SECTION_18', 848, '11a', 1, 13],
      ['Q11:SECTION_25', 850, '13a', 14, 20],
      ['Q11:SECTION_26', 851, '13b', 12, 20],
      ['Q11:SECTION_27', 851, '14a', 10, 20],
      ['Q11:SECTION_28', 851, '14a', 7, 17],
      ['Q11:SECTION_29', 852, '14b', 14, 15],
      ['Q11:SECTION_31', 852, '15a', 1, 14],
    ]);
    expect(proof.nguonNamKyDacBiet.map((r) => r.chuHan)).toEqual([
      '亥日',
      '厭對',
      '八專',
      '四忌',
      '四窮',
    ]);
    expect(LIEN_THONG_MUC_NGUON_Q10.map((r) => r.maKhoan)).not.toContain('Q10:PHO_CHU_18');
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('12 months×60 CanChi: §27 Q4 不將 and five separate Ji never post-Q10 balancing', () => {
    const wedding = DANH_MUC_73_DUNG_SU_Q11[26]!;
    const sourceRules = activities.layQuyTac(wedding.maVerticalHienTai!);
    for (const chiThangTheoTiet of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: chiThangTheoTiet,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(wedding, sourceRules, {
          chiThangTheoTiet,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        })!;
        expect(cert.cacMenhDeNen).toHaveLength(10);
        expect(cert.cacMenhDeNen.at(-1)?.chuHan).toBe('不將');
        expect(cert.cacMenhDeKy).toHaveLength(20);
        expect(cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(hoi(canChiNgay.chi));
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('365 real days: 7 source-only headings, true Hợi-day Ji is not a Q10 annotation', () => {
    for (let i = 0; i < 365; i++) {
      const d = congNgayDanSu('2026-01-01', i);
      const b = day(d);
      const c = b.ngoaiLeCuoiHoiPC18;
      expect(c.ngayDanSu).toBe(d);
      expect(c.q11CacMuc).toHaveLength(7);
      expect(c.nguonNamKyDacBiet).toHaveLength(5);
      expect(c.nguonNamKyDacBiet[0]?.ketQuaNguon).toBe(hoi(b.q10.ngay.chiNgay));
      expect(c.q11CacMuc.every((row) => row.soKyDocDuoc <= row.soKyGoc)).toBe(true);
      expect(c.duocPhepBoChuKy).toBe(false);
      expect(c.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
  }, 90000);

  it('12 Jie×3 timezones: fixed 亥日 still exact; month factors UNKNOWN but do not collapse', () => {
    const jie = [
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
    for (const tz of [zone, 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), tz);
        const b = day(d, tz);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const c = b.ngoaiLeCuoiHoiPC18;
        expect(c.nguonNamKyDacBiet[0]?.ketQuaNguon).toBe(hoi(b.q10.ngay.chiNgay));
        expect(
          c.nguonNamKyDacBiet.slice(1).some((row) => row.ketQuaNguon === 'CHUA_DU_CHUNG_CU'),
        ).toBe(true);
        expect(c.duocPhepBoChuKy).toBe(false);
        expect(c.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged Hán Ji, page, source count, bad alias and 亥日 result', () => {
    const valid = day('2026-11-29');
    const edits: Array<(b: typeof valid) => void> = [
      (b) => Object.assign(b.q11.theoMuc[17]!.chungNhanTronMenhDeNguon!, { trangViet: 849 }),
      (b) => Object.assign(b.q11.theoMuc[24]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '13b' }),
      (b) => Object.assign(b.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 19 }),
      (b) => Object.assign(b.q11.theoMuc[28]!.chungNhanTronMenhDeNguon!, { tenHan: '移徙' }),
      (b) =>
        Object.assign(b.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        }),
      (b) =>
        Object.assign(b.q11.theoMuc[26]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-2)!, {
          chuHan: '假煞',
        }),
    ];
    for (const edit of edits) {
      const fake = structuredClone(valid);
      edit(fake);
      expect(() => doiChieuPC18NgoaiLeCuoiHoiTheoNgay(fake)).toThrow('Q10 PC18');
    }
  });

  it('one source factor pass and shared anti-forgery gate refuse wedding Ji omission', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay(
      '2026-11-29',
      zone,
      calendar,
      { tinh: spy },
      activities,
    );
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC18NgoaiLeCuoiHoiTheoNgay(b)).toEqual(b.ngoaiLeCuoiHoiPC18);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(b);
    Object.assign(fake.ngoaiLeCuoiHoiPC18, {
      ngoaiLeBatTuong: 'DA_XAC_NHAN',
      ngoaiLeDucVanKy: 'KHONG_CO',
      duocPhepBoChuKy: true,
      duocKetLuanNgay: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const original = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, original)).toThrow(
      'Q10 PC18 giả sáu đích',
    );
  });
});
