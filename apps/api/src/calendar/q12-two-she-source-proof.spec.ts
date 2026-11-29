import { describe, expect, it } from 'vitest';

import { congNgayDanSu } from './civil-date';
import { ThienCan } from './domain/heavenly-stem';
import { TietKhi } from './domain/solar-term';
import { tinhCacNgayPhucXa } from './fu-she-day';
import { doiChieuHaiXaNguonQ12 } from './q12-two-she-source-proof';
import { tinhCanChiNgay } from './sexagenary-day';
import { TinhTietKhiService } from './solar-term.service';

const lich = new TinhTietKhiService();
const tz = 'Asia/Ho_Chi_Minh';

describe('Q12 二社: primary nearest 戊 to 二分 vs legacy fifth 戊 after 四立 (shadow only)', () => {
  it('Hán Q12 fixture 2001: Xuân Xã nearest 2001-03-16 differs 10 days from code legacy', () => {
    const proof = doiChieuHaiXaNguonQ12(2001, tz, lich);
    expect(proof.haiXa[0]).toMatchObject({
      loaiXa: 'XUAN_XA',
      ngayPhan: '2001-03-20',
      tietKhi: TietKhi.XUAN_PHAN,
      cacNgayMauGanNhat: ['2001-03-16'],
      khoangCachNgay: 4,
      ngayXaHienTaiSauLap: '2001-03-26',
      trangThai: 'MOT_NGAY_MAU_GAN_NHAT',
      doiChieuLichHienTai: 'KHAC_NGAY',
    });
    expect(tinhCanChiNgay('2001-03-16').can).toBe(ThienCan.MAU);
    expect(tinhCanChiNgay('2001-03-26').can).toBe(ThienCan.MAU);
    expect(proof).not.toHaveProperty('ngayTot');
    expect(proof).not.toHaveProperty('duDieuKienTuyen');
  });

  it('Hán Q12 fixture 2000: Thu Xã closest day is 2000-09-27, not 2000-09-17', () => {
    const proof = doiChieuHaiXaNguonQ12(2000, tz, lich);
    expect(proof.haiXa[1]).toMatchObject({
      loaiXa: 'THU_XA',
      ngayPhan: '2000-09-23',
      cacNgayMauGanNhat: ['2000-09-27'],
      khoangCachNgay: 4,
      ngayXaHienTaiSauLap: '2000-09-17',
      doiChieuLichHienTai: 'KHAC_NGAY',
    });
  });

  it('ambiguous 2026 Xuân Xã has TWO nearest Wu dates, no invented tie-break', () => {
    const proof = doiChieuHaiXaNguonQ12(2026, tz, lich);
    expect(proof.haiXa[0]).toMatchObject({
      ngayPhan: '2026-03-20',
      cacNgayMauGanNhat: ['2026-03-15', '2026-03-25'],
      khoangCachNgay: 5,
      ngayXaHienTaiSauLap: '2026-03-25',
      trangThai: 'HAI_NGAY_MAU_CACH_BANG_NHAU',
      doiChieuLichHienTai: 'CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU',
    });
    expect(proof.haiXa[0]).not.toHaveProperty('ngayXaDuocChon');
  });

  it('2026 Thu Xã unique closest Wu matches legacy but does not certify Phuc/Xa', () => {
    const proof = doiChieuHaiXaNguonQ12(2026, tz, lich);
    expect(proof.haiXa[1]).toMatchObject({
      ngayPhan: '2026-09-23',
      cacNgayMauGanNhat: ['2026-09-21'],
      khoangCachNgay: 2,
      ngayXaHienTaiSauLap: '2026-09-21',
      doiChieuLichHienTai: 'TRUNG_NGAY',
    });
    expect(proof.phamVi).toBe('SHADOW_Q12_HAI_XA_NGUON_KHONG_SUA_PHUC_XA_PRODUCTION');
    expect(proof.nguon).toEqual(['HAN:Q12:WYG_012-10b:二社', 'VIET:T1:Q12:p870:HAI_XA']);
  });

  it('all nearest candidate stems are Mậu with minimal distance in independent 11-day sweep', () => {
    for (const year of [2000, 2001, 2003, 2005, 2017, 2021, 2026, 2027, 2030]) {
      const report = doiChieuHaiXaNguonQ12(year, tz, lich);
      for (const xa of report.haiXa) {
        const all: { date: string; distance: number }[] = [];
        for (let delta = -5; delta <= 5; delta++) {
          const date = congNgayDanSu(xa.ngayPhan, delta);
          if (tinhCanChiNgay(date).can === ThienCan.MAU) {
            all.push({ date, distance: Math.abs(delta) });
          }
        }
        const nearest = Math.min(...all.map((c) => c.distance));
        expect(xa.khoangCachNgay).toBe(nearest);
        expect(xa.cacNgayMauGanNhat).toEqual(
          all.filter((c) => c.distance === nearest).map((c) => c.date),
        );
        expect(xa.cacNgayMauGanNhat.every((day) => tinhCanChiNgay(day).can === ThienCan.MAU)).toBe(
          true,
        );
        expect(xa.cacNgayMauGanNhat).toHaveLength(xa.trangThai === 'MOT_NGAY_MAU_GAN_NHAT' ? 1 : 2);
      }
    }
  });

  it('IANA timezone is used for both equinox date and existing method comparison', () => {
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      const got = doiChieuHaiXaNguonQ12(2026, zone, lich);
      expect(got.muiGio).toBe(zone);
      const expected = tinhCacNgayPhucXa(2026, zone, lich);
      expect(got.haiXa[0]?.ngayXaHienTaiSauLap).toBe(expected.xuanXa);
      expect(got.haiXa[1]?.ngayXaHienTaiSauLap).toBe(expected.thuXa);
      expect(got.haiXa.every((x) => x.cacNgayMauGanNhat.length >= 1)).toBe(true);
    }
  });

  it('invalid years/timezone fail closed before producing apparent source proof', () => {
    for (const y of [-1, 0, 10000, 2026.5, NaN]) {
      expect(() => doiChieuHaiXaNguonQ12(y, tz, lich)).toThrow(RangeError);
    }
    expect(() => doiChieuHaiXaNguonQ12(2026, '', lich)).toThrow('Thiếu múi giờ');
    expect(() => doiChieuHaiXaNguonQ12(2026, 'Not/AZone', lich)).toThrow();
  });

  it('Q12 source comparator never changes production Tam Phục/Xuân Thu Xã', () => {
    const baseline = tinhCacNgayPhucXa(2026, tz, lich);
    doiChieuHaiXaNguonQ12(2026, tz, lich);
    expect(tinhCacNgayPhucXa(2026, tz, lich)).toEqual(baseline);
    expect(baseline).toEqual({
      soPhuc: '2026-07-15',
      trungPhuc: '2026-07-25',
      matPhuc: '2026-08-14',
      xuanXa: '2026-03-25',
      thuXa: '2026-09-21',
    });
  });
});
