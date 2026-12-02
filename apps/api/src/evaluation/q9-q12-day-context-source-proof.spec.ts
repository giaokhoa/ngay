import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import {
  kiemTraChungCuMocLienQuyenQ9Q12,
  lapChungCuMocLienQuyenQ9Q12,
} from './q9-q12-day-context-source-proof';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const vietNam = 'Asia/Ho_Chi_Minh';
const zones = [vietNam, 'America/Los_Angeles', 'Pacific/Auckland'] as const;
const evidence = (date: string, zone = vietNam) =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, factors, rules);

describe('A3 M3 — Q9/Q12 day-source adapter on the SAME Q10/Q11 day bundle', () => {
  it('independently pins primary original Q9/Q12/Q11 anchors, not legacy Phuc-Xa dates', () => {
    const pins = [
      ['KR3g0051_009.txt', '22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a'],
      ['KR3g0051_012.txt', '0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb'],
    ] as const;
    const [q9, q12] = pins.map(([file, expected]) => {
      const bytes = readFileSync(resolve(process.cwd(), 'src/sources/source-archive', file));
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(expected);
      return bytes.toString('utf8');
    });
    expect(q9).toContain('日神按年取干支者');
    expect(q9).toContain('日神按月取日數者');
    expect(q9).toContain('日神按月朔取日數者');
    expect(q9).toContain('日神按節氣取日數者');
    expect(q9).toContain('四離　　　　　　冬至　夏至　春分　秋分　各前一日');
    expect(q12).toContain('二社¶\n　歴例曰二分前後近戊為社');
    expect(q12).toContain('夏至後三庚為初伏四庚為中伏立秋後初庚為末');
    expect(q12).toContain('伏如庚日夏至即為初庚庚日立秋即為末伏');
  });

  it('2026 Xuân Xã has literal two Wu candidates, does NOT make Ji-positive', () => {
    const b = evidence('2026-03-20');
    const p = lapChungCuMocLienQuyenQ9Q12('2026-03-20', vietNam, b, lich, solar);
    expect(p.ungVienHaiXa.xuanXa).toEqual(['2026-03-15', '2026-03-25']);
    expect(p.ungVienHaiXa.xuanXaHoa).toBe(true);
    expect(p.ungVienHaiXa.chuThichVietChuaPhanXu).toBe(true);
    expect(p.ketQuaKyDuongTinh).toBe('CHUA_DU_CHUNG_CU');
    expect(p.duocKetLuanNgay).toBe(false);
    expect(p.duocChonGio).toBe(false);
    expect(p.ketQuaNguonQ11PhucXa).toBe(b.phuDinhPhucXaQ12.ketQuaDieuKien);
    expect(p.tinhTrangMocNamAmQ9).toBe('CHUA_DU_CHUNG_CU_MOC_NAM_THANG_AM');
    expect(b.soLanTinhYeuToNgay).toBe(1);
  });

  it('source-only Q9 four Separations: model candidates around Dong Chi and equinoxes, no historical timezone verdict', () => {
    for (const zone of zones) {
      for (const day of ['2026-01-01', '2026-11-29', '2028-02-29']) {
        const p = lapChungCuMocLienQuyenQ9Q12(day, zone, evidence(day, zone), lich, solar);
        expect(p.ungVienTuLyQ9.map((x) => x.tiet)).toEqual([
          TietKhi.DONG_CHI,
          TietKhi.HA_CHI,
          TietKhi.XUAN_PHAN,
          TietKhi.THU_PHAN,
        ]);
        expect(p.ungVienTuLyQ9.every((x) => x.quyUocNgayNguyenThu === 'CHUA_DU_CHUNG_CU')).toBe(
          true,
        );
        expect(p.ketQuaKyDuongTinh).toBe('CHUA_DU_CHUNG_CU');
        expect(p.duocKetLuanNgay).toBe(false);
        expect(p.duocChonGio).toBe(false);
      }
    }
  }, 90000);

  it('12 Jie changing month ×3 IANA do not become a full-day month verdict', () => {
    const jies = [
      TietKhi.TIEU_HAN,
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
    ];
    for (const zone of zones) {
      for (const jie of jies) {
        // Use explicit IANA parts rather than relying on locale date-string order.
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: zone,
          calendar: 'gregory',
          numberingSystem: 'latn',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }).formatToParts(solar.tinhThoiDiemTietKhi(2026, jie));
        const part = (kind: 'year' | 'month' | 'day') => parts.find((x) => x.type === kind)!.value;
        const date = [part('year'), part('month'), part('day')].join('-');
        const p = lapChungCuMocLienQuyenQ9Q12(date, zone, evidence(date, zone), lich, solar);
        expect(p.cacTietDoiThangTrongNgay).toContain(jie);
        expect(p.tinhTrangThangCaNgay).toBe('CHUA_DU_CHUNG_CU_GIAO_TIET');
        expect(p.ketQuaKyDuongTinh).toBe('CHUA_DU_CHUNG_CU');
        expect(p.duocKetLuanNgay).toBe(false);
      }
    }
  }, 90000);

  it('anti-tamper rejects forged source date, timezone, Q12 leaf, extra factor passes', () => {
    const original = evidence('2026-11-29');
    expect(() =>
      lapChungCuMocLienQuyenQ9Q12('2026-11-29', vietNam, original, lich, solar),
    ).not.toThrow();
    for (const mutation of [
      (x: typeof original) => {
        Object.assign(x.q10.ngay, { ngayDanSu: '2026-11-30' });
      },
      (x: typeof original) => {
        Object.assign(x.phuDinhPhucXaQ12, { muiGio: 'Pacific/Auckland' });
      },
      (x: typeof original) => {
        Object.assign(
          x.q11.theoMuc[32]!.chungNhanTronMenhDeNguon!.cacMenhDeKy.find(
            (row) => row.chuHan === '伏社',
          )!,
          { ketQuaDieuKien: 'KHOP_DIEU_KIEN' },
        );
      },
      (x: typeof original) => {
        Object.assign(x, { soLanTinhYeuToNgay: 2 });
      },
    ]) {
      const copy = structuredClone(original);
      mutation(copy);
      expect(() => lapChungCuMocLienQuyenQ9Q12('2026-11-29', vietNam, copy, lich, solar)).toThrow();
    }
  }, 90000);

  it('source-only witness rejects forged Q9/Jie month, Tu Ly date and final verdict', () => {
    const day = '2026-11-29';
    const b = evidence(day);
    const original = lapChungCuMocLienQuyenQ9Q12(day, vietNam, b, lich, solar);
    expect(kiemTraChungCuMocLienQuyenQ9Q12(original, day, vietNam, b, lich, solar)).toBe(true);
    for (const mutation of [
      (v: Record<string, unknown>) => {
        v.muiGio = 'America/Los_Angeles';
      },
      (v: Record<string, unknown>) => {
        v.ngayDanSu = '2026-11-30';
      },
      (v: Record<string, unknown>) => {
        v.canNgay = ThienCan.CANH;
      },
      (v: Record<string, unknown>) => {
        v.tinhTrangThangCaNgay = 'DA_KHOA';
      },
      (v: Record<string, unknown>) => {
        v.duocKetLuanNgay = true;
      },
      (v: Record<string, unknown>) => {
        v.duocChonGio = true;
      },
      (v: Record<string, unknown>) => {
        v.ketQuaKyDuongTinh = 'KHOP_DIEU_KIEN';
      },
      (v: Record<string, unknown>) => {
        v.ungVienTuLyQ9 = [];
      },
    ]) {
      const forged = structuredClone(original) as unknown as Record<string, unknown>;
      mutation(forged);
      expect(
        kiemTraChungCuMocLienQuyenQ9Q12(
          forged as unknown as typeof original,
          day,
          vietNam,
          b,
          lich,
          solar,
        ),
      ).toBe(false);
    }
  });
});
