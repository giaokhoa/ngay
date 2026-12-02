/**
 * A5 M3: public J1→J2→J4 source journey/transport source-only acceptance.
 * This tests ACTUAL controller entrypoints; no second evaluator or fake day Yi.
 * The 366-day range tests FIRST and LAST pages without 366 factor passes.
 * Focused integration test executed locally; GitHub CI remains prohibited.
 */
import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { thamDinhRuleHiepKy } from '../sources/hiep-ky-rule-admission';
import { ChungCuNguonQ11CongKhaiController } from '../sources/book-day-evidence.controller';

const Q11 = ['Q11:SECTION_02', 'Q11:SECTION_36', 'Q11:SECTION_55'] as const;
const ZONE = ['Asia/Ho_Chi_Minh', 'Asia/Tokyo', 'America/Los_Angeles'] as const;
function setup() {
  const tiet = new TinhTietKhiService();
  const lich = new TinhLichService(tiet, new TinhThoVuongService(tiet));
  const raw = new TinhYeuToNgayService();
  const call = vi.fn(raw.tinh.bind(raw));
  const c = new ChungCuNguonQ11CongKhaiController(
    lich,
    { tinh: call } as TinhYeuToNgayService,
    new DungSuService(),
  );
  return { c, call };
}

describe('A5 M3 real controller and two-way public day/range/pages remain source-only', () => {
  for (const zone of ZONE) {
    for (const section of Q11) {
      it(`${zone}: ${section} 2-day range same as one-day source projection`, () => {
        const { c, call } = setup();
        const range = c.xemChungCuKhoangTheoViec(section, '2028-02-28', '2028-02-29', zone);
        expect(range.maMucNguon).toBe(section);
        expect(range.soNgay).toBe(2);
        expect(range.muiGio).toBe(zone);
        expect(range.duocKetLuanNgay).toBe(false);
        expect(range.ngayDaDuocChon).toEqual([]);
        expect(range.theoNgay.map((row) => row.ngayDanSu)).toEqual(['2028-02-28', '2028-02-29']);
        expect(call).toHaveBeenCalledTimes(2);

        const day = c.xemChungCuNgay('2028-02-29', zone, section);
        expect(day.ngayDanSu).toBe('2028-02-29');
        expect(day.muiGio).toBe(zone);
        expect(day.duocKetLuanNgay).toBe(false);
        expect(day.chiTietMucDaChon?.maMucNguon).toBe(section);
        expect(day.chiTietMucDaChon?.soDieuKienNenNguon).toBe(
          range.theoNgay[1]?.soDieuKienNenNguonKhop,
        );
        expect(day.chiTietMucDaChon?.soDieuKienKyNguon).toBe(
          range.theoNgay[1]?.soDieuKienKyNguonKhop,
        );
        expect(day.trangThaiNguonNgayPC01.daKhoaCanCatHungVaNgoaiLeQ10).toBe(false);
        expect(day.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
        expect(day.ketQuaLuanSachTheoMuc?.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
      });
    }
  }

  it('supports 366-day search without ranking, skipping blocked days or recomputing all dates', async () => {
    const { c, call } = setup();
    const first = await c.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_36',
      '2028-01-01',
      '2028-12-31',
      'Asia/Ho_Chi_Minh',
      undefined,
      '2',
    );
    const last = await c.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_36',
      '2028-01-01',
      '2028-12-31',
      'Asia/Ho_Chi_Minh',
      '2028-12-31',
      '31',
    );
    expect(first.dong.map((row) => row.ngayIso)).toEqual(['2028-01-01', '2028-01-02']);
    expect(first.conTroTiepTheo).toBe('2028-01-03');
    expect(last.dong.map((row) => row.ngayIso)).toEqual(['2028-12-31']);
    expect(last.conTroTiepTheo).toBeNull();
    expect(call).toHaveBeenCalledTimes(3);
    for (const page of [first, last]) {
      expect(page.ngayDaDuocChon).toEqual([]);
      expect(page.duocPhepXepHangNgay).toBe(false);
      expect(page.ketLuanToanKhoang).toBe('CHUA_DU_ORACLE_Q10_Q11');
      for (const row of page.dong) {
        expect(row.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
        expect(row.ketQua.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
        expect(row.chungCuNguon.trangThaiMucDaChonPC01.daKhoaCanCatHungQ10).toBe(false);
        expect(row.chungCuNguon.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('Jie date and unknown Q11 do not silently become no-rule/selected-day outputs', async () => {
    const { c } = setup();
    const onJie = c.xemChungCuNgay('2026-02-04', 'Asia/Ho_Chi_Minh', 'Q11:SECTION_36');
    expect(onJie.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay).toBe(73);
    expect(onJie.ketQuaLuanSachTheoMuc?.trangThaiChungMinh).toBe('CHUA_KHOA_NGUON');
    const page = await c.xemTrangChungCuKhoangTheoViec(
      'Q11:SECTION_36',
      '2026-02-04',
      '2026-02-04',
    );
    expect(page.dong[0]?.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay).toBe(
      0,
    );
    expect(page.dong[0]?.ketQua.phoChu.loai).toBe('CHUA_KET_LUAN');
  });

  it('rejects forged date, IANA and Q11 identity before reading book evidence', async () => {
    const { c, call } = setup();
    expect(() => c.xemChungCuNgay('2026-02-30', 'Asia/Ho_Chi_Minh')).toThrow();
    expect(() => c.xemChungCuNgay('2026-11-29', 'Invalid/Timezone')).toThrow();
    expect(() => c.xemChungCuNgay('2026-11-29', 'Asia/Ho_Chi_Minh', 'Q11:SECTION_99')).toThrow();
    expect(call).toHaveBeenCalledTimes(0);
    await expect(
      c.xemTrangChungCuKhoangTheoViec(
        'Q11:SECTION_36',
        '2028-01-01',
        '2028-12-31',
        'Asia/Ho_Chi_Minh',
        undefined,
        '32',
      ),
    ).rejects.toThrow();
    expect(call).toHaveBeenCalledTimes(0);
  });
});

describe('A5 M3 Q36 source-negative guard', () => {
  it('rejects the original-book-refuted "great marriage month" rule, never all Q36 names', () => {
    const invalid = thamDinhRuleHiepKy({
      ma: 'A5_FORGED_MARRIAGE_MONTH',
      maMucNguon: 'Q10:PHO_CHU_01',
      maMenhDe: 'THANG_DAI_LOI_HOP_HON',
      mucDich: 'KICH_HOAT',
    });
    expect(invalid.duocKichHoat).toBe(false);
    expect(invalid.lyDoChan.some((reason) => reason.includes('Mệnh đề bị Q36 bác'))).toBe(true);

    const other = thamDinhRuleHiepKy({
      ma: 'A5_UNKNOWN_NAME',
      maMucNguon: 'Q10:PHO_CHU_01',
      maMenhDe: 'TEN_THUOC_Q36_CHUA_DUOC_BAC',
      mucDich: 'KICH_HOAT',
    });
    expect(other.duocKichHoat).toBe(false); // no independent Q10 day oracle
    expect(other.lyDoChan.some((reason) => reason.includes('Mệnh đề bị Q36 bác'))).toBe(false);
  });
});
