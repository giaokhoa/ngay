import { webcrypto } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  BANG_60_CAP_TUONG_CHU_Q33,
  BANG_60_TUONG_CHU_VIET_SHA256,
} from '../../../api/src/sources/hiep-ky-q33-60-tuong-chu-pairs';
import { MENH_DE_MO_BANG_TUONG_CHU_Q33 } from '../../../api/src/sources/hiep-ky-q33-opening-conditions';
import { MENH_DE_TU_TAO_Q33 } from '../../../api/src/sources/hiep-ky-q33-construction-scope';
import { MENH_DE_TU_PHUONG_Q33 } from '../../../api/src/sources/hiep-ky-q33-direction-source';
import { HAN_CORPUS_MANIFEST } from '../../../api/src/sources/han-source-manifest';
import { taoPhienBanKhoNguonHiepKy } from '../../../api/src/sources/hiep-ky-source-build-revision';
import { kiemTraChungCuTuongChuQ33, layChungCuTuongChuQ33 } from './q33-source-evidence';

afterEach(() => vi.unstubAllGlobals());

function genuinePayload() {
  return {
    quyen: 33,
    muc: '論相主',
    tapViet: 2,
    phamVi: 'NGUON_GOC_Q33_CHUA_DU_ORACLE_NGAY',
    soDongBangViet: 60,
    soDongDaDoiChieuHan: 60,
    soMenhDeTruocBang: 4,
    soMenhDeTuTao: 8,
    soMenhDeTuTaoDuocPhepKetLuanNgay: 0,
    soMenhDeTuPhuong: 8,
    soMenhDeTuPhuongDuocPhepKetLuanNgay: 0,
    soDongDuocPhepKetLuanNgay: 0,
    soMenhDeDuocPhepKetLuanNgay: 0,
    fingerprintBangVietSha256: BANG_60_TUONG_CHU_VIET_SHA256,
    nguonHanSha256: HAN_CORPUS_MANIFEST.find((x) => x.quyen === 33)!.sha256,
    phienBanKhoNguon: taoPhienBanKhoNguonHiepKy().maPhienBan,
    gioiHan: [
      'Không thấy cặp trong bảng 60 KHÔNG có nghĩa an toàn: xem mệnh đề trước bảng',
      'Nguồn chữ không phải oracle chọn ngày; không xác nhận Nên/Kị toàn ngày',
      'Điều kiện Nạp âm về ngày táng không được tự mở sang việc khác',
    ],
    bang60Cap: BANG_60_CAP_TUONG_CHU_Q33,
    menhDeTruocBang: MENH_DE_MO_BANG_TUONG_CHU_Q33,
    menhDeTuTao: MENH_DE_TU_TAO_Q33,
    menhDeTuPhuong: MENH_DE_TU_PHUONG_Q33,
    duocPhepKetLuanNgay: false,
  };
}
function requestFor(payload: unknown) {
  const fetcher = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => payload,
  });
  vi.stubGlobal('fetch', fetcher);
  vi.stubGlobal('crypto', webcrypto);
  return fetcher;
}

describe('D8 Q33 public book API fail closed client, no DOB and no autonomous day selection', () => {
  it('valid pinned source is one GET and independently digested on the client', async () => {
    const payload = genuinePayload();
    const fetcher = requestFor(payload);
    expect(kiemTraChungCuTuongChuQ33(payload)).toBe(true);
    const result = await layChungCuTuongChuQ33();
    expect(result.bang60Cap).toHaveLength(60);
    expect(result.menhDeTruocBang).toHaveLength(4);
    expect(result.menhDeTuTao).toHaveLength(8);
    expect(result.menhDeTuPhuong).toHaveLength(8);
    expect(result.duocPhepKetLuanNgay).toBe(false);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher.mock.calls[0]?.[0]).toBe('/book/volumes/33/source-evidence');
    expect(fetcher.mock.calls[0]?.[0]).not.toContain('namSinh');
    expect(fetcher.mock.calls[0]?.[0]).not.toContain('ngayDanSu');
  });

  it('rejects tampered Vietnamese pairs even with unchanged pinned SHA metadata', async () => {
    const original = genuinePayload();
    // Swap two source destinations while keeping ALL 60 distinct and with
    // Hán/Viet strings internally consistent. Structural checks alone accept
    // this forgery; the independent pinned digest must catch it.
    const a = original.bang60Cap[0]!;
    const b = original.bang60Cap[1]!;
    const changed = {
      ...original,
      bang60Cap: original.bang60Cap.map((row, i) => {
        if (i !== 0 && i !== 1) return row;
        const destination = i === 0 ? b : a;
        const originalRow = i === 0 ? a : b;
        const han = {
          ...originalRow.doiChieuHan!,
          canChiKiHan: destination.doiChieuHan!.canChiKiHan,
          trichHan:
            originalRow.doiChieuHan!.canChiMenhHan + '忌' + destination.doiChieuHan!.canChiKiHan,
        };
        return {
          ...originalRow,
          canChiDuocNeuLaKi: destination.canChiDuocNeuLaKi,
          doiChieuHan: han,
          thamChieuHan: {
            ...originalRow.thamChieuHan!,
            ghiChu: han.folio + ': ' + han.trichHan,
          },
        };
      }),
    };
    requestFor(changed);
    // Same 60 keys and Hán/Viet-like text, but the source bytes are wrong.
    expect(kiemTraChungCuTuongChuQ33(changed)).toBe(true);
    await expect(layChungCuTuongChuQ33()).rejects.toThrow('fingerprint gốc Việt');
  });

  it('rejects false full oracle and swapped source status, without attempting digest', async () => {
    const original = genuinePayload();
    for (const fake of [
      { ...original, duocPhepKetLuanNgay: true },
      { ...original, soDongDuocPhepKetLuanNgay: 60 },
      { ...original, soMenhDeTuTaoDuocPhepKetLuanNgay: 8 },
      { ...original, soMenhDeTuPhuongDuocPhepKetLuanNgay: 8 },
      { ...original, soMenhDeTuPhuong: 7 },
      { ...original, soMenhDeTuTao: 9 },
      { ...original, soMenhDeDuocPhepKetLuanNgay: 4 },
      { ...original, phamVi: 'Q33_FULL_VERIFIED_GOOD_DAY' },
      { ...original, soDongDaDoiChieuHan: 59 },
      { ...original, nguonHanSha256: '0'.repeat(64) },
      { ...original, phienBanKhoNguon: 'HIEP_KY_SOURCE_REGISTRY_V1:' + 'Z'.repeat(64) },
      { ...original, fingerprintBangVietSha256: 'f'.repeat(64) },
      { ...original, ngayTot: true },
      { ...original, bang60Cap: original.bang60Cap.slice(1) },
      { ...original, menhDeTruocBang: original.menhDeTruocBang.slice(1) },
      { ...original, menhDeTuTao: original.menhDeTuTao.slice(1) },
      { ...original, menhDeTuPhuong: original.menhDeTuPhuong.slice(1) },
    ]) {
      requestFor(fake);
      await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
    }
  });

  it('rejects fabricated individual Hán reference and page drift', async () => {
    const original = genuinePayload();
    for (const patch of [
      { trangPdfViet: 744 },
      { duocPhepKetLuanNgay: true },
      { doiChieuHan: { ...original.bang60Cap[0]!.doiChieuHan!, folio: 'WYG_032-49z' } },
      { thamChieuHan: { ...original.bang60Cap[0]!.thamChieuHan!, daXacMinh: false } },
      { thamChieuHan: { ...original.bang60Cap[0]!.thamChieuHan!, muc: '論用盤針' } },
    ]) {
      requestFor({
        ...original,
        bang60Cap: original.bang60Cap.map((row, i) => (i === 0 ? { ...row, ...patch } : row)),
      });
      await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
    }
  });

  it('does not lose the two clash examples OMITTED from 60-row table, or widen burial to universal', async () => {
    const original = genuinePayload();
    for (const patch of [
      { ...original.menhDeTruocBang[0]!, id: 'Q33:TRUOC_BANG:MAO_DAN_TU_SUY' },
      {
        ...original.menhDeTruocBang[0]!,
        viDu: { canChiMenh: 'Giáp Tý', canChiDangXet: 'Canh Ngọ', coTrongBang60: true },
      },
      { ...original.menhDeTruocBang[2]!, phamVi: 'NAM_THANG_NGAY_GIO' },
    ]) {
      const index = patch.id === original.menhDeTruocBang[2]!.id ? 2 : 0;
      const fake = {
        ...original,
        menhDeTruocBang: original.menhDeTruocBang.map((row, i) => (i === index ? patch : row)),
      };
      requestFor(fake);
      await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
    }
  });

  it('rejects fake 8 construction passages, Hán folio, repair scope or invented spatial oracle', async () => {
    const original = genuinePayload();
    const first = original.menhDeTuTao[0]!;
    const cases = [
      { id: 'Q33:CONSTRUCTION:FAKE_HEADING' },
      { scope: 'TU_HUONG' },
      { trangHan: 'WYG_032-43z' },
      { trichHan: '天書虛擬房屋吉日' },
      { trangViet: 743, trangPdfViet: 746 },
      { duocPhepKetLuanNgay: true },
      { thamChieu: [first.thamChieu[0], { ...first.thamChieu[1]!, daXacMinh: false }] },
    ];
    for (const patch of cases) {
      requestFor({
        ...original,
        menhDeTuTao: original.menhDeTuTao.map((row, i) => (i === 0 ? { ...row, ...patch } : row)),
      });
      await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
    }
    const swapped = [...original.menhDeTuTao];
    [swapped[0], swapped[1]] = [swapped[1]!, swapped[0]!];
    requestFor({ ...original, menhDeTuTao: swapped });
    await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
  });

  it('rejects eight false direction-source entries, misread Hán folio or fake oracle', async () => {
    const authentic = genuinePayload();
    const first = authentic.menhDeTuPhuong[0]!;
    for (const patch of [
      { id: 'Q33:TU_PHUONG:EXTRA_ORACLE' },
      { nhom: 'HUNG_SAT' },
      { trangInViet: 745, trangPdfViet: 748 },
      { folio: 'WYG_032-42z' },
      { trichHan: '假天文輸入成吉日' },
      { tenHan: '修山方是假書' },
      { duocPhepKetLuanNgay: true },
      { nguon: [first.nguon[0], { ...first.nguon[1]!, daXacMinh: false }] },
    ]) {
      requestFor({
        ...authentic,
        menhDeTuPhuong: authentic.menhDeTuPhuong.map((row, index) =>
          index === 0 ? { ...row, ...patch } : row,
        ),
      });
      await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
    }
    const reordered = [...authentic.menhDeTuPhuong];
    [reordered[0], reordered[1]] = [reordered[1]!, reordered[0]!];
    requestFor({ ...authentic, menhDeTuPhuong: reordered });
    await expect(layChungCuTuongChuQ33()).rejects.toThrow('giả là phép chọn ngày');
  });

  it('returns transport error, aborts safely and never falls back to unverified data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    await expect(layChungCuTuongChuQ33()).rejects.toThrow('HTTP 503');
    const controller = new AbortController();
    controller.abort();
    const fetcher = vi.fn().mockRejectedValue(new DOMException('Aborted', 'AbortError'));
    vi.stubGlobal('fetch', fetcher);
    await expect(layChungCuTuongChuQ33(controller.signal)).rejects.toThrow('Aborted');
    expect(fetcher.mock.calls[0]![1]).toEqual({ signal: controller.signal });
  });

  it('rejects if browser cannot verify the actual 60 source rows cryptographically', async () => {
    requestFor(genuinePayload());
    vi.stubGlobal('crypto', {});
    await expect(layChungCuTuongChuQ33()).rejects.toThrow('WebCrypto');
  });
});
