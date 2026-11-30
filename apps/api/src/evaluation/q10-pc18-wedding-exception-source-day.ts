import { DiaChi } from '../calendar/domain/earthly-branch';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_THONG_MUC_NGUON_Q10 } from './q10-annotation-unified-shadow';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQuaNguon = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
export interface ChungCuPC18NgoaiLeCuoiHoiTheoNgay {
  maKhoan: 'Q10:PHO_CHU_18';
  ngayDanSu: string;
  phamVi: 'NGUON_PC18_HON_SU_KHONG_SUY_KY_NGUYEN_TO_THANH_PHO_CHU';
  trangVietQ10: 836;
  trangHanQ10: readonly ['75a', '75b'];
  /** Hán original says when wedding Ji is omitted by balanced good/bad,
   * omitted Ji passes to SIX targets; not the reverse PC17 source graph. */
  maNguon: 'Q11:SECTION_27';
  sauDichKhongKy: readonly [
    'Q11:SECTION_18',
    'Q11:SECTION_25',
    'Q11:SECTION_26',
    'Q11:SECTION_28',
    'Q11:SECTION_29',
    'Q11:SECTION_31',
  ];
  phepNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY';
  ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY';
  ngoaiLeBatTuong: 'CHUA_CO_ORACLE_KY_DA_DUOC_PHEP_LUOC_Q10';
  /** Hán: 亥日厭對八專四忌四窮. Keep FIVE distinct Ji operands.
   * Their original Q11 results are not Q10 post-balance Ji results.
   */
  nguonNamKyDacBiet: readonly {
    chuHan: '亥日' | '厭對' | '八專' | '四忌' | '四窮';
    ketQuaNguon: KetQuaNguon;
  }[];
  q11CacMuc: readonly {
    maMucNguon: string;
    tenHan: string;
    trangViet: 848 | 850 | 851 | 852;
    trangHanMoDau: '11a' | '13a' | '13b' | '14a' | '14b' | '15a';
    soNghiGoc: number;
    soKyGoc: number;
    soKyDocDuoc: number;
    daKhoaVanBanHaiChungBan: true;
  }[];
  nhiemVuNguonKhongPhaiPhepChonNgay: true;
  duocPhepBoChuKy: false;
  duocKetLuanNgay: false;
}
const HAN_PC18 =
  '凡吉凶相抵不註忌嫁娶亦不註忌冠帶結婚姻納采問名進人口般移安牀如遇徳猶忌之日則仍註忌遇不將而不註忌嫁娶者亦仍註忌遇亥日厭對八專四忌四窮而仍註忌嫁娶者止註所忌之事其不忌者仍不註忌';
const SOURCES = [
  { so: 18, ten: '冠帶', title: '冠帶', viet: 848, han: '11a', yi: 1, ji: 13 },
  { so: 25, ten: '結婚姻', title: '結婚姻', viet: 850, han: '13a', yi: 14, ji: 20 },
  { so: 26, ten: '納采問名', title: '納采問名', viet: 851, han: '13b', yi: 12, ji: 20 },
  { so: 27, ten: '嫁娶', title: '嫁娶', viet: 851, han: '14a', yi: 10, ji: 20 },
  { so: 28, ten: '進人口', title: '進人口', viet: 851, han: '14a', yi: 7, ji: 17 },
  { so: 29, ten: '般移', title: '般移(移徙同/)', viet: 852, han: '14b', yi: 14, ji: 15 },
  { so: 31, ten: '安牀', title: '安牀', viet: 852, han: '15a', yi: 1, ji: 14 },
] as const;
const FIVE_SPECIAL = ['亥日', '厭對', '八專', '四忌', '四窮'] as const;

function chungThucPC18(): void {
  const q10 = DIEU_LE_PHO_CHU_Q10[17];
  const reg = MUC_NGUON_PHO_CHU_Q10[17];
  if (
    q10?.so !== 18 ||
    q10.ma !== 'Q10:PHO_CHU_18' ||
    q10.trangViet !== 836 ||
    q10.trangHan.join(',') !== '75a,75b' ||
    q10.nguyenVanHan !== HAN_PC18 ||
    reg?.ma !== q10.ma ||
    reg.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    reg.thamChieu.length !== 2 ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.quyen === 10 &&
        r.tap === 1 &&
        r.trang === 836 &&
        r.daXacMinh,
    ) ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-75a') &&
        r.ghiChu?.includes('WYG_010-75b') &&
        r.daXacMinh,
    ) ||
    !HAN_PC18.includes('吉凶相抵不註忌嫁娶') ||
    !HAN_PC18.includes('如遇徳猶忌之日則仍註忌') ||
    !HAN_PC18.includes('遇不將而不註忌嫁娶者亦仍註忌') ||
    !HAN_PC18.includes('遇亥日厭對八專四忌四窮而仍註忌嫁娶者止註所忌之事其不忌者仍不註忌') ||
    LIEN_THONG_MUC_NGUON_Q10.map((r) => r.maKhoan).join(',') !== 'Q10:PHO_CHU_17,Q10:PHO_CHU_20'
  ) {
    throw new Error('Q10 PC18: giả nguyên văn Hán/Việt hoặc coi PC18 là PC17 đảo chiều');
  }
}

/** Preserve the six target headings, the FIVE special wedding Ji operands,
 * and all three Q10 exceptions without granting ANY real date annotation.
 */
export function doiChieuPC18NgoaiLeCuoiHoiTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC18NgoaiLeCuoiHoiTheoNgay> {
  chungThucPC18();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC18: chỉ dùng kernel nguyên bản một lượt ngày, chưa chú Nghi/Kị');
  }
  const rows: ChungCuPC18NgoaiLeCuoiHoiTheoNgay['q11CacMuc'][number][] = [];
  for (const m of SOURCES) {
    const id = 'Q11:SECTION_' + m.so;
    const raw = layNguyenVanHanMucQ11(id);
    const day = b.q11.theoMuc[m.so - 1];
    const cert = day?.chungNhanTronMenhDeNguon;
    if (
      raw?.tieuDeHan !== m.title ||
      raw.trangHanMoDau !== m.han ||
      day?.maMucNguon !== id ||
      day.tenHan !== m.ten ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== m.ten ||
      cert.trangViet !== m.viet ||
      cert.trangHanMoDau !== m.han ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.soMenhDeKyGoc !== m.ji ||
      cert.duocKetLuanNgay !== false ||
      !raw.nenHan?.startsWith('宜') ||
      !raw.kyHan?.startsWith('忌')
    ) {
      throw new Error('Q10 PC18: thiếu/giả Q11 §18/25/26/27/28/29/31 nguyên thư');
    }
    for (const [text, parts] of [
      [raw.nenHan, cert.cacMenhDeNen.map((r) => r.chuHan)],
      [raw.kyHan, cert.cacMenhDeKy.map((r) => r.chuHan)],
    ] as const) {
      let offset = 1;
      for (const name of parts) {
        const pos = text.indexOf(name, offset);
        if (pos < 0) throw new Error('Q10 PC18: tráo token Nghi/Kị Hán giữa bảy mục');
        offset = pos + name.length;
      }
    }
    rows.push({
      maMucNguon: id,
      tenHan: m.ten,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      soKyDocDuoc: cert.cacMenhDeKy.filter((r) => r.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      daKhoaVanBanHaiChungBan: true,
    });
  }
  const wedding = b.q11.theoMuc[26]?.chungNhanTronMenhDeNguon;
  const special = wedding?.cacMenhDeKy.filter((r) => FIVE_SPECIAL.some((x) => x === r.chuHan));
  const batTuong = wedding?.cacMenhDeNen.find((r) => r.chuHan === '不將');
  if (
    wedding?.cacMenhDeNen.at(-1)?.chuHan !== '不將' ||
    !batTuong ||
    !special ||
    special.length !== 5 ||
    special.map((x) => x.chuHan).join(',') !== '厭對,四忌,四窮,八專,亥日' ||
    wedding.cacMenhDeKy.at(-1)?.chuHan !== '亥日' ||
    wedding.cacMenhDeKy.at(-1)?.loai !== 'CHI_NGAY' ||
    wedding.cacMenhDeKy.at(-1)?.ketQuaDieuKien !==
      (b.q10.ngay.chiNgay === DiaChi.HOI ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN')
  ) {
    throw new Error('Q10 PC18: giả 不將/亥日/厭對/八專/四忌/四窮 nguồn Q11 §27');
  }
  return {
    maKhoan: 'Q10:PHO_CHU_18',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'NGUON_PC18_HON_SU_KHONG_SUY_KY_NGUYEN_TO_THANH_PHO_CHU',
    trangVietQ10: 836,
    trangHanQ10: ['75a', '75b'],
    maNguon: 'Q11:SECTION_27',
    sauDichKhongKy: [
      'Q11:SECTION_18',
      'Q11:SECTION_25',
      'Q11:SECTION_26',
      'Q11:SECTION_28',
      'Q11:SECTION_29',
      'Q11:SECTION_31',
    ],
    phepNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
    ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
    ngoaiLeBatTuong: 'CHUA_CO_ORACLE_KY_DA_DUOC_PHEP_LUOC_Q10',
    nguonNamKyDacBiet: FIVE_SPECIAL.map((name) => ({
      chuHan: name,
      ketQuaNguon: special.find((r) => r.chuHan === name)!.ketQuaDieuKien,
    })),
    q11CacMuc: rows,
    nhiemVuNguonKhongPhaiPhepChonNgay: true,
    duocPhepBoChuKy: false,
    duocKetLuanNgay: false,
  };
}
