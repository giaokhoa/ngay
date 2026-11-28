import { describe, expect, it } from 'vitest';

import {
  MucNguonHiepKy,
  kiemTraDanhMucNguonHiepKy,
  kiemTraMucNguonHiepKy,
} from './hiep-ky-section';
import { LoaiNguon, ThamChieuNguon } from './source-reference';

const taoNguon = (loaiNguon: LoaiNguon, quyen: number, daXacMinh = true): ThamChieuNguon => ({
  loaiNguon,
  ...(loaiNguon === LoaiNguon.BAN_VIET ? { tap: quyen <= 13 ? 1 : 2 } : {}),
  quyen,
  muc: 'Mục thử cấu trúc (không phải oracle)',
  daXacMinh,
});

const mucQ10: MucNguonHiepKy = {
  ma: 'Q10:PHO_CHU',
  quyen: 10,
  tenHan: '鋪註條例',
  tenViet: 'Phô chú điều lệ',
  vaiTro: 'QUY_TAC_NGHI_KI',
  trangThai: 'DA_DOI_CHIEU_VIET_HAN',
  thamChieu: [taoNguon(LoaiNguon.BAN_VIET, 10), taoNguon(LoaiNguon.HAN_BAN, 10)],
  mucLienQuan: ['Q11:KHAI_THI'],
};

const mucQ11: MucNguonHiepKy = {
  ma: 'Q11:KHAI_THI',
  quyen: 11,
  tenHan: '開市',
  tenViet: 'Khai thị',
  vaiTro: 'DUNG_SU',
  trangThai: 'DA_DINH_VI',
  thamChieu: [taoNguon(LoaiNguon.HAN_BAN, 11, false)],
  mucLienQuan: ['Q10:PHO_CHU'],
};

describe('Contract mục nguồn của một hệ thống Hiệp Kỷ', () => {
  it('chấp nhận quan hệ qua Q10/Q11, không gộp hai mục thành một evaluator', () => {
    expect(kiemTraDanhMucNguonHiepKy([mucQ10, mucQ11])).toEqual([]);
    expect(mucQ10.ma).toBe('Q10:PHO_CHU');
    expect(mucQ11.ma).toBe('Q11:KHAI_THI');
  });

  it('không nâng tình trạng DA_DINH_VI lên DO_DOI_CHIEU chỉ vì đã có nguồn Hán', () => {
    const chuaDu: MucNguonHiepKy = {
      ...mucQ11,
      trangThai: 'DA_KHOA_NGU_NGHIA',
    };
    expect(kiemTraMucNguonHiepKy(chuaDu)).toContain(
      'Q11:KHAI_THI: chưa đủ chứng cứ hai bản hoặc sai khác được ghi nhận',
    );
  });

  it('từ chối DA_TEST_ORACLE khi không có test ID độc lập', () => {
    const thieuOracle: MucNguonHiepKy = {
      ...mucQ10,
      trangThai: 'DA_TEST_ORACLE',
    };
    expect(kiemTraMucNguonHiepKy(thieuOracle)).toContain('Q10:PHO_CHU: ORACLE cần test ID độc lập');
    expect(
      kiemTraMucNguonHiepKy({
        ...thieuOracle,
        maOracleTests: ['han-q10-semantic-oracle.spec.ts'],
      }),
    ).toEqual([]);
  });

  it('đòi lý do nếu bị chặn nguồn; không tự xóa blocker', () => {
    expect(
      kiemTraMucNguonHiepKy({
        ...mucQ11,
        trangThai: 'BI_CHAN_NGUON',
      }),
    ).toContain('Q11:KHAI_THI: blocked-source phải ghi lý do');
    expect(
      kiemTraMucNguonHiepKy({
        ...mucQ11,
        trangThai: 'BI_CHAN_NGUON',
        lyDoChan: 'Chưa kiểm nghĩa cổ/hiện đại',
      }),
    ).toEqual([]);
  });

  it('chấp nhận thiếu bản Việt khi có discrepancy đã đăng ký Q35', () => {
    const q35: MucNguonHiepKy = {
      ma: 'Q35:KY_MON_TAM_NGUYEN',
      quyen: 35,
      tenHan: '竒門三元',
      vaiTro: 'PHU_LUC_THAM_KHAO',
      trangThai: 'DA_DOI_CHIEU_VIET_HAN',
      thamChieu: [taoNguon(LoaiNguon.HAN_BAN, 35)],
      saiKhacIds: ['Q35_QIMEN_SANYUAN_OMITTED'],
    };
    expect(kiemTraMucNguonHiepKy(q35)).toEqual([]);
    expect(
      kiemTraMucNguonHiepKy({
        ...q35,
        saiKhacIds: ['Q36_LUC_DAO_TOC_THIEN_DAO'],
      }),
    ).toContain('Q35:KY_MON_TAM_NGUYEN: sai khác Q36_LUC_DAO_TOC_THIEN_DAO không thuộc Q35');
  });

  it('không chấp nhận tên/ID/source sai quyển hoặc trùng mục', () => {
    const invalid: MucNguonHiepKy = {
      ...mucQ11,
      ma: 'Q10:KHAI_THI',
      vaiTro: 'BIEN_NGUY',
      thamChieu: [taoNguon(LoaiNguon.BAN_VIET, 10)],
    };
    const lo = kiemTraMucNguonHiepKy(invalid).join(' | ');
    expect(lo).toMatch(/không đúng prefix/);
    expect(lo).toMatch(/vai trò BIEN_NGUY phải thuộc Q36/);
    expect(lo).toMatch(/thiếu anchor trực tiếp/);
    expect(kiemTraDanhMucNguonHiepKy([mucQ10, mucQ10]).join(' | ')).toMatch(/bị trùng/);
  });

  it('phát hiện link tới mục chưa tồn tại, không âm thầm tự sinh Q11 data', () => {
    expect(kiemTraDanhMucNguonHiepKy([mucQ10])).toContain(
      'Q10:PHO_CHU: tham chiếu mục không tồn tại Q11:KHAI_THI',
    );
  });

  it('không cho status có nguồn chưa xác minh giả được nhận là đã đối chiếu', () => {
    const sai: MucNguonHiepKy = {
      ...mucQ10,
      thamChieu: [taoNguon(LoaiNguon.BAN_VIET, 10, false), taoNguon(LoaiNguon.HAN_BAN, 10)],
    };
    expect(kiemTraMucNguonHiepKy(sai)).toContain(
      'Q10:PHO_CHU: anchor chưa được tác giả nguồn xác nhận',
    );
  });
});
