import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { layLoiDanSauDangQ10 } from '../api/book';
import { TraLoiDanSauDangQ10 } from './q10-han-source-explorer';

afterEach(() => vi.unstubAllGlobals());

const hanSix = [
  '其上吉足勝凶從宜不從忌',
  '上次吉足抵凶遇德從宜不從忌不遇從宜亦從忌',
  '中等吉不抵凶遇德則吉勝從宜不從忌不遇從忌不從宜',
  '中次凶勝於吉遇德始相抵從宜亦從忌不遇從忌不從宜',
  '其下凶又逢凶遇德從忌不從宜不遇諸事皆忌',
  '最下凶叠大凶遇德仍諸事皆忌',
] as const;
const grades = [
  'THUONG_GI_THANG_HUNG',
  'THUONG_THU_GI_DU_SUC_CHONG_HUNG',
  'TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG',
  'TRUNG_THU_HUNG_THANG_GI',
  'HA_HUNG_LAI_GAP_HUNG',
  'HA_NHAT_HUNG_CHONG_DAI_HUNG',
] as const;
const expectedSourceSemantics = [
  ['TU_NEN_KHONG_TU_KY', 'TU_NEN_KHONG_TU_KY'],
  ['TU_NEN_KHONG_TU_KY', 'TU_NEN_LAN_TU_KY'],
  ['TU_NEN_KHONG_TU_KY', 'TU_KY_KHONG_TU_NEN'],
  ['TU_NEN_LAN_TU_KY', 'TU_KY_KHONG_TU_NEN'],
  ['TU_KY_KHONG_TU_NEN', 'MOI_VIEC_DEU_KY'],
  ['MOI_VIEC_DEU_KY', 'CHUA_CO_CA_MENH_DE_RIENG_KHI_KHONG_GAP_DUC'],
] as const;
const thoPhu = [
  '營建宮室',
  '修宮室',
  '繕城郭',
  '築隄防',
  '興造動土',
  '修倉庫',
  '修置產室',
  '開渠穿井',
  '安碓磑',
  '補垣',
  '修飾垣墻',
  '平治道塗',
  '破屋壞垣',
  '栽種',
  '破土',
] as const;
const prefix = '除建破等日條例簡易及專忌之日無庸分别外餘分為六等';

const reply = () => ({
  quyen: 10,
  maNguon: 'Q10:COMMENTARY_SIX_GRADES_WYG_010-33b..34a',
  trangHan: ['WYG_010-33b', 'WYG_010-34a'],
  nguyenVanHan: prefix + hanSix.join(''),
  phamVi: 'NGUYEN_VAN_HAN_SAU_DANG_CHUA_DU_ORACLE_NGAY',
  duocPhepPhoChu: false,
  duocKetLuanNgay: false,
  chungCu: {
    ngoaiPhamViNguonHan: '除建破等日條例簡易及專忌之日無庸分别',
    ketQuaPhanDangTrongNgay: 'CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG',
    ketQuaDucNgayTheoNguon: 'CHUA_CO_ORACLE_DUC_AP_DUNG_CHO_SAU_DANG',
    chuaKhoaToanBoChuyenKyTheoViec: true,
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
    cauNguonNghiepVu: hanSix.map((text, i) => ({
      bac: grades[i]!,
      chuHanChinhXac: text,
      khiGapDuc: expectedSourceSemantics[i]![0],
      khiKhongGapDuc: expectedSourceSemantics[i]![1],
      phamVi: 'CHI_GIAI_NGHIA_CHU_NGUON_Q10_KHONG_LUAN_NGAY',
      duocPhepGanDangChoNgay: false,
      duocPhepPhoChu: false,
    })),
    haiViDuChuyenKyTheoViec: [
      {
        chuHanYeuTo: '土府',
        trangHan: 'WYG_010-27a',
        cauHanNguyenVan: '又為土府專忌' + thoPhu.join(''),
        cacViecHan: thoPhu,
        loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY',
        duocPhepGhiKy: false,
        duocPhepBoQuaCanBang: false,
        duocKetLuanNgay: false,
      },
      {
        chuHanYeuTo: '血支',
        trangHan: 'WYG_010-37b',
        cauHanNguyenVan: '又為血支專忌針刺',
        cacViecHan: ['針刺'],
        loai: 'VI_DU_HAN_Q10_THEO_VIEC_CHUA_PHAI_ORACLE_NGAY',
        duocPhepGhiKy: false,
        duocPhepBoQuaCanBang: false,
        duocKetLuanNgay: false,
      },
    ],
  },
});

describe('D8 Q10 six-grade Hán public source reader, NO day grade', () => {
  it('SSR shows explicit Hán-only method source button and release gate, never asks DOB or displays selected day', () => {
    const markup = renderToStaticMarkup(<TraLoiDanSauDangQ10 />);
    expect(markup).toContain('Đọc sáu đẳng cát–hung nguyên bản Hán Q10');
    expect(markup).toContain('Đọc lời dẫn và ví dụ Chuyên Kị');
    expect(markup).toContain('Chưa biết ngày nào thật sự thuộc một đẳng');
    expect(markup).toContain('không phải bảng chọn ngày');
    expect(markup).not.toContain('ngày sinh');
    expect(markup).not.toContain('type="date"');
  });

  it('GET uses the original SOURCE endpoint without sending a date, name, DOB, or a grade selector', async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => reply() });
    vi.stubGlobal('fetch', fetcher);
    const data = await layLoiDanSauDangQ10();
    expect(data.quyen).toBe(10);
    expect(data.chungCu.cauNguonNghiepVu).toHaveLength(6);
    expect(data.chungCu.haiViDuChuyenKyTheoViec).toHaveLength(2);
    expect(data.duocPhepPhoChu).toBe(false);
    expect(data.duocKetLuanNgay).toBe(false);
    expect(fetcher).toHaveBeenCalledOnce();
    const [url] = fetcher.mock.calls[0]!;
    expect(url).toBe('/book/volumes/10/six-grade-commentary');
  });

  it('rejects injected day permissions, missing method clauses, forged special taboo scope and source IDs', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const original = reply();
    const changes: Array<(x: ReturnType<typeof reply>) => void> = [
      (x) => {
        Object.assign(x, { duocKetLuanNgay: true });
      },
      (x) => {
        Object.assign(x, { phamVi: 'CHON_NGAY_DA_KHOA' });
      },
      (x) => {
        x.chungCu.cauNguonNghiepVu.pop();
      },
      (x) => {
        Object.assign(x.chungCu.cauNguonNghiepVu[0]!, { duocPhepGanDangChoNgay: true });
      },
      (x) => {
        Object.assign(x.chungCu.cauNguonNghiepVu[1]!, { khiKhongGapDuc: 'MOI_VIEC_DEU_KY' });
      },
      (x) => {
        Object.assign(x.chungCu.cauNguonNghiepVu[5]!, { khiGapDuc: 'TU_NEN_KHONG_TU_KY' });
      },
      (x) => {
        Object.assign(x.chungCu, { chuaKhoaToanBoChuyenKyTheoViec: false });
      },
      (x) => {
        Object.assign(x.chungCu.haiViDuChuyenKyTheoViec[0]!, { duocPhepGhiKy: true });
      },
      (x) => {
        Object.assign(x.chungCu.haiViDuChuyenKyTheoViec[1]!, { cacViecHan: ['嫁娶'] });
      },
      (x) => {
        Object.assign(x, { trangHan: ['WYG_010-77a'] });
      },
    ];
    for (const change of changes) {
      const altered = structuredClone(original);
      change(altered);
      fetcher.mockResolvedValueOnce({ ok: true, json: async () => altered });
      await expect(layLoiDanSauDangQ10()).rejects.toThrow('sai nguồn hoặc giả quyền');
    }
    expect(fetcher).toHaveBeenCalledTimes(changes.length);
  });
});
