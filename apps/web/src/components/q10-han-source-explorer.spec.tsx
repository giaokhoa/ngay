import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  layNguyenVanHanQ10,
  HAN_PC23_NGUYEN_THU_GOC,
  HAN_PC30_NGUYEN_THU_GOC,
  HAN_PC31_NGUYEN_THU_GOC,
  kiemTraSaiKhacPhoChuPC23,
  kiemTraSaiKhacPhoChuPC30,
  kiemTraSaiKhacPhoChuPC31,
} from '../api/book';
import {
  TraNguyenVanHanQ10,
  ChungCuSaiKhacPhoChuPC23,
  ChungCuSaiKhacPhoChuPC30,
  ChungCuSaiKhacPhoChuPC31,
} from './q10-han-source-explorer';

afterEach(() => vi.unstubAllGlobals());

const pc23Discrepancy = {
  ma: 'Q10_PHO_CHU_PC23_VIET_OMISSION',
  loai: 'VIET_HAN_NOI_DUNG',
  quyen: 10,
  anchorHan: 'KR3g0051_WYG_010-76a',
  banViet: 'KHONG_CO_CAU_VIET_TUONG_UNG',
  tapVietKhaoSat: 1,
  trangInVietDaKhaoSat: [836, 837],
  trangPdfVietDaKhaoSat: [843, 844],
  chinhSach: 'KHONG_KICH_HOAT_PC23_KHI_CHUA_CO_ORACLE',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
} as const;

const pc30Discrepancy = {
  ma: 'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM',
  loai: 'VIET_HAN_NOI_DUNG',
  quyen: 10,
  anchorHan: 'KR3g0051_WYG_010-77a',
  banViet: 'IN_NGUYET_KIEN_KHONG_PHAI_NGUYET_YEM',
  tenKyViet: 'Nguyệt kiến',
  tenKyHan: '月厭',
  tapVietKhaoSat: 1,
  trangInVietDaKhaoSat: [837],
  trangPdfVietDaKhaoSat: [844],
  chinhSach: 'GIU_SAI_KHAC_PC30_KHONG_XOA_KY',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
} as const;

const pc31Discrepancy = {
  ma: 'Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN',
  loai: 'VIET_HAN_NOI_DUNG',
  quyen: 10,
  anchorHan: 'KR3g0051_WYG_010-77a',
  banViet: 'BAY_CAP_THIEU_THANG_BAY_MAU_THAN',
  tapVietKhaoSat: 1,
  trangInVietDaKhaoSat: [837, 838],
  trangPdfVietDaKhaoSat: [844, 845],
  capThieuChinhXac: '七月戊申',
  soCapHan: 8,
  soCapViet: 7,
  chinhSach: 'KHONG_TU_THEM_CAP_VIET_HOAC_TUYEN_BO_PHO_CHU_PC31',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
} as const;

const original = (id: string) => ({
  quyen: 10,
  maKhoan: id,
  so: Number(id.slice(-2)),
  trangHan: [id.endsWith('31') || id.endsWith('30') ? 'WYG_010-77a' : 'WYG_010-76a'],
  nguyenVanHan: id.endsWith('31')
    ? HAN_PC31_NGUYEN_THU_GOC
    : id.endsWith('30')
      ? HAN_PC30_NGUYEN_THU_GOC
      : HAN_PC23_NGUYEN_THU_GOC,
  trangVietDinhVi: id.endsWith('23') ? null : 837,
  tinhTrangBanViet: id.endsWith('23')
    ? 'BI_LUOC_KHOAN_PC23'
    : id.endsWith('30')
      ? 'KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30'
      : id.endsWith('31')
        ? 'BI_LUOC_CAP_THANG_BAY_PC31'
        : 'DA_DINH_VI_CHUA_DU_ORACLE',
  chiTietSaiKhac: id.endsWith('23')
    ? pc23Discrepancy
    : id.endsWith('30')
      ? pc30Discrepancy
      : id.endsWith('31')
        ? pc31Discrepancy
        : null,
  phamVi: 'NGUYEN_VAN_HAN_Q10_CHUA_ORACLE_PHO_CHU_31_KHOAN',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
});

describe('D8 original Hán 31 Q10 clauses: ONE source reader, no 31 date engines', () => {
  it('SSR 31 source options, Hán/Việt discrepancy warning and no DOB/date/automatic Zi verdict', () => {
    const html = renderToStaticMarkup(<TraNguyenVanHanQ10 />);
    expect(html).toContain('Đọc nguyên văn 31 khoản Phô chú Quyển 10');
    expect(html).toContain('Chọn một trong 31 khoản');
    expect(html).toContain('Khoản 23 · Thiếu câu Việt');
    expect(html).toContain('Khoản 30 · Việt Nguyệt Kiến / Hán Nguyệt Yếm');
    expect(html).toContain('Khoản 31 · Việt thiếu tháng bảy');
    expect(html.match(/<option/g)).toHaveLength(32);
    expect(html).not.toContain('type="date"');
    expect(html).not.toContain('ngày sinh');
    expect(html).not.toContain('Ngày tốt');
    expect(html).toContain('chưa đủ nguồn song bản');
  });

  it('PC23 is fetched by ONE source ID, not an original Vietnamese translation or a date evaluator', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => original('Q10:PHO_CHU_23'),
    });
    vi.stubGlobal('fetch', fetcher);
    const result = await layNguyenVanHanQ10('Q10:PHO_CHU_23');
    expect(result.nguyenVanHan).toContain('專忌');
    expect(result.tinhTrangBanViet).toBe('BI_LUOC_KHOAN_PC23');
    expect(result.trangVietDinhVi).toBeNull();
    expect(result.chiTietSaiKhac).toEqual(pc23Discrepancy);
    expect(kiemTraSaiKhacPhoChuPC23(result.chiTietSaiKhac)).toBe(true);
    expect(result.duocPhepPhoChu).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const url = fetcher.mock.calls[0]![0] as string;
    expect(url).toContain('/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_23');
    expect(url).not.toContain('ngayDanSu');
  });

  it('client rejects forged full-oracle claims, PC23 false Vietnamese page or wrong item', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const invalid = ['Q10:PHO_CHU_00', 'Q10:PHO_CHU_32', 'Q11:SECTION_23', 'Q10:PHO_CHU_1'];
    for (const id of invalid) await expect(layNguyenVanHanQ10(id)).rejects.toThrow('01..31');
    expect(fetcher).not.toHaveBeenCalled();
    const good = original('Q10:PHO_CHU_23');
    for (const fake of [
      { ...good, duocPhepPhoChu: true },
      { ...good, duocKetLuanNgay: true },
      { ...good, maKhoan: 'Q10:PHO_CHU_24' },
      { ...good, so: 22 },
      { ...good, tinhTrangBanViet: 'DA_DINH_VI_CHUA_DU_ORACLE', trangVietDinhVi: 837 },
      { ...good, phamVi: 'FULL_VERIFIED_Q10' },
      { ...good, chiTietSaiKhac: null },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, ma: 'FAKE' } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, loai: 'DA_CO_VIET' } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, anchorHan: 'WYG_010-77a' } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, trangInVietDaKhaoSat: [837] } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, trangPdfVietDaKhaoSat: [842, 844] } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, duocPhepPhoChu: true } },
      { ...good, chiTietSaiKhac: { ...pc23Discrepancy, ngayTot: true } },
      { ...good, nguyenVanHan: 'Khoản 23: ngày nào cũng tốt' },
      { ...good, nguyenVanHan: HAN_PC23_NGUYEN_THU_GOC + '今日大吉' },
    ]) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => fake });
      await expect(layNguyenVanHanQ10('Q10:PHO_CHU_23')).rejects.toThrow('chưa phô chú');
    }
  });
});

describe('D8 Q10 PC30 bilingual conflict 月厭 vs Nguyệt kiến, anti-forgery and no Ji waiver', () => {
  it('exact original Hán and book source conflict accepted in existing API reader', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => original('Q10:PHO_CHU_30'),
    });
    vi.stubGlobal('fetch', fetcher);
    const got = await layNguyenVanHanQ10('Q10:PHO_CHU_30');
    expect(got.nguyenVanHan).toBe(HAN_PC30_NGUYEN_THU_GOC);
    expect(got.tinhTrangBanViet).toBe('KHAC_DANH_XUNG_NGUYET_KIEN_NGUYET_YEM_PC30');
    expect(got.chiTietSaiKhac).toEqual(pc30Discrepancy);
    expect(kiemTraSaiKhacPhoChuPC30(got.chiTietSaiKhac)).toBe(true);
    expect(got.duocPhepPhoChu).toBe(false);
    expect(got.duocKetLuanNgay).toBe(false);
  });

  it('forged Vietnamese agreement, swapped glyphs, fake source or Ji waiver are rejected', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const good = original('Q10:PHO_CHU_30');
    const fakes = [
      { ...good, chiTietSaiKhac: null },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, tenKyViet: 'Nguyệt yếm' } },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, tenKyHan: '月建' } },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, chinhSach: 'DUOC_XOA_KY' } },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, trangPdfVietDaKhaoSat: [843] } },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, duocPhepPhoChu: true } },
      { ...good, chiTietSaiKhac: { ...pc30Discrepancy, duocKetLuanNgay: true } },
      { ...good, tinhTrangBanViet: 'DA_DINH_VI_CHUA_DU_ORACLE' },
      { ...good, nguyenVanHan: HAN_PC30_NGUYEN_THU_GOC.replace('月厭', '月建') },
      { ...good, duocPhepPhoChu: true },
      { ...good, duocKetLuanNgay: true },
    ];
    for (const fake of fakes) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => fake });
      await expect(layNguyenVanHanQ10('Q10:PHO_CHU_30')).rejects.toThrow('chưa phô chú');
    }
  });

  it('renders both distinct factors and explicit no-day/no-Ji-waiver', () => {
    const html = renderToStaticMarkup(<ChungCuSaiKhacPhoChuPC30 saiKhac={pc30Discrepancy} />);
    expect(html).toContain('Nguyệt Kiến không phải Nguyệt Yếm');
    expect(html).toContain('月厭');
    expect(html).toContain('Nguyệt kiến');
    expect(html).toContain('837');
    expect(html).toContain('844');
    expect(html).toContain('không dùng PC30 để xóa Kị hoặc kết luận ngày');
    expect(html).not.toContain('Ngày tốt');
  });
});

describe('D8 Q10 PC31 bilingual seven-versus-eight source warning with client-side anti-forgery', () => {
  it('only matching Hán exact 8 rows and 7 Việt + tamper-proof API response are accepted', async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => original('Q10:PHO_CHU_31') });
    vi.stubGlobal('fetch', fetcher);
    const result = await layNguyenVanHanQ10('Q10:PHO_CHU_31');
    expect(result.nguyenVanHan).toContain('六月甲子七月戊申八月庚辰');
    expect(result.tinhTrangBanViet).toBe('BI_LUOC_CAP_THANG_BAY_PC31');
    expect(result.chiTietSaiKhac).toEqual(pc31Discrepancy);
    expect(kiemTraSaiKhacPhoChuPC31(result.chiTietSaiKhac)).toBe(true);
    expect(result.duocPhepPhoChu).toBe(false);
    expect(result.duocKetLuanNgay).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const url = fetcher.mock.calls[0]![0] as string;
    expect(url).toContain('/book/volumes/10/original-clauses?maKhoan=Q10%3APHO_CHU_31');
  });

  it('rejects forged Vietnamese eighth month, wrong Hán verse, missing source discrepancy or claimed Ji waiver', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const good = original('Q10:PHO_CHU_31');
    for (const fake of [
      { ...good, chiTietSaiKhac: null },
      { ...good, tinhTrangBanViet: 'DA_DINH_VI_CHUA_DU_ORACLE' },
      { ...good, nguyenVanHan: HAN_PC31_NGUYEN_THU_GOC.replace('七月戊申', '') },
      { ...good, trangHan: ['WYG_010-76a'] },
      { ...good, chiTietSaiKhac: { ...pc31Discrepancy, soCapViet: 8 } },
      { ...good, chiTietSaiKhac: { ...pc31Discrepancy, capThieuChinhXac: '六月甲子' } },
      { ...good, chiTietSaiKhac: { ...pc31Discrepancy, trangPdfVietDaKhaoSat: [843, 845] } },
      { ...good, chiTietSaiKhac: { ...pc31Discrepancy, duocPhepPhoChu: true } },
      { ...good, chiTietSaiKhac: { ...pc31Discrepancy, ngayTot: true } },
      { ...good, duocKetLuanNgay: true },
      { ...good, duocPhepPhoChu: true },
    ]) {
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => fake });
      await expect(layNguyenVanHanQ10('Q10:PHO_CHU_31')).rejects.toThrow('chưa phô chú');
    }
  });

  it('renders exact Vietnamese/Hán disagreement with explicit fail-closed user wording', () => {
    expect(kiemTraSaiKhacPhoChuPC31(pc31Discrepancy)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuSaiKhacPhoChuPC31 saiKhac={pc31Discrepancy} />);
    expect(html).toContain('bản Hán có tám cặp, bản Việt chỉ bảy cặp');
    expect(html).toContain('七月戊申');
    expect(html).toContain('837');
    expect(html).toContain('844');
    expect(html).toContain('Không tự bổ sung vào bản Việt');
    expect(html).toContain('không kết luận “mọi việc không Kị”');
    expect(html).not.toContain('Ngày tốt');
  });
});

describe('D8 Q10 PC23 original-source discrepancy replay in reader', () => {
  it('renders two adjacent Vietnamese investigation pages, Hán anchor and explicitly blocks a fake translation', () => {
    expect(kiemTraSaiKhacPhoChuPC23(pc23Discrepancy)).toBe(true);
    const html = renderToStaticMarkup(<ChungCuSaiKhacPhoChuPC23 saiKhac={pc23Discrepancy} />);
    expect(html).toContain('Q10_PHO_CHU_PC23_VIET_OMISSION');
    expect(html).toContain('KR3g0051_WYG_010-76a');
    expect(html).toContain('836–837');
    expect(html).toContain('843–844');
    expect(html).toContain('không phải nguồn Việt xác minh khoản PC23');
    expect(html).toContain('Không kích hoạt quy tắc hoặc kết luận ngày');
    expect(html).not.toContain('ngày tốt');
    expect(html).not.toContain('Ngày nên chọn');
  });

  it('adjacent PC22 still has its own original text, no imported PC23 discrepancy', async () => {
    const fetcher = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => original('Q10:PHO_CHU_22'),
    });
    vi.stubGlobal('fetch', fetcher);
    const result = await layNguyenVanHanQ10('Q10:PHO_CHU_22');
    expect(result.chiTietSaiKhac).toBeNull();
    expect(result.tinhTrangBanViet).toBe('DA_DINH_VI_CHUA_DU_ORACLE');
    expect(result.duocPhepPhoChu).toBe(false);
  });
});
