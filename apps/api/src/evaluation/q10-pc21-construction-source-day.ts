import {
  DIEU_LE_PHO_CHU_Q10,
  LIEN_THONG_DUNG_SU_Q10,
  MUC_NGUON_PHO_CHU_Q10,
} from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

export interface ChungCuPC21XayDungTheoNgay {
  maKhoan: 'Q10:PHO_CHU_21';
  ngayDanSu: string;
  phamVi: 'PC21_GROUPED_HAN_SOURCE_NOT_Q10_ANNOTATED_JI';
  trangVietQ10: 836;
  trangHanQ10: readonly ['75b', '76a'];
  haiNguonNhom: readonly ['Q11:SECTION_44', 'Q11:SECTION_45'];
  cauNguonNhomHan: '修造動土豎柱上梁';
  ketQuaNhomNguon: 'CHUA_KHOA_CONJUNCTION_DISJUNCTION_HAN';
  danhSach14TenViecHan: readonly string[];
  /** 14 original Q10 words name 13 distinct Q11 sections because
   * 開渠 and 穿井 are two subactivities of SAME Q11 §56 heading.
   */
  anhXa14TenSang13MucQ11: readonly {
    chuHanQ10: string;
    maMucNguonQ11: string;
    soViecConTrongMucQ11: 1 | 2;
  }[];
  soMucDichQ11KhacNhau: 13;
  nguon15MucQ11: readonly {
    maMucNguon: string;
    tenHan: string;
    trangViet: 854 | 855 | 856 | 858 | 859 | 860;
    trangHanMoDau: '17b' | '18a' | '18b' | '19a' | '19b' | '21b' | '22a' | '22b' | '23a';
    soNghiGoc: number;
    soKyGoc: number;
    soKyDocDuoc: number;
    coMenhDeThoVuongSauKhongKhoa: boolean;
    daKhoaVanBanHaiChungBan: true;
  }[];
  tienDeCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
  ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY';
  duocPhepBoChuKy: false;
  duocKetLuanNgay: false;
}
const Q10_HAN =
  '凡吉凶相抵不註忌修造動土豎柱上梁亦不註忌修宫室繕城郭築隄防修倉庫鼓鑄苫葢修置産室開渠穿井安碓磑補垣塞穴修飾垣牆平治道塗破屋壊垣如遇徳猶忌之日則仍註忌';
const MUC = [
  { no: 41, title: '修宮室', display: '修宮室', han: '17b', viet: 854, yi: 6, ji: 18 },
  { no: 42, title: '繕城郭', display: '繕城郭', han: '17b', viet: 855, yi: 12, ji: 17 },
  { no: 43, title: '築隄防', display: '築隄防', han: '18a', viet: 855, yi: 2, ji: 15 },
  {
    no: 44,
    title: '興造動土(修造同/)',
    display: '興造動土',
    han: '18a',
    viet: 855,
    yi: 11,
    ji: 18,
  },
  { no: 45, title: '豎柱上梁', display: '豎柱上梁', han: '18b', viet: 855, yi: 11, ji: 14 },
  { no: 46, title: '修倉庫', display: '修倉庫', han: '19a', viet: 856, yi: 9, ji: 24 },
  { no: 47, title: '鼓鑄', display: '鼓鑄', han: '19b', viet: 856, yi: 0, ji: 10 },
  { no: 48, title: '苫蓋', display: '苫蓋', han: '19b', viet: 856, yi: 0, ji: 2 },
  { no: 55, title: '修置産室', display: '修置産室', han: '21b', viet: 858, yi: 1, ji: 21 },
  { no: 56, title: '開渠穿井', display: '開渠穿井', han: '21b', viet: 858, yi: 1, ji: 14 },
  { no: 57, title: '安碓磑', display: '安碓磑', han: '22a', viet: 859, yi: 2, ji: 11 },
  { no: 58, title: '補垣塞穴', display: '補垣塞穴', han: '22a', viet: 859, yi: 2, ji: 12 },
  { no: 60, title: '修飾垣墻', display: '修飾垣墻', han: '22b', viet: 859, yi: 1, ji: 11 },
  { no: 61, title: '平治道塗', display: '平治道塗', han: '23a', viet: 859, yi: 1, ji: 5 },
  { no: 62, title: '破屋壊垣', display: '破屋壊垣', han: '23a', viet: 860, yi: 1, ji: 10 },
] as const;
const TARGETS = [
  { name: '修宫室', so: 41 },
  { name: '繕城郭', so: 42 },
  { name: '築隄防', so: 43 },
  { name: '修倉庫', so: 46 },
  { name: '鼓鑄', so: 47 },
  { name: '苫葢', so: 48 },
  { name: '修置産室', so: 55 },
  { name: '開渠', so: 56 },
  { name: '穿井', so: 56 },
  { name: '安碓磑', so: 57 },
  { name: '補垣塞穴', so: 58 },
  { name: '修飾垣牆', so: 60 },
  { name: '平治道塗', so: 61 },
  { name: '破屋壊垣', so: 62 },
] as const;

function chungNhanKhoanPC21(): void {
  const q10 = DIEU_LE_PHO_CHU_Q10[20];
  const source = MUC_NGUON_PHO_CHU_Q10[20];
  const raw = LIEN_THONG_DUNG_SU_Q10.filter((x) => x.maDieuLe === 'Q10:PHO_CHU_21');
  if (
    q10?.so !== 21 ||
    q10.ma !== 'Q10:PHO_CHU_21' ||
    q10.trangViet !== 836 ||
    q10.trangHan.join(',') !== '75b,76a' ||
    q10.nguyenVanHan !== Q10_HAN ||
    source?.ma !== q10.ma ||
    source.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    source.thamChieu.length !== 2 ||
    !source.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.quyen === 10 &&
        r.tap === 1 &&
        r.trang === 836 &&
        r.daXacMinh,
    ) ||
    !source.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-75b') &&
        r.ghiChu?.includes('WYG_010-76a') &&
        r.daXacMinh,
    ) ||
    raw.length !== 1 ||
    raw[0]?.nguonDungSuHan !== '修造動土豎柱上梁' ||
    raw[0].dichDungSuHan.join(',') !== TARGETS.map((t) => t.name).join(',') ||
    raw[0].dieuKien !== 'KHONG_CHU_KY_DO_CAN_BANG' ||
    raw[0].choPhepRuntime !== false ||
    TARGETS.filter((t) => t.so === 56).length !== 2 ||
    new Set(TARGETS.map((t) => t.so)).size !== 13 ||
    MUC.length !== 15
  )
    throw new Error('Q10 PC21: bị giả nhóm Hán, 14 tên, 13 mục Q11 hoặc trang Việt/Hán');
  let offset = Q10_HAN.indexOf('亦不註忌');
  for (const t of TARGETS) {
    const p = Q10_HAN.indexOf(t.name, offset);
    if (p < offset) throw new Error('Q10 PC21: tráo thứ tự 14 việc nguồn trong Hán');
    offset = p + t.name.length;
  }
}
/** Q10 PC21 lists a two-member SOURCE group and 14 lexical targets.
 * Their AND/OR and the Q10 balance/德-holds-Ji exceptions have no oracle;
 * do not turn them into 14 independent rule engines or 15 Ji removals.
 */
export function doiChieuPC21XayDungNguonTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuPC21XayDungTheoNgay> {
  chungNhanKhoanPC21();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  )
    throw new Error('Q10 PC21: chỉ đọc một kernel nguồn chưa có phô chú');
  const rows: ChungCuPC21XayDungTheoNgay['nguon15MucQ11'][number][] = [];
  for (const m of MUC) {
    const id = 'Q11:SECTION_' + m.no;
    const original = layNguyenVanHanMucQ11(id);
    const day = b.q11.theoMuc[m.no - 1];
    const cert = day?.chungNhanTronMenhDeNguon;
    if (
      original?.tieuDeHan !== m.title ||
      original.trangHanMoDau !== m.han ||
      day?.maMucNguon !== id ||
      day.tenHan !== m.display ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== m.display ||
      cert.trangViet !== m.viet ||
      cert.trangHanMoDau !== m.han ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.soMenhDeKyGoc !== m.ji ||
      cert.duocKetLuanNgay !== false ||
      (m.ji > 0 && !original.kyHan.startsWith('忌')) ||
      (m.yi > 0 && !original.nenHan?.startsWith('宜')) ||
      (m.yi === 0 && original.nenHan !== null) ||
      (m.no === 56 &&
        (day.menhDeCoPhamVi.length !== 2 ||
          !day.menhDeCoPhamVi.some(
            (x) =>
              x.chuHanNguon === '壬日止忌開渠' &&
              x.tenViecConHan === '開渠' &&
              x.phiaVanBanHan === 'JI' &&
              x.dauHieuPhamVi === '止忌' &&
              x.dieuKien.loai === 'CAN_NGAY' &&
              x.duocKetLuanNgay === false,
          ) ||
          !day.menhDeCoPhamVi.some(
            (x) =>
              x.chuHanNguon === '卯日止忌穿井' &&
              x.tenViecConHan === '穿井' &&
              x.phiaVanBanHan === 'JI' &&
              x.dauHieuPhamVi === '止忌' &&
              x.dieuKien.loai === 'CHI_NGAY' &&
              x.duocKetLuanNgay === false,
          ))) ||
      (m.no === 58 &&
        (day.menhDeCoPhamVi.length !== 1 ||
          !day.menhDeCoPhamVi.some(
            (x) =>
              x.chuHanNguon === '止忌補垣' &&
              x.tenViecConHan === '補垣' &&
              x.phiaVanBanHan === 'JI' &&
              x.dauHieuPhamVi === '止忌' &&
              x.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
          ))) ||
      (m.no !== 45 &&
        m.no !== 47 &&
        m.no !== 48 &&
        (cert.cacMenhDeKy.at(-1)?.chuHan !== '土王用事後' ||
          cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'))
    )
      throw new Error('Q10 PC21: mất chứng nguồn Q11 xây dựng hoặc phạm vi việc con');
    for (const [originalText, parts] of [
      [original.nenHan, cert.cacMenhDeNen.map((x) => x.chuHan)],
      [original.kyHan, cert.cacMenhDeKy.map((x) => x.chuHan)],
    ] as const) {
      if (!originalText) {
        if (parts.length) throw new Error('Q10 PC21: giả Nghi nguyên bản của mục không Nghi');
        continue;
      }
      let cursor = 1;
      for (const part of parts) {
        const idx = originalText.indexOf(part, cursor);
        if (idx < 0) throw new Error('Q10 PC21: tráo token Nghi/Kị hoặc biến câu theo mục');
        cursor = idx + part.length;
      }
    }
    rows.push({
      maMucNguon: id,
      tenHan: m.display,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      soKyDocDuoc: cert.cacMenhDeKy.filter((r) => r.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      coMenhDeThoVuongSauKhongKhoa: cert.cacMenhDeKy.some(
        (r) => r.chuHan === '土王用事後' && r.ketQuaDieuKien === 'CHUA_DU_CHUNG_CU',
      ),
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    maKhoan: 'Q10:PHO_CHU_21',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'PC21_GROUPED_HAN_SOURCE_NOT_Q10_ANNOTATED_JI',
    trangVietQ10: 836,
    trangHanQ10: ['75b', '76a'],
    haiNguonNhom: ['Q11:SECTION_44', 'Q11:SECTION_45'],
    cauNguonNhomHan: '修造動土豎柱上梁',
    ketQuaNhomNguon: 'CHUA_KHOA_CONJUNCTION_DISJUNCTION_HAN',
    danhSach14TenViecHan: TARGETS.map((t) => t.name),
    anhXa14TenSang13MucQ11: TARGETS.map((t) => ({
      chuHanQ10: t.name,
      maMucNguonQ11: 'Q11:SECTION_' + t.so,
      soViecConTrongMucQ11: t.so === 56 ? 2 : 1,
    })),
    soMucDichQ11KhacNhau: 13,
    nguon15MucQ11: rows,
    tienDeCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
    ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
    duocPhepBoChuKy: false,
    duocKetLuanNgay: false,
  };
}
