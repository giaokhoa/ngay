import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';

/**
 * Book-led expression algebra shared by ALL original Q11 sections.
 * This is a SOURCE PREDICATE engine, not a recommendation/day evaluator.
 * False means only "this one predicate is not matched" — NEVER "not Ji".
 */
export type BieuThucDieuKienNguonQ11 =
  | { loai: 'CAN_NGAY'; can: ThienCan }
  | { loai: 'CHI_NGAY'; chi: DiaChi }
  | { loai: 'VA'; cac: readonly BieuThucDieuKienNguonQ11[] }
  | { loai: 'HOAC'; cac: readonly BieuThucDieuKienNguonQ11[] }
  | { loai: 'CHUA_KHOA'; maDieuKienNguon: string };

export type KetQuaDieuKienNguonQ11 = 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';

export interface BoiCanhDieuKienNguonQ11 {
  canChiNgay?: Readonly<CanChi>;
}

/** Three-valued strong Kleene logic; UNKNOWN cannot be cast to true. */
export function docBieuThucDieuKienNguonQ11(
  expr: Readonly<BieuThucDieuKienNguonQ11>,
  context: Readonly<BoiCanhDieuKienNguonQ11>,
): KetQuaDieuKienNguonQ11 {
  switch (expr.loai) {
    case 'CAN_NGAY':
      return !context.canChiNgay
        ? 'CHUA_DU_CHUNG_CU'
        : context.canChiNgay.can === expr.can
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    case 'CHI_NGAY':
      return !context.canChiNgay
        ? 'CHUA_DU_CHUNG_CU'
        : context.canChiNgay.chi === expr.chi
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    case 'CHUA_KHOA':
      if (!expr.maDieuKienNguon.trim()) {
        throw new Error('Biểu thức chưa khóa nguồn thiếu mã định danh');
      }
      return 'CHUA_DU_CHUNG_CU';
    case 'VA':
    case 'HOAC': {
      if (!expr.cac.length) throw new Error('Biểu thức Q11 không thể ghép tập rỗng');
      const values = expr.cac.map((child) => docBieuThucDieuKienNguonQ11(child, context));
      if (expr.loai === 'VA') {
        if (values.includes('KHONG_KHOP_DIEU_KIEN')) return 'KHONG_KHOP_DIEU_KIEN';
        if (values.every((x) => x === 'KHOP_DIEU_KIEN')) return 'KHOP_DIEU_KIEN';
        return 'CHUA_DU_CHUNG_CU';
      }
      if (values.includes('KHOP_DIEU_KIEN')) return 'KHOP_DIEU_KIEN';
      if (values.every((x) => x === 'KHONG_KHOP_DIEU_KIEN')) return 'KHONG_KHOP_DIEU_KIEN';
      return 'CHUA_DU_CHUNG_CU';
    }
  }
}

/**
 * Subactivity is a part of the book clause, not a separate vertical.
 * Original side YI/JI is NOT an executable final Yi or Ji on a civil date.
 */
export interface MenhDeCoPhamViNguonQ11 {
  maMucNguon: string;
  tenViecConHan: '襲爵受封' | '開渠' | '穿井' | '補垣';
  phiaVanBanHan: 'YI' | 'JI';
  chuHanNguon: string;
  viTriTrongDoan: number;
  dauHieuPhamVi: '止宜' | '止忌';
  dieuKien: Readonly<BieuThucDieuKienNguonQ11>;
  phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC';
}

export interface ChungCuMenhDeCoPhamViNguonQ11 extends MenhDeCoPhamViNguonQ11 {
  ketQuaDieuKien: KetQuaDieuKienNguonQ11;
  duocKetLuanNgay: false;
}

const CAN_HAN: Readonly<Record<string, ThienCan>> = {
  甲: ThienCan.GIAP,
  乙: ThienCan.AT,
  丙: ThienCan.BINH,
  丁: ThienCan.DINH,
  戊: ThienCan.MAU,
  己: ThienCan.KY,
  庚: ThienCan.CANH,
  辛: ThienCan.TAN,
  壬: ThienCan.NHAM,
  癸: ThienCan.QUY,
};
const CHI_HAN: Readonly<Record<string, DiaChi>> = {
  子: DiaChi.TY,
  丑: DiaChi.SUU,
  寅: DiaChi.DAN,
  卯: DiaChi.MAO,
  辰: DiaChi.THIN,
  巳: DiaChi.TI,
  午: DiaChi.NGO,
  未: DiaChi.MUI,
  申: DiaChi.THAN,
  酉: DiaChi.DAU,
  戌: DiaChi.TUAT,
  亥: DiaChi.HOI,
};

function docCauCoPhamVi(
  maMucNguon: string,
  original: string,
  position: number,
  raw: string,
  phia: 'YI' | 'JI',
): MenhDeCoPhamViNguonQ11 {
  if (original.slice(position, position + raw.length) !== raw) {
    throw new Error('Mệnh đề có phạm vi không khớp offset nguyên văn Hán Q11');
  }
  // Common source grammar: a named subactivity, possibly with an atomic
  // calendar stem/branch. A suffix WITHOUT a calendar token is UNKNOWN,
  // never an unconditional Yi/Ji even if its Yi/Ji source side is known.
  const pair = /^([甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥])日止忌(開渠|穿井)$/u.exec(raw);
  const only = /^(止宜襲爵受封|止忌補垣)$/u.exec(raw);
  if (!pair && !only) throw new Error('Chưa có phương pháp đọc nguồn Hán 止宜/止忌');
  if (pair) {
    if (phia !== 'JI') throw new Error('Điều kiện giới hạn 止忌 sai phía trong Q11');
    const token = pair[1]!;
    const subactivity = pair[2] as '開渠' | '穿井';
    const stem = CAN_HAN[token];
    const branch = CHI_HAN[token];
    if (Boolean(stem) === Boolean(branch)) {
      throw new Error('Nguồn 止忌 phải nêu đúng một Can hoặc Chi ngày');
    }
    return {
      maMucNguon,
      tenViecConHan: subactivity,
      phiaVanBanHan: phia,
      chuHanNguon: raw,
      viTriTrongDoan: position,
      dauHieuPhamVi: '止忌',
      dieuKien: stem ? { loai: 'CAN_NGAY', can: stem } : { loai: 'CHI_NGAY', chi: branch! },
      phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
    };
  }
  const subactivity = raw === '止宜襲爵受封' ? '襲爵受封' : '補垣';
  const requiredSide = raw.startsWith('止宜') ? 'YI' : 'JI';
  if (phia !== requiredSide) throw new Error('Nguồn giới hạn việc con sai phía 宜/忌');
  return {
    maMucNguon,
    tenViecConHan: subactivity,
    phiaVanBanHan: phia,
    chuHanNguon: raw,
    viTriTrongDoan: position,
    dauHieuPhamVi: requiredSide === 'YI' ? '止宜' : '止忌',
    dieuKien: { loai: 'CHUA_KHOA', maDieuKienNguon: maMucNguon + ':' + subactivity },
    phamVi: 'CAU_HAN_CO_PHAM_VI_CHUA_KHOA_NGU_NGHIA_TOAN_MUC',
  };
}

/**
 * This is ONE original Hán grammatical family across THREE original
 * Q11 sections, not three subactivity evaluators or a 39th vertical.
 * If any pinned text changes or a recognized marker is lost, fail closed.
 */
function lapMucCauNguon(
  maMucNguon: string,
  expected: readonly string[],
): readonly MenhDeCoPhamViNguonQ11[] {
  const source = layNguyenVanHanMucQ11(maMucNguon);
  const grammar = layDauHieuNguPhapHanMucQ11(maMucNguon);
  if (!source || !grammar || !source.tieuDeHan) {
    throw new Error('Thiếu danh tính mục nguyên thư Q11 có phạm vi việc con');
  }
  const clauses = grammar.dauHieu
    .filter((m) => m.loai === 'GIOI_HAN_CHI_RIENG_VIEC' && (m.phia === 'JI' || m.phia === 'YI'))
    .map((m) =>
      docCauCoPhamVi(
        maMucNguon,
        m.phia === 'YI' ? source.nenHan! : source.kyHan,
        m.viTri,
        m.chuHanNguon,
        m.phia as 'YI' | 'JI',
      ),
    );
  if (
    clauses.length !== expected.length ||
    clauses.some((x, i) => x.chuHanNguon !== expected[i]) ||
    new Set(clauses.map((x) => x.phiaVanBanHan + '/' + x.viTriTrongDoan)).size !== clauses.length
  ) {
    throw new Error('Q11 không còn đủ mệnh đề gốc có giới hạn việc con');
  }
  return Object.freeze(clauses);
}
const CAU_CO_PHAM_VI: ReadonlyMap<string, readonly MenhDeCoPhamViNguonQ11[]> = new Map([
  ['Q11:SECTION_08', lapMucCauNguon('Q11:SECTION_08', ['止宜襲爵受封'])],
  ['Q11:SECTION_56', lapMucCauNguon('Q11:SECTION_56', ['壬日止忌開渠', '卯日止忌穿井'])],
  ['Q11:SECTION_58', lapMucCauNguon('Q11:SECTION_58', ['止忌補垣'])],
]);

export function layCauNguonCoPhamViQ11(maMucNguon: string): readonly MenhDeCoPhamViNguonQ11[] {
  return CAU_CO_PHAM_VI.get(maMucNguon) ?? [];
}

export function danhGiaCauNguonCoPhamViQ11(
  maMucNguon: string,
  context: Readonly<BoiCanhDieuKienNguonQ11>,
): readonly ChungCuMenhDeCoPhamViNguonQ11[] {
  return layCauNguonCoPhamViQ11(maMucNguon).map((source) => ({
    ...source,
    ketQuaDieuKien: docBieuThucDieuKienNguonQ11(source.dieuKien, context),
    duocKetLuanNgay: false as const,
  }));
}
