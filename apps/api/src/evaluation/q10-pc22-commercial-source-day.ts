import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';

export interface ChungCuPC22ThuongMai {
  maKhoan: 'Q10:PHO_CHU_22';
  ngayDanSu: string;
  trangHanQ10: '76a';
  trangVietQ10: 837;
  /** Exactly three pairs of two outgoing edges; the separate PC23 is
   * Hán-only and its missing Vietnamese witness MUST NOT inherit PC22. */
  baNguonSauCan: readonly [
    { maMucNguon: 'Q11:SECTION_51'; haiDich: readonly ['Q11:SECTION_52', 'Q11:SECTION_53'] },
    { maMucNguon: 'Q11:SECTION_52'; haiDich: readonly ['Q11:SECTION_51', 'Q11:SECTION_53'] },
    { maMucNguon: 'Q11:SECTION_53'; haiDich: readonly ['Q11:SECTION_51', 'Q11:SECTION_52'] },
  ];
  dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY';
  nguCanCuCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
  mucThuongMaiQ11: readonly {
    maMucNguon: 'Q11:SECTION_51' | 'Q11:SECTION_52' | 'Q11:SECTION_53';
    tenHan: '開市' | '立劵交易' | '納財';
    trangViet: 857;
    trangHanMoDau: '20a' | '20b';
    soNghiGoc: 6 | 7 | 12;
    soKyGoc: 19 | 16;
    soKyDocDuoc: number;
    nghi: readonly { chuHan: string; ketQua: string }[];
    ky: readonly { chuHan: string; ketQua: string }[];
    daKhoaVanBanHaiChungBan: true;
  }[];
  duocPhepBoChuKy: false;
  duocKetLuanNgay: false;
}

const MUC = [
  { no: 51, han: '20a', ten: '開市', yi: 6, ji: 19 },
  { no: 52, han: '20b', ten: '立劵交易', yi: 7, ji: 19 },
  { no: 53, han: '20b', ten: '納財', yi: 12, ji: 16 },
] as const;
const DOI_CHIEU = [
  ['Q11:SECTION_51', 'Q11:SECTION_52'],
  ['Q11:SECTION_51', 'Q11:SECTION_53'],
  ['Q11:SECTION_52', 'Q11:SECTION_51'],
  ['Q11:SECTION_52', 'Q11:SECTION_53'],
  ['Q11:SECTION_53', 'Q11:SECTION_51'],
  ['Q11:SECTION_53', 'Q11:SECTION_52'],
] as const;

/** Source-only: six exact Q10 links backed by three Q11 text contracts. */
export function doiChieuPC22ThuongMaiTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC22ThuongMai> {
  const pc22 = DIEU_LE_PHO_CHU_Q10[21];
  const ledger = MUC_NGUON_PHO_CHU_Q10[21];
  const pc23 = MUC_NGUON_PHO_CHU_Q10[22];
  const links = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter(
    (r) => r.maKhoanQ10 === 'Q10:PHO_CHU_22',
  );
  if (
    pc22?.so !== 22 ||
    pc22.ma !== 'Q10:PHO_CHU_22' ||
    pc22.trangViet !== 837 ||
    pc22.trangHan.length !== 1 ||
    pc22.trangHan[0] !== '76a' ||
    pc22.nguyenVanHan !==
      '凡吉凶相抵不註忌開市亦不註忌立劵交易納財不註忌納財亦不註忌開市立劵交易不註忌立劵交易亦不註忌開市納財' ||
    ledger?.ma !== pc22.ma ||
    ledger.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    ledger.thamChieu.length !== 2 ||
    !ledger.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.quyen === 10 &&
        r.tap === 1 &&
        r.trang === 837 &&
        r.daXacMinh,
    ) ||
    !ledger.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-76a') &&
        r.daXacMinh,
    ) ||
    pc23?.ma !== 'Q10:PHO_CHU_23' ||
    pc23.trangThai !== 'BI_CHAN_NGUON' ||
    links.length !== 6 ||
    DOI_CHIEU.some(([from, to], i) => {
      const r = links[i];
      return (
        r?.maKhoanQ10 !== 'Q10:PHO_CHU_22' ||
        r.maDungSuNguon !== from ||
        r.maDungSuDich !== to ||
        r.dieuKien !== 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY' ||
        r.phep !== 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN' ||
        r.ngoaiLe !== undefined ||
        r.choPhepRuntime !== false
      );
    })
  ) {
    throw new Error('Q10 PC22: nguồn Hán–Việt hoặc sáu hướng liên thông bị giả, lẫn PC23 bị lược');
  }
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC22: chỉ nhận kernel nguồn Q10/Q11 chưa cho phép kết luận ngày');
  }
  const rows: ChungCuPC22ThuongMai['mucThuongMaiQ11'][number][] = [];
  for (const m of MUC) {
    const id = 'Q11:SECTION_' + m.no;
    const original = layNguyenVanHanMucQ11(id);
    const usage = b.q11.theoMuc[m.no - 1];
    const cert = usage?.chungNhanTronMenhDeNguon;
    if (
      original?.tieuDeHan !== m.ten ||
      original.trangHanMoDau !== m.han ||
      usage?.maMucNguon !== id ||
      usage.tenHan !== m.ten ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== m.ten ||
      cert.trangViet !== 857 ||
      cert.trangHanMoDau !== m.han ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.duocKetLuanNgay !== false ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.soMenhDeKyGoc !== m.ji ||
      (m.no === 53 && !cert.cacMenhDeNen.some((r) => r.chuHan === '母倉')) ||
      !original.nenHan?.startsWith('宜') ||
      !original.kyHan.startsWith('忌')
    ) {
      throw new Error('Q10 PC22: mất nguyên thư Q11 §51–§53 hoặc nguồn bị giả');
    }
    for (const [originalClause, tokens] of [
      [original.nenHan, cert.cacMenhDeNen.map((x) => x.chuHan)],
      [original.kyHan, cert.cacMenhDeKy.map((x) => x.chuHan)],
    ] as const) {
      let position = 1;
      for (const word of tokens) {
        const at = originalClause.indexOf(word, position);
        if (at < 0) throw new Error('Q10 PC22: giả token Nghi/Kị Hán trong ba việc thương mại');
        position = at + word.length;
      }
    }
    rows.push({
      maMucNguon: id as ChungCuPC22ThuongMai['mucThuongMaiQ11'][number]['maMucNguon'],
      tenHan: m.ten,
      trangViet: 857,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      soKyDocDuoc: cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      nghi: cert.cacMenhDeNen.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      ky: cert.cacMenhDeKy.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    maKhoan: 'Q10:PHO_CHU_22',
    ngayDanSu: b.q10.ngay.ngayDanSu,
    trangHanQ10: '76a',
    trangVietQ10: 837,
    baNguonSauCan: [
      { maMucNguon: 'Q11:SECTION_51', haiDich: ['Q11:SECTION_52', 'Q11:SECTION_53'] },
      { maMucNguon: 'Q11:SECTION_52', haiDich: ['Q11:SECTION_51', 'Q11:SECTION_53'] },
      { maMucNguon: 'Q11:SECTION_53', haiDich: ['Q11:SECTION_51', 'Q11:SECTION_52'] },
    ],
    dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
    nguCanCuCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
    mucThuongMaiQ11: rows,
    duocPhepBoChuKy: false,
    duocKetLuanNgay: false,
  };
}
