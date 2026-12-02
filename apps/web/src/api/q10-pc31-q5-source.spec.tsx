import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { ChungCuBonYeuToQ5ChoPC31 } from '../components/q11-day-source-explorer';
import { kiemTraQ5PC31NguonNgay, type ChungCuQ5PC31NguonNgayApi } from './q10-pc31-q5-source';

const source: ChungCuQ5PC31NguonNgayApi = {
  ngayDanSu: '2026-03-20',
  muiGio: 'Asia/Ho_Chi_Minh',
  maKhoan: 'Q10:PHO_CHU_31',
  chiThangTheoTiet: 'MAO',
  canChiNgay: { can: 'KY', chi: 'MAO' },
  cacYeuTo: [
    {
      ma: 'THIEN_DUC_HOP',
      tenGoc: '天德合',
      folioHanQ5: 'WYG_005-12b',
      trangVietQ5: 398,
      coPhepDocNgayNguonQ5: false,
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    },
    {
      ma: 'NGUYET_DUC_HOP',
      tenGoc: '月德合',
      folioHanQ5: 'WYG_005-14b',
      trangVietQ5: 400,
      coPhepDocNgayNguonQ5: true,
      ketQuaDieuKien: 'KHOP_DIEU_KIEN',
    },
    {
      ma: 'THIEN_XA',
      tenGoc: '天赦',
      folioHanQ5: 'WYG_005-20b',
      trangVietQ5: 407,
      coPhepDocNgayNguonQ5: true,
      ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
    },
    {
      ma: 'THIEN_NGUYEN',
      tenGoc: '天願',
      folioHanQ5: 'WYG_005-23b',
      trangVietQ5: 411,
      coPhepDocNgayNguonQ5: true,
      ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN',
    },
  ],
  tinhTrangPhepDongHoi: 'CHUA_XAC_DINH_Y_NGHIA_DUC_HOP_CUNG_XA_NGUYEN_TU_Q10',
  duocXacNhanDongHoiTheoQ10: false,
  duocBoTatCaKy: false,
  duocKetLuanNgay: false,
  phamVi: 'Q5_BON_YEU_TO_NGUON_Q10_PC31_CHUA_KHOA_DONG_HOI',
};
const D = (c: typeof source) => structuredClone(c);

describe('D8 Q10 PC31 × four Q5 source day operands, no verdict UI', () => {
  it('validates exact four Q5 source IDs and 4-仲 directional TianDucHop UNKNOWN', () => {
    expect(kiemTraQ5PC31NguonNgay(source, '2026-03-20', 'Asia/Ho_Chi_Minh')).toBe(true);
    const html = renderToStaticMarkup(
      <ChungCuBonYeuToQ5ChoPC31
        chungCu={source}
        ngayDanSu={source.ngayDanSu}
        muiGio={source.muiGio}
      />,
    );
    for (const literal of [
      'Q10 khoản 31',
      'Q5',
      'Thiên Đức Hợp',
      'phương quẻ',
      'Chưa có oracle đồng hội',
      'Không được xóa Kị',
      'WYG_005-12b',
      'WYG_005-14b',
      'WYG_005-20b',
      'WYG_005-23b',
      '2026-03-20',
      'Asia/Ho_Chi_Minh',
    ])
      expect(html).toContain(literal);
    expect(html).toContain('chưa có Can ngày để chứng âm tính');
    expect(html).toContain('Trùng Can/Chi vị trí nguồn');
    expect(html).not.toContain('Đã kết luận ngày tốt');
  });

  it('blank source certificate renders nothing, never a false absence of original Yi or Ji', () => {
    expect(
      renderToStaticMarkup(
        <ChungCuBonYeuToQ5ChoPC31
          chungCu={undefined}
          ngayDanSu={source.ngayDanSu}
          muiGio={source.muiGio}
        />,
      ),
    ).toBe('');
    expect(
      renderToStaticMarkup(
        <ChungCuBonYeuToQ5ChoPC31
          chungCu={null}
          ngayDanSu={source.ngayDanSu}
          muiGio={source.muiGio}
        />,
      ),
    ).toBe('');
    expect(kiemTraQ5PC31NguonNgay(null, source.ngayDanSu, source.muiGio)).toBe(false);
  });

  it('client FAILS CLOSED on forged month/day identity, four Q5 statuses, Hán/Viet folios or permissions', () => {
    const changed: Array<(c: ChungCuQ5PC31NguonNgayApi) => void> = [
      (c) => {
        c.ngayDanSu = '2026-03-21';
      },
      (c) => {
        c.muiGio = 'UTC';
      },
      (c) => {
        c.maKhoan = 'Q10:PHO_CHU_30' as typeof c.maKhoan;
      },
      (c) => {
        c.chiThangTheoTiet = 'NGO';
        c.cacYeuTo[0]!.coPhepDocNgayNguonQ5 = true;
      },
      (c) => {
        c.chiThangTheoTiet = 'DAN';
      },
      (c) => {
        c.canChiNgay.can = 'UNKNOWN';
      },
      (c) => {
        c.canChiNgay.chi = 'UNKNOWN';
      },
      (c) => {
        c.cacYeuTo[0]!.coPhepDocNgayNguonQ5 = true;
      },
      (c) => {
        c.cacYeuTo[0]!.ketQuaDieuKien = 'KHONG_KHOP_DIEU_KIEN';
      },
      (c) => {
        c.cacYeuTo[0]!.ketQuaDieuKien = 'KHOP_DIEU_KIEN';
      },
      (c) => {
        c.cacYeuTo[0]!.folioHanQ5 = 'WYG_005-13b';
      },
      (c) => {
        c.cacYeuTo[0]!.trangVietQ5 = 399;
      },
      (c) => {
        c.cacYeuTo[1]!.coPhepDocNgayNguonQ5 = false;
      },
      (c) => {
        c.cacYeuTo[2]!.ma = 'THIEN_NGUYEN';
      },
      (c) => {
        c.cacYeuTo = c.cacYeuTo.slice(1);
      },
      (c) => {
        c.duocXacNhanDongHoiTheoQ10 = true as false;
      },
      (c) => {
        c.duocBoTatCaKy = true as false;
      },
      (c) => {
        c.duocKetLuanNgay = true as false;
      },
      (c) => {
        c.tinhTrangPhepDongHoi = 'DA_CHUNG_NHAN' as typeof c.tinhTrangPhepDongHoi;
      },
      (c) => {
        c.phamVi = 'PHO_CHU_DA_KHOA' as typeof c.phamVi;
      },
    ];
    for (const change of changed) {
      const forged = D(source);
      change(forged);
      expect(kiemTraQ5PC31NguonNgay(forged, source.ngayDanSu, source.muiGio)).toBe(false);
      const html = renderToStaticMarkup(
        <ChungCuBonYeuToQ5ChoPC31
          chungCu={forged}
          ngayDanSu={source.ngayDanSu}
          muiGio={source.muiGio}
        />,
      );
      expect(html).toContain('không thể dùng để phô chú');
      expect(html).not.toContain('Trùng Can/Chi vị trí nguồn');
    }
  });

  it('changing the month to an ordinary Can month requires a day-readable TianDucHop; UNKNOWN still allowed for Jie', () => {
    const ordinary = D(source);
    ordinary.chiThangTheoTiet = 'DAN';
    ordinary.cacYeuTo[0]!.coPhepDocNgayNguonQ5 = true;
    ordinary.cacYeuTo[0]!.ketQuaDieuKien = 'KHONG_KHOP_DIEU_KIEN';
    expect(kiemTraQ5PC31NguonNgay(ordinary, ordinary.ngayDanSu, ordinary.muiGio)).toBe(true);
    ordinary.cacYeuTo[0]!.ketQuaDieuKien = 'CHUA_DU_CHUNG_CU';
    expect(kiemTraQ5PC31NguonNgay(ordinary, ordinary.ngayDanSu, ordinary.muiGio)).toBe(true);
    ordinary.cacYeuTo[0]!.coPhepDocNgayNguonQ5 = false;
    expect(kiemTraQ5PC31NguonNgay(ordinary, ordinary.ngayDanSu, ordinary.muiGio)).toBe(false);
  });
});
