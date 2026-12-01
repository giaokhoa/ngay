import { createBrowserRouter } from 'react-router';

import { DUONG_DAN } from './routes';

export const boDinhTuyen = createBrowserRouter([
  {
    path: DUONG_DAN.TRANG_CHU,
    lazy: async () => ({
      Component: (await import('./pages/public-calendar-page')).TrangLichCongKhai,
    }),
  },
  {
    path: DUONG_DAN.LICH,
    lazy: async () => ({
      Component: (await import('./pages/public-calendar-page')).TrangLichCongKhai,
    }),
  },
  {
    path: DUONG_DAN.LICH_NGAY,
    lazy: async () => ({
      Component: (await import('./pages/public-calendar-page')).TrangLichCongKhai,
    }),
  },
  {
    path: DUONG_DAN.CHON_NGAY,
    lazy: async () => ({ Component: (await import('./pages/chon-ngay-page')).TrangChonNgay }),
  },
  {
    path: DUONG_DAN.TRA_CUU,
    lazy: async () => ({ Component: (await import('./pages/public-calendar-page')).TrangTraCuu }),
  },
  {
    path: DUONG_DAN.CUOI_HOI,
    lazy: async () => ({ Component: (await import('./pages/wedding-page')).TrangCuoiHoi }),
  },
  {
    path: DUONG_DAN.DI_CHUYEN,
    lazy: async () => ({ Component: (await import('./pages/moving-page')).TrangDiChuyen }),
  },
  {
    path: DUONG_DAN.AN_GIUONG,
    lazy: async () => ({ Component: (await import('./pages/an-giuong-page')).TrangAnGiuong }),
  },
  {
    path: DUONG_DAN.QUAN_DAI,
    lazy: async () => ({ Component: (await import('./pages/quan-dai-page')).TrangQuanDai }),
  },
  {
    path: DUONG_DAN.NHAP_HOC,
    lazy: async () => ({ Component: (await import('./pages/nhap-hoc-page')).TrangNhapHoc }),
  },
  {
    path: DUONG_DAN.YEN_HOI,
    lazy: async () => ({ Component: (await import('./pages/yen-hoi-page')).TrangYenHoi }),
  },
  {
    path: DUONG_DAN.KHANH_THUONG,
    lazy: async () => ({ Component: (await import('./pages/khanh-thuong-page')).TrangKhanhThuong }),
  },
  {
    path: DUONG_DAN.TE_TU,
    lazy: async () => ({ Component: (await import('./pages/te-tu-page')).TrangTeTu }),
  },
  {
    path: DUONG_DAN.CAU_PHUC,
    lazy: async () => ({ Component: (await import('./pages/cau-phuc-page')).TrangCauPhuc }),
  },
  {
    path: DUONG_DAN.CAU_TU,
    lazy: async () => ({ Component: (await import('./pages/cau-tu-page')).TrangCauTu }),
  },
  {
    path: DUONG_DAN.GIAI_TRU,
    lazy: async () => ({ Component: (await import('./pages/giai-tru-page')).TrangGiaiTru }),
  },
  {
    path: DUONG_DAN.CHINH_DUNG_CAT_TOC,
    lazy: async () => ({
      Component: (await import('./pages/chinh-dung-cat-toc-page')).TrangChinhDungCatToc,
    }),
  },
  {
    path: DUONG_DAN.TAM_GOI,
    lazy: async () => ({ Component: (await import('./pages/tam-goi-page')).TrangTamGoi }),
  },
  {
    path: DUONG_DAN.CHUA_MAT,
    lazy: async () => ({ Component: (await import('./pages/chua-mat-page')).TrangChuaMat }),
  },
  {
    path: DUONG_DAN.CAU_Y_TRI_BENH,
    lazy: async () => ({
      Component: (await import('./pages/cau-y-tri-benh-page')).TrangCauYTriBenh,
    }),
  },
  {
    path: DUONG_DAN.SUA_MONG_TAY_CHAN,
    lazy: async () => ({
      Component: (await import('./pages/sua-mong-tay-chan-page')).TrangSuaMongTayChan,
    }),
  },
  {
    path: DUONG_DAN.MAY_DO,
    lazy: async () => ({ Component: (await import('./pages/may-do-page')).TrangMayDo }),
  },
  {
    path: DUONG_DAN.LAP_KHE_UOC_GIAO_DICH,
    lazy: async () => ({
      Component: (await import('./pages/lap-khe-uoc-giao-dich-page')).TrangLapKheUocGiaoDich,
    }),
  },
  {
    path: DUONG_DAN.NAP_TAI,
    lazy: async () => ({ Component: (await import('./pages/nap-tai-page')).TrangNapTai }),
  },
  {
    path: DUONG_DAN.MO_KHO_XUAT_HANG_TIEN,
    lazy: async () => ({
      Component: (await import('./pages/mo-kho-xuat-hang-tien-page')).TrangMoKhoXuatHangTien,
    }),
  },
  {
    path: DUONG_DAN.SUA_BUONG_SAN_PHU,
    lazy: async () => ({
      Component: (await import('./pages/sua-buong-san-phu-page')).TrangSuaBuongSanPhu,
    }),
  },
  {
    path: DUONG_DAN.DAT_COI_XAY_GIA,
    lazy: async () => ({
      Component: (await import('./pages/dat-coi-xay-gia-page')).TrangDatCoiXayGia,
    }),
  },
  {
    path: DUONG_DAN.QUET_DON_NHA_CUA,
    lazy: async () => ({
      Component: (await import('./pages/quet-don-nha-cua-page')).TrangQuetDonNhaCua,
    }),
  },
  {
    path: DUONG_DAN.TRANG_TRI_TUONG,
    lazy: async () => ({
      Component: (await import('./pages/trang-tri-tuong-page')).TrangTrangTriTuong,
    }),
  },
  {
    path: DUONG_DAN.SUA_SANG_DUONG_SA,
    lazy: async () => ({
      Component: (await import('./pages/sua-sang-duong-sa-page')).TrangSuaSangDuongSa,
    }),
  },
  {
    path: DUONG_DAN.PHA_NHA_HUY_TUONG,
    lazy: async () => ({
      Component: (await import('./pages/pha-nha-huy-tuong-page')).TrangPhaNhaHuyTuong,
    }),
  },
  {
    path: DUONG_DAN.TROC_NA_BAT_BO,
    lazy: async () => ({
      Component: (await import('./pages/troc-na-bat-bo-page')).TrangTrocNaBatBo,
    }),
  },
  {
    path: DUONG_DAN.DI_THUYEN_VUOT_SONG_NUOC,
    lazy: async () => ({
      Component: (await import('./pages/di-thuyen-vuot-song-nuoc-page')).TrangDiThuyenVuotSongNuoc,
    }),
  },
  {
    path: DUONG_DAN.TRONG_TROT,
    lazy: async () => ({ Component: (await import('./pages/trong-trot-page')).TrangTrongTrot }),
  },
  {
    path: DUONG_DAN.CHAN_THA_GIA_SUC_GIA_CAM,
    lazy: async () => ({
      Component: (await import('./pages/chan-tha-gia-suc-gia-cam-page')).TrangChanThaGiaSucGiaCam,
    }),
  },
  {
    path: DUONG_DAN.NHAN_NAP_GIA_SUC,
    lazy: async () => ({
      Component: (await import('./pages/nhan-nap-gia-suc-page')).TrangNhanNapGiaSuc,
    }),
  },
  {
    path: DUONG_DAN.PHA_VO_DAT,
    lazy: async () => ({ Component: (await import('./pages/pha-vo-dat-page')).TrangPhaVoDat }),
  },
  {
    path: DUONG_DAN.DONG_THO,
    lazy: async () => ({ Component: (await import('./pages/earthwork-pages')).TrangDongTho }),
  },
  {
    path: DUONG_DAN.SUA_CUNG_THAT,
    lazy: async () => ({ Component: (await import('./pages/earthwork-pages')).TrangSuaCungThat }),
  },
  {
    path: DUONG_DAN.KHAI_TRUONG,
    lazy: async () => ({ Component: (await import('./pages/khai-truong-page')).TrangKhaiTruong }),
  },
  {
    path: DUONG_DAN.XUAT_HANH,
    lazy: async () => ({ Component: (await import('./pages/xuat-hanh-page')).TrangXuatHanh }),
  },
  {
    path: DUONG_DAN.AN_TANG,
    lazy: async () => ({ Component: (await import('./pages/an-tang-page')).TrangAnTang }),
  },
  {
    path: DUONG_DAN.CAI_TANG_KHAI_TOAN,
    lazy: async () => ({
      Component: (await import('./pages/cai-tang-khai-toan-page')).TrangCaiTangKhaiToan,
    }),
  },
]);
