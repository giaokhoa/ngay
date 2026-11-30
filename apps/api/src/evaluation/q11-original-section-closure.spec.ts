import { describe, expect, it, vi } from 'vitest';

import { QUY_TAC_NHAP_HOC } from '../activities/nhap-hoc-rules';
import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc, THAP_NHI_TRUC_THEO_THU_TU } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { docBieuThucDieuKienNguon } from './source-condition';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factor = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const source = DANH_MUC_73_DUNG_SU_Q11[16]!;
const result = (day: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(day, z, lich, factor, rules);
const row = (b: ReturnType<typeof result>) => b.q11.theoMuc[16]!;
const refs = QUY_TAC_NHAP_HOC[0]!.nguon;

describe('D4 whole ORIGINAL Q11 clause certificate: §17 入學 from Hán + Việt, not a day verdict', () => {
  it('the book text and the bilingual references are EXACT, including 忌無 ≠ Q10 blanket exemption', () => {
    const han = layNguyenVanHanMucQ11('Q11:SECTION_17')!;
    expect(source.tenHan).toBe('入學');
    expect(source.maVerticalHienTai).toBe('NHAP_HOC');
    expect(han.trangHanMoDau).toBe('10b');
    expect(han.nenHan).toBe('宜成日開日');
    expect(han.kyHan).toBe('忌無');
    expect(refs).toHaveLength(2);
    expect(
      refs.some((x) => x.loaiNguon === 'BAN_VIET' && x.trang === 848 && x.tap === 1 && x.daXacMinh),
    ).toBe(true);
    expect(
      refs.some(
        (x) => x.loaiNguon === 'HAN_BAN' && x.ghiChu?.includes('WYG_011-10b') && x.daXacMinh,
      ),
    ).toBe(true);
    const certified = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_NHAP_HOC)!;
    expect(certified).toMatchObject({
      maMucNguon: 'Q11:SECTION_17',
      tenHan: '入學',
      chuHanNen: '宜成日開日',
      chuHanKy: '忌無',
      daKhoaVanBanHaiChungBan: true,
      soMenhDeKyGoc: 0,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    });
    expect(certified.cacMenhDeNen).toEqual([
      { chuHan: '成日', loai: 'TRUC', truc: ThapNhiTruc.THANH, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
      { chuHan: '開日', loai: 'TRUC', truc: ThapNhiTruc.KHAI, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
    ]);
    expect(certified).not.toHaveProperty('ngayTot');
    expect(certified).not.toHaveProperty('chuKy');
  });

  it('one shared expression AST supports both Q10/Q11 and day officer without making missing context FALSE', () => {
    const leaf = { loai: 'TRUC' as const, truc: ThapNhiTruc.THANH };
    expect(docBieuThucDieuKienNguon(leaf, {})).toBe('CHUA_DU_CHUNG_CU');
    expect(docBieuThucDieuKienNguon(leaf, { trucNgay: ThapNhiTruc.THANH })).toBe('KHOP_DIEU_KIEN');
    expect(docBieuThucDieuKienNguon(leaf, { trucNgay: ThapNhiTruc.KHAI })).toBe(
      'KHONG_KHOP_DIEU_KIEN',
    );
    expect(
      docBieuThucDieuKienNguon(
        {
          loai: 'VA',
          cac: [leaf, { loai: 'CHUA_KHOA', maDieuKienNguon: 'Q10:PHO_CHU_23' }],
        },
        { trucNgay: ThapNhiTruc.THANH },
      ),
    ).toBe('CHUA_DU_CHUNG_CU');
  });

  it('independent 12 month branches × 60 day CanChi: two original source predicates, zero original Ji', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        // Q4 build starts at the month's 建 branch; 8th step 成, 10th 開.
        const index =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const expectedOfficer = THAP_NHI_TRUC_THEO_THU_TU[index]!;
        const c = chungNhanTronMenhDeNguonQ11(source, QUY_TAC_NHAP_HOC, {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: pair,
        })!;
        expect(c.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          expectedOfficer === ThapNhiTruc.THANH ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
          expectedOfficer === ThapNhiTruc.KHAI ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(c.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(c.soMenhDeKyGoc).toBe(0);
        expect(c.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('365 real dates: whole source clause certificate equals BOTH matched Yi officer rules, never Ji', () => {
    let thanhs = 0,
      khaos = 0,
      other = 0,
      transitions = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = result(date),
        certificate = row(b).chungNhanTronMenhDeNguon!;
      expect(certificate).toBeDefined();
      expect(certificate.daKhoaVanBanHaiChungBan).toBe(true);
      expect(b.q11.theoMuc.filter((r) => r.chungNhanTronMenhDeNguon !== null)).toHaveLength(70);
      const raw = row(b);
      const matched = raw.nenCoChungCu.filter((x) => x.loaiDieuKien === 'TRUC');
      expect(raw.nenCoChungCu).toHaveLength(matched.length);
      expect(raw.kyCoChungCu).toEqual([]);
      expect(raw.soRuleChuaDuNguon).toBe(0);
      expect(raw.soRuleChuaDuPhuongPhap).toBe(
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length ? 2 : 0,
      );
      expect(certificate.soMenhDeKyGoc).toBe(0);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        transitions++;
        expect(certificate.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(certificate.cacMenhDeNen.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(
          true,
        );
        expect(matched).toEqual([]);
      } else {
        expect(certificate.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        const officer = b.q10.ngay.trucTaiGiuaNgay;
        expect(matched.map((x) => x.maTruc)).toEqual(
          officer === ThapNhiTruc.THANH || officer === ThapNhiTruc.KHAI ? [officer] : [],
        );
        if (officer === ThapNhiTruc.THANH) thanhs++;
        else if (officer === ThapNhiTruc.KHAI) khaos++;
        else other++;
      }
      // A whole SOURCE-certified Q11 section is still NOT a Q10 verdict.
      expect(raw.daKhoaToanBoMucQ11).toBe(false);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(b).not.toHaveProperty('ngayTot');
      expect(b).not.toHaveProperty('duocKetLuanNgay');
    }
    expect(thanhs).toBeGreaterThan(0);
    expect(khaos).toBeGreaterThan(0);
    expect(other).toBeGreaterThan(0);
    expect(transitions).toBeGreaterThan(0);
  }, 90000);

  it('all 12 month-changing Jie × 3 IANA zones: no false whole-day certainty on change day', () => {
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
        const b = result(date, z);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        const c = row(b).chungNhanTronMenhDeNguon!;
        expect(c.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(c.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(c.cacMenhDeNen.map((x) => x.ketQuaDieuKien)).toEqual([
          'CHUA_DU_CHUNG_CU',
          'CHUA_DU_CHUNG_CU',
        ]);
        expect(row(b).nenCoChungCu).toEqual([]);
        expect(row(b).kyCoChungCu).toEqual([]);
      }
    }
  }, 20000);

  it('changes to source refs, duplicate/missing/extra rules, wrong activity/side or source section fail closed', () => {
    const edits = [
      QUY_TAC_NHAP_HOC.slice(0, 1),
      [...QUY_TAC_NHAP_HOC, QUY_TAC_NHAP_HOC[0]!],
      QUY_TAC_NHAP_HOC.map((x) => ({ ...x, nguon: [] })),
      QUY_TAC_NHAP_HOC.map((x) => ({ ...x, nguon: x.nguon.map((z) => ({ ...z, trang: 847 })) })),
      QUY_TAC_NHAP_HOC.map((x) => ({
        ...x,
        nguon: x.nguon.map((z) => ({ ...z, tenGoc: '冠帶' })),
      })),
      QUY_TAC_NHAP_HOC.map((x) => ({ ...x, tacDong: TacDongDungSu.KY })),
      QUY_TAC_NHAP_HOC.map((x) => ({ ...x, congViec: 'CUOI_HOI' as const })),
      QUY_TAC_NHAP_HOC.map((x) => ({
        ...x,
        dieuKien: { loai: 'TRUC' as const, truc: ThapNhiTruc.DINH },
      })),
    ];
    for (const changed of edits) {
      expect(() => chungNhanTronMenhDeNguonQ11(source, changed as typeof QUY_TAC_NHAP_HOC)).toThrow(
        /Q11/,
      );
    }
    const wrong = { ...source, trangHanMoDau: '11a' };
    expect(() => chungNhanTronMenhDeNguonQ11(wrong, QUY_TAC_NHAP_HOC)).toThrow(/Q11/);
    // §16 is now an original 18-Yi/13-Ji certified vertical.
    // A forged empty rule list must FAIL CLOSED, not be accepted as
    // an incomplete but harmless unverified section.
    expect(() => chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[15]!, [])).toThrow(/Q11/);
  });

  it('forged/removal of a whole-source certificate is rejected by shared Q10/Q11 consistency', () => {
    const date = '2026-11-29',
      b = result(date),
      canChi = lich.tinhCanChiNgay(date);
    const original = row(b).chungNhanTronMenhDeNguon!;
    const month = b.q10.ngay.chiThangTaiGiuaNgay;
    const factors = factor.tinh({
      chiThang: month,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const fakes = [
      null,
      { ...original, daKhoaVanBanHaiChungBan: false },
      { ...original, duocKetLuanNgay: true },
      { ...original, chuHanKy: '忌月破' },
      { ...original, chuHanNen: '宜成日' },
      { ...original, soMenhDeKyGoc: 1 },
      { ...original, cacMenhDeNen: original.cacMenhDeNen.slice(0, 1) },
      {
        ...original,
        cacMenhDeNen: original.cacMenhDeNen.map((x) => ({
          ...x,
          ketQuaDieuKien: 'KHOP_DIEU_KIEN',
        })),
      },
    ];
    for (const forgedCertificate of fakes) {
      const fake = structuredClone(b);
      Object.assign(fake.q11.theoMuc[16]!, { chungNhanTronMenhDeNguon: forgedCertificate });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, factors)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
    const other = structuredClone(b);
    Object.assign(other.q11.theoMuc[15]!, { chungNhanTronMenhDeNguon: original });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(other, canChi, factors)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  });

  it('date→activity and activity→date project the SAME certified source section with 1 factor pass/day', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((context: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
      factor.tinh(context),
    );
    const views = traChungCuHaiChieuQ11(
      dates,
      zone,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_17',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(views.theoViec?.chiTietChungCuTheoNgay).toHaveLength(dates.length);
    expect(views.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
    for (const [i, day] of views.theoNgay.entries()) {
      const c = views.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan;
      const rowByUse = views.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      expect(c).toBe(rowByUse.chungNhanTronMenhDeNguon);
      if (c?.daKhoaToanBoMucQ11TrongNgay) {
        expect(day.mucDaKhoaTronNguonQ11).toContain(rowByUse);
        expect(c.chuHanKy).toBe('忌無');
      } else expect(day.mucDaKhoaTronNguonQ11).not.toContain(rowByUse);
      expect(c?.duocKetLuanNgay).toBe(false);
    }
    expect(views).not.toHaveProperty('ngayTot');
  }, 20000);
});
