import { describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { NGUYEN_VAN_HAN_73_MUC_Q11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { lapManifest73MenhDeNguonA2 } from './q11-a2-clause-manifest';

const solar = new TinhTietKhiService();
const lich = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const create = (date: string, z = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, z, lich, factors, rules);
const manifest = (date: string, z?: string) => lapManifest73MenhDeNguonA2(create(date, z));

describe('A2 M3/M4 — 73 Q11 original per-predicate source manifest (not a day verdict)', () => {
  it('73/73 exact original source headings; 38 legacy mappings; 35 unknown verticals, no verdict', () => {
    const b = create('2026-11-29');
    const a = lapManifest73MenhDeNguonA2(b);
    expect(a.soMuc).toBe(73);
    expect(a.soMucCoCrosswalk).toBe(38);
    expect(a.soMucChuaCrosswalk).toBe(35);
    expect(a.theoMuc).toHaveLength(73);
    expect(a.soLanTinhYeuToNgay).toBe(1);
    expect(a.duocKetLuanNgay).toBe(false);
    expect(a.duocPhepPhoChu).toBe(false);
    expect(a.nguonHanQ11.sha256).toBe(
      'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be',
    );
    for (const [i, row] of a.theoMuc.entries()) {
      const original = NGUYEN_VAN_HAN_73_MUC_Q11[i]!;
      const index = DANH_MUC_73_DUNG_SU_Q11[i]!;
      expect(row.maMucNguon).toBe('Q11:SECTION_' + String(i + 1).padStart(2, '0'));
      expect(row.so).toBe(original.so);
      expect(row.tieuDeHan).toBe(original.tieuDeHan);
      expect(row.trangHanMoDau).toBe(original.trangHanMoDau);
      expect(row.nenHan).toBe(original.nenHan);
      expect(row.kyHan).toBe(original.kyHan);
      expect(row.maVerticalHienTai).toBe(index.maVerticalHienTai ?? null);
      expect(row.coCrosswalkLegacy).toBe(index.coVerticalHienTai);
      expect(row.ketQuaPhoChuQ10).toBe('CHUA_DU_CHUNG_CU');
      expect(row.duocKetLuanNgay).toBe(false);
      expect(row.soMenhDeCoOracleNgay + row.soMenhDeChuaOracleNgay).toBe(row.cacMenhDe.length);
      for (const clause of row.cacMenhDe) {
        expect(clause.duocKetLuanNgay).toBe(false);
        expect(clause.maMenhDe).toContain(row.maMucNguon + ':');
        const line = clause.phia === 'YI' ? row.nenHan : row.kyHan;
        expect(line).not.toBeNull();
        if (clause.viTriTrongDoan !== null)
          expect(
            line!.slice(clause.viTriTrongDoan, clause.viTriTrongDoan + clause.chuHan.length),
          ).toBe(clause.chuHan);
        expect(clause.ketQuaDieuKien).not.toBe('ngayTot');
      }
    }
    expect(a.theoMuc[1]!.cacMenhDe.at(-1)).toEqual(
      expect.objectContaining({
        loai: 'CHUA_KHOA',
        chuHan: '(又忌禄空上朔等日/見鋪註條例餘倣此)',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      }),
    );
    expect(a.theoMuc[16]).toMatchObject({
      nenHan: '宜成日開日',
      kyHan: '忌無',
      khongCoDongKyRieng: true,
    });
    expect(a.theoMuc[16]!.cacMenhDe.map((x) => x.chuHan)).toEqual(['成日', '開日']);
  });

  it('four conjunctions, §8/56/58 subactivity and six no-Yi §30/37/38/47/48/67 retain source grammar', () => {
    const a = manifest('2026-11-29');
    for (const n of [6, 9, 12, 46]) {
      const row = a.theoMuc[n - 1]!;
      expect(row.cacDauHieuNguPhap).toContain('TO_HOP_DIEU_KIEN_VOI_NHAU');
      expect(row.duocKetLuanNgay).toBe(false);
    }
    for (const n of [8, 56, 58]) {
      const row = a.theoMuc[n - 1]!;
      expect(row.cacDauHieuNguPhap).toContain('GIOI_HAN_CHI_RIENG_VIEC');
      expect(row.ketQuaPhoChuQ10).toBe('CHUA_DU_CHUNG_CU');
    }
    for (const n of [30, 37, 38, 47, 48, 67]) {
      const row = a.theoMuc[n - 1]!;
      expect(row.khongCoDongNenRieng).toBe(true);
      expect(row.nenHan).toBeNull();
      expect(row.cacMenhDe.every((x) => x.phia === 'JI')).toBe(true);
      expect(row.duocKetLuanNgay).toBe(false);
    }
  });

  it('one original day / 31-day page / cross-month range with 12 Jie x 3 IANA, still one factor pass', () => {
    const spy = vi.fn((...args: Parameters<TinhYeuToNgayService['tinh']>) => factors.tinh(...args));
    const make = (date: string, zone: string) =>
      lapBoChungCuNguonQ10Q11TheoNgay(date, zone, lich, { tinh: spy }, rules);
    let count = 0;
    const check = (date: string, zone: string) => {
      const b = make(date, zone);
      const a = lapManifest73MenhDeNguonA2(b);
      expect(a.ngayDanSu).toBe(date);
      expect(a.muiGio).toBe(zone);
      expect(a.theoMuc).toHaveLength(73);
      expect(a.theoMuc.every((r) => !r.duocKetLuanNgay)).toBe(true);
      expect(a.duocKetLuanNgay).toBe(false);
      count++;
    };
    const zone = 'Asia/Ho_Chi_Minh';
    check('2026-11-29', zone);
    for (let i = 0; i < 31; i++) check(congNgayDanSu('2026-10-01', i), zone);
    for (let i = 0; i < 35; i += 5) check(congNgayDanSu('2026-12-15', i), zone);
    for (const z of [zone, 'America/Los_Angeles', 'Pacific/Auckland'])
      for (const term of [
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
      ])
        check(tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), z), z);
    expect(spy).toHaveBeenCalledTimes(count);
  }, 120000);

  it('source revision SHA mutation must fail closed without changing any Yi/Ji result', () => {
    const pin = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 11)!;
    const original = pin.sha256;
    const b = create('2026-11-29');
    try {
      Object.assign(pin, { sha256: 'NOT_ORIGINAL_SOURCE' });
      expect(() => lapManifest73MenhDeNguonA2(b)).toThrow('revision/sha');
    } finally {
      Object.assign(pin, { sha256: original });
    }
    expect(() => lapManifest73MenhDeNguonA2(b)).not.toThrow();
  });

  it('must reject mutated paragraph, section/identity, missing source or factor reuse violation', () => {
    const changes: Array<(b: ReturnType<typeof create>) => void> = [
      (b) => Object.assign(b, { soLanTinhYeuToNgay: 2 }),
      (b) => Object.assign(b.q11.theoMuc[0]!, { maMucNguon: 'Q11:SECTION_02' }),
      (b) => Object.assign(b.q11.theoMuc[0]!.chungNhanTronMenhDeNguon!, { chuHanNen: '宜空' }),
      (b) => Object.assign(b.q11.theoMuc[1]!.chungNhanTronMenhDeNguon!, { chuHanKy: '忌無' }),
      (b) => Object.assign(b.q11, { phamVi: 'DONG_Y_PHO_CHU' }),
    ];
    for (const change of changes) {
      const b = create('2026-11-29');
      change(b);
      expect(() => lapManifest73MenhDeNguonA2(b)).toThrow();
    }
  });
});
