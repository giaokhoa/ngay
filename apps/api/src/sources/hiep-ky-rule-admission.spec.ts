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
      soCapTuongChuQ33DaDocViet: 60,
      soCapTuongChuQ33DaDoiChieuHan: 60,
      soCapTuongChuQ33ChuaDoiChieuHan: 0,
      soCapTuongChuQ33DuocPhepKetLuanNgay: 0,
      soMenhDeMoBangQ33DaDoiChieu: 4,
      soMenhDeMoBangQ33DuocPhepKetLuanNgay: 0,
      loi: [],
    });
  });

  it('coverage tách hẳn 60 bản Việt, 60 đối chiếu Hán và 0 full-day oracle', () => {
    const report = lapBaoCaoCauTrucHiepKy();
    expect(report.soCapTuongChuQ33DaDocViet).toBe(60);
    expect(report.soCapTuongChuQ33DaDoiChieuHan).toBe(60);
    expect(report.soCapTuongChuQ33ChuaDoiChieuHan).toBe(0);
    expect(report.soCapTuongChuQ33DuocPhepKetLuanNgay).toBe(0);
    expect(report.soCapTuongChuQ33DaDoiChieuHan).not.toBe(
      report.soCapTuongChuQ33DuocPhepKetLuanNgay,
    );
    expect(report.loi).toEqual([]);
  });

  it('Q33 trước bảng: hai loại xung không liệt trong bảng 60 vẫn có nguồn, không thể giả là an toàn', () => {
    for (const maMenhDeMoBangQ33 of [
      'Q33:TRUOC_BANG:THIEN_KHAC_DIA_XUNG',
      'Q33:TRUOC_BANG:THIEN_TUA_DIA_XUNG',
      'Q33:TRUOC_BANG:TANG_NAP_AM_KHAC_HOA_MENH',
      'Q33:TRUOC_BANG:HAN_KHONG_LIET_HAI_LOAI',
    ]) {
      const research = thamDinhRuleHiepKy({
        ma: 'SOURCE_ONLY_Q33',
        maMucNguon: 'Q11:KHAI_THI',
        maMenhDeMoBangQ33,
        mucDich: 'NGHIEN_CUU',
      });
      expect(research.duocKichHoat).toBe(false);
      expect(research.lyDoChan).toEqual([]);
      expect(research.menhDeMoBangQ33?.id).toBe(maMenhDeMoBangQ33);
      expect(research.menhDeMoBangQ33?.duocPhepKetLuanNgay).toBe(false);
      const activate = thamDinhRuleHiepKy({
        ma: 'FORGED_GOOD_DAY',
        maMucNguon: 'Q11:KHAI_THI',
        maMenhDeMoBangQ33,
        mucDich: 'KICH_HOAT',
      });
      expect(activate.duocKichHoat).toBe(false);
      expect(activate.lyDoChan).toContain(
        'Q33 trước bảng chỉ có mệnh đề chữ Việt–Hán; chưa có oracle Q10/Q11 và ngoại lệ để phán ngày',
      );
    }
  });

  it('unknown statement Q33 before 60-row table is blocked even for research', () => {
    const bad = thamDinhRuleHiepKy({
      ma: 'FAKE_Q33_STATEMENT',
      maMucNguon: 'Q11:KHAI_THI',
      maMenhDeMoBangQ33: 'Q33:TRUOC_BANG:IMPROVISED',
      mucDich: 'NGHIEN_CUU',
    });
    expect(bad.duocKichHoat).toBe(false);
    expect(bad.lyDoChan).toContain(
      'Mệnh đề Q33 trước bảng chưa có nguồn đã đọc: Q33:TRUOC_BANG:IMPROVISED',
    );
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

  it('Q33 source-only 60-pair witness permits RESEARCH, always blocks ACTIVATE', () => {
    for (const capTuongChuQ33 of [
      { namSinhCanChi: 'Giáp Tý', canChiDangXet: 'Mậu Ngọ' },
      { namSinhCanChi: 'Mậu Ngọ', canChiDangXet: 'Bính Tý' },
      { namSinhCanChi: 'Nhâm Dần', canChiDangXet: 'Bính Thân' },
    ]) {
      const research = thamDinhRuleHiepKy({
        ma: 'TEST_Q33_SOURCE_READING',
        maMucNguon: 'Q11:KHAI_THI',
        capTuongChuQ33,
        mucDich: 'NGHIEN_CUU',
      });
      expect(research.duocKichHoat).toBe(false);
      expect(research.lyDoChan).toEqual([]);
      expect(research.dongNguonTuongChuQ33).toMatchObject({
        namSinhCanChi: capTuongChuQ33.namSinhCanChi,
        canChiDuocNeuLaKi: capTuongChuQ33.canChiDangXet,
        phamVi: 'CAC_CAP_MENH_CAN_CHI_KI_GHI_TRONG_SACH',
        duocPhepKetLuanNgay: false,
        thamChieu: {
          tap: 2,
          quyen: 33,
          daXacMinh: true,
        },
      });
      const activate = thamDinhRuleHiepKy({
        ma: 'WRONG_Q33_MERGE',
        maMucNguon: 'Q11:KHAI_THI',
        capTuongChuQ33,
        mucDich: 'KICH_HOAT',
      });
      expect(activate.duocKichHoat).toBe(false);
      expect(activate.lyDoChan).toContain(
        'Bảng Q33 đã đối chiếu cặp Việt–Hán; vẫn thiếu oracle Q10/Q11 và ngoại lệ Q33 để luận ngày',
      );
      expect(activate.dongNguonTuongChuQ33?.duocPhepKetLuanNgay).toBe(false);
    }
  });

  it('unknown, forged or reversed Q33 pair does not pass even as a research citation', () => {
    for (const capTuongChuQ33 of [
      { namSinhCanChi: 'Giáp Tý', canChiDangXet: 'Bính Ngọ' },
      { namSinhCanChi: 'Mậu Ngọ', canChiDangXet: 'Giáp Tý' },
      { namSinhCanChi: 'Giáp Mão', canChiDangXet: 'Mậu Ngọ' },
      { namSinhCanChi: 'Giáp Tý', canChiDangXet: 'Mậu Ngọ', duocPhepKetLuanNgay: true },
      { namSinhCanChi: 1984, canChiDangXet: 'Mậu Ngọ' },
      { namSinhCanChi: 'Giáp Tý', canChiDangXet: undefined },
      null,
    ]) {
      const research = thamDinhRuleHiepKy({
        ma: 'WRONG_SOURCE_Q33',
        maMucNguon: 'Q11:KHAI_THI',
        capTuongChuQ33: capTuongChuQ33 as never,
        mucDich: 'NGHIEN_CUU',
      });
      expect(research.duocKichHoat).toBe(false);
      expect(research.lyDoChan.length).toBeGreaterThan(0);
      expect(research).not.toHaveProperty('dongNguonTuongChuQ33');
    }
  });

  it('does not demand birth year or Q33 for ordinary activity when no source evidence requested', () => {
    const ordinary = thamDinhRuleHiepKy({
      ma: 'NO_DOB_FOR_ORDINARY_USER',
      maMucNguon: 'Q11:KHAI_THI',
      mucDich: 'NGHIEN_CUU',
    });
    expect(ordinary).toEqual({ duocKichHoat: false, lyDoChan: [] });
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
