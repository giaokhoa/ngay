import { afterEach, describe, expect, it, vi } from 'vitest';
import { MENH_DE_TU_TAO_Q33 } from '../../../api/src/sources/hiep-ky-q33-construction-scope';

import {
  kiemTraPhanLoaiTuTaoQ33,
  traPhamViNguonTuTaoQ33,
  type YeuCauPhanLoaiTuTaoQ33,
} from './q33-construction-scope';
import type { ChungCuTuongChuQ33Api } from './q33-source-evidence';

afterEach(() => vi.unstubAllGlobals());

// The production reader provides a fully validated Q33 source-evidence GET.
// This focused contract test only needs that reader's eight pinned source rows.
const source = {
  menhDeTuTao: MENH_DE_TU_TAO_Q33,
} as unknown as ChungCuTuongChuQ33Api;

function response(input: YeuCauPhanLoaiTuTaoQ33) {
  const rear = input.loai === 'SUA_NHA_DANG_O' && input.viTriTuSua === 'PHIA_SAU';
  const front = input.loai === 'SUA_NHA_DANG_O' && input.viTriTuSua === 'PHIA_TRUOC';
  const ids =
    input.loai === 'LAM_MOI'
      ? ['Q33:KHAI_SON_LAP_HUONG:MOI']
      : rear || front
        ? [
            rear ? 'Q33:TU_SON:SAU_NHA_CU' : 'Q33:TU_HUONG:TRUOC_NHA_CU',
            'Q33:TU_PHUONG:KHONG_BO_SAT_PHUONG',
            ...(input.nhaHaiPhia ? ['Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU'] : []),
            rear ? 'Q33:TU_SON:TAM_SAT_O_HUONG' : 'Q33:TU_HUONG:TAM_SAT_TUE_PHA_O_SON',
          ]
        : [];
  return {
    quyen: 33,
    phamVi: 'CHI_PHAN_LOAI_MENH_DE_TU_TAO_KHONG_CHON_NGAY',
    tinhHuongNguon:
      input.loai === 'LAM_MOI'
        ? 'KHAI_SON_LAP_HUONG_MOI'
        : rear
          ? 'TU_SON_NHA_CU_PHIA_SAU'
          : front
            ? 'TU_HUONG_NHA_CU_PHIA_TRUOC'
            : 'CHUA_KHOA_PHAM_VI_THUC_TE',
    maMenhDePhaiDoc: ids,
    soMenhDePhaiDoc: ids.length,
    menhDeNguonPhaiDoc: ids.map((id) => MENH_DE_TU_TAO_Q33.find((row) => row.id === id)),
    thieuNguCanh: input.loai === 'SUA_NHA_DANG_O' && !rear && !front ? ['viTriTuSua'] : [],
    canBoSungNguonQ2Q3Q8Q10: true,
    duocPhepKetLuanNgay: false,
  };
}

describe('D1.5 client independently checks Q33 original source context classification', () => {
  it('accepts exactly new/rear/front/central-palace original source IDs and no selection', () => {
    const inputs: YeuCauPhanLoaiTuTaoQ33[] = [
      { loai: 'LAM_MOI' },
      { loai: 'SUA_NHA_DANG_O' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'KHAC', nhaHaiPhia: true },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU' },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_TRUOC', nhaHaiPhia: false },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_SAU', nhaHaiPhia: true },
      { loai: 'SUA_NHA_DANG_O', viTriTuSua: 'PHIA_TRUOC', nhaHaiPhia: true },
    ];
    for (const input of inputs) {
      const output = response(input);
      expect(kiemTraPhanLoaiTuTaoQ33(output, input, source)).toBe(true);
      expect(output.duocPhepKetLuanNgay).toBe(false);
    }
  });

  it('rejects fake good-day flag, wrong original paragraph, false section count and wrong spatial scope', () => {
    const input: YeuCauPhanLoaiTuTaoQ33 = {
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_SAU',
      nhaHaiPhia: true,
    };
    const valid = response(input);
    const bogus = [
      { ...valid, duocPhepKetLuanNgay: true },
      { ...valid, canBoSungNguonQ2Q3Q8Q10: false },
      { ...valid, phamVi: 'PHAN_NGAY_TOT' },
      { ...valid, soMenhDePhaiDoc: 3 },
      { ...valid, tinhHuongNguon: 'TU_HUONG_NHA_CU_PHIA_TRUOC' },
      { ...valid, maMenhDePhaiDoc: valid.maMenhDePhaiDoc.slice(1) },
      { ...valid, thieuNguCanh: ['namSinh'] },
      { ...valid, ngayTot: true },
      {
        ...valid,
        menhDeNguonPhaiDoc: valid.menhDeNguonPhaiDoc.map((row, index) =>
          index === 0 ? { ...row, trichHan: '偽造吉日' } : row,
        ),
      },
      {
        ...valid,
        menhDeNguonPhaiDoc: valid.menhDeNguonPhaiDoc.map((row, index) =>
          index === 0 ? { ...row, duocPhepKetLuanNgay: true } : row,
        ),
      },
      { ...valid, menhDeNguonPhaiDoc: [...valid.menhDeNguonPhaiDoc].reverse() },
    ];
    for (const fake of bogus) {
      expect(kiemTraPhanLoaiTuTaoQ33(fake, input, source)).toBe(false);
    }
  });

  it('rejects source suggestion on a repair of unknown location (never infer safe)', () => {
    const input: YeuCauPhanLoaiTuTaoQ33 = { loai: 'SUA_NHA_DANG_O' };
    const actual = response(input);
    expect(kiemTraPhanLoaiTuTaoQ33(actual, input, source)).toBe(true);
    expect(
      kiemTraPhanLoaiTuTaoQ33(
        {
          ...actual,
          tinhHuongNguon: 'KHAI_SON_LAP_HUONG_MOI',
          maMenhDePhaiDoc: ['Q33:KHAI_SON_LAP_HUONG:MOI'],
          soMenhDePhaiDoc: 1,
          menhDeNguonPhaiDoc: [MENH_DE_TU_TAO_Q33[0]],
        },
        input,
        source,
      ),
    ).toBe(false);
  });

  it('POST sends only strictly typed context, no birth year/date, and verifies the returned original clauses', async () => {
    const input: YeuCauPhanLoaiTuTaoQ33 = {
      loai: 'SUA_NHA_DANG_O',
      viTriTuSua: 'PHIA_SAU',
      nhaHaiPhia: true,
    };
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => response(input) });
    vi.stubGlobal('fetch', fetcher);
    const output = await traPhamViNguonTuTaoQ33(input, source);
    expect(output.soMenhDePhaiDoc).toBe(4);
    expect(output.maMenhDePhaiDoc).toContain('Q33:TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU');
    expect(output.duocPhepKetLuanNgay).toBe(false);
    const [uri, request] = fetcher.mock.calls[0]!;
    expect(uri).toBe('/book/volumes/33/construction-source-scope');
    expect(request.method).toBe('POST');
    expect(JSON.parse(request.body)).toEqual(input);
    expect(request.body).not.toContain('namSinh');
    expect(request.body).not.toContain('ngayDanSu');
  });

  it('rejects spoofed server outcome and non-200/abort without fallback to a fake source', async () => {
    const input: YeuCauPhanLoaiTuTaoQ33 = { loai: 'LAM_MOI' };
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          ...response(input),
          duocPhepKetLuanNgay: true,
        }),
      }),
    );
    await expect(traPhamViNguonTuTaoQ33(input, source)).rejects.toThrow('giả phép chọn ngày');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(traPhamViNguonTuTaoQ33(input, source)).rejects.toThrow('HTTP 503');
    const controller = new AbortController();
    controller.abort();
    const aborted = vi.fn().mockRejectedValue(new Error('Aborted'));
    vi.stubGlobal('fetch', aborted);
    await expect(traPhamViNguonTuTaoQ33(input, source, controller.signal)).rejects.toThrow(
      'Aborted',
    );
    expect(aborted.mock.calls[0]![1].signal).toBe(controller.signal);
  });
});
