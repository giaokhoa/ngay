import { describe, expect, it } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TacDongDungSu } from '../activities/activity-rule';
import { QUY_TAC_CAU_PHUC } from '../activities/cau-phuc-rules';
import { QUY_TAC_CAU_TU } from '../activities/cau-tu-rules';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';
import { lapBoChungCuNguonQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

const blessing = DANH_MUC_73_DUNG_SU_Q11[1]!;
const child = DANH_MUC_73_DUNG_SU_Q11[2]!;
const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const activities = new DungSuService();
const bundle = (date: string, tz = 'Asia/Ho_Chi_Minh') =>
  lapBoChungCuNguonQ10Q11TheoNgay(date, tz, calendar, factors, activities);

describe('Q11 §2 祈福 and §3 求嗣: ORIGINAL 16/14 and 12/14, Q10 note separate', () => {
  it('pins original Q11 text and the same printed Vietnamese p844/PDF851, not a forged §3 p845', () => {
    expect(blessing).toMatchObject({ so: 2, tieuDeHan: '祈福', trangHanMoDau: '6a' });
    expect(child).toMatchObject({ so: 3, tieuDeHan: '求嗣', trangHanMoDau: '6b' });
    expect(layNguyenVanHanMucQ11(blessing.maMucNguon)).toMatchObject({
      nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳天巫開日普護福生聖心益後續世',
      kyHan:
        '忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢(又忌禄空上朔等日/見鋪註條例餘倣此)',
    });
    expect(layNguyenVanHanMucQ11(child.maMucNguon)).toMatchObject({
      nenHan: '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳開日益後續世',
      kyHan: '忌月建月破平日收日劫煞災煞月煞月刑月害月厭大時遊禍天吏四廢',
    });
    expect(layDauHieuNguPhapHanMucQ11(blessing.maMucNguon)?.dauHieu).toEqual([
      expect.objectContaining({
        loai: 'GHI_CHU_CHIEU_Q10',
        phia: 'JI',
        chuHanNguon: '(又忌禄空上朔等日/見鋪註條例餘倣此)',
      }),
    ]);
    expect(layDauHieuNguPhapHanMucQ11(child.maMucNguon)?.dauHieu).toEqual([]);
    for (const [muc, rows] of [
      [blessing, QUY_TAC_CAU_PHUC],
      [child, QUY_TAC_CAU_TU],
    ] as const) {
      expect(rows.filter((r) => r.tacDong === TacDongDungSu.NEN)).toHaveLength(
        muc.so === 2 ? 16 : 12,
      );
      expect(rows.filter((r) => r.tacDong === TacDongDungSu.KY)).toHaveLength(19);
      for (const rule of rows) {
        expect(rule.nguon.filter((ref) => ref.quyen === 11)).toContainEqual(
          expect.objectContaining({
            loaiNguon: 'BAN_VIET',
            tap: 1,
            trang: 844,
            tenGoc: muc.tenHan,
          }),
        );
      }
    }
  });

  it('certifies direct original source while keeping five Q10 supplements outside its Yi/Ji list', () => {
    for (const [muc, raw, count] of [
      [blessing, QUY_TAC_CAU_PHUC, 16],
      [child, QUY_TAC_CAU_TU, 12],
    ] as const) {
      const c = chungNhanTronMenhDeNguonQ11(muc, raw)!;
      expect(c).not.toBeNull();
      expect(c).toMatchObject({
        maMucNguon: muc.maMucNguon,
        daKhoaVanBanHaiChungBan: true,
        trangViet: 844,
        duocKetLuanNgay: false,
      });
      expect(c.cacMenhDeNen).toHaveLength(count);
      expect(c.cacMenhDeKy).toHaveLength(muc.so === 2 ? 15 : 14);
      expect(c.soMenhDeKyGoc).toBe(14);
      expect(c.cacMenhDeKy.slice(0, 14).map((x) => x.chuHan)).toEqual([
        '月建',
        '月破',
        '平日',
        '收日',
        '劫煞',
        '災煞',
        '月煞',
        '月刑',
        '月害',
        '月厭',
        '大時',
        '遊禍',
        '天吏',
        '四廢',
      ]);
      expect(c.cacMenhDeKy.map((x) => x.chuHan)).not.toContain('四離');
      expect(c.cacMenhDeKy.map((x) => x.chuHan)).not.toContain('四絶');
      expect(c.cacMenhDeKy.map((x) => x.chuHan)).not.toContain('晦日');
      expect(c).not.toHaveProperty('ngayTot');
    }
    const b = chungNhanTronMenhDeNguonQ11(blessing, QUY_TAC_CAU_PHUC)!;
    expect(b.cacMenhDeKy[14]).toMatchObject({
      loai: 'CHUA_KHOA',
      maDieuKienNguon: 'Q11:SECTION_02:PHU_CHU_Q10_CHUA_KHOA',
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    });
  });

  it('the original Q11 lexical witness excludes inherited Ji for §3 and three named Q10 days for both', () => {
    for (const [muc, raw] of [
      [blessing, QUY_TAC_CAU_PHUC],
      [child, QUY_TAC_CAU_TU],
    ] as const) {
      for (const rule of raw) {
        if (/KY_(TU_LY|TU_TUYET|HOI_NHAT)$/.test(rule.ma)) {
          expect(timChuHanChoRuleNguonQ11(muc.maMucNguon, rule), rule.ma).toBeNull();
          expect(rule.nguon.filter((ref) => ref.quyen === 10)).toHaveLength(2);
        } else if (muc.so === 3 && /KY_(VO_LOC|THUONG_SOC)$/.test(rule.ma)) {
          expect(timChuHanChoRuleNguonQ11(muc.maMucNguon, rule)).toBeNull();
        } else {
          expect(timChuHanChoRuleNguonQ11(muc.maMucNguon, rule), rule.ma).not.toBeNull();
        }
      }
    }
  });

  it('rejects missing, duplicate, invented or forged supplemental Q10 provenance and source page', () => {
    for (const [muc, raw] of [
      [blessing, QUY_TAC_CAU_PHUC],
      [child, QUY_TAC_CAU_TU],
    ] as const) {
      const edits = [
        raw.slice(1),
        [...raw, raw[0]!],
        raw.map((r) => ({ ...r, nguon: r.nguon.map((ref) => ({ ...ref, daXacMinh: false })) })),
        raw.map((r) => ({
          ...r,
          nguon: r.nguon.map((ref) => ({ ...ref, trang: ref.quyen === 11 ? 845 : ref.trang })),
        })),
        raw.map((r) =>
          r.ma.endsWith('_KY_TU_LY')
            ? { ...r, nguon: r.nguon.filter((ref) => ref.quyen === 11) }
            : r,
        ),
        raw.map((r) =>
          r.ma.endsWith('_KY_VO_LOC')
            ? { ...r, dieuKien: { loai: 'YEU_TO' as const, ma: MaYeuTo.NGUYET_YEM } }
            : r,
        ),
      ];
      for (const changed of edits)
        expect(() => chungNhanTronMenhDeNguonQ11(muc, changed)).toThrow(/Q11/);
    }
    expect(() =>
      chungNhanTronMenhDeNguonQ11({ ...child, trangHanMoDau: '6a' }, QUY_TAC_CAU_TU),
    ).toThrow(/Q11/);
  });

  it('12 month branches × 60 CanChi: §2 Q10 annotation stays unknown and every original source remains a non-verdict', () => {
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const context = {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay: { can: THIEN_CAN_THEO_THU_TU[i % 10]!, chi: DIA_CHI_THEO_THU_TU[i % 12]! },
        };
        const a = chungNhanTronMenhDeNguonQ11(blessing, QUY_TAC_CAU_PHUC, context)!;
        const b = chungNhanTronMenhDeNguonQ11(child, QUY_TAC_CAU_TU, context)!;
        expect(a.cacMenhDeKy[14]?.ketQuaDieuKien).toBe('CHUA_DU_CHUNG_CU');
        expect(a.daKhoaToanBoMucQ11TrongNgay).toBe(false);
        expect(a.duocKetLuanNgay).toBe(false);
        expect(b.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('365 actual civil days, 36 Jie ×3 timezones: 73 source texts but never full-day selection', () => {
    for (let i = 0; i < 365; i++) {
      const b = bundle(congNgayDanSu('2026-01-01', i));
      expect(b.q11.theoMuc.filter((x) => x.chungNhanTronMenhDeNguon !== null)).toHaveLength(73);
      for (const index of [1, 2, 35]) {
        expect(b.q11.theoMuc[index]!.chungNhanTronMenhDeNguon?.duocKetLuanNgay).toBe(false);
        expect(b.q11.theoMuc[index]!.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan).toBe(true);
      }
      expect(b.soLanTinhYeuToNgay).toBe(1);
    }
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
    for (const zone of ['Asia/Ho_Chi_Minh', 'America/Los_Angeles', 'Pacific/Auckland']) {
      for (const term of jie) {
        const d = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
        const b = bundle(d, zone);
        expect(b.q10.ngay.tietKhiDoiChiThangTrongNgay).toContain(term);
        for (const index of [1, 2, 35]) {
          const c = b.q11.theoMuc[index]!.chungNhanTronMenhDeNguon!;
          expect(c.daKhoaToanBoMucQ11TrongNgay).toBe(false);
          expect(c.duocKetLuanNgay).toBe(false);
        }
      }
    }
  }, 90000);
});
