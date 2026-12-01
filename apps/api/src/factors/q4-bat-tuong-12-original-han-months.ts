import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { LoaiNguon } from '../sources/source-reference';
import { DINH_NGHIA_BAT_TUONG } from './bat-tuong-definition';
import type { DinhNghiaYeuToTapCanChiTheoChiThang } from './factor-definition';
import { MaYeuTo } from './domain/factor-code';
import { NGAY_TUE_BAC_TRUC_TRAN_Q4 } from '../evaluation/q4-yem-special-days';

/**
 * D2.2: 12 original Hán "厯例 陰陽不將" complete month rows, WYG_004-53a..53b.
 * Source text is transcribed directly from the SHA-pinned archive and is
 * INDEPENDENT of the Vietnamese-derived production BAT_TUONG table.
 *
 * Discrepancies in 八月: 1) 癸己 invalid CanChi in Hán; Việt
 * Tập I printed p358/PDF365 has Quý Tị (癸巳). 2) Hán has 13
 * entries, but Vietnamese prints 15, adding Canh Thìn/Canh Ngọ.
 * All differences are retained as UNRESOLVED source-cell status,
 * not as a silent correction or a full-day oracle.
 */
export interface DongThangBatTuongQ4 {
  thangHan: string;
  chiThang: DiaChi;
  chuCanChiHanGoc: string;
  soCap: number;
  phamViHan: 'WYG_004-53a_53b';
  duocPhepKetLuanNgay: false;
}

export const BANG_12_THANG_BAT_TUONG_HAN_Q4: readonly DongThangBatTuongQ4[] = [
  {
    thangHan: '正月',
    chiThang: DiaChi.DAN,
    chuCanChiHanGoc: '辛亥辛丑辛夘庚子庚寅己亥己丑己夘丁亥丁丑丁夘丙子丙寅',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '二月',
    chiThang: DiaChi.MAO,
    chuCanChiHanGoc: '庚戌庚子庚寅己亥己丑丁亥丁丑丙戌丙子丙寅乙亥乙丑',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '三月',
    chiThang: DiaChi.THIN,
    chuCanChiHanGoc: '己酉己亥己丑丁酉丁亥丁丑丙戌丙子乙酉乙亥乙丑甲戌甲子',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '四月',
    chiThang: DiaChi.TI,
    chuCanChiHanGoc: '丁酉丁亥丙申丙戌丙子乙酉乙亥甲申甲戌甲子戊申戊戌戊子',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '五月',
    chiThang: DiaChi.NGO,
    chuCanChiHanGoc: '丙申丙戌乙未乙酉乙亥甲申甲戌戊申戊戌癸未癸酉癸亥',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '六月',
    chiThang: DiaChi.MUI,
    chuCanChiHanGoc: '乙未乙酉甲午甲申甲戌戊午戊申戊戌癸未癸酉壬午壬申壬戌',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '七月',
    chiThang: DiaChi.THAN,
    chuCanChiHanGoc: '乙巳乙未乙酉甲午甲申戊午戊申癸巳癸未癸酉壬午壬申',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '八月',
    chiThang: DiaChi.DAU,
    chuCanChiHanGoc: '甲辰甲午甲申戊辰戊午戊申癸己癸未壬辰壬午壬申辛巳辛未',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '九月',
    chiThang: DiaChi.TUAT,
    chuCanChiHanGoc: '戊辰戊午癸夘癸巳癸未壬辰壬午辛夘辛巳辛未庚辰庚午',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '十月',
    chiThang: DiaChi.HOI,
    chuCanChiHanGoc: '癸夘癸巳壬寅壬辰壬午辛夘辛巳庚寅庚辰庚午己夘己巳',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '十一月',
    chiThang: DiaChi.TY,
    chuCanChiHanGoc: '壬寅壬辰辛丑辛夘辛巳庚寅庚辰己丑己夘己巳丁丑丁夘丁巳',
    soCap: 13,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
  {
    thangHan: '十二月',
    chiThang: DiaChi.SUU,
    chuCanChiHanGoc: '辛丑辛夘庚子庚寅庚辰己丑己夘丁丑丁夘丙子丙寅丙辰',
    soCap: 12,
    phamViHan: 'WYG_004-53a_53b',
    duocPhepKetLuanNgay: false,
  },
];
/** Source-specific correction: one glyph only. */
export const SAI_KHAC_BAT_TUONG_Q4 = {
  thangHan: '八月',
  chuHanGoc: '癸己',
  chuHanDoiChieuViet: '癸巳',
  banViet: 'Quý Tị',
  trangInViet: 358,
  trangPdfViet: 365,
  folioHan: 'WYG_004-53b',
  phamVi: 'HIEU_DINH_CHU_HAN_CO_HAI_BAN_CHUNG',
  duocPhepKetLuanNgay: false,
} as const;

/**
 * Two source cells printed in Vietnamese T1 p358/PDF365 but ABSENT in
 * the pinned Hán WYG_004-53b month 八月 list. Never pretend both sources
 * independently proved these two cells.
 */
export const HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET = {
  thangHan: '八月',
  chiThang: DiaChi.DAU,
  canChiViet: [
    { can: ThienCan.CANH, chi: DiaChi.THIN, tenViet: 'Canh Thìn' },
    { can: ThienCan.CANH, chi: DiaChi.NGO, tenViet: 'Canh Ngọ' },
  ],
  trangInViet: 358,
  trangPdfViet: 365,
  folioHanThieu: 'WYG_004-53b',
  phamVi: 'HAI_CAP_CO_VIET_HAN_THIEU_KHONG_DU_HAI_BAN',
  duocPhepKetLuanNgay: false,
} as const;

export const NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4 = {
  thangHan: '六月',
  chiThang: DiaChi.MUI,
  canNgay: ThienCan.MAU,
  chiNgay: DiaChi.NGO,
  trichHan: '惟六月戊午為逐陣不可用',
  trangInViet: 358,
  trangPdfViet: 365,
  folioHan: 'WYG_004-54a',
  maTrucTranNguonQ10: 'TRUC_TRAN_6_MAU_NGO',
  phamVi: 'BANG_CO_MAU_NGO_NHUNG_NGUON_CAM_SU_DUNG',
  duocPhepKetLuanNgay: false,
} as const;

const THIEN_CAN_HAN = {
  甲: ThienCan.GIAP,
  乙: ThienCan.AT,
  丙: ThienCan.BINH,
  丁: ThienCan.DINH,
  戊: ThienCan.MAU,
  己: ThienCan.KY,
  庚: ThienCan.CANH,
  辛: ThienCan.TAN,
  壬: ThienCan.NHAM,
  癸: ThienCan.QUY,
} as const;
const DIA_CHI_HAN = {
  子: DiaChi.TY,
  丑: DiaChi.SUU,
  寅: DiaChi.DAN,
  夘: DiaChi.MAO,
  辰: DiaChi.THIN,
  巳: DiaChi.TI,
  午: DiaChi.NGO,
  未: DiaChi.MUI,
  申: DiaChi.THAN,
  酉: DiaChi.DAU,
  戌: DiaChi.TUAT,
  亥: DiaChi.HOI,
} as const;

/**
 * Text-only integrity audit, no engine dependency. A changed production
 * calendar factor MUST NOT pass when it contradicts source month rows.
 */
export function kiemTraBang12ThangBatTuongHanQ4(
  definitions: Readonly<DinhNghiaYeuToTapCanChiTheoChiThang> = DINH_NGHIA_BAT_TUONG,
): readonly string[] {
  const errors: string[] = [];
  const pinned = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 4);
  if (
    pinned?.tep !== 'KR3g0051_004.txt' ||
    pinned.sha256 !== 'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae'
  )
    errors.push('Không có đúng revision Hán Q4 Bất Tương');
  if (
    definitions.ma !== MaYeuTo.BAT_TUONG ||
    definitions.nguon.length !== 2 ||
    definitions.nguon[0]?.loaiNguon !== LoaiNguon.BAN_VIET ||
    definitions.nguon[0]?.tap !== 1 ||
    definitions.nguon[0]?.quyen !== 4 ||
    definitions.nguon[0]?.trang !== 356 ||
    definitions.nguon[0]?.tenGoc !== '陰陽不將' ||
    definitions.nguon[0]?.daXacMinh !== true ||
    definitions.nguon[1]?.loaiNguon !== LoaiNguon.HAN_BAN ||
    definitions.nguon[1]?.quyen !== 4 ||
    definitions.nguon[1]?.tenGoc !== '陰陽不將' ||
    definitions.nguon[1]?.daXacMinh !== true
  )
    errors.push('Q4 sai nguồn Việt–Hán Âm Dương Bất Tương');

  const count = BANG_12_THANG_BAT_TUONG_HAN_Q4.reduce((sum, row) => sum + row.soCap, 0);
  if (
    BANG_12_THANG_BAT_TUONG_HAN_Q4.length !== 12 ||
    new Set(BANG_12_THANG_BAT_TUONG_HAN_Q4.map((row) => row.chiThang)).size !== 12 ||
    count !== 150 ||
    Object.keys(definitions.tapCanChiNgayTheoChiThang).length !== 12
  )
    errors.push('Sai danh mục 12 tháng, 150 cặp hoặc danh tính Chi tháng Q4');

  let corrections = 0;
  let vietOnly = 0;
  for (const row of BANG_12_THANG_BAT_TUONG_HAN_Q4) {
    const original = row.chuCanChiHanGoc;
    if (original.length !== row.soCap * 2 || row.duocPhepKetLuanNgay !== false) {
      errors.push('Sai số cặp hoặc trạng thái oracle Bất Tương ' + row.thangHan);
      continue;
    }
    const actual = definitions.tapCanChiNgayTheoChiThang[row.chiThang];
    const extras =
      row.thangHan === HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET.thangHan
        ? HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET.canChiViet
        : [];
    if (!actual || actual.length !== row.soCap + extras.length) {
      errors.push('Số cặp Việt/Hán sai ' + row.thangHan);
      continue;
    }
    for (let i = 0; i < row.soCap; i++) {
      const pair = original.slice(i * 2, i * 2 + 2);
      const corrected =
        row.thangHan === SAI_KHAC_BAT_TUONG_Q4.thangHan && pair === SAI_KHAC_BAT_TUONG_Q4.chuHanGoc
          ? SAI_KHAC_BAT_TUONG_Q4.chuHanDoiChieuViet
          : pair;
      if (corrected !== pair) corrections++;
      const can = THIEN_CAN_HAN[corrected[0] as keyof typeof THIEN_CAN_HAN];
      const chi = DIA_CHI_HAN[corrected[1] as keyof typeof DIA_CHI_HAN];
      if (!can || !chi || actual[i]?.can !== can || actual[i]?.chi !== chi) {
        errors.push(
          'Q4 cặp ' +
            row.thangHan +
            ' số ' +
            (i + 1) +
            ' trái nguồn Hán hoặc đối chiếu Việt: ' +
            pair,
        );
      }
    }
    for (let index = 0; index < extras.length; index++) {
      const expected = extras[index]!;
      const cell = actual[row.soCap + index];
      if (cell?.can !== expected.can || cell.chi !== expected.chi) {
        errors.push('Q4 tháng tám có Can Chi bản Việt không giống hàng nguồn: ' + expected.tenViet);
      } else {
        vietOnly++;
      }
    }
    if (new Set(actual.map((item) => item.can + ':' + item.chi)).size !== actual.length) {
      errors.push('Q4 Bất Tương có CanChi trùng ' + row.thangHan);
    }
  }
  if (corrections !== 1) errors.push('Q4 phải giữ đúng một sai khác chữ 癸己/癸巳');
  if (vietOnly !== 2)
    errors.push('Q4 phải giữ hai dòng Việt tháng tám không có trong Hán WYG_004-53b');
  const exception = NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4;
  if (
    !definitions.tapCanChiNgayTheoChiThang[exception.chiThang]?.some(
      (pair) => pair.can === exception.canNgay && pair.chi === exception.chiNgay,
    )
  )
    errors.push('Q4 đã xóa thầm cặp 六月戊午 thay vì giữ ngoại lệ');
  if (
    !NGAY_TUE_BAC_TRUC_TRAN_Q4.some(
      (row) =>
        row.suffix === exception.maTrucTranNguonQ10 &&
        row.chiThang === exception.chiThang &&
        row.canNgay === exception.canNgay &&
        row.chiNgay === exception.chiNgay,
    )
  )
    errors.push('Thiếu chứng cứ Q10 Trục Trận trùng 六月戊午');

  return errors;
}

/**
 * Q11 can use a Q4 positive factor fact, but cannot independently mark
 * THESE four disputed/forbidden month+day cells as book-approved Yi.
 * A caller must propagate UNKNOWN instead of the raw matching factor.
 */
export function nguonBatTuongQ4ChuaDuPhepNoiNen(
  chiThang: DiaChi,
  canNgay: ThienCan,
  chiNgay: DiaChi,
):
  | 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG'
  | 'CHU_HAN_KHONG_THANH_CAN_CHI'
  | 'HAI_CAP_BAN_VIET_THIEU_HAN'
  | null {
  if (laBatTuongNhungKhongDuocSuDungQ4(chiThang, canNgay, chiNgay)) {
    return 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG';
  }
  if (chiThang === DiaChi.DAU && canNgay === ThienCan.QUY && chiNgay === DiaChi.TI)
    return 'CHU_HAN_KHONG_THANH_CAN_CHI';
  if (
    chiThang === HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET.chiThang &&
    HAI_CAP_BAT_TUONG_THANG_TAM_CHI_CO_BAN_VIET.canChiViet.some(
      (row) => row.can === canNgay && row.chi === chiNgay,
    )
  )
    return 'HAI_CAP_BAN_VIET_THIEU_HAN';
  return null;
}

/** The source carries this EXCEPTION; it is never a positive date oracle. */
export function laBatTuongNhungKhongDuocSuDungQ4(
  chiThang: DiaChi,
  canNgay: ThienCan,
  chiNgay: DiaChi,
): boolean {
  return (
    chiThang === NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4.chiThang &&
    canNgay === NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4.canNgay &&
    chiNgay === NGOAI_LE_BAT_TUONG_TRUC_TRAN_Q4.chiNgay
  );
}

/**
 * D4 original-book audit witness for Q11 §27. This is a signed-off *lack*
 * of independent Yi evidence, not a negative Ji or a bad-day judgement.
 * No year of birth or private user profile enters this pure function.
 */
export interface GioiHanNguonBatTuongQ4TheoNgay {
  maMucNguon: 'Q11:SECTION_27';
  maYeuTo: 'BAT_TUONG';
  maLyDo: Exclude<ReturnType<typeof nguonBatTuongQ4ChuaDuPhepNoiNen>, null>;
  chiThangTheoTiet: DiaChi;
  canNgay: ThienCan;
  chiNgay: DiaChi;
  chuBanHan: string | null;
  chuBanViet: 'Mậu Ngọ' | 'Quý Tị' | 'Canh Thìn' | 'Canh Ngọ';
  folioHan: 'WYG_004-53b' | 'WYG_004-54a';
  trangInViet: 358;
  trangPdfViet: 365;
  tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN';
  duocPhepNoiNen: false;
  duocKetLuanNgay: false;
}

/**
 * NEVER classify month-changing Jie from a noon-only Q4 factor.
 * No row for a normal, independently attested Bất Tương pair.
 */
export function lapGioiHanNguonBatTuongQ4TheoNgay(
  chiThangTheoTiet: DiaChi,
  canNgay: ThienCan,
  chiNgay: DiaChi,
  coGiaoTietDoiThangTrongNgay: boolean,
): GioiHanNguonBatTuongQ4TheoNgay | null {
  if (coGiaoTietDoiThangTrongNgay) return null;
  const maLyDo = nguonBatTuongQ4ChuaDuPhepNoiNen(chiThangTheoTiet, canNgay, chiNgay);
  if (!maLyDo) return null;
  let chuBanHan: string | null;
  let chuBanViet: GioiHanNguonBatTuongQ4TheoNgay['chuBanViet'];
  let folioHan: GioiHanNguonBatTuongQ4TheoNgay['folioHan'];
  if (maLyDo === 'NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG') {
    chuBanHan = '惟六月戊午為逐陣不可用';
    chuBanViet = 'Mậu Ngọ';
    folioHan = 'WYG_004-54a';
  } else if (maLyDo === 'CHU_HAN_KHONG_THANH_CAN_CHI') {
    chuBanHan = '癸己';
    chuBanViet = 'Quý Tị';
    folioHan = 'WYG_004-53b';
  } else {
    // Both Vietnamese-only cells are OMITTED in the Hán line: no
    // fabricated affirmative Hán quote.
    chuBanHan = null;
    chuBanViet = chiNgay === DiaChi.THIN ? 'Canh Thìn' : 'Canh Ngọ';
    folioHan = 'WYG_004-53b';
  }
  return {
    maMucNguon: 'Q11:SECTION_27',
    maYeuTo: 'BAT_TUONG',
    maLyDo,
    chiThangTheoTiet,
    canNgay,
    chiNgay,
    chuBanHan,
    chuBanViet,
    folioHan,
    trangInViet: 358,
    trangPdfViet: 365,
    tinhTrangChungCu: 'NGUON_Q4_CHUA_DU_PHEP_NOI_NEN',
    duocPhepNoiNen: false,
    duocKetLuanNgay: false,
  };
}
