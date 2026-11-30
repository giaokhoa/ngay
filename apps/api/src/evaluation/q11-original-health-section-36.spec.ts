import { describe, expect, it } from 'vitest';
import { QUY_TAC_CAU_Y_TRI_BENH } from '../activities/cau-y-tri-benh-rules';
import { DungSuService } from '../activities/activities.service';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { chungNhanTronMenhDeNguonQ11 } from './q11-original-section-closure';
import { timChuHanChoRuleNguonQ11 } from './q11-original-lexical-proof';

const muc = DANH_MUC_73_DUNG_SU_Q11[35]!;
describe('Q11 §36 求醫療病: source 15 Yi/22 Ji', () => {
  it('pins original exact Hán text, Vietnamese p853/PDF860 and 37 source-mapped production rules', () => {
    expect(muc).toMatchObject({
      so: 36,
      maMucNguon: 'Q11:SECTION_36',
      tieuDeHan: '求醫療病',
      trangHanMoDau: '16a',
    });
    const src = layNguyenVanHanMucQ11(muc.maMucNguon)!;
    expect(src.nenHan).toBe('宜天徳月徳天徳合月徳合天赦月恩四相時徳天后除日破日天醫開日解神除神');
    expect(src.kyHan).toBe(
      '忌月建平日死神收日滿日閉日劫煞災煞月煞月刑月害月厭大時遊禍天吏死氣四廢五墓往亡未日每月十五日朔弦望日',
    );
    expect(QUY_TAC_CAU_Y_TRI_BENH).toHaveLength(37);
    for (const rule of QUY_TAC_CAU_Y_TRI_BENH) {
      expect(timChuHanChoRuleNguonQ11(muc.maMucNguon, rule), rule.ma).not.toBeNull();
    }
    const cert = chungNhanTronMenhDeNguonQ11(muc, QUY_TAC_CAU_Y_TRI_BENH)!;
    expect(cert).not.toBeNull();
    expect(cert).toMatchObject({
      trangViet: 853,
      trangHanMoDau: '16a',
      soMenhDeKyGoc: 22,
      daKhoaVanBanHaiChungBan: true,
      duocKetLuanNgay: false,
    });
    expect(cert.cacMenhDeNen).toHaveLength(15);
    expect(cert.cacMenhDeKy).toHaveLength(22);
    expect(cert.cacMenhDeNen.map((x) => x.chuHan)).toContain('天后');
    expect(cert.cacMenhDeKy.map((x) => x.chuHan).slice(-3)).toEqual(['未日', '十五日', '朔弦望']);
  });
  it('720 month × 60 Can Chi: 天醫=Q4 Trực Thành; Mùi independent; lunar 15 and phases separate', () => {
    const factors = new TinhYeuToNgayService();
    for (const month of DIA_CHI_THEO_THU_TU) {
      for (let i = 0; i < 60; i++) {
        const canChiNgay = {
          can: THIEN_CAN_THEO_THU_TU[i % 10]!,
          chi: DIA_CHI_THEO_THU_TU[i % 12]!,
        };
        const yeuTo = factors.tinh({
          chiThang: month,
          canNgay: canChiNgay.can,
          chiNgay: canChiNgay.chi,
          dangThoVuong: false,
        });
        const cert = chungNhanTronMenhDeNguonQ11(muc, QUY_TAC_CAU_Y_TRI_BENH, {
          chiThangTheoTiet: month,
          tietKhiDoiChiThangTrongNgay: [],
          canChiNgay,
          yeuTo,
        })!;
        expect(cert.cacMenhDeNen.find((c) => c.chuHan === '天醫')?.ketQuaDieuKien).toBe(
          tinhThapNhiTruc(month, canChiNgay.chi) === ThapNhiTruc.THANH
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(cert.cacMenhDeKy.find((c) => c.chuHan === '未日')?.ketQuaDieuKien).toBe(
          canChiNgay.chi === DiaChi.MUI ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN',
        );
        expect(cert.cacMenhDeKy.find((c) => c.chuHan === '十五日')?.ketQuaDieuKien).toBe(
          'CHUA_DU_CHUNG_CU',
        );
        expect(cert.cacMenhDeKy.find((c) => c.chuHan === '朔弦望')?.ketQuaDieuKien).toBe(
          'CHUA_DU_CHUNG_CU',
        );
        expect(cert.duocKetLuanNgay).toBe(false);
      }
    }
  });

  it('full 37-rule source rejects subsets, duplicates, forged Việt p853 and wrong Q4 alias', () => {
    const forged = [
      QUY_TAC_CAU_Y_TRI_BENH.slice(1),
      [...QUY_TAC_CAU_Y_TRI_BENH, QUY_TAC_CAU_Y_TRI_BENH[0]!],
      QUY_TAC_CAU_Y_TRI_BENH.map((r) => ({
        ...r,
        nguon: r.nguon.map((ref) => ({ ...ref, daXacMinh: false })),
      })),
      QUY_TAC_CAU_Y_TRI_BENH.map((r) => ({
        ...r,
        nguon: r.nguon.map((ref) => ({ ...ref, trang: ref.quyen === 11 ? 854 : ref.trang })),
      })),
      QUY_TAC_CAU_Y_TRI_BENH.map((r) =>
        r.dieuKien.loai === 'YEU_TO' && r.dieuKien.ma === MaYeuTo.THIEN_Y
          ? { ...r, dieuKien: { loai: 'YEU_TO' as const, ma: MaYeuTo.THIEN_HY } }
          : r,
      ),
    ];
    for (const changed of forged) {
      expect(() => chungNhanTronMenhDeNguonQ11(muc, changed)).toThrow(/Q11/);
    }
  });

  it('the same source certificate survives the runtime service adapter', () => {
    const rule = new DungSuService().layQuyTac(muc.maVerticalHienTai!);
    expect(rule).toHaveLength(37);
    expect(chungNhanTronMenhDeNguonQ11(muc, rule)?.daKhoaVanBanHaiChungBan).toBe(true);
  });
});
