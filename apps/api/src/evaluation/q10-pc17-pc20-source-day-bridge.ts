import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_THONG_MUC_NGUON_Q10 } from './q10-annotation-unified-shadow';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type SourceStatus = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
export interface MucGocPC17PC20TrongNgay {
  maMucNguon: string;
  tenHan: string;
  trangViet: number;
  trangHanMoDau: string;
  /** Original Q11 Ji tokens and source statuses; never Q10-annotated taboos. */
  kyNguon: readonly Readonly<{ chuHan: string; ketQua: SourceStatus }>[];
  soKyGoc: number;
  soKyDocDuoc: number;
  daKhoaVanBanHaiChungBan: true;
}
export interface ChungCuPC17PC20TheoNgay {
  ngayDanSu: string;
  phamVi: 'Q10_PC17_PC20_SOURCE_ONLY_NO_BALANCE';
  pc17: {
    maKhoan: 'Q10:PHO_CHU_17';
    trangHanQ10: '75a';
    maNguon: 'Q11:SECTION_25';
    maDich: readonly ['Q11:SECTION_18', 'Q11:SECTION_26', 'Q11:SECTION_27', 'Q11:SECTION_28'];
    tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
    ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY';
    duocPhepBoChuKy: false;
  };
  pc20: {
    maKhoan: 'Q10:PHO_CHU_20';
    trangHanQ10: '75b';
    maNguon: 'Q11:SECTION_32';
    maDich: readonly ['Q11:SECTION_34', 'Q11:SECTION_35'];
    tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
    ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY';
    duocPhepBoChuKy: false;
  };
  /** Exactly eight distinct original Q11 headings; §34 and §35 are separate sections. */
  danhSachMucQ11: readonly MucGocPC17PC20TrongNgay[];
  duocKetLuanNgay: false;
}

const PC17 = '凡吉凶相抵不註忌結婚姻亦不註忌冠帶納采問名嫁娶進人口如遇徳猶忌之日則仍註忌';
const PC20 = '凡吉凶相抵不註忌解除亦不註忌整容剃頭整手足甲如遇徳猶忌之日則仍註忌';
const MUC_Q11 = [
  { so: 25, ten: '結婚姻', viet: 850, han: '13a' },
  { so: 18, ten: '冠帶', viet: 848, han: '11a' },
  { so: 26, ten: '納采問名', viet: 851, han: '13b' },
  { so: 27, ten: '嫁娶', viet: 851, han: '14a' },
  { so: 28, ten: '進人口', viet: 851, han: '14a' },
  { so: 32, ten: '解除', viet: 852, han: '15a' },
  { so: 34, ten: '整容剃頭', viet: 853, han: '15b' },
  { so: 35, ten: '整手足甲', viet: 853, han: '16a' },
] as const;

function chungThucQ10(so: 17 | 20, han: string, page: '75a' | '75b'): void {
  const clause = DIEU_LE_PHO_CHU_Q10[so - 1];
  const reg = MUC_NGUON_PHO_CHU_Q10[so - 1];
  if (
    clause?.so !== so ||
    clause.ma !== 'Q10:PHO_CHU_' + so ||
    clause.trangViet !== 836 ||
    clause.trangHan.length !== 1 ||
    clause.trangHan[0] !== page ||
    clause.nguyenVanHan !== han ||
    reg?.ma !== clause.ma ||
    reg.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    reg.thamChieu.length !== 2 ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.tap === 1 &&
        r.quyen === 10 &&
        r.trang === 836 &&
        r.daXacMinh,
    ) ||
    !reg.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.ghiChu?.includes('WYG_010-' + page) &&
        r.daXacMinh,
    )
  ) {
    throw new Error('Q10 PC17/20 sai Hán WYG_010-75a/75b hoặc Việt trang 836');
  }
}

/** No new calendar, Q10 scoring, annotations, or source activities. */
export function doiChieuPC17PC20NguonTheoNgay(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC17PC20TheoNgay> {
  chungThucQ10(17, PC17, '75a');
  chungThucQ10(20, PC20, '75b');
  if (
    LIEN_THONG_MUC_NGUON_Q10.length !== 2 ||
    LIEN_THONG_MUC_NGUON_Q10[0]?.maKhoan !== 'Q10:PHO_CHU_17' ||
    LIEN_THONG_MUC_NGUON_Q10[0].maMucNguon !== 'Q11:SECTION_25' ||
    LIEN_THONG_MUC_NGUON_Q10[0].maMucDich.join(',') !==
      'Q11:SECTION_18,Q11:SECTION_26,Q11:SECTION_27,Q11:SECTION_28' ||
    LIEN_THONG_MUC_NGUON_Q10[0].ngoaiLe !== 'GAP_DUC_VAN_KY_VAN_CHU_KY' ||
    LIEN_THONG_MUC_NGUON_Q10[1]?.maKhoan !== 'Q10:PHO_CHU_20' ||
    LIEN_THONG_MUC_NGUON_Q10[1].maMucNguon !== 'Q11:SECTION_32' ||
    LIEN_THONG_MUC_NGUON_Q10[1].maMucDich.join(',') !== 'Q11:SECTION_34,Q11:SECTION_35' ||
    LIEN_THONG_MUC_NGUON_Q10[1].ngoaiLe !== 'GAP_DUC_VAN_KY_VAN_CHU_KY'
  ) {
    throw new Error('Q10 PC17/20 bị đảo chiều, gộp sai việc con hoặc làm mất ngoại lệ Đức vẫn Kị');
  }
  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC17/20 chỉ dùng kernel nguyên văn một lần tính lịch theo ngày');
  }
  const result: MucGocPC17PC20TrongNgay[] = [];
  for (const m of MUC_Q11) {
    const source = layNguyenVanHanMucQ11('Q11:SECTION_' + String(m.so).padStart(2, '0'));
    const day = bundle.q11.theoMuc[m.so - 1];
    const cert = day?.chungNhanTronMenhDeNguon;
    if (
      day?.maMucNguon !== 'Q11:SECTION_' + String(m.so).padStart(2, '0') ||
      day.tenHan !== m.ten ||
      source?.trangHanMoDau !== m.han ||
      source.tieuDeHan !== m.ten ||
      cert?.maMucNguon !== day.maMucNguon ||
      cert.tenHan !== m.ten ||
      cert.trangViet !== m.viet ||
      cert.trangHanMoDau !== m.han ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.duocKetLuanNgay !== false ||
      cert.soMenhDeKyGoc !== cert.cacMenhDeKy.length ||
      cert.cacMenhDeKy.length === 0 ||
      !source.kyHan?.startsWith('忌') ||
      !source.kyHan.endsWith(cert.cacMenhDeKy.at(-1)!.chuHan)
    ) {
      throw new Error('Q10 PC17/20 chứng thư Hán–Việt Q11 thiếu hoặc giả trang, mệnh đề');
    }
    // Allow original Hán grammar such as 每月十二日: punctuation or
    // prefixes need not be invented as additional original predicates.
    let cursor = 1;
    for (const clause of cert.cacMenhDeKy) {
      const next = source.kyHan.indexOf(clause.chuHan, cursor);
      if (next < 0)
        throw new Error('Q10 PC17/20 Kị Q11 đã bị đổi hoặc chèn token không có trong Hán');
      cursor = next + clause.chuHan.length;
    }
    result.push({
      maMucNguon: day.maMucNguon,
      tenHan: m.ten,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      kyNguon: cert.cacMenhDeKy.map((c) => ({ chuHan: c.chuHan, ketQua: c.ketQuaDieuKien })),
      soKyGoc: cert.soMenhDeKyGoc,
      soKyDocDuoc: cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    ngayDanSu: bundle.q10.ngay.ngayDanSu,
    phamVi: 'Q10_PC17_PC20_SOURCE_ONLY_NO_BALANCE',
    pc17: {
      maKhoan: 'Q10:PHO_CHU_17',
      trangHanQ10: '75a',
      maNguon: 'Q11:SECTION_25',
      maDich: ['Q11:SECTION_18', 'Q11:SECTION_26', 'Q11:SECTION_27', 'Q11:SECTION_28'],
      tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
    },
    pc20: {
      maKhoan: 'Q10:PHO_CHU_20',
      trangHanQ10: '75b',
      maNguon: 'Q11:SECTION_32',
      maDich: ['Q11:SECTION_34', 'Q11:SECTION_35'],
      tinhTrangCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      ngoaiLeDucVanKy: 'CHUA_CO_ORACLE_DUC_VAN_KY',
      duocPhepBoChuKy: false,
    },
    danhSachMucQ11: result,
    duocKetLuanNgay: false,
  };
}
