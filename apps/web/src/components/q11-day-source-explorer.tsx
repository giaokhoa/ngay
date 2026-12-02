import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';

import { layChungCuNguonQ11TheoNgay } from '../api/book';
import type { VetKyKhongHoaGiaiQ10Api } from '../api/q10-scoped-nonwaivable-ji';
import type { BinhHoiQ10Api } from '../api/q10-ping-hai-month';
import {
  kiemTraKyChuyenBietBoSungQ10TheoViec,
  type VetChuyenKyKhacQ10Api,
} from '../api/q10-other-nonwaivable-ji';
import {
  kiemTraPhepCanSauDangGiaDinhQ10TheoViec,
  type PhepCanSauDangGiaDinhQ10Api,
} from '../api/q10-six-grade-conditional';
import {
  kiemTraLoaiTruSauDangQ10TheoViec,
  type LoaiTruSauDangTheoViecQ10Api,
} from '../api/q10-six-grade-exclusion';
import { kiemTraKhongChuNenQ10TheoViec, type VetKhongChuNenQ10Api } from '../api/source-range';
import {
  taoDuongDanLichTheoNgay,
  taoDuongDanTraNguonTheoViecTrongNgay,
  xacNhanMucNguonTuDuongDan,
  xacNhanNgayNguonTuDuongDan,
  xacNhanMuiGioTuDuongDan,
} from '../api/source-deep-links';
import { CongYeuCauTraNguon } from '../api/source-reader-request-gate';
import { kiemTraQ5PC31NguonNgay, type ChungCuQ5PC31NguonNgayApi } from '../api/q10-pc31-q5-source';
import type {
  ChungCuNgayQ11Api,
  MenhDeCoPhamViQ11Api,
  QuanHeNguonPhamViQ10Q11Api,
  QuanHeCanChiNguonPC09PC11Api,
  ChungNhanTronMenhDeNguonQ11Api,
  CauGhepNguonQ11Api,
  KhoangTietNguonQ11Api,
  PhuDinhNghiMuaVuQ11Api,
  GioiHanBatTuongQ4Api,
  RanhMauThuongQ5Api,
  ThuTuMauThuongQ10Api,
  PhuChuThoVuongNguyetBieuApi,
} from '../api/book';

/** Extra original Q10 specialised Ji not waived by Đức/Hợp/Xá/Nguyện. */
export function ChungCuKyKhongHoaGiaiBoSungQ10TheoViec({
  chungCu,
  maMucNguon,
}: {
  chungCu: readonly VetChuyenKyKhacQ10Api[] | undefined;
  maMucNguon: string;
}) {
  if (chungCu === undefined) return null;
  if (!kiemTraKyChuyenBietBoSungQ10TheoViec(chungCu, maMucNguon))
    return <p role="alert">Chứng thư Quyển 10 sai phạm vi Chuyên Kị gốc.</p>;
  const matched = chungCu.filter((x) => x.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN');
  if (!matched.length) return null;
  return (
    <section
      className="lk-whole-source-q11"
      aria-label="Kị chuyên biệt khác trong Quyển 10 theo việc"
    >
      <strong>Q10 — Chuyên Kị gốc không tự hóa giải chỉ vì gặp Đức/Hợp</strong>
      <p>Đối chiếu trực tiếp Việt Tập I tr.821–822; Hán WYG_010-62a–63a và đúng mục Q11.</p>
      <ul>
        {matched.map((row) => (
          <li key={row.maMucNguonQ11 + ':' + row.nhanToKy}>
            <span lang="zh-Hant">{row.nhanToKy}</span>
            {row.viecConHan ? (
              <>
                {' '}
                — chỉ việc <span lang="zh-Hant">{row.viecConHan}</span> (vá tường), không phải lấp
                hầm hố
              </>
            ) : (
              ' — phạm vi công việc nguồn đang tra'
            )}
            {' · ' + row.folioHanQ10 + ' · điều kiện Kị nguồn khớp.'}
          </li>
        ))}
      </ul>
      <p>
        Chứng thư từng nhân tố không thay thế phép cân toàn ngày Q10, không cho phép chọn hay loại
        ngày.
      </p>
    </section>
  );
}

/** Execute the ORIGINAL Q10 6×2 operator with ORIGINAL Q11 matched clauses.
 * A hypothetical source branch is never the actual grade or an auspicious date.
 */
export function ChungCuPhepCanSauDangQ10TheoViec({
  chungCu,
}: {
  chungCu: PhepCanSauDangGiaDinhQ10Api | undefined;
}) {
  if (!chungCu) return null;
  if (
    !kiemTraPhepCanSauDangGiaDinhQ10TheoViec(
      chungCu,
      chungCu.ngayDanSu,
      chungCu.muiGio,
      chungCu.maMucNguonQ11,
    )
  )
    return <p role="alert">Phép cân sáu bậc Q10 thiếu chứng thư nguồn hoặc giả quyền phô chú.</p>;

  const name: Record<string, string> = {
    THUONG_GI_THANG_HUNG: 'Thượng: cát thắng hung',
    THUONG_THU_GI_DU_SUC_CHONG_HUNG: 'Thượng thứ: cát đủ chống hung',
    TRUNG_GI_KHONG_DU_SUC_CHONG_HUNG: 'Trung: cát chưa chống hung',
    TRUNG_THU_HUNG_THANG_GI: 'Trung thứ: hung thắng cát',
    HA_HUNG_LAI_GAP_HUNG: 'Hạ: hung lại gặp hung',
    HA_NHAT_HUNG_CHONG_DAI_HUNG: 'Tối hạ: hung chồng đại hung',
  };
  const operation: Record<string, string> = {
    THEO_NEN_BO_KY: 'Theo Nên, không theo Kị',
    THEO_CA_NEN_VA_KY: 'Theo cả Nên và Kị',
    THEO_KY_BO_NEN: 'Theo Kị, không theo Nên',
    MOI_VIEC_DEU_KY: 'Mọi việc đều Kị (nếu đúng cấp giả định)',
    KHONG_CO_MENH_DE_KHONG_DUC: 'Sách không nêu nhánh không gặp Đức',
  };
  const blocked = chungCu.cacNhanhGiaDinh.length === 0;
  return (
    <section className="lk-whole-source-q11" aria-label="Q10 sáu bậc nguồn theo ngày và việc">
      <strong>Q10 — phép cân sáu bậc đối chiếu đúng ngày và việc</strong>
      <p>
        Việt Tập I in tr.793–794; Hán WYG_010-33b–34a. Mệnh đề Q11 Nên gốc khớp:{' '}
        {chungCu.soMenhDeNenNguonKhop}; Kị gốc khớp: {chungCu.soMenhDeKyNguonKhop}; chưa xác minh:{' '}
        {chungCu.soMenhDeChuaDinhNguon}.
      </p>
      {chungCu.thuNhatChuDaoTheoViec.trangThai !== 'KHONG_PHAI_NGAY_THU' && (
        <p>
          <strong>
            Q10 Thu nhật (收日), tháng tiết {chungCu.thuNhatChuDaoTheoViec.chiThangTheoTiet}:
          </strong>{' '}
          {chungCu.thuNhatChuDaoTheoViec.nhanToChuDao ? (
            <>
              Theo nhân tố chủ đạo nguồn{' '}
              <span lang="zh-Hant">{chungCu.thuNhatChuDaoTheoViec.nhanToChuDao}</span>;{' '}
              {chungCu.thuNhatChuDaoTheoViec.ketQuaNhanToTheoViec === 'NHAN_TO_Q11_KHOP_KY_GOC'
                ? 'mệnh đề Kị Q11 của đúng việc đã khớp'
                : chungCu.thuNhatChuDaoTheoViec.ketQuaNhanToTheoViec ===
                    'NGUYEN_MUC_Q11_KHONG_CO_NHAN_TO_KY_NAY'
                  ? 'mục Q11 này không có Kị nguồn với nhân tố đó'
                  : 'chưa chứng minh có Kị nguồn áp dụng cho đúng việc'}
              .
            </>
          ) : chungCu.thuNhatChuDaoTheoViec.trangThai === 'THU_THIN_MUI_CAN_DUC_NGOAI_LE' ? (
            'Nguồn quy định ngoại lệ theo Đức; chưa chứng minh Đức áp dụng trên ngày này.'
          ) : (
            'Ngày giao tiết, chưa thể xác định phép theo tháng cho cả ngày.'
          )}{' '}
          {chungCu.thuNhatChuDaoTheoViec.ducNguonQ5 && (
            <>
              {' '}
              Đức Q5{' '}
              <span lang="zh-Hant">{chungCu.thuNhatChuDaoTheoViec.ducNguonQ5.chuHanQ11}</span> (Việt
              tr.{chungCu.thuNhatChuDaoTheoViec.ducNguonQ5.trangVietQ5}):{' '}
              {chungCu.thuNhatChuDaoTheoViec.ducNguonQ5.ketQuaMenhDeQ5 === 'KHOP_DIEU_KIEN'
                ? 'đã khớp ngày này. Q10 áp dụng nguyên tắc: việc thuộc Kị không cùng chú Nên, và việc thuộc Nên không cùng chú Kị'
                : chungCu.thuNhatChuDaoTheoViec.ducNguonQ5.ketQuaMenhDeQ5 === 'KHONG_KHOP_DIEU_KIEN'
                  ? 'không khớp ngày này; giữ phép thông thường chưa khóa'
                  : 'chưa xác minh trọn ngày'}
              . Chưa xác định công việc cuối cùng thuộc phía Nên hay Kị.
            </>
          )}{' '}
          Việt Tập I tr.794–796; Hán WYG_010-34b–36a. Đây chỉ là chọn nhân tố phải xét trước, không
          phải kết luận Nên/Kị toàn ngày.
        </p>
      )}
      {chungCu.manNhatChuDaoTheoViec.trangThai !== 'KHONG_PHAI_NGAY_MAN' && (
        <p>
          <strong>
            Q10 Mãn nhật (滿日), tháng tiết {chungCu.manNhatChuDaoTheoViec.chiThangTheoTiet}:
          </strong>{' '}
          {chungCu.manNhatChuDaoTheoViec.nhanToCanXet ? (
            <>
              Nhân tố nguồn cần xét{' '}
              <span lang="zh-Hant">{chungCu.manNhatChuDaoTheoViec.nhanToCanXet}</span>.
              {chungCu.manNhatChuDaoTheoViec.ketQuaNguonTheoViec === 'KHOP_KY_Q11'
                ? ' Lá Kị nguyên thư Q11 khớp đúng việc.'
                : chungCu.manNhatChuDaoTheoViec.ketQuaNguonTheoViec ===
                    'Q11_KHONG_CO_NHAN_TO_KY_NAY'
                  ? ' Mục Q11 không chứa lá Kị gốc với nhân tố này.'
                  : ' Chưa có căn cứ quyết định Nên/Kị từ nhân tố này.'}
            </>
          ) : (
            'Ngày giao tiết: chưa đủ căn cứ dùng một tháng cho trọn ngày.'
          )}
          {chungCu.manNhatChuDaoTheoViec.kyTeTuThienCauGapDucVanKy && (
            <>
              {' '}
              <strong>
                Thiên Cẩu <span lang="zh-Hant">天狗</span> — riêng cúng tế (Q11 §1) vẫn Kị dù gặp
                Đức.
              </strong>{' '}
              Không thể dùng phép cân chung để xóa Chuyên Kị cúng tế.
            </>
          )}{' '}
          Việt Tập I tr.796–797, Hán WYG_010-36b–37a. Không phải phán quyết toàn ngày.
        </p>
      )}
      {chungCu.beNhatChuDaoTheoViec.trangThai !== 'KHONG_PHAI_NGAY_BE' && (
        <p>
          <strong>
            Q10 Bế nhật (閉日), tháng tiết {chungCu.beNhatChuDaoTheoViec.chiThangTheoTiet}:
          </strong>{' '}
          {chungCu.beNhatChuDaoTheoViec.nhanToCanXet ? (
            <>
              Nhân tố gốc cần xét{' '}
              <span lang="zh-Hant">{chungCu.beNhatChuDaoTheoViec.nhanToCanXet}</span>.
              {chungCu.beNhatChuDaoTheoViec.ketQuaNguonTheoViec === 'KHOP_KY_Q11'
                ? ' Lá Kị Q11 khớp đúng công việc.'
                : chungCu.beNhatChuDaoTheoViec.ketQuaNguonTheoViec === 'Q11_KHONG_CO_NHAN_TO_KY_NAY'
                  ? ' Công việc này không có lá Kị gốc với nhân tố đó.'
                  : ' Ngoại lệ Đức hoặc việc cụ thể chưa đủ nguồn để kết luận.'}
            </>
          ) : (
            'Ngày giao tiết: chưa đủ căn cứ xét cả ngày theo một tháng.'
          )}
          {chungCu.beNhatChuDaoTheoViec.kyHuyetChiChuyenKham && (
            <>
              {' '}
              <strong>
                Huyết Chi <span lang="zh-Hant">血支</span> là Chuyên Kị châm cứu (Q11 §38), không
                được xóa bằng cân sáu bậc.
              </strong>{' '}
              Đây không phải Kị mọi công việc hoặc mọi ngày.
            </>
          )}{' '}
          Việt Tập I tr.797–798; Hán WYG_010-37a–38a.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.duocBoRiengKyTuKhiQ11 && (
        <p>
          <strong>Q10 Tử Khí:</strong> bốn Đức Q5 đã chứng minh được phép bỏ riêng lá Kị gốc{' '}
          <span lang="zh-Hant"> 死氣 </span> của đúng việc này theo Hán WYG_010-55b và Việt Tập I
          tr.814. Đức khớp:
          <span lang="zh-Hant">
            {' ' +
              chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.ducQ5
                .filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN')
                .map((x) => x.chuHanQ11)
                .join(', ')}
          </span>
          . Thiên Xá/Thiên Nguyện không thay thế bốn Đức. Không xóa các lá Kị Q11 khác hoặc kết luận
          ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.phepDieuChinh ===
        'GIU_KY_NGUYET_YEM_DU_CO_DUC' && (
        <p>
          <strong>Q10 Tử Khí:</strong> tháng Thìn/Tuất đã gặp
          <span lang="zh-Hant"> 月厭 </span>; theo WYG_010-55b, dù gặp bốn Đức vẫn giữ Kị{' '}
          <span lang="zh-Hant">死氣</span>.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Tử Khí:</strong> vẫn giữ Kị <span lang="zh-Hant">死氣</span>
          cho việc quân sự hoặc chữa bệnh, dù có Đức.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.duocBoRiengKyTuKhiQ11 && (
        <p>
          <strong>Q10 Tử Khí:</strong> bốn Đức Q5 đã chứng minh được phép bỏ riêng lá Kị gốc{' '}
          <span lang="zh-Hant">死氣</span> của đúng việc này theo Hán WYG_010-55b và Việt Tập I
          tr.814. Đức khớp:
          <span lang="zh-Hant">
            {' ' +
              chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.ducQ5
                .filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN')
                .map((x) => x.chuHanQ11)
                .join(', ')}
          </span>
          . Thiên Xá/Thiên Nguyện không thay thế bốn Đức. Không xóa các lá Kị Q11 khác hoặc kết luận
          ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.phepDieuChinh ===
        'GIU_KY_NGUYET_YEM_DU_CO_DUC' && (
        <p>
          <strong>Q10 Tử Khí:</strong> tháng Thìn/Tuất đã gặp
          <span lang="zh-Hant"> 月厭 </span>; theo WYG_010-55b, dù gặp bốn Đức vẫn giữ Kị{' '}
          <span lang="zh-Hant">死氣</span>.
        </p>
      )}
      {chungCu.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Tử Khí:</strong> vẫn giữ Kị <span lang="zh-Hant">死氣</span>
          cho việc quân sự hoặc chữa bệnh, dù có Đức.
        </p>
      )}
      {chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaKyGocQ11 === 'DONG_YEU_TO_KY_KHOP' &&
        chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.ketQuaNguonNgayPC29 === 'KHOP_DIEU_KIEN' && (
          <p>
            <strong>Q10 Phô chú khoản 29:</strong> dù có Quan Nhật/Lục Hợp/Đức, ngày gặp{' '}
            <span lang="zh-Hant">
              {chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.baNgoaiLeTuBaiQ5Q4.join(', ')}
            </span>
            , nên vẫn phải luận Tử/Bại theo Hán WYG_010-76b;
            <strong> không được bỏ Kị </strong>
            <span lang="zh-Hant">{chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.chuHanKyNguon}</span>.
            Không kết luận ngày tốt.
          </p>
        )}
      {chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.duocBoRiengKyDaiThoiHamTriQ11 && (
        <p>
          <strong>Q10 Đại Thời / Hàm Trì:</strong> nguồn Hán WYG_010-52b–53b và Việt Tập I in
          tr.811–812 cho bỏ riêng Kị
          <span lang="zh-Hant">
            {' ' + chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.chuHanKyNguon}
          </span>{' '}
          theo đúng ngày và việc này. Trực Trừ ở tháng Dần/Thân/Tị/Hợi cần Quan Nhật Q5; Trực Chấp ở
          tháng Thìn/Tuất cần Lục Hợp Q4; Chấp tháng Sửu/Mùi cần Lục Hại và một trong hai Đức. Các
          Kị khác vẫn còn, đặc biệt việc đánh cá có thể Kị riêng Thiên Xá/Thiên Đức. Chưa được kết
          luận ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeDaiThoiHamTriQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU' && (
        <p>
          <strong>Q10 Đại Thời:</strong> điều kiện nguồn ngày khớp, nhưng Kị{' '}
          <span lang="zh-Hant">大時</span> vẫn giữ ở việc quân sự.
        </p>
      )}
      {chungCu.ngoaiLeYemDoiChieuDieuQ10TheoViec.duocBoRiengKyYemDoiChieuDieuQ11 && (
        <p>
          <strong>Q10 Yếm Đối / Chiêu Dao:</strong> Quyển 10 WYG_010-51b–52a cho phép bỏ riêng lá Kị
          gốc <span lang="zh-Hant">{chungCu.ngoaiLeYemDoiChieuDieuQ10TheoViec.chuHanKyNguon}</span>{' '}
          của đúng việc này khi gặp Đức hoặc Thiên Xá. Chứng thư Q5 khớp:{' '}
          <span lang="zh-Hant">
            {chungCu.ngoaiLeYemDoiChieuDieuQ10TheoViec.ducNguonQ5
              .filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN')
              .map((x) => x.chuHanQ11)
              .join(', ')}
          </span>
          . Thiên Nguyện không được thay Đức/Xá; tháng Tý/Ngọ gặp Nguyệt Phá càng Kị. Không xóa các
          lá Kị Q11 khác hoặc chọn ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeYemDoiChieuDieuQ10TheoViec.phepDieuChinh === 'GIU_KY_DO_NGUYET_PHA' && (
        <p>
          <strong>Q10 Yếm Đối / Chiêu Dao:</strong> gặp Nguyệt Phá, theo nguyên thư vẫn giữ lá Kị{' '}
          <span lang="zh-Hant">{chungCu.ngoaiLeYemDoiChieuDieuQ10TheoViec.chuHanKyNguon}</span>,
          không được hóa giải bằng Đức/Xá.
        </p>
      )}
      {chungCu.ngoaiLeNguyetHaiHaiDucQ10TheoViec.duocBoRiengKyNguyetHaiQ11 && (
        <p>
          <strong>Q10 Nguyệt Hại:</strong> đúng tháng Mão/Dậu Trực Trừ có Thủ Nhật nguyên nguồn Q5,
          hoặc tháng Sửu/Mùi Trực Chấp có Đại Thời Q11, và gặp một trong hai Đức
          <span lang="zh-Hant"> 天徳 / 月徳</span>. Quyển 10 WYG_010-45b–46a (Việt Tập I in tr.805)
          cho bỏ riêng lá Kị <span lang="zh-Hant">月害</span> của đúng việc này. Hai Đức đã khớp
          nguồn:{' '}
          <span lang="zh-Hant">
            {[
              chungCu.ngoaiLeNguyetHaiHaiDucQ10TheoViec.thienDucQ5 === 'KHOP_DIEU_KIEN'
                ? '天徳'
                : null,
              chungCu.ngoaiLeNguyetHaiHaiDucQ10TheoViec.nguyetDucQ5 === 'KHOP_DIEU_KIEN'
                ? '月徳'
                : null,
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
          . Không xóa các lá Kị nguồn khác, không kết luận ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeNguyetHaiHaiDucQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Nguyệt Hại:</strong> dù có Đức và đúng Thủ Nhật/Đại Thời, nhóm quân sự/chữa
          bệnh vẫn giữ lá Kị <span lang="zh-Hant">月害</span>.
        </p>
      )}
      {chungCu.ngoaiLeNguyetHinhTiBinhQ10TheoViec.duocBoRiengKyNguyetHinhQ11 && (
        <p>
          <strong>Q10 Nguyệt Hình:</strong> Trực Bình tháng Tị gặp Đức/Nguyện Q5 đã chứng, nên nguồn
          WYG_010-44a cho bỏ riêng lá Kị <span lang="zh-Hant">月刑</span> ở đúng việc. Chứng thư
          khớp:{' '}
          <span lang="zh-Hant">
            {[
              chungCu.ngoaiLeNguyetHinhTiBinhQ10TheoViec.nguyetDucQ5 === 'KHOP_DIEU_KIEN'
                ? '月徳'
                : null,
              chungCu.ngoaiLeNguyetHinhTiBinhQ10TheoViec.thienDucHopQ5 === 'KHOP_DIEU_KIEN'
                ? '天徳合'
                : null,
              chungCu.ngoaiLeNguyetHinhTiBinhQ10TheoViec.thienNguyenQ5 === 'KHOP_DIEU_KIEN'
                ? '天願'
                : null,
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
          . Các Kị khác, kể cả <span lang="zh-Hant">平日</span> khi còn, không tự xóa. Chưa được
          công bố ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeNguyetHinhTiBinhQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Nguyệt Hình:</strong> dù có Đức/Nguyện Q5, Kị <span lang="zh-Hant">月刑</span>{' '}
          vẫn giữ ở việc quân sự/chữa bệnh.
        </p>
      )}
      {chungCu.ngoaiLeNguyetSatDucNguyenQ10TheoViec.duocBoRiengKyNguyetSatQ11 && (
        <p>
          <strong>Q10 Nguyệt Sát: ngoại lệ Nguyệt Đức/Thiên Nguyện đã chứng trên ngày thật.</strong>{' '}
          Quyển 10 WYG_010-42a, Việt Tập I in tr.801 ghi Trực Nguy tháng Mão/Dậu gặp Nguyệt Đức hoặc
          Thiên Nguyện thì Kị <span lang="zh-Hant">月煞</span> chỉ giữ ở quân sự/chữa bệnh. Chứng
          thư Q5 khớp:{' '}
          <span lang="zh-Hant">
            {[
              chungCu.ngoaiLeNguyetSatDucNguyenQ10TheoViec.nguyetDucQ5 === 'KHOP_DIEU_KIEN'
                ? '月徳'
                : null,
              chungCu.ngoaiLeNguyetSatDucNguyenQ10TheoViec.thienNguyenQ5 === 'KHOP_DIEU_KIEN'
                ? '天願'
                : null,
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
          . Chỉ bỏ riêng <span lang="zh-Hant">月煞</span>, không xóa Kị khác hay kết luận ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeNguyetSatDucNguyenQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Nguyệt Sát:</strong> đã gặp Đức/Nguyện Q5 nhưng vẫn giữ Kị{' '}
          <span lang="zh-Hant">月煞</span> trong nhóm quân sự hoặc chữa bệnh.
        </p>
      )}
      {chungCu.ngoaiLeTaiSatDucQ10TheoViec.duocBoRiengKyTaiSatQ11 && (
        <p>
          <strong>Q10 Tai Sát (災煞): đã áp dụng ngoại lệ theo Đức Q5 cho đúng việc.</strong> Nguyên
          thư Q10 WYG_010-41a / Việt Tập I in tr.800 quy định sau khi đúng Trực Khai tháng
          Dần/Thân/Tị/Hợi hoặc Trực Mãn tháng Thìn/Tuất/Sửu/Mùi gặp một trong bốn Đức, chỉ bỏ riêng
          Kị
          <span lang="zh-Hant"> 災煞</span> ngoài nhóm quân sự/chữa bệnh. Nguồn Đức thực khớp:{' '}
          <span lang="zh-Hant">
            {chungCu.ngoaiLeTaiSatDucQ10TheoViec.ducNguonQ5
              .filter((x) => x.ketQuaNguon === 'KHOP_DIEU_KIEN')
              .map((x) => x.chuHanQ11)
              .join(', ')}
          </span>
          . Các Kị khác, kể cả <span lang="zh-Hant">四耗</span> khi có, vẫn nguyên; chưa được kết
          luận ngày tốt.
        </p>
      )}
      {chungCu.ngoaiLeTaiSatDucQ10TheoViec.phepDieuChinh === 'GIU_KY_QUAN_SU_Y_TE' && (
        <p>
          <strong>Q10 Tai Sát:</strong> mặc dù Đức Q5 khớp, Kị
          <span lang="zh-Hant"> 災煞</span> vẫn giữ ở công việc quân sự hoặc cầu y chữa bệnh. Không
          được xóa Kị theo ngoại lệ dành cho việc khác.
        </p>
      )}
      {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.soKyDaBoRiengTheoQ10 > 0 && (
        <section aria-label="Kị Q11 sau phép luận Q10 tháng Dần Thân ngày Thu">
          <strong>Danh sách Kị nguồn sau các điều khoản Q10 đã chứng minh</strong>
          <p>
            Ban đầu Q11 có {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.soKyKhopGocQ11} lá Kị khớp. Q10 bỏ
            riêng {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.soKyDaBoRiengTheoQ10} lá:{' '}
            {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyBoRiengTheoQ10
              .map((r) => r.chuHan)
              .join(', ')}{' '}
            theo Hán Q10 WYG_010-39a–56a. Còn{' '}
            {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.soKyKhopConSauRiengNgoaiLeKiepSat}
            lá Kị nguồn đang khớp, chưa xử lý hết các ngoại lệ Q10:
          </p>
          {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.length > 0 ? (
            <ul>
              {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyConSauRiengNgoaiLeKiepSat.map((r) => (
                <li key={r.thuTuMenhDeKyQ11}>
                  <span lang="zh-Hant">{r.chuHan}</span>
                  {' · mệnh đề Kị Q11 thứ ' + (r.thuTuMenhDeKyQ11 + 1)}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Không còn lá Kị Q11 đã khớp sau điều khoản này; vẫn KHÔNG có nghĩa đã được chú Nên.
            </p>
          )}
          {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyChuaKhoaNguonQ11.length > 0 && (
            <p>
              {chungCu.bangKyQ11SauNgoaiLeKiepSatQ10.cacKyChuaKhoaNguonQ11.length} lá Kị nguồn Q11
              khác còn chưa xác định; không coi là không Kị.
            </p>
          )}
          <p>Đây không phải danh sách Kị cuối sau toàn bộ Q10; chưa được quyền công bố ngày.</p>
        </section>
      )}
      {chungCu.ngoaiLeKyKiepSatThuQ10TheoViec.duocBoRiengKyKiepSatQ11 && (
        <p>
          <strong>Q10 Kiếp Sát — ngoại lệ đã chứng minh cho đúng việc này:</strong> nguồn Q11 ghi Kị{' '}
          <span lang="zh-Hant">劫煞</span> nhưng tháng Dần/Thân ngày Thu, Q10 ghi các việc ngoài bốn
          nhóm quân sự/chữa bệnh
          <strong> không còn Kị bởi riêng Kiếp Sát</strong>. Hán Q10 còn ghi
          <span lang="zh-Hant"> 而收日更不足言矣</span> nên lá Kị của Trực Thu được xét bỏ riêng khi
          đúng nguồn. <strong>Không xóa Kị ngoài hai lá đã chứng minh</strong>
          hoặc cho phép kết luận ngày tốt. Việt Tập I tr.798–799; Hán WYG_010-39a–40a.
        </p>
      )}
      {chungCu.ngoaiLeKyKiepSatThuQ10TheoViec.kyKiepSatVanGiuTheoQ10 && (
        <p>
          <strong>Q10 Kiếp Sát:</strong> tháng Dần/Thân ngày Thu vẫn giữ Kị
          <span lang="zh-Hant">劫煞</span> cho an phủ biên cảnh, tuyển tướng, xuất sư hoặc cầu y.
          Không phải phán quyết toàn ngày.
        </p>
      )}
      {chungCu.ngoaiLeKyKiepSatThuQ10TheoViec.phepDieuChinh === 'CHUA_KHOA_PHAM_VI_VIEC_CON' && (
        <p>
          Q10 Kiếp Sát: chứng thư Kị có việc con riêng chưa khóa, không được phép xóa Kị cho toàn bộ
          đề mục.
        </p>
      )}
      {blocked ? (
        <p>
          Ngày hoặc đúng công việc đã thuộc diện loại trừ phép cân sáu bậc chung. Không tính các
          nhánh giả định để xóa Kị nguồn riêng.
        </p>
      ) : (
        <details>
          <summary>
            Đối chiếu 6 bậc × gặp/không gặp Đức (chỉ là giả định, không xếp bậc ngày)
          </summary>
          <p>
            Chưa có chứng thư xác định ngày thuộc bậc nào và có gặp Đức áp dụng hay không. Kết quả
            này KHÔNG phải Nên/Kị đã phô chú hay ngày được chọn.
          </p>
          <table>
            <thead>
              <tr>
                <th>Bậc Q10 giả định</th>
                <th>Giả định gặp Đức</th>
                <th>Giả định không gặp Đức</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }, (_, i) => {
                const yes = chungCu.cacNhanhGiaDinh[i * 2]!;
                const no = chungCu.cacNhanhGiaDinh[i * 2 + 1]!;
                return (
                  <tr key={yes.bac}>
                    <th scope="row">{name[yes.bac]}</th>
                    <td>{operation[yes.thaoTacNeuDuDuKien]}</td>
                    <td>{operation[no.thaoTacNeuDuDuKien]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </details>
      )}
      <p>Chưa thể kết luận hay chọn ngày từ bảng điều kiện này.</p>
    </section>
  );
}

/** Q10's six-grade route MUST NOT erase proven specialised Ji or 建/破. */
export function ChungCuLoaiTruSauDangQ10TheoViec({
  chungCu,
}: {
  chungCu: LoaiTruSauDangTheoViecQ10Api | undefined;
}) {
  if (!chungCu) return null;
  if (
    !kiemTraLoaiTruSauDangQ10TheoViec(
      chungCu,
      chungCu.ngayDanSu,
      chungCu.muiGio,
      chungCu.maMucNguonQ11,
    )
  )
    return <p role="alert">Chứng thư loại trừ sáu bậc Q10 không hợp lệ.</p>;
  if (chungCu.trangThai !== 'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG') return null;
  return (
    <section className="lk-whole-source-q11" aria-label="Q10 loại trừ đường cân sáu bậc theo việc">
      <strong>Q10 — không được dùng bảng cân sáu bậc thông thường ở trường hợp này</strong>
      <p>
        Việt Tập I tr.793–794, Hán WYG_010-33b–34a.
        {chungCu.lyDoLoTrinhSauDangBiChan.includes('NGAY_KIEN_PHA_NGOAI_SAU_DANG')
          ? ' Trực Kiến/Phá đã được kiểm cho cả ngày.'
          : ''}
        {chungCu.nhanToKyChuyenBietTrungNgay.length > 0
          ? ' Chuyên Kị nguồn riêng ' +
            chungCu.nhanToKyChuyenBietTrungNgay.join(', ') +
            ' thuộc đúng công việc này; sách không cho tự xóa bằng Đức/Hợp.'
          : ''}
      </p>
      <p>
        Không phải kết luận ngày xấu hay ngày tốt. Chưa có phép xác định sáu bậc và ngoại lệ đủ
        sách.
      </p>
    </section>
  );
}

/**
 * Q10 genuinely prohibits the *Yi annotation* for an original Q11 use.
 * It never creates a Ji or a selected-day decision. PC26 is specific to
 * 塞穴; its separate 補垣 Ji source is NOT carried into this component.
 */
export function ChungCuKhongChuNenQ10TheoViec({
  chungCu,
  maMucNguon,
}: {
  chungCu: readonly VetKhongChuNenQ10Api[] | undefined;
  maMucNguon: string;
}) {
  if (chungCu === undefined) return null;
  if (!kiemTraKhongChuNenQ10TheoViec(chungCu, maMucNguon)) {
    return <p role="alert">Không thể hiển thị điều khoản Q10: sai phạm vi việc gốc.</p>;
  }
  const known = chungCu.filter((row) => row.trangThai !== 'QUY_TAC_NAY_KHONG_AP_DUNG');
  if (known.length === 0) return null;
  const pages: Record<string, string> = {
    'Q10:PHO_CHU_08': '835 (Hán 74a)',
    'Q10:PHO_CHU_09': '835 (Hán 74a)',
    'Q10:PHO_CHU_10': '835 (Hán 74b)',
    'Q10:PHO_CHU_11': '835 (Hán 74b)',
    'Q10:PHO_CHU_16': '836 (Hán 75a)',
    'Q10:PHO_CHU_26': '837 (Hán 76b)',
    'Q10:PHO_CHU_27': '837 (Hán 76b)',
  };
  return (
    <section className="lk-whole-source-q11" aria-label="Q10 không chú Nên theo từng việc">
      <strong>Quyển 10 — hạn chế ghi Nên cho việc đang tra</strong>
      <ul>
        {known.map((row) => (
          <li key={row.maKhoanQ10 + ':' + row.viecConHan}>
            {row.maKhoanQ10} · Việt tập I tr. {pages[row.maKhoanQ10]} ·{' '}
            {row.viecConHan ? <span lang="zh-Hant">{row.viecConHan}</span> : 'Toàn mục đang tra'}:{' '}
            {row.trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10'
              ? 'Đúng điều kiện cấm ghi Nên theo khoản này.'
              : 'Chưa đủ chứng cứ xác định điều kiện cả ngày.'}
          </li>
        ))}
      </ul>
      <p>
        <strong>Không chú Nên không đồng nghĩa Kị hoặc ngày xấu.</strong> Phép cân đầy đủ Q10/Q11
        chưa đủ căn cứ để chọn hay loại ngày.
      </p>
    </section>
  );
}

/**
 * Per-activity Q10 exception witness — source evidence, NOT final Yi/Ji.
 * In particular 血忌 for 針刺 is a historical source statement, not clinical advice.
 */
export function ChungCuKyChuyenBietKhongHoaGiaiQ10({
  chungCu,
}: {
  chungCu: readonly VetKyKhongHoaGiaiQ10Api[] | undefined;
}) {
  if (!chungCu?.length) return null;
  return (
    <section
      className="lk-whole-source-q11"
      aria-label="Kị chuyên biệt Quyển 10 không tự hóa giải khi gặp Đức"
    >
      <strong>Quyển 10 — Kị chuyên biệt gặp Đức vẫn giữ theo nguồn gốc</strong>
      <p>
        Quyển 10 nói rõ các Kị sau không được tự xóa chỉ vì xuất hiện Đức/Hợp. Từng điều kiện ngày
        được đối chiếu với Quyển 11; đây không phải kết luận ngày tốt, ngày xấu hay tư vấn y tế.
      </p>
      <ul>
        {chungCu.map((item) => (
          <li key={item.maMucNguon + ':' + item.nhanToKy}>
            <span lang="zh-Hant">{item.nhanToKy}</span> · {item.tenHan} ({item.maMucNguon})
            {' · Hán WYG_010-' + item.folioQ10 + ', Việt Tập I tr. ' + item.trangVietQ10 + ': '}
            <span lang="zh-Hant">{item.chuHanQ10}</span>
            {' — '}
            {item.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN'
              ? 'Nhân tố Kị gốc trùng ngày; không được tự hóa giải bằng Đức'
              : item.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN'
                ? 'Không trùng nhân tố này; chưa đủ chứng cứ luận cả ngày'
                : 'Chưa đủ chứng cứ xác định nhân tố cho toàn ngày'}
            {item.nhanToKy === '大煞' ? ' (nguồn ghi Xá/Nguyện không đồng hội với Đại Sát).' : '.'}
          </li>
        ))}
      </ul>
      <p>
        <strong>Vẫn chưa khóa phép cân toàn bộ Q10.</strong> Không dùng chứng cứ này để chọn hoặc
        loại ngày.
      </p>
    </section>
  );
}

/**
 * Original Q10 平日(死神) source-specific balance for Hợi month, not an
 * all-day Yi/Ji decision and never medical advice.
 */
export function ChungCuCanBinhThangHoiQ10({
  chungCu,
  maMucNguon,
}: {
  chungCu: BinhHoiQ10Api | undefined;
  maMucNguon?: string;
}) {
  if (!chungCu || chungCu.phepCan === 'KHONG_PHAI_BINH_NHAT') return null;
  const selected = chungCu.cacMenhDeKy.filter(
    (row) => !maMucNguon || row.maMucNguon === maMucNguon,
  );
  return (
    <section className="lk-whole-source-q11" aria-label="Quyển 10 phép cân ngày Bình tháng Hợi">
      <strong>Quyển 10 — Bình nhật (Tử Thần), phép cân riêng tháng Hợi</strong>
      <p>
        Việt Tập I trang 791–793 (PDF 798–800), Hán WYG_010-32a..33b. Đây là kết luận
        <strong> theo riêng nhân tố Bình/Tử Thần</strong>, không tự xóa Kị của thần sát khác hoặc
        xác nhận ngày thích hợp.
      </p>
      {chungCu.phepCan === 'BINH_NHAT_THANG_HOI_DA_KHOA_PHEP_RIENG' ? (
        <>
          <p>
            <strong>Đã khóa nhánh tháng Hợi:</strong> {chungCu.soKyNhanToDuocGiaiRieng} mệnh đề Kị
            Bình/Tử Thần được giải riêng; {chungCu.soKyNhanToVanGiu} mệnh đề vẫn Kị theo bốn việc
            quân sự và cầu y trị bệnh. Không phải số ngày tốt hoặc điểm cát–hung.
          </p>
          {selected.length > 0 && (
            <ul>
              {selected.map((row) => (
                <li key={row.maMucNguon + row.maNhanToKy}>
                  {row.tenHan} ({row.maMucNguon}) · <span lang="zh-Hant">{row.maNhanToKy}</span>:{' '}
                  {row.ketQuaTheoNguonQ10 === 'KY_BINH_TU_THAN_NGUON_VAN_GIU_RIENG'
                    ? 'sách giữ Kị riêng cho việc này'
                    : 'sách giải Kị do chính nhân tố này, không giải Kị nguồn khác'}
                  .
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <p>
          {chungCu.phepCan === 'CHUA_DU_CHUNG_CU_GIAO_TIET'
            ? 'Ngày giao tiết đổi tháng: không được dùng tháng theo giữa ngày để cân cho cả ngày.'
            : 'Ngày Bình ở tháng khác Hợi: cần nhánh Đức/Hợp/Hình/Sát nguyên bản riêng; chưa được suy miễn Kị.'}
        </p>
      )}
      <p>
        <strong>Chưa đủ phép luận cả ngày:</strong> không được chọn hay loại ngày từ điều khoản này.
      </p>
    </section>
  );
}

type MucNguonQ11 = { maMucNguon: string; tieuDeHan: string };

/**
 * The same Q10/Q11 date kernel publishes the FOUR original Q5 factors
 * for PC31 investigation. These are raw source predicates, NEVER the
 * actual Q10 德合與赦願 co-occurrence, cancellation of Ji or a good date.
 */
export function ChungCuBonYeuToQ5ChoPC31({
  chungCu,
  ngayDanSu,
  muiGio,
}: {
  chungCu: ChungCuQ5PC31NguonNgayApi | null | undefined;
  ngayDanSu: string;
  muiGio: string;
}) {
  if (!chungCu) return null;
  if (!kiemTraQ5PC31NguonNgay(chungCu, ngayDanSu, muiGio)) {
    return (
      <p role="alert">Chứng thư Q5/PC31 sai nguồn, không thể dùng để phô chú hoặc kết luận ngày.</p>
    );
  }
  const names: Record<string, string> = {
    KHOP_DIEU_KIEN: 'Trùng Can/Chi vị trí nguồn, chưa phải Nên/Kị',
    KHONG_KHOP_DIEU_KIEN: 'Không trùng vị trí nguồn, chưa phải Nên/Kị',
    CHUA_DU_CHUNG_CU: 'Chưa đủ chứng cứ cho cả ngày',
  };
  return (
    <section
      className="lk-whole-source-q11"
      aria-label="Bốn yếu tố Quyển 5 dùng nghiên cứu khoản 31 Quyển 10"
    >
      <strong>Q10 khoản 31 — đối chiếu bốn thần sát Q5 (chỉ chứng cứ nguồn)</strong>
      <p>
        Theo ngày {chungCu.ngayDanSu} tại {chungCu.muiGio}, Chi tháng theo tiết{' '}
        {chungCu.chiThangTheoTiet}. Nguyên văn Thiên Đức Hợp Tập I in 398–399/PDF405–406 phân biệt
        Can ngày và phương quẻ. Không diễn giải một thần sát riêng thành phép đồng hội Đức
        Hợp/Xá/Nguyện của Q10.
      </p>
      <ul>
        {chungCu.cacYeuTo.map((item) => (
          <li key={item.ma}>
            <span lang="zh-Hant">{item.tenGoc}</span> (Q5 Hán {item.folioHanQ5}; Việt tr.{' '}
            {item.trangVietQ5}):{' '}
            {item.coPhepDocNgayNguonQ5
              ? names[item.ketQuaDieuKien]
              : 'Tháng này chỉ có nghĩa phương quẻ: chưa có Can ngày để chứng âm tính'}
            .
          </li>
        ))}
      </ul>
      <p>
        <strong>Chưa có oracle đồng hội hoặc phép cân Q10.</strong> Không được xóa Kị, kết luận ngày
        tốt/xấu hay chọn ngày từ bốn yếu tố riêng này.
      </p>
    </section>
  );
}

/** Book-source navigation: exact day+optional Q11 heading, NEVER a selected date. */
export function LienKetNguonNgayTroVeLichVaViec({
  ngayDanSu,
  maMucNguon,
  muiGio,
}: {
  ngayDanSu: string;
  maMucNguon?: string;
  muiGio?: string;
}) {
  return (
    <p className="lk-muted">
      <Link to={taoDuongDanLichTheoNgay(ngayDanSu, muiGio)}>
        Xem lại dữ kiện lịch của ngày nguồn này
      </Link>
      {' · '}
      <Link to={taoDuongDanTraNguonTheoViecTrongNgay(ngayDanSu, maMucNguon, muiGio)}>
        Tra cùng ngày và mục gốc Q11 trong luồng chứng cứ theo việc
      </Link>
      . Chỉ chuyển ngữ cảnh tra cứu; không đánh dấu ngày đã được chọn.
    </p>
  );
}

/** Verified whole ORIGINAL Q11 source text; Q10 annotation is still CLOSED. */
export function ChungNhanNguonTronMucQ11({
  chungNhan,
}: {
  chungNhan: ChungNhanTronMenhDeNguonQ11Api | null;
}) {
  if (!chungNhan) return null;
  const meaning = {
    KHOP_DIEU_KIEN: 'Khớp điều kiện của câu nguồn',
    KHONG_KHOP_DIEU_KIEN: 'Không khớp điều kiện của câu nguồn',
    CHUA_DU_CHUNG_CU: 'Chưa có đủ phương pháp nguồn để xác định cho cả ngày',
  } as const;
  return (
    <div className="lk-whole-source-q11">
      <strong>Đã đối chiếu trọn mệnh đề nguyên văn Quyển 11:</strong>
      <p>
        {chungNhan.chuHanNen === null ? (
          <strong>Không có dòng Nên riêng trong Quyển 11</strong>
        ) : (
          <span lang="zh-Hant">{chungNhan.chuHanNen}</span>
        )}
        {' · '}
        <span lang="zh-Hant">{chungNhan.chuHanKy}</span>
        {' · Việt Tập I tr. ' + chungNhan.trangViet + ', Hán WYG_011-' + chungNhan.trangHanMoDau}
      </p>
      <strong>Điều kiện Nên gốc Quyển 11:</strong>
      {chungNhan.cacMenhDeNen.length === 0 &&
        (['Q11:SECTION_30', 'Q11:SECTION_67'].includes(chungNhan.maMucNguon) ? (
          <p>
            {chungNhan.maMucNguon === 'Q11:SECTION_30' ? 'Từ xa về' : 'Đi thuyền vượt sông nước'}
            {': không có dòng Nên riêng. Lời kết Hán ghi '}
            <span lang="zh-Hant">遠迴乘船渡水無宜日，除所忌之外無日不宜也</span> — ngoài ngày phạm
            Kị, không ngày nào không thích hợp theo câu kết Quyển 11. Đây là lời văn của riêng quyển
            này, không phải chứng nhận ngày tốt hay quyền bỏ phép cân và ngoại lệ Quyển 10.
          </p>
        ) : ['Q11:SECTION_47', 'Q11:SECTION_48'].includes(chungNhan.maMucNguon) ? (
          <p>
            {chungNhan.maMucNguon === 'Q11:SECTION_47' ? 'Đúc đồ' : 'Dọi, lợp nóc nhà tranh'}
            {': không có dòng Nên riêng. Lời kết Hán'}{' '}
            <span lang="zh-Hant">鼓鑄苫蓋無宜日與修造同也</span> — còn có phép đối chiếu với việc tu
            tạo, chưa khóa đủ Quyển 10 nên không được coi ngày hết Kị là ngày Nên.
          </p>
        ) : (
          <p>
            Không có mệnh đề Nên gốc; ngày không phạm Kị cũng không tự trở thành ngày Nên. Lời kết
            Hán ghi <span lang="zh-Hant">無宜日</span> cho mục này.
          </p>
        ))}
      <ul>
        {chungNhan.cacMenhDeNen.map((row) => (
          <li key={row.chuHan}>
            <span lang="zh-Hant">{row.chuHan}</span>
            {' · ' +
              (row.loai === 'TRUC'
                ? 'Trực ' + row.truc
                : row.loai === 'CHI_NGAY'
                  ? 'Chi ngày ' + row.chi
                  : row.loai === 'CAN_NGAY'
                    ? 'Can ngày ' + row.can
                    : row.loai === 'YEU_TO'
                      ? 'Yếu tố ' + row.maYeuTo
                      : row.chuHan === '四擊' && row.maDieuKienNguon === 'Q11:MILITARY:四擊'
                        ? 'Tứ Kích Q5 theo mùa, Việt I tr.430–431 / Hán WYG_005-38b..39a'
                        : row.chuHan === '官日' && row.maDieuKienNguon === 'Q11:SOURCE:官日'
                          ? 'Quan Nhật Q5 gốc Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý; khác Vương Nhật (Việt I tr.429 / Hán WYG_005-34b..36a)'
                          : row.chuHan === '守日' &&
                              (row.maDieuKienNguon === 'Q11:MILITARY:守日' ||
                                row.maDieuKienNguon === 'Q11:SOURCE:守日')
                            ? 'Thủ Nhật Q5 hiệu đính Xuân Thìn/Hạ Mùi/Thu Tuất/Đông Sửu (Việt I tr.429 / Hán WYG_005-36a..37b)'
                            : row.chuHan === '相日' && row.maDieuKienNguon === 'Q11:SOURCE:相日'
                              ? 'Tướng Nhật Q5: Xuân Tỵ/Hạ Thân/Thu Hợi/Đông Dần; khác Dân Nhật (Việt I tr.429 / Hán WYG_005-34b..37a)'
                              : 'Chưa có oracle ngày ' + row.maDieuKienNguon) +
              ': ' +
              meaning[row.ketQuaDieuKien]}
            {row.chiMuaNguonMauThuongQ5 ? (
              <small>
                {' · Chỉ vị trí Chi Mẫu Thương Q5 theo mùa ' +
                  (row.chiMuaNguonMauThuongQ5.mua ?? 'chưa rõ mùa') +
                  ': ' +
                  meaning[row.chiMuaNguonMauThuongQ5.ketQuaViTriChiTheoMua] +
                  ' (Việt Tập I tr.415–416, Hán WYG_005-26b..27a). ' +
                  (row.chiMuaNguonMauThuongQ5.ketQuaMenhDeNenQ11 === 'KHONG_KHOP_DIEU_KIEN'
                    ? 'Chi ngày ngoài CẢ tập mùa VÀ tập Tị/Ngọ: chỉ loại trừ Nghi Mẫu Thương gốc. '
                    : 'Chi ngày còn có thể thuộc một tập nguồn: chưa xác định Nghi gốc. ')}
                <strong>
                  Chưa xác minh mốc “sau Thổ vượng” của Q5; KHÔNG phải Nên Q11 hay ngày tốt.
                </strong>
              </small>
            ) : null}
            {row.viTriNguonQ4 ? (
              <small>
                {' · Chỉ vị trí nguồn Q4: Trực ' +
                  row.viTriNguonQ4.trucGoc +
                  ' — ' +
                  meaning[row.viTriNguonQ4.ketQuaViTriQ4] +
                  ' (Việt tr. ' +
                  row.viTriNguonQ4.trangVietQ4 +
                  ', Hán ' +
                  row.viTriNguonQ4.folioHanQ4 +
                  '). '}
                <strong>
                  Chưa đủ hướng/điều kiện quân sự và phép cân Q10; KHÔNG phải Nên xuất quân.
                </strong>
              </small>
            ) : null}
          </li>
        ))}
      </ul>
      <strong>Điều kiện Kị gốc Quyển 11:</strong>
      {chungNhan.cacMenhDeKy.length === 0 ? (
        <p>
          Không có dòng Kị riêng trong mục nguồn này (<span lang="zh-Hant">忌無</span>). Đây là chữ
          Vô kị trong Quyển 11, không chứng nhận bất kỳ ngày nào là Nên khi mệnh đề Nên còn thiếu
          oracle và Quyển 10 chưa cân.
        </p>
      ) : (
        <ul>
          {chungNhan.cacMenhDeKy.map((row) => (
            <li key={row.chuHan}>
              <span lang="zh-Hant">{row.chuHan}</span>
              {' · ' +
                (row.loai === 'TRUC'
                  ? 'Trực ' + row.truc
                  : row.loai === 'CHI_NGAY'
                    ? 'Chi ngày ' + row.chi
                    : row.loai === 'CAN_NGAY'
                      ? 'Can ngày ' + row.can
                      : row.loai === 'YEU_TO'
                        ? 'Yếu tố ' + row.maYeuTo
                        : row.chuHan === '四擊' && row.maDieuKienNguon === 'Q11:MILITARY:四擊'
                          ? 'Tứ Kích Q5 theo mùa, Việt I tr.430–431 / Hán WYG_005-38b..39a'
                          : row.chuHan === '官日' && row.maDieuKienNguon === 'Q11:SOURCE:官日'
                            ? 'Quan Nhật Q5 gốc Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý; khác Vương Nhật (Việt I tr.429 / Hán WYG_005-34b..36a)'
                            : row.chuHan === '守日' &&
                                (row.maDieuKienNguon === 'Q11:MILITARY:守日' ||
                                  row.maDieuKienNguon === 'Q11:SOURCE:守日')
                              ? 'Thủ Nhật Q5 hiệu đính: Xuân Thìn/Hạ Mùi/Thu Tuất/Đông Sửu, Việt I tr.429 / Hán WYG_005-36a..37b'
                              : row.chuHan === '相日' && row.maDieuKienNguon === 'Q11:SOURCE:相日'
                                ? 'Tướng Nhật Q5: Xuân Tỵ/Hạ Thân/Thu Hợi/Đông Dần; khác Dân Nhật (Việt I tr.429 / Hán WYG_005-34b..37a)'
                                : row.chuHan === '血忌' &&
                                    row.maDieuKienNguon === 'Q11:SECTION_38:血忌'
                                  ? 'Vị trí Huyết Kị theo hàng Tục Thế–Huyết Kị Q6/Q9 (Việt I tr.522–523/747; Hán WYG_006-44b), chỉ điều kiện nguồn §38, chưa cân Quyển 10'
                                  : 'Chưa có oracle ngày ' + row.maDieuKienNguon) +
                ': ' +
                meaning[row.ketQuaDieuKien]}
            </li>
          ))}
        </ul>
      )}
      <p>
        {chungNhan.daKhoaToanBoMucQ11TrongNgay
          ? 'Đã kiểm đủ mệnh đề nguồn Nên và Kị riêng mục này trên ngày dân sự.'
          : 'Ngày giao tiết hoặc thiếu nguồn yếu tố: chưa đủ điều kiện cho cả ngày.'}{' '}
        <strong>
          Chỉ là chứng cứ của nguyên văn Quyển 11; chưa cân Phô chú và ngoại lệ Quyển 10, không được
          kết luận ngày tốt hoặc xấu.
        </strong>
      </p>
    </div>
  );
}

/** The four 又...與...併者 source clauses keep both groups intact.
 *  A source-side 宜 is not an independently matched Yi predicate. */
export function ChungCuCauGhepNguonQ11({ menhDe }: { menhDe: readonly CauGhepNguonQ11Api[] }) {
  if (!menhDe.length) return null;
  return (
    <div className="lk-q11-compound-source">
      <strong>Câu ghép “lại… với… gộp vào” trong nguyên thư Quyển 11:</strong>
      <p>
        Đã giữ nguyên hai nhóm chữ Hán. Chưa đủ oracle để luận phép phối hợp bên trong mỗi nhóm,
        không thể coi một tên thần sát riêng trong câu này là Nên, và chưa đủ Quyển 10 để chọn ngày.
      </p>
      <ul>
        {menhDe.map((clause) => (
          <li key={clause.chuHanNguon}>
            <span lang="zh-Hant">{clause.chuHanNguon}</span>
            {' · Nhóm trước: '}
            <span lang="zh-Hant">{clause.nhomTruoc.cacThanhPhanHan.join('、')}</span>
            {' · Nhóm sau: '}
            <span lang="zh-Hant">{clause.nhomSau.cacThanhPhanHan.join('、')}</span>
            {' · Việt Tập I tr. ' + clause.trangViet + ', Hán WYG_011-' + clause.trangHanMoDau}
            {' · Chưa đủ chứng cứ phối hợp / không phải kết luận Nên hoặc chọn ngày'}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Time-window proof from original §63/65/66, not a positive Yi day. */
export function ChungCuKhoangTietNguonQ11({ chungCu }: { chungCu: KhoangTietNguonQ11Api | null }) {
  if (!chungCu) return null;
  const status = {
    KHOP_DIEU_KIEN: 'Ngày nằm trong khoảng tiết khí gốc (chưa phải Nên)',
    KHONG_KHOP_DIEU_KIEN: 'Ngày ngoài khoảng tiết khí gốc (không tự thành Kị)',
    CHUA_DU_CHUNG_CU: 'Ngày đúng ranh tiết: chưa đủ chứng cứ cho cả ngày',
  } as const;
  return (
    <div className="lk-q11-seasonal-source">
      <strong>Khoảng sau/trước tiết khí — chứng cứ gốc Quyển 11:</strong>
      <p>
        <span lang="zh-Hant">{chungCu.chuHanKhoang}</span>
        {' · Việt Tập I tr. ' + chungCu.trangViet + ', Hán WYG_011-' + chungCu.trangHanMoDau}
        {' · ' + status[chungCu.ketQuaKhoang]}
      </p>
      <p>
        Các điều kiện ngày đi kèm chưa được hợp thành Nên:{' '}
        <span lang="zh-Hant">{chungCu.cacNgayNguonHan.join('、')}</span>
      </p>
      <ul>
        {chungCu.cuaSoTheoMuiGio.map((window) => (
          <li key={window.namMocDau}>
            {'Cửa sổ tiết năm ' +
              window.namMocDau +
              ': ' +
              window.ngayDau +
              ' đến ' +
              window.ngayCuoi}
            {' (ngày đầu/cuối chưa thể kết luận cả ngày)'}
          </li>
        ))}
      </ul>
      <strong>
        Chỉ chứng nhận điều kiện khoảng thời gian; chưa đủ phép cân Quyển 10, không được kết luận
        ngày tốt/xấu.
      </strong>
    </div>
  );
}

/** Negative-only conjunctive Yi source proof; NEVER a day good/bad label. */
export function ChungCuPhuDinhNghiMuaVuQ11({
  chungCu,
}: {
  chungCu: PhuDinhNghiMuaVuQ11Api | null | undefined;
}) {
  if (!chungCu) return null;
  return (
    <div className="lk-q11-seasonal-source">
      <strong>Đối chiếu điều kiện cần của mệnh đề Nghi gốc:</strong>
      <p lang="zh-Hant">{chungCu.chuHanNghiNguon}</p>
      <p>
        {chungCu.ketQuaToanMenhDe === 'KHONG_KHOP_DIEU_KIEN'
          ? 'Có chứng cứ loại trừ mệnh đề Nghi mùa vụ này trên ngày được tra.'
          : 'Chưa đủ chứng cứ để khẳng định hoặc phủ định toàn mệnh đề Nghi mùa vụ.'}
      </p>
      <p>
        Điều kiện khoảng: {chungCu.dieuKienKhoang}; điều kiện Trực/Chi ngày: {chungCu.dieuKienNgay}.
      </p>
      <p>
        Không khớp một mệnh đề Nghi không có nghĩa ngày xấu; khớp điều kiện cần cũng không có nghĩa
        ngày tốt. Quyển 10 chưa đủ phép cân để kết luận.
      </p>
    </div>
  );
}

/** Exact Q1 18-day boundary vs Q5 "土王後": no full Yi/Ji oracle. */
export function ChungCuRanhMauThuongQ5({
  chungCu,
}: {
  chungCu: RanhMauThuongQ5Api | null | undefined;
}) {
  if (!chungCu) return null;
  const names = {
    NGOAI_18_NGAY_THO_VUONG: 'Ngoài khoảng 18 ngày Thổ Vượng Q1',
    NGAY_DAU_18_NGAY: 'Đúng ngày đầu của 18 ngày Thổ Vượng Q1',
    SAU_NGAY_DAU_TRUOC_LAP: 'Sau ngày đầu nhưng chưa đến ngày Lập',
    NGAY_LAP: 'Đúng ngày Lập, hết 18 ngày Thổ Vượng Q1',
  } as const;
  return (
    <div className="lk-q11-seasonal-source" role="note">
      <strong>Mẫu Thương Q5: ranh “sau Thổ Vượng” chưa có oracle ngày</strong>
      <p>
        Dữ kiện lịch Q1: {names[chungCu.vungRanh]}.{' '}
        {chungCu.ngayBatDau && chungCu.ngayLap
          ? 'Khoảng [ngày đầu, ngày Lập): ' + chungCu.ngayBatDau + ' đến trước ' + chungCu.ngayLap
          : 'Ngày này ngoài bốn khoảng nguồn lịch 18 ngày.'}
      </p>
      <p>
        Việt Tập I trang in 415–416 (PDF 422–423) ghi “Sau Thổ vượng”; Hán Quyển 5 WYG_005-26b–27a
        ghi <span lang="zh-Hant">土王後</span>. Dấu <strong>đang Thổ Vượng</strong> của code lịch
        không tự chứng minh đúng ngày “sau” mà sách dùng.
      </p>
      <p>
        Điều kiện Nên <span lang="zh-Hant">母倉</span> của Quyển 11 chưa đủ chứng cứ. Đây không phải
        khuyến nghị ngày, cũng không phải lời kết luận ngày tốt hoặc ngày xấu.
      </p>
    </div>
  );
}

/** Q10 Mother Storehouse is a relative source rank, NOT Nên or a good day.
 * Hán Q10 p11a has 己午, Q5 has 巳午, Vietnamese p772 says Tị/Ngọ.
 */
export function ChungCuThuTuMauThuongQ10({
  chungCu,
}: {
  chungCu: ThuTuMauThuongQ10Api | null | undefined;
}) {
  if (!chungCu) return null;
  const grade = {
    CHUA_DU_CHUNG_CU: 'Chưa đủ chứng cứ cả ngày (mùa Thu hoặc ngày đổi tiết)',
    CHI_GIAI_TRUOC_TRONG_CAP_NGUON: 'Đúng vị trí Chi được sách gọi là cát trong cặp nguồn',
    CHI_GIAI_SAU_TRONG_CAP_NGUON: 'Đúng vị trí Chi được sách gọi là thứ trong cặp nguồn',
    NGOAI_CAP_CHI_NGUON: 'Chi ngày không thuộc cặp phân bậc của mùa',
  } as const;
  return (
    <div className="lk-q11-seasonal-source" role="note">
      <strong>Quyển 10: thứ tự tương đối Chi Mẫu Thương (chưa phải Nên/Kị ngày)</strong>
      <p>
        Việt Tập I in tr. 771–772/PDF 778–779; Hán WYG_010-10b–11a.
        {chungCu.capChuHanTheoMua
          ? ' Mùa ' + chungCu.muaTaiGiuaNgay + ' có cặp: '
          : ' Mùa Thu không có thứ tự hai Chi tương tự trong lời bình; '}
        {chungCu.capChuHanTheoMua && <span lang="zh-Hant">{chungCu.capChuHanTheoMua}</span>}
      </p>
      <p>
        Đối chiếu Chi ngày {chungCu.chiNgay} tại giữa ngày: {grade[chungCu.ketQuaToaDoNguonCaNgay]}.
        Không chuyển chữ <span lang="zh-Hant">吉</span> thành nhãn ngày tốt.
      </p>
      <p>
        Dị tự nguồn: Hán Quyển 10 <span lang="zh-Hant">{chungCu.kyHanQ10}</span>, Hán Quyển 5{' '}
        <span lang="zh-Hant">{chungCu.kyHanQ5}</span>, Việt Quyển 10 “{chungCu.chuVietQ10}”. Chưa
        phân xử 己/巳 hoặc ranh “sau Thổ Vượng” theo ngày dân sự; không gán Nên Mẫu Thương Q11,
        không cân cát–hung Q10.
      </p>
    </div>
  );
}

/**
 * Exact source-page comparison, NOT an original AFTER-THỔ-VƯỢNG day verdict.
 * Hán Q28's 己 is preserved, and the Vietnamese MONTH 9 & 12 lines are
 * COMPLETELY OMITTED (rather than "Tị, Ngọ" variants).
 */
export function ChungCuPhuChuThoVuongNguyetBieuQ20Q31({
  chungCu,
}: {
  chungCu: PhuChuThoVuongNguyetBieuApi | null | undefined;
}) {
  if (!chungCu) return null;
  const source = chungCu.ghiChuNguon;
  const ambiguous = chungCu.coGhiChuTrongDauThang === 'CHUA_XAC_DINH_CA_NGAY_GIAO_TIET';
  return (
    <div className="lk-q11-seasonal-source" role="note">
      <strong>Q20–31: đối chiếu dòng đầu Nguyệt biểu về Thổ vượng dụng sự</strong>
      <p>
        {ambiguous
          ? 'Ngày chứa tiết khí đổi chi tháng: không gán duy nhất một đầu tháng cho toàn ngày.'
          : source
            ? 'Tháng ' + source.soThang + ' theo tiết khí có dòng đầu tháng về Thổ vượng hậu.'
            : 'Tháng ' +
              chungCu.soThangTrongNguyetBieu +
              ' không thấy dòng này ở đầu Nguyệt biểu Hán đã ghim.'}{' '}
        Dù có hay thiếu dòng đầu tháng, <strong>không phải chứng cứ đúng/sai Kị theo ngày</strong>.
      </p>
      {source && (
        <>
          <p>
            Việt Tập II Quyển {source.quyen}, trang in {source.vietTrangIn}/PDF{' '}
            {source.vietTrangPdf}; Hán <strong>{source.han}</strong>:
          </p>
          <p lang="zh-Hant">{source.chuHan}</p>
          <p>
            {source.mauThuongBanViet === null
              ? 'Bản Việt KHÔNG IN DÒNG Mẫu thương ở trang này, dù bản Hán có 日添母倉.'
              : 'Bản Việt có dòng riêng: “Ngày Tị Ngọ thêm Mẫu thương”.'}
            {chungCu.saiKhacNguonMauThuong === 'HAN_Q28_KY_NGO_VIET_THIEU_MAU_THUONG_GLYPH_KHAC'
              ? ' Riêng Hán tháng chín ghi 己午 (Can Kỷ), khác 巳午 (Chi Tị) của ba tháng Hán còn lại.'
              : ''}
          </p>
        </>
      )}
      <p>
        Chữ <span lang="zh-Hant">土王用事後</span> chưa có ranh ngày được chứng bằng chính sách;
        không xác nhận Nên Mẫu Thương, Kị tu tạo/động thổ hay kết luận ngày. Quyển 10 vẫn chưa có
        phép cân và ngoại lệ toàn ngày.
      </p>
    </div>
  );
}

/** Original bilingual source-cell disagreement, NOT a wedding-day judgement. */
export function ChungCuGioiHanBatTuongQ4({
  chungCu,
}: {
  chungCu: GioiHanBatTuongQ4Api | null | undefined;
}) {
  if (!chungCu) return null;
  const why = {
    NGOAI_LE_TRUC_TRAN_CAM_SU_DUNG:
      'Nguyên thư cấm dùng riêng Mậu Ngọ tháng sáu dù Bất Tương có ghi cặp này.',
    CHU_HAN_KHONG_THANH_CAN_CHI:
      'Bản Hán ghi 癸己, không thành Can Chi; bản Việt ghi Quý Tị. Chưa thể coi hai chứng bản đã đồng nhất.',
    HAI_CAP_BAN_VIET_THIEU_HAN:
      'Bản Việt có cặp này nhưng bản Hán cùng tháng không ghi. Chưa đủ đối chiếu hai bản.',
  } as const;
  return (
    <div className="lk-q11-seasonal-source" role="note">
      <strong>Q4 Bất Tương: giới hạn chứng cứ nguyên thư, không cấp quyền Nên</strong>
      <p>{why[chungCu.maLyDo]}</p>
      <p>
        Bản Việt: {chungCu.chuBanViet}, Tập I trang in {chungCu.trangInViet}/PDF{' '}
        {chungCu.trangPdfViet}; Hán Q4: {chungCu.folioHan}.
      </p>
      {chungCu.chuBanHan ? (
        <p lang="zh-Hant">{chungCu.chuBanHan}</p>
      ) : (
        <p>Hán bản không có cặp này; không tự dựng câu Hán để xác nhận nguồn.</p>
      )}
      <p>
        Mệnh đề Nên <span lang="zh-Hant">不將</span> của Quyển 11 §27 vẫn chưa đủ chứng cứ; không
        phải lời kết luận ngày tốt hoặc ngày xấu và không thay phép cân Quyển 10.
      </p>
    </div>
  );
}

/** Q10 source cross-clause is not yet an executable annotation. */
export function ChungCuLienHePhamViQ10Q11({
  lienHe,
}: {
  lienHe: readonly QuanHeNguonPhamViQ10Q11Api[];
}) {
  if (!lienHe.length) return null;
  const status = {
    KHOP_DIEU_KIEN: 'Điều kiện ngày trùng nguồn Q11 (chưa đủ chứng cứ Kị)',
    KHONG_KHOP_DIEU_KIEN: 'Điều kiện ngày không khớp câu nguồn',
    CHUA_DU_CHUNG_CU: 'Chưa đủ chứng cứ kiểm điều kiện ngày',
  } as const;
  return (
    <div className="lk-q10-source-links">
      <strong>Liên hệ Phô chú Quyển 10, khoản 08 — chỉ đối chiếu điều kiện nguồn:</strong>
      <p>
        Chữ Hán khoản Q10 không ghi Nên cho việc còn lại khi việc nguồn có Kị. Hiện hệ thống chưa
        chứng minh đủ Kị gốc và phép cân Q10 nên
        <strong> không được xóa chú Nên hoặc kết luận ngày tốt/xấu.</strong>
      </p>
      <ul>
        {lienHe.map((r) => (
          <li key={r.chuHanKhoanQ10}>
            <span lang="zh-Hant">{r.chuHanKhoanQ10}</span>
            {' · Đối chiếu Q11: '}
            <span lang="zh-Hant">{r.chuHanMucQ11}</span>
            {' · ' + status[r.ketQuaDieuKienNguon]}
            {' · Chưa được phép phô chú'}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Source-locked Q10 PC09/PC11: true means ONLY the day predicate matches. */
export function ChungCuQuanHePC09PC11Q10Q11({
  lienHe,
}: {
  lienHe: readonly QuanHeCanChiNguonPC09PC11Api[];
}) {
  if (!lienHe.length) return null;
  const status = {
    KHOP_DIEU_KIEN: 'Chi/Can ngày khớp điều kiện nguyên văn',
    KHONG_KHOP_DIEU_KIEN: 'Chi/Can ngày không khớp điều kiện nguyên văn',
    CHUA_DU_CHUNG_CU: 'Chưa đủ chứng cứ Can Chi ngày',
  } as const;
  return (
    <div className="lk-pc09-11-source-links">
      <strong>Liên hệ Phô chú Quyển 10 khoản 09/10/11 theo đúng việc con:</strong>
      <p>
        Đây chỉ là phép đọc câu Hán và điều kiện ngày, không phải kết luận một công việc là Nên hay
        Kị. Còn thiếu toàn bộ phép cân,
        <strong> không được xóa chú Nên hoặc kết luận chọn ngày.</strong>
      </p>
      <ul>
        {lienHe.map((r) => (
          <li key={r.maKhoanQ10 + ':' + r.viecConDichKhongChuNenHan}>
            <span lang="zh-Hant">{r.chuThaoTacQ10Han}</span>
            {' · Điều kiện Kị được dẫn từ Q11: '}
            <span lang="zh-Hant">{r.chuDieuKienKyQ11Han}</span>
            {' · Việc nguồn '}
            <span lang="zh-Hant">{r.viecConKyHan}</span>
            {' → việc không ghi Nên '}
            <span lang="zh-Hant">{r.viecConDichKhongChuNenHan}</span>
            {' · ' + status[r.ketQuaDieuKienNgayNguon]}
            {' · Không được phép phô chú'}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Render a subactivity-specific original Hán predicate, NOT a Ji/Yi verdict.
 * Kept separate from raw Nên/Kị rule traces to prevent scope erasure.
 */
export function ChungCuCauNguonCoPhamViQ11({
  menhDe,
}: {
  menhDe: readonly MenhDeCoPhamViQ11Api[];
}) {
  if (!menhDe.length) return null;
  const meaning = {
    KHOP_DIEU_KIEN: 'Có khớp điều kiện ngày của câu Hán',
    KHONG_KHOP_DIEU_KIEN: 'Không khớp điều kiện ngày của câu Hán',
    CHUA_DU_CHUNG_CU: 'Chưa đủ chứng cứ cho điều kiện ngày',
  } as const;
  return (
    <div className="lk-scoped-clauses">
      <strong>Điều kiện riêng từng việc con trong nguyên văn Hán:</strong>
      <p>
        Chỉ cho biết điều kiện ngày trong câu có khớp hay không. Chưa phải kết luận Kị, càng không
        phải ngày tốt/xấu cho toàn bộ mục.
      </p>
      <ul>
        {menhDe.map((clause) => (
          <li key={clause.chuHanNguon}>
            <span lang="zh-Hant">{clause.chuHanNguon}</span>
            {' · Việc con: '}
            <span lang="zh-Hant">{clause.tenViecConHan}</span>
            {' · ' + meaning[clause.ketQuaDieuKien]}
            {' · Chưa khóa phạm vi ngữ nghĩa và ngoại lệ Quyển 10'}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One presentation layer for Q10/Q11 source-readiness reasons, not new Yi/Ji rules. */
const GIAI_THICH_CHAN_NGUON: Readonly<Record<string, string>> = {
  Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY:
    'Châm cứu: ngày đổi chi tháng khi giao tiết còn chưa đủ chứng cứ cho cả ngày; Q6 và bảng Q9 dùng chung vị trí Tục Thế–Huyết Kị, nhưng phép cân/ngoại lệ Q10 chưa hoàn tất',
  Q11_CHUA_CO_CROSSWALK: 'Mục gốc chưa có liên kết với quy tắc triển khai',
  Q11_CHUA_KHOA_TOAN_BO_MENH_DE: 'Chưa đối chiếu đầy đủ các mệnh đề nguyên văn của mục Quyển 11',
  Q11_CON_RULE_KHONG_THUOC_NGUON_GOC: 'Một số quy tắc code không có nguồn Q11 nguyên bản',
  Q11_CON_RULE_CHUA_CO_PHEP_DOC: 'Một số quy tắc gốc đã mã hóa chưa có phương pháp đọc nguồn',
  Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE:
    'Chưa chứng minh đủ phép cân Cát–Hung và ngoại lệ Phô chú Quyển 10',
  GIAO_TIET_CHUA_THE_XAC_NHAN_CA_NGAY:
    'Ngày đổi tiết làm thay đổi Chi tháng, chưa xác nhận điều kiện cho cả ngày',
  Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA:
    'Mẫu Thương: chưa khóa thời điểm “sau Thổ vượng” giữa nguyên thư và cờ đang Thổ vượng',
  Q5_Q10_VO_LOC_THIEU_NGOAI_LE_NAM_THANG:
    'Vô Lộc: chưa đủ chứng cứ các ngoại lệ theo Đức, năm, tháng và trung khí',
  Q6_THUONG_SOC_CHUA_ORACLE_CAN_NAM: 'Thượng Sóc: chưa chứng nhận phép từ Can năm đến Can Chi ngày',
  Q12_PHUC_XA_HAI_XA_CHUA_GIAI_NGAY_TIE:
    'Phục/Xã: Hai Xã của Quyển 12 còn khác thuật toán hiện hành và chưa giải trường hợp hai ngày Mậu cùng gần',
  Q11_NGUON_CO_TO_HOP_CHUA_CO_ORACLE:
    'Nguyên văn Q11 có điều kiện Nên ghép với nhau (又…與…併者); chưa chứng minh phép cùng hiện',
  Q11_NGUON_CO_PHAM_VI_VIEC_CHUA_KHOA:
    'Nguyên văn Q11 có điều kiện chỉ giới hạn một việc (止宜/止忌); chưa khóa phạm vi',
  Q11_NGUON_CO_MOC_SAU_THO_VUONG_CHUA_KHOA:
    'Nguyên văn Q11 ghi 土王用事後; cần đối chiếu riêng mốc “sau Thổ vượng”',
  Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE:
    'Nguyên văn Q11 dùng khoảng trước/sau tiết khí; chưa có oracle ranh giới',
  Q11_NGUON_CHIEU_PHO_CHU_Q10_CHUA_KHOA:
    'Nguyên văn Q11 dẫn lại điều lệ Phô chú Q10 trong ngoặc; chưa khóa ngoại lệ',
  Q11_NGUON_KHONG_CO_DONG_NEN_RIENG_XEM_LOI_KET:
    'Mục Q11 không có dòng Nên riêng; phải đọc lời kết chung của nguyên thư',
  Q11_NGUON_KHONG_CO_DONG_KI_RIENG_KHONG_PHAI_NGAY_TOT:
    'Mục Q11 ghi 忌無; không đồng nghĩa đã được kết luận là ngày tốt',
  Q10_SOC_HUYEN_VONG_CHUA_ORACLE_PHA_NGAY:
    'Sóc–Huyền–Vọng: chưa có oracle pha nhật–nguyệt và ranh ngày đủ nguồn',
};
export function giaiThichLyDoChanNguonQ11(ma: string): string {
  return GIAI_THICH_CHAN_NGUON[ma] ?? ma;
}

/**
 * A book-research view, never a recommended date picker. It cannot rank
 * dates and intentionally has no "select this date" CTA.
 */
export function TraChungCuNguonQ11TheoNgay({
  muc,
  ngayMacDinh,
  maMucMacDinh,
  muiGioMacDinh = 'Asia/Ho_Chi_Minh',
}: {
  muc: readonly MucNguonQ11[];
  /** Explicit URL intent, not an oracle or automatic source search. */
  ngayMacDinh?: string;
  maMucMacDinh?: string;
  muiGioMacDinh?: string;
}) {
  const [ngayNguoiDungChon, setNgayNguoiDungChon] = useState<string | null>(null);
  const [mucNguoiDungChon, setMucNguoiDungChon] = useState<string | null>(null);
  const [muiGio, setMuiGio] = useState(muiGioMacDinh);
  const ngayDanSu = ngayNguoiDungChon ?? xacNhanNgayNguonTuDuongDan(ngayMacDinh ?? '') ?? '';
  const maMucNguon = mucNguoiDungChon ?? xacNhanMucNguonTuDuongDan(maMucMacDinh ?? '', muc) ?? '';
  const [ketQua, setKetQua] = useState<ChungCuNgayQ11Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const [gate] = useState(() => new CongYeuCauTraNguon());

  useEffect(() => () => gate.huyYeuCauCu(), [gate]);

  function thayDoiInput(sua: () => void): void {
    gate.huyYeuCauCu();
    setDangTai(false);
    setKetQua(null);
    setLoi(null);
    sua();
  }

  async function traChungCu(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const signal = gate.moYeuCau();
    setDangTai(true);
    setLoi(null);
    setKetQua(null);
    try {
      if (!xacNhanMuiGioTuDuongDan(muiGio)) throw new Error('Múi giờ IANA không hợp lệ');
      const got = await layChungCuNguonQ11TheoNgay(
        ngayDanSu,
        maMucNguon || undefined,
        muiGio,
        signal,
      );
      if (gate.conHieuLuc(signal)) setKetQua(got);
    } catch (error) {
      if (gate.conHieuLuc(signal)) {
        setLoi(error instanceof Error ? error.message : 'Không đọc được nguồn Q11');
      }
    } finally {
      if (gate.conHieuLuc(signal)) {
        setDangTai(false);
        gate.ketThuc(signal);
      }
    }
  }

  return (
    <section className="tra-chung-cu-nguon-q11" aria-labelledby="tieu-de-chung-cu-q11">
      <h4 id="tieu-de-chung-cu-q11">Xem chứng cứ gốc theo một ngày</h4>
      <p>
        Đây là tra cứu các điều kiện Nên/Kị <strong>từng quy tắc nguyên bản Q11</strong>, chưa cân
        và phô chú theo Quyển 10. Một điều kiện Nên khớp
        <strong> không có nghĩa ngày tốt để làm việc đó</strong>. Không có chứng cứ trong code cũng
        không có nghĩa ngày xấu.
      </p>
      <form className="bo-chon-chung-cu-q11" onSubmit={traChungCu}>
        <label htmlFor="ngay-chung-cu-q11">Ngày dân sự</label>
        <input
          id="ngay-chung-cu-q11"
          type="date"
          required
          value={ngayDanSu}
          onChange={(event) => {
            thayDoiInput(() => setNgayNguoiDungChon(event.target.value));
          }}
        />
        <label htmlFor="mui-gio-chung-cu-q11">Múi giờ IANA</label>
        <input
          id="mui-gio-chung-cu-q11"
          type="text"
          required
          value={muiGio}
          onChange={(event) => thayDoiInput(() => setMuiGio(event.target.value))}
          placeholder="Asia/Ho_Chi_Minh"
        />
        <label htmlFor="muc-chung-cu-q11">Mục nguồn Quyển 11</label>
        <select
          id="muc-chung-cu-q11"
          value={maMucNguon}
          onChange={(event) => {
            thayDoiInput(() => setMucNguoiDungChon(event.target.value));
          }}
        >
          <option value="">Toàn bộ mục có điều kiện nguồn khớp</option>
          {muc.map((item) => (
            <option key={item.maMucNguon} value={item.maMucNguon}>
              {item.maMucNguon} · {item.tieuDeHan}
            </option>
          ))}
        </select>
        <button type="submit" disabled={dangTai}>
          {dangTai ? 'Đang đối chiếu…' : 'Tra chứng cứ nguồn'}
        </button>
      </form>
      <div aria-live="polite">
        {loi && <p role="alert">{loi}</p>}
        {ketQua && (
          <div className="ket-qua-chung-cu-q11">
            <p>
              <strong>Ngày {ketQua.ngayDanSu}</strong> · {ketQua.muiGio}. Chỉ là chứng cứ nguồn gốc,
              <strong> chưa đủ nguồn để kết luận chọn ngày</strong>. Hiện có{' '}
              {ketQua.mucCoChungCuTungRule.length} đề mục có ít nhất một điều kiện được xác nhận
              khớp;
              {ketQua.soMucChuaCoCrosswalk} mục chưa có crosswalk.
            </p>
            <LienKetNguonNgayTroVeLichVaViec
              ngayDanSu={ketQua.ngayDanSu}
              maMucNguon={ketQua.chiTietMucDaChon?.maMucNguon}
              muiGio={ketQua.muiGio}
            />
            <ChungCuPhuChuThoVuongNguyetBieuQ20Q31 chungCu={ketQua.phuChuThoVuongNguyetBieu} />
            <ChungCuBonYeuToQ5ChoPC31
              chungCu={ketQua.bonYeuToNguonQ5ChoPC31}
              ngayDanSu={ketQua.ngayDanSu}
              muiGio={ketQua.muiGio}
            />
            <ChungCuCanBinhThangHoiQ10
              chungCu={ketQua.binhThangHoiCanKyQ10}
              maMucNguon={ketQua.chiTietMucDaChon?.maMucNguon}
            />
            <ChungCuKyChuyenBietKhongHoaGiaiQ10
              chungCu={
                ketQua.chiTietMucDaChon
                  ? ketQua.chiTietMucDaChon.kyChuyenBietKhongHoaGiaiQ10
                  : ketQua.kyChuyenBietKhongHoaGiaiQ10?.bonNhomViecVaBayDieuKien
              }
            />
            {ketQua.maKhoanQ10BiChanNguon.length > 0 && (
              <p>
                Một số khoản Phô chú Q10 vẫn bị chặn nguồn; việc này không có nghĩa các khoản ấy áp
                dụng cho mọi mục.
              </p>
            )}
            {ketQua.mucDaKhoaTronNguonQ11.length > 0 && (
              <p>
                {ketQua.mucDaKhoaTronNguonQ11.length} mục đã chứng minh trọn điều kiện Nên/Kị nguồn
                gốc Quyển 11 trong ngày:{' '}
                {ketQua.mucDaKhoaTronNguonQ11.map((row, i) => (
                  <span key={row.maMucNguon}>
                    {i ? ', ' : ''}
                    <span lang="zh-Hant">{row.tenHan}</span>
                  </span>
                ))}
                . Đây không phải danh sách ngày tốt: phép cân và ngoại lệ Quyển 10 chưa đủ nguồn.
              </p>
            )}
            {ketQua.mucCoKhoangTiet.length > 0 && (
              <p>
                Có {ketQua.mucCoKhoangTiet.length} mục có khoảng sau/trước tiết khí đã đối chiếu
                điều kiện thời gian; không tính thành chứng cứ Nên gốc toàn mục.
              </p>
            )}
            {ketQua.mucCoCauGhep.length > 0 && (
              <p>
                {ketQua.mucCoCauGhep.length} mục có câu ghép 又…與…併者 chưa khóa toán tử trong
                nhóm; chỉ tra cứu chữ nguồn, không tính thành chứng cứ Nên.
              </p>
            )}
            {ketQua.mucCoCauPhamVi.length > 0 && (
              <div>
                <strong>Các mục có câu điều kiện cho việc con (không phải Nên/Kị đã luận):</strong>
                <ul>
                  {ketQua.mucCoCauPhamVi.map((row) => (
                    <li key={row.maMucNguon}>
                      <span lang="zh-Hant">{row.tenHan}</span> ({row.maMucNguon}):
                      {' ' + row.soCauCoPhamVi + ' câu nguồn có phạm vi, chưa khóa ngữ nghĩa'}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {!ketQua.chiTietMucDaChon ? (
              <ul>
                {ketQua.mucCoChungCuTungRule.map((item) => (
                  <li key={item.maMucNguon}>
                    <strong>{item.tenHan}</strong> ({item.maMucNguon}): {item.soDieuKienNenNguon}{' '}
                    chứng cứ Nên gốc, {item.soDieuKienKyNguon} chứng cứ Kị gốc; chưa phô chú hoặc
                    kết luận
                  </li>
                ))}
              </ul>
            ) : (
              <div>
                <h5>
                  {ketQua.chiTietMucDaChon.tenHan} — {ketQua.chiTietMucDaChon.maMucNguon}
                </h5>
                <p>
                  Điều kiện Nên gốc khớp: {ketQua.chiTietMucDaChon.soDieuKienNenNguon}; điều kiện Kị
                  gốc khớp: {ketQua.chiTietMucDaChon.soDieuKienKyNguon}. Còn{' '}
                  {ketQua.chiTietMucDaChon.soRuleChuaDuPhuongPhap} quy tắc code chưa có phương pháp
                  đọc, {ketQua.chiTietMucDaChon.soRuleChuaDuNguon} quy tắc code chưa đủ nguồn.
                </p>
                {ketQua.ketQuaLuanSachTheoMuc && (
                  <p>
                    <strong>Kết luận Hiệp Kỷ (ba trục):</strong> chưa khóa đủ chứng cứ, chưa phô chú
                    Quyển 10, chưa thể chọn hoặc loại ngày. Bản mã nguồn Q10/Q11:{' '}
                    <code>{ketQua.ketQuaLuanSachTheoMuc.ruleRevision}</code>.
                  </p>
                )}
                <ChungCuLoaiTruSauDangQ10TheoViec
                  chungCu={ketQua.chiTietMucDaChon.loaiTruSauDangQ10TheoViec}
                />
                <ChungCuPhepCanSauDangQ10TheoViec
                  chungCu={ketQua.chiTietMucDaChon.phepCanSauDangGiaDinhQ10TheoViec}
                />
                <ChungCuKyKhongHoaGiaiBoSungQ10TheoViec
                  chungCu={ketQua.chiTietMucDaChon.kyChuyenBietBoSungQ10TheoViec}
                  maMucNguon={ketQua.chiTietMucDaChon.maMucNguon}
                />
                <ChungCuKhongChuNenQ10TheoViec
                  chungCu={ketQua.chiTietMucDaChon.khongChuNenQ10TheoViec}
                  maMucNguon={ketQua.chiTietMucDaChon.maMucNguon}
                />
                <ChungNhanNguonTronMucQ11
                  chungNhan={ketQua.chiTietMucDaChon.chungNhanTronMenhDeNguon}
                />
                <ChungCuCauNguonCoPhamViQ11 menhDe={ketQua.chiTietMucDaChon.menhDeCoPhamVi} />
                <ChungCuCauGhepNguonQ11 menhDe={ketQua.chiTietMucDaChon.menhDeToHop} />
                <ChungCuKhoangTietNguonQ11 chungCu={ketQua.chiTietMucDaChon.khoangTietNguonQ11} />
                <ChungCuPhuDinhNghiMuaVuQ11 chungCu={ketQua.chiTietMucDaChon.phuDinhNghiMuaVuQ11} />
                <ChungCuGioiHanBatTuongQ4 chungCu={ketQua.chiTietMucDaChon.gioiHanBatTuongQ4} />
                <ChungCuRanhMauThuongQ5 chungCu={ketQua.chiTietMucDaChon.ranhMauThuongQ5} />
                <ChungCuThuTuMauThuongQ10 chungCu={ketQua.chiTietMucDaChon.thuTuMauThuongQ10} />
                <ChungCuLienHePhamViQ10Q11
                  lienHe={ketQua.chiTietMucDaChon.lienHeNguonQ10TheoViecCon}
                />
                <ChungCuQuanHePC09PC11Q10Q11
                  lienHe={ketQua.chiTietMucDaChon.lienHeKhongChuNenPC09PC11}
                />
                {[
                  ...ketQua.chiTietMucDaChon.nenNguonTungRule,
                  ...ketQua.chiTietMucDaChon.kyNguonTungRule,
                ].map((rule) => (
                  <p key={rule.maRule}>
                    <strong>
                      {rule.tacDong === 'NEN' ? 'Điều kiện Nên gốc' : 'Điều kiện Kị gốc'}
                    </strong>
                    : {rule.maRule} · {rule.loaiDieuKien}
                    {rule.maYeuTo ? ' · ' + rule.maYeuTo : ''}
                    {' · Đối chiếu chữ Hán (' + rule.chuHanCuaDieuKien.hinhThuc + '): '}
                    <span lang="zh-Hant">{rule.chuHanCuaDieuKien.chuNguonHan}</span>
                    {' (chỉ xác nhận chữ nguồn, chưa đủ phép luận)'}
                    {' · Nguồn: '}
                    {rule.nguonQ11
                      .map(
                        (ref) =>
                          (ref.loaiNguon === 'HAN_BAN' ? 'Hán' : 'Việt') +
                          ' Q' +
                          ref.quyen +
                          (ref.trang ? ', tr.' + ref.trang : '') +
                          (ref.ghiChu ? ' (' + ref.ghiChu + ')' : ''),
                      )
                      .join('; ')}
                  </p>
                ))}
                <p>
                  <strong>Vẫn chưa được kết luận:</strong>{' '}
                  {ketQua.chiTietMucDaChon.lyDoChuaDuKetLuan
                    .map(giaiThichLyDoChanNguonQ11)
                    .join('; ')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
