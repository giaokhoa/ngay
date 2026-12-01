import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { KetQuaDieuKienNguon } from './source-condition';
import { ChungCuKhoangTietNguonQ11 } from './q11-seasonal-source-interval';

/**
 * D4: a single necessary-condition refinement shared by §§63/65/66.
 * It may PROVE a combined seasonal Yi cannot apply to a date; it must never
 * promote a matching season+branch/officer to a final affirmative Yi, since
 * original Q10 balancing and full grammatical precedence remain unproven.
 */
export interface ChungCuPhuDinhNghiMuaVuQ11 {
  maMucNguon: 'Q11:SECTION_63' | 'Q11:SECTION_65' | 'Q11:SECTION_66';
  chuHanNghiNguon: string;
  dieuKienKhoang: KetQuaDieuKienNguon;
  dieuKienNgay: KetQuaDieuKienNguon;
  ketQuaToanMenhDe: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU';
  duocKetLuanNgay: false;
}

interface HinhMau {
  id: ChungCuPhuDinhNghiMuaVuQ11['maMucNguon'];
  han: string;
  dayTexts: readonly string[];
  offices: readonly ThapNhiTruc[];
  branches: readonly DiaChi[];
}

const MAU_NGUON: readonly HinhMau[] = [
  {
    id: 'Q11:SECTION_63',
    han: '宜立冬後立春前危日午日申日',
    dayTexts: ['危日', '午日', '申日'],
    offices: [ThapNhiTruc.NGUY],
    branches: [DiaChi.NGO, DiaChi.THAN],
  },
  {
    id: 'Q11:SECTION_65',
    han: '宜霜降後立春前執日危日收日',
    dayTexts: ['執日', '危日', '收日'],
    offices: [ThapNhiTruc.CHAP, ThapNhiTruc.NGUY, ThapNhiTruc.THU],
    branches: [],
  },
  {
    id: 'Q11:SECTION_66',
    han: '宜雨水後立夏前執日危日收日',
    dayTexts: ['執日', '危日', '收日'],
    offices: [ThapNhiTruc.CHAP, ThapNhiTruc.NGUY, ThapNhiTruc.THU],
    branches: [],
  },
] as const;

function tinhPhuDinhNgay(
  spec: HinhMau,
  canChi: Readonly<CanChi>,
  chiThang: DiaChi,
  coDoiThangTrongNgay: boolean,
): KetQuaDieuKienNguon {
  if (!Object.values(DiaChi).includes(canChi.chi) || !Object.values(DiaChi).includes(chiThang)) {
    throw new Error('Chi tháng/ngày không nằm trong mười hai địa chi nguồn');
  }
  // Day branch remains civil-day stable; officer can change mid-day at Jie.
  if (spec.branches.includes(canChi.chi)) return 'KHOP_DIEU_KIEN';
  if (coDoiThangTrongNgay) return 'CHUA_DU_CHUNG_CU';
  const officer = tinhThapNhiTruc(chiThang, canChi.chi);
  return spec.offices.includes(officer) ? 'KHOP_DIEU_KIEN' : 'KHONG_KHOP_DIEU_KIEN';
}

/**
 * Source input MUST be the 3 validated seasonal witnesses from the existing
 * ONE Q11 bundle. No extra ephemeris or new factor pass is performed here.
 */
export function phuDinhNghiMuaVuQ11TheoNguon(
  seasons: readonly ChungCuKhoangTietNguonQ11[],
  canChiNgay: Readonly<CanChi>,
  chiThang: DiaChi,
  coDoiThangTrongNgay: boolean,
): readonly ChungCuPhuDinhNghiMuaVuQ11[] {
  if (
    !Array.isArray(seasons) ||
    seasons.length !== MAU_NGUON.length ||
    typeof coDoiThangTrongNgay !== 'boolean'
  ) {
    throw new Error('Q11 nguồn mùa vụ không đúng ba đề mục hoặc tháng tiết');
  }
  return MAU_NGUON.map((spec, index) => {
    const season = seasons[index];
    const original = layNguyenVanHanMucQ11(spec.id);
    if (
      !season ||
      season.maMucNguon !== spec.id ||
      original?.nenHan !== spec.han ||
      season.trangViet !== 860 ||
      season.phiaVanBanHan !== 'YI' ||
      season.cacNgayNguonHan.join('|') !== spec.dayTexts.join('|') ||
      season.ketQuaToanMenhDe !== 'CHUA_DU_CHUNG_CU' ||
      season.duocKetLuanNgay !== false ||
      !['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'].includes(season.ketQuaKhoang)
    ) {
      throw new Error('Q11 mệnh đề Nghi mùa vụ mất nguyên chữ hoặc chứng cứ khoảng');
    }
    const date = tinhPhuDinhNgay(spec, canChiNgay, chiThang, coDoiThangTrongNgay);
    const outside = season.ketQuaKhoang === 'KHONG_KHOP_DIEU_KIEN';
    const definitelyFalse = outside || date === 'KHONG_KHOP_DIEU_KIEN';
    return {
      maMucNguon: spec.id,
      chuHanNghiNguon: spec.han,
      dieuKienKhoang: season.ketQuaKhoang,
      dieuKienNgay: date,
      ketQuaToanMenhDe: definitelyFalse ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
      phamVi: 'CHI_PHU_DINH_NGHI_GHEP_KHI_CO_CHUNG_CU',
      duocKetLuanNgay: false,
    };
  });
}
