import type { ChungCuTuongChuQ33Api, MenhDeTuTaoQ33Api } from './q33-source-evidence';

/**
 * D1.5/Q33 original-source classification ONLY.
 * No birth year, DOB, direction degree, calendar date or Xi/Ji.
 */
export type YeuCauPhanLoaiTuTaoQ33 =
  | { loai: 'LAM_MOI' }
  | {
      loai: 'SUA_NHA_DANG_O';
      viTriTuSua?: 'PHIA_SAU' | 'PHIA_TRUOC' | 'KHAC';
      nhaHaiPhia?: boolean;
    };

export interface KetQuaPhanLoaiTuTaoQ33Api {
  quyen: 33;
  phamVi: 'CHI_PHAN_LOAI_MENH_DE_TU_TAO_KHONG_CHON_NGAY';
  tinhHuongNguon:
    | 'KHAI_SON_LAP_HUONG_MOI'
    | 'TU_SON_NHA_CU_PHIA_SAU'
    | 'TU_HUONG_NHA_CU_PHIA_TRUOC'
    | 'CHUA_KHOA_PHAM_VI_THUC_TE';
  maMenhDePhaiDoc: readonly string[];
  soMenhDePhaiDoc: number;
  menhDeNguonPhaiDoc: readonly MenhDeTuTaoQ33Api[];
  thieuNguCanh: readonly string[];
  canBoSungNguonQ2Q3Q8Q10: true;
  duocPhepKetLuanNgay: false;
}

function laObj(x: unknown): x is Record<string, unknown> {
  return x !== null && typeof x === 'object' && !Array.isArray(x);
}

/**
 * Independent structural anti-tamper check against the already source-verified
 * GET Q33 catalogue, NOT a second calendar/day evaluator.
 */
export function kiemTraPhanLoaiTuTaoQ33(
  raw: unknown,
  request: YeuCauPhanLoaiTuTaoQ33,
  source: ChungCuTuongChuQ33Api,
): raw is KetQuaPhanLoaiTuTaoQ33Api {
  if (!laObj(raw)) return false;
  const keys = [
    'quyen',
    'phamVi',
    'tinhHuongNguon',
    'maMenhDePhaiDoc',
    'soMenhDePhaiDoc',
    'menhDeNguonPhaiDoc',
    'thieuNguCanh',
    'canBoSungNguonQ2Q3Q8Q10',
    'duocPhepKetLuanNgay',
  ];
  if (
    Object.keys(raw).length !== keys.length ||
    Object.keys(raw).some((key) => !keys.includes(key)) ||
    raw.quyen !== 33 ||
    raw.phamVi !== 'CHI_PHAN_LOAI_MENH_DE_TU_TAO_KHONG_CHON_NGAY' ||
    raw.canBoSungNguonQ2Q3Q8Q10 !== true ||
    raw.duocPhepKetLuanNgay !== false ||
    !Array.isArray(raw.maMenhDePhaiDoc) ||
    !Array.isArray(raw.menhDeNguonPhaiDoc) ||
    !Array.isArray(raw.thieuNguCanh)
  )
    return false;

  let expectedKind: KetQuaPhanLoaiTuTaoQ33Api['tinhHuongNguon'];
  let expectedIds: string[];
  let expectedMissing: string[] = [];
  if (request.loai === 'LAM_MOI') {
    expectedKind = 'KHAI_SON_LAP_HUONG_MOI';
    expectedIds = ['Q33:KHAI_SON_LAP_HUONG:MOI'];
  } else if (!request.viTriTuSua || request.viTriTuSua === 'KHAC') {
    expectedKind = 'CHUA_KHOA_PHAM_VI_THUC_TE';
    expectedIds = [];
    expectedMissing = ['viTriTuSua'];
  } else {
    const rear = request.viTriTuSua === 'PHIA_SAU';
    expectedKind = rear ? 'TU_SON_NHA_CU_PHIA_SAU' : 'TU_HUONG_NHA_CU_PHIA_TRUOC';
    expectedIds = [
      rear ? 'Q33:TU_SON:SAU_NHA_CU' : 'Q33:TU_HUONG:TRUOC_NHA_CU',
      'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
      ...(request.nhaHaiPhia ? ['Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU'] : []),
      rear ? 'Q33:TU_SON:TAM_SAT_O_HUONG' : 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
    ];
  }
  if (
    raw.tinhHuongNguon !== expectedKind ||
    raw.soMenhDePhaiDoc !== expectedIds.length ||
    JSON.stringify(raw.maMenhDePhaiDoc) !== JSON.stringify(expectedIds) ||
    JSON.stringify(raw.thieuNguCanh) !== JSON.stringify(expectedMissing) ||
    raw.menhDeNguonPhaiDoc.length !== expectedIds.length
  )
    return false;
  for (let index = 0; index < expectedIds.length; index++) {
    const expected = source.menhDeTuTao.find((row) => row.id === expectedIds[index]);
    if (!expected || JSON.stringify(raw.menhDeNguonPhaiDoc[index]) !== JSON.stringify(expected))
      return false;
  }
  return true;
}

export async function traPhamViNguonTuTaoQ33(
  input: YeuCauPhanLoaiTuTaoQ33,
  source: ChungCuTuongChuQ33Api,
  signal?: AbortSignal,
): Promise<KetQuaPhanLoaiTuTaoQ33Api> {
  const response = await fetch('/book/volumes/33/construction-source-scope', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
    signal,
  });
  if (!response.ok) {
    throw new Error('Không tra được mệnh đề tu tạo Quyển 33 (HTTP ' + response.status + ')');
  }
  const raw: unknown = await response.json();
  if (!kiemTraPhanLoaiTuTaoQ33(raw, input, source)) {
    throw new Error('Mệnh đề tu tạo Q33 trả về sai chứng bản hoặc giả phép chọn ngày');
  }
  return raw;
}
