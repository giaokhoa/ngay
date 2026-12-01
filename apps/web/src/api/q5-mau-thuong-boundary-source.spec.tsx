import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { kiemTraRanhMauThuongQ5, type RanhMauThuongQ5Api } from './book';
import { ChungCuRanhMauThuongQ5 } from '../components/q11-day-source-explorer';

const common = {
  maChan: 'Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA',
  ketQuaMenhDeMauThuong: 'CHUA_DU_CHUNG_CU',
  duocPhepGhiNhanNhanToQ11: false,
  duocPhepKetLuanNgay: false,
} as const;
const proof: readonly RanhMauThuongQ5Api[] = [
  {
    ...common,
    ngay: '2026-04-16',
    vungRanh: 'NGOAI_18_NGAY_THO_VUONG',
    ngayBatDau: null,
    ngayLap: null,
    dangThoVuongQ1: false,
    daQuaNgayBatDau: false,
  },
  {
    ...common,
    ngay: '2026-04-17',
    vungRanh: 'NGAY_DAU_18_NGAY',
    ngayBatDau: '2026-04-17',
    ngayLap: '2026-05-05',
    dangThoVuongQ1: true,
    daQuaNgayBatDau: false,
  },
  {
    ...common,
    ngay: '2026-04-18',
    vungRanh: 'SAU_NGAY_DAU_TRUOC_LAP',
    ngayBatDau: '2026-04-17',
    ngayLap: '2026-05-05',
    dangThoVuongQ1: true,
    daQuaNgayBatDau: true,
  },
  {
    ...common,
    ngay: '2026-05-05',
    vungRanh: 'NGAY_LAP',
    ngayBatDau: '2026-04-17',
    ngayLap: '2026-05-05',
    dangThoVuongQ1: false,
    daQuaNgayBatDau: false,
  },
];

describe('D4/D8 Q5 母倉 public source boundary replay', () => {
  it('accepts all four independently known Q1 boundary positions ONLY for Q11 §§53/68/69/70', () => {
    expect(proof).toHaveLength(4);
    for (const day of proof) {
      for (const section of [53, 68, 69, 70]) {
        expect(kiemTraRanhMauThuongQ5('Q11:SECTION_' + section, day.ngay, day)).toBe(true);
      }
      for (const section of [27, 52, 67, 71, 72]) {
        expect(kiemTraRanhMauThuongQ5('Q11:SECTION_' + section, day.ngay, day)).toBe(false);
      }
      expect(kiemTraRanhMauThuongQ5('Q11:SECTION_53', '2027-04-18', day)).toBe(false);
      expect(day.duocPhepGhiNhanNhanToQ11).toBe(false);
      expect(day.duocPhepKetLuanNgay).toBe(false);
    }
    expect(kiemTraRanhMauThuongQ5('Q11:SECTION_27', '2026-04-17', null)).toBe(true);
    expect(kiemTraRanhMauThuongQ5('Q11:SECTION_53', '2026-04-17', null)).toBe(false);
    expect(kiemTraRanhMauThuongQ5('Q11:SECTION_53', '2026-04-17', undefined as never)).toBe(false);
  });

  it('refuses source-text interpretation, fake Yi, shifted 18-day boundary and mismatching status flags', () => {
    const source = proof[1]!;
    for (const patch of [
      { maChan: 'Q5_ORACLE_VERIFIED' },
      { ketQuaMenhDeMauThuong: 'KHOP_DIEU_KIEN' },
      { duocPhepGhiNhanNhanToQ11: true },
      { duocPhepKetLuanNgay: true },
      { ngay: '2026-04-18' },
      { ngayBatDau: '2026-04-18' },
      { ngayLap: '2026-05-04' },
      { ngayLap: '2026-05-06' },
      { vungRanh: 'NGAY_LAP' },
      { vungRanh: 'SAU_NGAY_DAU_TRUOC_LAP' },
      { daQuaNgayBatDau: true },
      { dangThoVuongQ1: false },
      { ngayBatDau: null },
      { ngayLap: null },
    ]) {
      expect(
        kiemTraRanhMauThuongQ5('Q11:SECTION_53', source.ngay, {
          ...source,
          ...patch,
        } as RanhMauThuongQ5Api),
      ).toBe(false);
    }
    expect(
      kiemTraRanhMauThuongQ5('Q11:SECTION_53', '2026-04-18', {
        ...proof[2]!,
        ngayLap: '2026-05-06',
      }),
    ).toBe(false);
  });

  it('renders exact historical source warning and Q1 context with no good/bad date verdict', () => {
    for (const original of proof) {
      const html = renderToStaticMarkup(<ChungCuRanhMauThuongQ5 chungCu={original} />);
      expect(html).toContain('Mẫu Thương Q5');
      expect(html).toContain('Q1');
      expect(html).toContain('土王後');
      expect(html).toContain('415–416');
      expect(html).toContain('422–423');
      expect(html).toContain('chưa đủ chứng cứ');
      expect(html).toContain('không phải lời kết luận ngày tốt hoặc ngày xấu');
      expect(html).not.toContain('Ngày tốt nhất');
      expect(html).not.toContain('Nên chọn ngày');
    }
    expect(renderToStaticMarkup(<ChungCuRanhMauThuongQ5 chungCu={null} />)).toBe('');
  });
});
