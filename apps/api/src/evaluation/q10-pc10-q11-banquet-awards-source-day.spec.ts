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
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { doiChieuPC10YenHoiKhanhThuongTheoNgay } from './q10-pc10-q11-banquet-awards-source-day';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const tz = 'Asia/Ho_Chi_Minh';
const bundle = (date: string, zone = tz) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, calendar, factors, rules);
const expected = (chi: DiaChi) => (chi === DiaChi.DAU ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN');

describe('Q10 PC10 酉日忌宴㑹亦不註宜慶賜賞賀: source-day Chi Dậu, no Yi annotation', () => {
  it('pins Q10 Hán WYG_010-74b/Việt p835 and Q11 §16 Ji → §15 Yi one-way', () => {
    expect(DIEU_LE_PHO_CHU_Q10[9]).toMatchObject({
      so: 10,
      ma: 'Q10:PHO_CHU_10',
      nguyenVanHan: '凡酉日忌宴㑹亦不註宜慶賜賞賀',
      trangViet: 835,
      trangHan: ['74b'],
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_16')).toMatchObject({
      tieuDeHan: '宴會(㑹親友同/)',
      trangHanMoDau: '10b',
      kyHan: '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日',
    });
    expect(layNguyenVanHanMucQ11('Q11:SECTION_15')).toMatchObject({
      tieuDeHan: '慶賜賞賀',
      trangHanMoDau: '10a',
    });
    const b = bundle('2026-11-29');
    expect(b.quanHeYenHoiKhanhThuongPC10).toMatchObject({
      maKhoan: 'Q10:PHO_CHU_10',
      maNguonKyYenHoi: 'Q11:SECTION_16',
      maDichKhanhThuong: 'Q11:SECTION_15',
      trangVietQ10: 835,
      trangHanQ10: '74b',
      trangVietQ11: 848,
      chuHanKichHoat: '酉日',
      ketQuaNgayDau: expected(b.q10.ngay.chiNgay),
      chungNhanNguonKyChinhXac: true,
      tinhTrangPhoChu: 'CHUA_CO_TOAN_BO_ORACLE_Q10',
      duocPhepBoChuNen: false,
      duocKetLuanNgay: false,
    });
    expect(b.quanHeYenHoiKhanhThuongPC10).not.toHaveProperty('chuNen');
  });

  it('12 month × 60 CanChi: §16 full original Ji 酉日 matches only day Dậu', () => {
    const muc = DANH_MUC_73_DUNG_SU_Q11[15]!;
    const production = rules.layQuyTac(muc.maVerticalHienTai!);
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        const source = chungNhanTronMenhDeNguonQ11(muc, production, {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        })!;
        expect(source.cacMenhDeKy.at(-1)?.chuHan).toBe('酉日');
        expect(source.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(expected(canChiNgay.chi));
        expect(source.soMenhDeKyGoc).toBe(13);
        expect(source.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('365 actual 2026 dates: day Dậu trigger truth is exact, but no runtime Yi omission', () => {
    let triggered = 0;
    for (let i = 0; i < 365; i++) {
      const b = bundle(congNgayDanSu('2026-01-01', i));
      const proof = b.quanHeYenHoiKhanhThuongPC10;
      expect(proof.ketQuaNgayDau).toBe(expected(b.q10.ngay.chiNgay));
      if (proof.ketQuaNgayDau === 'KHOP_DIEU_KIEN') triggered++;
      expect(proof.duocPhepBoChuNen).toBe(false);
      expect(proof.duocKetLuanNgay).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
    expect(triggered).toBeGreaterThan(0);
  }, 90000);

  it('12 Jie ×3 IANA zones: literal 酉日 remains decidable on Jie while month Zi/Ji is UNKNOWN', () => {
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of terms) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(date, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(b.quanHeYenHoiKhanhThuongPC10.ketQuaNgayDau).toBe(expected(b.q10.ngay.chiNgay));
        expect(b.quanHeYenHoiKhanhThuongPC10.duocPhepBoChuNen).toBe(false);
      }
    }
  }, 90000);

  it('rejects forged Q11 §16 original Ji, book source page and wrong §15/§16 direction', () => {
    const good = bundle('2026-11-29');
    const edits: Array<(b: typeof good) => void> = [
      (x) => Object.assign(x.q11.theoMuc[15]!.chungNhanTronMenhDeNguon!, { trangViet: 849 }),
      (x) => Object.assign(x.q11.theoMuc[14]!.chungNhanTronMenhDeNguon!, { trangHanMoDau: '10b' }),
      (x) =>
        Object.assign(x.q11.theoMuc[15]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          chuHan: '寅日',
        }),
      (x) =>
        Object.assign(x.q11.theoMuc[15]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.at(-1)!, {
          ketQuaDieuKien:
            x.q10.ngay.chiNgay === DiaChi.DAU ? 'KHONG_KHOP_DIEU_KIEN' : 'KHOP_DIEU_KIEN',
        }),
      (x) => Object.assign(x.q11.theoMuc[15]!.chungNhanTronMenhDeNguon!, { soMenhDeKyGoc: 12 }),
    ];
    for (const edit of edits) {
      const b = structuredClone(good);
      edit(b);
      expect(() => doiChieuPC10YenHoiKhanhThuongTheoNgay(b)).toThrow('Q10 PC10');
    }
  });

  it('same factor pass; rejects forged PC10 Yi-suppression through shared consistency gate', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const b = lapBoChungCuNguonQ10Q11TheoNgay('2026-11-29', tz, calendar, { tinh: spy }, rules);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(doiChieuPC10YenHoiKhanhThuongTheoNgay(b)).toEqual(b.quanHeYenHoiKhanhThuongPC10);
    expect(spy).toHaveBeenCalledTimes(1);
    const fake = structuredClone(b);
    Object.assign(fake.quanHeYenHoiKhanhThuongPC10, {
      ketQuaNgayDau: 'KHOP_DIEU_KIEN',
      duocPhepBoChuNen: true,
      duocKetLuanNgay: true,
    });
    const canChi = calendar.tinhCanChiNgay('2026-11-29');
    const rawFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: false,
    });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, rawFactors)).toThrow(
      'Q10 PC10 bị giả chứng',
    );
  });
});
