/** A source-reader contract, NOT a civil-day Yi/Ji, DOB or selection service. */
export interface DongBangTuongChuQ33Api {
  namSinhCanChi: string;
  canChiDuocNeuLaKi: string;
  trangInViet: 739 | 740;
  trangPdfViet: 742 | 743;
  thamChieu: {
    loaiNguon: string;
    tap: number;
    quyen: number;
    trang: number;
    daXacMinh: boolean;
  };
  doiChieuHan: {
    canChiMenhHan: string;
    canChiKiHan: string;
    folio: string;
    trichHan: string;
  } | null;
  thamChieuHan: {
    loaiNguon: string;
    quyen: number;
    muc: string;
    ghiChu?: string;
    daXacMinh: boolean;
  } | null;
  duocPhepKetLuanNgay: false;
}

export interface MenhDeTruocBangQ33Api {
  id: string;
  tenViet: string;
  phamVi: 'NAM_THANG_NGAY_GIO' | 'RIENG_AN_TANG' | 'GIOI_HAN_CUA_BANG_60';
  trangThaiDoiChieu: 'DA_CO_HAI_BAN' | 'HAN_NOI_RO_HON_BAN_VIET';
  trichHan: readonly string[];
  viDu?: { canChiMenh: string; canChiDangXet: string; coTrongBang60: boolean };
  duocPhepKetLuanNgay: false;
}

export interface ChungCuTuongChuQ33Api {
  quyen: 33;
  muc: '論相主';
  tapViet: 2;
  phamVi: 'NGUON_GOC_Q33_CHUA_DU_ORACLE_NGAY';
  soDongBangViet: 60;
  soDongDaDoiChieuHan: 60;
  soMenhDeTruocBang: 4;
  soDongDuocPhepKetLuanNgay: 0;
  soMenhDeDuocPhepKetLuanNgay: 0;
  fingerprintBangVietSha256: string;
  nguonHanSha256: string;
  /** Build source registry fingerprint, separate from whole-day ruleRevision. */
  phienBanKhoNguon: string;
  gioiHan: readonly string[];
  bang60Cap: readonly DongBangTuongChuQ33Api[];
  menhDeTruocBang: readonly MenhDeTruocBangQ33Api[];
  duocPhepKetLuanNgay: false;
}

const PINNED_HAN_SHA = 'adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87';
const PINNED_VIET_SHA = 'cfc18c7c443e89ebee892ca4751bbfe3a44e0115b30deaffef50cce5fd9ca221';
const STABLE_Q33_IDS = [
  'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG',
  'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG',
  'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
  'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI',
] as const;

const CAN_VIET = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;
const CHI_VIET = [
  'Tý',
  'Sửu',
  'Dần',
  'Mão',
  'Thìn',
  'Tị',
  'Ngọ',
  'Mùi',
  'Thân',
  'Dậu',
  'Tuất',
  'Hợi',
] as const;
const CAN_HAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'] as const;
const CHI_HAN = ['子', '丑', '寅', '夘', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'] as const;

function canChiVietDenHan(name: string): string | null {
  const words = name.split(' ');
  if (words.length !== 2) return null;
  const can = CAN_VIET.indexOf(words[0] as (typeof CAN_VIET)[number]);
  const chi = CHI_VIET.indexOf(words[1] as (typeof CHI_VIET)[number]);
  return can < 0 || chi < 0 ? null : CAN_HAN[can]! + CHI_HAN[chi]!;
}

function du60LucThapHoaGiap(name: string): boolean {
  for (let i = 0; i < 60; i++) {
    if (name === CAN_VIET[i % 10] + ' ' + CHI_VIET[i % 12]) return true;
  }
  return false;
}

function laObj(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function kiemTraChungCuTuongChuQ33(data: unknown): data is ChungCuTuongChuQ33Api {
  if (!laObj(data)) return false;
  if (
    data.quyen !== 33 ||
    data.muc !== '論相主' ||
    data.tapViet !== 2 ||
    data.phamVi !== 'NGUON_GOC_Q33_CHUA_DU_ORACLE_NGAY' ||
    data.soDongBangViet !== 60 ||
    data.soDongDaDoiChieuHan !== 60 ||
    data.soMenhDeTruocBang !== 4 ||
    data.soDongDuocPhepKetLuanNgay !== 0 ||
    data.soMenhDeDuocPhepKetLuanNgay !== 0 ||
    data.duocPhepKetLuanNgay !== false ||
    data.nguonHanSha256 !== PINNED_HAN_SHA ||
    typeof data.phienBanKhoNguon !== 'string' ||
    !/^HIEP_KY_SOURCE_REGISTRY_V1:[a-f0-9]{64}$/.test(data.phienBanKhoNguon) ||
    data.fingerprintBangVietSha256 !== PINNED_VIET_SHA ||
    !Array.isArray(data.gioiHan) ||
    data.gioiHan.length < 3 ||
    !data.gioiHan.every((s: unknown) => typeof s === 'string' && s.length > 10) ||
    !Array.isArray(data.bang60Cap) ||
    data.bang60Cap.length !== 60 ||
    !Array.isArray(data.menhDeTruocBang) ||
    data.menhDeTruocBang.length !== 4 ||
    Object.keys(data).some((key) =>
      ['ngayTot', 'ngayXau', 'ngayDanSu', 'ketQuaTuyenChon', 'namSinhCaNhan'].includes(key),
    )
  )
    return false;

  const sourceNames = new Set<string>();
  const hanNames = new Set<string>();
  for (const raw of data.bang60Cap) {
    if (
      !laObj(raw) ||
      !laObj(raw.thamChieu) ||
      !laObj(raw.doiChieuHan) ||
      !laObj(raw.thamChieuHan) ||
      typeof raw.namSinhCanChi !== 'string' ||
      typeof raw.canChiDuocNeuLaKi !== 'string' ||
      !du60LucThapHoaGiap(raw.namSinhCanChi) ||
      !du60LucThapHoaGiap(raw.canChiDuocNeuLaKi) ||
      raw.duocPhepKetLuanNgay !== false ||
      !([739, 740] as readonly unknown[]).includes(raw.trangInViet) ||
      raw.trangPdfViet !== (raw.trangInViet as number) + 3 ||
      raw.thamChieu.loaiNguon !== 'BAN_VIET' ||
      raw.thamChieu.tap !== 2 ||
      raw.thamChieu.quyen !== 33 ||
      raw.thamChieu.trang !== raw.trangInViet ||
      raw.thamChieu.daXacMinh !== true ||
      raw.thamChieuHan.loaiNguon !== 'HAN_BAN' ||
      raw.thamChieuHan.quyen !== 33 ||
      raw.thamChieuHan.muc !== '論相主' ||
      raw.thamChieuHan.daXacMinh !== true ||
      !['WYG_032-38b', 'WYG_032-39a', 'WYG_032-39b'].includes(raw.doiChieuHan.folio as string) ||
      raw.doiChieuHan.canChiMenhHan !== canChiVietDenHan(raw.namSinhCanChi) ||
      raw.doiChieuHan.canChiKiHan !== canChiVietDenHan(raw.canChiDuocNeuLaKi) ||
      raw.doiChieuHan.trichHan !==
        raw.doiChieuHan.canChiMenhHan + '忌' + raw.doiChieuHan.canChiKiHan ||
      raw.thamChieuHan.ghiChu !== raw.doiChieuHan.folio + ': ' + raw.doiChieuHan.trichHan
    ) {
      return false;
    }
    sourceNames.add(raw.namSinhCanChi);
    hanNames.add(raw.canChiDuocNeuLaKi);
  }
  if (sourceNames.size !== 60 || hanNames.size !== 60) return false;
  for (let i = 0; i < data.menhDeTruocBang.length; i++) {
    const row = data.menhDeTruocBang[i];
    if (
      !laObj(row) ||
      row.id !== STABLE_Q33_IDS[i] ||
      row.duocPhepKetLuanNgay !== false ||
      !Array.isArray(row.trichHan) ||
      row.trichHan.length === 0 ||
      row.trichHan.some((x: unknown) => typeof x !== 'string' || !x.length) ||
      !['DA_CO_HAI_BAN', 'HAN_NOI_RO_HON_BAN_VIET'].includes(row.trangThaiDoiChieu as string)
    ) {
      return false;
    }
  }
  const a = data.menhDeTruocBang;
  if (
    !laObj(a[0].viDu) ||
    a[0].viDu.canChiMenh !== 'Giáp Tý' ||
    a[0].viDu.canChiDangXet !== 'Canh Ngọ' ||
    a[0].viDu.coTrongBang60 !== false ||
    !laObj(a[1].viDu) ||
    a[1].viDu.canChiMenh !== 'Giáp Tý' ||
    a[1].viDu.canChiDangXet !== 'Giáp Ngọ' ||
    a[1].viDu.coTrongBang60 !== false ||
    a[2].phamVi !== 'RIENG_AN_TANG' ||
    !laObj(a[2].viDu) ||
    a[2].viDu.canChiMenh !== 'Mậu Ngọ' ||
    a[2].viDu.canChiDangXet !== 'Bính Tý' ||
    a[2].viDu.coTrongBang60 !== true ||
    a[3].trangThaiDoiChieu !== 'HAN_NOI_RO_HON_BAN_VIET'
  )
    return false;
  return true;
}

export async function layChungCuTuongChuQ33(signal?: AbortSignal): Promise<ChungCuTuongChuQ33Api> {
  const response = await fetch('/book/volumes/33/source-evidence', { signal });
  if (!response.ok) {
    throw new Error('Không tải được bản Q33 nguồn Việt–Hán (HTTP ' + response.status + ')');
  }
  const raw: unknown = await response.json();
  if (!kiemTraChungCuTuongChuQ33(raw)) {
    throw new Error('Bản Q33 trả về sai nguồn hoặc giả là phép chọn ngày đã kiểm chứng');
  }
  // Independent client-side digest: a forged pair must not pass merely by
  // sending the expected SHA label with changed data. Browser WebCrypto,
  // not a server-supplied hash, decides exact pair content + Vietnamese order.
  if (!globalThis.crypto?.subtle) {
    throw new Error('Không có WebCrypto để kiểm tra 60 cặp Q33, từ chối bản nguồn');
  }
  const input = raw.bang60Cap
    .map((row) => row.namSinhCanChi + '>' + row.canChiDuocNeuLaKi)
    .join('\n');
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  const hex = Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, '0')).join('');
  if (hex !== PINNED_VIET_SHA) {
    throw new Error('Bảng Q33 không khớp fingerprint gốc Việt, từ chối trích dẫn');
  }
  return raw;
}
