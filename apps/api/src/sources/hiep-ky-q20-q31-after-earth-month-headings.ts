import { HAN_CORPUS_MANIFEST } from './han-source-manifest';

export const BON_NGUYET_BIEU_HAU_THO_VUONG = [
  {
    quyen: 22,
    thangTiet: 3,
    trangVietIn: 367,
    trangVietPdf: 368,
    banHan: {
      tep: 'KR3g0051_021.txt',
      folio: 'WYG_021-2b',
      chuGoc: '土王用事後忌修造動土巳午日添母倉',
    },
    banViet: {
      chuKy: 'Sau Thổ vượng dụng sự: Kỵ tu tạo, động thổ',
      chuThemMauThuong: 'Ngày Tị Ngọ thêm Mẫu thương',
    },
    tinhTrangChuHanMauThuong: '巳午',
    saiKhac: 'KHONG_CO_SAI_KHAC_DA_GHI_NHAN',
    phamVi: 'CHUNG_CU_TIEU_DE_NGUYET_BIEU_KHONG_PHAI_ORACLE_NGAY',
    duocXacNhanRanhSauThoVuong: false,
    duocXacNhanMauThuongTheoNgay: false,
    duocKetLuanNgay: false,
  },
  {
    quyen: 25,
    thangTiet: 6,
    trangVietIn: 451,
    trangVietPdf: 453,
    banHan: {
      tep: 'KR3g0051_024.txt',
      folio: 'WYG_024-2b',
      chuGoc: '土王用事後忌修造動土巳午日添母倉',
    },
    banViet: {
      chuKy: 'Sau Thổ vượng dụng sự: Kỵ tu tạo động thổ',
      chuThemMauThuong: 'Ngày Tị Ngọ thêm Mẫu thương',
    },
    tinhTrangChuHanMauThuong: '巳午',
    saiKhac: 'KHONG_CO_SAI_KHAC_DA_GHI_NHAN',
    phamVi: 'CHUNG_CU_TIEU_DE_NGUYET_BIEU_KHONG_PHAI_ORACLE_NGAY',
    duocXacNhanRanhSauThoVuong: false,
    duocXacNhanMauThuongTheoNgay: false,
    duocKetLuanNgay: false,
  },
  {
    quyen: 28,
    thangTiet: 9,
    trangVietIn: 535,
    trangVietPdf: 538,
    banHan: {
      tep: 'KR3g0051_027.txt',
      folio: 'WYG_027-2a',
      chuGoc: '土王用事後忌修造動土己午日添母倉',
    },
    banViet: {
      chuKy: 'Sau Thổ vượng dụng sự: kỵ tu tạo, động thổ',
      chuThemMauThuong: null,
    },
    tinhTrangChuHanMauThuong: '己午',
    saiKhac: 'HAN_GHI_己午_VIET_LUOC_CAU_THEM_MAU_THUONG',
    phamVi: 'CHUNG_CU_TIEU_DE_NGUYET_BIEU_KHONG_PHAI_ORACLE_NGAY',
    duocXacNhanRanhSauThoVuong: false,
    duocXacNhanMauThuongTheoNgay: false,
    duocKetLuanNgay: false,
  },
  {
    quyen: 31,
    thangTiet: 12,
    trangVietIn: 622,
    trangVietPdf: 625,
    banHan: {
      tep: 'KR3g0051_030.txt',
      folio: 'WYG_030-2b',
      chuGoc: '土王用事後忌修造動土巳午日添母倉',
    },
    banViet: {
      chuKy: 'Sau Thổ vượng dụng sự: kỵ tu tạo, động thổ',
      chuThemMauThuong: null,
    },
    tinhTrangChuHanMauThuong: '巳午',
    saiKhac: 'VIET_LUOC_CAU_THEM_MAU_THUONG',
    phamVi: 'CHUNG_CU_TIEU_DE_NGUYET_BIEU_KHONG_PHAI_ORACLE_NGAY',
    duocXacNhanRanhSauThoVuong: false,
    duocXacNhanMauThuongTheoNgay: false,
    duocKetLuanNgay: false,
  },
] as const;

export function kiemTraBonNguyetBieuHauThoVuong(
  sources: readonly (typeof BON_NGUYET_BIEU_HAU_THO_VUONG)[number][] = BON_NGUYET_BIEU_HAU_THO_VUONG,
): readonly string[] {
  const errors: string[] = [];
  const expected = [
    [
      22,
      3,
      367,
      368,
      'KR3g0051_021.txt',
      'WYG_021-2b',
      '巳午',
      'Sau Thổ vượng dụng sự: Kỵ tu tạo, động thổ',
      true,
    ],
    [
      25,
      6,
      451,
      453,
      'KR3g0051_024.txt',
      'WYG_024-2b',
      '巳午',
      'Sau Thổ vượng dụng sự: Kỵ tu tạo động thổ',
      true,
    ],
    [
      28,
      9,
      535,
      538,
      'KR3g0051_027.txt',
      'WYG_027-2a',
      '己午',
      'Sau Thổ vượng dụng sự: kỵ tu tạo, động thổ',
      false,
    ],
    [
      31,
      12,
      622,
      625,
      'KR3g0051_030.txt',
      'WYG_030-2b',
      '巳午',
      'Sau Thổ vượng dụng sự: kỵ tu tạo, động thổ',
      false,
    ],
  ] as const;

  if (sources.length !== expected.length) {
    errors.push('Q20–31: không đủ bốn Nguyệt biểu hậu Thổ Vượng');
  }

  for (const [i, row] of expected.entries()) {
    const source = sources[i];
    const [quyen, thang, trangIn, trangPdf, tep, folio, chuHanMau, vietKy, vietCoMau] = row;
    const corpus = HAN_CORPUS_MANIFEST.find((item) => item.quyen === quyen);
    if (
      !source ||
      source.quyen !== quyen ||
      source.thangTiet !== thang ||
      source.trangVietIn !== trangIn ||
      source.trangVietPdf !== trangPdf ||
      source.banHan.tep !== tep ||
      source.banHan.folio !== folio ||
      source.banHan.chuGoc !== '土王用事後忌修造動土' + chuHanMau + '日添母倉' ||
      source.tinhTrangChuHanMauThuong !== chuHanMau ||
      source.banViet.chuKy !== vietKy ||
      (source.banViet.chuThemMauThuong !== null) !== vietCoMau ||
      (vietCoMau && source.banViet.chuThemMauThuong !== 'Ngày Tị Ngọ thêm Mẫu thương') ||
      source.saiKhac !==
        (quyen === 28
          ? 'HAN_GHI_己午_VIET_LUOC_CAU_THEM_MAU_THUONG'
          : quyen === 31
            ? 'VIET_LUOC_CAU_THEM_MAU_THUONG'
            : 'KHONG_CO_SAI_KHAC_DA_GHI_NHAN') ||
      source.phamVi !== 'CHUNG_CU_TIEU_DE_NGUYET_BIEU_KHONG_PHAI_ORACLE_NGAY' ||
      source.duocXacNhanRanhSauThoVuong !== false ||
      source.duocXacNhanMauThuongTheoNgay !== false ||
      source.duocKetLuanNgay !== false ||
      corpus?.tep !== tep ||
      corpus.nguon !== 'KANRIPO_WYG' ||
      corpus.trangThai !== 'ORACLE_MOT_PHAN'
    ) {
      errors.push('Q' + quyen + ': nguồn Nguyệt biểu hậu Thổ Vượng sai hoặc bị nâng phép ngày');
    }
  }
  return errors;
}
