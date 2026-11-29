import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhLichService } from '../calendar/calendar.service';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { layDauHieuNguPhapHanMucQ11 } from './q11-original-grammar-ledger';
import { KetQuaDieuKienNguon } from './source-condition';

type LichMocNguon = Pick<TinhLichService, 'tinhThoiDiemTietKhi'>;

export interface CuaSoTietKhiNguonQ11 {
  namMocDau: number;
  ngayDau: NgayDanSu;
  ngayCuoi: NgayDanSu;
}

export interface ChungCuKhoangTietNguonQ11 {
  maMucNguon: string;
  tenHan: string;
  trangViet: 860;
  trangHanMoDau: '23b' | '24a';
  phiaVanBanHan: 'YI';
  chuHanKhoang: string;
  viTriTrongDoanNen: 1;
  sauTiet: TietKhi;
  truocTiet: TietKhi;
  cacNgayNguonHan: readonly string[];
  /** Boundaries are exact solar-term instants projected to local civil days.
   *  No definitive all-day interval membership on EITHER transition date. */
  cuaSoTheoMuiGio: readonly CuaSoTietKhiNguonQ11[];
  ketQuaKhoang: KetQuaDieuKienNguon;
  /** Never infer original Yi from just temporal membership: the officer,
   *  branch and Q10 clause logic are not verified as a full composition. */
  ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU';
  phamVi: 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY';
  duocKetLuanNgay: false;
}

interface MauKhoangTiet {
  maMucNguon: string;
  tenHan: string;
  trangHanMoDau: '23b' | '24a';
  chuHanKhoang: string;
  sauTiet: TietKhi;
  truocTiet: TietKhi;
  cacNgayNguonHan: readonly string[];
  quaNam: boolean;
}

/** Source spans independently transcribed from Vietnamese Tập I printed
 * p860 (PDF page 867) and WYG Q11 §63, §65 and §66. */
const MAU_KHOANG: readonly MauKhoangTiet[] = [
  {
    maMucNguon: 'Q11:SECTION_63',
    tenHan: '伐木',
    trangHanMoDau: '23b',
    chuHanKhoang: '立冬後立春前',
    sauTiet: TietKhi.LAP_DONG,
    truocTiet: TietKhi.LAP_XUAN,
    cacNgayNguonHan: ['危日', '午日', '申日'],
    quaNam: true,
  },
  {
    maMucNguon: 'Q11:SECTION_65',
    tenHan: '畋獵',
    trangHanMoDau: '23b',
    chuHanKhoang: '霜降後立春前',
    sauTiet: TietKhi.SUONG_GIANG,
    truocTiet: TietKhi.LAP_XUAN,
    cacNgayNguonHan: ['執日', '危日', '收日'],
    quaNam: true,
  },
  {
    maMucNguon: 'Q11:SECTION_66',
    tenHan: '取魚',
    trangHanMoDau: '24a',
    chuHanKhoang: '雨水後立夏前',
    sauTiet: TietKhi.VU_THUY,
    truocTiet: TietKhi.LAP_HA,
    cacNgayNguonHan: ['執日', '危日', '收日'],
    quaNam: false,
  },
];

function kiemTraVanBanKhoangTiet(mau: Readonly<MauKhoangTiet>): void {
  const han = layNguyenVanHanMucQ11(mau.maMucNguon);
  const markers = layDauHieuNguPhapHanMucQ11(mau.maMucNguon)?.dauHieu.filter(
    (x) => x.loai === 'KHOANG_TIET_KHI' && x.phia === 'YI',
  );
  if (
    !han ||
    han.tieuDeHan !== mau.tenHan ||
    han.trangHanMoDau !== mau.trangHanMoDau ||
    han.nenHan !== '宜' + mau.chuHanKhoang + mau.cacNgayNguonHan.join('') ||
    markers?.length !== 1 ||
    markers[0]?.chuHanNguon !== mau.chuHanKhoang ||
    markers[0]?.viTri !== 1
  ) {
    throw new Error('Q11 khoảng sau/trước tiết khí sai nguyên văn Hán hoặc offset');
  }
}

for (const mau of MAU_KHOANG) kiemTraVanBanKhoangTiet(mau);

function kiemTraCuaSo(
  dau: number,
  mau: Readonly<MauKhoangTiet>,
  muiGio: string,
  lich: LichMocNguon,
): CuaSoTietKhiNguonQ11 {
  const namCuoi = dau + (mau.quaNam ? 1 : 0);
  const batDau = lich.tinhThoiDiemTietKhi(dau, mau.sauTiet);
  const ketThuc = lich.tinhThoiDiemTietKhi(namCuoi, mau.truocTiet);
  if (
    Number.isNaN(batDau.getTime()) ||
    Number.isNaN(ketThuc.getTime()) ||
    batDau.getTime() >= ketThuc.getTime()
  ) {
    throw new Error('Lịch nguồn Q11 có khoảng tiết khí sai thứ tự');
  }
  const ngayDau = tinhNgayDanSuTaiMuiGio(batDau, muiGio);
  const ngayCuoi = tinhNgayDanSuTaiMuiGio(ketThuc, muiGio);
  if (ngayDau >= ngayCuoi) throw new Error('Khoảng tiết khí Q11 mất ranh ngày theo múi giờ');
  return { namMocDau: dau, ngayDau, ngayCuoi };
}

/** Calendar fact, not original Yi. Strict local days fully inside the
 *  interval are TRUE, fully outside are FALSE. Exact start/end civil days
 *  remain UNKNOWN, since the astronomical boundary may be midday.
 *  Year 1/9999 cannot prove both adjacent winter windows: fail closed. */
export function lapChungCuKhoangTietNguonQ11(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichMocNguon,
): readonly ChungCuKhoangTietNguonQ11[] {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Thiếu múi giờ nguồn Q11');
  return MAU_KHOANG.map((mau): ChungCuKhoangTietNguonQ11 => {
    // Winter windows crossing the Gregorian new year require both adjacent
    // starting years. At numeric extremes prefer UNKNOWN, not fake FALSE.
    const coNamBien = nam <= 1 || nam >= 9999;
    const namDau = mau.quaNam ? [nam - 1, nam] : [nam];
    const cuaSoTheoMuiGio = coNamBien ? [] : namDau.map((y) => kiemTraCuaSo(y, mau, muiGio, lich));
    const boundary = cuaSoTheoMuiGio.some(
      (interval) => ngayDanSu === interval.ngayDau || ngayDanSu === interval.ngayCuoi,
    );
    const inside = cuaSoTheoMuiGio.some(
      (interval) => interval.ngayDau < ngayDanSu && ngayDanSu < interval.ngayCuoi,
    );
    const ketQuaKhoang: KetQuaDieuKienNguon =
      coNamBien || boundary
        ? 'CHUA_DU_CHUNG_CU'
        : inside
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';

    return {
      maMucNguon: mau.maMucNguon,
      tenHan: mau.tenHan,
      trangViet: 860,
      trangHanMoDau: mau.trangHanMoDau,
      phiaVanBanHan: 'YI',
      chuHanKhoang: mau.chuHanKhoang,
      viTriTrongDoanNen: 1,
      sauTiet: mau.sauTiet,
      truocTiet: mau.truocTiet,
      cacNgayNguonHan: [...mau.cacNgayNguonHan],
      cuaSoTheoMuiGio,
      ketQuaKhoang,
      ketQuaToanMenhDe: 'CHUA_DU_CHUNG_CU',
      phamVi: 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY',
      duocKetLuanNgay: false,
    };
  });
}

/** Structural verifier used even when a caller of the Q10/Q11 consistency
 * gate does not supply an ephemeris. The PRODUCTION bundle additionally
 * recalculates all term dates with the exact shared calendar. */
export function kiemTraHinhThucKhoangTietNguonQ11(
  ngayDanSu: NgayDanSu,
  clauses: readonly ChungCuKhoangTietNguonQ11[],
): boolean {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (!Array.isArray(clauses) || clauses.length !== MAU_KHOANG.length) return false;
  return MAU_KHOANG.every((source, index) => {
    const item = clauses[index];
    if (!item || !Array.isArray(item.cuaSoTheoMuiGio)) return false;
    const boundaryYear = nam <= 1 || nam >= 9999;
    const requiredYears = boundaryYear ? [] : source.quaNam ? [nam - 1, nam] : [nam];
    if (
      item.maMucNguon !== source.maMucNguon ||
      item.tenHan !== source.tenHan ||
      item.trangViet !== 860 ||
      item.trangHanMoDau !== source.trangHanMoDau ||
      item.phiaVanBanHan !== 'YI' ||
      item.chuHanKhoang !== source.chuHanKhoang ||
      item.viTriTrongDoanNen !== 1 ||
      item.sauTiet !== source.sauTiet ||
      item.truocTiet !== source.truocTiet ||
      JSON.stringify(item.cacNgayNguonHan) !== JSON.stringify(source.cacNgayNguonHan) ||
      item.cuaSoTheoMuiGio.length !== requiredYears.length ||
      item.cuaSoTheoMuiGio.some(
        (window: CuaSoTietKhiNguonQ11, i: number) =>
          window.namMocDau !== requiredYears[i] ||
          !/^\d{4}-\d{2}-\d{2}$/.test(window.ngayDau) ||
          !/^\d{4}-\d{2}-\d{2}$/.test(window.ngayCuoi) ||
          window.ngayDau >= window.ngayCuoi,
      ) ||
      item.ketQuaToanMenhDe !== 'CHUA_DU_CHUNG_CU' ||
      item.phamVi !== 'CHUNG_CU_KHOANG_TIET_KHI_Q11_CHUA_KHOA_DIEU_KIEN_NGAY' ||
      item.duocKetLuanNgay !== false
    )
      return false;
    const boundary = item.cuaSoTheoMuiGio.some(
      (window: CuaSoTietKhiNguonQ11) =>
        ngayDanSu === window.ngayDau || ngayDanSu === window.ngayCuoi,
    );
    const inside = item.cuaSoTheoMuiGio.some(
      (window: CuaSoTietKhiNguonQ11) => window.ngayDau < ngayDanSu && ngayDanSu < window.ngayCuoi,
    );
    const expected =
      boundaryYear || boundary
        ? 'CHUA_DU_CHUNG_CU'
        : inside
          ? 'KHOP_DIEU_KIEN'
          : 'KHONG_KHOP_DIEU_KIEN';
    return item.ketQuaKhoang === expected;
  });
}
