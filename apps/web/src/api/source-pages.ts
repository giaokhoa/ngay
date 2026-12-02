import {
  kiemTraKyChuyenBietBoSungQ10TheoViec,
  type VetChuyenKyKhacQ10Api,
} from './q10-other-nonwaivable-ji';
import {
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec,
  type PhepCanSauDangGiaDinhQ10Api,
} from './q10-six-grade-conditional';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from './q10-six-grade-exclusion';
import { soThuTuNgay } from './source-range';
import { PHIEN_BAN_NGUON_Q10_Q11 } from './pinned-source-revision';

/** Public projection, not Yi/Ji classification or selected-day result. */
export interface TrangChungCuNguonQ11Api {
  maMucNguonQ11: string;
  tuNgay: string;
  denNgay: string;
  muiGio: string;
  soDong: number;
  conTroTiepTheo: string | null;
  ketLuanToanKhoang: 'CHUA_DU_ORACLE_Q10_Q11';
  duocPhepXepHangNgay: false;
  ngayDaDuocChon: readonly never[];
  dong: readonly {
    ngayIso: string;
    phamVi: 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU';
    /** Match counts of raw Yi/Ji clause witnesses, NEVER a day score. */
    chungCuNguon: {
      trangThaiMucDaChonPC01: {
        maMucNguon: string;
        daKhoaVanBanNguonQ11: true;
        soMenhDeGocChuaDinhNguonTrongNgay: number;
        duDieuKienNguonQ11TheoNgay: boolean;
        daKhoaCanCatHungQ10: false;
        duocKetLuanNgay: false;
      };
      trangThaiNguonNgayPC01: {
        soMucQ11DaKhoaVanBan: 73;
        soMucQ11DaKhoaDieuKienTrongNgay: number;
        soMucQ11ChuaKhoaDieuKienTrongNgay: number;
        soMenhDeGocChuaKhoaDieuKienTrongNgay: number;
        soNhomMenhDeGocChuaKhoa: number;
        namNhomMenhDeGocChuaKhoaXuatHienNhieu: readonly {
          chuHan: string;
          loai: string;
          soLanChuaKhoa: number;
          soMucLienQuan: number;
          mucLienQuan: readonly { maMucNguon: string; trangHanMoDau: string; trangViet: number }[];
        }[];
        daKhoaCanCatHungVaNgoaiLeQ10: false;
        duocQuyetDinhChuNenKy: false;
      };
      khongChuNenQ10TheoViec?: readonly import('./source-range').VetKhongChuNenQ10Api[];
      loaiTruSauDangQ10TheoViec?: LoaiTruSauDangTheoViecQ10Api;
      phepCanSauDangGiaDinhQ10TheoViec?: PhepCanSauDangGiaDinhQ10Api;
      kyChuyenBietBoSungQ10TheoViec?: readonly VetChuyenKyKhacQ10Api[];
      soDieuKienNenNguonKhop: number;
      soDieuKienKyNguonKhop: number;
      lyDoChan: readonly string[];
      duocKetLuanNgay: false;
    };
    ketQua: {
      maDungSu: string;
      ngayIso: string;
      ruleRevision: string;
      trangThaiChungMinh: 'CHUA_KHOA_NGUON';
      phoChu: { loai: 'CHUA_KET_LUAN' };
      khaNangTuyenChon: 'CHUA_THE_KET_LUAN';
      bangChung: { gioiHanPhamVi: string };
    };
  }[];
}

type NhomUi =
  TrangChungCuNguonQ11Api['dong'][number]['chungCuNguon']['trangThaiNguonNgayPC01']['namNhomMenhDeGocChuaKhoaXuatHienNhieu'][number];
type MucNhomUi = NhomUi['mucLienQuan'][number];

const maQ11 = /^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/;

/**
 * D5: each page contains every civil day, not a filtered or ranked list.
 * The server's Q10/Q11 publication gate is authoritative; these checks
 * additionally reject malformed/forged HTTP payloads before displaying.
 */
export async function layTrangChungCuNguonQ11(
  maMucNguonQ11: string,
  tuNgay: string,
  denNgay: string,
  muiGio = 'Asia/Ho_Chi_Minh',
  conTro?: string,
  gioiHan = 31,
  signal?: AbortSignal,
): Promise<TrangChungCuNguonQ11Api> {
  if (!maQ11.test(maMucNguonQ11)) throw new Error('Mã nguồn không thuộc 73 đề mục Q11');
  const dau = soThuTuNgay(tuNgay);
  const cuoi = soThuTuNgay(denNgay);
  if (cuoi < dau || cuoi - dau + 1 > 366) {
    throw new Error('Khoảng chứng cứ chỉ được 1–366 ngày liên tục');
  }
  if (!Number.isInteger(gioiHan) || gioiHan < 1 || gioiHan > 31) {
    throw new Error('Mỗi trang chứng cứ chỉ được 1–31 ngày');
  }
  if (!muiGio.trim()) throw new Error('Thiếu múi giờ');
  const start = conTro === undefined ? dau : soThuTuNgay(conTro);
  if (start < dau || start > cuoi) throw new Error('Con trỏ không nằm trong khoảng nguồn');
  const params = new URLSearchParams({ maMucNguon: maMucNguonQ11, tuNgay, denNgay, muiGio });
  if (conTro !== undefined) params.set('conTro', conTro);
  params.set('gioiHan', String(gioiHan));
  const response = await fetch('/book/volumes/11/activity-source-pages?' + params.toString(), {
    signal,
  });
  if (!response.ok) throw new Error('Không tra được trang chứng cứ (HTTP ' + response.status + ')');
  const value = (await response.json()) as TrangChungCuNguonQ11Api;
  const count = Math.min(gioiHan, cuoi - start + 1);
  const expectNext =
    start + count <= cuoi ? new Date((start + count) * 86400000).toISOString().slice(0, 10) : null;
  if (
    !value ||
    typeof value !== 'object' ||
    value.maMucNguonQ11 !== maMucNguonQ11 ||
    value.tuNgay !== tuNgay ||
    value.denNgay !== denNgay ||
    value.muiGio !== muiGio ||
    value.soDong !== count ||
    value.conTroTiepTheo !== expectNext ||
    value.ketLuanToanKhoang !== 'CHUA_DU_ORACLE_Q10_Q11' ||
    value.duocPhepXepHangNgay !== false ||
    !Array.isArray(value.ngayDaDuocChon) ||
    value.ngayDaDuocChon.length !== 0 ||
    !Array.isArray(value.dong) ||
    value.dong.length !== count ||
    value.dong.some(
      (row, i) =>
        !row ||
        row.ngayIso !== new Date((start + i) * 86400000).toISOString().slice(0, 10) ||
        row.phamVi !== 'CHUNG_CU_NGUON_CHUA_DU_PHO_CHU' ||
        !row.ketQua ||
        row.ketQua.ngayIso !== row.ngayIso ||
        row.ketQua.maDungSu !== maMucNguonQ11 ||
        row.ketQua.ruleRevision !== PHIEN_BAN_NGUON_Q10_Q11 ||
        row.ketQua.phoChu?.loai !== 'CHUA_KET_LUAN' ||
        row.ketQua.khaNangTuyenChon !== 'CHUA_THE_KET_LUAN' ||
        row.ketQua.trangThaiChungMinh !== 'CHUA_KHOA_NGUON' ||
        !row.ketQua.bangChung?.gioiHanPhamVi ||
        !row.chungCuNguon ||
        !Number.isInteger(row.chungCuNguon.soDieuKienNenNguonKhop) ||
        row.chungCuNguon.soDieuKienNenNguonKhop < 0 ||
        !Number.isInteger(row.chungCuNguon.soDieuKienKyNguonKhop) ||
        row.chungCuNguon.soDieuKienKyNguonKhop < 0 ||
        !row.chungCuNguon.trangThaiMucDaChonPC01 ||
        row.chungCuNguon.trangThaiMucDaChonPC01.maMucNguon !== maMucNguonQ11 ||
        row.chungCuNguon.trangThaiMucDaChonPC01.daKhoaVanBanNguonQ11 !== true ||
        !Number.isInteger(
          row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay,
        ) ||
        row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay < 0 ||
        row.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay !==
          (row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay === 0) ||
        row.chungCuNguon.trangThaiMucDaChonPC01.daKhoaCanCatHungQ10 !== false ||
        row.chungCuNguon.trangThaiMucDaChonPC01.duocKetLuanNgay !== false ||
        !row.chungCuNguon.trangThaiNguonNgayPC01 ||
        (row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay === 0 &&
          row.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaVanBan !== 73 ||
        !Number.isInteger(
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay,
        ) ||
        !Number.isInteger(
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay,
        ) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay < 0 ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay < 0 ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay +
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay !==
          73 ||
        !Number.isInteger(
          row.chungCuNguon.trangThaiNguonNgayPC01.soMenhDeGocChuaKhoaDieuKienTrongNgay,
        ) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soMenhDeGocChuaKhoaDieuKienTrongNgay <
          row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay ||
        !Number.isInteger(row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa < 0 ||
        row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa >
          row.chungCuNguon.trangThaiNguonNgayPC01.soMenhDeGocChuaKhoaDieuKienTrongNgay ||
        !Array.isArray(
          row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu,
        ) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.length !==
          Math.min(5, row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.some(
          (group: NhomUi, j: number, groups: readonly NhomUi[]) =>
            !group ||
            typeof group.chuHan !== 'string' ||
            !group.chuHan ||
            typeof group.loai !== 'string' ||
            !group.loai ||
            !Number.isInteger(group.soLanChuaKhoa) ||
            !Number.isInteger(group.soMucLienQuan) ||
            group.soMucLienQuan < 1 ||
            group.soLanChuaKhoa < group.soMucLienQuan ||
            group.soMucLienQuan > 73 ||
            (j > 0 && groups[j - 1]!.soMucLienQuan < group.soMucLienQuan) ||
            !Array.isArray(group.mucLienQuan) ||
            group.mucLienQuan.length !== group.soMucLienQuan ||
            new Set(group.mucLienQuan.map((muc: MucNhomUi) => muc.maMucNguon)).size !==
              group.soMucLienQuan ||
            group.mucLienQuan.some(
              (muc: MucNhomUi) =>
                !maQ11.test(muc.maMucNguon) ||
                !/^\d+[ab]$/.test(muc.trangHanMoDau) ||
                !Number.isInteger(muc.trangViet) ||
                muc.trangViet < 1,
            ),
        ) ||
        row.chungCuNguon.trangThaiNguonNgayPC01.daKhoaCanCatHungVaNgoaiLeQ10 !== false ||
        row.chungCuNguon.trangThaiNguonNgayPC01.duocQuyetDinhChuNenKy !== false ||
        (row.chungCuNguon.kyChuyenBietBoSungQ10TheoViec !== undefined &&
          !kiemTraKyChuyenBietBoSungQ10TheoViec(
            row.chungCuNguon.kyChuyenBietBoSungQ10TheoViec,
            maMucNguonQ11,
          )) ||
        (row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
          row.chungCuNguon.loaiTruSauDangQ10TheoViec !== undefined &&
          JSON.stringify(row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec.loaiTru) !==
            JSON.stringify(row.chungCuNguon.loaiTruSauDangQ10TheoViec)) ||
        (row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec !== undefined &&
          !kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
            row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec,
            row.ngayIso,
            muiGio,
            maMucNguonQ11,
          )) ||
        (row.chungCuNguon.loaiTruSauDangQ10TheoViec !== undefined &&
          !kiemTraLoaiTruSauDangQ10TheoViec(
            row.chungCuNguon.loaiTruSauDangQ10TheoViec,
            row.ngayIso,
            muiGio,
            maMucNguonQ11,
          )) ||
        row.chungCuNguon.duocKetLuanNgay !== false ||
        !Array.isArray(row.chungCuNguon.lyDoChan) ||
        !row.chungCuNguon.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE'),
    )
  ) {
    throw new Error('Trang chứng cứ không đúng thứ tự nguồn hoặc giả kết luận chọn ngày');
  }
  return value;
}
