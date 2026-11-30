import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11 } from './q10-q11-source-link-graph';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQuaNguon = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];

/** Q10 PC24 and PC25 have different balancing preconditions.
 * PC24: balanced no annotated Ji. PC25: balanced WITH Yi before omitting
 * the opposite Ji. These are source relations, not a validated Q10 resolver.
 */
export interface ChungCuPC24PC25TheoNgay {
  ngayDanSu: string;
  phamVi: 'PC24_PC25_VAN_BAN_NGUON_KHONG_PHO_CHU';
  pc24: {
    maKhoan: 'Q10:PHO_CHU_24';
    trangVietQ10: 837;
    trangHanQ10: '76a';
    haiChieu: readonly [
      readonly ['Q11:SECTION_69', 'Q11:SECTION_70'],
      readonly ['Q11:SECTION_70', 'Q11:SECTION_69'],
    ];
    dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY';
    trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
    duocPhepBoChuKy: false;
  };
  pc25: {
    maKhoan: 'Q10:PHO_CHU_25';
    trangVietQ10: 837;
    trangHanQ10: '76b';
    haiChieu: readonly [
      readonly ['Q11:SECTION_72', 'Q11:SECTION_73'],
      readonly ['Q11:SECTION_73', 'Q11:SECTION_72'],
    ];
    dieuKien: 'CAT_HUNG_CAN_BANG_CO_NEN';
    /** The original Hán Yi terms are different CanChi tables, not aliases. */
    tuNguonYiAnTang: '鳴吠';
    tuNguonYiKhaiToan: '鳴吠對';
    trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
    duocPhepBoChuKy: false;
  };
  cacMucNguonQ11: readonly {
    maMucNguon: 'Q11:SECTION_69' | 'Q11:SECTION_70' | 'Q11:SECTION_72' | 'Q11:SECTION_73';
    trangViet: 861 | 862;
    trangHanMoDau: '24b' | '25a' | '25b' | '26a';
    soNghiGoc: 13 | 8 | 1;
    soKyGoc: 13 | 16 | 14;
    cacNghiNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    cacKyNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    soKyDocDuoc: number;
    daKhoaVanBanHaiChungBan: true;
  }[];
  duocKetLuanNgay: false;
}

const MUC_Q11 = [
  { so: 69, ten: '牧養', han: '24b', viet: 861, nen: 13, ky: 13 },
  { so: 70, ten: '納畜', han: '25a', viet: 861, nen: 13, ky: 13 },
  { so: 72, ten: '安葬', han: '25b', viet: 862, nen: 8, ky: 16 },
  { so: 73, ten: '啓攢', han: '26a', viet: 862, nen: 1, ky: 14 },
] as const;

function chungThucKhoanQ10(so: 24 | 25, han: string, page: '76a' | '76b'): void {
  const q10 = DIEU_LE_PHO_CHU_Q10[so - 1];
  const origin = MUC_NGUON_PHO_CHU_Q10[so - 1];
  if (
    q10?.so !== so ||
    q10.ma !== 'Q10:PHO_CHU_' + so ||
    q10.trangViet !== 837 ||
    q10.trangHan.length !== 1 ||
    q10.trangHan[0] !== page ||
    q10.nguyenVanHan !== han ||
    origin?.ma !== q10.ma ||
    origin.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
    origin.thamChieu.length !== 2 ||
    !origin.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.BAN_VIET &&
        r.tap === 1 &&
        r.quyen === 10 &&
        r.trang === 837 &&
        r.daXacMinh,
    ) ||
    !origin.thamChieu.some(
      (r) =>
        r.loaiNguon === LoaiNguon.HAN_BAN &&
        r.quyen === 10 &&
        r.daXacMinh &&
        r.ghiChu?.includes('WYG_010-' + page),
    )
  ) {
    throw new Error('Q10 PC24/25: nguồn Hán/Việt bị lẫn hoặc bị giả trang');
  }
}

/** Certify four source texts and distinct balancing grammar on ONE day.
 * This function NEVER writes the Q10 after-annotation Ji/Yi for any use.
 */
export function doiChieuPC24PC25NguonTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay' | 'phamVi'>>,
): Readonly<ChungCuPC24PC25TheoNgay> {
  chungThucKhoanQ10(24, '凡吉凶相抵不註忌牧養亦不註忌納畜不註忌納畜亦不註忌牧養', '76a');
  chungThucKhoanQ10(25, '凡吉凶相抵有宜安葬不註忌啟攢有宜啟攢不註忌安葬', '76b');
  const links = LIEN_KET_PHO_CHU_THEO_MUC_NGUON_Q11.filter(
    (r) => r.maKhoanQ10 === 'Q10:PHO_CHU_24' || r.maKhoanQ10 === 'Q10:PHO_CHU_25',
  );
  const checks = [
    {
      khoan: 'Q10:PHO_CHU_24',
      nguon: 'Q11:SECTION_69',
      dich: 'Q11:SECTION_70',
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
    },
    {
      khoan: 'Q10:PHO_CHU_24',
      nguon: 'Q11:SECTION_70',
      dich: 'Q11:SECTION_69',
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
    },
    {
      khoan: 'Q10:PHO_CHU_25',
      nguon: 'Q11:SECTION_72',
      dich: 'Q11:SECTION_73',
      dieuKien: 'CAT_HUNG_CAN_BANG_CO_NEN',
    },
    {
      khoan: 'Q10:PHO_CHU_25',
      nguon: 'Q11:SECTION_73',
      dich: 'Q11:SECTION_72',
      dieuKien: 'CAT_HUNG_CAN_BANG_CO_NEN',
    },
  ];
  if (
    links.length !== 4 ||
    checks.some((c, i) => {
      const link = links[i];
      return (
        link?.maKhoanQ10 !== c.khoan ||
        link.maDungSuNguon !== c.nguon ||
        link.maDungSuDich !== c.dich ||
        link.dieuKien !== c.dieuKien ||
        link.phep !== 'LUOC_CHU_KY_CUA_VIEC_LIEN_QUAN' ||
        link.ngoaiLe !== undefined ||
        link.choPhepRuntime !== false
      );
    })
  ) {
    throw new Error('Q10 PC24/25: giả hai chiều hoặc đánh đồng hai phép cân Kị/Nên');
  }
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  ) {
    throw new Error('Q10 PC24/25: cần một nguồn chung Q10/Q11, không phải kết luận ngày');
  }
  const rows: ChungCuPC24PC25TheoNgay['cacMucNguonQ11'][number][] = [];
  for (const item of MUC_Q11) {
    const id = 'Q11:SECTION_' + item.so;
    const raw = layNguyenVanHanMucQ11(id);
    const record = b.q11.theoMuc[item.so - 1];
    const cert = record?.chungNhanTronMenhDeNguon;
    if (
      record?.maMucNguon !== id ||
      record.tenHan !== item.ten ||
      raw?.tieuDeHan !== item.ten ||
      raw.trangHanMoDau !== item.han ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== item.ten ||
      cert.trangViet !== item.viet ||
      cert.trangHanMoDau !== item.han ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.duocKetLuanNgay !== false ||
      cert.cacMenhDeNen.length !== item.nen ||
      cert.cacMenhDeKy.length !== item.ky ||
      cert.soMenhDeKyGoc !== item.ky ||
      !raw.nenHan?.startsWith('宜') ||
      !raw.kyHan?.startsWith('忌') ||
      ((item.so === 69 || item.so === 70) && !cert.cacMenhDeNen.some((x) => x.chuHan === '母倉')) ||
      (item.so === 72 &&
        (!cert.cacMenhDeNen.some((x) => x.chuHan === '鳴吠') ||
          cert.cacMenhDeNen.some((x) => x.chuHan === '鳴吠對'))) ||
      (item.so === 73 &&
        (cert.cacMenhDeNen[0]?.chuHan !== '鳴吠對' || cert.cacMenhDeNen.length !== 1)) ||
      (cert.cacMenhDeKy.at(-2)?.chuHan !== '復日' && item.so >= 72) ||
      (cert.cacMenhDeKy.at(-1)?.chuHan !== '重日' && item.so >= 72)
    ) {
      throw new Error('Q10 PC24/25: chứng nhận Q11 §69/70/72/73 không đúng nguyên Hán');
    }
    // The original Q11 printed Ji and Yi strings must contain these exact
    // lexemes in order. Do not fill the book's missing bits with folklore.
    for (const [sourceText, tokens] of [
      [raw.nenHan!, cert.cacMenhDeNen.map((r) => r.chuHan)],
      [raw.kyHan!, cert.cacMenhDeKy.map((r) => r.chuHan)],
    ] as const) {
      let cursor = 1;
      for (const token of tokens) {
        const index = sourceText.indexOf(token, cursor);
        if (index < 0) {
          throw new Error('Q10 PC24/25: giả token nguồn hoặc đảo Nghi/Kị Q11');
        }
        cursor = index + token.length;
      }
    }
    rows.push({
      maMucNguon: id as ChungCuPC24PC25TheoNgay['cacMucNguonQ11'][number]['maMucNguon'],
      trangViet: item.viet,
      trangHanMoDau: item.han,
      soNghiGoc: item.nen,
      soKyGoc: item.ky,
      cacNghiNguon: cert.cacMenhDeNen.map((r) => ({
        chuHan: r.chuHan,
        ketQua: r.ketQuaDieuKien,
      })),
      cacKyNguon: cert.cacMenhDeKy.map((r) => ({
        chuHan: r.chuHan,
        ketQua: r.ketQuaDieuKien,
      })),
      soKyDocDuoc: cert.cacMenhDeKy.filter((r) => r.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'PC24_PC25_VAN_BAN_NGUON_KHONG_PHO_CHU',
    pc24: {
      maKhoan: 'Q10:PHO_CHU_24',
      trangVietQ10: 837,
      trangHanQ10: '76a',
      haiChieu: [
        ['Q11:SECTION_69', 'Q11:SECTION_70'],
        ['Q11:SECTION_70', 'Q11:SECTION_69'],
      ],
      dieuKien: 'CAT_HUNG_CAN_BANG_KHONG_CHU_KY',
      trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuKy: false,
    },
    pc25: {
      maKhoan: 'Q10:PHO_CHU_25',
      trangVietQ10: 837,
      trangHanQ10: '76b',
      haiChieu: [
        ['Q11:SECTION_72', 'Q11:SECTION_73'],
        ['Q11:SECTION_73', 'Q11:SECTION_72'],
      ],
      dieuKien: 'CAT_HUNG_CAN_BANG_CO_NEN',
      tuNguonYiAnTang: '鳴吠',
      tuNguonYiKhaiToan: '鳴吠對',
      trangThaiCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
      duocPhepBoChuKy: false,
    },
    cacMucNguonQ11: rows,
    duocKetLuanNgay: false,
  };
}
