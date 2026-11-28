import { describe, expect, it } from 'vitest';

import { QUY_TAC_TAM_GOI } from '../activities/tam-goi-rules';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiYeuTo, YeuToNgay } from '../factors/domain/day-factor';
import { MaYeuTo } from '../factors/domain/factor-code';
import { DanhGiaNgayService } from './evaluation.service';

const service = new DanhGiaNgayService();

describe('TAM_GOI Q10 semantics', () => {
  it('Trừ nhật / Giải Thần / Trừ Thần / Hợi / Tý đều tạo Nên', () => {
    expect(danhGia({ truc: ThapNhiTruc.TRU }).coNen).toBe(true);
    expect(danhGia({ yeuTo: [MaYeuTo.GIAI_THAN] }).coNen).toBe(true);
    expect(danhGia({ yeuTo: [MaYeuTo.NGU_LY] }).coNen).toBe(true);
    expect(danhGia({ chiNgay: DiaChi.HOI }).coNen).toBe(true);
    expect(danhGia({ chiNgay: DiaChi.TY }).coNen).toBe(true);
  });

  it('Phục Xã là Kị trực tiếp, gặp Đức cũng không tự giải', () => {
    for (const factors of [[MaYeuTo.PHUC_XA], [MaYeuTo.PHUC_XA, MaYeuTo.THIEN_DUC]] as const) {
      const result = danhGia({ truc: ThapNhiTruc.TRU, yeuTo: factors });
      expect(result.coNen).toBe(true);
      expect(result.coKy).toBe(true);
    }
  });

  it('ordinary Nguyệt Phá/Bình/Thu/Tứ Phế không invent Kị cho 沐浴', () => {
    for (const input of [
      { yeuTo: [MaYeuTo.NGUYET_PHA] as const },
      { truc: ThapNhiTruc.BINH },
      { truc: ThapNhiTruc.THU },
      { yeuTo: [MaYeuTo.TU_PHE] as const },
    ]) {
      const result = danhGia({ ...input, chiNgay: DiaChi.HOI });
      expect(result.coNen).toBe(true);
      expect(result.coKy).toBe(false);
    }
  });

  it('Vô Lộc / Thượng Sóc / Tứ Ly / Tứ Tuyệt / Hối không suppress Nên vì 沐浴 thuộc nhóm miễn', () => {
    for (const factor of [
      MaYeuTo.VO_LOC,
      MaYeuTo.THUONG_SOC,
      MaYeuTo.TU_LY,
      MaYeuTo.TU_TUYET,
      MaYeuTo.HOI_NHAT,
    ] as const) {
      const result = danhGia({ chiNgay: DiaChi.HOI, yeuTo: [factor] });
      expect(result.coNen, factor).toBe(true);
      expect(result.coKy, factor).toBe(false);
    }
  });

  it('global hard-day vẫn thắng', () => {
    const result = danhGia({
      chiThang: DiaChi.MAO,
      canNgay: ThienCan.AT,
      chiNgay: DiaChi.DAU,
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
  return service.danhGia(QUY_TAC_TAM_GOI, {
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
