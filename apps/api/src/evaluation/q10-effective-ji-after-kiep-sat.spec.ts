import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import { tinhNhanhSauDangGiaDinhQ10TheoNgay } from './q10-six-grade-conditional-day';
import { lapBangKyQ11SauNgoaiLeKiepSatQ10 } from './q10-effective-ji-after-kiep-sat';

const solar = new TinhTietKhiService(),
  calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService(),
  activities = new DungSuService();
const day = (d: string, tz = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(d, tz, calendar, factors, activities);

describe('Q10 original KiepSat one-factor source Ji ledger (not final whole-day Ji)', () => {
  it('06/02/2026 §51: removes source-proven 劫煞 AND 收日, preserves all unrelated original Ji with clause positions', () => {
    const b = day('2026-02-06');
    const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    const proof = p.bangKyQ11SauNgoaiLeKiepSatQ10;
    const orig = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    const sourceBefore = structuredClone(orig);
    expect(p.ngoaiLeKyKiepSatThuQ10TheoViec.duocBoRiengKyKiepSatQ11).toBe(true);
    expect(proof.soKyDaBoRiengTheoQ10).toBe(2);
    expect(proof.cacKyBoRiengTheoQ10).toEqual([
      expect.objectContaining({ chuHan: '收日', loaiNguonQ11: 'TRUC', maYeuToQ11: null }),
      expect.objectContaining({ chuHan: '劫煞', loaiNguonQ11: 'YEU_TO', maYeuToQ11: 'KIEP_SAT' }),
    ]);
    expect(proof.soKyKhopGocQ11).toBeGreaterThan(1);
    expect(proof.soKyKhopConSauRiengNgoaiLeKiepSat).toBe(proof.soKyKhopGocQ11 - 2);
    expect(proof.cacKyConSauRiengNgoaiLeKiepSat).toHaveLength(proof.soKyKhopGocQ11 - 2);
    expect(proof.cacKyConSauRiengNgoaiLeKiepSat.every((x) => x.chuHan !== '劫煞')).toBe(true);
    expect(proof.cacKyNguonQ11DaKhop).toHaveLength(proof.soKyKhopGocQ11);
    expect(proof.daCanHetNgoaiLeKyQ10).toBe(false);
    expect(proof.duocPhepPhoChu).toBe(false);
    expect(proof.duocKetLuanNgay).toBe(false);
    expect(orig).toEqual(sourceBefore); // Q11 source ledger is unaltered
    const actual = orig.cacMenhDeKy.flatMap((x, i) =>
      x.ketQuaDieuKien === 'KHOP_DIEU_KIEN' ? [{ chuHan: x.chuHan, thuTuMenhDeKyQ11: i }] : [],
    );
    expect(
      proof.cacKyNguonQ11DaKhop.map(({ chuHan, thuTuMenhDeKyQ11 }) => ({
        chuHan,
        thuTuMenhDeKyQ11,
      })),
    ).toEqual(actual);
    expect(proof.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.thuTuMenhDeKyQ11)).toEqual(
      proof.cacKyNguonQ11DaKhop
        .filter((x) => x.chuHan !== '劫煞' && x.chuHan !== '收日')
        .map((x) => x.thuTuMenhDeKyQ11),
    );
  });
  it('06/02/2026 §§20/21/22/36: preserve military/medical Kiếp Sát, remove Thu-day Ji only; §58 scoped UNKNOWN', () => {
    const b = day('2026-02-06');
    for (const id of [20, 21, 22, 36, 58]) {
      const section = 'Q11:SECTION_' + String(id).padStart(2, '0');
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, section);
      const e = q.bangKyQ11SauNgoaiLeKiepSatQ10;
      const raw = b.q11.theoMuc[id - 1]!.chungNhanTronMenhDeNguon!;
      const byThu = id !== 58;
      expect(e.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual(byThu ? ['收日'] : []);
      expect(e.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan)).toEqual(
        e.cacKyNguonQ11DaKhop.filter((x) => !byThu || x.chuHan !== '收日').map((x) => x.chuHan),
      );
      expect(e.soKyKhopConSauRiengNgoaiLeKiepSat).toBe(e.soKyKhopGocQ11 - (byThu ? 1 : 0));
      expect(e.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toContain('劫煞');
      expect(e.soMenhDeKyGocQ11).toBe(raw.cacMenhDeKy.length);
      expect(e.duocKetLuanNgay).toBe(false);
    }
  });
  it('2026 first 180 days and 2 IANA: every post-Q10 list equals original matched Q11 minus exactly the *source-proven* factor', () => {
    let deleted = 0,
      kept = 0,
      unknown = 0;
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles'])
      for (let i = 0; i < 180; i++) {
        const date = congNgayDanSu('2026-01-01', i),
          b = day(date, zone);
        for (const section of [20, 36, 51, 58]) {
          const id = 'Q11:SECTION_' + String(section).padStart(2, '0');
          const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
          const ledger = q.bangKyQ11SauNgoaiLeKiepSatQ10;
          const r = q.ngoaiLeKyKiepSatThuQ10TheoViec;
          const orig = b.q11.theoMuc[section - 1]!.chungNhanTronMenhDeNguon!;
          const same = lapBangKyQ11SauNgoaiLeKiepSatQ10(
            orig,
            r,
            q.ngoaiLeTaiSatDucQ10TheoViec,
            q.ngoaiLeNguyetSatDucNguyenQ10TheoViec,
            q.ngoaiLeNguyetHinhTiBinhQ10TheoViec,
            q.ngoaiLeNguyetHaiHaiDucQ10TheoViec,
            q.ngoaiLeYemDoiChieuDieuQ10TheoViec,
            q.ngoaiLeDaiThoiHamTriQ10TheoViec,
            q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec,
          );
          expect(ledger).toEqual(same);
          expect(ledger.soKyKhopGocQ11 - ledger.soKyDaBoRiengTheoQ10).toBe(
            ledger.soKyKhopConSauRiengNgoaiLeKiepSat,
          );
          expect(ledger.cacKyNguonQ11DaKhop).toHaveLength(ledger.soKyKhopGocQ11);
          expect(ledger.cacKyConSauRiengNgoaiLeKiepSat).toEqual(
            ledger.cacKyNguonQ11DaKhop.filter(
              (x) =>
                !ledger.cacKyBoRiengTheoQ10.some((y) => y.thuTuMenhDeKyQ11 === x.thuTuMenhDeKyQ11),
            ),
          );
          expect(ledger.duocPhepPhoChu).toBe(false);
          if (ledger.soKyDaBoRiengTheoQ10) {
            deleted++;
            expect(
              r.duocBoRiengKyKiepSatQ11 ||
                r.duocBoRiengKyThuNhatQ11 ||
                q.ngoaiLeTaiSatDucQ10TheoViec.duocBoRiengKyTaiSatQ11 ||
                q.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11 ||
                q.ngoaiLeNguyetHinhTiBinhQ10TheoViec.duocBoRiengKyNguyetHinhQ11 ||
                q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.duocBoRiengKyNguyetHaiQ11 ||
                q.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11 ||
                q.ngoaiLeDaiThoiHamTriQ10TheoViec.duocBoRiengKyDaiThoiHamTriQ11 ||
                q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.duocBoRiengKyTuKhiQ11,
            ).toBe(true);
          } else kept++;
          if (ledger.cacKyChuaKhoaNguonQ11.length) unknown++;
        }
        expect(b.soLanTinhYeuToNgay).toBe(1);
      }
    expect(deleted).toBeGreaterThan(0);
    expect(kept).toBeGreaterThan(0);
    expect(unknown).toBeGreaterThan(0);
  }, 50000);
  it('07/02/2026 §51: removes ONLY TaiSat 災煞, retains 四耗; military/medical keep TaiSat', () => {
    const b = day('2026-02-07');
    const trade = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    const ledger = trade.bangKyQ11SauNgoaiLeKiepSatQ10;
    expect(trade.ngoaiLeTaiSatDucQ10TheoViec.duocBoRiengKyTaiSatQ11).toBe(true);
    expect(ledger.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual(['災煞', '四耗']);
    expect(ledger.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual(['災煞']);
    expect(ledger.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan)).toEqual(['四耗']);
    expect(ledger.daCanHetNgoaiLeKyQ10).toBe(false);
    expect(trade.duocKetLuanNgay).toBe(false);
    for (const n of [20, 21, 22, 36]) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(q.ngoaiLeTaiSatDucQ10TheoViec.duocBoRiengKyTaiSatQ11).toBe(false);
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('災煞');
    }
    const source = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    expect(
      source.cacMenhDeKy.filter((x) => x.ketQuaDieuKien === 'KHOP_DIEU_KIEN').map((x) => x.chuHan),
    ).toEqual(['災煞', '四耗']);
  });
  it('28/09/2028 Q10 §51 can remove only 月煞 on real 天願 Q5 day; §20 military retains 月煞', () => {
    const b = day('2028-09-28');
    const trade = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(trade.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11).toBe(true);
    expect(trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月煞',
    ]);
    expect(trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '月煞',
    ]);
    expect(trade.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    expect(trade.duocKetLuanNgay).toBe(false);
    for (const n of [20, 21, 22, 36]) {
      const army = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(army.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11).toBe(false);
      expect(
        army.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('月煞');
    }
    const raw = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    expect(raw.cacMenhDeKy.filter((x) => x.chuHan === '月煞')[0]!.ketQuaDieuKien).toBe(
      'KHOP_DIEU_KIEN',
    );
  });

  it('22/05/2026 §51: drops only 月刑 after Q5 天徳合; keeps 平日 and military §20 月刑', () => {
    const b = day('2026-05-22');
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(q.ngoaiLeNguyetHinhTiBinhQ10TheoViec.duocBoRiengKyNguyetHinhQ11).toBe(true);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '平日',
      '月刑',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '月刑',
    ]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['平日']);
    const army = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_20');
    expect(army.ngoaiLeNguyetHinhTiBinhQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
    expect(
      army.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('月刑');
    expect(q.duocKetLuanNgay).toBe(false);
  });
  it('2026-03-31 §51: Q5 author-corrected 守日 and 月徳 waive only 月害, not military §20', () => {
    const b = day('2026-03-31');
    const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.ketQuaThuNhatQ5).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeNguyetHaiHaiDucQ10TheoViec.duocBoRiengKyNguyetHaiQ11).toBe(true);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月害',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '月害',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    const army = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_20');
    expect(army.ngoaiLeNguyetHaiHaiDucQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU_Y_TE');
    expect(
      army.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('月害');
    expect(q.duocKetLuanNgay).toBe(false);
  });

  it('2026-03-06 wedding 厭對 vs fish/boat 招搖: source Ji remains isolated after Q10', () => {
    const b = day('2026-03-06');
    for (const [n, han, remain] of [
      [27, '厭對', []],
      [66, '招搖', ['月徳合']],
      [67, '招搖', []],
    ] as const) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11).toBe(true);
      expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
        han,
      ]);
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toEqual(remain);
      expect(q.duocKetLuanNgay).toBe(false);
    }
  });
  it('2026-07-01 marriage/fish/boat: 午月月破 blocks all Q10 厭對/招搖 waiver despite Q5 月徳', () => {
    const b = day('2026-07-01');
    for (const n of [27, 66, 67]) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.trangThaiGioiHan).toBe(
        'THANG_TY_NGO_PHAM_NGUYET_PHA_VAN_KY',
      );
      expect(q.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11).toBe(false);
      expect(
        q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain(n === 27 ? '厭對' : '招搖');
    }
  });

  it('2026-02-10 Q10 大時/咸池 after original Q5 官日: §27/36/66 waived, §20 military retains', () => {
    const b = day('2026-02-10');
    for (const [id, ji] of [
      ['Q11:SECTION_27', '大時'],
      ['Q11:SECTION_36', '大時'],
      ['Q11:SECTION_66', '咸池'],
      ['Q11:SECTION_67', '咸池'],
    ] as const) {
      const q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, id);
      expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.duocBoRiengKyDaiThoiHamTriQ11).toBe(true);
      expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toContain(
        ji,
      );
    }
    const army = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_20');
    expect(army.ngoaiLeDaiThoiHamTriQ10TheoViec.phepDieuChinh).toBe('GIU_KY_QUAN_SU');
    expect(
      army.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toContain('大時');
  });
  it('2026-04-17 §27 Q10 PC29 四廢 VETO even matching 六 合: keep both 大時 and 四廢', () => {
    const b = day('2026-04-17'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaLucHopQ4Q11).toBe('KHOP_DIEU_KIEN');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.baNgoaiLeTuBaiQ5Q4).toEqual(['四廢']);
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaNguonNgayPC29).toBe('KHOP_DIEU_KIEN');

    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '大時',
      '四廢',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['大時', '四廢']);
  });

  it('2026-06-01 §27: PC29 嵗薄 blocks the otherwise Q5 官日-approved 大時 waiver', () => {
    const b = day('2026-06-01'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_27');
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.baNgoaiLeTuBaiQ5Q4).toEqual(['嵗薄']);
    expect(q.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaNguonNgayPC29).toBe('KHOP_DIEU_KIEN');
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '大時',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10).toEqual([]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['大時']);
    expect(q.duocKetLuanNgay).toBe(false);
  });
  it('31/01/2026 §32 解 除: Q10 Q5 two Đức Hợp waive 死氣; army/medical retain Ji', () => {
    const b = day('2026-01-31'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_32');
    expect(q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.duocBoRiengKyTuKhiQ11).toBe(true);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '死氣',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10.map((x) => x.chuHan)).toEqual([
      '死氣',
    ]);
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat).toEqual([]);
    for (const n of [20, 21, 22, 36]) {
      const another = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_' + n);
      expect(
        another.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
      ).toContain('死氣');
    }
  });
  it('28/04/2026 §32: 辰月月厭 overrides 天德/月德, 死氣 must remain original Ji', () => {
    const b = day('2026-04-28'),
      q = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_32');
    expect(q.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.trangThaiNgoaiLe).toBe(
      'THIN_TUAT_GAP_NGUYET_YEM_VAN_KY',
    );
    expect(q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyNguonQ11DaKhop.map((x) => x.chuHan)).toEqual([
      '月厭',
      '死氣',
    ]);
    expect(
      q.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((x) => x.chuHan),
    ).toEqual(['月厭', '死氣']);
  });

  it('fake Q10 deletion or mismatched Q11 Ji source/section fail closed', () => {
    const b = day('2026-02-06');
    const p = tinhNhanhSauDangGiaDinhQ10TheoNgay(b, 'Q11:SECTION_51');
    const cert = b.q11.theoMuc[50]!.chungNhanTronMenhDeNguon!;
    const fake = structuredClone(p.ngoaiLeKyKiepSatThuQ10TheoViec);
    Object.assign(fake, { ketQuaKyKiepSatNguonQ11: 'KY_KIEP_SAT_KHONG_KHOP_GOC' });
    expect(() => lapBangKyQ11SauNgoaiLeKiepSatQ10(cert, fake)).toThrow('Q10');
    const mismatch = structuredClone(cert);
    Object.assign(mismatch, { maMucNguon: 'Q11:SECTION_20' });
    expect(() =>
      lapBangKyQ11SauNgoaiLeKiepSatQ10(mismatch, p.ngoaiLeKyKiepSatThuQ10TheoViec),
    ).toThrow('Q10');
    const wrong = structuredClone(cert);
    Object.assign(wrong, { soMenhDeKyGoc: 100 });
    expect(() => lapBangKyQ11SauNgoaiLeKiepSatQ10(wrong, p.ngoaiLeKyKiepSatThuQ10TheoViec)).toThrow(
      'Q10',
    );
  });
});
