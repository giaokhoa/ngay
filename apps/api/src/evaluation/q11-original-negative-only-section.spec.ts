import { describe, expect, it, vi } from 'vitest';

import { QUY_TAC_CHUA_MAT } from '../activities/chua-mat-rules';
import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { THAP_NHI_TRUC_THEO_THU_TU, ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  layNguyenVanHanMucQ11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const sec = DANH_MUC_73_DUNG_SU_Q11[36]!;
const zone = 'Asia/Ho_Chi_Minh';
const read = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (out: ReturnType<typeof read>) => out.q11.theoMuc[36]!;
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

describe('D4 — §37 療目 has NO ORIGINAL 宜, EXACTLY ONE 忌閉日; no inverted Yi or day verdict', () => {
  it('the full original bilingual Q11 text and Hán last-note 無宜日 are locked, not an empty Yes interpreted as No', () => {
    const han = layNguyenVanHanMucQ11('Q11:SECTION_37')!;
    expect(han).toMatchObject({
      tieuDeHan: '療目',
      trangHanMoDau: '16b',
      nenHan: null,
      kyHan: '忌閉日',
    });
    expect(sec.maVerticalHienTai).toBe('CHUA_MAT');
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('療目針刺無宜日');
    expect(layDauHieuNguPhapHanMucQ11('Q11:SECTION_37')).toMatchObject({
      khongCoDongNenRieng: true,
      khongCoDongKiRieng: false,
    });
    expect(layDauHieuNguPhapHanMucQ11('Q11:SECTION_37')?.dauHieu).toContainEqual(
      expect.objectContaining({
        loai: 'KHONG_CO_DONG_NEN_RIENG',
        chuHanNguon: '療目針刺無宜日',
        phia: 'LOI_KET_CHUNG',
      }),
    );
    expect(QUY_TAC_CHUA_MAT).toHaveLength(1);
    expect(QUY_TAC_CHUA_MAT[0]!.tacDong).toBe(TacDongDungSu.KY);
    expect(QUY_TAC_CHUA_MAT[0]!.dieuKien).toEqual({ loai: 'TRUC', truc: ThapNhiTruc.BE });
    expect(QUY_TAC_CHUA_MAT[0]!.nguon).toEqual([
      expect.objectContaining({
        loaiNguon: 'BAN_VIET',
        tap: 1,
        trang: 854,
        quyen: 11,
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
    ]);
    const proof = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CHUA_MAT)!;
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_37',
      tenHan: '療目',
      trangHanMoDau: '16b',
      trangViet: 854,
      chuHanNen: null,
      chuHanKy: '忌閉日',
      cacMenhDeNen: [],
      soMenhDeKyGoc: 1,
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
    });
    expect(proof.cacMenhDeKy).toEqual([
      { chuHan: '閉日', loai: 'TRUC', truc: ThapNhiTruc.BE, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' },
    ]);
    expect(proof).not.toHaveProperty('ngayTot');
  });

  it('12 Chi tháng × 60 Can Chi: source original negative-only Bế exactly, no artificial Nên', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const officer = THAP_NHI_TRUC_THEO_THU_TU[offset]!;
        const cert = chungNhanTronMenhDeNguonQ11(sec, QUY_TAC_CHUA_MAT, {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: pair,
        })!;
        expect(cert.cacMenhDeNen).toEqual([]);
        expect(cert.cacMenhDeKy.map((c) => c.ketQuaDieuKien)).toEqual([
          officer === ThapNhiTruc.BE ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        ]);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('365 real dates preserve complete original §37 negative-only Ky, including NON-Bế days with zero Yi', () => {
    let be = 0,
      nonBe = 0,
      transitions = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const day = read(date),
        q37 = row(day);
      const cert = q37.chungNhanTronMenhDeNguon!;
      expect(cert).toBeDefined();
      expect(day.q11.theoMuc.filter((r) => r.chungNhanTronMenhDeNguon !== null)).toHaveLength(13);
      expect(cert.cacMenhDeNen).toEqual([]);
      expect(q37.nenCoChungCu).toEqual([]);
      expect(cert.soMenhDeKyGoc).toBe(1);
      expect(cert.chuHanNen).toBeNull();
      expect(cert.chuHanKy).toBe('忌閉日');
      expect(q37.soRuleChuaDuNguon).toBe(0);
      expect(day.soLanTinhYeuToNgay).toBe(1);
      expect(cert.duocKetLuanNgay).toBe(false);
      expect(q37.daKhoaToanBoMucQ11).toBe(false);
      if (day.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        transitions++;
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(q37.kyCoChungCu).toEqual([]);
      } else {
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        const closed = day.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.BE;
        expect(cert.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          closed ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(q37.kyCoChungCu.map((x) => x.maTruc)).toEqual(closed ? [ThapNhiTruc.BE] : []);
        if (closed) be++;
        else nonBe++;
      }
      expect(day).not.toHaveProperty('ngayTot');
    }
    expect(be).toBeGreaterThan(0);
    expect(nonBe).toBeGreaterThan(0);
    expect(transitions).toBeGreaterThan(0);
  }, 20000);

  it('12 changing Jie × 3 IANA zones: a midday NON-Bế does not prove a whole-day absence of this source Ji', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const day = read(date, z),
          q37 = row(day),
          cert = q37.chungNhanTronMenhDeNguon!;
        expect(day.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert).toMatchObject({
          chuHanNen: null,
          chuHanKy: '忌閉日',
          daKhoaVanBanHaiChungBan: true,
          daKhoaToanBoMucQ11TrongNgay: false,
          duocKetLuanNgay: false,
        });
        expect(cert.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(q37.kyCoChungCu).toEqual([]);
        expect(q37.nenCoChungCu).toEqual([]);
        expect(day.soLanTinhYeuToNgay).toBe(1);
      }
    }
  }, 20000);

  it('source mutation, fake positive Yi, missing/extra Ji or wrong bilingual proof FAIL CLOSED', () => {
    const originals = [
      [],
      [...QUY_TAC_CHUA_MAT, ...QUY_TAC_CHUA_MAT],
      QUY_TAC_CHUA_MAT.map((x) => ({ ...x, tacDong: TacDongDungSu.NEN })),
      QUY_TAC_CHUA_MAT.map((x) => ({ ...x, nguon: [] })),
      QUY_TAC_CHUA_MAT.map((x) => ({ ...x, nguon: x.nguon.map((r) => ({ ...r, trang: 855 })) })),
      QUY_TAC_CHUA_MAT.map((x) => ({ ...x, nguon: x.nguon.map((r) => ({ ...r, quyen: 10 })) })),
      QUY_TAC_CHUA_MAT.map((x) => ({
        ...x,
        nguon: x.nguon.map((r) => ({ ...r, tenGoc: '針刺' })),
      })),
      QUY_TAC_CHUA_MAT.map((x) => ({
        ...x,
        dieuKien: { loai: 'TRUC' as const, truc: ThapNhiTruc.TRU },
      })),
    ];
    for (const broken of originals) {
      expect(() => chungNhanTronMenhDeNguonQ11(sec, broken)).toThrow(/Q11/);
    }
    expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '針刺' }, QUY_TAC_CHUA_MAT)).toThrow(
      /Q11/,
    );
    expect(chungNhanTronMenhDeNguonQ11(DANH_MUC_73_DUNG_SU_Q11[37]!, [])).toMatchObject({
      maMucNguon: 'Q11:SECTION_38',
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
  });

  it('a forged certificate introducing Yi or hiding Ji is rejected independently by the Q10/Q11 gate', () => {
    const date = '2026-11-29';
    const b = read(date),
      canChi = lich.tinhCanChiNgay(date);
    const sourceFactors = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: canChi.can,
      chiNgay: canChi.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const cert = row(b).chungNhanTronMenhDeNguon!;
    const forged = [
      null,
      { ...cert, chuHanNen: '' },
      { ...cert, chuHanNen: '宜開日' },
      { ...cert, chuHanKy: '忌無' },
      { ...cert, soMenhDeKyGoc: 0 },
      {
        ...cert,
        cacMenhDeNen: [
          {
            chuHan: '開日',
            loai: 'TRUC',
            truc: ThapNhiTruc.KHAI,
            ketQuaDieuKien: 'KHOP_DIEU_KIEN',
          },
        ],
      },
      { ...cert, cacMenhDeKy: [] },
      { ...cert, duocKetLuanNgay: true },
      {
        ...cert,
        cacMenhDeKy: cert.cacMenhDeKy.map((x) => ({ ...x, ketQuaDieuKien: 'CHUA_DU_CHUNG_CU' })),
      },
    ];
    for (const changed of forged) {
      const fake = structuredClone(b);
      Object.assign(row(fake), { chungNhanTronMenhDeNguon: changed });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(fake, canChi, sourceFactors)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
    const swapped = structuredClone(b);
    Object.assign(swapped.q11.theoMuc[37]!, { chungNhanTronMenhDeNguon: cert });
    expect(() => kiemTraTinhNhatQuanNguonQ10Q11(swapped, canChi, sourceFactors)).toThrow(
      'Q11 có chứng nhận toàn mệnh đề giả',
    );
  });

  it('one Q11 §37 source object powers BOTH date→use and use→dates, one factor pass/day', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const views = traChungCuHaiChieuQ11(
      dates,
      zone,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_37',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(views.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
    for (const [i, day] of views.theoNgay.entries()) {
      const fromUse = views.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const cert = views.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan;
      expect(cert).toBe(fromUse.chungNhanTronMenhDeNguon);
      expect(cert?.cacMenhDeNen).toEqual([]);
      if (cert?.daKhoaToanBoMucQ11TrongNgay) {
        expect(day.mucDaKhoaTronNguonQ11).toContain(fromUse);
      } else expect(day.mucDaKhoaTronNguonQ11).not.toContain(fromUse);
      expect(cert?.duocKetLuanNgay).toBe(false);
    }
  }, 20000);
});
