import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { LoaiNguon } from '../sources/source-reference';
import { MUC_Q11_KHOAN_06 } from './q10-annotation-priority-proof';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { MenhDeDaDoiChieuGocQ11 } from './q11-original-section-closure';

type KetQuaNguon = MenhDeDaDoiChieuGocQ11['ketQuaDieuKien'];
export interface ChungCuPC04PC06NgoaiLeNguonTheoNgay {
  ngayDanSu: string;
  phamVi: 'Q10_PC04_05_06_NGUON_GIU_KY_CHUA_CO_ORACLE_CAN_CAT_HUNG';
  baKhoan: readonly [
    {
      maKhoan: 'Q10:PHO_CHU_04';
      trangHanQ10: '73b';
      trangVietQ10: 835;
      phepCanNguon: 'CAT_THANG_HUNG_THEO_NEN';
      ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY';
      daKhoaCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
      duocPhepBoChuKy: false;
    },
    {
      maKhoan: 'Q10:PHO_CHU_05';
      trangHanQ10: '74a';
      trangVietQ10: 835;
      phepCanNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU';
      ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY';
      daKhoaCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10';
      duocPhepBoChuKy: false;
    },
    {
      maKhoan: 'Q10:PHO_CHU_06';
      trangHanQ10: '74a';
      trangVietQ10: 835;
      nguonCatThan: '徳合赦願月恩四相時徳等日';
      danhSachTamLa: readonly [
        'Q11:SECTION_28',
        'Q11:SECTION_31',
        'Q11:SECTION_49',
        'Q11:SECTION_50',
        'Q11:SECTION_51',
        'Q11:SECTION_52',
        'Q11:SECTION_53',
        'Q11:SECTION_54',
      ];
      chuHanQ10DungDiDanh: '醖釀';
      chuHanQ11DungDiDanh: '醞釀';
      ngoaiLe: readonly ['GAP_DUC_VAN_KY_THI_GIU_KY', 'THEO_KY_KHONG_THEO_NEN_THI_GIU_KY'];
      tinhTrangCatThan: 'CHUA_CO_ORACLE_Q10_CAT_THAN_DU_DIEU_KIEN';
      tinhTrangNgoaiLe: 'CHUA_CO_ORACLE_DUC_VAN_KY_VA_THEO_KY';
      duocPhepBoChuKy: false;
    },
  ];
  tamMucQ11: readonly {
    maMucNguon: string;
    tenHan: string;
    trangViet: 851 | 852 | 856 | 857 | 858;
    trangHanMoDau: '14a' | '15a' | '19b' | '20a' | '20b' | '21a';
    soNghiGoc: number;
    soKyGoc: number;
    soKyDocDuoc: number;
    nghiNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    kyNguon: readonly Readonly<{ chuHan: string; ketQua: KetQuaNguon }>[];
    daKhoaVanBanHaiChungBan: true;
  }[];
  duocKetLuanNgay: false;
}
const Q10 = [
  { so: 4, han: '凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌', page: '73b' },
  { so: 5, han: '凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌', page: '74a' },
  {
    so: 6,
    han: '凡徳合赦願月恩四相時徳等日不註忌進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財如遇徳猶忌及從忌不從宜之日則仍註忌',
    page: '74a',
  },
] as const;
const MUC = [
  { no: 28, name: '進人口', han: '14a', viet: 851, yi: 7, ji: 17 },
  { no: 31, name: '安牀', han: '15a', viet: 852, yi: 1, ji: 14 },
  { no: 49, name: '經絡', han: '19b', viet: 856, yi: 5, ji: 11 },
  { no: 50, name: '醞釀', han: '20a', viet: 857, yi: 4, ji: 11 },
  { no: 51, name: '開市', han: '20a', viet: 857, yi: 6, ji: 19 },
  { no: 52, name: '立劵交易', han: '20b', viet: 857, yi: 7, ji: 19 },
  { no: 53, name: '納財', han: '20b', viet: 857, yi: 12, ji: 16 },
  { no: 54, name: '開倉庫出貨財', han: '21a', viet: 858, yi: 5, ji: 23 },
] as const;
function chungThucPC04PC06(): void {
  for (const p of Q10) {
    const clause = DIEU_LE_PHO_CHU_Q10[p.so - 1];
    const src = MUC_NGUON_PHO_CHU_Q10[p.so - 1];
    if (
      clause?.so !== p.so ||
      clause.ma !== 'Q10:PHO_CHU_0' + p.so ||
      clause.trangViet !== 835 ||
      clause.trangHan.join(',') !== p.page ||
      clause.nguyenVanHan !== p.han ||
      src?.ma !== clause.ma ||
      src.trangThai !== 'DA_DOI_CHIEU_VIET_HAN' ||
      src.thamChieu.length !== 2 ||
      !src.thamChieu.some(
        (x) =>
          x.loaiNguon === LoaiNguon.BAN_VIET &&
          x.tap === 1 &&
          x.quyen === 10 &&
          x.trang === 835 &&
          x.daXacMinh,
      ) ||
      !src.thamChieu.some(
        (x) =>
          x.loaiNguon === LoaiNguon.HAN_BAN &&
          x.quyen === 10 &&
          x.ghiChu?.includes('WYG_010-' + p.page) &&
          x.daXacMinh,
      )
    )
      throw new Error('Q10 PC04/05/06: sai nguyên văn hoặc mốc Hán–Việt');
  }
  if (
    MUC_Q11_KHOAN_06.length !== 8 ||
    MUC_Q11_KHOAN_06.join(',') !== MUC.map((m) => 'Q11:SECTION_' + m.no).join(',') ||
    !Q10[2].han.includes('進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財') ||
    Q10[2].han.includes('醞釀') ||
    !Q10[0].han.includes('吉足勝凶從宜不從忌') ||
    !Q10[1].han.includes('吉凶相抵不註宜亦不註忌')
  )
    throw new Error('Q10 PC04/05/06: mất tiền đề hoặc danh sách tám việc Hán nguồn');
}
/** PC04 and PC05 restore particular Ji under different balance cases.
 * PC06 can suppress Ji for 8 named Q11 usages on qualified star days,
 * but the 德-holds-Ji and follows-Ji exceptions remain, and no Q10
 * day oracle has been certified. All original texts stay separate.
 */
export function doiChieuPC04PC06NgoaiLeNguonTheoNgay(
  b: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'phamVi' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuPC04PC06NgoaiLeNguonTheoNgay> {
  chungThucPC04PC06();
  if (
    b.phamVi !== 'D4_SOURCE_EVIDENCE_ONLY_NO_Q10_BALANCE_OR_DATE_VERDICT' ||
    b.soLanTinhYeuToNgay !== 1 ||
    b.q10.phamVi !== 'CHUNG_CU_LICH_Q10_PC15_PC16_PC27_CHUA_PHO_CHU_Q11' ||
    b.q11.phamVi !== 'Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION' ||
    b.q11.theoMuc.length !== 73
  )
    throw new Error('Q10 PC04/05/06: chỉ đọc kernel nguồn Q10/Q11 chưa có kết luận');
  const rows: ChungCuPC04PC06NgoaiLeNguonTheoNgay['tamMucQ11'][number][] = [];
  for (const m of MUC) {
    const id = 'Q11:SECTION_' + m.no;
    const source = layNguyenVanHanMucQ11(id);
    const row = b.q11.theoMuc[m.no - 1];
    const cert = row?.chungNhanTronMenhDeNguon;
    if (
      source?.tieuDeHan !== m.name ||
      source.trangHanMoDau !== m.han ||
      row?.maMucNguon !== id ||
      row.tenHan !== m.name ||
      cert?.maMucNguon !== id ||
      cert.tenHan !== m.name ||
      cert.trangHanMoDau !== m.han ||
      cert.trangViet !== m.viet ||
      !cert.daKhoaVanBanHaiChungBan ||
      cert.cacMenhDeNen.length !== m.yi ||
      cert.cacMenhDeKy.length !== m.ji ||
      cert.soMenhDeKyGoc !== m.ji ||
      cert.duocKetLuanNgay !== false ||
      !source.nenHan?.startsWith('宜') ||
      !source.kyHan?.startsWith('忌') ||
      (m.no === 31 && cert.cacMenhDeKy.at(-1)?.chuHan !== '申日') ||
      (m.no === 49 &&
        (cert.cacMenhDeKy.at(-1)?.chuHan !== '庚日' ||
          cert.cacMenhDeKy.at(-1)?.loai !== 'CAN_NGAY')) ||
      (m.no === 50 &&
        (cert.cacMenhDeKy.at(-1)?.chuHan !== '辛日' ||
          cert.cacMenhDeKy.at(-1)?.loai !== 'CAN_NGAY')) ||
      (m.no === 54 &&
        (cert.cacMenhDeKy.at(-1)?.chuHan !== '甲日' ||
          cert.cacMenhDeKy.at(-1)?.loai !== 'CAN_NGAY')) ||
      (m.no === 53 && !cert.cacMenhDeNen.some((x) => x.chuHan === '母倉'))
    )
      throw new Error('Q10 PC04/05/06: chứng từ Q11 sai trang, mệnh đề, ngày cố định hoặc 母倉');
    for (const [original, tokens] of [
      [source.nenHan, cert.cacMenhDeNen.map((x) => x.chuHan)],
      [source.kyHan, cert.cacMenhDeKy.map((x) => x.chuHan)],
    ] as const) {
      let start = 1;
      for (const tok of tokens) {
        const at = original.indexOf(tok, start);
        if (at < 0) throw new Error('Q10 PC04/05/06: giả thứ tự token Hán Nghi/Kị');
        start = at + tok.length;
      }
    }
    rows.push({
      maMucNguon: id,
      tenHan: m.name,
      trangViet: m.viet,
      trangHanMoDau: m.han,
      soNghiGoc: m.yi,
      soKyGoc: m.ji,
      soKyDocDuoc: cert.cacMenhDeKy.filter((x) => x.ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU').length,
      nghiNguon: cert.cacMenhDeNen.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      kyNguon: cert.cacMenhDeKy.map((x) => ({ chuHan: x.chuHan, ketQua: x.ketQuaDieuKien })),
      daKhoaVanBanHaiChungBan: true,
    });
  }
  return {
    ngayDanSu: b.q10.ngay.ngayDanSu,
    phamVi: 'Q10_PC04_05_06_NGUON_GIU_KY_CHUA_CO_ORACLE_CAN_CAT_HUNG',
    baKhoan: [
      {
        maKhoan: 'Q10:PHO_CHU_04',
        trangHanQ10: '73b',
        trangVietQ10: 835,
        phepCanNguon: 'CAT_THANG_HUNG_THEO_NEN',
        ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY',
        daKhoaCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
        duocPhepBoChuKy: false,
      },
      {
        maKhoan: 'Q10:PHO_CHU_05',
        trangHanQ10: '74a',
        trangVietQ10: 835,
        phepCanNguon: 'CAT_HUNG_CAN_BANG_KHONG_CHU',
        ngoaiLe: 'GAP_DUC_VAN_KY_THI_GIU_KY',
        daKhoaCanBang: 'CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10',
        duocPhepBoChuKy: false,
      },
      {
        maKhoan: 'Q10:PHO_CHU_06',
        trangHanQ10: '74a',
        trangVietQ10: 835,
        nguonCatThan: '徳合赦願月恩四相時徳等日',
        danhSachTamLa: [
          'Q11:SECTION_28',
          'Q11:SECTION_31',
          'Q11:SECTION_49',
          'Q11:SECTION_50',
          'Q11:SECTION_51',
          'Q11:SECTION_52',
          'Q11:SECTION_53',
          'Q11:SECTION_54',
        ],
        chuHanQ10DungDiDanh: '醖釀',
        chuHanQ11DungDiDanh: '醞釀',
        ngoaiLe: ['GAP_DUC_VAN_KY_THI_GIU_KY', 'THEO_KY_KHONG_THEO_NEN_THI_GIU_KY'],
        tinhTrangCatThan: 'CHUA_CO_ORACLE_Q10_CAT_THAN_DU_DIEU_KIEN',
        tinhTrangNgoaiLe: 'CHUA_CO_ORACLE_DUC_VAN_KY_VA_THEO_KY',
        duocPhepBoChuKy: false,
      },
    ],
    tamMucQ11: rows,
    duocKetLuanNgay: false,
  };
}
