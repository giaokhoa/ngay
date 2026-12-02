import type { VetChuyenKyKhacKhongHoaGiaiQ10 } from '../evaluation/q10-other-nonwaivable-ji-source-day';
import type { PhepCanSauDangGiaDinhQ10TheoNgay } from '../evaluation/q10-six-grade-conditional-day';
import type { LoaiTruSauDangNguonQ10TheoViec } from '../evaluation/q10-six-grade-source-admission-day';
import type {
  VetKhongChuNenQ10TheoNgay,
  KetQuaKhongChuNenQ10TheoNgay,
} from '../evaluation/q10-no-yi-day-annotations';
import type { ChungCuUuTienMauThuongQ10 } from '../evaluation/q10-q5-mau-thuong-relative-source';
import type { ChungCuBonYeuToQ5PC31 } from '../evaluation/q10-pc31-four-factor-source-presence';
import type { ChungCuPhuChuThoVuongQ20Q31 } from '../evaluation/q11-after-earth-four-month-month-table';
import { GioiHanNguonBatTuongQ4TheoNgay } from '../factors/q4-bat-tuong-12-original-han-months';
import { ChungCuRanhSauThoVuongQ5 } from '../factors/q5-mau-thuong-after-earth-source';
import { BadRequestException, Controller, Get, Query } from '@nestjs/common';

import { DungSuService } from '../activities/activities.service';
import {
  layTrangNguonUngVien,
  type TrangNguonUngVien,
  type DongNguonUngVien,
} from '../date-selection/selection-candidate-window';
import { TinhLichService } from '../calendar/calendar.service';
import { congNgayDanSu, phanTichNgayDanSu, tinhJulianDayNumber } from '../calendar/civil-date';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhYeuToNgayService } from '../factors/factors.service';
import {
  ketQuaChuaDuCanCu,
  kiemTraKetQuaLuanHiepKyTruocCongBo,
  KetQuaLuanHiepKy,
} from '../date-selection/selection-outcome';
import { HAN_CORPUS_MANIFEST } from './han-source-manifest';
import { DauVetDieuKienNguonQ11 } from '../evaluation/q11-native-fact-witness';
import { CauGhepNguonQ11 } from '../evaluation/q11-compound-source-proposition';
import { ChungCuKhoangTietNguonQ11 } from '../evaluation/q11-seasonal-source-interval';
import { ChungCuPhuDinhNghiMuaVuQ11 } from '../evaluation/q11-seasonal-necessary-predicate';
import { ChungCuMenhDeCoPhamViNguonQ11 } from '../evaluation/q11-source-proposition';
import { QuanHeNguonCoPhamViQ10Q11 } from '../evaluation/q10-q11-scoped-clause-crosswalk';
import { QuanHeNgayKhongChuNenQ10Q11 } from '../evaluation/q10-q11-pc09-pc11-source-day-clauses';
import { ChungNhanTronMenhDeNguonQ11 } from '../evaluation/q11-original-section-closure';
import type {
  ChungCuKyKhongHoaGiaiQ10TheoNgay,
  VetKyGiuNguyenTheoViecQ10,
} from '../evaluation/q10-scoped-nonwaivable-ji-source-day';
import type { ChungCuBinhThangHoiQ10 } from '../evaluation/q10-ping-hai-month-balanced-source-day';
import { traChungCuHaiChieuQ11 } from '../evaluation/q11-dual-source-query';
import type { TinhTrangDuNguonTheoMucQ10Q11 } from '../evaluation/q10-q11-readiness-gate';
import {
  kiemTraMucDaChonTheoPC01,
  type TomTatNguonNgayPC01,
  type NhomMenhDeQ11ChuaKhoa,
  type TrangThaiMucDaChonPC01,
} from '../evaluation/q10-pc01-day-source-readiness';
import { MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';

export interface MucChungCuNguonCongKhaiQ11 {
  maMucNguon: string;
  tenHan: string;
  /** These are counts of MATCHED raw original clauses, not final Yi/Ji. */
  soDieuKienNenNguon: number;
  soDieuKienKyNguon: number;
  duocKetLuanNgay: false;
}

export interface ChiTietChungCuMucCongKhaiQ11 extends MucChungCuNguonCongKhaiQ11 {
  /** Q10 source-certified special-Ji/Jian-Po SIX-GRADE EXCLUSION, not a verdict. */
  loaiTruSauDangQ10TheoViec: Readonly<LoaiTruSauDangNguonQ10TheoViec>;
  phepCanSauDangGiaDinhQ10TheoViec: Readonly<PhepCanSauDangGiaDinhQ10TheoNgay>;
  kyChuyenBietBoSungQ10TheoViec: readonly VetChuyenKyKhacKhongHoaGiaiQ10[];
  /** Q10 no-Yi prohibition for this use/sub-use; NOT a whole-day Ji. */
  khongChuNenQ10TheoViec: readonly VetKhongChuNenQ10TheoNgay[];
  nenNguonTungRule: readonly DauVetDieuKienNguonQ11[];
  kyNguonTungRule: readonly DauVetDieuKienNguonQ11[];
  menhDeCoPhamVi: readonly ChungCuMenhDeCoPhamViNguonQ11[];
  menhDeToHop: readonly CauGhepNguonQ11[];
  /** Temporal operand only; never admitted original Yi. */
  khoangTietNguonQ11: ChungCuKhoangTietNguonQ11 | null;
  phuDinhNghiMuaVuQ11: ChungCuPhuDinhNghiMuaVuQ11 | null;
  /** Exact source discrepancy on Q11 §27, not a day verdict. */
  gioiHanBatTuongQ4: GioiHanNguonBatTuongQ4TheoNgay | null;
  /** Q5 source-only boundary audit, only for four Mother Storehouse Q11 uses. */
  ranhMauThuongQ5: ChungCuRanhSauThoVuongQ5 | null;
  /** Book-only original Q10 Mother Storehouse relative rank (never an actual Yi). */
  thuTuMauThuongQ10: Readonly<ChungCuUuTienMauThuongQ10> | null;
  lienHeNguonQ10TheoViecCon: readonly QuanHeNguonCoPhamViQ10Q11[];
  lienHeKhongChuNenPC09PC11: readonly QuanHeNgayKhongChuNenQ10Q11[];
  kyChuyenBietKhongHoaGiaiQ10: readonly VetKyGiuNguyenTheoViecQ10[];
  canBinhThangHoiQ10: TinhTrangDuNguonTheoMucQ10Q11['canBinhThangHoiQ10'];
  chungNhanTronMenhDeNguon: ChungNhanTronMenhDeNguonQ11 | null;
  soRuleChuaDuNguon: number;
  soRuleChuaDuPhuongPhap: number;
  lyDoChuaDuKetLuan: readonly string[];
}

export interface MucNguonCoCauPhamViQ11 {
  maMucNguon: string;
  tenHan: string;
  soCauCoPhamVi: number;
  /** This count is NOT number of positive Ji or Yi matches. */
  trangThai: 'CO_CAU_DIEU_KIEN_CON_CHUA_KHOA_NGU_NGHIA';
  duocKetLuanNgay: false;
}

export interface ChungCuNgayNguonQ11CongKhai {
  /** Executed Q10 08/09/10/11/27 no-Yi restrictions for this date, not a day verdict. */
  khongChuNenQ10: Readonly<KetQuaKhongChuNenQ10TheoNgay>;
  /** Source coverage, not Q10 balanced or approved Yi/Ji. */
  trangThaiNguonNgayPC01: Readonly<TomTatNguonNgayPC01>;
  ngayDanSu: string;
  muiGio: string;
  phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10';
  trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH';
  duocKetLuanNgay: false;
  /** Book-order sparse listing of raw positive matches. A missing row is UNKNOWN. */
  mucCoChungCuTungRule: readonly MucChungCuNguonCongKhaiQ11[];
  /** Source clauses for subactivities, even when zero Yi/Ji witnesses match. */
  mucCoCauPhamVi: readonly MucNguonCoCauPhamViQ11[];
  /** Exact Hán YI grouped expressions, still UNKNOWN and NOT source-complete. */
  /** Three Hán §63/65/66 seasonal source windows; NEVER number of Yi matches. */
  mucCoKhoangTiet: readonly {
    maMucNguon: string;
    tenHan: string;
    ketQuaKhoang: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
    trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE';
    duocKetLuanNgay: false;
  }[];
  mucCoCauGhep: readonly {
    maMucNguon: string;
    tenHan: string;
    soCauGhep: number;
    trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU';
    duocKetLuanNgay: false;
  }[];
  /** Original Q11 source-only proof, not Q10 final Yi/Ji or a selected date. */
  /** Three Q10 PC09/11 source-only contextual operations for this day. */
  lienHeNgayCanChiQ10Q11: readonly QuanHeNgayKhongChuNenQ10Q11[];
  mucDaKhoaTronNguonQ11: readonly {
    maMucNguon: string;
    tenHan: string;
    daKhoaTronNguonQ11: true;
    duocKetLuanNgay: false;
  }[];
  soMucChuaCoCrosswalk: number;
  /** Source-only 12 month HEADINGS, not date-specific Q11 Ji. */
  phuChuThoVuongNguyetBieu: Readonly<ChungCuPhuChuThoVuongQ20Q31>;
  /** Seven Q10 original scoped retained-Ji source predicates; NEVER a day verdict. */
  kyChuyenBietKhongHoaGiaiQ10: Readonly<ChungCuKyKhongHoaGiaiQ10TheoNgay>;
  /** Q10 平日 Hợi-month factor-specific relief, not final Nên/Kị. */
  binhThangHoiCanKyQ10: Readonly<ChungCuBinhThangHoiQ10>;
  /** Day/zone-bound source-only Q10 PC31 operands, NOT full-day Yi/Ji. */
  bonYeuToNguonQ5ChoPC31: Readonly<ChungCuBonYeuToQ5PC31> &
    Readonly<{ ngayDanSu: string; muiGio: string }>;
  chiTietMucDaChon: ChiTietChungCuMucCongKhaiQ11 | null;
  /** Canonical three-axis outcome, NEVER inferred from raw Yi/Ji counters. */
  ketQuaLuanSachTheoMuc: KetQuaLuanHiepKy | null;
  maKhoanQ10BiChanNguon: readonly string[];
}

/**
 * An activity-based view of the SAME original Q11 day-source corpus.
 * The result does not select, recommend, filter or sort dates by goodness.
 * Missing original witnesses remain UNKNOWN, never a negative verdict.
 */
export interface ChungCuNguonQ11TheoKhoangCongKhai {
  maMucNguon: string;
  tenHan: string;
  muiGio: string;
  tuNgay: string;
  denNgay: string;
  soNgay: number;
  phamVi: 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY';
  trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH';
  duocKetLuanNgay: false;
  ngayDaDuocChon: readonly never[];
  theoNgay: readonly {
    ngayDanSu: string;
    soDieuKienNenNguonKhop: number;
    soDieuKienKyNguonKhop: number;
    lyDoChan: readonly string[];
    kyChuyenBietKhongHoaGiaiQ10: readonly VetKyGiuNguyenTheoViecQ10[];
    loaiTruSauDangQ10TheoViec: Readonly<LoaiTruSauDangNguonQ10TheoViec>;
    phepCanSauDangGiaDinhQ10TheoViec: Readonly<PhepCanSauDangGiaDinhQ10TheoNgay>;
    kyChuyenBietBoSungQ10TheoViec: readonly VetChuyenKyKhacKhongHoaGiaiQ10[];
    khongChuNenQ10TheoViec: readonly VetKhongChuNenQ10TheoNgay[];
    canBinhThangHoiQ10: TinhTrangDuNguonTheoMucQ10Q11['canBinhThangHoiQ10'];
    duocKetLuanNgay: false;
  }[];
}

/** Each Q11 count is a raw independently matched clause, NOT a date verdict. */
export interface DauVetNguonQ11TheoNgay {
  /** Source-backed actual Q10 no-Yi restrictions for the chosen activity. */
  khongChuNenQ10TheoViec: readonly VetKhongChuNenQ10TheoNgay[];
  loaiTruSauDangQ10TheoViec: Readonly<LoaiTruSauDangNguonQ10TheoViec>;
  phepCanSauDangGiaDinhQ10TheoViec: Readonly<PhepCanSauDangGiaDinhQ10TheoNgay>;
  kyChuyenBietBoSungQ10TheoViec: readonly VetChuyenKyKhacKhongHoaGiaiQ10[];
  /** Source predicates for THIS activity, not for all 73 sections. */
  trangThaiMucDaChonPC01: Readonly<TrangThaiMucDaChonPC01>;
  trangThaiNguonNgayPC01: Readonly<TomTatNguonNgayPC01>;
  soDieuKienNenNguonKhop: number;
  soDieuKienKyNguonKhop: number;
  lyDoChan: readonly string[];
  duocKetLuanNgay: false;
}

@Controller('book/volumes/11')
export class ChungCuNguonQ11CongKhaiController {
  constructor(
    private readonly lich: TinhLichService,
    private readonly factors: TinhYeuToNgayService,
    private readonly rules: DungSuService,
  ) {}

  /**
   * Range is at most one Gregorian calendar month and 31 civil dates.
   * A generic source-view, NOT an auspicious date search or a new Q11 engine.
   * Even raw Yi/Ji count zero does not imply the date is auspicious.
   */
  @Get('activity-source-range')
  xemChungCuKhoangTheoViec(
    @Query('maMucNguon') mucQuery?: string,
    @Query('tuNgay') tuNgay?: string,
    @Query('denNgay') denNgay?: string,
    @Query('muiGio') zoneQuery?: string,
  ): ChungCuNguonQ11TheoKhoangCongKhai {
    const muc = DANH_MUC_73_DUNG_SU_Q11.find((item) => item.maMucNguon === mucQuery);
    if (!muc) throw new BadRequestException('Cần chọn một mục gốc Q11 từ 01 đến 73');
    if (!tuNgay || !denNgay) {
      throw new BadRequestException('Cần đủ ngày bắt đầu và kết thúc YYYY-MM-DD');
    }
    const muiGio = zoneQuery ?? 'Asia/Ho_Chi_Minh';
    let soNgay: number;
    try {
      const dau = phanTichNgayDanSu(tuNgay);
      const cuoi = phanTichNgayDanSu(denNgay);
      if (dau.nam !== cuoi.nam || dau.thang !== cuoi.thang) {
        throw new RangeError('Chỉ tra trong một tháng dân sự');
      }
      soNgay = tinhJulianDayNumber(denNgay) - tinhJulianDayNumber(tuNgay) + 1;
      if (soNgay < 1 || soNgay > 31) throw new RangeError('Khoảng phải có 1–31 ngày tăng dần');
      taoThoiDiemGiuaNgayTaiMuiGio(tuNgay, muiGio);
      taoThoiDiemGiuaNgayTaiMuiGio(denNgay, muiGio);
    } catch (error) {
      if (error instanceof RangeError || error instanceof TypeError) {
        throw new BadRequestException('Khoảng ngày dân sự hoặc múi giờ IANA không hợp lệ');
      }
      throw error;
    }

    const dates = Array.from({ length: soNgay }, (_, i) => congNgayDanSu(tuNgay, i));
    const data = traChungCuHaiChieuQ11(
      dates,
      muiGio,
      { lich: this.lich, yeuTo: this.factors, quyTac: this.rules },
      muc.maMucNguon,
    );
    const byUse = data.theoViec;
    if (
      !byUse ||
      byUse.maMucNguon !== muc.maMucNguon ||
      byUse.chiTietChungCuTheoNgay.length !== soNgay ||
      byUse.congNguonTheoNgay.length !== soNgay ||
      byUse.ngayChuaDuChungCuKetLuan.length !== soNgay
    ) {
      throw new Error('Cổng nguồn Q10/Q11 theo việc không khớp toàn bộ ngày tra');
    }
    const theoNgay = byUse.chiTietChungCuTheoNgay.map((row, i) => {
      const gate = byUse.congNguonTheoNgay[i];
      if (
        row.ngayDanSu !== dates[i] ||
        gate?.ngayDanSu !== dates[i] ||
        gate.congNguon.maMucNguon !== muc.maMucNguon ||
        gate.congNguon.duocKetLuanNgay !== false ||
        gate.congNguon.duocPhepPhoChu !== false ||
        !gate.congNguon.lyDoChan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE') ||
        byUse.ngayChuaDuChungCuKetLuan[i] !== dates[i] ||
        row.mucNguon.nenCoChungCu.length !== gate.congNguon.soRuleCoNenNguonTungDieuKien ||
        row.mucNguon.kyCoChungCu.length !== gate.congNguon.soRuleCoKyNguonTungDieuKien
      ) {
        throw new Error('Chứng cứ Q11 và cổng Q10 khác ngày, khác việc hoặc giả quyền kết luận');
      }
      return {
        ngayDanSu: row.ngayDanSu,
        soDieuKienNenNguonKhop: row.mucNguon.nenCoChungCu.length,
        soDieuKienKyNguonKhop: row.mucNguon.kyCoChungCu.length,
        lyDoChan: gate.congNguon.lyDoChan,
        kyChuyenBietKhongHoaGiaiQ10: byUse.kyChuyenBietKhongHoaGiaiTheoNgay[i]!.chungCu,
        loaiTruSauDangQ10TheoViec: byUse.loaiTruSauDangQ10TheoNgay[i]!.chungCu,
        phepCanSauDangGiaDinhQ10TheoViec: byUse.phepCanSauDangGiaDinhQ10TheoNgay[i]!.chungCu,
        kyChuyenBietBoSungQ10TheoViec: byUse.kyChuyenBietBoSungTheoNgay[i]!.chungCu,
        khongChuNenQ10TheoViec: byUse.khongChuNenQ10TheoNgay[i]!.quyTac,
        canBinhThangHoiQ10: gate.congNguon.canBinhThangHoiQ10,
        duocKetLuanNgay: false as const,
      };
    });
    return {
      maMucNguon: muc.maMucNguon,
      tenHan: muc.tenHan,
      muiGio,
      tuNgay,
      denNgay,
      soNgay,
      phamVi: 'CHUNG_CU_NGUON_THEO_VIEC_KHONG_TUYEN_NGAY',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      ngayDaDuocChon: [],
      theoNgay,
    };
  }

  private taoDauVetNguonTrangQ11(
    chiTiet: ChiTietChungCuMucCongKhaiQ11,
    pc01: Readonly<TomTatNguonNgayPC01>,
    sourcesKnownComplete: readonly { maMucNguon: string }[],
  ): DauVetNguonQ11TheoNgay {
    const selected = kiemTraMucDaChonTheoPC01(chiTiet.chungNhanTronMenhDeNguon, chiTiet.maMucNguon);
    if (
      sourcesKnownComplete.some((row) => row.maMucNguon === selected.maMucNguon) !==
        selected.duDieuKienNguonQ11TheoNgay ||
      (pc01.soMucQ11DaKhoaDieuKienTrongNgay === 0 && selected.duDieuKienNguonQ11TheoNgay)
    )
      throw new Error('Q10 PC01: việc đang tra trái với kiểm chứng nguồn 73 mục cùng ngày');
    if (
      !Number.isInteger(chiTiet.soDieuKienNenNguon) ||
      chiTiet.soDieuKienNenNguon < 0 ||
      !Number.isInteger(chiTiet.soDieuKienKyNguon) ||
      chiTiet.soDieuKienKyNguon < 0 ||
      chiTiet.soDieuKienNenNguon !== chiTiet.nenNguonTungRule.length ||
      chiTiet.soDieuKienKyNguon !== chiTiet.kyNguonTungRule.length ||
      chiTiet.duocKetLuanNgay !== false ||
      !chiTiet.lyDoChuaDuKetLuan.includes('Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE') ||
      pc01?.soMucQ11DaKhoaVanBan !== 73 ||
      !Number.isInteger(pc01.soMucQ11DaKhoaDieuKienTrongNgay) ||
      !Number.isInteger(pc01.soMucQ11ChuaKhoaDieuKienTrongNgay) ||
      pc01.soMucQ11DaKhoaDieuKienTrongNgay < 0 ||
      pc01.soMucQ11ChuaKhoaDieuKienTrongNgay < 0 ||
      pc01.soMucQ11DaKhoaDieuKienTrongNgay + pc01.soMucQ11ChuaKhoaDieuKienTrongNgay !== 73 ||
      !Number.isInteger(pc01.soMenhDeGocChuaKhoaDieuKienTrongNgay) ||
      pc01.soMenhDeGocChuaKhoaDieuKienTrongNgay < pc01.soMucQ11ChuaKhoaDieuKienTrongNgay ||
      !Number.isInteger(pc01.soNhomMenhDeGocChuaKhoa) ||
      pc01.soNhomMenhDeGocChuaKhoa < 0 ||
      pc01.soNhomMenhDeGocChuaKhoa > pc01.soMenhDeGocChuaKhoaDieuKienTrongNgay ||
      !Array.isArray(pc01.namNhomMenhDeGocChuaKhoaXuatHienNhieu) ||
      pc01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.length !==
        Math.min(5, pc01.soNhomMenhDeGocChuaKhoa) ||
      pc01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.some(
        (group, i, groups) =>
          !group ||
          !group.chuHan ||
          !group.loai ||
          !Number.isInteger(group.soLanChuaKhoa) ||
          !Number.isInteger(group.soMucLienQuan) ||
          group.soLanChuaKhoa < group.soMucLienQuan ||
          group.soMucLienQuan < 1 ||
          group.soMucLienQuan > 73 ||
          group.soLanChuaKhoa > pc01.soMenhDeGocChuaKhoaDieuKienTrongNgay ||
          (i > 0 && groups[i - 1]!.soMucLienQuan < group.soMucLienQuan) ||
          !Array.isArray(group.mucLienQuan) ||
          group.mucLienQuan.length !== group.soMucLienQuan ||
          new Set(
            group.mucLienQuan.map(
              (muc: NhomMenhDeQ11ChuaKhoa['mucLienQuan'][number]) => muc.maMucNguon,
            ),
          ).size !== group.soMucLienQuan ||
          group.mucLienQuan.some(
            (muc: NhomMenhDeQ11ChuaKhoa['mucLienQuan'][number]) =>
              !/^Q11:SECTION_(?:0[1-9]|[1-6]\d|7[0-3])$/.test(muc.maMucNguon) ||
              !/^\d+[ab]$/.test(muc.trangHanMoDau) ||
              !Number.isInteger(muc.trangViet) ||
              muc.trangViet < 1,
          ),
      ) ||
      pc01.daKhoaCanCatHungVaNgoaiLeQ10 !== false ||
      pc01.duocQuyetDinhChuNenKy !== false
    )
      throw new Error('Dấu vết Q11 trang nguồn sai scope hoặc giả quyền phô chú');
    return {
      trangThaiMucDaChonPC01: selected,
      trangThaiNguonNgayPC01: pc01,
      soDieuKienNenNguonKhop: chiTiet.soDieuKienNenNguon,
      soDieuKienKyNguonKhop: chiTiet.soDieuKienKyNguon,
      lyDoChan: chiTiet.lyDoChuaDuKetLuan,
      khongChuNenQ10TheoViec: chiTiet.khongChuNenQ10TheoViec,
      loaiTruSauDangQ10TheoViec: chiTiet.loaiTruSauDangQ10TheoViec,
      phepCanSauDangGiaDinhQ10TheoViec: chiTiet.phepCanSauDangGiaDinhQ10TheoViec,
      kyChuyenBietBoSungQ10TheoViec: chiTiet.kyChuyenBietBoSungQ10TheoViec,
      duocKetLuanNgay: false,
    };
  }

  /**
   * D5 common source-evidence pagination across months (up to 366 civil days,
   * at most 31 per page). It never filters, ranks or recommends dates.
   * Reuses this controller's ONE existing one-day Q10/Q11 source kernel;
   * the canonical paginator applies the independent publication gate.
   */
  @Get('activity-source-pages')
  async xemTrangChungCuKhoangTheoViec(
    @Query('maMucNguon') maMucNguon?: string,
    @Query('tuNgay') tuNgay?: string,
    @Query('denNgay') denNgay?: string,
    @Query('muiGio') zoneQuery?: string,
    @Query('conTro') conTro?: string,
    @Query('gioiHan') gioiHanQuery?: string,
  ): Promise<
    Omit<TrangNguonUngVien, 'dong'> & {
      muiGio: string;
      ngayDaDuocChon: readonly never[];
      dong: readonly (DongNguonUngVien & { chungCuNguon: DauVetNguonQ11TheoNgay })[];
    }
  > {
    if (!maMucNguon || !tuNgay || !denNgay) {
      throw new BadRequestException('Cần mã mục Q11 và đủ ngày bắt đầu/kết thúc YYYY-MM-DD');
    }
    const muiGio = zoneQuery ?? 'Asia/Ho_Chi_Minh';
    if (gioiHanQuery !== undefined && !/^(?:[1-9]|[12]\d|3[01])$/.test(gioiHanQuery)) {
      throw new BadRequestException('Mỗi trang chứng cứ chỉ được 1–31 ngày');
    }
    const dauVetTheoNgay = new Map<string, DauVetNguonQ11TheoNgay>();
    try {
      // Validate the actual IANA zone before running even one factor pass.
      taoThoiDiemGiuaNgayTaiMuiGio(tuNgay, muiGio);
      taoThoiDiemGiuaNgayTaiMuiGio(denNgay, muiGio);
      if (conTro !== undefined) taoThoiDiemGiuaNgayTaiMuiGio(conTro, muiGio);
      const page = await layTrangNguonUngVien(
        {
          maMucNguonQ11: maMucNguon,
          tuNgay,
          denNgay,
          conTro,
          gioiHan: gioiHanQuery === undefined ? undefined : Number(gioiHanQuery),
        },
        (ngayIso) => {
          const source = this.xemChungCuNgay(ngayIso, muiGio, maMucNguon);
          if (
            !source.ketQuaLuanSachTheoMuc ||
            source.ngayDanSu !== ngayIso ||
            source.duocKetLuanNgay !== false ||
            source.chiTietMucDaChon?.maMucNguon !== maMucNguon
          ) {
            throw new Error('Cổng một ngày Q10/Q11 thiếu hoặc sai chứng cứ nguồn theo việc');
          }
          dauVetTheoNgay.set(
            ngayIso,
            this.taoDauVetNguonTrangQ11(
              source.chiTietMucDaChon,
              source.trangThaiNguonNgayPC01,
              source.mucDaKhoaTronNguonQ11,
            ),
          );
          return source.ketQuaLuanSachTheoMuc;
        },
      );
      const dong = page.dong.map((item) => {
        const chungCuNguon = dauVetTheoNgay.get(item.ngayIso);
        if (!chungCuNguon) throw new Error('Không tìm được chứng cứ Q11 cùng ngày trong trang');
        return { ...item, chungCuNguon };
      });
      if (dauVetTheoNgay.size !== page.soDong) {
        throw new Error('Dấu vết Q11 không đủ hoặc bị lặp ngày trong trang');
      }
      return { ...page, dong, muiGio, ngayDaDuocChon: [] };
    } catch (error) {
      if (error instanceof RangeError || error instanceof TypeError) {
        throw new BadRequestException(
          'Mã mục, khoảng ngày, con trỏ hoặc múi giờ IANA không hợp lệ',
        );
      }
      throw error;
    }
  }

  /**
   * Exactly ONE day; deliberately not a date candidate search endpoint.
   * A matching raw original Yi rule must NEVER be described as a "good day".
   */
  @Get('day-source-evidence')
  xemChungCuNgay(
    @Query('ngayDanSu') ngayQuery?: string,
    @Query('muiGio') zoneQuery?: string,
    @Query('maMucNguon') mucQuery?: string,
  ): ChungCuNgayNguonQ11CongKhai {
    if (!ngayQuery) throw new BadRequestException('Cần ngày dân sự YYYY-MM-DD');
    const muiGio = zoneQuery ?? 'Asia/Ho_Chi_Minh';
    try {
      phanTichNgayDanSu(ngayQuery);
      taoThoiDiemGiuaNgayTaiMuiGio(ngayQuery, muiGio);
    } catch (error) {
      if (error instanceof TypeError || error instanceof RangeError) {
        throw new BadRequestException('Ngày dân sự hoặc múi giờ IANA không hợp lệ');
      }
      throw error;
    }
    if (mucQuery !== undefined && !DANH_MUC_73_DUNG_SU_Q11.some((x) => x.maMucNguon === mucQuery)) {
      throw new BadRequestException('Mã mục Q11 không thuộc 73 đề mục nguyên bản');
    }

    const data = traChungCuHaiChieuQ11(
      [ngayQuery],
      muiGio,
      { lich: this.lich, yeuTo: this.factors, quyTac: this.rules },
      mucQuery,
    );
    const entry = data.theoNgay[0]!;
    const pc01 = entry.trangThaiNguonNgayPC01;
    if (
      pc01.soMucQ11DaKhoaVanBan !== 73 ||
      pc01.soMucQ11DaKhoaDieuKienTrongNgay !== entry.mucDaKhoaTronNguonQ11.length ||
      pc01.soMucQ11DaKhoaDieuKienTrongNgay + pc01.soMucQ11ChuaKhoaDieuKienTrongNgay !== 73 ||
      pc01.daKhoaCanCatHungVaNgoaiLeQ10 !== false ||
      pc01.duocQuyetDinhChuNenKy !== false
    )
      throw new Error('Q10 PC01: số mục Q11 xác minh theo ngày không khớp nguồn gốc');
    const mucCoChungCuTungRule = entry.chiTietMucCoChungCuNguon.map(
      (muc): MucChungCuNguonCongKhaiQ11 => ({
        maMucNguon: muc.maMucNguon,
        tenHan: muc.tenHan,
        soDieuKienNenNguon: muc.nenCoChungCu.length,
        soDieuKienKyNguon: muc.kyCoChungCu.length,
        duocKetLuanNgay: false,
      }),
    );
    const mucCoCauPhamVi: MucNguonCoCauPhamViQ11[] = entry.chiTietMucCoMenhDePhamVi.map((row) => ({
      maMucNguon: row.maMucNguon,
      tenHan: row.tenHan,
      soCauCoPhamVi: row.menhDeCoPhamVi.length,
      trangThai: 'CO_CAU_DIEU_KIEN_CON_CHUA_KHOA_NGU_NGHIA',
      duocKetLuanNgay: false,
    }));
    const mucCoKhoangTiet = entry.chiTietKhoangTietNguon.map((row) => ({
      maMucNguon: row.maMucNguon,
      tenHan: row.tenHan,
      ketQuaKhoang: row.ketQuaKhoang,
      trangThai: 'CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE' as const,
      duocKetLuanNgay: false as const,
    }));
    const mucCoCauGhep = entry.chiTietMucCoCauGhep.map((row) => ({
      maMucNguon: row.maMucNguon,
      tenHan: row.tenHan,
      soCauGhep: row.menhDeToHop.length,
      trangThai: 'CO_CAU_GHEP_CHUA_KHOA_TOAN_TU' as const,
      duocKetLuanNgay: false as const,
    }));
    const mucDaKhoaTronNguonQ11 = entry.mucDaKhoaTronNguonQ11.map((row) => ({
      maMucNguon: row.maMucNguon,
      tenHan: row.tenHan,
      daKhoaTronNguonQ11: true as const,
      duocKetLuanNgay: false as const,
    }));
    let ketQuaLuanSachTheoMuc: KetQuaLuanHiepKy | null = null;
    let chiTietMucDaChon: ChiTietChungCuMucCongKhaiQ11 | null = null;
    if (data.theoViec) {
      const detail = data.theoViec.chiTietChungCuTheoNgay[0]!.mucNguon;
      const gate = data.theoViec.congNguonTheoNgay[0]!.congNguon;
      if (detail.maMucNguon !== gate.maMucNguon || gate.duocKetLuanNgay !== false) {
        throw new Error('Cổng nguồn Q10/Q11 không nhất quán chi tiết mục');
      }
      const q10Fingerprint = HAN_CORPUS_MANIFEST.find((entry) => entry.quyen === 10)?.sha256;
      const q11Fingerprint = HAN_CORPUS_MANIFEST.find((entry) => entry.quyen === 11)?.sha256;
      if (!q10Fingerprint || !q11Fingerprint) {
        throw new Error('Không có revision nguồn Hán Q10/Q11 đã ghim');
      }
      ketQuaLuanSachTheoMuc = ketQuaChuaDuCanCu(
        detail.maMucNguon,
        ngayQuery,
        `Q10:${q10Fingerprint};Q11:${q11Fingerprint}`,
        'CHUA_KHOA_NGUON',
        [],
        `SOURCE_ONLY_Q11_NOT_Q10_VERDICT: ${gate.lyDoChan.join('; ')}`,
      );
      const loiCongBo = kiemTraKetQuaLuanHiepKyTruocCongBo(ketQuaLuanSachTheoMuc);
      if (loiCongBo.length > 0) {
        throw new Error(`Chưa đủ chứng nhận Q10/Q11 công bố: ${loiCongBo.join('; ')}`);
      }
      chiTietMucDaChon = {
        maMucNguon: detail.maMucNguon,
        tenHan: detail.tenHan,
        soDieuKienNenNguon: detail.nenCoChungCu.length,
        soDieuKienKyNguon: detail.kyCoChungCu.length,
        duocKetLuanNgay: false,
        loaiTruSauDangQ10TheoViec: data.theoViec.loaiTruSauDangQ10TheoNgay[0]!.chungCu,
        phepCanSauDangGiaDinhQ10TheoViec:
          data.theoViec.phepCanSauDangGiaDinhQ10TheoNgay[0]!.chungCu,
        kyChuyenBietBoSungQ10TheoViec: data.theoViec.kyChuyenBietBoSungTheoNgay[0]!.chungCu,
        khongChuNenQ10TheoViec: data.theoNgay[0]!.khongChuNenQ10.cacQuyTac.filter(
          (row) => row.maMucNguonQ11 === detail.maMucNguon,
        ),
        nenNguonTungRule: detail.nenCoChungCu,
        kyNguonTungRule: detail.kyCoChungCu,
        menhDeCoPhamVi: detail.menhDeCoPhamVi,
        menhDeToHop: detail.menhDeToHop,
        khoangTietNguonQ11: data.theoViec.khoangTietNguonTheoNgay[0]!.chungCu,
        phuDinhNghiMuaVuQ11: data.theoViec.phuDinhNghiMuaVuTheoNgay[0]!.chungCu,
        gioiHanBatTuongQ4: data.theoViec.gioiHanBatTuongQ4TheoNgay[0]!.chungCu,
        ranhMauThuongQ5: data.theoViec.ranhMauThuongQ5TheoNgay[0]!.chungCu,
        thuTuMauThuongQ10: data.theoViec.thuTuMauThuongQ10TheoNgay[0]!.chungCu,
        lienHeNguonQ10TheoViecCon: data.theoViec.lienHeNguonQ10TheoNgay[0]!.lienHeNguonQ10,
        lienHeKhongChuNenPC09PC11: data.theoViec.lienHePC09PC11TheoNgay[0]!.lienHe,
        kyChuyenBietKhongHoaGiaiQ10: data.theoViec.kyChuyenBietKhongHoaGiaiTheoNgay[0]!.chungCu,
        canBinhThangHoiQ10: gate.canBinhThangHoiQ10,
        chungNhanTronMenhDeNguon: detail.chungNhanTronMenhDeNguon,
        soRuleChuaDuNguon: detail.soRuleChuaDuNguon,
        soRuleChuaDuPhuongPhap: detail.soRuleChuaDuPhuongPhap,
        lyDoChuaDuKetLuan: gate.lyDoChan,
      };
    }

    return {
      trangThaiNguonNgayPC01: pc01,
      khongChuNenQ10: data.theoNgay[0]!.khongChuNenQ10,
      ngayDanSu: ngayQuery,
      muiGio,
      phamVi: 'CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10',
      trangThaiKetLuan: 'CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH',
      duocKetLuanNgay: false,
      mucCoChungCuTungRule,
      mucCoCauPhamVi,
      mucCoCauGhep,
      lienHeNgayCanChiQ10Q11: entry.lienHeNgayCanChiQ10Q11,
      mucCoKhoangTiet,
      mucDaKhoaTronNguonQ11,
      soMucChuaCoCrosswalk: entry.soMucChuaCoQuyTacNguon,
      kyChuyenBietKhongHoaGiaiQ10: entry.kyChuyenBietKhongHoaGiaiQ10,
      binhThangHoiCanKyQ10: entry.binhThangHoiCanKyQ10,
      phuChuThoVuongNguyetBieu: entry.phuChuThoVuongNguyetBieu,
      bonYeuToNguonQ5ChoPC31: {
        ...entry.bonYeuToNguonQ5ChoPC31,
        ngayDanSu: ngayQuery,
        muiGio,
      },
      chiTietMucDaChon,
      ketQuaLuanSachTheoMuc,
      maKhoanQ10BiChanNguon: MUC_NGUON_PHO_CHU_Q10.filter(
        (clause) => clause.trangThai === 'BI_CHAN_NGUON',
      ).map((clause) => clause.ma),
    };
  }
}
