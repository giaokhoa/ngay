import { MaYeuTo } from '../factors/domain/factor-code';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQua = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
export type NhanToChuyenKyKhacQ10 = '歸忌' | '土符' | '地囊' | '往亡';

/**
 * Q10 explicitly preserves these source-specific taboos when 德合赦願 are
 * present (WYG_010-62a..64a; Việt T1 printed p821–822).
 * These source predicates are NOT post-balance book Ji or day verdicts.
 */
export interface VetChuyenKyKhacKhongHoaGiaiQ10 {
  maMucNguonQ11: string;
  tenHan: string;
  nhanToKy: NhanToChuyenKyKhacQ10;
  ketQuaMenhDeQ11: KetQua;
  trangVietQ10: 821 | 822 | 823;
  folioHanQ10: '62a..62b' | '63a' | '63b..64a';
  /** §58's Q11 original 止忌補垣 prohibits only 補垣, NOT 塞穴. */
  viecConHan: '補垣' | null;
  phamVi: 'KY_NGUON_CHUYEN_BIET_CHI_THEO_VIEC_CHUA_PHO_CHU';
  gapDucHopXaNguyenVanKy: true;
  duocPhepBoKy: false;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export interface ChungCuChuyenKyKhacQ10TheoNgay {
  ngayDanSu: string;
  phamVi: 'Q10_50_CHUYEN_KY_NGUON_Q11_KHONG_HOA_GIAI_CHUA_PHO_CHU';
  /** 2 Quy Ki + 30 Tho Phu/Dia Nang + 18 Wang Wang original Q11 uses. */
  cacChuyenKyTheoViec: readonly VetChuyenKyKhacKhongHoaGiaiQ10[];
  soKhopNguon: number;
  soKhongKhopNguon: number;
  soChuaDuNguon: number;
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const MUC_DAT = [40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71] as const;

const MUC_VANG_VONG = [4, 5, 6, 9, 12, 19, 20, 21, 22, 23, 24, 27, 28, 29, 36, 64, 65, 66] as const;

const NHOM_KY = [
  { han: '歸忌', code: MaYeuTo.QUY_KY, sections: [29, 30], viet: 822, folio: '63a' },
  {
    han: '土符',
    code: MaYeuTo.THO_PHU_TIN,
    sections: MUC_DAT,
    viet: 821,
    folio: '62a..62b',
  },
  {
    han: '地囊',
    code: MaYeuTo.DIA_NANG,
    sections: MUC_DAT,
    viet: 821,
    folio: '62a..62b',
  },
  {
    han: '往亡',
    code: MaYeuTo.VANG_VONG,
    sections: MUC_VANG_VONG,
    viet: 822,
    folio: '63b..64a',
  },
] as const;

const TEN_VIEC_GOC: Readonly<Record<number, string>> = {
  29: '般移',
  30: '遠迴',
  40: '營建宮室',
  41: '修宫室',
  42: '繕城郭',
  43: '築隄防',
  44: '興造動土',
  46: '修倉庫',
  55: '修置産室',
  56: '開渠穿井',
  57: '安碓磑',
  58: '補垣',
  60: '修飾垣墻',
  61: '平治道塗',
  62: '破屋壞垣',
  68: '栽種',
  71: '破土',
};

// This list and sequence is transcribed from Q10 62a..62b, not derived
// from the Q11 headings or a hard-coded legacy activity crosswalk.
const CAC_VIEC_DAT_GOC =
  '營建宮室修宫室繕城郭築隄防興造動土修倉庫修置産室開渠穿井安碓磑補垣修飾垣墻平治道塗破屋壞垣栽種破土';

function kiemNguon(): void {
  const q10 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 10);
  const q11 = HAN_CORPUS_MANIFEST.find((r) => r.quyen === 11);
  if (
    q10?.sha256 !== '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5' ||
    q11?.sha256 !== 'b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be' ||
    NHOM_KY.length !== 4 ||
    NHOM_KY[0].sections.join(',') !== '29,30' ||
    NHOM_KY[1].sections.join(',') !== MUC_DAT.join(',') ||
    NHOM_KY[2].sections.join(',') !== MUC_DAT.join(',') ||
    NHOM_KY[3].sections.join(',') !== MUC_VANG_VONG.join(',') ||
    MUC_VANG_VONG.length !== 18 ||
    MUC_DAT.length !== 15 ||
    CAC_VIEC_DAT_GOC !==
      '營建宮室修宫室繕城郭築隄防興造動土修倉庫修置産室開渠穿井安碓磑補垣修飾垣墻平治道塗破屋壞垣栽種破土' ||
    MUC_DAT.map((id) => TEN_VIEC_GOC[id]).join('') !== CAC_VIEC_DAT_GOC
  ) {
    throw new Error('Q10 Chuyên Kị: sai 15 công việc Thổ Phù/Địa Nang hoặc Quy Kị');
  }
}

/** One Q10/Q11 day kernel, one factor pass, original Ji clause per use. */
export function lapChungCuChuyenKyKhacKhongHoaGiaiQ10TheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuChuyenKyKhacQ10TheoNgay> {
  kiemNguon();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11'
  )
    throw new Error('Q10 Chuyên Kị: yêu cầu chứng thư Q10/Q11 một ngày dùng chung');

  const rows: VetChuyenKyKhacKhongHoaGiaiQ10[] = [];
  for (const group of NHOM_KY)
    for (const section of group.sections) {
      const id = 'Q11:SECTION_' + String(section).padStart(2, '0');
      const q11 = b.q11.theoMuc[section - 1];
      const cert = q11?.chungNhanTronMenhDeNguon;
      const original = layNguyenVanHanMucQ11(id);
      const matched = cert?.cacMenhDeKy.filter((row) => row.chuHan === group.han);
      if (
        q11?.maMucNguon !== id ||
        !cert ||
        cert.maMucNguon !== id ||
        cert.tenHan !== q11.tenHan ||
        !cert.daKhoaVanBanHaiChungBan ||
        cert.duocKetLuanNgay !== false ||
        original?.kyHan !== cert.chuHanKy ||
        !original.kyHan.includes(group.han) ||
        original.trangHanMoDau !== cert.trangHanMoDau ||
        matched?.length !== 1 ||
        matched[0]?.loai !== 'YEU_TO' ||
        matched[0].maYeuTo !== group.code ||
        !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(
          matched[0].ketQuaDieuKien,
        ) ||
        (section === 58 &&
          (!original.kyHan.endsWith('止忌補垣') ||
            q11.menhDeCoPhamVi.length !== 1 ||
            q11.menhDeCoPhamVi[0]?.tenViecConHan !== '補垣'))
      )
        throw new Error('Q10 Chuyên Kị: sai Q11 §' + section + ' hoặc phạm vi nguồn ' + group.han);

      rows.push({
        maMucNguonQ11: id,
        tenHan: q11.tenHan,
        nhanToKy: group.han,
        ketQuaMenhDeQ11: matched[0].ketQuaDieuKien,
        trangVietQ10: group.viet as 821 | 822 | 823,
        folioHanQ10: group.folio as '62a..62b' | '63a' | '63b..64a',
        viecConHan: section === 58 ? '補垣' : null,
        phamVi: 'KY_NGUON_CHUYEN_BIET_CHI_THEO_VIEC_CHUA_PHO_CHU',
        gapDucHopXaNguyenVanKy: true,
        duocPhepBoKy: false,
        duocPhepPhoChu: false,
        duocKetLuanNgay: false,
      });
    }
  if (rows.length !== 50) throw new Error('Q10 Chuyên Kị: phải đủ 50 chứng thư nguồn theo việc');
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'Q10_50_CHUYEN_KY_NGUON_Q11_KHONG_HOA_GIAI_CHUA_PHO_CHU',
    cacChuyenKyTheoViec: rows,
    soKhopNguon: rows.filter((x) => x.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN').length,
    soKhongKhopNguon: rows.filter((x) => x.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN').length,
    soChuaDuNguon: rows.filter((x) => x.ketQuaMenhDeQ11 === 'CHUA_DU_CHUNG_CU').length,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
