import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { ChungCuMenhDeCoPhamViNguonQ11 } from './q11-source-proposition';
import { docBieuThucDieuKienNguon, KetQuaDieuKienNguon } from './source-condition';

/**
 * A cross-volume source relation is NOT another Q10 rule evaluator.
 *
 * Q10 PC08 Hán WYG_010-74a: 凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井
 * Q11 §56 WYG_011-21b: 壬日止忌開渠 / 卯日止忌穿井.
 *
 * Scope and the original glyph 夘 (Q10) vs 卯 (Q11) are preserved.
 * A matched date-predicate is NOT proof of an original Ji/annotation;
 * the full-section source and Q10 balancing are still blocked.
 */
export interface QuanHeNguonCoPhamViQ10Q11 {
  maKhoanQ10: 'Q10:PHO_CHU_08';
  maMucNguonQ11: 'Q11:SECTION_56';
  /** Source text of ONE cross-use operation in Q10, without the opening 凡. */
  chuHanKhoanQ10: string;
  viTriTrongKhoanQ10: number;
  /** Exact original Q11 scoped Ji clause. */
  chuHanMucQ11: string;
  viTriTrongDoanKyQ11: number;
  viecConNguonKyHan: '開渠' | '穿井';
  viecConDichKhongChuNenHan: '開渠' | '穿井';
  ketQuaDieuKienNguon: KetQuaDieuKienNguon;
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
  phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU';
}

type CaiDatGhepNguon = {
  chuHanKhoanQ10: string;
  chuHanMucQ11: string;
  viecConNguonKyHan: '開渠' | '穿井';
  viecConDichKhongChuNenHan: '開渠' | '穿井';
  /** Actual Hán source glyph, not a global string normalizer. */
  chuCanChiQ10: '夘' | '壬';
  dieuKienCanChi: { loai: 'CHI_NGAY'; chi: DiaChi.MAO } | { loai: 'CAN_NGAY'; can: ThienCan.NHAM };
};

const Q10_PC08 = DIEU_LE_PHO_CHU_Q10.find((row) => row.ma === 'Q10:PHO_CHU_08');
const NGUYEN_CAU_Q10 = '凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井';

const DOI_CHIEU_PC08: readonly CaiDatGhepNguon[] = [
  {
    chuHanKhoanQ10: '夘日忌穿井不註宜開渠',
    chuHanMucQ11: '卯日止忌穿井',
    viecConNguonKyHan: '穿井',
    viecConDichKhongChuNenHan: '開渠',
    chuCanChiQ10: '夘',
    dieuKienCanChi: { loai: 'CHI_NGAY', chi: DiaChi.MAO },
  },
  {
    chuHanKhoanQ10: '壬日忌開渠不註宜穿井',
    chuHanMucQ11: '壬日止忌開渠',
    viecConNguonKyHan: '開渠',
    viecConDichKhongChuNenHan: '穿井',
    chuCanChiQ10: '壬',
    dieuKienCanChi: { loai: 'CAN_NGAY', can: ThienCan.NHAM },
  },
];

/** Source lock: both ORIGINAL sections, not two independent interpretations. */
function khoaNguonPC08(scoped: readonly ChungCuMenhDeCoPhamViNguonQ11[]) {
  if (
    !Q10_PC08 ||
    Q10_PC08.nguyenVanHan !== NGUYEN_CAU_Q10 ||
    Q10_PC08.trangHan.join(',') !== '74a' ||
    Q10_PC08.banDichViet === 'BI_LUOC_KHOAN' ||
    scoped.length !== 2
  ) {
    throw new Error('Q10 PC08 không khớp nguyên thư Hán và nguồn Q11 §56');
  }
  for (const pair of DOI_CHIEU_PC08) {
    const index = Q10_PC08.nguyenVanHan.indexOf(pair.chuHanKhoanQ10);
    const source = scoped.find((row) => row.chuHanNguon === pair.chuHanMucQ11);
    if (
      index < 0 ||
      !source ||
      source.maMucNguon !== 'Q11:SECTION_56' ||
      source.phiaVanBanHan !== 'JI' ||
      source.tenViecConHan !== pair.viecConNguonKyHan ||
      source.dauHieuPhamVi !== '止忌' ||
      JSON.stringify(source.dieuKien) !== JSON.stringify(pair.dieuKienCanChi) ||
      source.duocKetLuanNgay !== false ||
      (pair.chuCanChiQ10 === '夘' && !pair.chuHanMucQ11.startsWith('卯日')) ||
      !pair.chuHanKhoanQ10.includes('不註宜' + pair.viecConDichKhongChuNenHan)
    ) {
      throw new Error('Q10 PC08 không đủ một liên hệ đúng điều kiện/phạm vi Q11 §56');
    }
  }
  return Q10_PC08;
}

/**
 * Source-only projection. Caller must use the SAME canonical Q11 row as the
 * day's source bundle, not a separate independently computed activity result.
 */
export function doiChieuQuanHePhamViQ10Q11(
  context: Readonly<{ canChiNgay?: Readonly<CanChi> }>,
  scoped: readonly ChungCuMenhDeCoPhamViNguonQ11[],
): readonly QuanHeNguonCoPhamViQ10Q11[] {
  if (context.canChiNgay) {
    const canIndex = THIEN_CAN_THEO_THU_TU.indexOf(context.canChiNgay.can);
    const chiIndex = DIA_CHI_THEO_THU_TU.indexOf(context.canChiNgay.chi);
    if (canIndex < 0 || chiIndex < 0 || canIndex % 2 !== chiIndex % 2) {
      throw new Error('Q10 PC08 chỉ nhận Can Chi ngày hợp lệ trong lục thập hoa giáp');
    }
  }
  const clause = khoaNguonPC08(scoped);
  return DOI_CHIEU_PC08.map((pair) => {
    const row = scoped.find((item) => item.chuHanNguon === pair.chuHanMucQ11)!;
    const doc = docBieuThucDieuKienNguon(row.dieuKien, context);
    if (row.ketQuaDieuKien !== doc) {
      throw new Error('Q10 PC08 không cùng chứng cứ Can Chi nguồn Q11 §56');
    }
    return {
      maKhoanQ10: 'Q10:PHO_CHU_08',
      maMucNguonQ11: 'Q11:SECTION_56',
      chuHanKhoanQ10: pair.chuHanKhoanQ10,
      viTriTrongKhoanQ10: clause.nguyenVanHan.indexOf(pair.chuHanKhoanQ10),
      chuHanMucQ11: row.chuHanNguon,
      viTriTrongDoanKyQ11: row.viTriTrongDoan,
      viecConNguonKyHan: pair.viecConNguonKyHan,
      viecConDichKhongChuNenHan: pair.viecConDichKhongChuNenHan,
      ketQuaDieuKienNguon: doc,
      duocPhepBoChuNen: false as const,
      duocKetLuanNgay: false as const,
      phamVi: 'Q10_PC08_CHI_CHUNG_CU_DIEU_KIEN_CHUA_PHO_CHU' as const,
    };
  });
}
