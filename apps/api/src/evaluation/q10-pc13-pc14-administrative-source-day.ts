import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { QUAN_HE_CHAN_NEN_Q10, TO_HOP_KY_THAN_TRONG_PC14 } from './q10-annotation-priority-proof';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQuaGoc = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
interface ChungCuMucHanhChinh {
  maMucNguon: 'Q11:SECTION_08' | 'Q11:SECTION_09' | 'Q11:SECTION_10';
  trangViet: 846;
  trangHanMoDau: '8a' | '8b';
  /** Original individual Ji witnesses, NOT a Q10 post-annotation taboo. */
  danhSachKyGoc: readonly Readonly<{ chuHan: string; ketQua: KetQuaGoc }>[];
  /** Source identity and original counts, not permissions. */
  soKyGoc: 13 | 14;
  soKyDocDuocTrenNgay: number;
  daKhoaVanBanHaiChungBan: true;
}

export interface ChungCuPC13PC14HanhChinhTheoNgay {
  phamVi: 'NGUON_Q10_PC13_PC14_CHUA_CO_ORACLE_CUOI';
  pc13: {
    maKhoan: 'Q10:PHO_CHU_13';
    trangVietQ10: 836;
    trangHanQ10: '74b';
    maNguonKy: 'Q11:SECTION_09';
    maDichKhongNen: readonly ['Q11:SECTION_08', 'Q11:SECTION_10'];
    /** A full §9 Ji list exists, but Q10 "chú Kị" depends on unresolved ranking. */
    daKhoaNguonMucKy: true;
    duocPhepBoChuNen: false;
  };
  pc14: {
    maKhoan: 'Q10:PHO_CHU_14';
    trangVietQ10: 836;
    trangHanQ10: '74b';
    maNguonKy: readonly ['Q11:SECTION_08', 'Q11:SECTION_10'];
    maDichKhongNen: 'Q11:SECTION_09';
    aliasHanKhongPhaiMucRieng: '襲爵受封';
    phepShadowThamDinh: 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC';
    /** Do NOT treat raw Q11 Ji matches as post-Q10 authenticated Ji. */
    coHaiKyDaDuocPhepChu: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
    duocPhepBoChuNen: false;
  };
  chungNhanBaMucQ11: readonly [ChungCuMucHanhChinh, ChungCuMucHanhChinh, ChungCuMucHanhChinh];
  duocKetLuanNgay: false;
}

const REFS = [
  { id: 'Q11:SECTION_08', ten: '施恩封拜', trangHan: '8a', yi: 15, ji: 13 },
  { id: 'Q11:SECTION_09', ten: '詔命公卿招賢', trangHan: '8a', yi: 10, ji: 14 },
  { id: 'Q11:SECTION_10', ten: '舉正直', trangHan: '8b', yi: 14, ji: 13 },
] as const;

function khoaNguonKhoan(so: 13 | 14, exactHan: string): void {
  const clause = DIEU_LE_PHO_CHU_Q10[so - 1];
  const source = MUC_NGUON_PHO_CHU_Q10[so - 1];
  if (
    clause?.so !== so ||
    clause.ma !== 'Q10:PHO_CHU_' + so ||
    clause.trangViet !== 836 ||
    clause.trangHan.length !== 1 ||
    clause.trangHan[0] !== '74b' ||
    clause.nguyenVanHan !== exactHan ||
    source?.ma !== clause.ma ||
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
        r.ghiChu?.includes('WYG_010-74b') &&
        r.daXacMinh,
    )
  ) {
    throw new Error('Q10 PC13/14 nguyên văn Hán/Việt hoặc ghi nguồn giả');
  }
}

/** Read one existing calendar/factor kernel; do not invent phô chú rankings. */
export function doiChieuPC13PC14HanhChinhTheoNgay(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC13PC14HanhChinhTheoNgay> {
  khoaNguonKhoan(13, '凡忌詔命公卿招賢不註宜施恩封拜舉正直襲爵受封');
  khoaNguonKhoan(14, '凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢');
  const rel = QUAN_HE_CHAN_NEN_Q10.filter((r) => r.maKhoan === 'Q10:PHO_CHU_13');
  const conservative = TO_HOP_KY_THAN_TRONG_PC14;
  if (
    rel.length !== 1 ||
    rel[0]?.canNguCanNgayRieng !== false ||
    rel[0].maKyNguon !== 'Q11:SECTION_09' ||
    rel[0].maNenBiChan.length !== 2 ||
    rel[0].maNenBiChan[0] !== 'Q11:SECTION_08' ||
    rel[0].maNenBiChan[1] !== 'Q11:SECTION_10' ||
    rel[0].dieuKienNguonHan !== '忌詔命公卿招賢' ||
    conservative.maKhoan !== 'Q10:PHO_CHU_14' ||
    conservative.maDungSuKy.length !== 2 ||
    conservative.maDungSuKy[0] !== 'Q11:SECTION_08' ||
    conservative.maDungSuKy[1] !== 'Q11:SECTION_10' ||
    conservative.maNenBiChan !== 'Q11:SECTION_09' ||
    conservative.scope !== 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC'
  ) {
    throw new Error('Q10 PC13/14 giả hướng quan hệ hoặc suy bừa phép HOẶC');
  }
  if (
    bundle.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    bundle.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    bundle.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC13/14 cần một bundle nguyên văn nguồn không phải output phô chú');
  }

  const rows: ChungCuMucHanhChinh[] = [];
  for (const [i, m] of REFS.entries()) {
    const sourceSection = layNguyenVanHanMucQ11(m.id);
    const day = bundle.q11.theoMuc[7 + i];
    const cert = day?.chungNhanTronMenhDeNguon;
    if (
      sourceSection?.trangHanMoDau !== m.trangHan ||
      sourceSection.tieuDeHan !== (i === 0 ? '施恩封拜(襲爵受封同/)' : m.ten) ||
      (i === 0 && !sourceSection.nenHan?.endsWith('官日守日相日止宜襲爵受封')) ||
      day?.maMucNguon !== m.id ||
      day.tenHan !== m.ten ||
      cert?.maMucNguon !== m.id ||
      cert.tenHan !== m.ten ||
      cert.trangViet !== 846 ||
      cert.trangHanMoDau !== m.trangHan ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.cacMenhDeKy.map((k) => k.chuHan).join('') !== sourceSection.kyHan?.slice(1) ||
      cert.soMenhDeKyGoc !== m.ji ||
      cert.duocKetLuanNgay !== false ||
      cert.cacMenhDeKy.some((k) => k.loai === 'CHUA_KHOA') ||
      (i === 0 &&
        !cert.cacMenhDeNen.some(
          (k) => k.loai === 'CHUA_KHOA' && k.maDieuKienNguon === 'Q11:SECTION_08:SCOPED_YI',
        )) ||
      (i === 1 &&
        !cert.cacMenhDeNen.some(
          (k) => k.loai === 'CHUA_KHOA' && k.maDieuKienNguon === 'Q11:SECTION_09:JOINED_YI',
        ))
    ) {
      throw new Error('Q10 PC13/14 giả chứng nhận nguyên văn §8/§9/§10 hoặc alias phong tước');
    }
    rows.push({
      maMucNguon: m.id,
      trangViet: 846,
      trangHanMoDau: m.trangHan,
      danhSachKyGoc: cert.cacMenhDeKy.map((r) => ({
        chuHan: r.chuHan,
        ketQua: r.ketQuaDieuKien,
      })),
      soKyGoc: m.ji,
      soKyDocDuocTrenNgay: cert.cacMenhDeKy.filter((r) => r.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU')
        .length,
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    phamVi: 'NGUON_Q10_PC13_PC14_CHUA_CO_ORACLE_CUOI',
    pc13: {
      maKhoan: 'Q10:PHO_CHU_13',
      trangVietQ10: 836,
      trangHanQ10: '74b',
      maNguonKy: 'Q11:SECTION_09',
      maDichKhongNen: ['Q11:SECTION_08', 'Q11:SECTION_10'],
      daKhoaNguonMucKy: true,
      duocPhepBoChuNen: false,
    },
    pc14: {
      maKhoan: 'Q10:PHO_CHU_14',
      trangVietQ10: 836,
      trangHanQ10: '74b',
      maNguonKy: ['Q11:SECTION_08', 'Q11:SECTION_10'],
      maDichKhongNen: 'Q11:SECTION_09',
      aliasHanKhongPhaiMucRieng: '襲爵受封',
      phepShadowThamDinh: 'GIAO_HAI_KY_DA_KHOA_KHONG_SUY_HOAC',
      coHaiKyDaDuocPhepChu: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuNen: false,
    },
    chungNhanBaMucQ11: [rows[0]!, rows[1]!, rows[2]!],
    duocKetLuanNgay: false,
  };
}
