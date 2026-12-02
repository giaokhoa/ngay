import { describe, expect, it } from 'vitest';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DiaChi } from '../calendar/domain/earthly-branch';
import {
  doiChieuNgoaiLeVoLocQ10GiaDinhA2,
  type NguCanhGiaDinhQ10A2,
  type LoaiDienThucQ10A2,
} from './q11-section-02-vo-loc-q10-context-probe';

const c = (can: ThienCan, chi: DiaChi) => ({ can, chi });
const dummy: NguCanhGiaDinhQ10A2 = {
  ngay: c(ThienCan.GIAP, DiaChi.THIN),
  canNam: ThienCan.QUY,
  chiNam: DiaChi.SUU,
  canThang: ThienCan.QUY,
  chiThang: DiaChi.SUU,
  coThienDucHoacNguyetDuc: false,
  cacTietDuocGiaDinhHieuLuc: [],
};
const probe = (p: Partial<NguCanhGiaDinhQ10A2>) =>
  doiChieuNgoaiLeVoLocQ10GiaDinhA2({ ...dummy, ...p });
function giaiThich(row: ReturnType<typeof probe>, group: LoaiDienThucQ10A2): void {
  expect(row.cacNhanhKhopNeuGiaDinhDung).toContain(group);
  expect(row.ketQuaVoLocNgayThuc).toBe('CHUA_DU_CHUNG_CU');
  expect(row.ketQuaToanPhuChuQ11).toBe('CHUA_DU_CHUNG_CU');
  expect(row.duocPhepPhoChu).toBe(false);
  expect(row.duocKetLuanNgay).toBe(false);
}

describe('A2 Q10 WYG_010-67a..68b: original conditional exception matrix, not day oracle', () => {
  it('year OR month branch fill-in, 9 cases independently transcribed from original', () => {
    const rows = [
      [ThienCan.GIAP, DiaChi.THIN, DiaChi.DAN],
      [ThienCan.AT, DiaChi.TI, DiaChi.MAO],
      [ThienCan.BINH, DiaChi.THAN, DiaChi.TI],
      [ThienCan.MAU, DiaChi.TUAT, DiaChi.TI],
      [ThienCan.DINH, DiaChi.HOI, DiaChi.NGO],
      [ThienCan.KY, DiaChi.SUU, DiaChi.NGO],
      [ThienCan.CANH, DiaChi.THIN, DiaChi.THAN],
      [ThienCan.TAN, DiaChi.TI, DiaChi.DAU],
      [ThienCan.NHAM, DiaChi.THAN, DiaChi.HOI],
    ] as const;
    for (const [can, chi, branch] of rows) {
      const day = c(can, chi);
      const byYear = probe({ ngay: day, chiNam: branch });
      const byMonth = probe({ ngay: day, chiThang: branch });
      giaiThich(byYear, 'DIEN_THUC_NAM_HOAC_THANG');
      giaiThich(byMonth, 'DIEN_THUC_NAM_HOAC_THANG');
      const off = probe({ ngay: day });
      expect(off.cacNhanhKhopNeuGiaDinhDung).not.toContain('DIEN_THUC_NAM_HOAC_THANG');
    }
    expect(rows).toHaveLength(9);
  });

  it('all nine original Thái Dương day/season cells are source HYPOTHESES only', () => {
    const rows = [
      [ThienCan.NHAM, DiaChi.THAN, '雨水'],
      [ThienCan.TAN, DiaChi.TI, '榖雨'],
      [ThienCan.CANH, DiaChi.THIN, '小滿'],
      [ThienCan.DINH, DiaChi.HOI, '大暑'],
      [ThienCan.KY, DiaChi.SUU, '大暑'],
      [ThienCan.BINH, DiaChi.THAN, '處暑'],
      [ThienCan.MAU, DiaChi.TUAT, '處暑'],
      [ThienCan.AT, DiaChi.TI, '霜降'],
      [ThienCan.GIAP, DiaChi.THIN, '小雪'],
    ] as const;
    for (const [can, chi, term] of rows) {
      const day = c(can, chi);
      giaiThich(
        probe({ ngay: day, cacTietDuocGiaDinhHieuLuc: [term] }),
        'THAI_DUONG_SAU_TIET_GIA_DINH',
      );
      const off = probe({ ngay: day, cacTietDuocGiaDinhHieuLuc: [] });
      expect(off.cacNhanhKhopNeuGiaDinhDung).not.toContain('THAI_DUONG_SAU_TIET_GIA_DINH');
    }
    expect(rows).toHaveLength(9);
  });

  it('4 independent source rows: 歲德合月德合 both year-stem AND month-branch', () => {
    const rows = [
      [ThienCan.KY, DiaChi.SUU, ThienCan.GIAP, DiaChi.HOI],
      [ThienCan.AT, DiaChi.TI, ThienCan.AT, DiaChi.TI],
      [ThienCan.TAN, DiaChi.TI, ThienCan.BINH, DiaChi.DAN],
      [ThienCan.DINH, DiaChi.HOI, ThienCan.DINH, DiaChi.THAN],
    ] as const;
    for (const [idx, [can, chi, year, month]] of rows.entries()) {
      const day = c(can, chi);
      const witness = probe({ ngay: day, canNam: year, chiThang: month });
      giaiThich(witness, 'TUE_DUC_HOP_NGUYET_DUC_HOP');
      expect(witness.saiBietChuHanViet).toEqual(
        idx === 0
          ? ['Q10_67b_HAN_甲巳_VIET_GIAP_KY']
          : idx === 1
            ? ['Q10_67b_HAN_己酉丑_VIET_TI_DAU_SUU']
            : [],
      );
      const otherMonth = idx === 3 ? DiaChi.MAO : DiaChi.TY;
      expect(
        probe({ ngay: day, canNam: year, chiThang: otherMonth }).cacNhanhKhopNeuGiaDinhDung,
      ).not.toContain('TUE_DUC_HOP_NGUYET_DUC_HOP');
      expect(probe({ ngay: day, chiThang: month }).cacNhanhKhopNeuGiaDinhDung).not.toContain(
        'TUE_DUC_HOP_NGUYET_DUC_HOP',
      );
    }
    expect(rows).toHaveLength(4);
  });

  it('4 independent source rows: 天德合歲德 year-stem AND specified month', () => {
    const rows = [
      [ThienCan.CANH, DiaChi.THIN, ThienCan.AT, DiaChi.HOI],
      [ThienCan.BINH, DiaChi.THAN, ThienCan.BINH, DiaChi.TI],
      [ThienCan.NHAM, DiaChi.THAN, ThienCan.DINH, DiaChi.DAN],
      [ThienCan.MAU, DiaChi.TUAT, ThienCan.MAU, DiaChi.THAN],
    ] as const;
    for (const [can, chi, year, month] of rows) {
      const day = c(can, chi);
      giaiThich(probe({ ngay: day, canNam: year, chiThang: month }), 'THIEN_DUC_HOP_TUE_DUC');
      expect(probe({ ngay: day, canNam: year }).cacNhanhKhopNeuGiaDinhDung).not.toContain(
        'THIEN_DUC_HOP_TUE_DUC',
      );
      expect(
        probe({ ngay: day, canNam: ThienCan.GIAP, chiThang: month }).cacNhanhKhopNeuGiaDinhDung,
      ).not.toContain('THIEN_DUC_HOP_TUE_DUC');
    }
  });

  it('nine original tam-bằng stems: year OR month, never Quý Hợi', () => {
    const rows = [
      [ThienCan.GIAP, DiaChi.THIN],
      [ThienCan.AT, DiaChi.TI],
      [ThienCan.BINH, DiaChi.THAN],
      [ThienCan.DINH, DiaChi.HOI],
      [ThienCan.MAU, DiaChi.TUAT],
      [ThienCan.KY, DiaChi.SUU],
      [ThienCan.CANH, DiaChi.THIN],
      [ThienCan.TAN, DiaChi.TI],
      [ThienCan.NHAM, DiaChi.THAN],
    ] as const;
    for (const [stem, chi] of rows) {
      const day = c(stem, chi);
      giaiThich(probe({ ngay: day, canNam: stem }), 'TAM_BANG_CAN_NAM_HOAC_THANG');
      giaiThich(probe({ ngay: day, canThang: stem }), 'TAM_BANG_CAN_NAM_HOAC_THANG');
      expect(probe({ ngay: day }).cacNhanhKhopNeuGiaDinhDung).not.toContain(
        'TAM_BANG_CAN_NAM_HOAC_THANG',
      );
    }
    expect(rows).toHaveLength(9);
  });

  it('virtue present/absent/UNKNOWN and Quý Hợi exception never become §2 Ji', () => {
    const trueFlag = probe({ coThienDucHoacNguyetDuc: true });
    giaiThich(trueFlag, 'THIEN_DUC_NGUYET_DUC');
    expect(probe({ coThienDucHoacNguyetDuc: false }).cacNhanhKhopNeuGiaDinhDung).not.toContain(
      'THIEN_DUC_NGUYET_DUC',
    );
    expect(probe({ coThienDucHoacNguyetDuc: null }).cacNhanhKhopNeuGiaDinhDung).not.toContain(
      'THIEN_DUC_NGUYET_DUC',
    );
    const special = probe({ ngay: c(ThienCan.QUY, DiaChi.HOI), coThienDucHoacNguyetDuc: true });
    expect(special.truongHopQuyHoiBatBien).toBe(true);
    giaiThich(special, 'THIEN_DUC_NGUYET_DUC');
    expect(special.ketQuaVoLocNgayThuc).toBe('CHUA_DU_CHUNG_CU');
  });
});
