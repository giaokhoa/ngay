import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  kiemTraKyKhongHoaGiaiQ10,
  kiemTraKyKhongHoaGiaiTheoViecQ10,
  type ChungCuKyKhongHoaGiaiQ10Api,
} from './q10-scoped-nonwaivable-ji';
import { ChungCuKyChuyenBietKhongHoaGiaiQ10 } from '../components/q11-day-source-explorer';

const DAY = '2026-11-29';
const source = [
  {
    factor: '兵禁' as const,
    ids: ['20', '21', '22'],
    names: ['安撫邊境', '選將訓兵', '出師'],
    folio: '62b' as const,
    viet: 821 as const,
    han: '兵禁忌安撫邊境選將訓兵出師與德合赦願併猶忌',
    ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY' as const,
  },
  {
    factor: '大煞' as const,
    ids: ['20', '21', '22'],
    names: ['安撫邊境', '選將訓兵', '出師'],
    folio: '63a' as const,
    viet: 821 as const,
    han: '大煞忌安撫邊境選將訓兵出師與德合併猶忌(赦願不得/與大煞併)',
    ngoaiLe: 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI' as const,
  },
  {
    factor: '血忌' as const,
    ids: ['38'],
    names: ['針刺'],
    folio: '63a' as const,
    viet: 822 as const,
    han: '血忌忌針刺與德合赦願併猶忌',
    ngoaiLe: 'DUC_HOP_XA_NGUYEN_VAN_KY' as const,
  },
];

const make = (): ChungCuKyKhongHoaGiaiQ10Api => {
  const statuses = ['KHOP_DIEU_KIEN', 'KHONG_KHOP_DIEU_KIEN', 'CHUA_DU_CHUNG_CU'] as const;
  const conclusions = [
    'KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC',
    'KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT',
    'CHUA_DU_CHUNG_CU_TRON_NGAY',
  ] as const;
  const rows = source.flatMap((rule) =>
    rule.ids.map((id, i) => ({
      maMucNguon: 'Q11:SECTION_' + id,
      tenHan: rule.names[i]!,
      nhanToKy: rule.factor,
      ketQuaMenhDeQ11: statuses[(Number(id) + (rule.factor === '兵禁' ? 0 : 1)) % 3]!,
      ketQuaKiemChungQ10: conclusions[(Number(id) + (rule.factor === '兵禁' ? 0 : 1)) % 3]!,
      folioQ10: rule.folio,
      trangVietQ10: rule.viet,
      chuHanQ10: rule.han,
      ngoaiLe: rule.ngoaiLe,
      duocPhepPhoChu: false as const,
      duocKetLuanNgay: false as const,
    })),
  );
  return {
    ngayDanSu: DAY,
    phamVi: 'Q10_NHAN_TO_KY_CHUYEN_BIET_GAP_DUC_VAN_GIU_CHUA_CAN_CAT_HUNG',
    bonNhomViecVaBayDieuKien: rows,
    soDieuKienKhop: rows.filter((r) => r.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN').length,
    soDieuKienKhongKhop: rows.filter((r) => r.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN').length,
    soDieuKienChuaDuNguon: rows.filter((r) => r.ketQuaMenhDeQ11 === 'CHUA_DU_CHUNG_CU').length,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
};

describe('Q10 source-specific nonwaivable Ji original 7 edges: strict client display gate', () => {
  it('three original factor groups across 7 Q11 entries, never a day verdict', () => {
    const cert = make();
    expect(kiemTraKyKhongHoaGiaiQ10(cert, DAY)).toBe(true);
    expect(cert.bonNhomViecVaBayDieuKien).toHaveLength(7);
    expect(
      kiemTraKyKhongHoaGiaiTheoViecQ10(
        cert.bonNhomViecVaBayDieuKien.filter((r) => r.maMucNguon === 'Q11:SECTION_20'),
        'Q11:SECTION_20',
        cert,
      ),
    ).toBe(true);
    expect(kiemTraKyKhongHoaGiaiTheoViecQ10([], 'Q11:SECTION_51', cert)).toBe(true);
    expect(
      kiemTraKyKhongHoaGiaiTheoViecQ10(cert.bonNhomViecVaBayDieuKien, 'Q11:SECTION_51', cert),
    ).toBe(false);
    expect(kiemTraKyKhongHoaGiaiQ10(cert, '2026-11-30')).toBe(false);
  });

  it('blocks forged verdict, waived Ji, mismatched Hán, false page, moved section, invented status, and count', () => {
    const variants: Array<(cert: ChungCuKyKhongHoaGiaiQ10Api) => void> = [
      (x) => Object.assign(x, { duocKetLuanNgay: true }),
      (x) => Object.assign(x, { duocPhepPhoChu: true }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[0]!, { duocPhepPhoChu: true }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[1]!, { maMucNguon: 'Q11:SECTION_51' }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[3]!, { tenHan: '納財' }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[3]!, { chuHanQ10: '與德合赦願併猶忌' }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[3]!, { folioQ10: '62b' }),
      (x) =>
        Object.assign(x.bonNhomViecVaBayDieuKien[3]!, { ketQuaMenhDeQ11: 'KHONG_KHOP_DIEU_KIEN' }),
      (x) => Object.assign(x.bonNhomViecVaBayDieuKien[6]!, { ketQuaKiemChungQ10: 'NGAY_TOT' }),
      (x) => Object.assign(x, { soDieuKienKhop: 7 }),
      (x) =>
        Object.assign(x.bonNhomViecVaBayDieuKien[6]!, {
          ngoaiLe: 'DUC_HOP_VAN_KY_XA_NGUYEN_KHONG_DONG_HOI',
        }),
    ];
    for (const change of variants) {
      const tampered = structuredClone(make());
      change(tampered);
      expect(kiemTraKyKhongHoaGiaiQ10(tampered, DAY)).toBe(false);
    }
  });

  it('renders original Hán scope and separate three statuses, never recommended day or medical advice', () => {
    const proof = make();
    const html = renderToStaticMarkup(
      <ChungCuKyChuyenBietKhongHoaGiaiQ10 chungCu={proof.bonNhomViecVaBayDieuKien} />,
    );
    expect(html).toContain('Kị chuyên biệt gặp Đức vẫn giữ');
    expect(html).toContain('WYG_010-62b');
    expect(html).toContain('WYG_010-63a');
    expect(html).toContain('Đại Sát');
    expect(html).toContain('Nhân tố Kị gốc');
    expect(html).toContain('không phải kết luận ngày tốt');
    expect(html).toContain('Chưa đủ chứng cứ');
    expect(html).not.toContain('Ngày tốt nhất');
    expect(html).not.toContain('Nên châm cứu');
    expect(renderToStaticMarkup(<ChungCuKyChuyenBietKhongHoaGiaiQ10 chungCu={[]} />)).toBe('');
  });
});
