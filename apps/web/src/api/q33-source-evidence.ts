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

export interface MenhDeTuTaoQ33Api {
  id: string;
  ten: string;
  scope: 'MOI' | 'TU_SON' | 'TU_HUONG' | 'TU_PHUONG' | 'TRUNG_CUNG' | 'CHU_NHA';
  dieuKienNguon: string;
  trangViet: 742 | 743;
  trangPdfViet: 745 | 746;
  trangHan: 'WYG_032-39b' | 'WYG_032-40a' | 'WYG_032-40b';
  trichHan: string;
  thamChieu: readonly {
    loaiNguon: string;
    tap?: number;
    quyen: number;
    trang?: number;
    muc?: string;
    ghiChu?: string;
    daXacMinh: boolean;
  }[];
  trangThai: 'VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE';
  duocPhepKetLuanNgay: false;
}

export interface MenhDeTuPhuongQ33Api {
  id: string;
  nhom: string;
  ten: string;
  tomTatPhanBiet: string;
  trangInViet: 744 | 745;
  trangPdfViet: 747 | 748;
  tieuDeViet: 'Bàn về tu sơn phương';
  tenHan: '論修山';
  folio: 'WYG_032-40b' | 'WYG_032-41a' | 'WYG_032-41b' | 'WYG_032-42a';
  trichHan: string;
  nguon: readonly {
    loaiNguon: string;
    tap?: number;
    quyen: number;
    trang?: number;
    muc?: string;
    ghiChu?: string;
    daXacMinh: boolean;
  }[];
  trangThai: 'CHU_NGUON_VIET_HAN_DA_DOI_CHIEU_CHUA_CO_PHEP_CHON_NGAY';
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
  soMenhDeTuTao: 8;
  soMenhDeTuTaoDuocPhepKetLuanNgay: 0;
  soMenhDeTuPhuong: 8;
  soMenhDeTuPhuongDuocPhepKetLuanNgay: 0;
  soDongDuocPhepKetLuanNgay: 0;
  soMenhDeDuocPhepKetLuanNgay: 0;
  fingerprintBangVietSha256: string;
  nguonHanSha256: string;
  /** Build source registry fingerprint, separate from whole-day ruleRevision. */
  phienBanKhoNguon: string;
  gioiHan: readonly string[];
  bang60Cap: readonly DongBangTuongChuQ33Api[];
  menhDeTruocBang: readonly MenhDeTruocBangQ33Api[];
  menhDeTuTao: readonly MenhDeTuTaoQ33Api[];
  menhDeTuPhuong: readonly MenhDeTuPhuongQ33Api[];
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

// Independently locked original Hán passages, not a day-factor lookup.
// Each literal must match the source archive and the printed Vietnamese page.
const Q33_CONSTRUCTION_EXPECTED = [
  {
    id: 'Q33:KHAI_SON_LAP_HUONG:MOI',
    scope: 'MOI',
    trangViet: 742,
    trangHan: 'WYG_032-39b',
    trichHan: '凡鼎新開居倒堂豎造皆謂開山立向則單論開山立',
  },
  {
    id: 'Q33:TU_SON:SAU_NHA_CU',
    scope: 'TU_SON',
    trangViet: 742,
    trangHan: 'WYG_032-39b',
    trichHan: '住屋欲扵屋後修造謂之修山不名開山則忌開山凶',
  },
  {
    id: 'Q33:TU_HUONG:TRUOC_NHA_CU',
    scope: 'TU_HUONG',
    trangViet: 742,
    trangHan: 'WYG_032-40a',
    trichHan: '住屋前修造謂之修向不名立向則忌立',
  },
  {
    id: 'Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU',
    scope: 'TRUNG_CUNG',
    trangViet: 742,
    trangHan: 'WYG_032-40a',
    trichHan: '外其餘不必忌矣若所修之處前後還有屋則又兼中',
  },
  {
    id: 'Q33:TU_TAO:CHU_NHA_KHONG_LOI',
    scope: 'CHU_NHA',
    trangViet: 743,
    trangHan: 'WYG_032-40a',
    trichHan: '修山修向修方看與修主住房利否如與住房不利又',
  },
  {
    id: 'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
    scope: 'TU_PHUONG',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '凡修山修向者必要兼避方煞惟新開山立向者不論',
  },
  {
    id: 'Q33:TU_SON:TAM_SAT_O_HUONG',
    scope: 'TU_SON',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '修山而忌三煞在向者蓋三煞在向亦凶必俟',
  },
  {
    id: 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
    scope: 'TU_HUONG',
    trangViet: 743,
    trangHan: 'WYG_032-40b',
    trichHan: '修向而忌三煞嵗破在山者蓋',
  },
] as const;

// Original Hán witnesses independently pinned for D8 Q33 reader.
// This is text integrity, NEVER a day-calculation oracle.
const Q33_DIRECTION_EXPECTED = [
  {
    id: 'Q33:TU_PHUONG:DINH_TRUNG_CUNG_DUNG_LA_KINH',
    nhom: 'NGUYEN_TAC_CHUNG',
    trangInViet: 744,
    folio: 'WYG_032-40b',
    trichHan: '凡修方先定中宫扵中宫下羅經格定所修之方屬何',
  },
  {
    id: 'Q33:TU_PHUONG:TRA_NAM_THANG_ROI_CHON_NGAY',
    nhom: 'NGUYEN_TAC_CHUNG',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '字先查此字何年可修次查何月可修然後擇吉日與',
  },
  {
    id: 'Q33:TU_PHUONG:PHUONG_KHONG_THE_TU_NGUON',
    nhom: 'NGUYEN_TAC_CHUNG',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '方之必不可修者曰本年戊巳方也嵗破方也太歳到',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_MOT_KHONG_LOI',
    nhom: 'KHONG_LOI_KHONG_HUNG',
    trangInViet: 744,
    folio: 'WYG_032-41a',
    trichHan: '方之可修者有三種一曰空利方本年無甚大凶煞占',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_HAI_CAT_THAN',
    nhom: 'CAT_THAN',
    trangInViet: 744,
    folio: 'WYG_032-41b',
    trichHan: '二曰修吉神方或太歳方而帶吉不帶凶也',
  },
  {
    id: 'Q33:TU_PHUONG:PHU_CAT_KHONG_NEN_KHAC',
    nhom: 'CAT_THAN',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '擇吉日之法如何曰吉方宜扶不宜尅扶則福大尅則',
  },
  {
    id: 'Q33:TU_PHUONG:LOAI_BA_HUNG_SAT',
    nhom: 'HUNG_SAT',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '曰修凶煞方除戊巳嵗破及太嵗之帶凶者不修外',
  },
  {
    id: 'Q33:TU_PHUONG:KHONG_TRON_CAT_VOI_SAT_CAN_CHE',
    nhom: 'NGUYEN_TAC_CHUNG',
    trangInViet: 745,
    folio: 'WYG_032-42a',
    trichHan: '要煞乃可蓋吉不宜尅而煞又要尅二者不可並行也',
  },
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
    data.soMenhDeTuTao !== 8 ||
    data.soMenhDeTuTaoDuocPhepKetLuanNgay !== 0 ||
    data.soMenhDeTuPhuong !== 8 ||
    data.soMenhDeTuPhuongDuocPhepKetLuanNgay !== 0 ||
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
    !Array.isArray(data.menhDeTuTao) ||
    data.menhDeTuTao.length !== Q33_CONSTRUCTION_EXPECTED.length ||
    !Array.isArray(data.menhDeTuPhuong) ||
    data.menhDeTuPhuong.length !== Q33_DIRECTION_EXPECTED.length ||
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
  for (let i = 0; i < Q33_CONSTRUCTION_EXPECTED.length; i++) {
    const row = data.menhDeTuTao[i];
    const expected = Q33_CONSTRUCTION_EXPECTED[i]!;
    if (
      !laObj(row) ||
      row.id !== expected.id ||
      row.scope !== expected.scope ||
      row.trangViet !== expected.trangViet ||
      row.trangPdfViet !== expected.trangViet + 3 ||
      row.trangHan !== expected.trangHan ||
      row.trichHan !== expected.trichHan ||
      row.trangThai !== 'VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE' ||
      row.duocPhepKetLuanNgay !== false ||
      typeof row.ten !== 'string' ||
      row.ten.length < 4 ||
      typeof row.dieuKienNguon !== 'string' ||
      row.dieuKienNguon.length < 24 ||
      !Array.isArray(row.thamChieu) ||
      row.thamChieu.length !== 2 ||
      !laObj(row.thamChieu[0]) ||
      !laObj(row.thamChieu[1]) ||
      row.thamChieu[0].loaiNguon !== 'BAN_VIET' ||
      row.thamChieu[0].tap !== 2 ||
      row.thamChieu[0].quyen !== 33 ||
      row.thamChieu[0].trang !== row.trangViet ||
      row.thamChieu[0].daXacMinh !== true ||
      row.thamChieu[1].loaiNguon !== 'HAN_BAN' ||
      row.thamChieu[1].quyen !== 33 ||
      row.thamChieu[1].muc !== '論開山立向與修山修向不同' ||
      row.thamChieu[1].daXacMinh !== true ||
      row.thamChieu[1].ghiChu !== expected.trangHan + ': ' + expected.trichHan
    )
      return false;
  }

  for (let i = 0; i < Q33_DIRECTION_EXPECTED.length; i++) {
    const row = data.menhDeTuPhuong[i];
    const expected = Q33_DIRECTION_EXPECTED[i]!;
    if (
      !laObj(row) ||
      row.id !== expected.id ||
      row.nhom !== expected.nhom ||
      row.trangInViet !== expected.trangInViet ||
      row.trangPdfViet !== expected.trangInViet + 3 ||
      row.folio !== expected.folio ||
      row.trichHan !== expected.trichHan ||
      row.tieuDeViet !== 'Bàn về tu sơn phương' ||
      row.tenHan !== '論修山' ||
      row.trangThai !== 'CHU_NGUON_VIET_HAN_DA_DOI_CHIEU_CHUA_CO_PHEP_CHON_NGAY' ||
      row.duocPhepKetLuanNgay !== false ||
      typeof row.ten !== 'string' ||
      row.ten.length < 4 ||
      typeof row.tomTatPhanBiet !== 'string' ||
      row.tomTatPhanBiet.length < 24 ||
      !Array.isArray(row.nguon) ||
      row.nguon.length !== 2 ||
      !laObj(row.nguon[0]) ||
      !laObj(row.nguon[1]) ||
      row.nguon[0].loaiNguon !== 'BAN_VIET' ||
      row.nguon[0].tap !== 2 ||
      row.nguon[0].quyen !== 33 ||
      row.nguon[0].trang !== row.trangInViet ||
      row.nguon[0].daXacMinh !== true ||
      row.nguon[1].loaiNguon !== 'HAN_BAN' ||
      row.nguon[1].quyen !== 33 ||
      row.nguon[1].muc !== '論修山' ||
      row.nguon[1].daXacMinh !== true ||
      row.nguon[1].ghiChu !== expected.folio + ': ' + expected.trichHan
    )
      return false;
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
