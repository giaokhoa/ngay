import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraBinhHoiQ10,
  kiemTraCanBinhHoiTheoViec,
  type BinhHoiQ10Api,
  type VetBinhHoiQ10Api,
} from './q10-ping-hai-month';
import { ChungCuCanBinhThangHoiQ10 } from '../components/q11-day-source-explorer';

const DAY = '2026-11-29';
const original = [
  { id: 'Q11:SECTION_20', name: '安撫邊境', factor: '平日' as const, residual: true },
  { id: 'Q11:SECTION_20', name: '安撫邊境', factor: '死神' as const, residual: true },
  { id: 'Q11:SECTION_51', name: '開市', factor: '平日' as const, residual: false },
] as const;

const mkJi = (orig: (typeof original)[number]): VetBinhHoiQ10Api => ({
  maMucNguon: orig.id,
  tenHan: orig.name,
  maNhanToKy: orig.factor,
  ketQuaNguonQ11: 'KHOP_DIEU_KIEN',
  ketQuaTheoNguonQ10: orig.residual
    ? 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
    : 'KY_BINH_TU_THAN_NGUON_DA_MIEN_RIENG',
  daGiaiRiengKyCuaNhanTo: !orig.residual,
  laViecKyConLai: orig.residual,
  trangHan: 'WYG_010-32a..33b',
  trangViet: 'T1:791–793/PDF798–800',
  duocPhepKetLuanCaNgay: false,
  duocPhepGhiNenKy: false,
});

function full(): BinhHoiQ10Api {
  return {
    ngayDanSu: DAY,
    chiThangTheoTiet: 'HOI',
    trucTheoNgay: 'BINH',
    phepCan: 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG',
    soMenhDeNguonCoKyBinhTuThan: 3,
    soKyNhanToDuocGiaiRieng: 1,
    soKyNhanToVanGiu: 2,
    cacMenhDeKy: original.map(mkJi),
    phamVi: 'Q10_BINH_TU_THAN_HOI_THANG_CAN_KY_RIENG_KHONG_KET_LUAN_NGAY',
    duocPhepKetLuanCaNgay: false,
    duocPhepGhiNenKy: false,
  };
}

describe('Q10 平日 Hợi-month scoped Ji source: strict public certificate and UI', () => {
  it('allows source-grade per-factor waiver only, independent from selected-day verdict', () => {
    const cert = full();
    expect(kiemTraBinhHoiQ10(cert, DAY)).toBe(true);
    const byUse = {
      phepCan: cert.phepCan,
      cacKyNhanToNguon: cert.cacMenhDeKy.filter((r) => r.maMucNguon === 'Q11:SECTION_20'),
      soKyNguonDuocGiaiRieng: 0,
      soKyNguonVanGiu: 2,
      duocKetLuanNgay: false as const,
    };
    expect(kiemTraCanBinhHoiTheoViec(byUse, 'Q11:SECTION_20', cert)).toBe(true);
    expect(kiemTraCanBinhHoiTheoViec(byUse, 'Q11:SECTION_51', cert)).toBe(false);
    const other = {
      ...byUse,
      cacKyNhanToNguon: cert.cacMenhDeKy.filter((r) => r.maMucNguon === 'Q11:SECTION_51'),
      soKyNguonDuocGiaiRieng: 1,
      soKyNguonVanGiu: 0,
    };
    expect(kiemTraCanBinhHoiTheoViec(other, 'Q11:SECTION_51', cert)).toBe(true);
  });

  it('rejects fake global Yi/Ji, wrong month, forged military relaxation, duplicated source Ji, missing source and false counts', () => {
    const mutations: Array<(data: BinhHoiQ10Api) => void> = [
      (x) => Object.assign(x, { duocPhepKetLuanCaNgay: true }),
      (x) => Object.assign(x, { duocPhepGhiNenKy: true }),
      (x) => Object.assign(x, { chiThangTheoTiet: 'THAN' }),
      (x) => Object.assign(x, { trucTheoNgay: 'KHAI' }),
      (x) => Object.assign(x.cacMenhDeKy[0]!, { daGiaiRiengKyCuaNhanTo: true }),
      (x) =>
        Object.assign(x.cacMenhDeKy[2]!, {
          ketQuaTheoNguonQ10: 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG',
        }),
      (x) => Object.assign(x.cacMenhDeKy[1]!, { trangHan: 'WYG_010-74a' }),
      (x) => Object.assign(x.cacMenhDeKy[1]!, { maMucNguon: 'Q11:SECTION_36' }),
      (x) => Object.assign(x.cacMenhDeKy[1]!, { maNhanToKy: '平日' }),
      (x) => Object.assign(x, { soKyNhanToDuocGiaiRieng: 3 }),
      (x) => Object.assign(x, { soKyNhanToVanGiu: 0 }),
      (x) => Object.assign(x.cacMenhDeKy[2]!, { ketQuaNguonQ11: 'CHUA_DU_CHUNG_CU' }),
      (x) => Object.assign(x, { phepCan: 'KHONG_PHAI_BINH_NHAT' }),
    ];
    for (const mutate of mutations) {
      const forged = structuredClone(full());
      mutate(forged);
      expect(kiemTraBinhHoiQ10(forged, DAY)).toBe(false);
    }
    expect(kiemTraBinhHoiQ10(full(), '2026-11-30')).toBe(false);
  });

  it('renders bounded original-source exception, never says the day is selected', () => {
    const html = renderToStaticMarkup(<ChungCuCanBinhThangHoiQ10 chungCu={full()} />);
    expect(html).toContain('Bình nhật (Tử Thần)');
    expect(html).toContain('791–793');
    expect(html).toContain('WYG_010-32a');
    expect(html).toContain('sách giữ Kị riêng');
    expect(html).toContain('sách giải Kị do chính nhân tố này');
    expect(html).toContain('không được chọn hay loại ngày');
    expect(html).not.toContain('Ngày tốt nhất');
    expect(html).not.toContain('Nên chữa bệnh');
    const byUse = renderToStaticMarkup(
      <ChungCuCanBinhThangHoiQ10 chungCu={full()} maMucNguon="Q11:SECTION_51" />,
    );
    expect(byUse).not.toContain('安撫邊境');
    expect(byUse).toContain('開市');
    expect(renderToStaticMarkup(<ChungCuCanBinhThangHoiQ10 chungCu={undefined} />)).toBe('');
  });

  it('no claims for non-Hợi Ping or ambiguous Jie date', () => {
    const unknown = {
      ...full(),
      chiThangTheoTiet: 'THAN',
      phepCan: 'BINH_NHAT_NGOAI_THANG_HOI_CHUA_KHOA_NHANH_KHAC' as const,
      cacMenhDeKy: full().cacMenhDeKy.map((x) => ({
        ...x,
        daGiaiRiengKyCuaNhanTo: false,
        ketQuaTheoNguonQ10: 'CHUA_KHOA_TOAN_NGAY_HOAC_NHANH_KHAC' as const,
      })),
      soKyNhanToDuocGiaiRieng: 0,
      soKyNhanToVanGiu: 0,
    };
    expect(kiemTraBinhHoiQ10(unknown, DAY)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuCanBinhThangHoiQ10 chungCu={unknown} />);
    expect(html).toContain('chưa được suy miễn Kị');
    expect(html).not.toContain('sách giải Kị do chính nhân tố này');
    const jie = { ...unknown, phepCan: 'CHUA_DU_CHUNG_CU_GIAO_TIET' as const };
    expect(kiemTraBinhHoiQ10(jie, DAY)).toBe(true);
    expect(renderToStaticMarkup(<ChungCuCanBinhThangHoiQ10 chungCu={jie} />)).toContain(
      'Ngày giao tiết đổi tháng',
    );
  });
});
