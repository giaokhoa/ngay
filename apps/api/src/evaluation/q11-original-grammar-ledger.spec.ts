import { describe, expect, it } from 'vitest';

import {
  NGUYEN_VAN_HAN_73_MUC_Q11,
  LOI_KET_CHUNG_HAN_Q11,
} from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import {
  DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11,
  layDauHieuNguPhapHanMucQ11,
  canhBaoNguPhapNguonQ11,
} from './q11-original-grammar-ledger';

const row = (n: number) => layDauHieuNguPhapHanMucQ11('Q11:SECTION_' + String(n).padStart(2, '0'))!;

describe('D4: original-Hán Q11 grammar/scope markers on 73 source sections, NOT executable grammar', () => {
  it('source grammar covers all original headings including 35 with no legacy crosswalk', () => {
    expect(DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11).toHaveLength(73);
    for (const [i, entry] of DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.entries()) {
      const source = NGUYEN_VAN_HAN_73_MUC_Q11[i]!;
      const catalog = DANH_MUC_73_DUNG_SU_Q11[i]!;
      expect(entry.so).toBe(i + 1);
      expect(entry.maMucNguon).toBe(catalog.maMucNguon);
      expect(entry.tieuDeHan).toBe(source.tieuDeHan);
      expect(entry.daKhoaCuPhapToanMuc).toBe(false);
      expect(entry.duocKetLuanNgay).toBe(false);
      for (const marker of entry.dauHieu) {
        expect(marker.maMucNguon).toBe(entry.maMucNguon);
        expect(marker.phamVi).toBe('DAU_HIEU_CU_PHAP_HAN_CHUA_KHOA_NGU_NGHIA');
        const raw =
          marker.phia === 'YI'
            ? source.nenHan
            : marker.phia === 'JI'
              ? source.kyHan
              : LOI_KET_CHUNG_HAN_Q11;
        expect(raw).not.toBeNull();
        expect(raw!.slice(marker.viTri, marker.viTri + marker.chuHanNguon.length)).toBe(
          marker.chuHanNguon,
        );
      }
    }
    expect(layDauHieuNguPhapHanMucQ11('Q11:SECTION_74')).toBeNull();
  });

  it('four ORIGINAL compound Yi groups 又…與…併者 are visible, not 4 added evaluator routes', () => {
    const groups = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.flatMap((x) =>
      x.dauHieu.filter((m) => m.loai === 'TO_HOP_DIEU_KIEN_VOI_NHAU').map((m) => ({ so: x.so, m })),
    );
    expect(groups.map((x) => x.so)).toEqual([6, 9, 12, 46]);
    expect(groups.every((x) => x.m.phia === 'YI')).toBe(true);
    expect(groups.every((x) => x.m.chuHanNguon.startsWith('又'))).toBe(true);
    expect(
      groups.every((x) => x.m.chuHanNguon.includes('與') && x.m.chuHanNguon.endsWith('併者')),
    ).toBe(true);
    expect(row(12).dauHieu.some((x) => x.chuHanNguon === '又天恩與驛馬天馬建日併者')).toBe(true);
    expect(DANH_MUC_73_DUNG_SU_Q11[11]!.maVerticalHienTai).toBeUndefined();
    expect(canhBaoNguPhapNguonQ11(row(12).maMucNguon)).toContain('TO_HOP_DIEU_KIEN_VOI_NHAU');
  });

  it('stop-rule applies only to a named subactivity; do NOT treat as general Yi/Ji', () => {
    const scopes = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.flatMap((x) =>
      x.dauHieu
        .filter((m) => m.loai === 'GIOI_HAN_CHI_RIENG_VIEC')
        .map((m) => ({ so: x.so, span: m.chuHanNguon, side: m.phia })),
    );
    expect(scopes).toEqual([
      { so: 8, span: '止宜襲爵受封', side: 'YI' },
      { so: 56, span: '壬日止忌開渠', side: 'JI' },
      { so: 56, span: '卯日止忌穿井', side: 'JI' },
      { so: 58, span: '止忌補垣', side: 'JI' },
    ]);
  });

  it('15 source 土王用事後 contexts are marked as AFTER, not guessed by a during-Thổ-vượng flag', () => {
    const events = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.flatMap((r) =>
      r.dauHieu.filter((x) => x.loai === 'SAU_THO_VUONG').map((x) => ({ id: r.so, marker: x })),
    );
    expect(events).toHaveLength(15);
    expect(events.map((r) => r.id)).toEqual([
      40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71,
    ]);
    expect(
      events.every((r) => r.marker.chuHanNguon === '土王用事後' && r.marker.phia === 'JI'),
    ).toBe(true);
    expect(row(56).dauHieu.some((x) => x.loai === 'SAU_THO_VUONG')).toBe(true);
    expect(row(71).daKhoaCuPhapToanMuc).toBe(false);
  });

  it('3 seasonal intervals and a real Q10 cross-reference are distinct constraints', () => {
    expect(
      [63, 65, 66].map(
        (n) => row(n).dauHieu.find((m) => m.loai === 'KHOANG_TIET_KHI')?.chuHanNguon,
      ),
    ).toEqual(['立冬後立春前', '霜降後立春前', '雨水後立夏前']);
    expect(row(2).dauHieu.find((m) => m.loai === 'GHI_CHU_CHIEU_Q10')?.chuHanNguon).toContain(
      '見鋪註條例餘倣此',
    );
    expect(row(2).daKhoaCuPhapToanMuc).toBe(false);
    expect(row(41).dauHieu.some((m) => m.loai === 'KHOANG_TIET_KHI')).toBe(false);
  });

  it('six no-宜 sections belong to three FINAL-NOTE groups, not six no-good-day claims', () => {
    const without = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.filter((r) => r.khongCoDongNenRieng);
    expect(without.map((x) => x.so)).toEqual([30, 37, 38, 47, 48, 67]);
    expect(
      without.every((x) =>
        x.dauHieu.some((m) => m.loai === 'KHONG_CO_DONG_NEN_RIENG' && m.phia === 'LOI_KET_CHUNG'),
      ),
    ).toBe(true);
    expect(row(30).dauHieu.find((x) => x.loai === 'KHONG_CO_DONG_NEN_RIENG')?.chuHanNguon).toBe(
      '遠迴乘船渡水無宜日',
    );
    expect(row(37).dauHieu.find((x) => x.loai === 'KHONG_CO_DONG_NEN_RIENG')?.chuHanNguon).toBe(
      '療目針刺無宜日',
    );
    expect(row(47).dauHieu.find((x) => x.loai === 'KHONG_CO_DONG_NEN_RIENG')?.chuHanNguon).toBe(
      '鼓鑄苫蓋無宜日',
    );
    expect(row(67).daKhoaCuPhapToanMuc).toBe(false);
  });

  it('忌無 still has unverified Q10 balance: no automatic good day', () => {
    const withoutJi = DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11.filter((x) => x.khongCoDongKiRieng);
    expect(withoutJi.length).toBeGreaterThan(0);
    for (const entry of withoutJi) {
      expect(NGUYEN_VAN_HAN_73_MUC_Q11[entry.so - 1]!.kyHan).toBe('忌無');
      expect(entry.dauHieu).toContainEqual(
        expect.objectContaining({
          loai: 'KHONG_CO_DONG_KI_RIENG',
          phia: 'JI',
          chuHanNguon: '忌無',
          viTri: 0,
        }),
      );
      expect(entry.duocKetLuanNgay).toBe(false);
    }
  });

  it('no accidental 後 on 益後, no broad inference from 由/相/不 in names', () => {
    for (const entry of DANH_MUC_DAU_HIEU_NGU_PHAP_HAN_Q11) {
      const fromText = entry.dauHieu.filter((x) => x.loai === 'SAU_THO_VUONG');
      for (const source of fromText) expect(source.chuHanNguon).toBe('土王用事後');
    }
    expect(canhBaoNguPhapNguonQ11('Q11:SECTION_01')).not.toContain('SAU_THO_VUONG');
    expect(canhBaoNguPhapNguonQ11('Q11:SECTION_27')).not.toContain('KHOANG_TIET_KHI');
    expect(row(27).duocKetLuanNgay).toBe(false);
  });
});
