import { describe, expect, it, vi } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { LoaiNguon } from '../sources/source-reference';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { traChungCuHaiChieuQ11 } from './q11-dual-source-query';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const terms = new TinhTietKhiService();
const lich = new TinhLichService(terms, new TinhThoVuongService(terms));
const factors = new TinhYeuToNgayService();
const quyTac = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const dates = () => Array.from({ length: 30 }, (_, i) => congNgayDanSu('2026-11-01', i));
const services = { lich, yeuTo: factors, quyTac };
const tra = (days: readonly string[], maMucNguon?: string, tz = zone) =>
  traChungCuHaiChieuQ11(days, tz, services, maMucNguon);

describe('D4 book-led: ngày→chứng cứ việc và việc→ngày cùng MỘT nguồn Q11 73 mục', () => {
  it('cả tháng 11: đúng 30 lần tính thần sát cho 30 ngày, một chỉ mục/1 ngày', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(dates(), zone, { lich, yeuTo: { tinh: call }, quyTac });
    expect(call).toHaveBeenCalledTimes(30);
    expect(result.theoNgay).toHaveLength(30);
    expect(result.theoViec).toBeNull();
    expect(result.theoNgay.map((x) => x.ngayDanSu)).toEqual(dates());
    expect(
      result.theoNgay.every(
        (x) =>
          x.soMucChuaCoQuyTacNguon === 35 && x.trangThai === 'CHUNG_CU_TUNG_RULE_Q11_CHUA_CAN_Q10',
      ),
    ).toBe(true);
    expect(result.phamVi).toBe('SHADOW_HAI_CHIEU_Q11_CHUNG_CU_NGUON_KHONG_CHON_NGAY');
    expect(result).not.toHaveProperty('ngayTot');
    expect(result).not.toHaveProperty('xepLoai');
    expect(result).not.toHaveProperty('duDieuKienChonNgay');
  });

  it('Q11 §§53/68/69/70 show the same unknown Q5 after-earth source in both directions with one factor pass', () => {
    const days = ['2026-04-16', '2026-04-17', '2026-04-18', '2026-04-19'] as const;
    const expectedRegions = [
      'NGOAI_18_NGAY_THO_VUONG',
      'NGAY_DAU_18_NGAY',
      'SAU_NGAY_DAU_TRUOC_LAP',
      'SAU_NGAY_DAU_TRUOC_LAP',
    ];
    for (const id of ['53', '68', '69', '70']) {
      const code = 'Q11:SECTION_' + id;
      const once = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const result = traChungCuHaiChieuQ11(
        days,
        zone,
        { lich, yeuTo: { tinh: once }, quyTac },
        code,
      );
      expect(once).toHaveBeenCalledTimes(4);
      expect(result.theoNgay.map((row) => row.ranhMauThuongQ5.vungRanh)).toEqual(expectedRegions);
      for (let i = 0; i < days.length; i++) {
        const witness = result.theoViec?.ranhMauThuongQ5TheoNgay[i]?.chungCu;
        expect(witness).toEqual(result.theoNgay[i]?.ranhMauThuongQ5);
        const rank = result.theoViec?.thuTuMauThuongQ10TheoNgay[i]?.chungCu;
        expect(rank).toEqual(result.theoNgay[i]?.thuTuMauThuongQ10);
        expect(rank).toMatchObject({
          banHanQ10: 'Q10:WYG_010-10b..11a',
          kyHanQ10: '己午',
          kyHanQ5: '巳午',
          chuVietQ10: 'Tị Ngọ',
          duocPhepGhiNhanMauThuongQ11: false,
          duocPhepCanCatHungQ10: false,
          duocKetLuanNgay: false,
        });
        expect(witness).toMatchObject({
          maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
          ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
          duocPhepGhiNhanNhanToQ11: false,
          duocPhepKetLuanNgay: false,
        });
        expect(
          result.theoViec?.chiTietChungCuTheoNgay[i]?.mucNguon.nenCoChungCu.some(
            (trace) => trace.maYeuTo === MaYeuTo.MAU_THUONG,
          ),
        ).toBe(false);
      }
      expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(days);
      expect(result).not.toHaveProperty('ngayTot');
    }
    expect(
      tra(['2026-04-17'], 'Q11:SECTION_27').theoViec?.ranhMauThuongQ5TheoNgay[0]?.chungCu,
    ).toBeNull();
    expect(
      tra(['2026-04-17'], 'Q11:SECTION_27').theoViec?.thuTuMauThuongQ10TheoNgay[0]?.chungCu,
    ).toBeNull();
  });

  it('Q11 §27 Bất Tương disputes are identical in date→activity and activity→date, no extra factor pass', () => {
    const days = ['2026-09-16', '2026-09-17', '2026-09-18'] as const;
    const calls = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const both = traChungCuHaiChieuQ11(
      days,
      zone,
      { lich, yeuTo: { tinh: calls }, quyTac },
      'Q11:SECTION_27',
    );
    expect(calls).toHaveBeenCalledTimes(3);
    expect(both.theoNgay[0]?.gioiHanBatTuongQ4?.maLyDo).toBe('CHU_HAN_KHONG_THANH_CAN_CHI');
    for (let i = 0; i < days.length; i++) {
      expect(both.theoViec?.gioiHanBatTuongQ4TheoNgay[i]?.chungCu).toEqual(
        both.theoNgay[i]?.gioiHanBatTuongQ4,
      );
    }
    expect(both.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(days);
    // A different Yi clause may match this day. The BLOCK applies ONLY
    // to disputed 不將; it cannot delete independent source-positive Yi.
    const selected = both.theoViec?.chiTietChungCuTheoNgay[0]?.mucNguon;
    expect(selected?.nenCoChungCu.some((row) => row.maYeuTo === MaYeuTo.BAT_TUONG)).toBe(false);
    expect(selected?.nenCoChungCu.some((row) => row.maYeuTo !== MaYeuTo.BAT_TUONG)).toBe(true);
    expect(both).not.toHaveProperty('ngayTot');
    expect(both).not.toHaveProperty('ngayXau');
    const unrelated = tra(['2026-09-16'], 'Q11:SECTION_72');
    expect(unrelated.theoViec?.gioiHanBatTuongQ4TheoNgay[0]?.chungCu).toBeNull();
  });

  it('việc §72 An táng→ngày: cùng witness nguồn Nên/Kị, KHÔNG danh sách ngày tốt', () => {
    const result = tra(dates(), 'Q11:SECTION_72');
    const oneBookRows = result.theoNgay;
    expect(result.theoViec?.tenHan).toBe('安葬');
    const positiveYi = oneBookRows
      .filter((x) => x.maMucCoChungCuNenNguon.includes('Q11:SECTION_72'))
      .map((x) => x.ngayDanSu);
    const positiveJi = oneBookRows
      .filter((x) => x.maMucCoChungCuKyNguon.includes('Q11:SECTION_72'))
      .map((x) => x.ngayDanSu);
    expect(result.theoViec?.ngayCoChungCuNenNguon).toEqual(positiveYi);
    expect(result.theoViec?.ngayCoChungCuKyNguon).toEqual(positiveJi);
    expect(positiveYi.length).toBeGreaterThan(0);
    expect(positiveJi.length).toBeGreaterThan(0);
    expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates());
    expect(result.theoViec?.chiTietChungCuTheoNgay).toHaveLength(30);
    expect(result.theoViec).not.toHaveProperty('ngayTot');
    expect(result.theoViec).not.toHaveProperty('ngayXau');
  });

  it('hai chiều truy xuất đúng cùng chỉ mục §64 捕捉 (Chấp/Thu và Vãng vong)', () => {
    const result = tra(dates(), 'Q11:SECTION_64');
    expect(result.theoViec?.tenHan).toBe('捕捉');
    const yin = result.theoViec!.ngayCoChungCuNenNguon;
    const ki = result.theoViec!.ngayCoChungCuKyNguon;
    expect(yin.length).toBeGreaterThan(0);
    expect(ki.length).toBeGreaterThan(0);

    const expected = dates().filter((date) => {
      const b = lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, quyTac);
      return b.q11.maMucCoNenChungCu.includes('Q11:SECTION_64');
    });
    expect(yin).toEqual(expected);
    // Even if a date appears in BOTH Yi and Ji source groups, no day verdict.
    expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates());
    expect(ki.every((d) => dates().includes(d))).toBe(true);
  });

  it('35 mục chưa có vertical (ví dụ 宣政事 §12) vẫn nhận được tra ngược nhưng UNKNOWN', () => {
    const result = tra(dates(), 'Q11:SECTION_12');
    expect(result.theoViec?.tenHan).toBe('宣政事');
    expect(result.theoViec?.ngayCoChungCuNenNguon).toEqual([]);
    expect(result.theoViec?.ngayCoChungCuKyNguon).toEqual([]);
    expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates());
    expect(result.theoNgay.every((x) => x.soMucChuaCoQuyTacNguon === 35)).toBe(true);
    expect(
      result.theoViec?.chiTietChungCuTheoNgay.every(
        (x) =>
          x.mucNguon.nenCoChungCu.length === 0 &&
          x.mucNguon.kyCoChungCu.length === 0 &&
          x.mucNguon.daKhoaToanBoMucQ11 === false,
      ),
    ).toBe(true);
    expect(result).not.toHaveProperty('khongNen');
  });

  it('hai chiều giữ nguyên từng rule và nguồn Việt–Hán; 30 ngày vẫn chỉ 30 lượt factor', () => {
    const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
    const result = traChungCuHaiChieuQ11(
      dates(),
      zone,
      { lich, yeuTo: { tinh: call }, quyTac },
      'Q11:SECTION_72',
    );
    expect(call).toHaveBeenCalledTimes(30);
    let soVetCoNguon = 0;
    for (const ngay of result.theoNgay) {
      const traces = ngay.chiTietMucCoChungCuNguon;
      expect(traces.map((x) => x.maMucNguon)).toEqual([
        ...new Set(traces.map((x) => x.maMucNguon)),
      ]);
      expect(traces.filter((x) => x.nenCoChungCu.length > 0).map((x) => x.maMucNguon)).toEqual(
        ngay.maMucCoChungCuNenNguon,
      );
      expect(traces.filter((x) => x.kyCoChungCu.length > 0).map((x) => x.maMucNguon)).toEqual(
        ngay.maMucCoChungCuKyNguon,
      );
      for (const muc of traces) {
        expect(muc.daKhoaToanBoMucQ11).toBe(false);
        for (const vet of [...muc.nenCoChungCu, ...muc.kyCoChungCu]) {
          soVetCoNguon++;
          expect(vet.maRule).toBeTruthy();
          const q11Refs = vet.nguonQ11.filter((ref) => ref.quyen === 11);
          const otherRefs = vet.nguonQ11.filter((ref) => ref.quyen !== 11);
          if (
            muc.maMucNguon === 'Q11:SECTION_60' &&
            vet.maRule === 'TRANG_TRI_TUONG_NEN_BINH_NHAT'
          ) {
            // Exact Việt T1 p859 OMITS the Yi 平日 line. Only the
            // independent Hán Q11 22b and Hán Q10 19a attest it.
            // A fabricated Vietnamese Yi reference would be unsound.
            expect(q11Refs).toEqual([
              expect.objectContaining({
                quyen: 11,
                loaiNguon: LoaiNguon.HAN_BAN,
                tenGoc: '修飾垣墻',
                daXacMinh: true,
              }),
            ]);
            expect(q11Refs[0]?.ghiChu).toContain('WYG_011-22b');
            expect(otherRefs).toEqual([
              expect.objectContaining({
                quyen: 10,
                loaiNguon: LoaiNguon.HAN_BAN,
                muc: '平日',
                tenGoc: '平日',
                daXacMinh: true,
              }),
            ]);
            expect(otherRefs[0]?.ghiChu).toContain('WYG_010-19a');
          } else if (muc.maMucNguon === 'Q11:SECTION_01' && vet.maRule === 'TE_TU_NEN_PHUC_SINH') {
            // Hán Q11 has 福生; Việt Q11 p844 omits it. A second
            // independent Hán Q6 table proves the original day method.
            // Never invent a Vietnamese p844 rule citation to make two Q11 refs.
            expect(q11Refs).toEqual([
              expect.objectContaining({
                quyen: 11,
                loaiNguon: LoaiNguon.HAN_BAN,
                tenGoc: '祭祀',
                daXacMinh: true,
              }),
            ]);
            expect(q11Refs[0]?.ghiChu).toContain('WYG_011-6a');
            expect(otherRefs).toEqual([
              expect.objectContaining({
                quyen: 6,
                loaiNguon: LoaiNguon.HAN_BAN,
                muc: '福生',
                tenGoc: '福生',
                daXacMinh: true,
              }),
            ]);
            expect(otherRefs[0]?.ghiChu).toContain('WYG_006-40b..41a');
          } else if (
            muc.maMucNguon === 'Q11:SECTION_19' &&
            vet.maRule === 'XUAT_HANH_Q10_KY_NGUYET_YEM'
          ) {
            // Việt Q11 p849 omits 月厭: Hán Q11 plus two Q10
            // attest the source Ji. Never invent a Việt Q11 ref.
            expect(q11Refs).toEqual([
              expect.objectContaining({
                quyen: 11,
                loaiNguon: LoaiNguon.HAN_BAN,
                tenGoc: '行幸遣使',
                daXacMinh: true,
              }),
            ]);
            expect(q11Refs[0]?.ghiChu).toContain('WYG_011-11a');
            expect(otherRefs).toEqual([
              expect.objectContaining({
                quyen: 10,
                loaiNguon: LoaiNguon.BAN_VIET,
                tap: 1,
                trang: 806,
                tenGoc: '月厭',
                daXacMinh: true,
              }),
              expect.objectContaining({
                quyen: 10,
                loaiNguon: LoaiNguon.HAN_BAN,
                muc: '月厭',
                tenGoc: '月厭',
                daXacMinh: true,
              }),
            ]);
          } else {
            expect(q11Refs).toHaveLength(2);
            expect(q11Refs.every((ref) => ref.daXacMinh && ref.tenGoc === muc.tenHan)).toBe(true);
            expect(q11Refs.map((ref) => ref.loaiNguon)).toContain(LoaiNguon.BAN_VIET);
            expect(q11Refs.map((ref) => ref.loaiNguon)).toContain(LoaiNguon.HAN_BAN);
            if (otherRefs.length) {
              // Exact §18 丑日 Hán Q10 百忌日 separately corroborates
              // the Chi-day source; §60 Yi is handled above.
              expect(muc.maMucNguon).toBe('Q11:SECTION_18');
              expect(vet.maRule).toBe('QUAN_DAI_KY_NGAY_SUU');
              expect(otherRefs).toEqual([
                expect.objectContaining({
                  quyen: 10,
                  loaiNguon: LoaiNguon.HAN_BAN,
                  muc: '百忌日',
                  tenGoc: '丑日忌冠帶',
                  daXacMinh: true,
                }),
              ]);
            }
          }
          if (vet.loaiDieuKien === 'YEU_TO') expect(vet.nguonYeuTo.length).toBeGreaterThan(0);
        }
      }
    }
    expect(soVetCoNguon).toBeGreaterThan(0);

    const details = result.theoViec!.chiTietChungCuTheoNgay;
    expect(details.map((x) => x.ngayDanSu)).toEqual(dates());
    for (const { ngayDanSu, mucNguon } of details) {
      const onDay = result.theoNgay
        .find((x) => x.ngayDanSu === ngayDanSu)!
        .chiTietMucCoChungCuNguon.find((x) => x.maMucNguon === 'Q11:SECTION_72');
      if (mucNguon.nenCoChungCu.length > 0 || mucNguon.kyCoChungCu.length > 0) {
        // Same Q11 evidence object, no recomputation or independently inferred trace.
        expect(onDay).toBe(mucNguon);
      } else {
        expect(onDay).toBeUndefined();
      }
      expect(mucNguon.maMucNguon).toBe('Q11:SECTION_72');
      expect(mucNguon.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual(dates());
    expect(result).not.toHaveProperty('ketLuanNgay');
  });

  it('ngày Lập Xuân nhiều timezone: giữ unknown cho nguyên tố tháng, không suy date verdict', () => {
    for (const tz of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const d = tinhNgayDanSuTaiMuiGio(terms.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN), tz);
      const result = tra([d], 'Q11:SECTION_72', tz);
      const bundle = lapBoChungCuNguonQ10Q11TheoNgay(d, tz, lich, factors, quyTac);
      expect(bundle.q10.nguCan.ngayKhaiPC27?.tinhTrang).toBe('CHUA_XAC_MINH');
      expect(result.theoNgay).toHaveLength(1);
      expect(result.theoNgay[0]?.maMucCoChungCuKyNguon).toEqual(bundle.q11.maMucCoKyChungCu);
      expect(result.theoViec?.ngayChuaDuChungCuKetLuan).toEqual([d]);
      expect(result).not.toHaveProperty('ngayTot');
    }
  });

  it('không chấp nhận trùng, đảo chiều, sai ngày, hoặc hơn 31 ngày trong một trang', () => {
    for (const days of [
      [],
      ['2026-11-02', '2026-11-01'],
      ['2026-11-02', '2026-11-02'],
      ['2026-11-31'],
      Array.from({ length: 32 }, (_, i) => congNgayDanSu('2026-11-01', i)),
    ]) {
      const call = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      expect(() =>
        traChungCuHaiChieuQ11(days, zone, { lich, yeuTo: { tinh: call }, quyTac }),
      ).toThrow();
      expect(call).not.toHaveBeenCalled();
    }
  });

  it('định danh Q11 ngoài 73 mục phải bị từ chối, không tự nở thành mục 74', () => {
    for (const id of ['Q11:SECTION_74', 'Q11:SECTION_00', 'Q11:SECTION_12/ALIAS']) {
      expect(() => tra(['2026-11-29'], id)).toThrow('Mục nguồn Q11 không thuộc 73 đề mục');
    }
    expect(() => tra(['2026-11-29'], 'Q11:SECTION_72', '')).toThrow('Thiếu múi giờ IANA');
  });

  it('thiếu yếu tố thật (Vãng vong) trong factor-service => toàn truy vấn fail closed', () => {
    const wanted = dates().find((date) => {
      const when = taoThoiDiemGiuaNgayTaiMuiGio(date, zone);
      const month = lich.tinhChiThangTaiThoiDiem(when);
      const sexagenary = lich.tinhCanChiNgay(date);
      return factors
        .tinh({
          chiThang: month,
          chiNgay: sexagenary.chi,
          canNgay: sexagenary.can,
          dangThoVuong: false,
        })
        .some((f) => f.ma === MaYeuTo.VANG_VONG);
    });
    expect(wanted).toBeDefined();
    const missing = {
      tinh: (ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) =>
        factors.tinh(ctx).filter((f) => f.ma !== MaYeuTo.VANG_VONG),
    };
    expect(() =>
      traChungCuHaiChieuQ11(
        [wanted!],
        zone,
        {
          lich,
          yeuTo: missing,
          quyTac,
        },
        'Q11:SECTION_64',
      ),
    ).toThrow('Nguồn Vãng Vong không khớp bảng Q6');
  });
});
