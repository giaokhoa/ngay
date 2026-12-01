import { afterEach, describe, expect, it, vi } from 'vitest';
import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { taoUngDung } from '../bootstrap';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { ChungCuNguonQ11CongKhaiController } from './book-day-evidence.controller';

const solar = new TinhTietKhiService();
const calendar = new TinhLichService(solar, new TinhThoVuongService(solar));
const factors = new TinhYeuToNgayService();
const rules = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const ctrl = () => new ChungCuNguonQ11CongKhaiController(calendar, factors, rules);

/**
 * 4 values transcribed directly from user's scanned Vietnamese T2
 * printed 367/451/535/622, PDF 368/453/538/625.
 *
 * IMPORTANT: 535 and 622 do NOT PRINT A Mother Storehouse sentence,
 * even though Hán WYG_027/030 does; month9 Han is 己午, not 巳午.
 */
const scanned = [
  {
    date: '2026-04-25',
    month: 3,
    han: '巳午',
    viet: 'Tị, Ngọ',
    page: 367,
    pdf: 368,
    glyph: 'KHONG_CO_SAI_KHAC_DA_BIET',
  },
  {
    date: '2026-07-15',
    month: 6,
    han: '巳午',
    viet: 'Tị, Ngọ',
    page: 451,
    pdf: 453,
    glyph: 'KHONG_CO_SAI_KHAC_DA_BIET',
  },
  {
    date: '2026-10-15',
    month: 9,
    han: '己午',
    viet: null,
    page: 535,
    pdf: 538,
    glyph: 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC',
  },
  {
    date: '2027-01-15',
    month: 12,
    han: '巳午',
    viet: null,
    page: 622,
    pdf: 625,
    glyph: 'HAN_Q31_TY_NGO_VIET_THIEU_DONG_MAU_THUONG',
  },
] as const;

describe('D8 Q20–31: public source-only bilingual original MONTH headers, no dated Q11 Ji', () => {
  it('four independent scanned dates: EXACT month and 2 Vietnamese omitted Mother lines, one factor pass each', () => {
    for (const ex of scanned) {
      const once = vi.fn((ctx: Parameters<TinhYeuToNgayService['tinh']>[0]) => factors.tinh(ctx));
      const endpoint = new ChungCuNguonQ11CongKhaiController(
        calendar,
        { tinh: once } as TinhYeuToNgayService,
        rules,
      );
      const publicProof = endpoint.xemChungCuNgay(ex.date, zone, 'Q11:SECTION_40');
      expect(once).toHaveBeenCalledTimes(1);
      const actual = publicProof.phuChuThoVuongNguyetBieu;
      expect(actual).toMatchObject({
        soThangTrongNguyetBieu: ex.month,
        coGhiChuTrongDauThang: 'CO_GHI_CHU_O_THANG',
        saiKhacNguonMauThuong: ex.glyph,
        ghiChuNguon: {
          soThang: ex.month,
          vietTrangIn: ex.page,
          vietTrangPdf: ex.pdf,
          mauThuongBanHan: ex.han,
          mauThuongBanViet: ex.viet,
        },
        ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU',
        duocPhepGanKyTuTaoDongTho: false,
        duocPhepGanMauThuongQ5: false,
        duocKetLuanNgay: false,
      });
      expect(
        publicProof.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.at(-1),
      ).toMatchObject({
        chuHan: '土王用事後',
        ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      });
      expect(publicProof.ketQuaLuanSachTheoMuc?.phoChu.loai).toBe('CHUA_KET_LUAN');
      expect(publicProof).not.toHaveProperty('ngayTot');
    }
  });

  it('eight months without Hán header note are NOT day-negative; §71 source still unknown', () => {
    for (const date of [
      '2026-02-15',
      '2026-03-15',
      '2026-05-18',
      '2026-06-15',
      '2026-08-15',
      '2026-09-15',
      '2026-11-29',
      '2026-12-15',
    ]) {
      const d = ctrl().xemChungCuNgay(date, zone, 'Q11:SECTION_71');
      expect(d.phuChuThoVuongNguyetBieu.coGhiChuTrongDauThang).toBe('KHONG_CO_GHI_CHU_O_DAU_THANG');
      expect(d.phuChuThoVuongNguyetBieu.ghiChuNguon).toBeNull();
      expect(d.phuChuThoVuongNguyetBieu.ketQuaMenhDeQ11ThoVuongDungSuHau).toBe('CHUA_DU_CHUNG_CU');
      expect(d.chiTietMucDaChon?.chungNhanTronMenhDeNguon?.cacMenhDeKy.at(-1)?.ketQuaDieuKien).toBe(
        'CHUA_DU_CHUNG_CU',
      );
      expect(d.duocKetLuanNgay).toBe(false);
    }
  });

  it('month-changing Jie: public statement makes no all-day month assertion', () => {
    for (const term of [
      TietKhi.LAP_XUAN,
      TietKhi.THANH_MINH,
      TietKhi.TIEU_THU,
      TietKhi.HAN_LO,
      TietKhi.TIEU_HAN,
    ]) {
      const date = tinhNgayDanSuTaiMuiGio(solar.tinhThoiDiemTietKhi(2026, term), zone);
      const d = ctrl().xemChungCuNgay(date, zone);
      expect(d.phuChuThoVuongNguyetBieu).toMatchObject({
        coGhiChuTrongDauThang: 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET',
        soThangTrongNguyetBieu: null,
        ghiChuNguon: null,
        ketQuaMenhDeQ11ThoVuongDungSuHau: 'CHUA_DU_CHUNG_CU',
        duocKetLuanNgay: false,
      });
    }
  });

  let close: (() => Promise<void>) | undefined;
  afterEach(async () => {
    await close?.();
    close = undefined;
  });
  it('actual HTTP 200 JSON contains month9 Hán 己午 and missing Vietnamese Mother row, even without selected activity', async () => {
    const app = await taoUngDung({ batShutdownHooks: false });
    await app.listen(0, '127.0.0.1');
    close = () => app.close();
    const base = await app.getUrl();
    const response = await fetch(
      base + '/book/volumes/11/day-source-evidence?ngayDanSu=2026-10-15',
    );
    expect(response.status).toBe(200);
    const body = (await response.json()) as ReturnType<
      ChungCuNguonQ11CongKhaiController['xemChungCuNgay']
    >;
    expect(body.phuChuThoVuongNguyetBieu).toMatchObject({
      soThangTrongNguyetBieu: 9,
      ghiChuNguon: {
        quyen: 28,
        han: 'WYG_027-2a',
        mauThuongBanHan: '己午',
        mauThuongBanViet: null,
      },
      saiKhacNguonMauThuong: 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC',
      duocKetLuanNgay: false,
    });
    expect(body.chiTietMucDaChon).toBeNull();
    expect(body.duocKetLuanNgay).toBe(false);
    expect(body.maKhoanQ10BiChanNguon).toContain('Q10:PHO_CHU_31');
  }, 40000);
});
