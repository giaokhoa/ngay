import { describe, expect, it } from 'vitest';

import { LoaiNguon } from '../sources/source-reference';
import { KetQuaLuanHiepKy, ketQuaChuaDuCanCu, kiemTraKetQuaLuanHiepKy } from './selection-outcome';

const nguon = [
  {
    loaiNguon: LoaiNguon.HAN_BAN,
    quyen: 10,
    muc: '鋪註條例',
    daXacMinh: true,
  },
];

const duocXacMinh: KetQuaLuanHiepKy = {
  maDungSu: 'Q11:KHAI_THI',
  ngayIso: '2026-12-12',
  ruleRevision: 'TEST_ONLY',
  trangThaiChungMinh: 'DA_KHOA_TRONG_PHAM_VI',
  phoChu: { loai: 'NEN', quyTacQ10: ['Q10:PHO_CHU_22'] },
  khaNangTuyenChon: 'DU_DIEU_KIEN_TRONG_PHAM_VI',
  bangChung: {
    nguon,
    yeuTo: ['TRUC_KHAI'],
    quyTacQ11: ['Q11_KHAI_NEN'],
    quyTacQ10: ['Q10:PHO_CHU_22'],
    quyTacBiBoQua: [],
    thieuDauVao: [],
    gioiHanPhamVi: 'TEST_ONLY: giả định đã kiểm Q10/Q11 cho việc khai thị',
  },
};

describe('D1.6 — outcome ba trục, không gộp thiếu nguồn thành Trung bình', () => {
  it('trạng thái chưa khóa nguồn giữ cả chú và chọn ở CHUA_KET_LUAN', () => {
    const result = ketQuaChuaDuCanCu(
      'Q11:KHAI_THI',
      '2026-12-12',
      'DRAFT',
      'CHUA_KHOA_NGUON',
      [],
      'D1.3 chưa có operation/precedence oracle',
    );
    expect(kiemTraKetQuaLuanHiepKy(result)).toEqual([]);
    expect(result.phoChu.loai).toBe('CHUA_KET_LUAN');
    expect(result.khaNangTuyenChon).toBe('CHUA_THE_KET_LUAN');
    expect(result.trangThaiChungMinh).not.toBe('DA_KHOA_TRONG_PHAM_VI');
  });

  it('thiếu input cần ghi rõ thiếu gì, không trả KHONG_CHU', () => {
    const result = ketQuaChuaDuCanCu(
      'Q11:AN_TANG',
      '2026-12-12',
      'DRAFT',
      'THIEU_NGU_CANH',
      ['NGUOI_MAT_NAM_SINH', 'SON'],
      'Tuyển trạch công trình/âm trạch đang bị chặn nguồn Q33',
    );
    expect(kiemTraKetQuaLuanHiepKy(result)).toEqual([]);
    expect(result.bangChung.thieuDauVao).toContain('NGUOI_MAT_NAM_SINH');
    expect(
      kiemTraKetQuaLuanHiepKy({
        ...result,
        bangChung: { ...result.bangChung, thieuDauVao: [] },
      }),
    ).toContain('Thiếu ngữ cảnh nhưng không nói rõ thông tin còn thiếu');
  });

  it('outcome Nên/đủ điều kiện trong test mô phỏng phải có source trace', () => {
    expect(kiemTraKetQuaLuanHiepKy(duocXacMinh)).toEqual([]);
    expect(
      kiemTraKetQuaLuanHiepKy({
        ...duocXacMinh,
        bangChung: { ...duocXacMinh.bangChung, nguon: [] },
      }),
    ).toContain('Kết luận đã khóa phải có provenance');
    expect(
      kiemTraKetQuaLuanHiepKy({
        ...duocXacMinh,
        bangChung: {
          ...duocXacMinh.bangChung,
          nguon: [{ ...nguon[0]!, daXacMinh: false }],
        },
      }),
    ).toContain('Kết luận đã khóa không được dựa trên nguồn chưa xác minh');
  });

  it('chưa khóa nguồn không được trả Nên dù có dữ liệu giống nhau', () => {
    const result: KetQuaLuanHiepKy = {
      ...duocXacMinh,
      trangThaiChungMinh: 'CHUA_KHOA_NGUON',
    };
    const errors = kiemTraKetQuaLuanHiepKy(result);
    expect(errors).toContain('Chưa khóa chứng cứ: không được trả Nên/Kị hoặc không chú');
    expect(errors).toContain('Chưa khóa chứng cứ: không được khẳng định chọn hoặc loại ngày');
  });

  it('KHONG_CHU chỉ có lý do đã cân bằng/điều lệ/đã kiểm, không phải vắng rule', () => {
    const result: KetQuaLuanHiepKy = {
      ...duocXacMinh,
      phoChu: {
        loai: 'KHONG_CHU',
        lyDo: 'CAT_HUNG_CAN_BANG',
        quyTacQ10: ['Q10:PHO_CHU_05'],
      },
      khaNangTuyenChon: 'CHUA_THE_KET_LUAN',
      bangChung: {
        ...duocXacMinh.bangChung,
        quyTacQ10: ['Q10:PHO_CHU_05'],
      },
    };
    expect(kiemTraKetQuaLuanHiepKy(result)).toEqual([]);
    expect(kiemTraKetQuaLuanHiepKy({ ...result, trangThaiChungMinh: 'CHUA_KHOA_NGUON' })).toContain(
      'Chưa khóa chứng cứ: không được trả Nên/Kị hoặc không chú',
    );
  });

  it('Q10 rule nêu trong phô chú phải có trong trace', () => {
    expect(
      kiemTraKetQuaLuanHiepKy({
        ...duocXacMinh,
        phoChu: { loai: 'NEN', quyTacQ10: ['Q10:PHO_CHU_04'] },
      }),
    ).toContain('Phô chú viện dẫn Q10 không có trong trace');
  });

  it('không được gán verified khi mới có trạng thái chưa kết luận phô chú', () => {
    expect(
      kiemTraKetQuaLuanHiepKy({
        ...duocXacMinh,
        phoChu: { loai: 'CHUA_KET_LUAN' },
      }),
    ).toContain('Đã khóa chứng cứ nhưng chưa có kết luận phô chú trong phạm vi');
  });

  it('chưa có canon ID, rule revision hoặc scope thì từ chối chứ không đoán', () => {
    const result = ketQuaChuaDuCanCu('', '2026/12/12', '', 'CHUA_KHOA_NGUON', [], '');
    const err = kiemTraKetQuaLuanHiepKy(result);
    expect(err).toContain('Thiếu ID Dụng sự canonical');
    expect(err).toContain('Thiếu phiên bản bộ rule');
    expect(err).toContain('Ngày cần theo YYYY-MM-DD và phải tồn tại');
    expect(kiemTraKetQuaLuanHiepKy({ ...result, ngayIso: '2026-02-30' })).toContain(
      'Ngày cần theo YYYY-MM-DD và phải tồn tại',
    );
    expect(err).toContain('Thiếu phạm vi đã kiểm chứng');
  });
});
