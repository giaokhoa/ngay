import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { THAP_NHI_TRUC_THEO_THU_TU, ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  layNguyenVanHanMucQ11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { kiemTraTinhNhatQuanNguonQ10Q11 } from './q10-q11-source-consistency';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const sec = DANH_MUC_73_DUNG_SU_Q11[37]!;
const zone = 'Asia/Ho_Chi_Minh';
const read = (date: string, z = zone) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const row = (b: ReturnType<typeof read>) => b.q11.theoMuc[37]!;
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

describe('D4 source-first unmapped ORIGINAL Q11 §38 針刺: text-locked 血支 / source-matched 血忌 Q6/Q9, no date verdict', () => {
  it('locks exact printed Việt p854 / Hán WYG_011-16b and Hán final 無宜日, without manufacturing a vertical', () => {
    expect(sec).toMatchObject({
      so: 38,
      maMucNguon: 'Q11:SECTION_38',
      tenHan: '針刺',
      tieuDeHan: '針刺',
      trangHanMoDau: '16b',
      coVerticalHienTai: false,
    });
    expect(sec.maVerticalHienTai).toBeUndefined();
    expect(layNguyenVanHanMucQ11(sec.maMucNguon)).toMatchObject({
      nenHan: null,
      kyHan: '忌血支血忌',
      tieuDeHan: '針刺',
    });
    expect(LOI_KET_CHUNG_HAN_Q11).toContain('療目針刺無宜日');
    expect(layDauHieuNguPhapHanMucQ11(sec.maMucNguon)?.khongCoDongNenRieng).toBe(true);
    const proof = chungNhanTronMenhDeNguonQ11(sec, [])!;
    expect(proof).toMatchObject({
      maMucNguon: 'Q11:SECTION_38',
      trangViet: 854,
      trangHanMoDau: '16b',
      chuHanNen: null,
      chuHanKy: '忌血支血忌',
      soMenhDeKyGoc: 2,
      cacMenhDeNen: [],
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      trangThai: 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      duocKetLuanNgay: false,
    });
    expect(proof.cacMenhDeKy).toEqual([
      {
        chuHan: '血支',
        loai: 'YEU_TO',
        maYeuTo: MaYeuTo.HUYET_CHI,
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
      {
        chuHan: '血忌',
        loai: 'CHUA_KHOA',
        maDieuKienNguon: 'Q11:SECTION_38:血忌',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      },
    ]);
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof).not.toHaveProperty('maVerticalHienTai');
  });

  it('12 original seasonal month branches ×60 sexagenary days: Q4 血支=Bế and Q6/Q9 血忌 independently match each other', () => {
    let closed = 0,
      other = 0;
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const pair = { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! };
        const offset =
          (DIA_CHI_THEO_THU_TU.indexOf(pair.chi) - DIA_CHI_THEO_THU_TU.indexOf(month) + 12) % 12;
        const officer = THAP_NHI_TRUC_THEO_THU_TU[offset]!;
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: pair.can,
          chiNgay: pair.chi,
          dangThoVuong: false,
        });
        const proof = chungNhanTronMenhDeNguonQ11(sec, [], {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: pair,
          yeuTo,
        })!;
        const isClosed = officer === ThapNhiTruc.BE;
        expect(proof.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          isClosed ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        const sourceBlood: Record<DiaChi, DiaChi> = {
          [DiaChi.DAN]: DiaChi.SUU,
          [DiaChi.MAO]: DiaChi.MUI,
          [DiaChi.THIN]: DiaChi.DAN,
          [DiaChi.TI]: DiaChi.THAN,
          [DiaChi.NGO]: DiaChi.MAO,
          [DiaChi.MUI]: DiaChi.DAU,
          [DiaChi.THAN]: DiaChi.THIN,
          [DiaChi.DAU]: DiaChi.TUAT,
          [DiaChi.TUAT]: DiaChi.TI,
          [DiaChi.HOI]: DiaChi.HOI,
          [DiaChi.TY]: DiaChi.NGO,
          [DiaChi.SUU]: DiaChi.TY,
        };
        expect(proof.cacMenhDeKy[1]?.ketQuaDieuKien).toBe(
          pair.chi === sourceBlood[month] ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(proof.cacMenhDeNen).toEqual([]);
        expect(proof.daKhoaToanBoMucQ11TrongNgay).toBe(true);
        expect(proof.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        expect(proof.duocKetLuanNgay).toBe(false);
        if (isClosed) closed++;
        else other++;
      }
    }
    expect(closed).toBe(60);
    expect(other).toBe(660);
  }, 20000);

  it('365 real dates retain 7 bilingual original-source texts; §38 alone remains unknown while §30/48 are dated', () => {
    let seenClosed = 0,
      seenOther = 0,
      seenJie = 0;
    for (let i = 0; i < 365; i++) {
      const date = congNgayDanSu('2026-01-01', i);
      const b = read(date),
        actual = row(b),
        cert = actual.chungNhanTronMenhDeNguon!;
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      expect(cert.daKhoaVanBanHaiChungBan).toBe(true);
      const changing = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
      expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(!changing);
      expect(cert.cacMenhDeNen).toEqual([]);
      expect(cert.cacMenhDeKy[1]?.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU').toBe(changing);
      expect(actual.nenCoChungCu).toEqual([]);
      expect(actual.kyCoChungCu).toEqual([]);
      expect(actual.soRuleChuaDuNguon).toBe(0);
      expect(b.soLanTinhYeuToNgay).toBe(1);
      expect(actual.daKhoaToanBoMucQ11).toBe(false);
      if (b.q10.ngay.tietKhiDoiChiThangTrongNgay.length) {
        seenJie++;
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.cacMenhDeKy[0]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
      } else {
        expect(cert.trangThai).toBe('DA_KHOA_MENH_DE_TRONG_NGAY');
        const known = b.q10.ngay.trucTaiGiuaNgay === ThapNhiTruc.BE;
        expect(cert.cacMenhDeKy[0]?.ketQuaDieuKien).toBe(
          known ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        if (known) seenClosed++;
        else seenOther++;
      }
      expect(b).not.toHaveProperty('ngayTot');
    }
    expect(seenClosed).toBeGreaterThan(0);
    expect(seenOther).toBeGreaterThan(0);
    expect(seenJie).toBeGreaterThan(0);
  }, 90000);

  it('12 month-changing Jie × three IANA time zones: both source Ji conditions remain unresolved for entire day', () => {
    for (const z of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z);
        const b = read(date, z),
          cert = row(b).chungNhanTronMenhDeNguon!;
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        expect(cert.trangThai).toBe('CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET');
        expect(cert.cacMenhDeKy.every((x) => x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU')).toBe(true);
        expect(cert.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(cert.duocKetLuanNgay).toBe(false);
        expect(row(b).nenCoChungCu).toEqual([]);
        expect(row(b).kyCoChungCu).toEqual([]);
      }
    }
  }, 20000);

  it('fake Q4 Huyết Chi factor, altered provenance, or added activity rule cannot promote an unmapped original source', () => {
    const month = DiaChi.TUAT;
    const sex = { can: THIEN_CAN_THEO_THU_TU[0]!, chi: DiaChi.MAO };
    const yeuTo = factors.tinh({
      chiThang: month,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: false,
    });
    const contextual = {
      chiThangTheoTiet: month,
      tietKhiDoiChiThangTrongNgay: [],
      canChiNgay: sex,
      yeuTo,
    };
    const original = chungNhanTronMenhDeNguonQ11(sec, [], contextual)!;
    expect(original.cacMenhDeKy[1]?.ketQuaDieuKien).not.toBe('CHUA_DU_CHUNG_CU');
    const matches = yeuTo.filter((x) => x.ma === MaYeuTo.HUYET_CHI);
    const omitted = yeuTo.filter((x) => x.ma !== MaYeuTo.HUYET_CHI);
    if (matches.length)
      expect(() => chungNhanTronMenhDeNguonQ11(sec, [], { ...contextual, yeuTo: omitted })).toThrow(
        /Q11/,
      );
    else
      expect(() =>
        chungNhanTronMenhDeNguonQ11(sec, [], {
          ...contextual,
          yeuTo: [
            ...yeuTo,
            {
              ma: MaYeuTo.HUYET_CHI,
              loai: yeuTo[0]!.loai,
              nguon: yeuTo[0]!.nguon,
            } as (typeof yeuTo)[number],
          ],
        }),
      ).toThrow(/Q11/);
    expect(() =>
      chungNhanTronMenhDeNguonQ11(sec, [], { ...contextual, yeuTo: undefined }),
    ).not.toThrow();
    expect(
      chungNhanTronMenhDeNguonQ11(sec, [], {
        ...contextual,
        yeuTo: undefined,
      })?.daKhoaToanBoMucQ11TrongNgay,
    ).toBe(false); // Q4 血支 still needs factor evidence even if Q6/Q9 血忌 position is known
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...sec, coVerticalHienTai: true }, [], contextual),
    ).toThrow(/Q11/);
    expect(() => chungNhanTronMenhDeNguonQ11({ ...sec, tenHan: '療目' }, [], contextual)).toThrow(
      /Q11/,
    );
    expect(() =>
      chungNhanTronMenhDeNguonQ11(
        { ...sec, maVerticalHienTai: 'CHUA_MAT' as typeof sec.maVerticalHienTai },
        [],
        contextual,
      ),
    ).toThrow(/Q11/);
  });

  it('forged completed §38 status, missing Huyết Kị, replaced text or false source identity are rejected by the shared Q10/Q11 day gate', () => {
    const date = '2026-11-29',
      b = read(date),
      sex = lich.tinhCanChiNgay(date);
    const original = row(b).chungNhanTronMenhDeNguon!;
    const factorsAgain = factors.tinh({
      chiThang: b.q10.ngay.chiThangTaiGiuaNgay,
      canNgay: sex.can,
      chiNgay: sex.chi,
      dangThoVuong: b.thoVuong.dangThoVuong,
    });
    const attacks = [
      null,
      { ...original, daKhoaToanBoMucQ11TrongNgay: false },
      { ...original, trangThai: 'CHUA_CO_ORACLE_DINH_NGAY_YEU_TO' },
      { ...original, chuHanNen: '宜針刺' },
      { ...original, chuHanKy: '忌血支' },
      { ...original, soMenhDeKyGoc: 1 },
      { ...original, cacMenhDeKy: original.cacMenhDeKy.slice(0, 1) },
      {
        ...original,
        cacMenhDeKy: original.cacMenhDeKy.map((x) => ({
          ...x,
          ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
        })),
      },
      {
        ...original,
        cacMenhDeNen: [
          { chuHan: '任意', loai: 'TRUC', truc: 'KHAI', ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
        ],
      },
      { ...original, maMucNguon: 'Q11:SECTION_37' },
    ];
    for (const forged of attacks) {
      const changed = structuredClone(b);
      Object.assign(row(changed), { chungNhanTronMenhDeNguon: forged });
      expect(() => kiemTraTinhNhatQuanNguonQ10Q11(changed, sex, factorsAgain)).toThrow(
        'Q11 có chứng nhận toàn mệnh đề giả',
      );
    }
  });

  it('§38 date→use and use→dates share the SAME source-only object and one factor pass/day, not a new vertical', () => {
    const dates = Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
    const spy = vi.fn((x: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(x));
    const views = traChungCuHaiChieuQ11(
      dates,
      zone,
      {
        lich,
        yeuTo: { tinh: spy },
        quyTac: rules,
      },
      'Q11:SECTION_38',
    );
    expect(spy).toHaveBeenCalledTimes(dates.length);
    expect(views.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates);
    expect(views.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
    expect(views.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
    for (const [i, date] of views.theoNgay.entries()) {
      const fromUse = views.theoViec!.chiTietChungCuTheoNgay[i]!.mucNguon;
      const source = views.theoViec!.chungNhanNguonQ11TheoNgay[i]!.chungNhan!;
      expect(source).toBe(fromUse.chungNhanTronMenhDeNguon);
      expect(source.cacMenhDeNen).toEqual([]);
      expect(source.cacMenhDeKy).toHaveLength(2);
      expect(source.daKhoaVanBanHaiChungBan).toBe(true);
      const wholeDay = source.daKhoaToanBoMucQ11TrongNgay;
      expect(wholeDay).toBe(
        source.cacMenhDeKy.every((clause) => clause.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'),
      );
      if (wholeDay) expect(date.mucDaKhoaTronNguonQ11).toContain(fromUse);
      else expect(date.mucDaKhoaTronNguonQ11).not.toContain(fromUse);
      expect(source.duocKetLuanNgay).toBe(false);
    }
  }, 20000);
});
