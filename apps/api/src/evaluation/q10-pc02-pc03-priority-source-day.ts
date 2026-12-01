import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { UU_TIEN_CHU_NEN_Q10 } from './q10-annotation-priority-proof';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

type KetQuaNguon = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
export interface ChungCuPC02PC03UuTienNghi {
  phamVi: 'Q10_PC02_PC03_SOURCE_ONLY_BOTH_ANNOTATED_YI_UNPROVEN';
  ngayDanSu: string;
  haiUuTien: readonly [
    {
      maKhoan: 'Q10:PHO_CHU_02';
      trangVietQ10: 835;
      trangHanQ10: '73b';
      maGiu: 'Q11:SECTION_12';
      maDuocLuoc: 'Q11:SECTION_13';
      vanBanQ10: '凡宜宣政事布政事之日止註宜宣政事';
      coDuHaiNghiSauCan: 'CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN';
      duocPhepBoChuNen: false;
    },
    {
      maKhoan: 'Q10:PHO_CHU_03';
      trangVietQ10: 835;
      trangHanQ10: '73b';
      maGiu: 'Q11:SECTION_40';
      maDuocLuoc: 'Q11:SECTION_41';
      vanBanQ10: '凡宜營建宫室修宫室之日止註宜營建宫室';
      coDuHaiNghiSauCan: 'CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN';
      duocPhepBoChuNen: false;
    },
  ];
  bonMucNguonQ11: readonly {
    maMucNguon: 'Q11:SECTION_12' | 'Q11:SECTION_13' | 'Q11:SECTION_40' | 'Q11:SECTION_41';
    tenHan: string;
    trangViet: 847 | 854;
    trangHanMoDau: '9a' | '9b' | '17a' | '17b';
    soNghiGoc: 9 | 1 | 6;
    soKyGoc: 11 | 10 | 18;
    nghiNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    kyNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    duocKetLuanNgay: false;
  }[];
  duocKetLuanNgay: false;
}

const PAIRS = [
  { so: 2, han: '凡宜宣政事布政事之日止註宜宣政事', giữ: 'Q11:SECTION_12', lược: 'Q11:SECTION_13' },
  {
    so: 3,
    han: '凡宜營建宫室修宫室之日止註宜營建宫室',
    giữ: 'Q11:SECTION_40',
    lược: 'Q11:SECTION_41',
  },
] as const;
const MUC = [
  { so: 12, ten: '宣政事', han: '9a', viet: 847, yi: 9, ji: 11 },
  { so: 13, ten: '布政事', han: '9b', viet: 847, yi: 1, ji: 10 },
  { so: 40, ten: '營建宮室', han: '17a', viet: 854, yi: 6, ji: 18 },
  { so: 41, ten: '修宮室', han: '17b', viet: 854, yi: 6, ji: 18 },
] as const;
function chungThucPC02PC03(): void {
  if (UU_TIEN_CHU_NEN_Q10.length !== 2) {
    throw new Error('Q10 PC02/03: thiếu/nhân đôi hai hướng gộp Nghi');
  }
  for (const [i, p] of PAIRS.entries()) {
    const clause = DIEU_LE_PHO_CHU_Q10[p.so - 1];
    const ledger = MUC_NGUON_PHO_CHU_Q10[p.so - 1];
    const graph = UU_TIEN_CHU_NEN_Q10[i];
    if (
      clause?.so !== p.so ||
      clause.ma !== 'Q10:PHO_CHU_0' + p.so ||
      clause.trangViet !== 835 ||
      clause.trangHan.length !== 1 ||
      clause.trangHan[0] !== '73b' ||
      clause.nguyenVanHan !== p.han ||
      ledger?.ma !== clause.ma ||
      ledger.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
      ledger.thamChieu.length !== 2 ||
      !ledger.thamChieu.some(
        (r) =>
          r.loaiNguon === LoaiNguon.BAN_VIET &&
          r.tap === 1 &&
          r.quyen === 10 &&
          r.trang === 835 &&
          r.daXacMinh,
      ) ||
      !ledger.thamChieu.some(
        (r) =>
          r.loaiNguon === LoaiNguon.HAN_BAN &&
          r.quyen === 10 &&
          r.daXacMinh &&
          r.ghiChu?.includes('WYG_010-73b'),
      ) ||
      graph?.maKhoan !== clause.ma ||
      graph.maDuocGiu !== p.giữ ||
      graph.maBiLuoc !== p.lược
    ) {
      throw new Error('Q10 PC02/03: hướng ưu tiên Nghi hoặc nguyên văn Hán/Việt bị giả');
    }
  }
}
/** Q10 PC02/03 do NOT suppress annotated Yi until both actual post-Q10
 * Yi have been independently certified. Original Yi is not annotated Yi.
 */
export function doiChieuPC02PC03UuTienNghiTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC02PC03UuTienNghi> {
  chungThucPC02PC03();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC02/03: chỉ nhận bundle nguồn Q10/Q11 chưa phô chú');
  }
  const rows: ChungCuPC02PC03UuTienNghi['bonMucNguonQ11'][number][] = [];
  for (const m of MUC) {
    const id = 'Q11:SECTION_' + m.so;
    const source = layNguyenVanHanMucQ11(id);
    const row = b.q11.theoMuc[m.so - 1];
    const cert = row?.chungNhanTronMenhDeNguon;
    if (
      source?.tieuDeHan !== m.ten ||
      source.trangHanMoDau !== m.han ||
      row?.maMucNguon !== id ||
      row.tenHan !== m.ten ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== m.ten ||
      cert.trangHanMoDau !== m.han ||
      cert.trangViet !== m.viet ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.soMenhDeKyGoc !== m.ji ||
      cert.duocKetLuanNgay !== false ||
      (m.so === 12 &&
        !cert.cacMenhDeNen.some(
          (x) =>
            x.chuHan === '又天恩與驛馬天馬建日併者' &&
            x.loai === 'CHUA_KHOA' &&
            // Q5 fixed 天恩 can now disprove this JOINED Yi on an absent day;
            // even a present 天恩 still cannot authorize a positive joined Yi.
            x.ketQuaDieuKien !== 'KHOP_DIEU_KIEN',
        )) ||
      (m.so === 13 && cert.cacMenhDeNen[0]?.chuHan !== '天恩') ||
      ([40, 41].includes(m.so) &&
        (cert.cacMenhDeKy.at(-1)?.chuHan !== '土王用事後' ||
          cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU'))
    ) {
      throw new Error('Q10 PC02/03: mất chứng nguồn Q11 §12/13/40/41 hoặc giả phép cân');
    }
    for (const [original, words] of [
      [source.nenHan!, cert.cacMenhDeNen.map((x) => x.chuHan)],
      [source.kyHan, cert.cacMenhDeKy.map((x) => x.chuHan)],
    ] as const) {
      let cursor = 1;
      for (const w of words) {
        const found = original.indexOf(w, cursor);
        if (found < 0) throw new Error('Q10 PC02/03: tráo token Hán Nghi/Kị gốc');
        cursor = found + w.length;
      }
    }
    rows.push({
      maMucNguon: id as ChungCuPC02PC03UuTienNghi['bonMucNguonQ11'][number]['maMucNguon'],
      tenHan: m.ten,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      nghiNguon: cert.cacMenhDeNen.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      kyNguon: cert.cacMenhDeKy.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      duocKetLuanNgay: false,
    });
  }
  return {
    phamVi: 'Q10_PC02_PC03_SOURCE_ONLY_BOTH_ANNOTATED_YI_UNPROVEN',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    haiUuTien: [
      {
        maKhoan: 'Q10:PHO_CHU_02',
        trangVietQ10: 835,
        trangHanQ10: '73b',
        maGiu: 'Q11:SECTION_12',
        maDuocLuoc: 'Q11:SECTION_13',
        vanBanQ10: '凡宜宣政事布政事之日止註宜宣政事',
        coDuHaiNghiSauCan: 'CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN',
        duocPhepBoChuNen: false,
      },
      {
        maKhoan: 'Q10:PHO_CHU_03',
        trangVietQ10: 835,
        trangHanQ10: '73b',
        maGiu: 'Q11:SECTION_40',
        maDuocLuoc: 'Q11:SECTION_41',
        vanBanQ10: '凡宜營建宫室修宫室之日止註宜營建宫室',
        coDuHaiNghiSauCan: 'CHUA_CO_ORACLE_Q10_CHU_NEN_SAU_CAN',
        duocPhepBoChuNen: false,
      },
    ],
    bonMucNguonQ11: rows,
    duocKetLuanNgay: false,
  };
}
