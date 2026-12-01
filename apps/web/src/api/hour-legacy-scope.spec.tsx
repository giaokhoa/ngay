import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  GioThucHienApi,
  kiemTraGioLegacyChuaKetLuan,
  xemChiTietNgay,
  xemChiTietNgayTheoNgaySinh,
} from './date-selection';
import { BangGio } from '../components/activity-date-page';

const chi = ['TY', 'SUU', 'DAN', 'MAO', 'THIN', 'TI', 'NGO', 'MUI', 'THAN', 'DAU', 'TUAT', 'HOI'];
const gio = chi.map((chiGio) => ({
  phamVi: 'GIO_THAM_KHAO_LEGACY_CHUA_DU_Q32_Q10' as const,
  duocKetLuanGioTheoSach: false as const,
  chiGio,
  canChiGio: { can: 'GIAP', chi: chiGio },
  khoangGio: '00:00–01:59',
  thanHoangHac: { ma: 'THANH_LONG', ten: 'Thanh Long', loai: 'HOANG_DAO' as const },
  dauThanGio: [],
  dauGioThamKhao: [],
  xepLoai: 'NEN_DUNG' as const,
  lyDoTot: ['Dấu hiệu từ bảng giờ'],
  lyDoTranh: [],
  xungTuoi: [],
})) satisfies readonly GioThucHienApi[];
const makePayload = (hours: unknown, scope = 'LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU') => ({
  gioiHanNguon: { phamVi: scope, coDuCoSoDeChonNgay: false },
  gio: hours,
});
function stubResult(data: unknown) {
  const fetchMock = vi.fn(async (url: string, input: unknown) => {
    if (!url.startsWith('/date-selection/chi-tiet?') || !input) {
      throw new Error('Invalid hourly route');
    }
    return { ok: true, json: async () => data };
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
const when = new Date('2026-12-01T05:00:00Z');
afterEach(() => vi.unstubAllGlobals());

describe('D6: legacy hour indications cannot impersonate book-selected hours', () => {
  it('renders only when all 12 hours are explicitly unverified and never says “Nên dùng”', () => {
    expect(kiemTraGioLegacyChuaKetLuan(gio)).toBe(true);
    const html = renderToStaticMarkup(<BangGio gio={gio} nhanNguoi={[]} />);
    expect(html).toContain('Đối chiếu dấu hiệu giờ (tham khảo)');
    expect(html).toContain('Có dấu hiệu thuận');
    expect(html).toContain('chưa có oracle đủ để chọn giờ tốt');
    expect(html).not.toContain('>Nên dùng<');
    expect(html).not.toContain('Chọn giờ sau khi đã chọn ngày');
  });

  it('two independent public HTTP readers enforce false book-verdict + legacy scope', async () => {
    const spy = stubResult(makePayload(gio));
    await expect(xemChiTietNgay('AN_TANG', when, 'Asia/Ho_Chi_Minh', [])).resolves.toMatchObject({
      gio,
    });
    await expect(
      xemChiTietNgayTheoNgaySinh('AN_TANG', when, 'Asia/Ho_Chi_Minh', ['1984-06-15']),
    ).resolves.toMatchObject({ gio });
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it('rejects every flipped status, scope, duplicated/missing hour, wrong ordering and fake parent admission', async () => {
    const actions = [
      { ...gio[0]!, duocKetLuanGioTheoSach: true },
      { ...gio[0]!, phamVi: 'GIO_DA_CHON' },
    ];
    for (const forged of actions) {
      const mutated = [forged, ...gio.slice(1)];
      expect(kiemTraGioLegacyChuaKetLuan(mutated as GioThucHienApi[])).toBe(false);
      const html = renderToStaticMarkup(
        <BangGio gio={mutated as GioThucHienApi[]} nhanNguoi={[]} />,
      );
      expect(html).toContain('Không hiển thị nhãn giờ');
      stubResult(makePayload(mutated));
      await expect(xemChiTietNgay('AN_TANG', when, 'Asia/Ho_Chi_Minh', [])).rejects.toThrow(
        'chưa có giới hạn',
      );
      await expect(
        xemChiTietNgayTheoNgaySinh('AN_TANG', when, 'Asia/Ho_Chi_Minh', ['1984-06-15']),
      ).rejects.toThrow('chưa có giới hạn');
    }
    for (const mutated of [gio.slice(1), [...gio].reverse(), [gio[0]!, ...gio.slice(0, 11)]]) {
      expect(kiemTraGioLegacyChuaKetLuan(mutated)).toBe(false);
      stubResult(makePayload(mutated));
      await expect(xemChiTietNgay('AN_TANG', when, 'Asia/Ho_Chi_Minh', [])).rejects.toThrow(
        'chưa có giới hạn',
      );
    }
    stubResult(makePayload(gio, 'GIO_CHON_THEO_SACH'));
    await expect(xemChiTietNgay('AN_TANG', when, 'Asia/Ho_Chi_Minh', [])).rejects.toThrow(
      'chưa có giới hạn',
    );
  });
});
