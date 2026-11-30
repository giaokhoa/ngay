import { useEffect, useRef, useState } from 'react';

import { layChungCuTuongChuQ33, type ChungCuTuongChuQ33Api } from '../api/q33-source-evidence';
import {
  traPhamViNguonTuTaoQ33,
  type KetQuaPhanLoaiTuTaoQ33Api,
  type YeuCauPhanLoaiTuTaoQ33,
} from '../api/q33-construction-scope';

/**
 * D8: read original Q33 textual evidence; the input is a row of the BOOK,
 * not a person's year of birth or a request to select a date.
 */
export function TraBangTuongChuQ33() {
  const [nguon, setNguon] = useState<ChungCuTuongChuQ33Api | null>(null);
  const [dongDangXem, setDongDangXem] = useState(0);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const active = useRef<AbortController | null>(null);
  const sourceScopeRequest = useRef<AbortController | null>(null);
  const [loaiTuTao, setLoaiTuTao] = useState<'LAM_MOI' | 'SUA_NHA_DANG_O'>('LAM_MOI');
  const [viTri, setViTri] = useState<'CHUA_RO' | 'PHIA_SAU' | 'PHIA_TRUOC' | 'KHAC'>('CHUA_RO');
  const [nhaHaiPhia, setNhaHaiPhia] = useState(false);
  const [ketQuaTuTao, setKetQuaTuTao] = useState<KetQuaPhanLoaiTuTaoQ33Api | null>(null);
  const [loiTuTao, setLoiTuTao] = useState<string | null>(null);
  const [dangTraNguon, setDangTraNguon] = useState(false);

  useEffect(
    () => () => {
      active.current?.abort();
      sourceScopeRequest.current?.abort();
    },
    [],
  );

  function datLaiTraCuuTuTao() {
    sourceScopeRequest.current?.abort();
    setKetQuaTuTao(null);
    setLoiTuTao(null);
    setDangTraNguon(false);
  }

  async function traMenhDeTuTao() {
    if (!nguon) return;
    sourceScopeRequest.current?.abort();
    const controller = new AbortController();
    sourceScopeRequest.current = controller;
    setKetQuaTuTao(null);
    setLoiTuTao(null);
    setDangTraNguon(true);
    const input: YeuCauPhanLoaiTuTaoQ33 =
      loaiTuTao === 'LAM_MOI'
        ? { loai: 'LAM_MOI' }
        : {
            loai: 'SUA_NHA_DANG_O',
            ...(viTri === 'CHUA_RO' ? {} : { viTriTuSua: viTri }),
            nhaHaiPhia,
          };
    try {
      const result = await traPhamViNguonTuTaoQ33(input, nguon, controller.signal);
      if (!controller.signal.aborted) setKetQuaTuTao(result);
    } catch (error) {
      if (!controller.signal.aborted) {
        setLoiTuTao(error instanceof Error ? error.message : 'Không đọc được ngữ cảnh tu tạo Q33');
      }
    } finally {
      if (!controller.signal.aborted) setDangTraNguon(false);
    }
  }

  async function docNguon() {
    datLaiTraCuuTuTao();
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setLoi(null);
    setNguon(null);
    setDangTai(true);
    setDongDangXem(0);
    try {
      const value = await layChungCuTuongChuQ33(controller.signal);
      if (!controller.signal.aborted) setNguon(value);
    } catch (error) {
      if (!controller.signal.aborted) {
        setLoi(error instanceof Error ? error.message : 'Không đọc được bản Q33');
      }
    } finally {
      if (!controller.signal.aborted) setDangTai(false);
    }
  }

  const row = nguon?.bang60Cap[dongDangXem] ?? null;

  return (
    <section className="lk-han-source-reader" aria-labelledby="lk-q33-source-heading">
      <h4 id="lk-q33-source-heading">Đối chiếu bảng tương chủ Quyển 33</h4>
      <p>
        Đọc 60 cặp Can Chi theo bảng gốc Việt–Hán và bốn mệnh đề đứng trước bảng. Đây là
        <strong> chứng cứ nguyên thư, không phải phép chọn ngày</strong>. Không yêu cầu ngày sinh,
        năm sinh hoặc góc hướng la bàn của người dùng.
      </p>
      <button type="button" onClick={docNguon} disabled={dangTai}>
        {dangTai ? 'Đang đọc nguồn Q33…' : 'Đọc bảng nguyên thư Q33'}
      </button>
      <div aria-live="polite">
        {loi && <p role="alert">Không kiểm tra được nguồn Q33: {loi}</p>}
        {nguon && (
          <div className="lk-q11-han-source-result">
            <p>
              <strong>
                {nguon.soDongDaDoiChieuHan} / {nguon.soDongBangViet}
              </strong>{' '}
              cặp đã đối chiếu Hán; <strong>0</strong> cặp được phép kết luận ngày. Hán Quyển 33, tờ
              WYG_032-38b–39b; Việt Tập II trang in 739–740.
            </p>
            <p>
              <small>
                Phiên bản kho nguồn: {nguon.phienBanKhoNguon.slice(-16)} (đuôi SHA-256, không phải
                chứng nhận oracle ngày)
              </small>
            </p>
            <label htmlFor="lk-q33-source-pair">Chọn một dòng in trong nguyên thư</label>
            <select
              id="lk-q33-source-pair"
              value={dongDangXem}
              onChange={(event) => setDongDangXem(Number(event.target.value))}
            >
              {nguon.bang60Cap.map((item, i) => (
                <option key={item.namSinhCanChi} value={i}>
                  {i + 1}. {item.namSinhCanChi} → {item.canChiDuocNeuLaKi}
                </option>
              ))}
            </select>
            {row && (
              <div className="lk-scope" aria-live="polite">
                <h5>
                  Bản Việt: {row.namSinhCanChi} → {row.canChiDuocNeuLaKi}
                </h5>
                <p>
                  Tập II trang in {row.trangInViet} / trang PDF {row.trangPdfViet}. Trạng thái: đã
                  đối chiếu từng cặp trong Hán bản.
                </p>
                <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
                  {row.doiChieuHan?.trichHan}
                </p>
                <p>Hán: {row.doiChieuHan?.folio} · không phải kết luận Nên/Kị toàn ngày.</p>
              </div>
            )}
            <details>
              <summary>Bốn mệnh đề nằm trước bảng — giới hạn và khác biệt hai bản</summary>
              <ol>
                {nguon.menhDeTruocBang.map((item) => (
                  <li key={item.id}>
                    <strong>{item.tenViet}</strong>
                    <p lang="zh-Hant">{item.trichHan.join(' … ')}</p>
                    <small>
                      {item.phamVi === 'RIENG_AN_TANG'
                        ? 'Phạm vi: riêng an táng'
                        : item.phamVi === 'NAM_THANG_NGAY_GIO'
                          ? 'Phạm vi văn bản: năm, tháng, ngày, giờ'
                          : 'Phạm vi: vì sao bảng 60 không liệt kê hai loại xung khác'}
                      {item.trangThaiDoiChieu === 'HAN_NOI_RO_HON_BAN_VIET'
                        ? ' · Bản Hán diễn đạt rõ hơn bản Việt'
                        : ''}
                    </small>
                  </li>
                ))}
              </ol>
            </details>
            <details>
              <summary>Tám mệnh đề tu tạo — khai sơn, tu sơn, tu hướng và Trung cung</summary>
              <p>
                Bản Việt Tập II trang in 742–743, Hán Quyển 33 WYG_032-39b–40b. Đây là điều kiện đọc
                sách, không phải phép tính ngày cát/hung.
              </p>
              <ol>
                {nguon.menhDeTuTao.map((item) => (
                  <li key={item.id}>
                    <strong>{item.ten}</strong>
                    <p>{item.dieuKienNguon}</p>
                    <p lang="zh-Hant">{item.trichHan}</p>
                    <small>
                      Tập II trang {item.trangViet} / PDF {item.trangPdfViet} · Hán {item.trangHan}{' '}
                      · Chưa đủ oracle chọn ngày
                    </small>
                  </li>
                ))}
              </ol>
            </details>
            <details>
              <summary>Tra mệnh đề xây mới hoặc tu sửa — không chọn ngày</summary>
              <p>
                Chọn bối cảnh <strong>để đọc đúng câu gốc Quyển 33</strong>, không phải tính hướng
                tốt, ngày tốt hoặc nhập thông tin tuổi/ngày sinh.
              </p>
              <label htmlFor="lk-q33-construction-kind">Loại công việc trên thực tế</label>
              <select
                id="lk-q33-construction-kind"
                value={loaiTuTao}
                onChange={(event) => {
                  datLaiTraCuuTuTao();
                  setLoaiTuTao(event.target.value as 'LAM_MOI' | 'SUA_NHA_DANG_O');
                }}
              >
                <option value="LAM_MOI">Xây mới / khai sơn lập hướng</option>
                <option value="SUA_NHA_DANG_O">Sửa nhà đang sử dụng</option>
              </select>
              {loaiTuTao === 'SUA_NHA_DANG_O' && (
                <>
                  <label htmlFor="lk-q33-construction-location">Chỗ sửa nằm ở đâu?</label>
                  <select
                    id="lk-q33-construction-location"
                    value={viTri}
                    onChange={(event) => {
                      datLaiTraCuuTuTao();
                      setViTri(event.target.value as typeof viTri);
                    }}
                  >
                    <option value="CHUA_RO">Chưa xác định vị trí — chưa đủ ngữ cảnh</option>
                    <option value="PHIA_SAU">Phía sau nhà cũ (tu sơn)</option>
                    <option value="PHIA_TRUOC">Phía trước nhà cũ (tu hướng)</option>
                    <option value="KHAC">Vị trí khác — cần xác minh thêm</option>
                  </select>
                  <label htmlFor="lk-q33-construction-central">
                    <input
                      id="lk-q33-construction-central"
                      type="checkbox"
                      checked={nhaHaiPhia}
                      onChange={(event) => {
                        datLaiTraCuuTuTao();
                        setNhaHaiPhia(event.target.checked);
                      }}
                    />
                    Cả trước và sau chỗ sửa đều có nhà (xét thêm Trung cung)
                  </label>
                </>
              )}
              <button type="button" onClick={traMenhDeTuTao} disabled={dangTraNguon}>
                {dangTraNguon ? 'Đang đối chiếu mệnh đề sách…' : 'Tra những mệnh đề sách cần đọc'}
              </button>
              <div aria-live="polite">
                {loiTuTao && <p role="alert">Không kiểm được mệnh đề tu tạo: {loiTuTao}</p>}
                {ketQuaTuTao && (
                  <div>
                    <p>
                      <strong>Trạng thái nguồn: {ketQuaTuTao.tinhHuongNguon}</strong>. Số câu cần
                      đọc: {ketQuaTuTao.soMenhDePhaiDoc}.
                    </p>
                    {ketQuaTuTao.thieuNguCanh.length > 0 && (
                      <p role="note">
                        Còn thiếu vị trí tu sửa thực tế. Không tự chọn tu sơn hoặc tu hướng.
                      </p>
                    )}
                    <ol>
                      {ketQuaTuTao.menhDeNguonPhaiDoc.map((item) => (
                        <li key={item.id}>
                          <strong>{item.ten}</strong>
                          <p>{item.dieuKienNguon}</p>
                          <p lang="zh-Hant">{item.trichHan}</p>
                          <small>
                            Việt trang {item.trangViet} / PDF {item.trangPdfViet}; Hán{' '}
                            {item.trangHan}
                          </small>
                        </li>
                      ))}
                    </ol>
                    <p role="note">
                      Cần thêm chứng cứ Q2/Q3/Q8/Q10 và hướng thực tế trước khi xem xét điều kiện
                      ngày. <strong>Không được phép kết luận Nên/Kị hoặc chọn ngày.</strong>
                    </p>
                  </div>
                )}
              </div>
            </details>
            <details>
              <summary>Tám mệnh đề tu phương — ba nhóm nguồn và điều kiện loại trừ</summary>
              <p>
                Tập II trang in 744–745/PDF 747–748, Hán bản 論修山 WYG_032-40b–42a. Chưa có oracle
                để tính một phương hoặc một ngày là tốt/xấu.
              </p>
              <ol>
                {nguon.menhDeTuPhuong.map((item) => (
                  <li key={item.id}>
                    <strong>{item.ten}</strong>
                    <p>{item.tomTatPhanBiet}</p>
                    <p lang="zh-Hant">{item.trichHan}</p>
                    <small>
                      Nhóm đọc: {item.nhom} · Trang in {item.trangInViet}, PDF {item.trangPdfViet},
                      Hán {item.folio} · Không cấp quyền chọn ngày
                    </small>
                  </li>
                ))}
              </ol>
            </details>
            <p role="note">
              <strong>Không có trong bảng không đồng nghĩa an toàn.</strong>{' '}
              {nguon.gioiHan.join(' · ')}. Chưa có oracle Q10/Q11 và kiểm chứng ngoại lệ đủ để phán
              chọn ngày.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
