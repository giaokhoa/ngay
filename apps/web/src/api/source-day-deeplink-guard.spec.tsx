import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import type { DuKienNgayLichApi } from './calendar';
import {
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
  xacNhanNgayNguonTuDuongDan,
} from './source-deep-links';
import { CongYeuCauTraNguon } from './source-reader-request-gate';
import { ChiTietNgay } from '../pages/public-calendar-page';
import { TraChungCuNguonQ11TheoNgay } from '../components/q11-day-source-explorer';

const Q11 = [
  { maMucNguon: 'Q11:SECTION_12', tieuDeHan: '宣政事' },
  { maMucNguon: 'Q11:SECTION_51', tieuDeHan: '開市' },
] as const;
const DAY: DuKienNgayLichApi = {
  ngayDanSu: '2028-02-29',
  muiGio: 'Asia/Ho_Chi_Minh',
  gioThamChieu: '12:00',
  sinhVuongCanNgayTaiChiNgay: 'TRUONG_SINH',
  canChiNgay: { can: 'GIAP', chi: 'TY' },
  canChiThangTaiGiuaNgay: { can: 'NHAM', chi: 'DAN' },
  canChiNamTaiGiuaNgay: { can: 'MAU', chi: 'THAN' },
  trucTaiGiuaNgay: 'TRU',
  tietKhiTrongNgay: [],
  ngayAmTrongThang: 5,
  ngaySoc: '2028-02-25',
  ngayCuoiThangAm: '2028-03-24',
  phamVi: 'DU_KIEN_LICH_PHAP_CHUA_PHO_CHU',
};

describe('D5 J1 civil calendar → exact J8 source-day ↔ J2 source-range, not an auspicious date', () => {
  it('builds EXACT date intent, preserves leap Feb29 and one canonical Q11 source heading, never DOB or a verdict', () => {
    expect(taoDuongDanTraNguonTheoNgay('2028-02-29')).toBe('/tra-cuu?ngayDanSu=2028-02-29');
    expect(taoDuongDanTraNguonTheoNgay('2028-02-29', 'Q11:SECTION_51')).toBe(
      '/tra-cuu?ngayDanSu=2028-02-29&maMucNguon=Q11%3ASECTION_51',
    );
    expect(taoDuongDanTraNguonTheoViecTrongNgay('2028-02-29')).toBe(
      '/chon-ngay?tuNgay=2028-02-29&denNgay=2028-02-29',
    );
    expect(xacNhanNgayNguonTuDuongDan('2028-02-29')).toBe('2028-02-29');
    expect(xacNhanNgayNguonTuDuongDan('2026-11-29')).toBe('2026-11-29');
  });

  it('every calendar day detail gives source-only J8/J2 direct links for precisely THAT day, no birth date requirement', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ChiTietNgay ngay={DAY} />
      </MemoryRouter>,
    );
    expect(html).toContain('Âm lịch: ngày 5');
    expect(html).toContain('href="/tra-cuu?ngayDanSu=2028-02-29&amp;muiGio=Asia%2FHo_Chi_Minh"');
    expect(html).toContain(
      'href="/chon-ngay?tuNgay=2028-02-29&amp;denNgay=2028-02-29&amp;muiGio=Asia%2FHo_Chi_Minh"',
    );
    expect(html).toContain('Đối chiếu nguồn Q11 cho đúng ngày này');
    expect(html).toContain('Tra chứng cứ theo việc trong ngày này');
    expect(html).toContain('Phần phô chú Nên / Kị chưa công bố');
    expect(html).not.toContain('ngaySinh=');
    expect(html).not.toContain('Người sinh');
    expect(html).not.toContain('Ngày tốt nhất');
  });

  it('source-day reader may prefill BOTH EXACT original heading and civil date, without any auto-fetch', () => {
    const html = renderToStaticMarkup(
      <TraChungCuNguonQ11TheoNgay
        muc={Q11}
        ngayMacDinh="2028-02-29"
        maMucMacDinh="Q11:SECTION_51"
      />,
    );
    expect(html).toContain('type="date" required="" value="2028-02-29"');
    expect(html).toContain('value="Q11:SECTION_51" selected=""');
    expect(html).toContain('Tra chứng cứ nguồn');
    expect(html).toContain('chưa cân');
    expect(html).not.toContain('Ngày tốt nhất');
    expect(html).not.toContain('Chứng cứ nguồn gốc, đã kết luận');
  });

  it('invalid date, forged source heading and query-string injection NEVER prefill a source day or bypass 73-book catalog', () => {
    const bad = [
      '',
      '2026-02-29',
      '2028-02-30',
      '2028-13-01',
      '2028-00-01',
      '0000-01-01',
      '2028-2-9',
      ' 2028-02-29 ',
      '2028-02-29T00:00',
      '2028-02-29&ngayTot=true',
      '2028-02-29%0D%0A',
      '2028-02-29?ngaySinh=2000-01-01',
      'abc',
      '<script>',
    ];
    for (const date of bad) {
      expect(xacNhanNgayNguonTuDuongDan(date)).toBeNull();
      expect(() => taoDuongDanTraNguonTheoNgay(date)).toThrow();
      expect(() => taoDuongDanTraNguonTheoViecTrongNgay(date)).toThrow();
      const html = renderToStaticMarkup(
        <TraChungCuNguonQ11TheoNgay muc={Q11} ngayMacDinh={date} />,
      );
      expect(html).toContain('id="ngay-chung-cu-q11"');
      expect(html).toContain('type="date" required="" value=""');
    }
    for (const badId of [
      'Q11:SECTION_00',
      'Q11:SECTION_74',
      'Q11:SECTION_51&ngayTot=true',
      'Q10:PHO_CHU_31',
      'Q11:SECTION_51%0A',
    ]) {
      expect(() => taoDuongDanTraNguonTheoNgay('2026-11-29', badId)).toThrow();
      const html = renderToStaticMarkup(
        <TraChungCuNguonQ11TheoNgay muc={Q11} maMucMacDinh={badId} />,
      );
      expect(html).toContain('<option value="" selected="">');
    }
    const unknownSource = renderToStaticMarkup(
      <TraChungCuNguonQ11TheoNgay muc={Q11} maMucMacDinh="Q11:SECTION_73" />,
    );
    expect(unknownSource).not.toContain('value="Q11:SECTION_73"');
  });

  it('without a source-day deep link the research form stays blank; no auto-selected today', () => {
    const html = renderToStaticMarkup(<TraChungCuNguonQ11TheoNgay muc={Q11} />);
    expect(html).toContain('type="date" required="" value=""');
    expect(html).toContain('value="" selected=""');
    expect(html).not.toContain('2028-02-29');
  });
});

describe('D5 source-readers HTTP race: changing day/heading makes old results unpublishable', () => {
  it('changing input aborts old source request; even non-cooperative network old resolve is ignored', async () => {
    const gate = new CongYeuCauTraNguon();
    const old = gate.moYeuCau();
    const committed: string[] = [];
    let releaseOld!: (value: string) => void;
    const stale = new Promise<string>((resolve) => {
      releaseOld = resolve;
    }).then((data) => {
      if (gate.conHieuLuc(old)) committed.push(data);
    });
    gate.huyYeuCauCu(); // Editing a day or Q11 section.
    expect(old.aborted).toBe(true);
    expect(gate.conHieuLuc(old)).toBe(false);
    releaseOld('STALE_Q11_SOURCE_WRONG_CIVIL_DAY');
    await stale;
    expect(committed).toEqual([]);

    const current = gate.moYeuCau();
    expect(gate.conHieuLuc(current)).toBe(true);
    expect(current.aborted).toBe(false);
    if (gate.conHieuLuc(current)) committed.push('SOURCE_FOR_NEW_DAY');
    expect(committed).toEqual(['SOURCE_FOR_NEW_DAY']);
    gate.ketThuc(old); // Late old finally must not terminate current fetch.
    expect(gate.conHieuLuc(current)).toBe(true);
    gate.ketThuc(current);
    expect(gate.conHieuLuc(current)).toBe(false);
  });

  it('second submit supersedes first; unmount aborts final and stale success/error/finally can never set state', () => {
    const gate = new CongYeuCauTraNguon();
    const first = gate.moYeuCau();
    const second = gate.moYeuCau();
    expect(first.aborted).toBe(true);
    expect(gate.conHieuLuc(first)).toBe(false);
    expect(gate.conHieuLuc(second)).toBe(true);
    gate.ketThuc(first);
    expect(gate.conHieuLuc(second)).toBe(true);
    gate.huyYeuCauCu(); // Component unmount or user changes source heading.
    expect(second.aborted).toBe(true);
    expect(gate.conHieuLuc(second)).toBe(false);
    gate.huyYeuCauCu(); // Idempotent.
    expect(gate.conHieuLuc(second)).toBe(false);
  });
});
