import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { BieuThucDieuKienNguon, docBieuThucDieuKienNguon } from './source-condition';

/**
 * One syntax family across §6, §9, §12, §46.
 * "又 A 與 B 併者" keeps BOTH distinct original source groups.
 * The original text has no commas to decide AND/OR within either group:
 * these grouped terms are NOT independent 宜 predicates.
 */
export interface NhomCauGhepNguonQ11 {
  chuHan: string;
  cacThanhPhanHan: readonly string[];
  viTriTrongDoanNen: number;
}

export interface CauGhepNguonQ11 {
  maMucNguon: string;
  tenHan: string;
  trangViet: number;
  trangHanMoDau: string;
  phiaVanBanHan: 'YI';
  chuHanNguon: string;
  viTriTrongDoanNen: number;
  nhomTruoc: NhomCauGhepNguonQ11;
  nhomSau: NhomCauGhepNguonQ11;
  dauHieuGhep: '又_與_併者';
  dieuKien: Readonly<BieuThucDieuKienNguon>;
  ketQuaDieuKien: 'CHUA_DU_CHUNG_CU';
  phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM';
  duocKetLuanNgay: false;
}

interface MauNguon {
  maMucNguon: string;
  tenHan: string;
  trangViet: number;
  trangHanMoDau: string;
  chuHanNguon: string;
  nhomTruoc: readonly string[];
  nhomSau: readonly string[];
}

/** Four independently read Vietnamese printed pages + WYG 011 pins.
 *  The user-supplied PDF p845/846/847/856 was opened at PDF page 852/853/854/863.
 *  This locks source structure only, not Yi application or Q10 exceptions. */
const MAU_CAU_GHEP: readonly MauNguon[] = [
  {
    maMucNguon: 'Q11:SECTION_06',
    tenHan: '頒詔',
    trangViet: 845,
    trangHanMoDau: '7b',
    chuHanNguon: '又天恩與驛馬天馬建日併者',
    nhomTruoc: ['天恩'],
    nhomSau: ['驛馬', '天馬', '建日'],
  },
  {
    maMucNguon: 'Q11:SECTION_09',
    tenHan: '詔命公卿招賢',
    trangViet: 846,
    trangHanMoDau: '8a',
    chuHanNguon: '又月恩四相時徳吉期天喜與驛馬天馬併者',
    nhomTruoc: ['月恩', '四相', '時徳', '吉期', '天喜'],
    nhomSau: ['驛馬', '天馬'],
  },
  {
    maMucNguon: 'Q11:SECTION_12',
    tenHan: '宣政事',
    trangViet: 847,
    trangHanMoDau: '9a',
    chuHanNguon: '又天恩與驛馬天馬建日併者',
    nhomTruoc: ['天恩'],
    nhomSau: ['驛馬', '天馬', '建日'],
  },
  {
    maMucNguon: 'Q11:SECTION_46',
    tenHan: '修倉庫',
    trangViet: 856,
    trangHanMoDau: '19a',
    chuHanNguon: '又收日母倉六合五富天倉與月徳四相時徳開日併者',
    nhomTruoc: ['收日', '母倉', '六合', '五富', '天倉'],
    nhomSau: ['月徳', '四相', '時徳', '開日'],
  },
];

/** Require the exact Hán phrase and its original grammar-ledger offset.
 *  Never derive lexical operands from the legacy 614 code rules. */
function bienDichCauGhepNguon(mau: Readonly<MauNguon>): CauGhepNguonQ11 {
  const original = layNguyenVanHanMucQ11(mau.maMucNguon);
  const syntax = layDauHieuNguPhapHanMucQ11(mau.maMucNguon);
  const marker = syntax?.dauHieu.filter(
    (x) => x.loai === 'TO_HOP_DIEU_KIEN_VOI_NHAU' && x.phia === 'YI',
  );
  const before = mau.nhomTruoc.join('');
  const after = mau.nhomSau.join('');
  if (
    !original ||
    original.tieuDeHan !== mau.tenHan ||
    original.trangHanMoDau !== mau.trangHanMoDau ||
    !original.nenHan ||
    !mau.nhomTruoc.length ||
    !mau.nhomSau.length ||
    [...mau.nhomTruoc, ...mau.nhomSau].some((x) => !x.trim()) ||
    mau.chuHanNguon !== '又' + before + '與' + after + '併者' ||
    marker?.length !== 1 ||
    marker[0]?.chuHanNguon !== mau.chuHanNguon ||
    original.nenHan.slice(marker[0].viTri, marker[0].viTri + mau.chuHanNguon.length) !==
      mau.chuHanNguon
  ) {
    throw new Error('Q11 câu ghép 又/與/併 không khớp nguồn Hán, nhóm chữ hoặc offset');
  }

  const pos = marker[0].viTri;
  const dieuKien: BieuThucDieuKienNguon = {
    loai: 'VA',
    cac: [
      { loai: 'CHUA_KHOA', maDieuKienNguon: mau.maMucNguon + ':NHOM_TRUOC' },
      { loai: 'CHUA_KHOA', maDieuKienNguon: mau.maMucNguon + ':NHOM_SAU' },
    ],
  };
  const ketQuaDieuKien = docBieuThucDieuKienNguon(dieuKien, {});
  if (ketQuaDieuKien !== 'CHUA_DU_CHUNG_CU') {
    throw new Error('Q11 không được kết luận câu ghép khi chưa có oracle từng nhóm');
  }
  return {
    maMucNguon: mau.maMucNguon,
    tenHan: mau.tenHan,
    trangViet: mau.trangViet,
    trangHanMoDau: mau.trangHanMoDau,
    phiaVanBanHan: 'YI',
    chuHanNguon: mau.chuHanNguon,
    viTriTrongDoanNen: pos,
    nhomTruoc: {
      chuHan: before,
      cacThanhPhanHan: [...mau.nhomTruoc],
      viTriTrongDoanNen: pos + 1,
    },
    nhomSau: {
      chuHan: after,
      cacThanhPhanHan: [...mau.nhomSau],
      viTriTrongDoanNen: pos + 1 + before.length + 1,
    },
    dauHieuGhep: '又_與_併者',
    dieuKien,
    ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    phamVi: 'CU_PHAP_GHEP_HAN_CHUA_KHOA_TOAN_TU_TRONG_NHOM',
    duocKetLuanNgay: false,
  };
}

const CAU_GHEP_DA_DOC: ReadonlyMap<string, readonly CauGhepNguonQ11[]> = new Map(
  MAU_CAU_GHEP.map((mau) => [mau.maMucNguon, Object.freeze([bienDichCauGhepNguon(mau)])]),
);

/** ALL 73 source headings have this shape; missing source clauses are [], not
 * an inference of no Yi/Ji or confirmation of complete book evidence. */
export function layCauGhepNguonQ11(maMucNguon: string): readonly CauGhepNguonQ11[] {
  return CAU_GHEP_DA_DOC.get(maMucNguon) ?? [];
}
