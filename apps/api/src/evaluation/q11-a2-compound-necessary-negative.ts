import { NGUYEN_VAN_HAN_73_MUC_Q11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layCauGhepNguonQ11 } from './q11-compound-source-proposition';
import type { BoChungCuQ10Q11TheoNgay } from './q10-q11-source-day-bundle';
import type { NgayDanSu } from '../calendar/civil-date';

/**
 * Book Q11 §§6 and 12: "又天恩與驛馬天馬建日併者".
 * Source grammar requires 天恩 PLUS a second group. Independent Q11 §11
 * source-day clause 天恩 has a tested Q5 factor formula. When that
 * prerequisite is certainly ABSENT, the whole conjunction certainly fails.
 *
 * When 天恩 matches, other group's internal operators remain unparsed:
 * DO NOT claim source Yi, annotated Yi or a suitable civil date.
 */
export interface ChungCuAmTinhToHopThienAnA2 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_06' | 'Q11:SECTION_12';
  maMucChungThanhPhan: 'Q11:SECTION_11';
  trangVietMuc: 845 | 847;
  trangVietChungThanhPhan: 847;
  chuHanGhep: '又天恩與驛馬天馬建日併者';
  chuHanCanThiet: '天恩';
  canThiet: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaToHop: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaToanMuc: 'CHUA_DU_CHUNG_CU';
  phamVi: 'ONLY_SOURCE_NECESSARY_NEGATIVE_Q11_06_12_NO_YI_VERDICT';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

/** Consumer of one existing 73-section source-day bundle. Non-trivial
 * source negative for sections without legacy verticals; never re-calculate
 * factors or override the core shared source certificate.
 */
export function phuDinhToHopThienAnCuaMuc6Va12A2(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay'>>,
): readonly Readonly<ChungCuAmTinhToHopThienAnA2>[] {
  const ngay = bundle.q10.ngay.ngayDanSu;
  const muiGio = bundle.q10.ngay.muiGio;
  const target = bundle.q11.theoMuc[10];
  const certificate = target?.chungNhanTronMenhDeNguon;
  const original = NGUYEN_VAN_HAN_73_MUC_Q11[10];
  const checked = certificate?.cacMenhDeNen.filter((x) => x.chuHan === '天恩') ?? [];
  if (
    !muiGio.trim() ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.theoMuc.length !== 73 ||
    original?.maMucNguon !== 'Q11:SECTION_11' ||
    original.nenHan !== '宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日' ||
    target?.maMucNguon !== original.maMucNguon ||
    certificate?.maMucNguon !== original.maMucNguon ||
    certificate.chuHanNen !== original.nenHan ||
    certificate.daKhoaVanBanHaiChungBan !== true ||
    certificate.trangViet !== 847 ||
    checked.length !== 1 ||
    checked[0]?.loai !== 'YEU_TO' ||
    certificate.duocKetLuanNgay !== false
  ) {
    throw new Error('A2: thiếu chứng thư 天恩 §11 cùng ngày theo bảng Q5 đã kiểm');
  }
  const prerequisite = checked[0].ketQuaDieuKien;
  if (
    prerequisite !== 'KHOP_DIEU_KIEN' &&
    prerequisite !== 'KHONG_KHOP_DIEU_KIEN' &&
    prerequisite !== 'CHUA_DU_CHUNG_CU'
  ) {
    throw new Error('A2: 天恩 đã bị biến thành kết quả ngoài miền nguồn');
  }
  return Object.freeze(
    (
      [
        ['Q11:SECTION_06', 845],
        ['Q11:SECTION_12', 847],
      ] as const
    ).map(([id, trang]): Readonly<ChungCuAmTinhToHopThienAnA2> => {
      const index = Number(id.slice(-2)) - 1;
      const row = bundle.q11.theoMuc[index];
      const original = NGUYEN_VAN_HAN_73_MUC_Q11[index];
      const clauses = layCauGhepNguonQ11(id);
      const joined = clauses[0];
      if (
        row?.maMucNguon !== id ||
        original?.maMucNguon !== id ||
        original.nenHan?.includes('又天恩與驛馬天馬建日併者') !== true ||
        joined?.chuHanNguon !== '又天恩與驛馬天馬建日併者' ||
        joined.nhomTruoc.chuHan !== '天恩' ||
        joined.nhomTruoc.cacThanhPhanHan.join('') !== '天恩' ||
        joined.nhomSau.cacThanhPhanHan.join('') !== '驛馬天馬建日' ||
        joined.trangViet !== trang ||
        row.menhDeToHop.length !== 1 ||
        row.menhDeToHop[0]?.chuHanNguon !== joined.chuHanNguon ||
        row.daKhoaToanBoMucQ11 !== false
      ) {
        throw new Error('A2: nguồn 又天恩與 nhóm YI §6/12 bị thay hoặc tách giả');
      }
      return Object.freeze({
        ngayDanSu: ngay,
        muiGio,
        maMucNguon: id,
        maMucChungThanhPhan: 'Q11:SECTION_11' as const,
        trangVietMuc: trang,
        trangVietChungThanhPhan: 847 as const,
        chuHanGhep: '又天恩與驛馬天馬建日併者' as const,
        chuHanCanThiet: '天恩' as const,
        canThiet: prerequisite,
        ketQuaToHop:
          prerequisite === 'KHONG_KHOP_DIEU_KIEN'
            ? ('KHONG_KHOP_DIEU_KIEN' as const)
            : ('CHUA_DU_CHUNG_CU' as const),
        ketQuaToanMuc: 'CHUA_DU_CHUNG_CU' as const,
        phamVi: 'ONLY_SOURCE_NECESSARY_NEGATIVE_Q11_06_12_NO_YI_VERDICT' as const,
        duocPhepPhoChu: false as const,
        duocKetLuanNgay: false as const,
      });
    }),
  );
}

/**
 * §9 詔命公卿招賢, Vietnamese T1 printed p846/PDF853,
 * Hán WYG_011-8a:
 * 又月恩四相時徳吉期天喜與驛馬天馬併者.
 *
 * §10 舉正直, same Vietnamese printed p846/PDF853, Hán WYG_011-8b,
 * contains ALL FIVE first-group names as distinct original Yi atoms.
 * If every first-group source atom is provably FALSE on the SAME real day,
 * the "又…併者" clause cannot match regardless of the inner operator.
 * Any match or UNKNOWN still leaves the whole conjunction UNKNOWN.
 */
export interface ChungCuAmTinhToHopNamYeuToMuc9A2 {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_09';
  maMucChungThanhPhan: 'Q11:SECTION_10';
  trangViet: 846;
  chuHanGhep: '又月恩四相時徳吉期天喜與驛馬天馬併者';
  cacThanhPhanCanThiet: readonly Readonly<{
    chuHan: '月恩' | '四相' | '時徳' | '吉期' | '天喜';
    ketQua: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  }>[];
  ketQuaToHop: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  phamVi: 'SOURCE_NEGATIVE_ONLY_WHEN_ALL_FIVE_MISSING_NO_INNER_OPERATOR_ASSUMPTION';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function phuDinhToHopNamYeuToMuc9A2(
  bundle: Readonly<Pick<BoChungCuQ10Q11TheoNgay, 'q10' | 'q11' | 'soLanTinhYeuToNgay'>>,
): Readonly<ChungCuAmTinhToHopNamYeuToMuc9A2> {
  const ngay = bundle.q10.ngay.ngayDanSu;
  const muiGio = bundle.q10.ngay.muiGio;
  const source = NGUYEN_VAN_HAN_73_MUC_Q11[8];
  const originalWitness = bundle.q11.theoMuc[8];
  const independent = NGUYEN_VAN_HAN_73_MUC_Q11[9];
  const independentWitness = bundle.q11.theoMuc[9]?.chungNhanTronMenhDeNguon;
  const group = layCauGhepNguonQ11('Q11:SECTION_09')[0];
  const members = ['月恩', '四相', '時徳', '吉期', '天喜'] as const;
  if (
    !muiGio.trim() ||
    bundle.soLanTinhYeuToNgay !== 1 ||
    bundle.q11.theoMuc.length !== 73 ||
    source?.maMucNguon !== 'Q11:SECTION_09' ||
    source.nenHan?.includes('又月恩四相時徳吉期天喜與驛馬天馬併者') !== true ||
    originalWitness?.maMucNguon !== source.maMucNguon ||
    originalWitness.menhDeToHop.length !== 1 ||
    originalWitness.menhDeToHop[0]?.chuHanNguon !== '又月恩四相時徳吉期天喜與驛馬天馬併者' ||
    group?.chuHanNguon !== '又月恩四相時徳吉期天喜與驛馬天馬併者' ||
    group.nhomTruoc.cacThanhPhanHan.join('') !== '月恩四相時徳吉期天喜' ||
    group.nhomSau.cacThanhPhanHan.join('') !== '驛馬天馬' ||
    independent?.maMucNguon !== 'Q11:SECTION_10' ||
    independent.nenHan !== '宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日建日吉期天喜開日' ||
    independentWitness?.maMucNguon !== independent.maMucNguon ||
    independentWitness.chuHanNen !== independent.nenHan ||
    independentWitness.daKhoaVanBanHaiChungBan !== true ||
    independentWitness.trangViet !== 846 ||
    independentWitness.duocKetLuanNgay !== false
  ) {
    throw new Error('A2: §9/§10 thiếu chứng cứ độc lập năm yếu tố nhóm trước');
  }
  const evidence = members.map((name) => {
    const matched = independentWitness.cacMenhDeNen.filter((x) => x.chuHan === name);
    if (matched.length !== 1 || matched[0]?.loai !== 'YEU_TO') {
      throw new Error('A2: §10 mất tên nguyên nguồn ' + name);
    }
    return Object.freeze({ chuHan: name, ketQua: matched[0].ketQuaDieuKien });
  });
  const definitelyNone = evidence.every((x) => x.ketQua === 'KHONG_KHOP_DIEU_KIEN');
  return Object.freeze({
    ngayDanSu: ngay,
    muiGio,
    maMucNguon: 'Q11:SECTION_09',
    maMucChungThanhPhan: 'Q11:SECTION_10',
    trangViet: 846,
    chuHanGhep: '又月恩四相時徳吉期天喜與驛馬天馬併者',
    cacThanhPhanCanThiet: Object.freeze(evidence),
    ketQuaToHop: definitelyNone ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
    phamVi: 'SOURCE_NEGATIVE_ONLY_WHEN_ALL_FIVE_MISSING_NO_INNER_OPERATOR_ASSUMPTION',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  });
}
