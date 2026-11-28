import { describe, expect, it } from 'vitest';

import { LoaiCongViec } from '../activities/activity-rule';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { TietKhi } from '../calendar/domain/solar-term';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DanhGiaNgayService } from '../evaluation/evaluation.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { XemNgayService } from './date-selection.service';

function taoService(): XemNgayService {
  const tietKhi = new TinhTietKhiService();
  const thoVuong = new TinhThoVuongService(tietKhi);
  const lich = new TinhLichService(tietKhi, thoVuong);
  return new XemNgayService(
    lich,
    new TinhYeuToNgayService(),
    new DungSuService(),
    new DanhGiaNgayService(),
  );
}

describe('XemNgayService CUOI_HOI end-to-end', () => {
  it('orchestrates calendar -> factors -> Q11 -> Q10 with explanation', () => {
    const result = taoService().xemCuoiHoi(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.yeuTo.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for the same instant and timezone', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemCuoiHoi(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemCuoiHoi(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService DI_CHUYEN end-to-end', () => {
  it('orchestrates calendar -> factors -> Q11 DI_CHUYEN -> activity-specific evaluation', () => {
    const result = taoService().xemDiChuyen(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.yeuTo.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'DI_CHUYEN')).toBe(true);
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for DI_CHUYEN with the same instant and timezone', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemDiChuyen(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemDiChuyen(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService QUAN_DAI end-to-end', () => {
  it('orchestrates calendar -> factors -> source-resolved Q11 -> Q10 Quan đới resolver', () => {
    const result = taoService().xemQuanDai(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'QUAN_DAI')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for QUAN_DAI', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemQuanDai(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemQuanDai(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService NHAP_HOC end-to-end', () => {
  it('orchestrates calendar -> factors -> exact Q11 忌無 -> universal Q10 hard-ban subset', () => {
    const result = taoService().xemNhapHoc(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'NHAP_HOC')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for NHAP_HOC', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemNhapHoc(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemNhapHoc(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService YEN_HOI end-to-end', () => {
  it('orchestrates calendar -> Q5 factors -> exact Q11 -> Q10 Yến hội resolver', () => {
    const result = taoService().xemYenHoi(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'YEN_HOI')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for YEN_HOI', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemYenHoi(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemYenHoi(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService KHANH_THUONG end-to-end', () => {
  it('orchestrates calendar -> exact Q11 -> Q10 Khánh thưởng resolver', () => {
    const result = taoService().xemKhanhThuong(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'KHANH_THUONG')).toBe(
      true,
    );
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for KHANH_THUONG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemKhanhThuong(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemKhanhThuong(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService TE_TU end-to-end', () => {
  it('orchestrates calendar -> Q6 ritual factors -> exact Hán Q11 -> Q10 universal hard subset', () => {
    const result = taoService().xemTeTu(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'TE_TU')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for TE_TU', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemTeTu(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemTeTu(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService CAU_PHUC end-to-end', () => {
  it('orchestrates calendar -> Q5/Q6/calendar factors -> Q11/Q10 Cầu phúc resolver', () => {
    const result = taoService().xemCauPhuc(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CAU_PHUC')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for CAU_PHUC', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemCauPhuc(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemCauPhuc(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService CAU_TU end-to-end', () => {
  it('orchestrates calendar -> inherited Q5/Q6/calendar blockers -> Q11/Q10 Cầu tự resolver', () => {
    const result = taoService().xemCauTu(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CAU_TU')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for CAU_TU', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemCauTu(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemCauTu(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService GIAI_TRU end-to-end', () => {
  it('orchestrates calendar -> Q5 Giải Thần -> exact Hán Q11 -> source-resolved Q10', () => {
    const result = taoService().xemGiaiTru(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'GIAI_TRU')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for GIAI_TRU', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemGiaiTru(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemGiaiTru(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService TAM_GOI end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> Phục Xã/global-hard Q10 semantics', () => {
    const result = taoService().xemTamGoi(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'TAM_GOI')).toBe(true);
  });

  it('is deterministic for TAM_GOI', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemTamGoi(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemTamGoi(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar marks exactly five Phục/Xã milestones as activity Kị', () => {
    const service = taoService();
    for (const day of ['2026-03-25', '2026-07-15', '2026-07-25', '2026-08-14', '2026-09-21']) {
      const result = service.xemTamGoi(new Date(day + 'T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
      expect(result.ngayDanSu).toBe(day);
      expect(result.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_XA)).toBe(true);
      expect(result.danhGia.coKy).toBe(true);
      expect(
        result.danhGia.dongGop.some(
          (item) =>
            item.quyTac.dieuKien.loai === 'YEU_TO' &&
            item.quyTac.dieuKien.ma === MaYeuTo.PHUC_XA &&
            item.trangThai === 'HIEU_LUC',
        ),
      ).toBe(true);
    }
  });

  it('Phục Xã does not spill into adjacent days; Hợi/Trừ can remain Nên', () => {
    const service = taoService();
    for (const day of ['2026-03-26', '2026-07-16', '2026-07-20', '2026-08-15', '2026-09-22']) {
      const result = service.xemTamGoi(new Date(day + 'T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
      expect(result.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_XA)).toBe(false);
      expect(
        result.danhGia.dongGop.some(
          (item) =>
            item.quyTac.dieuKien.loai === 'YEU_TO' && item.quyTac.dieuKien.ma === MaYeuTo.PHUC_XA,
        ),
      ).toBe(false);
    }
    const afterSpring = service.xemTamGoi(new Date('2026-03-26T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(afterSpring.danhGia.coNen).toBe(true);
    expect(afterSpring.danhGia.coKy).toBe(false);
  });

  it('both Nên and Phục Xã Kị remain traceable when they coincide', () => {
    const result = taoService().xemTamGoi(new Date('2026-09-21T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.truc).toBe(ThapNhiTruc.TRU);
    expect(result.danhGia.coNen).toBe(true);
    expect(result.danhGia.coKy).toBe(true);
    expect(result.giaiThich.nen.some((item) => item.startsWith('TRUC_TRU'))).toBe(true);
    expect(result.giaiThich.ky.some((item) => item.startsWith('PHUC_XA'))).toBe(true);
  });
});

describe('XemNgayService CHUA_MAT end-to-end', () => {
  it('Q11 0 Nên / 1 Kị -> Q10 Bế monthly semantics and universal hard', () => {
    const result = taoService().xemChuaMat(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.coNen).toBe(false);
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CHUA_MAT')).toBe(true);
  });

  it('is deterministic for CHUA_MAT', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemChuaMat(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemChuaMat(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar distinguishes Bế Kị, virtue relief, Tứ Sinh delegate and global hard', () => {
    const service = taoService();
    const ngay = (day: string) =>
      service.xemChuaMat(new Date(day + 'T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    const beKy = ngay('2026-01-01');
    const beDuc = ngay('2026-01-26');
    const beTuSinh = ngay('2026-03-04');
    const noKy = ngay('2026-01-03');
    const hard = ngay('2026-01-02');

    expect(beKy.truc).toBe(ThapNhiTruc.BE);
    expect(beKy.danhGia.coNen).toBe(false);
    expect(beKy.danhGia.coKy).toBe(true);
    expect(beKy.giaiThich.ky.some((item) => item.startsWith('TRUC_BE'))).toBe(true);

    expect(beDuc.truc).toBe(ThapNhiTruc.BE);
    expect(beDuc.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC)).toBe(true);
    expect(beDuc.danhGia.coNen).toBe(false);
    expect(beDuc.danhGia.coKy).toBe(false);
    expect(beDuc.giaiThich.biLoai.some((item) => item.startsWith('TRUC_BE'))).toBe(true);

    expect(beTuSinh.truc).toBe(ThapNhiTruc.BE);
    expect(beTuSinh.chiThang).toBe(DiaChi.DAN);
    expect(beTuSinh.danhGia.coNen).toBe(false);
    expect(beTuSinh.danhGia.coKy).toBe(false);
    expect(beTuSinh.giaiThich.biLoai.some((item) => item.startsWith('TRUC_BE'))).toBe(true);
    expect(beTuSinh.giaiThich.xungDot.some((item) => item.includes('theo Nguyệt Sát'))).toBe(true);
    expect(beTuSinh.giaiThich.xungDot.some((item) => item.includes('NGUYET_SAT'))).toBe(false);

    expect(noKy.truc).not.toBe(ThapNhiTruc.BE);
    expect(noKy.danhGia.coNen).toBe(false);
    expect(noKy.danhGia.coKy).toBe(false);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coNen).toBe(false);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService CHINH_DUNG_CAT_TOC end-to-end', () => {
  it('orchestrates astronomical lunar day -> typed Q11 conditions -> source-resolved Q10', () => {
    const result = taoService().xemChinhDungCatToc(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CHINH_DUNG_CAT_TOC'),
    ).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for CHINH_DUNG_CAT_TOC', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemChinhDungCatToc(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemChinhDungCatToc(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('carries real lunar-day context into NGAY_AM rules', () => {
    const service = taoService();
    const start = new Date('2026-01-01T05:00:00.000Z');
    let found12 = false;
    let found15 = false;

    for (let offset = 0; offset < 45 && (!found12 || !found15); offset += 1) {
      const result = service.xemChinhDungCatToc(
        new Date(start.getTime() + offset * 86_400_000),
        'Asia/Ho_Chi_Minh',
      );
      found12 ||= result.danhGia.dongGop.some(
        (item) =>
          item.quyTac.dieuKien.loai === 'NGAY_AM' &&
          item.quyTac.dieuKien.ngay === 12 &&
          item.trangThai === 'HIEU_LUC',
      );
      found15 ||= result.danhGia.dongGop.some(
        (item) =>
          item.quyTac.dieuKien.loai === 'NGAY_AM' &&
          item.quyTac.dieuKien.ngay === 15 &&
          item.trangThai === 'HIEU_LUC',
      );
    }

    expect(found12).toBe(true);
    expect(found15).toBe(true);
  });
});

describe('XemNgayService CAU_Y_TRI_BENH end-to-end', () => {
  it('orchestrates astronomy/lunar context -> exact Q11 -> medical-specific Q10 resolver', () => {
    const result = taoService().xemCauYTriBenh(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CAU_Y_TRI_BENH')).toBe(
      true,
    );
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for CAU_Y_TRI_BENH', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemCauYTriBenh(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemCauYTriBenh(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('carries real 朔弦望 and lunar 15 calendar facts into Q11 blockers', () => {
    const service = taoService();
    const soc = service.xemCauYTriBenh(new Date('2024-02-10T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const vong15 = service.xemCauYTriBenh(new Date('2024-02-24T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(soc.yeuTo.some((item) => item.ma === MaYeuTo.SOC_HUYEN_VONG)).toBe(true);
    expect(
      soc.danhGia.dongGop.some(
        (item) =>
          item.quyTac.ma === 'CAU_Y_TRI_BENH_KY_SOC_HUYEN_VONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);
    expect(
      vong15.danhGia.dongGop.some(
        (item) =>
          item.quyTac.dieuKien.loai === 'NGAY_AM' &&
          item.quyTac.dieuKien.ngay === 15 &&
          item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);
    expect(vong15.yeuTo.some((item) => item.ma === MaYeuTo.SOC_HUYEN_VONG)).toBe(true);
  });
});

describe('XemNgayService SUA_MONG_TAY_CHAN end-to-end', () => {
  it('orchestrates lunar context -> exact Q11 -> shared grooming Q10 semantics', () => {
    const result = taoService().xemSuaMongTayChan(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'SUA_MONG_TAY_CHAN'),
    ).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
  });

  it('is deterministic for SUA_MONG_TAY_CHAN', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemSuaMongTayChan(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemSuaMongTayChan(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real lunar calendar activates all six 人神所在日 blockers', () => {
    const service = taoService();
    const start = new Date('2026-01-01T05:00:00.000Z');
    const expected = new Set([1, 6, 15, 19, 21, 23]);
    const found = new Set<number>();

    for (let offset = 0; offset < 45 && found.size < expected.size; offset += 1) {
      const result = service.xemSuaMongTayChan(
        new Date(start.getTime() + offset * 86_400_000),
        'Asia/Ho_Chi_Minh',
      );
      for (const item of result.danhGia.dongGop) {
        if (
          item.quyTac.dieuKien.loai === 'NGAY_AM' &&
          expected.has(item.quyTac.dieuKien.ngay) &&
          item.trangThai === 'HIEU_LUC'
        ) {
          found.add(item.quyTac.dieuKien.ngay);
        }
      }
    }

    expect(found).toEqual(expected);
  });
});

describe('XemNgayService MAY_DO end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> supplemental Q10 star Kị', () => {
    const result = taoService().xemMayDo(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'MAY_DO')).toBe(true);
  });

  it('is deterministic for MAY_DO', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemMayDo(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemMayDo(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real Q9 Trường Tinh produces named supplemental Q10 Kị', () => {
    const result = taoService().xemMayDo(new Date('2026-09-12T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.yeuTo.some((item) => item.ma === MaYeuTo.TRUONG_TINH)).toBe(true);
    expect(result.danhGia.coKy).toBe(true);
    expect(
      result.danhGia.xungDotDaApDung.some((item) => item.ma === 'MAY_DO_Q10_TRUONG_TINH_KY'),
    ).toBe(true);
    expect(result.giaiThich.xungDot.some((text) => text.includes('Trường Tinh'))).toBe(true);
  });

  it('real Q9 Đoản Tinh produces named supplemental Q10 Kị', () => {
    const result = taoService().xemMayDo(new Date('2026-09-28T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.yeuTo.some((item) => item.ma === MaYeuTo.DOAN_TINH)).toBe(true);
    expect(result.danhGia.coKy).toBe(true);
    expect(result.giaiThich.xungDot.some((text) => text.includes('Đoản Tinh'))).toBe(true);
  });
});

describe('XemNgayService LAP_KHE_UOC_GIAO_DICH end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> trade-specific Q10 resolver', () => {
    const result = taoService().xemLapKheUocGiaoDich(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'LAP_KHE_UOC_GIAO_DICH'),
    ).toBe(true);
  });

  it('is deterministic for LAP_KHE_UOC_GIAO_DICH', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemLapKheUocGiaoDich(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemLapKheUocGiaoDich(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real Q9 Trường/Đoản Tinh produce named supplemental Q10 Kị', () => {
    const service = taoService();
    const truong = service.xemLapKheUocGiaoDich(
      new Date('2026-09-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const doan = service.xemLapKheUocGiaoDich(
      new Date('2026-09-28T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(truong.yeuTo.some((item) => item.ma === MaYeuTo.TRUONG_TINH)).toBe(true);
    expect(doan.yeuTo.some((item) => item.ma === MaYeuTo.DOAN_TINH)).toBe(true);
    expect(truong.danhGia.coKy).toBe(true);
    expect(doan.danhGia.coKy).toBe(true);
    expect(truong.giaiThich.xungDot.some((text) => text.includes('Trường Tinh'))).toBe(true);
    expect(doan.giaiThich.xungDot.some((text) => text.includes('Đoản Tinh'))).toBe(true);
  });
});

describe('XemNgayService NAP_TAI end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> Nạp tài Q10 resolver', () => {
    const result = taoService().xemNapTai(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'NAP_TAI')).toBe(true);
  });

  it('is deterministic for NAP_TAI', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemNapTai(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemNapTai(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real Q9 Trường/Đoản Tinh produce named supplemental Q10 Kị', () => {
    const service = taoService();
    const truong = service.xemNapTai(new Date('2026-09-12T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const doan = service.xemNapTai(new Date('2026-09-28T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(truong.yeuTo.some((item) => item.ma === MaYeuTo.TRUONG_TINH)).toBe(true);
    expect(doan.yeuTo.some((item) => item.ma === MaYeuTo.DOAN_TINH)).toBe(true);
    expect(truong.danhGia.coKy).toBe(true);
    expect(doan.danhGia.coKy).toBe(true);
    expect(truong.giaiThich.xungDot.some((text) => text.includes('Trường Tinh'))).toBe(true);
    expect(doan.giaiThich.xungDot.some((text) => text.includes('Đoản Tinh'))).toBe(true);
  });
});

describe('XemNgayService MO_KHO_XUAT_HANG_TIEN end-to-end', () => {
  it('orchestrates calendar/factors -> canonical Q11 -> warehouse-specific Q10 resolver', () => {
    const result = taoService().xemMoKhoXuatHangTien(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'MO_KHO_XUAT_HANG_TIEN'),
    ).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
  });

  it('is deterministic for MO_KHO_XUAT_HANG_TIEN', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemMoKhoXuatHangTien(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemMoKhoXuatHangTien(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService SUA_BUONG_SAN_PHU end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> maternity-room Q10 resolver', () => {
    const result = taoService().xemSuaBuongSanPhu(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'SUA_BUONG_SAN_PHU'),
    ).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
  });

  it('is deterministic for SUA_BUONG_SAN_PHU', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemSuaBuongSanPhu(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemSuaBuongSanPhu(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps Khai clean and source-exact relief/hard branches', () => {
    const service = taoService();
    const khai = service.xemSuaBuongSanPhu(
      new Date('2026-02-07T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const tuThan = service.xemSuaBuongSanPhu(
      new Date('2026-03-21T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const tuKhi = service.xemSuaBuongSanPhu(
      new Date('2026-05-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoVuong = service.xemSuaBuongSanPhu(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(khai.truc).toBe(ThapNhiTruc.KHAI);
    expect(khai.danhGia.coNen).toBe(true);
    expect(khai.danhGia.coKy).toBe(false);

    expect(tuThan.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(tuThan.danhGia.coKy).toBe(false);
    expect(tuThan.giaiThich.biLoai.some((text) => text.startsWith('TU_THAN:'))).toBe(true);

    expect(tuKhi.yeuTo.some((item) => item.ma === MaYeuTo.TU_KHI)).toBe(true);
    expect(tuKhi.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC_HOP)).toBe(true);
    expect(tuKhi.danhGia.coKy).toBe(false);
    expect(tuKhi.giaiThich.biLoai.some((text) => text.startsWith('TU_KHI:'))).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);
  });
});

describe('XemNgayService DAT_COI_XAY_GIA end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> filtered earthwork Q10 resolver', () => {
    const result = taoService().xemDatCoiXayGia(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'DAT_COI_XAY_GIA')).toBe(
      true,
    );
  });

  it('is deterministic for DAT_COI_XAY_GIA', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemDatCoiXayGia(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemDatCoiXayGia(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps Tam Hợp Nên, Bình/Tử Thần non-Kị and earth blockers exact', () => {
    const service = taoService();
    const tamHop = service.xemDatCoiXayGia(
      new Date('2026-01-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const binh = service.xemDatCoiXayGia(new Date('2026-02-12T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const thoPhuTin = service.xemDatCoiXayGia(
      new Date('2026-01-14T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoVuong = service.xemDatCoiXayGia(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(tamHop.yeuTo.some((item) => item.ma === MaYeuTo.TAM_HOP)).toBe(true);
    expect(tamHop.danhGia.coNen).toBe(true);
    expect(tamHop.danhGia.coKy).toBe(false);

    expect(binh.truc).toBe(ThapNhiTruc.BINH);
    expect(binh.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(binh.danhGia.coKy).toBe(false);

    expect(thoPhuTin.yeuTo.some((item) => item.ma === MaYeuTo.THO_PHU_TIN)).toBe(true);
    expect(thoPhuTin.danhGia.coKy).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);
  });
});

describe('XemNgayService QUET_DON_NHA_CUA end-to-end', () => {
  it('orchestrates calendar/factors -> exact 忌無 Q11 -> global-hard-only Q10 resolver', () => {
    const result = taoService().xemQuetDonNhaCua(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'QUET_DON_NHA_CUA'),
    ).toBe(true);
  });

  it('is deterministic for QUET_DON_NHA_CUA', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemQuetDonNhaCua(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemQuetDonNhaCua(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps exact Nên/exemptions while universal hard days still win', () => {
    const service = taoService();
    const tru = service.xemQuetDonNhaCua(new Date('2026-01-03T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const truThan = service.xemQuetDonNhaCua(
      new Date('2026-01-10T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const voLoc = service.xemQuetDonNhaCua(
      new Date('2026-03-07T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const tuTuyet = service.xemQuetDonNhaCua(
      new Date('2026-02-03T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemQuetDonNhaCua(new Date('2026-01-02T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(tru.truc).toBe(ThapNhiTruc.TRU);
    expect(tru.danhGia.coNen).toBe(true);
    expect(tru.danhGia.coKy).toBe(false);

    expect(truThan.yeuTo.some((item) => item.ma === MaYeuTo.NGU_LY)).toBe(true);
    expect(truThan.danhGia.coNen).toBe(true);
    expect(truThan.danhGia.coKy).toBe(false);

    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(true);
    expect(voLoc.danhGia.coKy).toBe(false);
    expect(voLoc.danhGia.xungDotDaApDung.some((item) => item.ma.endsWith('_VO_LOC_BO_NEN'))).toBe(
      false,
    );

    expect(tuTuyet.yeuTo.some((item) => item.ma === MaYeuTo.TU_TUYET)).toBe(true);
    expect(tuTuyet.yeuTo.some((item) => item.ma === MaYeuTo.NGU_LY)).toBe(true);
    expect(tuTuyet.danhGia.coNen).toBe(true);
    expect(tuTuyet.danhGia.coKy).toBe(false);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
    expect(hard.giaiThich.xungDot.some((text) => text.includes('mọi việc đều Kị'))).toBe(true);
  });
});

describe('XemNgayService TRANG_TRI_TUONG end-to-end', () => {
  it('orchestrates calendar/factors -> Hán Q11/Q10 Bình nhật -> filtered earthwork resolver', () => {
    const result = taoService().xemTrangTriTuong(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'TRANG_TRI_TUONG')).toBe(
      true,
    );
  });

  it('is deterministic for TRANG_TRI_TUONG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemTrangTriTuong(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemTrangTriTuong(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps Hán Bình-Nên + exact exemptions and earth blockers', () => {
    const service = taoService();
    const binh = service.xemTrangTriTuong(new Date('2026-02-12T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const voLoc = service.xemTrangTriTuong(
      new Date('2026-08-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thuongSoc = service.xemTrangTriTuong(
      new Date('2026-08-29T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoPhuTin = service.xemTrangTriTuong(
      new Date('2026-01-14T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoVuong = service.xemTrangTriTuong(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemTrangTriTuong(new Date('2026-01-02T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(binh.truc).toBe(ThapNhiTruc.BINH);
    expect(binh.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(binh.danhGia.coNen).toBe(true);
    expect(binh.danhGia.coKy).toBe(false);

    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(true);
    expect(voLoc.danhGia.coKy).toBe(false);
    expect(voLoc.danhGia.xungDotDaApDung.some((item) => item.ma.endsWith('_VO_LOC_BO_NEN'))).toBe(
      false,
    );

    expect(thuongSoc.yeuTo.some((item) => item.ma === MaYeuTo.THUONG_SOC)).toBe(true);
    expect(thuongSoc.danhGia.coNen).toBe(true);
    expect(thuongSoc.danhGia.coKy).toBe(false);

    expect(thoPhuTin.yeuTo.some((item) => item.ma === MaYeuTo.THO_PHU_TIN)).toBe(true);
    expect(thoPhuTin.danhGia.coKy).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService SUA_SANG_DUONG_SA end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q11 -> target rules + global-hard Q10 resolver', () => {
    const result = taoService().xemSuaSangDuongSa(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'SUA_SANG_DUONG_SA'),
    ).toBe(true);
  });

  it('is deterministic for SUA_SANG_DUONG_SA', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemSuaSangDuongSa(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemSuaSangDuongSa(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps Bình-Nên, ordinary-hung non-Kị, relief and earth hard branches exact', () => {
    const service = taoService();
    const binh = service.xemSuaSangDuongSa(
      new Date('2026-01-06T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const ordinaryHung = service.xemSuaSangDuongSa(
      new Date('2026-02-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetYem = service.xemSuaSangDuongSa(
      new Date('2026-01-13T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetYemRelief = service.xemSuaSangDuongSa(
      new Date('2026-02-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoPhuTin = service.xemSuaSangDuongSa(
      new Date('2026-01-14T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoVuong = service.xemSuaSangDuongSa(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemSuaSangDuongSa(
      new Date('2026-01-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const voLoc = service.xemSuaSangDuongSa(
      new Date('2026-08-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(binh.truc).toBe(ThapNhiTruc.BINH);
    expect(binh.danhGia.coNen).toBe(true);
    expect(binh.danhGia.coKy).toBe(false);

    expect(ordinaryHung.truc).toBe(ThapNhiTruc.BINH);
    expect(ordinaryHung.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_HINH)).toBe(true);
    expect(ordinaryHung.danhGia.coNen).toBe(true);
    expect(ordinaryHung.danhGia.coKy).toBe(false);

    expect(nguyetYem.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(nguyetYem.danhGia.coKy).toBe(true);

    expect(nguyetYemRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(nguyetYemRelief.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC_HOP)).toBe(true);
    expect(nguyetYemRelief.danhGia.coKy).toBe(false);
    expect(nguyetYemRelief.giaiThich.biLoai.some((text) => text.startsWith('NGUYET_YEM:'))).toBe(
      true,
    );

    expect(thoPhuTin.yeuTo.some((item) => item.ma === MaYeuTo.THO_PHU_TIN)).toBe(true);
    expect(thoPhuTin.danhGia.coKy).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);

    expect(voLoc.truc).toBe(ThapNhiTruc.BINH);
    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(true);
    expect(voLoc.danhGia.coKy).toBe(false);
    expect(voLoc.danhGia.xungDotDaApDung.some((item) => item.ma.endsWith('_VO_LOC_BO_NEN'))).toBe(
      false,
    );
  });
});

describe('XemNgayService PHA_NHA_HUY_TUONG end-to-end', () => {
  it('orchestrates calendar/factors -> 月破 Nên Q11 -> inverse/target/global-hard Q10 resolver', () => {
    const result = taoService().xemPhaNhaHuyTuong(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'PHA_NHA_HUY_TUONG'),
    ).toBe(true);
  });

  it('is deterministic for PHA_NHA_HUY_TUONG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemPhaNhaHuyTuong(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemPhaNhaHuyTuong(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps inverse Nguyệt Phá semantics, exemptions and hard blockers exact', () => {
    const service = taoService();
    const nguyetPha = service.xemPhaNhaHuyTuong(
      new Date('2026-01-09T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const taiSatTheoPha = service.xemPhaNhaHuyTuong(
      new Date('2026-07-01T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemPhaNhaHuyTuong(
      new Date('2028-02-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const thoVuong = service.xemPhaNhaHuyTuong(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemPhaNhaHuyTuong(
      new Date('2026-01-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const voLoc = service.xemPhaNhaHuyTuong(
      new Date('2027-05-08T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(nguyetPha.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_PHA)).toBe(true);
    expect(nguyetPha.danhGia.coNen).toBe(true);
    expect(nguyetPha.danhGia.coKy).toBe(false);

    expect(taiSatTheoPha.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_PHA)).toBe(true);
    expect(taiSatTheoPha.yeuTo.some((item) => item.ma === MaYeuTo.TAI_SAT)).toBe(true);
    expect(taiSatTheoPha.danhGia.coNen).toBe(true);
    expect(taiSatTheoPha.danhGia.coKy).toBe(false);
    expect(taiSatTheoPha.giaiThich.biLoai.some((text) => text.startsWith('TAI_SAT:'))).toBe(true);

    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_PHA)).toBe(true);
    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);
    expect(nguyetKy.giaiThich.biLoai.some((text) => text.startsWith('NGUYET_PHA:'))).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);

    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_PHA)).toBe(true);
    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(true);
    expect(voLoc.danhGia.coKy).toBe(false);
    expect(voLoc.danhGia.xungDotDaApDung.some((item) => item.ma.endsWith('_VO_LOC_BO_NEN'))).toBe(
      false,
    );
  });
});

describe('XemNgayService TROC_NA_BAT_BO end-to-end', () => {
  it('orchestrates calendar/factors -> Q11 -> Vãng Vong / 分至 / special-calendar Q10', () => {
    const result = taoService().xemTrocNaBatBo(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'TROC_NA_BAT_BO')).toBe(
      true,
    );
  });

  it('is deterministic for TROC_NA_BAT_BO', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemTrocNaBatBo(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemTrocNaBatBo(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps 捕捉 Nên/Kị and exact 分至/月忌/shared suppressors', () => {
    const service = taoService();
    const chap = service.xemTrocNaBatBo(new Date('2026-01-08T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const vangVong = service.xemTrocNaBatBo(
      new Date('2026-06-10T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const phanChi = service.xemTrocNaBatBo(
      new Date('2029-12-21T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemTrocNaBatBo(
      new Date('2026-02-01T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const voLoc = service.xemTrocNaBatBo(new Date('2026-02-18T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const tuLy = service.xemTrocNaBatBo(new Date('2026-12-21T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const hard = service.xemTrocNaBatBo(new Date('2026-01-02T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(chap.truc).toBe(ThapNhiTruc.CHAP);
    expect(chap.danhGia.coNen).toBe(true);
    expect(chap.danhGia.coKy).toBe(false);

    expect(vangVong.truc).toBe(ThapNhiTruc.THU);
    expect(vangVong.yeuTo.some((item) => item.ma === MaYeuTo.VANG_VONG)).toBe(true);
    expect(vangVong.danhGia.coNen).toBe(true);
    expect(vangVong.danhGia.coKy).toBe(true);

    expect(phanChi.truc).toBe(ThapNhiTruc.THU);
    expect(phanChi.danhGia.coNen).toBe(false);
    expect(phanChi.danhGia.coKy).toBe(false);
    expect(
      phanChi.giaiThich.xungDot.some((text) =>
        ['Xuân phân', 'Hạ chí', 'Thu phân', 'Đông chí'].some((term) => text.includes(term)),
      ),
    ).toBe(true);

    expect(nguyetKy.truc).toBe(ThapNhiTruc.CHAP);
    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);

    expect(voLoc.truc).toBe(ThapNhiTruc.THU);
    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(false);
    expect(voLoc.danhGia.coKy).toBe(false);

    expect(tuLy.truc).toBe(ThapNhiTruc.CHAP);
    expect(tuLy.yeuTo.some((item) => item.ma === MaYeuTo.TU_LY)).toBe(true);
    expect(tuLy.danhGia.coKy).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService DI_THUYEN_VUOT_SONG_NUOC end-to-end', () => {
  it('orchestrates calendar/factors -> exact Q5/Q11 water blockers -> Q10 resolver', () => {
    const result = taoService().xemDiThuyenVuotSongNuoc(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'DI_THUYEN_VUOT_SONG_NUOC'),
    ).toBe(true);
  });

  it('is deterministic for DI_THUYEN_VUOT_SONG_NUOC', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemDiThuyenVuotSongNuoc(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemDiThuyenVuotSongNuoc(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps water-factor relief/hard branches exact', () => {
    const service = taoService();
    const chieuDieuRelief = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-05-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const batPhongRelief = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-05-10T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const cuuKham = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-01-31T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const xucThuyLong = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-01-09T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hamTriTuSinh = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-02-10T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hamTriThin = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-04-05T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hamTriSuuKy = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-01-08T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hamTriMuiRelief = service.xemDiThuyenVuotSongNuoc(
      new Date('2029-08-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hamTriMaoHard = service.xemDiThuyenVuotSongNuoc(
      new Date('2026-03-15T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(chieuDieuRelief.yeuTo.some((item) => item.ma === MaYeuTo.CHIEU_DIEU)).toBe(true);
    expect(chieuDieuRelief.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC)).toBe(true);
    expect(chieuDieuRelief.danhGia.coKy).toBe(false);
    expect(chieuDieuRelief.giaiThich.biLoai.some((text) => text.startsWith('CHIEU_DIEU:'))).toBe(
      true,
    );

    expect(batPhongRelief.yeuTo.some((item) => item.ma === MaYeuTo.BAT_PHONG)).toBe(true);
    expect(batPhongRelief.yeuTo.some((item) => item.ma === MaYeuTo.LUC_HOP)).toBe(true);
    expect(batPhongRelief.danhGia.coKy).toBe(false);
    expect(batPhongRelief.giaiThich.biLoai.some((text) => text.startsWith('BAT_PHONG:'))).toBe(
      true,
    );

    expect(cuuKham.yeuTo.some((item) => item.ma === MaYeuTo.CUU_KHAM)).toBe(true);
    expect(cuuKham.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC_HOP)).toBe(true);
    expect(cuuKham.danhGia.coKy).toBe(true);

    expect(xucThuyLong.yeuTo.some((item) => item.ma === MaYeuTo.XUC_THUY_LONG)).toBe(true);
    expect(xucThuyLong.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_NGUYEN)).toBe(true);
    expect(xucThuyLong.danhGia.coKy).toBe(true);

    for (const relieved of [hamTriTuSinh, hamTriThin, hamTriMuiRelief]) {
      expect(relieved.yeuTo.some((item) => item.ma === MaYeuTo.DAI_THOI)).toBe(true);
      expect(relieved.danhGia.coKy).toBe(false);
      expect(relieved.giaiThich.biLoai.some((text) => text.startsWith('DAI_THOI:'))).toBe(true);
    }
    expect(hamTriThin.truc).toBe(ThapNhiTruc.CHAP);
    expect(hamTriThin.yeuTo.some((item) => item.ma === MaYeuTo.LUC_HOP)).toBe(true);

    expect(hamTriSuuKy.yeuTo.some((item) => item.ma === MaYeuTo.DAI_THOI)).toBe(true);
    expect(hamTriSuuKy.danhGia.coKy).toBe(true);

    expect(hamTriMaoHard.yeuTo.some((item) => item.ma === MaYeuTo.DAI_THOI)).toBe(true);
    expect(hamTriMaoHard.danhGia.camMoiViec).toBe(true);
    expect(hamTriMaoHard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService TRONG_TROT end-to-end', () => {
  it('orchestrates calendar/factors -> exact 13/21 Q11 -> source-resolved Q10', () => {
    const result = taoService().xemTrongTrot(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'TRONG_TROT')).toBe(
      true,
    );
  });

  it('is deterministic for TRONG_TROT', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemTrongTrot(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemTrongTrot(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps crop residual, relief, typed-day and suppressor semantics exact', () => {
    const service = taoService();
    const clean = service.xemTrongTrot(new Date('2026-01-03T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const earthFire = service.xemTrongTrot(
      new Date('2026-02-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const deathQiRelief = service.xemTrongTrot(
      new Date('2027-03-04T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const deathQiBlocked = service.xemTrongTrot(
      new Date('2026-04-28T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nineScorch = service.xemTrongTrot(
      new Date('2026-01-31T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const yiDay = service.xemTrongTrot(new Date('2026-01-01T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const monthTaboo = service.xemTrongTrot(
      new Date('2026-03-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const voLoc = service.xemTrongTrot(new Date('2026-02-18T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const earthReign = service.xemTrongTrot(
      new Date('2026-01-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const deathSpirit = service.xemTrongTrot(
      new Date('2026-02-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(clean.danhGia.coNen).toBe(true);
    expect(clean.danhGia.coKy).toBe(false);

    expect(earthFire.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(earthFire.yeuTo.some((item) => item.ma === MaYeuTo.DIA_HOA)).toBe(true);
    expect(earthFire.danhGia.coKy).toBe(true);
    expect(earthFire.giaiThich.ky).toEqual(expect.arrayContaining(['NGUYET_YEM', 'DIA_HOA']));

    expect(deathQiRelief.yeuTo.some((item) => item.ma === MaYeuTo.TU_KHI)).toBe(true);
    expect(deathQiRelief.danhGia.coKy).toBe(false);
    expect(deathQiRelief.giaiThich.biLoai.some((text) => text.startsWith('TU_KHI:'))).toBe(true);

    expect(deathQiBlocked.chiThang).toBe(DiaChi.THIN);
    expect(deathQiBlocked.yeuTo.some((item) => item.ma === MaYeuTo.TU_KHI)).toBe(true);
    expect(deathQiBlocked.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(deathQiBlocked.danhGia.coKy).toBe(true);
    expect(deathQiBlocked.giaiThich.ky).toContain('TU_KHI');

    expect(nineScorch.yeuTo.some((item) => item.ma === MaYeuTo.CUU_KHAM)).toBe(true);
    expect(nineScorch.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC_HOP)).toBe(true);
    expect(nineScorch.danhGia.coKy).toBe(true);
    expect(nineScorch.giaiThich.ky).toContain('CUU_KHAM');

    expect(yiDay.canChiNgay.can).toBe(ThienCan.AT);
    expect(yiDay.danhGia.coKy).toBe(true);
    expect(
      yiDay.danhGia.dongGop.some(
        (item) =>
          item.quyTac.dieuKien.loai === 'CAN_NGAY' && item.quyTac.dieuKien.can === ThienCan.AT,
      ),
    ).toBe(true);

    expect(monthTaboo.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(monthTaboo.danhGia.coNen).toBe(false);
    expect(monthTaboo.danhGia.coKy).toBe(false);
    expect(
      monthTaboo.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'TRONG_TROT_Q10_NGUYET_KY_BO_NEN',
      ),
    ).toBe(true);

    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(false);
    expect(voLoc.danhGia.coKy).toBe(false);

    expect(earthReign.dangThoVuong).toBe(true);
    expect(earthReign.danhGia.coKy).toBe(true);

    expect(deathSpirit.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(deathSpirit.danhGia.coKy).toBe(false);
    expect(deathSpirit.giaiThich.xungDot.some((text) => /NGUYET_|TRUC_/.test(text))).toBe(false);
  });
});

describe('XemNgayService CHAN_THA_GIA_SUC_GIA_CAM end-to-end', () => {
  it('orchestrates calendar/factors -> exact 13/13 Q11 -> source-resolved Q10', () => {
    const result = taoService().xemChanThaGiaSucGiaCam(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CHAN_THA_GIA_SUC_GIA_CAM'),
    ).toBe(true);
  });

  it('is deterministic for CHAN_THA_GIA_SUC_GIA_CAM', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemChanThaGiaSucGiaCam(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemChanThaGiaSucGiaCam(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps Bình/Tử Thần, Nguyệt Hại, Ngũ Mộ relief and Nguyệt Kị semantics exact', () => {
    const service = taoService();
    const balanced = service.xemChanThaGiaSucGiaCam(
      new Date('2026-02-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetHai = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-08T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguMoRelief = service.xemChanThaGiaSucGiaCam(
      new Date('2027-07-06T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(balanced.truc).toBe(ThapNhiTruc.BINH);
    expect(balanced.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(balanced.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_HAI)).toBe(true);
    expect(balanced.danhGia.coNen).toBe(true);
    expect(balanced.danhGia.coKy).toBe(false);
    expect(balanced.giaiThich.biLoai.some((text) => text.startsWith('TU_THAN:'))).toBe(true);
    expect(balanced.giaiThich.biLoai.some((text) => text.startsWith('NGUYET_HAI:'))).toBe(true);

    expect(nguyetHai.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_HAI)).toBe(true);
    expect(nguyetHai.danhGia.coKy).toBe(true);

    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGU_MO)).toBe(true);
    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC)).toBe(true);
    expect(nguMoRelief.danhGia.coNen).toBe(true);
    expect(nguMoRelief.danhGia.coKy).toBe(false);
    expect(nguMoRelief.giaiThich.biLoai.some((text) => text.startsWith('NGU_MO:'))).toBe(true);

    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);
    expect(
      nguyetKy.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'CHAN_THA_GIA_SUC_GIA_CAM_Q10_NGUYET_KY_BO_NEN',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });

  it('real calendar keeps 牧養 relief, non-Kị and suppressor branches exact', () => {
    const service = taoService();
    const clean = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-01T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const monthHarmRelief = service.xemChanThaGiaSucGiaCam(
      new Date('2026-03-31T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const monthHarmBalance = service.xemChanThaGiaSucGiaCam(
      new Date('2026-04-23T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const monthAversionRelief = service.xemChanThaGiaSucGiaCam(
      new Date('2026-02-17T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const deathSpiritRelief = service.xemChanThaGiaSucGiaCam(
      new Date('2026-02-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const deathQiNonKy = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-07T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const fiveTombsRelief = service.xemChanThaGiaSucGiaCam(
      new Date('2027-07-06T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const monthTaboo = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemChanThaGiaSucGiaCam(
      new Date('2026-01-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(clean.danhGia.coNen).toBe(true);
    expect(clean.danhGia.coKy).toBe(false);

    expect(monthHarmRelief.chiThang).toBe(DiaChi.MAO);
    expect(monthHarmRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_HAI)).toBe(true);
    expect(monthHarmRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC)).toBe(true);
    expect(monthHarmRelief.danhGia.coKy).toBe(false);
    expect(monthHarmRelief.giaiThich.biLoai.some((text) => text.startsWith('NGUYET_HAI:'))).toBe(
      true,
    );

    expect(monthHarmBalance.chiThang).toBe(DiaChi.THIN);
    expect(monthHarmBalance.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_HAI)).toBe(true);
    expect(monthHarmBalance.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC_HOP)).toBe(true);
    expect(monthHarmBalance.danhGia.coKy).toBe(false);

    expect(monthAversionRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_YEM)).toBe(true);
    expect(monthAversionRelief.yeuTo.some((item) => item.ma === MaYeuTo.THIEN_DUC_HOP)).toBe(true);
    expect(monthAversionRelief.danhGia.coKy).toBe(false);
    expect(
      monthAversionRelief.giaiThich.biLoai.some((text) => text.startsWith('NGUYET_YEM:')),
    ).toBe(true);

    expect(deathSpiritRelief.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(deathSpiritRelief.danhGia.coKy).toBe(false);
    expect(
      deathSpiritRelief.giaiThich.xungDot.some((text) => /KIEP_SAT|NGUYET_|TRUC_/.test(text)),
    ).toBe(false);

    expect(deathQiNonKy.yeuTo.some((item) => item.ma === MaYeuTo.TU_KHI)).toBe(true);
    expect(deathQiNonKy.danhGia.coKy).toBe(false);
    expect(deathQiNonKy.giaiThich.ky).not.toContain('TU_KHI');

    expect(fiveTombsRelief.chiThang).toBe(DiaChi.NGO);
    expect(fiveTombsRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGU_MO)).toBe(true);
    expect(fiveTombsRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC)).toBe(true);
    expect(fiveTombsRelief.danhGia.coKy).toBe(false);

    expect(monthTaboo.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(monthTaboo.danhGia.coNen).toBe(false);
    expect(monthTaboo.danhGia.coKy).toBe(false);
    expect(
      monthTaboo.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'CHAN_THA_GIA_SUC_GIA_CAM_Q10_NGUYET_KY_BO_NEN',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService NHAN_NAP_GIA_SUC end-to-end', () => {
  it('orchestrates calendar/factors -> exact 13/13 Q11 + Q10 長星/短星', () => {
    const result = taoService().xemNhanNapGiaSuc(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'NHAN_NAP_GIA_SUC'),
    ).toBe(true);
  });

  it('is deterministic for NHAN_NAP_GIA_SUC', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemNhanNapGiaSuc(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemNhanNapGiaSuc(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real 2026 calendar keeps Thu-Nên, Bình/Tử Thần balance, 長短星 Kị and Nguyệt Kị suppressor exact', () => {
    const service = taoService();
    const thu = service.xemNhanNapGiaSuc(new Date('2026-02-06T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const balanced = service.xemNhanNapGiaSuc(
      new Date('2026-02-12T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const truongTinh = service.xemNhanNapGiaSuc(
      new Date('2026-01-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const doanTinh = service.xemNhanNapGiaSuc(
      new Date('2026-01-13T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemNhanNapGiaSuc(
      new Date('2026-01-11T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemNhanNapGiaSuc(new Date('2026-01-02T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(thu.truc).toBe(ThapNhiTruc.THU);
    expect(thu.danhGia.coNen).toBe(true);
    expect(thu.danhGia.coKy).toBe(false);

    expect(balanced.truc).toBe(ThapNhiTruc.BINH);
    expect(balanced.yeuTo.some((item) => item.ma === MaYeuTo.TU_THAN)).toBe(true);
    expect(balanced.danhGia.coNen).toBe(false);
    expect(balanced.danhGia.coKy).toBe(false);
    expect(balanced.giaiThich.biLoai.some((text) => text.startsWith('TU_THAN:'))).toBe(true);

    expect(truongTinh.yeuTo.some((item) => item.ma === MaYeuTo.TRUONG_TINH)).toBe(true);
    expect(truongTinh.danhGia.coKy).toBe(true);
    expect(
      truongTinh.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'NHAN_NAP_GIA_SUC_Q10_TRUONG_TINH_KY',
      ),
    ).toBe(true);

    expect(doanTinh.yeuTo.some((item) => item.ma === MaYeuTo.DOAN_TINH)).toBe(true);
    expect(doanTinh.danhGia.coKy).toBe(true);
    expect(
      doanTinh.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'NHAN_NAP_GIA_SUC_Q10_DOAN_TINH_KY',
      ),
    ).toBe(true);

    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);
    expect(
      nguyetKy.danhGia.xungDotDaApDung.some(
        (item) => item.ma === 'NHAN_NAP_GIA_SUC_Q10_NGUYET_KY_BO_NEN',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService AN_GIUONG end-to-end', () => {
  it('orchestrates calendar -> factors -> exact Q11 -> Q10 An giường resolver', () => {
    const result = taoService().xemAnGiuong(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'AN_GIUONG')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for AN_GIUONG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemAnGiuong(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemAnGiuong(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService earthwork end-to-end', () => {
  it('DONG_THO carries real Thổ Vượng calendar fact into typed Q11 blocker', () => {
    const result = taoService().xemDongTho(
      new Date('2026-01-20T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-01-20');
    expect(result.dangThoVuong).toBe(true);
    expect(
      result.danhGia.dongGop.some(
        (item) =>
          item.quyTac.congViec === 'DONG_THO' &&
          item.quyTac.dieuKien.loai === 'THO_VUONG' &&
          item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);
    expect(result.danhGia.coKy).toBe(true);
    expect(
      result.danhGia.xungDotDaApDung.some((item) => item.ma === 'EARTHWORK_Q10_THO_VUONG_GIU_KY'),
    ).toBe(true);
  });

  it('SUA_CUNG_THAT uses its own Q11 contract and verified provenance', () => {
    const result = taoService().xemSuaCungThat(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'SUA_CUNG_THAT')).toBe(
      true,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });
});

describe('XemNgayService KHAI_TRUONG end-to-end', () => {
  it('orchestrates calendar -> factors -> Q11 -> full Q10 KHAI_TRUONG', () => {
    const result = taoService().xemKhaiTruong(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.yeuTo.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'KHAI_TRUONG')).toBe(
      true,
    );
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for KHAI_TRUONG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemKhaiTruong(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemKhaiTruong(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService XUAT_HANH end-to-end', () => {
  it('orchestrates calendar -> factors -> exact Q11 + Q10 supplement/resolver', () => {
    const result = taoService().xemXuatHanh(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.yeuTo.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'XUAT_HANH')).toBe(true);
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for XUAT_HANH', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemXuatHanh(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemXuatHanh(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});

describe('XemNgayService tổng quan tháng không bắt chọn việc', () => {
  it('tự suy Can-Chi năm sinh theo ngày sinh và mốc Lập Xuân', () => {
    const result = taoService().xemTongQuanThang('1990-02-03', 2026, 11, 'Asia/Ho_Chi_Minh');

    expect(result.nguoi.canChiNamSinh).toEqual({ can: 'KY', chi: 'TI' });
    expect(result.ngay).toHaveLength(30);
  });

  it('không giả định 12 giờ trưa khi sinh đúng ngày Lập Xuân', () => {
    expect(() => taoService().xemTongQuanThang('2026-02-04', 2026, 11, 'Asia/Ho_Chi_Minh')).toThrow(
      /Sinh đúng ngày Lập Xuân cần giờ sinh/,
    );
  });

  it('cùng một ngày giữ kết luận độc lập cho từng công việc', () => {
    const result = taoService().xemTongQuanThang('1990-06-15', 2026, 11, 'Asia/Ho_Chi_Minh');

    expect(
      result.ngay.some(
        (ngay) => new Set(Object.values(ngay.theoCongViec).map((item) => item.xepLoai)).size > 1,
      ),
    ).toBe(true);
    expect(result.ngay.every((ngay) => Object.keys(ngay.theoCongViec).length === 38)).toBe(true);
  });

  it('không lấy nhầm tuổi người đang xem để cá nhân hóa an táng', () => {
    const result = taoService().xemTongQuanThang('1984-06-15', 2026, 11, 'Asia/Ho_Chi_Minh');

    expect(result.ngay.every((ngay) => ngay.theoCongViec.KHAI_TRUONG.xepLoai === 'XUNG_TUOI')).toBe(
      true,
    );
    expect(result.ngay.every((ngay) => ngay.theoCongViec.AN_TANG.xepLoai !== 'XUNG_TUOI')).toBe(
      true,
    );
    expect(result.ngay[0]?.theoCongViec.AN_TANG.caNhanHoa).toBe('CAN_NGUOI_MAT');
  });
});

describe('Hoàng/Hắc đạo Q7 — cross-activity regression', () => {
  it('đổi theo Nguyệt kiến đúng instant giao tiết, không chờ ranh ngày hay tháng âm lịch', () => {
    const tietKhi = new TinhTietKhiService();
    const lapXuan = tietKhi.tinhThoiDiemTietKhi(2026, TietKhi.LAP_XUAN);
    const service = taoService();
    const truoc = service.xemCuoiHoi(new Date(lapXuan.getTime() - 1), 'Asia/Ho_Chi_Minh');
    const sau = service.xemCuoiHoi(lapXuan, 'Asia/Ho_Chi_Minh');

    // Cùng một ngày dân sự và cùng Can-Chi ngày; chỉ Nguyệt kiến đổi tại giao tiết.
    expect(truoc.ngayDanSu).toBe(sau.ngayDanSu);
    expect(truoc.canChiNgay).toEqual(sau.canChiNgay);
    expect(truoc.chiThang).toBe(DiaChi.SUU);
    expect(sau.chiThang).toBe(DiaChi.DAN);
    expect(truoc.thanHoangHac.ma).not.toBe(sau.thanHoangHac.ma);
  });

  it('Hắc đạo is an additional blocker only for the five activities named by Hán source', () => {
    const service = taoService();
    const result = service.xemTongQuanThang('1990-06-15', 2026, 11, 'Asia/Ho_Chi_Minh');
    const hac = result.ngay.find((ngay) => ngay.thanHoangHac.loai === 'HAC_DAO');
    const hoang = result.ngay.find((ngay) => ngay.thanHoangHac.loai === 'HOANG_DAO');

    expect(hac).toBeDefined();
    expect(hoang).toBeDefined();

    for (const activity of [
      LoaiCongViec.CUOI_HOI,
      LoaiCongViec.DI_CHUYEN,
      LoaiCongViec.DONG_THO,
      LoaiCongViec.SUA_CUNG_THAT,
      LoaiCongViec.XUAT_HANH,
    ]) {
      expect(hac?.theoCongViec[activity].coKy).toBe(true);
      expect(hac?.theoCongViec[activity].ky).toContain('Hắc đạo: ' + hac?.thanHoangHac.ten);
      expect(hoang?.theoCongViec[activity].ky).not.toContain('Hắc đạo: ' + hoang?.thanHoangHac.ten);
    }

    for (const activity of [
      LoaiCongViec.KHAI_TRUONG,
      LoaiCongViec.AN_GIUONG,
      LoaiCongViec.QUAN_DAI,
      LoaiCongViec.NHAP_HOC,
      LoaiCongViec.YEN_HOI,
      LoaiCongViec.KHANH_THUONG,
      LoaiCongViec.TE_TU,
      LoaiCongViec.CAU_PHUC,
      LoaiCongViec.CAU_TU,
      LoaiCongViec.GIAI_TRU,
      LoaiCongViec.CHINH_DUNG_CAT_TOC,
      LoaiCongViec.TAM_GOI,
      LoaiCongViec.CHUA_MAT,
      LoaiCongViec.CAU_Y_TRI_BENH,
      LoaiCongViec.SUA_MONG_TAY_CHAN,
      LoaiCongViec.MAY_DO,
      LoaiCongViec.LAP_KHE_UOC_GIAO_DICH,
      LoaiCongViec.NAP_TAI,
      LoaiCongViec.MO_KHO_XUAT_HANG_TIEN,
      LoaiCongViec.SUA_BUONG_SAN_PHU,
      LoaiCongViec.DAT_COI_XAY_GIA,
      LoaiCongViec.QUET_DON_NHA_CUA,
      LoaiCongViec.TRANG_TRI_TUONG,
      LoaiCongViec.SUA_SANG_DUONG_SA,
      LoaiCongViec.PHA_NHA_HUY_TUONG,
      LoaiCongViec.TROC_NA_BAT_BO,
      LoaiCongViec.DI_THUYEN_VUOT_SONG_NUOC,
      LoaiCongViec.TRONG_TROT,
      LoaiCongViec.CHAN_THA_GIA_SUC_GIA_CAM,
      LoaiCongViec.NHAN_NAP_GIA_SUC,
      LoaiCongViec.PHA_VO_DAT,
      LoaiCongViec.AN_TANG,
      LoaiCongViec.CAI_TANG_KHAI_TOAN,
    ]) {
      expect(hac?.theoCongViec[activity].ky).not.toContain('Hắc đạo: ' + hac?.thanHoangHac.ten);
    }
  });

  it('never changes the activity rule verdict when a Q7 marker is added', () => {
    const service = taoService();
    const detail = service.xemCuoiHoi(new Date('2026-11-01T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    expect(detail.thanHoangHac.loai).toBe('HAC_DAO');
    expect(detail.hacDaoKyCongViec).toBe(true);

    // The Q10/Q11 evaluator stays independently auditable.
    expect(detail.danhGia.dongGop.length).toBe(
      detail.giaiThich.nen.length + detail.giaiThich.ky.length + detail.giaiThich.biLoai.length,
    );
  });
});

describe('XemNgayService Q10 shared calendar annotations end-to-end', () => {
  it('real Vô Lộc suppresses Nên without inventing Kị for trade', () => {
    const result = taoService().xemLapKheUocGiaoDich(
      new Date('2026-01-07T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(result.danhGia.coNen).toBe(false);
    expect(result.danhGia.coKy).toBe(false);
    expect(result.giaiThich.xungDot.some((text) => text.startsWith('Vô Lộc:'))).toBe(true);
  });

  it('real Hối nhật removes Nên but does not create the generic special-day Kị', () => {
    const result = taoService().xemLapKheUocGiaoDich(
      new Date('2026-01-18T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.yeuTo.some((item) => item.ma === MaYeuTo.HOI_NHAT)).toBe(true);
    expect(result.danhGia.coNen).toBe(false);
    expect(result.giaiThich.xungDot.some((text) => text.startsWith('Hối nhật:'))).toBe(true);
    expect(
      result.danhGia.xungDotDaApDung.some((item) =>
        item.ma.endsWith('_THUONG_SOC_TU_LY_TU_TUYET_KY'),
      ),
    ).toBe(false);
  });

  it('real Tứ Ly creates supplemental Kị for a non-exempt activity', () => {
    const result = taoService().xemLapKheUocGiaoDich(
      new Date('2026-03-19T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.yeuTo.some((item) => item.ma === MaYeuTo.TU_LY)).toBe(true);
    expect(result.danhGia.coKy).toBe(true);
    expect(
      result.danhGia.xungDotDaApDung.some((item) =>
        item.ma.endsWith('_THUONG_SOC_TU_LY_TU_TUYET_KY'),
      ),
    ).toBe(true);
  });
});

describe('XemNgayService xem tháng + tương chủ', () => {
  it('trả đủ ngày trong tháng và xếp loại không dùng điểm cộng trừ', () => {
    const result = taoService().xemThang(2026, 11, 'Asia/Ho_Chi_Minh', LoaiCongViec.AN_TANG, [
      { namSinh: 1990 },
    ]);

    expect(result.ngay).toHaveLength(30);
    expect(Object.values(result.thongKe).reduce((sum, value) => sum + value, 0)).toBe(30);
    expect(
      result.ngay.every((item) =>
        ['TOT', 'TRUNG_BINH', 'NEN_TRANH', 'DAI_KY', 'XUNG_TUOI'].includes(item.xepLoai),
      ),
    ).toBe(true);
  });

  it('năm chọn xung năm sinh thì mọi ngày trong tháng đều bị xung tuổi', () => {
    // 1984 = Giáp Tý; 2026 sau Lập Xuân = Bính Ngọ.
    const result = taoService().xemThang(2026, 11, 'Asia/Ho_Chi_Minh', LoaiCongViec.KHAI_TRUONG, [
      { namSinh: 1984 },
    ]);

    expect(result.ngay.every((item) => item.xepLoai === 'XUNG_TUOI')).toBe(true);
    expect(
      result.ngay.every((item) => item.xungTuoi[0]?.xung.some((xung) => xung.tru === 'NAM')),
    ).toBe(true);
  });
});

describe('XemNgayService chi tiết ngày + giờ thực hiện', () => {
  it('trả 12 giờ và giữ tương chủ cho giờ', () => {
    const result = taoService().xemChiTietNgay(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
      LoaiCongViec.XUAT_HANH,
      [{ namSinh: 1984 }],
    );

    expect(result.gio).toHaveLength(12);
    expect(
      result.gio.every((item) =>
        ['NEN_DUNG', 'TRUNG_BINH', 'NEN_TRANH', 'XUNG_TUOI'].includes(item.xepLoai),
      ),
    ).toBe(true);
    expect(result.gio.some((item) => item.xungTuoi.length > 0)).toBe(true);
  });
});

describe('XemNgayService PHA_VO_DAT end-to-end', () => {
  it('orchestrates calendar/factors -> exact 2/18 Q11 -> source-resolved Q10', () => {
    const result = taoService().xemPhaVoDat(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'PHA_VO_DAT')).toBe(
      true,
    );
  });

  it('is deterministic for PHA_VO_DAT', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemPhaVoDat(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemPhaVoDat(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps Minh Phệ Nên, Phục/Ngũ Mộ relief and earth/special blockers exact', () => {
    const service = taoService();
    const oPhe = service.xemPhaVoDat(new Date('2026-01-10T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const oPheDoi = service.xemPhaVoDat(new Date('2026-01-16T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const phucBlock = service.xemPhaVoDat(new Date('2026-02-09T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const phucRelief = service.xemPhaVoDat(
      new Date('2026-05-22T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguMoRelief = service.xemPhaVoDat(
      new Date('2027-07-06T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemPhaVoDat(new Date('2026-01-11T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const voLoc = service.xemPhaVoDat(new Date('2026-06-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const thoPhuTin = service.xemPhaVoDat(new Date('2026-01-14T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const thoVuong = service.xemPhaVoDat(new Date('2026-01-17T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');
    const hard = service.xemPhaVoDat(new Date('2026-01-02T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(oPhe.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE)).toBe(true);
    expect(oPhe.danhGia.coNen).toBe(true);
    expect(oPhe.danhGia.coKy).toBe(false);

    expect(oPheDoi.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(oPheDoi.danhGia.coNen).toBe(true);
    expect(oPheDoi.danhGia.coKy).toBe(false);

    expect(phucBlock.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_NHAT)).toBe(true);
    expect(phucBlock.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(phucBlock.danhGia.coNen).toBe(false);
    expect(phucBlock.danhGia.coKy).toBe(true);
    expect(phucBlock.giaiThich.biLoai.some((text) => text.startsWith('O_PHE_DOI:'))).toBe(true);

    expect(phucRelief.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_NHAT)).toBe(true);
    expect(phucRelief.yeuTo.some((item) => item.ma === MaYeuTo.LUC_HOP)).toBe(true);
    expect(phucRelief.danhGia.coKy).toBe(false);
    expect(phucRelief.giaiThich.biLoai.some((text) => text.startsWith('PHUC_NHAT:'))).toBe(true);

    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGU_MO)).toBe(true);
    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC)).toBe(true);
    expect(nguMoRelief.danhGia.coKy).toBe(false);
    expect(nguMoRelief.giaiThich.biLoai.some((text) => text.startsWith('NGU_MO:'))).toBe(true);

    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);

    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.VO_LOC)).toBe(true);
    expect(voLoc.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE)).toBe(true);
    expect(voLoc.danhGia.coNen).toBe(false);
    expect(voLoc.danhGia.coKy).toBe(false);

    expect(thoPhuTin.yeuTo.some((item) => item.ma === MaYeuTo.THO_PHU_TIN)).toBe(true);
    expect(thoPhuTin.danhGia.coKy).toBe(true);

    expect(thoVuong.dangThoVuong).toBe(true);
    expect(thoVuong.danhGia.coKy).toBe(true);
    expect(
      thoVuong.danhGia.dongGop.some(
        (item) => item.quyTac.dieuKien.loai === 'THO_VUONG' && item.trangThai === 'HIEU_LUC',
      ),
    ).toBe(true);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService CAI_TANG_KHAI_TOAN end-to-end', () => {
  it('orchestrates calendar -> factors -> exact Q11 -> Q10 khai toan resolver', () => {
    const result = taoService().xemCaiTangKhaiToan(
      new Date('2026-11-27T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'CAI_TANG_KHAI_TOAN'),
    ).toBe(true);
  });

  it('is deterministic for CAI_TANG_KHAI_TOAN', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');
    expect(service.xemCaiTangKhaiToan(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemCaiTangKhaiToan(input, 'Asia/Ho_Chi_Minh'),
    );
  });

  it('real calendar keeps Ô Phệ Đối, Phục Nhật, Ngũ Mộ relief and Nguyệt Kị semantics exact', () => {
    const service = taoService();
    const oPheDoi = service.xemCaiTangKhaiToan(
      new Date('2026-01-16T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const phucBlock = service.xemCaiTangKhaiToan(
      new Date('2026-02-09T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const phucRelief = service.xemCaiTangKhaiToan(
      new Date('2026-11-24T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguMoRelief = service.xemCaiTangKhaiToan(
      new Date('2027-07-06T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const nguyetKy = service.xemCaiTangKhaiToan(
      new Date('2026-02-10T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );
    const hard = service.xemCaiTangKhaiToan(
      new Date('2026-01-02T05:00:00.000Z'),
      'Asia/Ho_Chi_Minh',
    );

    expect(oPheDoi.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(oPheDoi.danhGia.coNen).toBe(true);
    expect(oPheDoi.danhGia.coKy).toBe(false);

    expect(phucBlock.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_NHAT)).toBe(true);
    expect(phucBlock.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(phucBlock.danhGia.coNen).toBe(false);
    expect(phucBlock.danhGia.coKy).toBe(true);
    expect(phucBlock.giaiThich.biLoai.some((text) => text.startsWith('O_PHE_DOI:'))).toBe(true);

    expect(phucRelief.yeuTo.some((item) => item.ma === MaYeuTo.PHUC_NHAT)).toBe(true);
    expect(phucRelief.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(phucRelief.yeuTo.some((item) => item.ma === MaYeuTo.LUC_HOP)).toBe(true);
    expect(phucRelief.danhGia.coNen).toBe(false);
    expect(phucRelief.danhGia.coKy).toBe(false);
    expect(phucRelief.giaiThich.biLoai.some((text) => text.startsWith('PHUC_NHAT:'))).toBe(true);
    expect(phucRelief.giaiThich.biLoai.some((text) => text.startsWith('O_PHE_DOI:'))).toBe(true);

    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGU_MO)).toBe(true);
    expect(nguMoRelief.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_DUC)).toBe(true);
    expect(nguMoRelief.danhGia.coKy).toBe(false);
    expect(nguMoRelief.giaiThich.biLoai.some((text) => text.startsWith('NGU_MO:'))).toBe(true);

    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.NGUYET_KY)).toBe(true);
    expect(nguyetKy.yeuTo.some((item) => item.ma === MaYeuTo.O_PHE_DOI)).toBe(true);
    expect(nguyetKy.danhGia.coNen).toBe(false);
    expect(nguyetKy.danhGia.coKy).toBe(false);

    expect(hard.danhGia.camMoiViec).toBe(true);
    expect(hard.danhGia.coKy).toBe(true);
  });
});

describe('XemNgayService AN_TANG end-to-end', () => {
  it('orchestrates calendar -> factors -> exact Q11 -> full Q10 AN_TANG', () => {
    const result = taoService().xemAnTang(new Date('2026-11-27T05:00:00.000Z'), 'Asia/Ho_Chi_Minh');

    expect(result.ngayDanSu).toBe('2026-11-27');
    expect(result.yeuTo.length).toBeGreaterThan(0);
    expect(result.danhGia.dongGop.every((item) => item.quyTac.congViec === 'AN_TANG')).toBe(true);
    expect(result.danhGia.dongGop.length).toBe(
      result.giaiThich.nen.length + result.giaiThich.ky.length + result.giaiThich.biLoai.length,
    );
    expect(
      result.danhGia.dongGop.every((item) => item.quyTac.nguon.every((nguon) => nguon.daXacMinh)),
    ).toBe(true);
  });

  it('is deterministic for AN_TANG', () => {
    const service = taoService();
    const input = new Date('2026-06-15T03:00:00.000Z');

    expect(service.xemAnTang(input, 'Asia/Ho_Chi_Minh')).toEqual(
      service.xemAnTang(input, 'Asia/Ho_Chi_Minh'),
    );
  });
});
