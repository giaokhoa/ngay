import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

/**
 * Executable, narrow Q10 "不註宜" day-annotation restrictions.
 *
 * Q10 PC08/09/10/11 have literal Can/Chi-day conditions, PC16 uses
 * verified 月厭 while PC27 uses
 * the Q4 開日 oracle for an entire local civil day. The rules remove only
 * the right to PRINT an Yi annotation for the named use/sub-use. They do
 * NOT create a Ji, decide an auspicious day or bypass Q10 weighing.
 *
 * All fourteen operations reuse the already-verified Q11 source-day bundle;
 * there is NO second calendar, factor service, invented grade or override.
 */
export type TrangThaiKhongChuNenQ10 =
  'KHONG_DUOC_CHU_NEN_THEO_Q10' | 'QUY_TAC_NAY_KHONG_AP_DUNG' | 'CHUA_DU_CHUNG_CU_CA_NGAY';

export interface VetKhongChuNenQ10TheoNgay {
  maKhoanQ10:
    | 'Q10:PHO_CHU_08'
    | 'Q10:PHO_CHU_09'
    | 'Q10:PHO_CHU_10'
    | 'Q10:PHO_CHU_11'
    | 'Q10:PHO_CHU_16'
    | 'Q10:PHO_CHU_26'
    | 'Q10:PHO_CHU_27';
  maMucNguonQ11: string;
  /** Section 19/34/56 contains DISTINCT uses; never ban the whole section. */
  viecConHan: string | null;
  trangThai: TrangThaiKhongChuNenQ10;
  hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY';
  duocKetLuanNgay: false;
}

export interface KetQuaKhongChuNenQ10TheoNgay {
  ngayDanSu: string;
  muiGio: string;
  phamVi: 'Q10_KHONG_CHU_NEN_THEO_VIEC_CHUA_DU_PHO_CHU_TOAN_NGAY';
  cacQuyTac: readonly VetKhongChuNenQ10TheoNgay[];
  /** Only definite no-Yi notes; unknowns are NOT silently treated as allowed Yi. */
  viecBiChanChuNen: readonly Pick<
    VetKhongChuNenQ10TheoNgay,
    'maKhoanQ10' | 'maMucNguonQ11' | 'viecConHan'
  >[];
  duocKetLuanNgay: false;
  duocPhepChonNgay: false;
}

type Nguon = Pick<
  BoChungCuQ10Q11TheoNgay,
  | 'q10'
  | 'lienHePhamViQ10Q11'
  | 'lienHeNgayCanChiQ10Q11'
  | 'bonYeuToNguonQ5ChoPC31'
  | 'phamViTuongVaLoPC26'
  | 'phamVi'
  | 'soLanTinhYeuToNgay'
>;

const HAN = {
  8: '凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井',
  9: '凡巳日忌出行不註宜出師遣使',
  10: '凡酉日忌宴㑹亦不註宜慶賜賞賀',
  11: '凡丁日忌剃頭亦不註宜整容',
  16: '凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布',
  26: '凡土府土符地囊止註忌補垣亦不註宜塞穴',
  27: '凡開日不註宜破土安葬啟攢亦不註忌遇忌則註',
} as const;

function tinhTrangQ10(
  source: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU',
): TrangThaiKhongChuNenQ10 {
  return source === 'KHOP_DIEU_KIEN'
    ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
    : source === 'KHONG_KHOP_DIEU_KIEN'
      ? 'QUY_TAC_NAY_KHONG_AP_DUNG'
      : 'CHUA_DU_CHUNG_CU_CA_NGAY';
}

export function xetKhongChuNenQ10TheoNgay(
  b: Readonly<Nguon>,
): Readonly<KetQuaKhongChuNenQ10TheoNgay> {
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.lienHePhamViQ10Q11.length !== 2 ||
    b.lienHeNgayCanChiQ10Q11.length !== 4
  )
    throw new Error('Q10 không chú Nên: thiếu chứng cứ Q10/Q11 cùng ngày');

  for (const [index, text] of Object.entries(HAN)) {
    const original = DIEU_LE_PHO_CHU_Q10[Number(index) - 1];
    if (
      original?.nguyenVanHan !== text ||
      original.ma !== 'Q10:PHO_CHU_' + String(index).padStart(2, '0')
    ) {
      throw new Error('Q10 không chú Nên: sai nguyên văn một trong bảy khoản');
    }
  }
  const day = b.q10.ngay;
  const can = b.bonYeuToNguonQ5ChoPC31.canChiNgay.can;
  const chi = b.bonYeuToNguonQ5ChoPC31.canChiNgay.chi;
  if (chi !== day.chiNgay) throw new Error('Q10 không chú Nên: Can Chi khác lịch nguồn');

  const rows: VetKhongChuNenQ10TheoNgay[] = [];
  const add = (
    maKhoanQ10: VetKhongChuNenQ10TheoNgay['maKhoanQ10'],
    maMucNguonQ11: string,
    viecConHan: string | null,
    status: TrangThaiKhongChuNenQ10,
  ) =>
    rows.push({
      maKhoanQ10,
      maMucNguonQ11,
      viecConHan,
      trangThai: status,
      hanChe: 'CHI_KHONG_CHU_NEN_KHONG_SUY_KY',
      duocKetLuanNgay: false,
    });

  // Q10 PC08: two scoped operations in ONE Q11 §56. No blanket §56 veto.
  for (const source of b.lienHePhamViQ10Q11) {
    if (source.maKhoanQ10 !== 'Q10:PHO_CHU_08' || source.maMucNguonQ11 !== 'Q11:SECTION_56') {
      throw new Error('Q10 PC08: trộn nguồn khác khoản/mục');
    }
    const expected =
      source.viecConDichKhongChuNenHan === '開渠'
        ? chi === DiaChi.MAO
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN'
        : source.viecConDichKhongChuNenHan === '穿井'
          ? can === ThienCan.NHAM
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN'
          : null;
    if (!expected || source.ketQuaDieuKienNguon !== expected || source.duocPhepBoChuNen !== false) {
      throw new Error('Q10 PC08: chứng cứ gốc cho hai việc con không nhất quán');
    }
    add(
      'Q10:PHO_CHU_08',
      source.maMucNguonQ11,
      source.viecConDichKhongChuNenHan,
      tinhTrangQ10(expected),
    );
  }

  // Q10 PC09/10/11: literal 巳/酉/丁 on canonical day CanChi, linked to Q11.
  for (const source of b.lienHeNgayCanChiQ10Q11) {
    const expected =
      source.maKhoanQ10 === 'Q10:PHO_CHU_09'
        ? chi === DiaChi.TI
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN'
        : source.maKhoanQ10 === 'Q10:PHO_CHU_10'
          ? chi === DiaChi.DAU
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN'
          : can === ThienCan.DINH
            ? 'KHOP_DIEU_KIEN'
            : 'KHONG_KHOP_DIEU_KIEN';
    if (source.ketQuaDieuKienNgayNguon !== expected || source.duocPhepBoChuNen !== false) {
      throw new Error('Q10 PC09/10/11: chứng cứ ngày không khớp');
    }
    add(
      source.maKhoanQ10,
      source.maMucDichQ11,
      source.viecConDichKhongChuNenHan,
      tinhTrangQ10(expected),
    );
  }

  // PC16: Q4 月厭 under a stable month forbids four named Yi notes.
  // Its 宣→布 rename requires post-balance Yi, which is separate.
  const p16 = b.q10.nguCan.nguyetYemPC16;
  const monthStatus = b.q10.nguyetYem.tinhTrang;
  const expected16 =
    day.tietKhiDoiChiThangTrongNgay.length > 0 || monthStatus === 'CHUA_KHOA_NGUON_YEU_TO'
      ? 'CHUA_XAC_MINH'
      : monthStatus === 'DA_XAC_MINH_NGUYET_YEM'
        ? 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN'
        : 'DA_XAC_MINH_KHONG_PHAM';
  if (p16?.maKhoan !== 'Q10:PHO_CHU_16' || p16.tinhTrang !== expected16) {
    throw new Error('Q10 PC16: thiếu/sai chứng cứ Nguyệt Yếm chung ngày');
  }
  const noYi16: TrangThaiKhongChuNenQ10 =
    expected16 === 'CHUA_XAC_MINH'
      ? 'CHUA_DU_CHUNG_CU_CA_NGAY'
      : expected16 === 'DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN'
        ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
        : 'QUY_TAC_NAY_KHONG_AP_DUNG';
  for (const id of ['Q11:SECTION_06', 'Q11:SECTION_08', 'Q11:SECTION_09', 'Q11:SECTION_10']) {
    add('Q10:PHO_CHU_16', id, null, noYi16);
  }

  // PC26: Thổ phủ/Thổ phù/Địa nang each triggers the original
  // scoped "不註宜塞穴" (fill holes) restriction. Distinct "止註忌補垣"
  // does NOT grant permission to print a Ji or any whole-section grade.
  // Both original sources have already been verified by the shared PC26
  // source bridge; no second month/factor/calendar calculation occurs.
  const pc26 = b.phamViTuongVaLoPC26;
  if (
    pc26.maKhoan !== 'Q10:PHO_CHU_26' ||
    pc26.ngayDanSu !== day.ngayDanSu ||
    pc26.maMucNguonQ11 !== 'Q11:SECTION_58' ||
    pc26.khongNenLapLo.viecCon !== '塞穴' ||
    pc26.khongNenLapLo.duocPhepBoChuNen !== false ||
    pc26.chiKyBoTuong.viecCon !== '補垣' ||
    pc26.chiKyBoTuong.duocPhepGhiKy !== false ||
    pc26.chiKyBoTuong.ketQuaYeuToKy.map((row) => row.chuHan).join(',') !== '土府,土符,地囊'
  ) {
    throw new Error('Q10 PC26: thiếu chứng cứ phạm vi ba yếu tố Thổ phủ/Thổ phù/Địa nang');
  }
  const conditions26 = pc26.chiKyBoTuong.ketQuaYeuToKy.map((row) => row.ketQua);
  const result26: TrangThaiKhongChuNenQ10 = conditions26.includes('KHOP_DIEU_KIEN')
    ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
    : conditions26.includes('CHUA_DU_CHUNG_CU')
      ? 'CHUA_DU_CHUNG_CU_CA_NGAY'
      : 'QUY_TAC_NAY_KHONG_AP_DUNG';
  add('Q10:PHO_CHU_26', 'Q11:SECTION_58', '塞穴', result26);

  const open = b.q10.ngay.nguCan.ngayKhaiPC27;
  if (open?.maKhoan !== 'Q10:PHO_CHU_27') throw new Error('Q10 PC27: mất chứng cứ Khai nhật');
  const openStatus = day.tietKhiDoiChiThangTrongNgay.length
    ? 'CHUA_XAC_MINH'
    : day.trucTaiGiuaNgay === 'KHAI'
      ? 'DA_XAC_MINH_NGAY_KHAI'
      : 'DA_XAC_MINH_KHONG_KHAI';
  if (open.tinhTrang !== openStatus) throw new Error('Q10 PC27: chứng cứ Khai ngày sai lịch');
  const openResult: TrangThaiKhongChuNenQ10 =
    openStatus === 'CHUA_XAC_MINH'
      ? 'CHUA_DU_CHUNG_CU_CA_NGAY'
      : openStatus === 'DA_XAC_MINH_NGAY_KHAI'
        ? 'KHONG_DUOC_CHU_NEN_THEO_Q10'
        : 'QUY_TAC_NAY_KHONG_AP_DUNG';
  for (const maMucNguonQ11 of ['Q11:SECTION_71', 'Q11:SECTION_72', 'Q11:SECTION_73']) {
    add('Q10:PHO_CHU_27', maMucNguonQ11, null, openResult);
  }

  if (
    rows.length !== 14 ||
    new Set(rows.map((x) => x.maKhoanQ10 + '|' + x.maMucNguonQ11 + '|' + x.viecConHan)).size !== 14
  ) {
    throw new Error('Q10 không chú Nên: thiếu hoặc nhân đôi việc con');
  }

  return {
    ngayDanSu: day.ngayDanSu,
    muiGio: day.muiGio,
    phamVi: 'Q10_KHONG_CHU_NEN_THEO_VIEC_CHUA_DU_PHO_CHU_TOAN_NGAY',
    cacQuyTac: rows,
    viecBiChanChuNen: rows
      .filter((row) => row.trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10')
      .map(({ maKhoanQ10, maMucNguonQ11, viecConHan }) => ({
        maKhoanQ10,
        maMucNguonQ11,
        viecConHan,
      })),
    duocKetLuanNgay: false,
    duocPhepChonNgay: false,
  };
}
