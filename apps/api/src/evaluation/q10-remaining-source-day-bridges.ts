import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import {
  lapChungCuSauDangNguonQ10,
  doiChieuLoaiTruKienPhaSauDangQ10,
  type ChungCuLoaiTruSauDangKienPhaQ10,
  type ChungCuSauDangCanBangGocQ10,
} from './q10-six-grade-original-balance-source';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { DINH_NGHIA_TU_KY, DINH_NGHIA_TU_CUNG } from '../factors/q5-wedding-blocker-definitions';
import {
  doiChieuUngVienNguonPC29PC31TheoNgay,
  UngVienNgayPC29PC31,
} from './q10-pc29-pc31-source-candidates';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';
import {
  kiemTraNguonQ11TheoNgayTruocPC01,
  type TrangThaiNguonNgayPC01,
} from './q10-pc01-day-source-readiness';

type SourceResult = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
export interface ChungCuSauKhoanQ10ConLai {
  phamVi: 'SIX_Q10_SOURCE_CLAUSES_ONLY_NOT_SIX_FINAL_DATE_ORACLES';
  ngayDanSu: string;
  pc01: {
    maKhoan: 'Q10:PHO_CHU_01';
    trangHanQ10: '73b';
    trangVietQ10: 835;
    soMucQ11Nguon: 73;
    /** This 73 means all 73 ORIGINAL Q11 source texts, NOT 73 daily proofs. */
    soMucQ11ChungNhan: 73;
    trangThaiNguonTheoNgay: Readonly<TrangThaiNguonNgayPC01>;
    /** Independent Q10 six-grade original authorial precondition/result
     * lexicon, NEVER an actual grade for this source-day or source Q11 use.
     */
    sauDangLoiDanNguon: Readonly<ChungCuSauDangCanBangGocQ10>;
    /** Day-scoped proof of explicit Q10 建/破 exclusion only; all
     * other officer types and Jie remain UNKNOWN due 等日/專忌.
     */
    loaiTruSauDangKienPha: Readonly<ChungCuLoaiTruSauDangKienPhaQ10>;
    thuTu: readonly [
      'TRA_DUNG_SU_NEN_KY_GOC_Q11',
      'CAN_CAT_HUNG_THEO_VIEC_Q10',
      'QUYET_DINH_CHU_NEN_KY_SAU_CAN',
    ];
    daKhoaPhepCanCuoi: false;
  };
  pc23: {
    maKhoan: 'Q10:PHO_CHU_23';
    trangHanQ10: '76a';
    trangVietLienKeKhongPhaiNguonPC23: 837;
    banViet: 'BI_LUOC_KHOAN';
    saiKhacId: 'Q10_PHO_CHU_PC23_VIET_OMISSION';
    haiNguonNhom: readonly ['Q11:SECTION_51', 'Q11:SECTION_52'];
    nguonHan: '開市立劵交易';
    maDich: 'Q11:SECTION_54';
    ketQuaNhomNguon: 'CHUA_KHOA_AND_OR_Q10_PC23';
    ngoaiLeChuyenKy: 'CHUA_CO_ORACLE_CHUYEN_KY';
    duocPhepBoChuKy: false;
  };
  pc28: {
    maKhoan: 'Q10:PHO_CHU_28';
    trangHanQ10: '76b';
    trangVietQ10: 837;
    maKyNguon: 'Q11:SECTION_72';
    haiDichKhongNen: readonly ['Q11:SECTION_71', 'Q11:SECTION_73'];
    kyHan: readonly ['四忌', '四窮'];
    nghiHan: readonly ['鳴吠', '鳴吠對'];
    /** Fixed branch across ALL four ORIGINAL Q5 seasons: 四忌 is ALWAYS
     * 子 (Tý) and 四窮 is ALWAYS 亥 (Hợi). Outside BOTH day branches,
     * neither original §72 source Ji factor can exist, including a Jie day
     * when its exact SEASON is not stable. Necessary-negative ONLY.
     */
    ketQuaChiCanThietKyAnTang: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    /** Actual source conditions on the canonical Q11 §72 KỊ row (not an
     * independently re-run day evaluator, and NOT the Q10 annotated Ji).
     */
    haiKyNguonQ11Muc72: readonly [
      Readonly<{ chuHan: '四忌'; ketQua: SourceResult }>,
      Readonly<{ chuHan: '四窮'; ketQua: SourceResult }>,
    ];
    /** Without either 四忌 or 四窮, the PC28 Ki-side trigger cannot
     * match under ANY possible and/or reading of the original clause.
     * Otherwise still UNKNOWN; no positive Ji or postbalance ruling.
     */
    ketQuaCanThietKyAnTang: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    /** §71 has TWO distinct original Q5 MingFei Yi subfactors; §73 only
     * MingFeiDoi. Re-use and cross-check their same canonical day proof.
     */
    haiNghiNguonQ11Muc71: readonly [
      Readonly<{ chuHan: '鳴吠'; ketQua: SourceResult }>,
      Readonly<{ chuHan: '鳴吠對'; ketQua: SourceResult }>,
    ];
    nghiNguonQ11Muc73: Readonly<{ chuHan: '鳴吠對'; ketQua: SourceResult }>;
    /** Both fixed Q5 source Yi absent ⇒ source PC28 phrase 如遇… cannot
     * apply. If either exists/UNKNOWN, keep UNKNOWN, never cancel Yi.
     */
    ketQuaCanThietNghiPhaThoCaiTang: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    nguPhapToHop: 'CHUA_CO_ORACLE_NGU_PHAP_TO_HOP_PC28';
    kyAnTangSauCan: 'CHUA_CO_ORACLE_KY_DA_PHEP_CHU_Q10';
    duocPhepBoChuNen: false;
    duocPhepGhiKy: false;
  };
  pc29: {
    maKhoan: 'Q10:PHO_CHU_29';
    trangHanQ10: '76b';
    trangVietQ10: 837;
    nguonTuBai: readonly ['天吏', '大時'];
    ngoaiLeVanTuBai: readonly ['四廢', '嵗薄', '逐陣'];
    ketQuaTuBai: 'CHUA_CO_ORACLE_CAC_LOAI_TU_BAI';
    duocPhepThayPhanLoaiKy: false;
  };
  pc30: {
    maKhoan: 'Q10:PHO_CHU_30';
    trangHanQ10: '77a';
    trangVietQ10: 837;
    nguonNgay: readonly ['嵗薄', '逐陣'];
    kyHanGioiHan: '月厭';
    /** Hán Q10 WYG_010-48b independently also says 皆從月厭所忌,
     * immediately followed by two original 德願 exceptions. It does
     * NOT rewrite the Vietnamese Nguyệt kiến printed at p837.
     */
    nguonHanQ10NoiBo: 'Q10:WYG_010-48b';
    cauKyHanQ10NoiBo: '皆從月厭所忌';
    cauHaiNgayDucNguyen: '四月丙午六月戊午亦不從德願所宜';
    kyVietGioiHan: 'Nguyệt kiến';
    saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM';
    tinhTrangDanhXungKy: 'VIET_NGUYET_KIEN_KHAC_HAN_NGUYET_YEM_CHUA_PHAN_XU';
    phepXoaKy: 'CHUA_CO_ORACLE_NGU_CAN_NGUYET_YEM_VA_CAC_KY';
    duocPhepBoChuKy: false;
  };
  pc31: {
    maKhoan: 'Q10:PHO_CHU_31';
    trangHanQ10: '77a';
    trangVietQ10: 837;
    nguyenVanKhongBatDauBangPhan: true;
    tamThangCanChi: readonly [
      '二月甲戌',
      '四月丙申',
      '六月甲子',
      '七月戊申',
      '八月庚辰',
      '九月辛夘',
      '十月甲子',
      '十二月甲子',
    ];
    chuHanCuoi: '徳合與赦願所㑹之辰諸事不忌';
    tinhTrang: 'CHUA_CO_ORACLE_THANG_AM_VA_DUC_HOP_XA_NGUYEN';
    duocPhepTuyenBoMoiViecKhongKy: false;
  };
  q11LienQuan: readonly {
    maMucNguon: string;
    tenHan: string;
    trangViet: 857 | 858 | 862;
    trangHanMoDau: '20a' | '20b' | '21a' | '25a' | '25b' | '26a';
    soNghiGoc: number;
    soKyGoc: number;
    nghiNguon: readonly Readonly<{ chuHan: string; ketQua: SourceResult }>[];
    kyNguon: readonly Readonly<{ chuHan: string; ketQua: SourceResult }>[];
    soKyDocDuoc: number;
    daKhoaVanBanHaiChungBan: true;
  }[];
  /** PC29–31: source-day candidates from the same Q10 date; NOT annotation. */
  ungVienPC29PC31: Readonly<UngVienNgayPC29PC31>;
  duocKetLuanNgay: false;
}

const CLAUSES = [
  {
    so: 1,
    han: '凡鋪註萬年書通書先依用事次第察其所宜忌之日於某日下註宜某事某日下註忌某事次按宜忌較量其吉凶之輕重以定去取',
    page: '73b',
  },
  {
    so: 23,
    han: '凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌',
    page: '76a',
  },
  { so: 28, han: '凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢', page: '76b' },
  { so: 29, han: '凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論', page: '76b' },
  { so: 30, han: '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日', page: '77a' },
  {
    so: 31,
    han: '二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌',
    page: '77a',
  },
] as const;
const MONTHS = [
  '二月甲戌',
  '四月丙申',
  '六月甲子',
  '七月戊申',
  '八月庚辰',
  '九月辛夘',
  '十月甲子',
  '十二月甲子',
] as const;
const SIX_Q11 = [
  { so: 51, han: '20a', ten: '開市', viet: 857, yi: 6, ji: 19 },
  { so: 52, han: '20b', ten: '立劵交易', viet: 857, yi: 7, ji: 19 },
  { so: 54, han: '21a', ten: '開倉庫出貨財', viet: 858, yi: 5, ji: 23 },
  { so: 71, han: '25a', ten: '破土', viet: 862, yi: 2, ji: 18 },
  { so: 72, han: '25b', ten: '安葬', viet: 862, yi: 8, ji: 16 },
  { so: 73, han: '26a', ten: '啓攢', viet: 862, yi: 1, ji: 14 },
] as const;

function chungThucSauKhoanQ10(): void {
  if (
    DIEU_LE_PHO_CHU_Q10.length !== 31 ||
    MUC_NGUON_PHO_CHU_Q10.length !== 31 ||
    CLAUSES[5].han.startsWith('凡') ||
    MONTHS.join('') !== CLAUSES[5].han.slice(0, -'徳合與赦願所㑹之辰諸事不忌'.length)
  )
    throw new Error('Q10 PC01/23/28–31: sai 31 khoản hoặc tám cặp tháng–Can Chi PC31');
  for (const m of CLAUSES) {
    const clause = DIEU_LE_PHO_CHU_Q10[m.so - 1];
    const reg = MUC_NGUON_PHO_CHU_Q10[m.so - 1];
    const isOmitted = m.so === 23;
    const isPartial = m.so === 31;
    const isNameConflict = m.so === 30;
    if (
      clause?.so !== m.so ||
      clause.ma !== 'Q10:PHO_CHU_' + String(m.so).padStart(2, '0') ||
      clause.trangViet !== (m.so === 1 ? 835 : 837) ||
      clause.trangHan.join(',') !== m.page ||
      clause.nguyenVanHan !== m.han ||
      clause.banDichViet !== (isOmitted ? 'BI_LUOC_KHOAN' : undefined) ||
      (isOmitted && clause.saiKhacIds?.join(',') !== 'Q10_PHO_CHU_PC23_VIET_OMISSION') ||
      (isPartial &&
        clause.saiKhacIds?.join(',') !== 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN') ||
      (isNameConflict &&
        clause.saiKhacIds?.join(',') !== 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM') ||
      reg?.ma !== clause.ma ||
      reg.trangThai !==
        (isOmitted || isPartial || isNameConflict ? 'BI_CHAN_NGUON' : 'DA_DOI_CHIEU_VIET_HAN') ||
      (isPartial &&
        (reg.saiKhacIds?.[0] !== 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN' ||
          !reg.lyDoChan?.includes('tháng bảy'))) ||
      (isNameConflict &&
        (reg.saiKhacIds?.[0] !== 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM' ||
          !reg.lyDoChan?.includes('Nguyệt kiến') ||
          !reg.lyDoChan?.includes('Nguyệt Yếm'))) ||
      reg.thamChieu.length !== (isOmitted ? 1 : 2) ||
      !reg.thamChieu.some(
        (r) =>
          r.loaiNguon === LoaiNguon.HAN_BAN &&
          r.daXacMinh &&
          r.quyen === 10 &&
          r.ghiChu?.includes('WYG_010-' + m.page),
      ) ||
      (isOmitted && reg.thamChieu.some((r) => r.loaiNguon === LoaiNguon.BAN_VIET)) ||
      (!isOmitted &&
        !reg.thamChieu.some(
          (r) =>
            r.loaiNguon === LoaiNguon.BAN_VIET &&
            r.tap === 1 &&
            r.quyen === 10 &&
            r.trang === (m.so === 1 ? 835 : 837) &&
            r.daXacMinh,
        ))
    )
      throw new Error('Q10 PC01/23/28–31: giả nguồn Hán/Việt hoặc tự lấp câu Việt PC23 bị lược');
  }
}

/** A source ledger for six not-yet-connected Q10 clauses.
 * It NEVER infers auspicious-day overrides from a single original Yi/Ji
 * and never fills the Vietnamese omission of Hán-only PC23.
 */
export function doiChieuSauKhoanNguonConLaiQ10TheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuSauKhoanQ10ConLai> {
  chungThucSauKhoanQ10();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73 ||
    DANH_MUC_73_DUNG_SU_Q11.length !== 73 ||
    b.q11.theoMuc.some(
      (row, index) =>
        row.maMucNguon !== 'Q11:SECTION_' + String(index + 1).padStart(2, '0') ||
        row.chungNhanTronMenhDeNguon?.daKhoaVanBanHaiChungBan !== true ||
        row.chungNhanTronMenhDeNguon?.duocKetLuanNgay !== false,
    )
  )
    throw new Error('Q10 PC01/23/28–31: yêu cầu đủ 73 nguồn Q11 trong một kernel ngày');
  // PC01's original order requires that an unstable solar-term MONTH
  // cannot be treated as a stable, day-complete Q11 source. Check the
  // date-context witness AGAINST the 73 original section statuses.
  const trangThaiPC01 = kiemTraNguonQ11TheoNgayTruocPC01(b.q11);
  const giaoTietThang = b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0;
  if (
    (giaoTietThang &&
      (trangThaiPC01.soMucQ11DaKhoaDieuKienTrongNgay !== 0 ||
        trangThaiPC01.mucQ11ChuaKhoaDieuKienTrongNgay.some(
          (muc) => muc.trangThai !== 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
        ))) ||
    (!giaoTietThang &&
      trangThaiPC01.mucQ11ChuaKhoaDieuKienTrongNgay.some(
        (muc) => muc.trangThai === 'CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET',
      ))
  ) {
    throw new Error('Q10 PC01: chứng cứ Q11 trọn ngày trái mốc giao tiết lịch nguồn Q10');
  }
  const rows: ChungCuSauKhoanQ10ConLai['q11LienQuan'][number][] = [];
  for (const m of SIX_Q11) {
    const id = 'Q11:SECTION_' + m.so;
    const raw = layNguyenVanHanMucQ11(id);
    const day = b.q11.theoMuc[m.so - 1];
    const cert = day?.chungNhanTronMenhDeNguon;
    if (
      raw?.tieuDeHan !== m.ten ||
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
      !raw.kyHan.startsWith('忌') ||
      (m.so === 71 &&
        (cert.cacMenhDeNen.map((x) => x.chuHan).join(',') !== '鳴吠,鳴吠對' ||
          cert.cacMenhDeKy.at(-1)?.chuHan !== '土王用事後' ||
          cert.cacMenhDeKy.at(-1)?.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')) ||
      (m.so === 72 &&
        (cert.cacMenhDeNen.at(-1)?.chuHan !== '鳴吠' ||
          !cert.cacMenhDeKy.some((x) => x.chuHan === '四忌') ||
          !cert.cacMenhDeKy.some((x) => x.chuHan === '四窮'))) ||
      (m.so === 73 && cert.cacMenhDeNen.map((x) => x.chuHan).join(',') !== '鳴吠對')
    )
      throw new Error('Q10 PC23/28: sai chứng thư Hán–Việt Q11 §§51/52/54/71/72/73');
    for (const [text, tokens] of [
      [raw.nenHan, cert.cacMenhDeNen.map((x) => x.chuHan)],
      [raw.kyHan, cert.cacMenhDeKy.map((x) => x.chuHan)],
    ] as const) {
      let pos = 1;
      for (const token of tokens) {
        const start = text.indexOf(token, pos);
        if (start < 0) throw new Error('Q10 PC23/28: token Nghi/Kị Hán Q11 bị đánh tráo');
        pos = start + token.length;
      }
    }
    rows.push({
      maMucNguon: id,
      tenHan: m.ten,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      nghiNguon: cert.cacMenhDeNen.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      kyNguon: cert.cacMenhDeKy.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      soKyDocDuoc: cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      daKhoaVanBanHaiChungBan: true,
    });
  }
  // Q10 PC28 WYG_010-76b / Việt printed p837 PDF844.
  // The independently verified Q5 四忌/四窮 four-season source tables
  // have CONSTANT BRANCHES, even across a changing solar-month Jie:
  // 四忌 always 子 (Tý), 四窮 always 亥 (Hợi). A day with neither
  // branch cannot carry either source factor, regardless of the unknown
  // current season. This is a necessary-negative, not a Q10 Ji decision.
  const tuKy = Object.values(DINH_NGHIA_TU_KY.canChiNgayTheoMua);
  const tuCung = Object.values(DINH_NGHIA_TU_CUNG.canChiNgayTheoMua);
  if (
    tuKy.length !== 4 ||
    tuCung.length !== 4 ||
    tuKy.some((row) => row.chi !== DiaChi.TY) ||
    tuCung.some((row) => row.chi !== DiaChi.HOI) ||
    DINH_NGHIA_TU_KY.nguon.length !== 2 ||
    DINH_NGHIA_TU_CUNG.nguon.length !== 2 ||
    !DINH_NGHIA_TU_KY.nguon.every((r) => r.quyen === 5 && r.tenGoc === '四忌' && r.daXacMinh) ||
    !DINH_NGHIA_TU_CUNG.nguon.every((r) => r.quyen === 5 && r.tenGoc === '四窮' && r.daXacMinh)
  )
    throw new Error('Q10 PC28: bốn mùa Q5 Tứ Kị/Tứ Cùng không cùng Chi gốc');
  const dayChi = b.q10.ngay.chiNgay;
  const chiCanThietKy = dayChi === DiaChi.TY || dayChi === DiaChi.HOI;
  const token = <T extends string>(
    target: (typeof rows)[number],
    side: 'nghiNguon' | 'kyNguon',
    glyph: T,
  ): Readonly<{ chuHan: T; ketQua: SourceResult }> => {
    const hit = target[side].filter((r) => r.chuHan === glyph);
    if (hit.length !== 1) {
      throw new Error('Q10 PC28: thiếu hoặc trùng mệnh đề Q11 gốc ' + glyph);
    }
    return { chuHan: glyph, ketQua: hit[0]!.ketQua };
  };
  const row71 = rows.find((x) => x.maMucNguon === 'Q11:SECTION_71')!;
  const row72 = rows.find((x) => x.maMucNguon === 'Q11:SECTION_72')!;
  const row73 = rows.find((x) => x.maMucNguon === 'Q11:SECTION_73')!;
  const ki72a = token(row72, 'kyNguon', '四忌');
  const ki72b = token(row72, 'kyNguon', '四窮');
  const nghi71a = token(row71, 'nghiNguon', '鳴吠');
  const nghi71b = token(row71, 'nghiNguon', '鳴吠對');
  const nghi73 = token(row73, 'nghiNguon', '鳴吠對');
  if (
    (dayChi !== DiaChi.TY && ki72a.ketQua === 'KHOP_DIEU_KIEN') ||
    (dayChi !== DiaChi.HOI && ki72b.ketQua === 'KHOP_DIEU_KIEN') ||
    nghi71b.ketQua !== nghi73.ketQua
  )
    throw new Error('Q10 PC28: Q5/Q11 mâu thuẫn Chi ngày hoặc hai Phi đối cùng nguồn');
  // A nonmatch of BOTH original operands is sufficient to refute a
  // grouped trigger; without a separately established Q10 AND/OR
  // grammar, the converse (even both true) is NEVER sufficient.
  const kyImpossible =
    !chiCanThietKy ||
    (ki72a.ketQua === 'KHONG_KHOP_DIEU_KIEN' && ki72b.ketQua === 'KHONG_KHOP_DIEU_KIEN');
  const mingFeiImpossible =
    nghi71a.ketQua === 'KHONG_KHOP_DIEU_KIEN' && nghi71b.ketQua === 'KHONG_KHOP_DIEU_KIEN';

  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'SIX_Q10_SOURCE_CLAUSES_ONLY_NOT_SIX_FINAL_DATE_ORACLES',
    pc01: {
      maKhoan: 'Q10:PHO_CHU_01',
      trangHanQ10: '73b',
      trangVietQ10: 835,
      soMucQ11Nguon: 73,
      soMucQ11ChungNhan: 73,
      trangThaiNguonTheoNgay: trangThaiPC01,
      sauDangLoiDanNguon: lapChungCuSauDangNguonQ10(),
      loaiTruSauDangKienPha: doiChieuLoaiTruKienPhaSauDangQ10(
        b.q10.ngay.chiThangTaiGiuaNgay,
        b.q10.ngay.chiNgay,
        b.q10.ngay.trucTaiGiuaNgay,
        b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
      ),
      thuTu: [
        'TRA_DUNG_SU_NEN_KY_GOC_Q11',
        'CAN_CAT_HUNG_THEO_VIEC_Q10',
        'QUYET_DINH_CHU_NEN_KY_SAU_CAN',
      ],
      daKhoaPhepCanCuoi: false,
    },
    pc23: {
      maKhoan: 'Q10:PHO_CHU_23',
      trangHanQ10: '76a',
      trangVietLienKeKhongPhaiNguonPC23: 837,
      banViet: 'BI_LUOC_KHOAN',
      saiKhacId: 'Q10_PHO_CHU_PC23_VIET_OMISSION',
      haiNguonNhom: ['Q11:SECTION_51', 'Q11:SECTION_52'],
      nguonHan: '開市立劵交易',
      maDich: 'Q11:SECTION_54',
      ketQuaNhomNguon: 'CHUA_KHOA_AND_OR_Q10_PC23',
      ngoaiLeChuyenKy: 'CHUA_CO_ORACLE_CHUYEN_KY',
      duocPhepBoChuKy: false,
    },
    pc28: {
      maKhoan: 'Q10:PHO_CHU_28',
      trangHanQ10: '76b',
      trangVietQ10: 837,
      maKyNguon: 'Q11:SECTION_72',
      haiDichKhongNen: ['Q11:SECTION_71', 'Q11:SECTION_73'],
      kyHan: ['四忌', '四窮'],
      nghiHan: ['鳴吠', '鳴吠對'],
      ketQuaChiCanThietKyAnTang: chiCanThietKy ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
      haiKyNguonQ11Muc72: [ki72a, ki72b],
      ketQuaCanThietKyAnTang: kyImpossible ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
      haiNghiNguonQ11Muc71: [nghi71a, nghi71b],
      nghiNguonQ11Muc73: nghi73,
      ketQuaCanThietNghiPhaThoCaiTang: mingFeiImpossible
        ? 'KHONG_KHOP_DIEU_KIEN'
        : 'CHUA_DU_CHUNG_CU',
      nguPhapToHop: 'CHUA_CO_ORACLE_NGU_PHAP_TO_HOP_PC28',
      kyAnTangSauCan: 'CHUA_CO_ORACLE_KY_DA_PHEP_CHU_Q10',
      duocPhepBoChuNen: false,
      duocPhepGhiKy: false,
    },
    pc29: {
      maKhoan: 'Q10:PHO_CHU_29',
      trangHanQ10: '76b',
      trangVietQ10: 837,
      nguonTuBai: ['天吏', '大時'],
      ngoaiLeVanTuBai: ['四廢', '嵗薄', '逐陣'],
      ketQuaTuBai: 'CHUA_CO_ORACLE_CAC_LOAI_TU_BAI',
      duocPhepThayPhanLoaiKy: false,
    },
    pc30: {
      maKhoan: 'Q10:PHO_CHU_30',
      trangHanQ10: '77a',
      trangVietQ10: 837,
      nguonNgay: ['嵗薄', '逐陣'],
      kyHanGioiHan: '月厭',
      nguonHanQ10NoiBo: 'Q10:WYG_010-48b',
      cauKyHanQ10NoiBo: '皆從月厭所忌',
      cauHaiNgayDucNguyen: '四月丙午六月戊午亦不從德願所宜',
      kyVietGioiHan: 'Nguyệt kiến',
      saiKhacId: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
      tinhTrangDanhXungKy: 'VIET_NGUYET_KIEN_KHAC_HAN_NGUYET_YEM_CHUA_PHAN_XU',
      phepXoaKy: 'CHUA_CO_ORACLE_NGU_CAN_NGUYET_YEM_VA_CAC_KY',
      duocPhepBoChuKy: false,
    },
    pc31: {
      maKhoan: 'Q10:PHO_CHU_31',
      trangHanQ10: '77a',
      trangVietQ10: 837,
      nguyenVanKhongBatDauBangPhan: true,
      tamThangCanChi: MONTHS,
      chuHanCuoi: '徳合與赦願所㑹之辰諸事不忌',
      tinhTrang: 'CHUA_CO_ORACLE_THANG_AM_VA_DUC_HOP_XA_NGUYEN',
      duocPhepTuyenBoMoiViecKhongKy: false,
    },
    q11LienQuan: rows,
    ungVienPC29PC31: doiChieuUngVienNguonPC29PC31TheoNgay(
      b.q10.ngay.ngayDanSu,
      b.q10.ngay.chiThangTaiGiuaNgay,
      b.q10.ngay.chiNgay,
      b.q10.ngay.tietKhiDoiChiThangTrongNgay.length > 0,
    ),
    duocKetLuanNgay: false,
  };
}
