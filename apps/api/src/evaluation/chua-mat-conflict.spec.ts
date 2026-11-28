import { describe, expect, it } from 'vitest';

import { QUY_TAC_CHUA_MAT } from '../activities/chua-mat-rules';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiYeuTo, YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DanhGiaNgayService } from './evaluation.service';
import { TrangThaiDongGop } from './evaluation-domain';

const evaluator = new DanhGiaNgayService();

describe('CHUA_MAT Q10 閉日 semantics', () => {
  it('Bế nhật thường Kị, không có Nên ngay cả khi Bế được giải', () => {
    const result = danhGia({ chiThang: DiaChi.MAO, truc: ThapNhiTruc.BE });
    expect(result.coNen).toBe(false);
    expect(result.coKy).toBe(true);
    expect(result.dongGop[0]?.trangThai).toBe(TrangThaiDongGop.HIEU_LUC);
  });

  it('Bế ở Tứ Trọng gặp Đức: cân bằng, bỏ Kị mà không tự sinh Nên', () => {
    const result = danhGia({
      chiThang: DiaChi.MAO,
      truc: ThapNhiTruc.BE,
      yeuTo: [MaYeuTo.THIEN_DUC],
    });
    expect(result.coNen).toBe(false);
    expect(result.coKy).toBe(false);
    expect(result.dongGop[0]?.trangThai).toBe(TrangThaiDongGop.BI_LOAI);
  });

  it('Bế ở Tứ Mộ gặp Thiên Xá: bỏ Kị nhưng không ghi Nên', () => {
    const result = danhGia({
      chiThang: DiaChi.THIN,
      truc: ThapNhiTruc.BE,
      yeuTo: [MaYeuTo.THIEN_XA],
    });
    expect(result.coNen).toBe(false);
    expect(result.coKy).toBe(false);
  });

  it('Bế ở Tứ Sinh theo Nguyệt Sát: không tạo Kị riêng của 療目', () => {
    const result = danhGia({ chiThang: DiaChi.DAN, truc: ThapNhiTruc.BE });
    expect(result.coNen).toBe(false);
    expect(result.coKy).toBe(false);
    expect(result.dongGop[0]?.trangThai).toBe(TrangThaiDongGop.BI_LOAI);
    expect(result.xungDotDaApDung.some((item) => item.moTa.includes('theo Nguyệt Sát'))).toBe(true);
    expect(result.xungDotDaApDung.some((item) => item.moTa.includes('NGUYET_SAT'))).toBe(false);
  });

  it('ordinary Nguyệt Phá/Tứ Phế không tự sinh Kị Chữa mắt', () => {
    for (const code of [MaYeuTo.NGUYET_PHA, MaYeuTo.TU_PHE]) {
      const result = danhGia({ chiThang: DiaChi.DAN, yeuTo: [code] });
      expect(result.coNen, code).toBe(false);
      expect(result.coKy, code).toBe(false);
    }
  });

  it('諸事皆忌 theo Q10 vẫn chặn dù không có baseline Kị', () => {
    const result = danhGia({
      chiThang: DiaChi.MAO,
      yeuTo: [MaYeuTo.NGUYET_PHA, MaYeuTo.TAI_SAT, MaYeuTo.NGUYET_YEM],
    });
    expect(result.camMoiViec).toBe(true);
    expect(result.coKy).toBe(true);
  });
});

function danhGia(input: {
  chiThang?: DiaChi;
  canNgay?: ThienCan;
  chiNgay?: DiaChi;
  truc?: ThapNhiTruc;
  yeuTo?: readonly MaYeuTo[];
}) {
  return evaluator.danhGia(QUY_TAC_CHUA_MAT, {
    chiThang: input.chiThang ?? DiaChi.DAN,
    canNgay: input.canNgay ?? ThienCan.CANH,
    chiNgay: input.chiNgay ?? DiaChi.TY,
    truc: input.truc ?? ThapNhiTruc.DINH,
    dangThoVuong: false,
    yeuTo: (input.yeuTo ?? []).map(yeuTo),
  });
}

function yeuTo(ma: MaYeuTo): YeuToNgay {
  return { ma, loai: LoaiYeuTo.THAN_SAT, tenKhac: [], nguon: [] };
}
