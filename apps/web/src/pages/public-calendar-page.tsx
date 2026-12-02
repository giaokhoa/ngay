import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';

import {
  DanhMucDungSuQ11Api,
  DanhMucSachApi,
  KiemKeCodeNguonQ10Q11Api,
  layDanhMucDungSuQ11,
  layKiemKeCodeNguonQ11,
  layDanhMucHiepKy,
} from '../api/book';
import { TraChungCuNguonQ11TheoNgay } from '../components/q11-day-source-explorer';
import { TraNguyenVanHanQ11 } from '../components/q11-han-source-explorer';
import { TraLoiDanSauDangQ10, TraNguyenVanHanQ10 } from '../components/q10-han-source-explorer';
import { TraBangTuongChuQ33 } from '../components/q33-source-explorer';
import { TraChungCuTheoViecTrongKhoang } from '../components/activity-source-range';
import {
  taoDuongDanLichTheoNgay,
  taoDuongDanTraNguonTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
  xacNhanNgayNguonTuDuongDan,
  xacNhanMuiGioTuDuongDan,
} from '../api/source-deep-links';
import { DuKienNgayLichApi, DuKienThangLichApi, layDuKienThang } from '../api/calendar';
import { DUONG_DAN } from '../routes';

const MUI_GIO = 'Asia/Ho_Chi_Minh';
const THU_TU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const;
const TEN_CAN: Record<string, string> = {
  GIAP: 'Giáp',
  AT: 'Ất',
  BINH: 'Bính',
  DINH: 'Đinh',
  MAU: 'Mậu',
  KY: 'Kỷ',
  CANH: 'Canh',
  TAN: 'Tân',
  NHAM: 'Nhâm',
  QUY: 'Quý',
};
const TEN_CHI: Record<string, string> = {
  TY: 'Tý',
  SUU: 'Sửu',
  DAN: 'Dần',
  MAO: 'Mão',
  THIN: 'Thìn',
  TI: 'Tỵ',
  NGO: 'Ngọ',
  MUI: 'Mùi',
  THAN: 'Thân',
  DAU: 'Dậu',
  TUAT: 'Tuất',
  HOI: 'Hợi',
};
const TEN_SINH_VUONG: Record<string, string> = {
  TRUONG_SINH: 'Trường sinh',
  MOC_DUC: 'Mộc dục',
  QUAN_DOI: 'Quan đới',
  LAM_QUAN: 'Lâm quan',
  DE_VUONG: 'Đế vượng',
  SUY: 'Suy',
  BENH: 'Bệnh',
  TU: 'Tử',
  MO: 'Mộ',
  TUYET: 'Tuyệt',
  THAI: 'Thai',
  DUONG: 'Dưỡng',
};

const TEN_TRUC: Record<string, string> = {
  KIEN: 'Kiến',
  TRU: 'Trừ',
  MAN: 'Mãn',
  BINH: 'Bình',
  DINH: 'Định',
  CHAP: 'Chấp',
  PHA: 'Phá',
  NGUY: 'Nguy',
  THANH: 'Thành',
  THU: 'Thu',
  KHAI: 'Khai',
  BE: 'Bế',
};
const TEN_TIET: Record<string, string> = {
  TIEU_HAN: 'Tiểu Hàn',
  DAI_HAN: 'Đại Hàn',
  LAP_XUAN: 'Lập Xuân',
  VU_THUY: 'Vũ Thủy',
  KINH_TRAP: 'Kinh Trập',
  XUAN_PHAN: 'Xuân Phân',
  THANH_MINH: 'Thanh Minh',
  COC_VU: 'Cốc Vũ',
  LAP_HA: 'Lập Hạ',
  TIEU_MAN: 'Tiểu Mãn',
  MANG_CHUNG: 'Mang Chủng',
  HA_CHI: 'Hạ Chí',
  TIEU_THU: 'Tiểu Thử',
  DAI_THU: 'Đại Thử',
  LAP_THU: 'Lập Thu',
  XU_THU: 'Xử Thử',
  BACH_LO: 'Bạch Lộ',
  THU_PHAN: 'Thu Phân',
  HAN_LO: 'Hàn Lộ',
  SUONG_GIANG: 'Sương Giáng',
  LAP_DONG: 'Lập Đông',
  TIEU_TUYET: 'Tiểu Tuyết',
  DAI_TUYET: 'Đại Tuyết',
  DONG_CHI: 'Đông Chí',
};

function homNayTaiMuiGio(muiGio: string): string {
  const phan = new Intl.DateTimeFormat('en-US', {
    timeZone: muiGio,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    calendar: 'gregory',
    numberingSystem: 'latn',
  }).formatToParts(new Date());
  const giaTri = (loai: string) => phan.find((p) => p.type === loai)?.value ?? '';
  return `${giaTri('year')}-${giaTri('month')}-${giaTri('day')}`;
}

function ngayHopLe(ngay: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) return false;
  const utc = new Date(`${ngay}T12:00:00Z`);
  return !Number.isNaN(utc.getTime()) && utc.toISOString().slice(0, 10) === ngay;
}

export function taoNgayTrongThang(nam: number, thang: number, ngay: number): string {
  return `${String(nam).padStart(4, '0')}-${String(thang).padStart(2, '0')}-${String(ngay).padStart(2, '0')}`;
}

export function thangKeTiep(
  nam: number,
  thang: number,
  huong: -1 | 1,
): { nam: number; thang: number } {
  if (thang === 1 && huong === -1) return { nam: nam - 1, thang: 12 };
  if (thang === 12 && huong === 1) return { nam: nam + 1, thang: 1 };
  return { nam, thang: thang + huong };
}

export function canChiVi(canChi: { can: string; chi: string }): string {
  return `${TEN_CAN[canChi.can] ?? canChi.can} ${TEN_CHI[canChi.chi] ?? canChi.chi}`;
}

function ngayVi(ngay: string): string {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${ngay}T12:00:00Z`));
}

function BoDieuHuong({ dangO }: { dangO: 'LICH' | 'CHON_NGAY' | 'TRA_CUU' }) {
  return (
    <header className="lk-nav">
      <Link className="lk-brand" to={DUONG_DAN.TRANG_CHU} aria-label="Ngày — xem lịch">
        <span className="lk-brand-mark" aria-hidden="true">
          日
        </span>
        <span>
          <strong>Ngày</strong>
          <small>Hiệp Kỷ Biện Phương Thư</small>
        </span>
      </Link>
      <nav aria-label="Điều hướng chính" className="lk-nav-links">
        <Link aria-current={dangO === 'LICH' ? 'page' : undefined} to={DUONG_DAN.LICH}>
          Xem lịch
        </Link>
        <Link aria-current={dangO === 'CHON_NGAY' ? 'page' : undefined} to={DUONG_DAN.CHON_NGAY}>
          Chọn ngày
        </Link>
        <Link aria-current={dangO === 'TRA_CUU' ? 'page' : undefined} to={DUONG_DAN.TRA_CUU}>
          Tra cứu
        </Link>
      </nav>
    </header>
  );
}

export function ChiTietNgay({ ngay }: { ngay: DuKienNgayLichApi }) {
  return (
    <section className="lk-detail" aria-labelledby="lk-ngay-title">
      <div className="lk-detail-title">
        <div>
          <p className="lk-eyebrow">DỮ KIỆN NGÀY • GIỜ THAM CHIẾU 12:00</p>
          <h2 id="lk-ngay-title">{ngayVi(ngay.ngayDanSu)}</h2>
          <p>
            Âm lịch: ngày {ngay.ngayAmTrongThang} trong tháng âm hiện tại · Trực{' '}
            {TEN_TRUC[ngay.trucTaiGiuaNgay] ?? ngay.trucTaiGiuaNgay}
          </p>
        </div>
        <div>
          <Link
            className="lk-soft-link"
            to={taoDuongDanTraNguonTheoNgay(ngay.ngayDanSu, undefined, ngay.muiGio)}
          >
            Đối chiếu nguồn Q11 cho đúng ngày này
          </Link>
          {' · '}
          <Link
            className="lk-soft-link"
            to={taoDuongDanTraNguonTheoViecTrongNgay(ngay.ngayDanSu, undefined, ngay.muiGio)}
          >
            Tra chứng cứ theo việc trong ngày này
          </Link>
        </div>
      </div>
      <div className="lk-facts">
        <div>
          <span>Can Chi ngày</span>
          <strong>{canChiVi(ngay.canChiNgay)}</strong>
        </div>
        <div>
          <span>Can Chi tháng tại 12:00</span>
          <strong>{canChiVi(ngay.canChiThangTaiGiuaNgay)}</strong>
        </div>
        <div>
          <span>Can Chi năm tại 12:00</span>
          <strong>{canChiVi(ngay.canChiNamTaiGiuaNgay)}</strong>
        </div>
        <div>
          <span>Ngũ hành sinh vượng (Can ngày tại Chi ngày)</span>
          <strong>
            {TEN_SINH_VUONG[ngay.sinhVuongCanNgayTaiChiNgay] ?? ngay.sinhVuongCanNgayTaiChiNgay}
          </strong>
        </div>
        <div>
          <span>Ngày âm / tháng</span>
          <strong>{ngay.ngayAmTrongThang}</strong>
        </div>
      </div>
      {ngay.tietKhiTrongNgay.length > 0 && (
        <p className="lk-term-note">
          <strong>Tiết khí trong ngày:</strong>{' '}
          {ngay.tietKhiTrongNgay.map((t) => TEN_TIET[t] ?? t).join(', ')}. Năm/tháng Can Chi ở trên
          được tính tại 12:00 địa phương.
        </p>
      )}
      <div className="lk-scope">
        <strong>Phần phô chú Nên / Kị chưa công bố</strong>
        <p>
          Các quy tắc Quyển 10–11 đang được đối chiếu và hợp nhất. Đây là thông tin lịch pháp, không
          phải đánh giá ngày tốt hay xấu. Ngũ hành sinh vượng là trạng thái tính từ Can–Chi theo Bản
          nguyên Quyển 1, không phải điểm số chọn ngày. Không có kết luận chưa kiểm chứng nào được
          suy ra từ Trực, Can Chi hoặc sinh vượng riêng lẻ.
        </p>
      </div>
    </section>
  );
}

/** Only data from the current calendar month AND the current fetch attempt
 * can leave loading state. A same-month retry must not keep showing a stale
 * error or a stale day card while the new request is in flight.
 */
export function dangTaiYeuCauLichThang(
  tai: Readonly<{ khoa: string; lanTaiLai: number }>,
  khoa: string,
  lanTaiLai: number,
): boolean {
  return tai.khoa !== khoa || tai.lanTaiLai !== lanTaiLai;
}

export function TrangLichCongKhai() {
  const { date: paramNgay } = useParams<{ date?: string }>();
  const navigate = useNavigate();
  const [thamSoNguon] = useSearchParams();
  const muiGio = thamSoNguon.has('muiGio')
    ? xacNhanMuiGioTuDuongDan(thamSoNguon.get('muiGio') ?? '')
    : MUI_GIO;
  const homNay = useMemo(() => homNayTaiMuiGio(muiGio ?? MUI_GIO), [muiGio]);
  const ngayDangChon = paramNgay && ngayHopLe(paramNgay) ? paramNgay : homNay;
  const nam = Number(ngayDangChon.slice(0, 4));
  const thang = Number(ngayDangChon.slice(5, 7));
  const khoa = `${nam}-${thang}-${muiGio ?? 'INVALID'}`;
  const [tai, setTai] = useState<{
    khoa: string;
    lanTaiLai: number;
    data?: DuKienThangLichApi;
    loi?: string;
  }>({ khoa: '', lanTaiLai: -1 });
  const [lanTaiLai, setLanTaiLai] = useState(0);

  useEffect(() => {
    if (!muiGio) return;
    const controller = new AbortController();
    layDuKienThang(nam, thang, muiGio, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setTai({ khoa, lanTaiLai, data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setTai({
            khoa,
            lanTaiLai,
            loi: error instanceof Error ? error.message : 'Không tải được lịch',
          });
        }
      });
    return () => controller.abort();
  }, [nam, thang, khoa, lanTaiLai, muiGio]);

  const dangTai = Boolean(muiGio) && dangTaiYeuCauLichThang(tai, khoa, lanTaiLai);
  const data = !dangTai ? tai.data : undefined;
  const loi = !muiGio ? 'Múi giờ IANA trên đường dẫn không hợp lệ' : !dangTai ? tai.loi : undefined;
  const ngayHienTai = data?.ngay.find((item) => item.ngayDanSu === ngayDangChon);
  const ngayDauThang = new Date(Date.UTC(nam, thang - 1, 1, 12));
  const oTrongDau = (ngayDauThang.getUTCDay() + 6) % 7;

  function chuyenThang(huong: -1 | 1) {
    const m = thangKeTiep(nam, thang, huong);
    if (m.nam < 1 || m.nam > 9999) return;
    navigate(taoDuongDanLichTheoNgay(taoNgayTrongThang(m.nam, m.thang, 1), muiGio ?? undefined));
  }

  return (
    <div className="lk-app">
      <BoDieuHuong dangO="LICH" />
      <main>
        <section className="lk-intro">
          <div>
            <p className="lk-eyebrow">LỊCH THƯ • MỘT TÁC PHẨM, 36 QUYỂN</p>
            <h1>
              Xem lịch <span>theo sách.</span>
            </h1>
            <p>
              Mở một ngày để xem Can Chi, tiết khí và Trực. Chọn ngày cho việc cụ thể là luồng riêng
              — không đánh đồng lịch pháp với ngày tốt/xấu.
            </p>
          </div>
          <div className="lk-intro-actions">
            <button
              onClick={() => navigate(taoDuongDanLichTheoNgay(homNay, muiGio ?? undefined))}
              type="button"
            >
              Hôm nay
            </button>
            <Link to={DUONG_DAN.CHON_NGAY}>Tìm ngày theo việc</Link>
          </div>
        </section>

        <section className="lk-calendar" aria-labelledby="lk-thang-title">
          <div className="lk-calendar-head">
            <div>
              <p className="lk-eyebrow">LỊCH DƯƠNG · MÚI GIỜ {muiGio ?? 'KHÔNG HỢP LỆ'}</p>
              <h2 id="lk-thang-title">
                Tháng {thang} <span>/ {nam}</span>
              </h2>
            </div>
            <div className="lk-calendar-buttons">
              <button type="button" aria-label="Tháng trước" onClick={() => chuyenThang(-1)}>
                ‹
              </button>
              <button type="button" aria-label="Tháng sau" onClick={() => chuyenThang(1)}>
                ›
              </button>
            </div>
          </div>
          {loi ? (
            <div className="lk-notice" role="alert">
              <p>Không tải được dữ kiện lịch: {loi}</p>
              <button type="button" onClick={() => setLanTaiLai((c) => c + 1)}>
                Thử lại
              </button>
            </div>
          ) : dangTai ? (
            <div className="lk-loading" role="status">
              Đang tải lịch tháng {thang}/{nam}…
            </div>
          ) : (
            <>
              <div className="lk-weekdays" aria-hidden="true">
                {THU_TU.map((thu) => (
                  <span key={thu}>{thu}</span>
                ))}
              </div>
              <div className="lk-day-grid" aria-label={`Lịch tháng ${thang} năm ${nam}`}>
                {Array.from({ length: oTrongDau }, (_, i) => (
                  <span key={`empty-${i}`} className="lk-day-empty" aria-hidden="true" />
                ))}
                {data?.ngay.map((ngay) => {
                  const duocChon = ngay.ngayDanSu === ngayDangChon;
                  const homNayLa = ngay.ngayDanSu === homNay;
                  const coTiet = ngay.tietKhiTrongNgay.length > 0;
                  return (
                    <button
                      key={ngay.ngayDanSu}
                      type="button"
                      className={`lk-day${duocChon ? ' lk-day-selected' : ''}${homNayLa ? ' lk-day-today' : ''}`}
                      aria-pressed={duocChon}
                      aria-label={`${ngayVi(ngay.ngayDanSu)}, ngày âm ${ngay.ngayAmTrongThang}${coTiet ? ', ' + ngay.tietKhiTrongNgay.map((t) => TEN_TIET[t] ?? t).join(', ') : ''}`}
                      onClick={() =>
                        navigate(taoDuongDanLichTheoNgay(ngay.ngayDanSu, muiGio ?? undefined))
                      }
                    >
                      <span className="lk-day-num">{Number(ngay.ngayDanSu.slice(-2))}</span>
                      <span className="lk-day-lunar">Âm {ngay.ngayAmTrongThang}</span>
                      {coTiet && (
                        <span className="lk-day-term">
                          {ngay.tietKhiTrongNgay.map((t) => TEN_TIET[t] ?? t).join(', ')}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </section>
        {ngayHienTai && <ChiTietNgay ngay={ngayHienTai} />}
        <p className="lk-source-footer">
          Nguồn nghiên cứu: <em>Hiệp Kỷ Biện Phương Thư</em>, bản Việt hai tập đối chiếu Hán WYG.
          Công cụ lịch pháp đang được kiểm chứng theo từng quyển, chưa đủ điều kiện công bố Nên/Kị
          toàn thư.
        </p>
      </main>
    </div>
  );
}

const NHOM_SACH = [
  ['Bản nguyên', 'Quyển 1–2', 'Căn bản Can Chi, không gian và học thuyết'],
  ['Nghĩa lệ', 'Quyển 3–8', 'Danh nghĩa và phép xét các thần sát'],
  ['Lập thành', 'Quyển 9', 'Bảng tra năm, tháng, ngày và giờ'],
  ['Nghi kị', 'Quyển 10', 'Điều kiện, nặng nhẹ, ngoại lệ và phô chú'],
  ['Dụng sự', 'Quyển 11', 'Những việc cần làm và Nên/Kị ban đầu'],
  ['Công quy', 'Quyển 12–13', 'Quy tắc và dữ kiện lịch dùng chung'],
  ['Niên biểu', 'Quyển 14–19', 'Tra các yếu tố của năm'],
  ['Nguyệt biểu', 'Quyển 20–31', 'Bảng và điều kiện tháng'],
  ['Nhật biểu', 'Quyển 32', 'Phép tra ngày và giờ'],
  ['Lợi dụng', 'Quyển 33–34', 'Tuyển trạch, tương chủ, Long–Sơn–Hướng'],
  ['Phụ lục', 'Quyển 35', 'Tài liệu bổ trợ, cần xét phạm vi áp dụng'],
  ['Biện ngụy', 'Quyển 36', 'Đối chiếu và bác bỏ những cách luận sai'],
] as const;

export function TrangTraCuu() {
  const [thamSoNguon] = useSearchParams();
  const [danhMuc, setDanhMuc] = useState<DanhMucSachApi | null>(null);
  const [mucQ11, setMucQ11] = useState<DanhMucDungSuQ11Api | null>(null);
  const [kiemKeCode, setKiemKeCode] = useState<KiemKeCodeNguonQ10Q11Api | null>(null);
  const [loiKiemKeCode, setLoiKiemKeCode] = useState<string | null>(null);
  const [loiQ11, setLoiQ11] = useState<string | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [lanTaiLai, setLanTaiLai] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    layDanhMucDungSuQ11(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setMucQ11(data);
          setLoiQ11(null);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setLoiQ11(err instanceof Error ? err.message : 'Không tải được mục lục Q11');
        }
      });
    layKiemKeCodeNguonQ11(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setKiemKeCode(data);
          setLoiKiemKeCode(null);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setKiemKeCode(null);
          setLoiKiemKeCode(
            err instanceof Error ? err.message : 'Không tải được kiểm kê quy tắc code',
          );
        }
      });
    layDanhMucHiepKy(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setDanhMuc(data);
          setLoi(null);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setLoi(err instanceof Error ? err.message : 'Không tải được danh mục nguồn');
        }
      });
    return () => controller.abort();
  }, [lanTaiLai]);

  const ngayNguonDuongDan = xacNhanNgayNguonTuDuongDan(thamSoNguon.get('ngayDanSu') ?? '') ?? '';
  const muiGioNguonDuongDan = thamSoNguon.has('muiGio')
    ? (xacNhanMuiGioTuDuongDan(thamSoNguon.get('muiGio') ?? '') ?? '')
    : 'Asia/Ho_Chi_Minh';
  const mucNguonDuongDan = thamSoNguon.get('maMucNguon') ?? '';
  const mucNguonHopLe =
    mucQ11?.muc.find((row) => row.maMucNguon === mucNguonDuongDan)?.maMucNguon ?? '';

  return (
    <div className="lk-app">
      <BoDieuHuong dangO="TRA_CUU" />
      <main>
        <section className="lk-intro">
          <div>
            <p className="lk-eyebrow">TRA CỨU NGUYÊN THƯ</p>
            <h1>
              36 quyển. <span>Một hệ thống.</span>
            </h1>
            <p>
              Danh mục theo chức năng tri thức trong sách, không phải 36 công cụ độc lập. Trạng thái
              nguồn và oracle còn được kiểm chứng theo từng mục.
            </p>
          </div>
        </section>
        {danhMuc && (
          <p className="lk-coverage-summary">
            Theo registry nguồn: {danhMuc.soQuyenOracleMotPhan} quyển có oracle một phần,{' '}
            {danhMuc.soQuyenChuaImplement} quyển chưa triển khai;{' '}
            <strong>
              {danhMuc.soQuyenOracleDayDu === 0
                ? 'chưa quyển nào được kiểm chứng đầy đủ'
                : `${danhMuc.soQuyenOracleDayDu} quyển đã có oracle đầy đủ`}
            </strong>
            .
          </p>
        )}
        {loi && (
          <div className="lk-notice" role="alert">
            <p>Không tải được tình trạng nguồn: {loi}. Danh mục nhóm sách bên dưới vẫn tra được.</p>
            <button type="button" onClick={() => setLanTaiLai((n) => n + 1)}>
              Thử tải lại
            </button>
          </div>
        )}
        <div className="lk-source-list">
          {NHOM_SACH.map(([ten, quyen, moTa], i) => {
            const nhom = danhMuc?.nhom[i];
            const quyenTrongNhom =
              danhMuc?.quyen.filter((entry) => entry.nhomMa === nhom?.ma) ?? [];
            return (
              <article key={quyen} className="lk-source-group">
                <span>{quyen}</span>
                <h2>{ten}</h2>
                <p>{moTa}</p>
                {nhom?.ma === 'NGHI_KI' && (
                  <>
                    <details className="lk-q11-index">
                      <summary>Đọc 31 khoản Phô chú nguyên thư Quyển 10</summary>
                      <TraNguyenVanHanQ10 />
                    </details>
                    <details className="lk-q11-index">
                      <summary>Đọc sáu đẳng cát–hung và Chuyên Kị nguyên bản Hán</summary>
                      <TraLoiDanSauDangQ10 />
                    </details>
                  </>
                )}
                {nhom?.ma === 'DUNG_SU' && (
                  <details
                    className="lk-q11-index"
                    open={Boolean(mucNguonHopLe || ngayNguonDuongDan)}
                  >
                    <summary>Tra 73 mục nội dung Q11</summary>
                    <p>
                      Đây là mục lục sách, không phải 73 công cụ độc lập hoặc 73 kết luận chọn ngày.
                    </p>
                    {mucQ11 ? (
                      <>
                        <p>
                          {mucQ11.soMucCoVertical} mục có nghiệp vụ hiện tại (mức kiểm chứng còn
                          giới hạn); {mucQ11.soMucChuaCoVertical} mục chưa triển khai.
                        </p>
                        {kiemKeCode ? (
                          <p className="lk-coverage-summary">
                            <strong>Kiểm kê phần mềm (không phải độ phủ toàn sách):</strong>{' '}
                            {kiemKeCode.soRuleCoPhepDocTrongCode} /{' '}
                            {kiemKeCode.soRuleQ11GocDaKhoaTrongCode} quy tắc Q11 đã được mã hóa có
                            phương pháp đọc chứng cứ; {kiemKeCode.soRuleChuaPhepDocTrongCode} quy
                            tắc mã hóa còn thiếu phương pháp. Q10 có {kiemKeCode.q10.soKhoanGoc}{' '}
                            khoản, {kiemKeCode.q10.soKhoanDaCoOracleDayDu} khoản đã có oracle đầy
                            đủ.
                            {kiemKeCode.q10.maKhoanBiChanNguon.length > 0 &&
                              ' Có khoản bị chặn nguồn.'}{' '}
                            Chưa có căn cứ coi các đề mục này đã được luận chọn ngày đầy đủ.
                          </p>
                        ) : (
                          <p>
                            {loiKiemKeCode ??
                              'Đang tải kiểm kê quy tắc đã mã hóa; không phải kết luận theo ngày…'}
                          </p>
                        )}
                        <TraNguyenVanHanQ11
                          key={mucNguonHopLe}
                          muc={mucQ11.muc}
                          maMucMacDinh={mucNguonHopLe}
                        />
                        <TraChungCuNguonQ11TheoNgay
                          key={ngayNguonDuongDan + ':' + mucNguonHopLe + ':' + muiGioNguonDuongDan}
                          muc={mucQ11.muc}
                          ngayMacDinh={ngayNguonDuongDan}
                          maMucMacDinh={mucNguonHopLe}
                          muiGioMacDinh={muiGioNguonDuongDan}
                        />
                        <ol>
                          {mucQ11.muc.map((muc, i) => (
                            <li key={muc.maMucNguon}>
                              <span>{muc.tieuDeHan}</span>
                              <small>
                                WYG_011-{muc.trangHanMoDau} ·{' '}
                                {muc.coVerticalHienTai
                                  ? 'Đã có nghiệp vụ một phần'
                                  : 'Chưa có nghiệp vụ'}
                              </small>
                              {kiemKeCode?.muc[i]?.maMucNguon === muc.maMucNguon && (
                                <small>
                                  Trong code: {kiemKeCode.muc[i]!.soRuleCoPhepDocTrongCode} quy tắc
                                  có phương pháp đọc /{' '}
                                  {kiemKeCode.muc[i]!.soRuleCoNguonQ11DaKhoaTrongCode} quy tắc có
                                  nguồn Q11 đã gắn;{' '}
                                  {kiemKeCode.muc[i]!.coCrosswalk
                                    ? 'chưa chứng nhận đủ mệnh đề nguyên thư'
                                    : 'chưa có crosswalk quy tắc'}
                                  .
                                </small>
                              )}
                            </li>
                          ))}
                        </ol>
                      </>
                    ) : (
                      <p>{loiQ11 ?? 'Đang tải mục lục Q11 từ nguồn đã pin…'}</p>
                    )}
                  </details>
                )}
                {quyenTrongNhom.length > 0 ? (
                  <ul className="lk-volume-list">
                    {quyenTrongNhom.map((item) => (
                      <li key={item.quyen}>
                        <details>
                          <summary>
                            <strong>Q{String(item.quyen).padStart(2, '0')}</strong>
                            <span>
                              {item.trangThaiKiemChung === 'ORACLE_MOT_PHAN'
                                ? 'Kiểm chứng một phần'
                                : item.trangThaiKiemChung === 'ORACLE_DAY_DU'
                                  ? 'Đã có oracle đầy đủ'
                                  : 'Chưa triển khai'}
                            </span>
                          </summary>
                          <p>
                            Hán: {item.tenPhanHan} · Bản Việt Tập {item.tapViet}
                          </p>
                          {item.nguonHan === 'WIKISOURCE_WYG_FALLBACK' && (
                            <p>
                              Hán Q14 dùng nguồn dự phòng Wikisource đã pin, không phải file Kanripo
                              Q14.
                            </p>
                          )}
                          {item.phamViOracle && <p>Phạm vi đã ghi nhận: {item.phamViOracle}</p>}
                          {item.quyen === 33 && <TraBangTuongChuQ33 />}
                        </details>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="lk-volume-loading">
                    {loi
                      ? 'Chưa có dữ liệu kiểm chứng trực tuyến'
                      : 'Đang tải trạng thái từng quyển…'}
                  </p>
                )}
              </article>
            );
          })}
        </div>
        <section className="lk-source-foot-card">
          <h2>Đối chiếu Việt – Hán</h2>
          <p>
            Phần tra cứu quy tắc chi tiết đang phát triển. Có thể xem các tài liệu đã kiểm tra về bố
            cục 36 quyển, nguyên tắc luận và các khác biệt bản Việt–Hán.
          </p>
          <div className="lk-source-links">
            <a
              href="https://github.com/giaokhoa/ngay/blob/main/docs/source-to-system-matrix.md"
              target="_blank"
              rel="noreferrer"
            >
              Ma trận 36 quyển
            </a>
            <a
              href="https://github.com/giaokhoa/ngay/blob/main/docs/research/t1-tong-luan-system-design.md"
              target="_blank"
              rel="noreferrer"
            >
              Tổng luận Tập I
            </a>
            <a
              href="https://github.com/giaokhoa/ngay/blob/main/docs/research/d1-q10-pho-chu-clause-matrix.md"
              target="_blank"
              rel="noreferrer"
            >
              Điều lệ Phô chú
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export function TrangChonNgayChuyenTiep() {
  return (
    <>
      <div className="lk-app">
        <BoDieuHuong dangO="CHON_NGAY" />
        <div className="lk-notice lk-transition-note" role="note">
          Chỉ tra chứng cứ theo từng việc từ Q11. Chưa có đủ oracle Q10 để xếp hạng, chọn ngày hoặc
          công bố Nên/Kị theo toàn bộ sách. Không cần ngày sinh để tra cứu.
        </div>
        <TraChungCuTheoViecTrongKhoang />
      </div>
    </>
  );
}
