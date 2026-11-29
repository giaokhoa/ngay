import { describe, expect, it, vi } from 'vitest';

import { QUY_TAC_CHUA_MAT } from '../activities/chua-mat-rules';
import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc, THAP_NHI_TRUC_THEO_THU_TU } from '../calendar/domain/twelve-officer';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = DANH_MUC_73_DUNG_SU_Q11[36]!;
const bundle = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, lich, factors, rules);
const row = (data: ReturnType<typeof bundle>) => data.q11.theoMuc[36]!;

describe('D4 Quyển 11 §37 療目: chứng nhận đầy đủ mục chỉ Kị Bế, không suy ra Nên', () => {
  it('khóa cả mục Việt I tr.854/Hán WYG_011-16b, kiểm lời kết 無宜日 và đúng một Kị', () => {
    const han = layNguyenVanHanMucQ11('Q11:SECTION_37')!;
    expect(source.tenHan).toBe('療目');
    expect(source.maVerticalHienTai).toBe('CHUA_MAT');
    expect(han).toMatchObject({
      trangHanMoDau: '16b',
      nenHan: null,
      kyHan: '忌閉日',
    });
    const grammar = layDauHieuNguPhapHanMucQ11('Q11:SECTION_37')!;
    expect(grammar.khongCoDongNenRieng).toBe(true);
    expect(grammar.khongCoDongKiRieng).toBe(false);
    expect(grammar.dauHieu).toContainEqual(
      expect.objectContaining({
        phia: 'LOI_KET_CHUNG',
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        chuHanNguon: '療目針刺無宜日',
      }),
    );
    expect(QUY_TAC_CHUA_MAT).toHaveLength(1);
    expect(QUY_TAC_CHUA_MAT[0]).toMatchObject({
      congViec: 'CHUA_MAT',
      tacDong: TacDongDungSu.KY,
      dieuKien: { loai: 'TRUC', truc: ThapNhiTruc.BE },
    });
    expect(QUY_TAC_CHUA_MAT[0]!.nguon).toHaveLength(2);
    expect(QUY_TAC_CHUA_MAT[0]!.nguon).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          loaiNguon: 'BAN_VIET',
          tap: 1,
          quyen: 11,
          trang: 854,
          tenGoc: '療目',
          daXacMinh: true,
        }),
        expect.objectContaining({
          loaiNguon: 'HAN_BAN',
          quyen: 11,
          tenGoc: '療目',
          daXacMinh: true,
          ghiChu: expect.stringContaining('WYG_011-16b'),
        }),
      ]),
    );
    const certified = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_CHUA_MAT)!;
    expect(certified).toMatchObject({
      chuHanNen: null,
      chuHanKy: '忌閉日',
      trangViet: 854,
      trangHanMoDau: '16b',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 1,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    expect(certified.cacMenhDeNen).toEqual([]);
    expect(certified.cacMenhDeKy).toEqual([
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
    ]);
    expect(certified).not.toHaveProperty('ngayTot');
    expect(certified).not.toHaveProperty('chuNen');
  });

  it('oracle độc lập 12 Chi tháng × 60 Can Chi chứng minh Kị Bế và không có Nên ở cả hai nhánh', () => {
    let soNgayBe = 0;
    let soNgayKhongBe = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const day = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(day.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const isClosed = THAP_NHI_TRUC_THEO_THU_TU[offset] === ThapNhiTruc.BE;
        const certified = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_CHUA_MAT, {
          chiThangTheoTiet: month,
          canChiNgay: day,
          tietKhiDoiChiThangTrongNgay: [],
        })!;
        expect(certified.cacMenhDeNen).toEqual([]);
        expect(certified.chuHanNen).toBeNull();
        expect(certified.cacMenhDeKy.map((x) => x.ketQuaDieuKien)).toEqual([
          isClosed ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(certified.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(certified.duocKetLuanNgay).toBe(false);
        if (isClosed) soNgayBe++;
        else soNgayKhongBe++;
      }
    }
    expect(soNgayBe).toBe(60);
    expect(soNgayKhongBe).toBe(660);
  });

  it('365 ngày thật không biến ngày không Bế thành Nên; giữ nguyên một lượt yếu tố và cổng Q10', () => {
    let coBe = 0;
    let khongBe = 0;
    let giaoTiet = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = bundle(date);
      const original = row(b);
      const certified = original.chungNhanTronMenhDeNguon!;
      expect(certified).not.toBeNull();
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(4);
      expect(original.nenCoChungCu).toEqual([]);
      expect(certified.cacMenhDeNen).toEqual([]);
      expect(certified.chuHanNen).toBeNull();
      expect(certified.soMenhDeKyGoc).toBe(1);
      expect(certified.duocKetLuanNgay).toBe(false);
      expect(original.daKhoaToanBoMucQ11).toBe(false);
      expect(original.soRuleChuaDuNguon).toBe(0);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        giaoTiet++;
        expect(certified.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(certified.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(original.kyCoChungCu).toEqual([]);
        expect(original.soRuleChuaDuPhuongPhap).toBe(1);
      } else {
        expect(certified.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        const closed = b.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.BE;
        expect(certified.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          closed ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(original.kyCoChungCu.map((x) => x.maTruc)).toEqual(closed ? [ThapNhiTruc.BE] : []);
        expect(original.soRuleChuaDuPhuongPhap).toBe(0);
        if (closed) coBe++;
        else khongBe++;
      }
    }
    expect(coBe).toBeGreaterThan(0);
    expect(khongBe).toBeGreaterThan(0);
    expect(giaoTiet).toBeGreaterThan(0);
  }, 20000);

  it('12 tiết đổi Chi tháng × 3 múi giờ không giả kết luận cả ngày từ Trực giữa trưa', () => {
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
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = bundle(date, z);
        const c = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(c.chuHanNen).toBeNull();
        expect(c.cacMenhDeNen).toEqual([]);
        expect(c.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(c.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(row(b).kyCoChungCu).toEqual([]);
      }
    }
  }, 20000);

  it('nguồn/chữ Hán/tác động sai, thêm Nên, thiếu/trùng Kị đều không được chứng nhận', () => {
    const only = QUY_TAC_CHUA_MAT[0]!;
    const tampered = [
      [],
      [only, only],
      [{ ...only, tacDong: TacDongDungSu.NEN }],
      [{ ...only, dieuKien: { loai: 'TRUC' as const, truc: ThapNhiTruc.KHAI } }],
      [{ ...only, nguon: [] }],
      [{ ...only, nguon: only.nguon.map((r) => ({ ...r, trang: 855 })) }],
      [{ ...only, nguon: only.nguon.map((r) => ({ ...r, tenGoc: '求醫療病' })) }],
      [{ ...only, congViec: 'CAU_Y_TRI_BENH' as const }],
    ];
    for (const changed of tampered) {
      expect(() => chungNhanTronMenhDeNguonQ11(source, changed as typeof QUY_TAC_CHUA_MAT)).toThrow(
        /Q11/,
      );
    }
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...source, trangHanMoDau: '16a' }, QUY_TAC_CHUA_MAT),
    ).toThrow(/Q11/);

    const day = '2026-11-29';
    const b = bundle(day);
    const canChi = lich.tinhCanChiNgay(day);
    const computed = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const c = row(b).chungNhanTronMenhDeNguon!;
    for (const fake of [
      null,
      { ...c, chuHanNen: '宜開日' },
      { ...c, chuHanKy: '忌無' },
      {
        ...c,
        cacMenhDeNen: [
          {
            chuHan: '開日',
            loai: 'TRUC',
            truc: ThapNhiTruc.KHAI,
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
          },
        ],
      },
      { ...c, cacMenhDeKy: [] },
      { ...c, soMenhDeKyGoc: 0 },
      { ...c, daKhoaVanBanHaiChungBan: false },
      { ...c, duocKetLuanNgay: true },
    ]) {
      const forged = structuredClone(b);
      Object.assign(forged.q11.theoMuc[36]!, { chungNhanTronMenhDeNguon: fake });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(forged, canChi, computed)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });

  it('truy ngày→việc và việc→ngày chung chứng nhận 0 Nên/1 Kị, không xếp ngày', () => {
    const dates = Array.from({ length: 16 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const tinh = vi.fn((input: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(input));
    const views = traChungCuHaiChieuQ11(
      dates,
      zone,
      {
        lich,
        yeuTo: { tinh },
        quyTac: rules,
      },
      'Q11:SECTION_37',
    );
    expect(tinh).toHaveBeenCalledTimes(dates.length);
    expect(views.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
    for (const [i, out] of views.theoNgay.entries()) {
      const original = views.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const c = views.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(original.chungNhanTronMenhDeNguon).toBe(c);
      expect(c.cacMenhDeNen).toEqual([]);
      expect(original.nenCoChungCu).toEqual([]);
      expect(c.cacMenhDeKy).toHaveLength(1);
      expect(c.duocKetLuanNgay).toBe(false);
      if (c.daKhoaToanBoMucQ11TrongNgay) expect(out.mucDaKhoaTronNguonQ11).toContain(original);
      else expect(out.mucDaKhoaTronNguonQ11).not.toContain(original);
    }
    expect(views).not.toHaveProperty('ngayTot');
  }, 20000);
});
