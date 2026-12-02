import { describe, expect, it } from 'vitest';

import { DiaChi, ThienCan, DIA_CHI, THIEN_CAN, xungChi } from './can-chi';
import { tinhNenTracCat } from './engine';
import { anThanThangQ4, tinhViTriNhomThanThang } from './nguyet-than';
import { tinhCanChiGio, tinhCanChiThang } from './ngu-ho-ngu-thu';
import { GiaiDoanSinhVuong, tinhSinhVuongCanTaiChi } from './sinh-vuong';
import { ThapNhiTruc, tinhTruc } from './thap-nhi-truc';

const THANG_DAN_TOI_SUU = [
  DiaChi.DAN,
  DiaChi.MAO,
  DiaChi.THIN,
  DiaChi.TI,
  DiaChi.NGO,
  DiaChi.MUI,
  DiaChi.THAN,
  DiaChi.DAU,
  DiaChi.TUAT,
  DiaChi.HOI,
  DiaChi.TY,
  DiaChi.SUU,
] as const;

// ORACLE độc lập đọc từ chính bản Việt / nguyên văn Hán, KHÔNG xây từ
// cùng công thức mà engine sử dụng.
// Hai bảng 12 ô kiểm từ ảnh Việt Q4 tr.347/353 (PDF tr.354/360).
const NGUYET_YEM_BANG_SACH = [
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
] as const;
const YEM_DOI_BANG_SACH = [
  DiaChi.THIN,
  DiaChi.MAO,
  DiaChi.DAN,
  DiaChi.SUU,
  DiaChi.TY,
  DiaChi.HOI,
  DiaChi.TUAT,
  DiaChi.DAU,
  DiaChi.THAN,
  DiaChi.MUI,
  DiaChi.NGO,
  DiaChi.TI,
] as const;

describe('Core độc lập: Q1 Ngũ Hổ Độn, Việt T1 trang in 104 / PDF 105', () => {
  it('nguồn gốc 5 cặp Can năm → Can tháng Dần (trích từ vòng Ngũ Hổ Độn)', () => {
    const nguon: readonly [ThienCan, ThienCan, ThienCan][] = [
      [ThienCan.GIAP, ThienCan.KY, ThienCan.BINH],
      [ThienCan.AT, ThienCan.CANH, ThienCan.MAU],
      [ThienCan.BINH, ThienCan.TAN, ThienCan.CANH],
      [ThienCan.DINH, ThienCan.NHAM, ThienCan.NHAM],
      [ThienCan.MAU, ThienCan.QUY, ThienCan.GIAP],
    ];
    for (const [can1, can2, canThangDan] of nguon) {
      expect(tinhCanChiThang(can1, DiaChi.DAN)).toEqual({
        can: canThangDan,
        chi: DiaChi.DAN,
      });
      expect(tinhCanChiThang(can2, DiaChi.DAN)).toEqual({
        can: canThangDan,
        chi: DiaChi.DAN,
      });
    }
  });

  it('từ tháng Dần tiến tới Sửu đúng 12 tháng, test 10×12', () => {
    const giapNam = [
      ThienCan.BINH,
      ThienCan.DINH,
      ThienCan.MAU,
      ThienCan.KY,
      ThienCan.CANH,
      ThienCan.TAN,
      ThienCan.NHAM,
      ThienCan.QUY,
      ThienCan.GIAP,
      ThienCan.AT,
      ThienCan.BINH,
      ThienCan.DINH,
    ] as const;
    expect(THANG_DAN_TOI_SUU.map((chi) => tinhCanChiThang(ThienCan.GIAP, chi).can)).toEqual(
      giapNam,
    );
    for (const can of THIEN_CAN) {
      const observed = THANG_DAN_TOI_SUU.map((chi) => tinhCanChiThang(can, chi));
      expect(observed).toHaveLength(12);
      for (const x of observed) expect(x.chi).toBeDefined();
      expect(new Set(observed.map((x) => x.can)).size).toBe(10);
    }
  });
});

describe('Core độc lập: Q1 Ngũ Thử Độn, Việt T1 trang in 102–103 / PDF 103–104', () => {
  it('gốc giờ Tý đúng năm cặp Can ngày ghi trong sách', () => {
    const nguon: readonly [ThienCan, ThienCan, ThienCan][] = [
      [ThienCan.GIAP, ThienCan.KY, ThienCan.GIAP],
      [ThienCan.AT, ThienCan.CANH, ThienCan.BINH],
      [ThienCan.BINH, ThienCan.TAN, ThienCan.MAU],
      [ThienCan.DINH, ThienCan.NHAM, ThienCan.CANH],
      [ThienCan.MAU, ThienCan.QUY, ThienCan.NHAM],
    ];
    for (const [can1, can2, canGioTy] of nguon) {
      expect(tinhCanChiGio(can1, DiaChi.TY).can).toBe(canGioTy);
      expect(tinhCanChiGio(can2, DiaChi.TY).can).toBe(canGioTy);
    }
  });

  it('chuỗi 12 giờ của ngày Giáp: Giáp Tý → Ất Sửu → ... → Ất Hợi', () => {
    expect(DIA_CHI.map((chi) => tinhCanChiGio(ThienCan.GIAP, chi).can)).toEqual([
      ThienCan.GIAP,
      ThienCan.AT,
      ThienCan.BINH,
      ThienCan.DINH,
      ThienCan.MAU,
      ThienCan.KY,
      ThienCan.CANH,
      ThienCan.TAN,
      ThienCan.NHAM,
      ThienCan.QUY,
      ThienCan.GIAP,
      ThienCan.AT,
    ]);
    for (const can of THIEN_CAN)
      for (const chi of DIA_CHI) expect(tinhCanChiGio(can, chi).chi).toBe(chi);
  });
});

describe('Core độc lập: Q4 12 Trực, Hán WYG_004-3b, Việt T1 tr.303', () => {
  it('tháng kiến Dần: thứ tự 12 Chi/Trực đúng nguyên văn “寅為建 夘為除 ... 丑為閉”', () => {
    const nguon = [
      ThapNhiTruc.KIEN,
      ThapNhiTruc.TRU,
      ThapNhiTruc.MAN,
      ThapNhiTruc.BINH,
      ThapNhiTruc.DINH,
      ThapNhiTruc.CHAP,
      ThapNhiTruc.PHA,
      ThapNhiTruc.NGUY,
      ThapNhiTruc.THANH,
      ThapNhiTruc.THU,
      ThapNhiTruc.KHAI,
      ThapNhiTruc.BE,
    ] as const;
    expect(THANG_DAN_TOI_SUU.map((chi) => tinhTruc(DiaChi.DAN, chi))).toEqual(nguon);
  });

  it('12×12: ngày đồng chi tháng là Kiến; sau 6 Chi là Phá, sau 8 là Thành', () => {
    for (const m of DIA_CHI) {
      const i = DIA_CHI.indexOf(m);
      expect(tinhTruc(m, m)).toBe(ThapNhiTruc.KIEN);
      expect(tinhTruc(m, DIA_CHI[(i + 6) % 12]!)).toBe(ThapNhiTruc.PHA);
      expect(tinhTruc(m, DIA_CHI[(i + 8) % 12]!)).toBe(ThapNhiTruc.THANH);
    }
  });
});

describe('Core độc lập: Q4 月厭/厭對 và 3 tên cùng vị trí', () => {
  it('12 tháng bằng các đồ hình gốc tr.347/353, không lấy output làm expected', () => {
    expect(THANG_DAN_TOI_SUU.map((m) => tinhViTriNhomThanThang(m).nguyetYemVaDiaHoa)).toEqual(
      NGUYET_YEM_BANG_SACH,
    );
    expect(
      THANG_DAN_TOI_SUU.map((m) => tinhViTriNhomThanThang(m).yemDoiVaLucNghiChieuDieu),
    ).toEqual(YEM_DOI_BANG_SACH);
  });

  it('Yếm Đối luôn là chi xung của Nguyệt Yếm (Hán WYG_004-50b)', () => {
    for (const m of DIA_CHI) {
      const { nguyetYemVaDiaHoa, yemDoiVaLucNghiChieuDieu } = tinhViTriNhomThanThang(m);
      expect(xungChi(nguyetYemVaDiaHoa)).toBe(yemDoiVaLucNghiChieuDieu);
      expect(xungChi(yemDoiVaLucNghiChieuDieu)).toBe(nguyetYemVaDiaHoa);
    }
  });

  it('12×12 tháng/ngày: hai nhóm vẫn GIỮ tên thần riêng; không phán cát hung', () => {
    for (let i = 0; i < 12; i++) {
      const m = THANG_DAN_TOI_SUU[i]!;
      for (const chiNgay of DIA_CHI) {
        const actual = anThanThangQ4(m, chiNgay);
        expect(actual).toEqual(
          chiNgay === NGUYET_YEM_BANG_SACH[i]
            ? ['NGUYET_YEM', 'DIA_HOA']
            : chiNgay === YEM_DOI_BANG_SACH[i]
              ? ['YEM_DOI', 'LUC_NGHI', 'CHIEU_DIEU']
              : [],
        );
      }
    }
  });
});

describe('Core độc lập: Q1 五行生旺 12 giai đoạn không phải phán ngày tốt xấu', () => {
  it('10 điểm Trường sinh trong đồ hình Quyển 1, Việt tr.84–87', () => {
    const nguon: readonly [ThienCan, DiaChi][] = [
      [ThienCan.GIAP, DiaChi.HOI],
      [ThienCan.AT, DiaChi.NGO],
      [ThienCan.BINH, DiaChi.DAN],
      [ThienCan.DINH, DiaChi.DAU],
      [ThienCan.MAU, DiaChi.DAN],
      [ThienCan.KY, DiaChi.DAU],
      [ThienCan.CANH, DiaChi.TI],
      [ThienCan.TAN, DiaChi.TY],
      [ThienCan.NHAM, DiaChi.THAN],
      [ThienCan.QUY, DiaChi.MAO],
    ];
    for (const [can, chi] of nguon)
      expect(tinhSinhVuongCanTaiChi(can, chi)).toBe(GiaiDoanSinhVuong.TRUONG_SINH);
  });

  it('hàng Dần độc lập từ bảng Quyển 1 tr.84 và mọi Can duyệt đủ 12 trạng thái', () => {
    const hangDan = [
      'LAM_QUAN',
      'DE_VUONG',
      'TRUONG_SINH',
      'TU',
      'TRUONG_SINH',
      'TU',
      'TUYET',
      'THAI',
      'BENH',
      'MOC_DUC',
    ];
    expect(THIEN_CAN.map((can) => tinhSinhVuongCanTaiChi(can, DiaChi.DAN))).toEqual(hangDan);
    for (const can of THIEN_CAN)
      expect(new Set(DIA_CHI.map((chi) => tinhSinhVuongCanTaiChi(can, chi))).size).toBe(12);
  });
});

describe('Core API nối các phép tính, fail closed trước khi có Q10/Q11', () => {
  it('một ví dụ từ các đầu vào Can/Chi được cấp, không bịa lịch dương', () => {
    expect(
      tinhNenTracCat({
        canNam: ThienCan.GIAP,
        chiThang: DiaChi.DAN,
        canNgay: ThienCan.GIAP,
        chiNgay: DiaChi.TUAT,
        chiGio: DiaChi.TY,
      }),
    ).toEqual({
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.DAN },
      canChiGio: { can: ThienCan.GIAP, chi: DiaChi.TY },
      truc: ThapNhiTruc.THANH,
      sinhVuongCanNgayTaiChiNgay: GiaiDoanSinhVuong.DUONG,
      viTriThanThang: {
        nguyetYemVaDiaHoa: DiaChi.TUAT,
        yemDoiVaLucNghiChieuDieu: DiaChi.THIN,
      },
      thanThangXuatHienTrongNgay: ['NGUYET_YEM', 'DIA_HOA'],
      duocKetLuanNenKi: false,
      phamVi: 'PHAN_NEN_Q1_Q4_CHUA_DU_TRACH_CAT',
    });
  });

  it('input sai không được lặng lẽ tính thành cát/hung', () => {
    expect(() => tinhCanChiThang('INVALID' as ThienCan, DiaChi.DAN)).toThrow(RangeError);
    expect(() => tinhCanChiGio(ThienCan.GIAP, 'INVALID' as DiaChi)).toThrow(RangeError);
    expect(() => tinhTruc('INVALID' as DiaChi, DiaChi.DAN)).toThrow(RangeError);
    expect(() => tinhViTriNhomThanThang('INVALID' as DiaChi)).toThrow(RangeError);
    expect(() => tinhSinhVuongCanTaiChi(ThienCan.GIAP, 'INVALID' as DiaChi)).toThrow(RangeError);
  });
});
