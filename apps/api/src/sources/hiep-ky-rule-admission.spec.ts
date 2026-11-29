import { describe, expect, it } from 'vitest';

import { lapBaoCaoCauTrucHiepKy, thamDinhRuleHiepKy } from './hiep-ky-rule-admission';

describe('D1.7 — cổng nạp rule của một hệ thống Hiệp Kỷ', () => {
  it('nối chung 36 quyển, Q10 và Q36 mà không biến nguồn thành % hoàn thành', () => {
    expect(lapBaoCaoCauTrucHiepKy()).toEqual({
      soQuyen: 36,
      soQuyenOracleMotPhan: 23,
      soQuyenChuaImplement: 13,
      soKhoanPhoChuDaDinhVi: 31,
      soMucDungSuLienKetQ11: 11,
      soMucDungSuNguonQ11: 73,
      soLinkLienThongChoRuntime: 0,
      soHeadingBienNguyDaDinhVi: 27,
      loi: [],
    });
  });

  it('nhận diện mục Q11 canonical nhưng vẫn chặn kích hoạt khi chưa test Q10 chung', () => {
    expect(
      thamDinhRuleHiepKy({
        ma: 'KHAI_THI_CHUA_KHOA',
        maMucNguon: 'Q11:KHAI_THI',
        mucDich: 'KICH_HOAT',
      }).lyDoChan,
    ).toContain('Mục Q11:KHAI_THI chưa có oracle độc lập cho phép bật quy tắc');
    expect(
      thamDinhRuleHiepKy({
        ma: 'KHAI_THI_RESEARCH',
        maMucNguon: 'Q11:KHAI_THI',
        mucDich: 'NGHIEN_CUU',
      }).lyDoChan,
    ).toEqual([]);
  });

  it('không bật điều Q10 đã đối chiếu nhưng CHƯA có oracle và phép precedence', () => {
    const result = thamDinhRuleHiepKy({
      ma: 'TEST_Q10_PC22',
      maMucNguon: 'Q10:PHO_CHU_22',
      mucDich: 'KICH_HOAT',
    });
    expect(result.duocKichHoat).toBe(false);
    expect(result.lyDoChan).toContain(
      'Mục Q10:PHO_CHU_22 chưa có oracle độc lập cho phép bật quy tắc',
    );
  });

  it('cổng chặn PC23 Hán-only trước khi bật, không nhận giả trang Việt p837 làm oracle', () => {
    const blocked = thamDinhRuleHiepKy({
      ma: 'TEST_PC23_CHUYEN_KY',
      maMucNguon: 'Q10:PHO_CHU_23',
      mucDich: 'KICH_HOAT',
    });
    expect(blocked.duocKichHoat).toBe(false);
    expect(blocked.lyDoChan).toContain('Mục Q10:PHO_CHU_23 đang bị chặn nguồn');
    expect(blocked.lyDoChan).toContain(
      'Mục Q10:PHO_CHU_23 chưa có oracle độc lập cho phép bật quy tắc',
    );
  });

  it('nghiên cứu một khoản Q10 chưa tương đương được phép chạy trong ngày', () => {
    const result = thamDinhRuleHiepKy({
      ma: 'TEST_Q10_PC22',
      maMucNguon: 'Q10:PHO_CHU_22',
      mucDich: 'NGHIEN_CUU',
    });
    expect(result.duocKichHoat).toBe(false);
    expect(result.lyDoChan).toEqual([]);
  });

  it('mệnh đề tháng đại lợi hợp hôn bị Q36 bác được chặn tại cổng nạp rule', () => {
    const result = thamDinhRuleHiepKy({
      ma: 'NGAY_CUOI_DAI_LOI_THANG',
      maMucNguon: 'Q36:BIEN_NGUY_01',
      maMenhDe: 'THANG_DAI_LOI_HOP_HON',
      mucDich: 'KICH_HOAT',
    });
    expect(result.duocKichHoat).toBe(false);
    expect(result.lyDoChan.some((msg) => msg.includes('Mệnh đề bị Q36 bác'))).toBe(true);
    expect(result.lyDoChan.some((msg) => msg.includes('Mục Biện ngụy'))).toBe(true);
  });

  it('không blacklist tên có trong Q36 khi chưa có một mệnh đề đã khóa', () => {
    const result = thamDinhRuleHiepKy({
      ma: 'RESEARCH_THIEN_CAU',
      maMucNguon: 'Q10:PHO_CHU_07',
      maMenhDe: 'THIEN_CAU',
      mucDich: 'NGHIEN_CUU',
    });
    expect(result.duocKichHoat).toBe(false);
    expect(result.lyDoChan).toEqual([]);
  });

  it('một mục Q36 không được làm nguồn duy nhất của luật phán ngày', () => {
    const result = thamDinhRuleHiepKy({
      ma: 'BAD_RULE',
      maMucNguon: 'Q36:BIEN_NGUY_01',
      mucDich: 'KICH_HOAT',
    });
    expect(result.lyDoChan).toContain(
      'Mục Biện ngụy dùng để phản biện, không thể làm nguồn duy nhất của rule chọn ngày',
    );
  });

  it('mục nguồn không nằm trong registry hoặc ma rule rỗng đều bị từ chối', () => {
    const result = thamDinhRuleHiepKy({
      ma: '',
      maMucNguon: 'Q11:FAKE_Q11_RULE',
      mucDich: 'KICH_HOAT',
    });
    expect(result.duocKichHoat).toBe(false);
    expect(result.lyDoChan).toContain('Rule thiếu mã ổn định');
    expect(result.lyDoChan).toContain('Chưa có hồ sơ mục nguồn Q11:FAKE_Q11_RULE');
  });
});
