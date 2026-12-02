import { afterEach, describe, expect, it } from 'vitest';

import { taoUngDung } from '../bootstrap';
import { SachHiepKyController } from './book-public.controller';
import { DIEU_LE_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { laySaiKhacNguonHan } from './han-source-discrepancies';

const controller = new SachHiepKyController();

describe('D8: one pinned Hán Q10 clause source lookup, NOT a full Q10 annotation interpreter', () => {
  it('31 source clauses exactly in original order with source pages, no annotation/day verdict', () => {
    for (const [i, clause] of DIEU_LE_PHO_CHU_Q10.entries()) {
      const got = controller.nguyenVanHanQ10(clause.ma);
      expect(got.quyen).toBe(10);
      expect(got.so).toBe(i + 1);
      expect(got.maKhoan).toBe(clause.ma);
      expect(got.trangHan).toEqual(clause.trangHan.map((page) => 'WYG_010-' + page));
      expect(got.nguyenVanHan).toBe(clause.nguyenVanHan);
      expect(got.phamVi).toBe('NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN');
      expect(got.duocPhepPhoChu).toBe(false);
      expect(got.duocKetLuanNgay).toBe(false);
      expect(got).not.toHaveProperty('ngayTot');
      if (i === 22) {
        expect(got.tinhTrangBanViet).toBe('BI_LUOC_KHOAN_PC23');
        expect(got.trangVietDinhVi).toBeNull();
        expect(got.chiTietSaiKhac).toMatchObject({
          ma: 'Q10_PHO_CHU_PC23_VIET_OMISSION',
          loai: 'VIET_HAN_NOI_DUNG',
          quyen: 10,
          anchorHan: 'KR3g0051_WYG_010-76a',
          banViet: 'KHONG_CO_CAU_VIET_TUONG_UNG',
          tapVietKhaoSat: 1,
          trangInVietDaKhaoSat: [836, 837],
          trangPdfVietDaKhaoSat: [843, 844],
          chinhSach: 'KHONG_KICH_HOAT_PC23_KHI_CHUA_CO_ORACLE',
          duocPhepPhoChu: false,
          duocKetLuanNgay: false,
        });
        expect(got.chiTietSaiKhac?.ma).toBe(clause.saiKhacIds?.[0]);
        expect(got.chiTietSaiKhac?.anchorHan).toBe(
          laySaiKhacNguonHan('Q10_PHO_CHU_PC23_VIET_OMISSION')?.anchorHan,
        );
      } else if (i === 29) {
        expect(got.tinhTrangBanViet).toBe('KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30');
        expect(got.trangVietDinhVi).toBe(837);
        expect(got.nguyenVanHan).toBe('凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日');
        expect(got.chiTietSaiKhac).toMatchObject({
          ma: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
          loai: 'VIET_HAN_NOI_DUNG',
          quyen: 10,
          anchorHan: 'KR3g0051_WYG_010-77a',
          banViet: 'IN_NGUYET_KIEN_KHONG_PHAI_NGUYET_YEM',
          tenKyViet: 'Nguyệt kiến',
          tenKyHan: '月厭',
          tapVietKhaoSat: 1,
          trangInVietDaKhaoSat: [837],
          trangPdfVietDaKhaoSat: [844],
          chinhSach: 'GIU_SAI_KHAC_PC30_KHONG_XOA_KY',
          duocPhepPhoChu: false,
          duocKetLuanNgay: false,
        });
        expect(got.chiTietSaiKhac?.ma).toBe(clause.saiKhacIds?.[0]);
        expect(got.chiTietSaiKhac?.anchorHan).toBe(
          laySaiKhacNguonHan('Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM')?.anchorHan,
        );
      } else if (i === 30) {
        expect(got.tinhTrangBanViet).toBe('BI_LUOC_CAP_THANG_BAY_PC31');
        expect(got.trangVietDinhVi).toBe(837);
        expect(got.chiTietSaiKhac).toMatchObject({
          ma: 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN',
          loai: 'VIET_HAN_NOI_DUNG',
          quyen: 10,
          anchorHan: 'KR3g0051_WYG_010-77a',
          banViet: 'BAY_CAP_THIEU_THANG_BAY_MAU_THAN',
          tapVietKhaoSat: 1,
          trangInVietDaKhaoSat: [837, 838],
          trangPdfVietDaKhaoSat: [844, 845],
          capThieuChinhXac: '七月戊申',
          soCapHan: 8,
          soCapViet: 7,
          chinhSach: 'KHONG_TU_THEM_CAP_VIET_HOAC_TUYEN_BO_PHO_CHU_PC31',
          duocPhepPhoChu: false,
          duocKetLuanNgay: false,
        });
        expect(got.chiTietSaiKhac?.ma).toBe(clause.saiKhacIds?.[0]);
      } else {
        expect(got.tinhTrangBanViet).toBe('DA_DINH_VI_CHUA_DU_ORACLE');
        expect(got.trangVietDinhVi).toBe(clause.trangViet);
        expect(got.chiTietSaiKhac).toBeNull();
      }
    }
  });

  it('Q10 priority clauses and PC23 Hán-only remain in the right source scope', () => {
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_01').nguyenVanHan).toContain('較量其吉凶之輕重');
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_04').nguyenVanHan).toContain('遇徳猶忌');
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_18').nguyenVanHan).toContain('止註所忌之事');
    const missingVietnamese = controller.nguyenVanHanQ10('Q10:PHO_CHU_23');
    expect(missingVietnamese.nguyenVanHan).toContain('專忌');
    expect(missingVietnamese.trangVietDinhVi).toBeNull();
    expect(missingVietnamese.chiTietSaiKhac?.trangInVietDaKhaoSat).toEqual([836, 837]);
    expect(missingVietnamese.chiTietSaiKhac?.trangPdfVietDaKhaoSat).toEqual([843, 844]);
    expect(missingVietnamese.chiTietSaiKhac).not.toHaveProperty('banDichViet');
    expect(missingVietnamese.duocPhepPhoChu).toBe(false);
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_22').chiTietSaiKhac).toBeNull();
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_24').chiTietSaiKhac).toBeNull();
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_25').nguyenVanHan).toContain('有宜安葬');
    expect(controller.nguyenVanHanQ10('Q10:PHO_CHU_31').nguyenVanHan).toContain('諸事不忌');
  });

  it('no arbitrary id/query auto-fallback to some other original clause', () => {
    for (const invalid of [
      undefined,
      '',
      'Q10:PHO_CHU_00',
      'Q10:PHO_CHU_32',
      'Q11:SECTION_23',
      '23',
    ]) {
      expect(() => controller.nguyenVanHanQ10(invalid)).toThrow('Cần mã nguồn Q10');
    }
  });
});

describe('GET /book/volumes/10/original-clauses, original source only', () => {
  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });
  it('HTTP Q10 PC23 Hán-only, PC31 exceptional final clause and existing Q11 endpoints', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const pc23 = await fetch(base + '/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_23');
    expect(pc23.status).toBe(200);
    const data = (await pc23.json()) as ReturnType<typeof controller.nguyenVanHanQ10>;
    expect(data.tinhTrangBanViet).toBe('BI_LUOC_KHOAN_PC23');
    expect(data.trangVietDinhVi).toBeNull();
    expect(data.nguyenVanHan).toContain('如遇專忌之日則仍註忌');
    expect(data.chiTietSaiKhac).toMatchObject({
      ma: 'Q10_PHO_CHU_PC23_VIET_OMISSION',
      anchorHan: 'KR3g0051_WYG_010-76a',
      trangInVietDaKhaoSat: [836, 837],
      trangPdfVietDaKhaoSat: [843, 844],
      banViet: 'KHONG_CO_CAU_VIET_TUONG_UNG',
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
    expect(data.duocPhepPhoChu).toBe(false);
    const pc30 = await fetch(base + '/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_30');
    expect(pc30.status).toBe(200);
    const conflict = (await pc30.json()) as ReturnType<typeof controller.nguyenVanHanQ10>;
    expect(conflict.nguyenVanHan).toBe('凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日');
    expect(conflict.tinhTrangBanViet).toBe('KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30');
    expect(conflict.chiTietSaiKhac).toMatchObject({
      tenKyViet: 'Nguyệt kiến',
      tenKyHan: '月厭',
      duocPhepPhoChu: false,
      duocKetLuanNgay: false,
    });
    const pc31 = await fetch(base + '/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_31');
    expect(pc31.status).toBe(200);
    expect(
      ((await pc31.json()) as ReturnType<typeof controller.nguyenVanHanQ10>).nguyenVanHan,
    ).toMatch(/^二月甲戌/);
    expect((await fetch(base + '/book/volumes/10/original-clauses')).status).toBe(400);
    expect(
      (await fetch(base + '/book/volumes/11/original-clauses?maMucNguon=Q11%3ASECTION_33')).status,
    ).toBe(200);
    expect((await fetch(base + '/book/volumes')).status).toBe(200);
  });
});
