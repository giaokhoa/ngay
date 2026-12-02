import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import { layNguyenVanHanQ11 } from '../api/book';
import { CongYeuCauTraNguon } from '../api/source-reader-request-gate';
import type { NguyenVanHanQ11Api } from '../api/book';
import { xacNhanMucNguonTuDuongDan } from '../api/source-deep-links';

type MucHanQ11 = { maMucNguon: string; tieuDeHan: string };

/**
 * Source-study only: one SELECTED Hán paragraph out of 73, not 73
 * activity evaluators. Does not require a calendar date or DOB.
 */
export function TraNguyenVanHanQ11({
  muc,
  maMucMacDinh,
}: {
  muc: readonly MucHanQ11[];
  maMucMacDinh?: string;
}) {
  // A URL default is derived directly from the current book index.
  // User edits override it; no effect-triggered state reset or extra fetch.
  const [mucNguoiDungChon, setMucNguoiDungChon] = useState<string | null>(null);
  const maMucNguon = mucNguoiDungChon ?? xacNhanMucNguonTuDuongDan(maMucMacDinh ?? '', muc) ?? '';
  const [source, setSource] = useState<NguyenVanHanQ11Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const [gate] = useState(() => new CongYeuCauTraNguon());

  useEffect(() => () => gate.huyYeuCauCu(), [gate]);

  async function traNguyenVan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const signal = gate.moYeuCau();
    setDangTai(true);
    setSource(null);
    setLoi(null);
    try {
      const result = await layNguyenVanHanQ11(maMucNguon, signal);
      if (gate.conHieuLuc(signal)) setSource(result);
    } catch (error) {
      if (gate.conHieuLuc(signal)) {
        setLoi(error instanceof Error ? error.message : 'Không tải được nguyên văn Hán');
      }
    } finally {
      if (gate.conHieuLuc(signal)) {
        setDangTai(false);
        gate.ketThuc(signal);
      }
    }
  }

  return (
    <section className="lk-han-source-reader" aria-labelledby="lk-q11-han-heading">
      <h4 id="lk-q11-han-heading">Đọc nguyên văn Nên/Kị Quyển 11 (Hán bản)</h4>
      <p>
        Tra nội dung sách độc lập với ngày cụ thể. Nguồn Hán WYG đã được ghim đúng 73 mục;
        <strong> chưa phải đối chiếu đầy đủ bản Việt và chưa phô chú Quyển 10</strong>. Nguyên văn
        không phải một lời khuyên chọn ngày.
      </p>
      <form className="bo-chon-chung-cu-q11" onSubmit={traNguyenVan}>
        <label htmlFor="muc-han-q11">Mục nguyên thư</label>
        <select
          id="muc-han-q11"
          required
          value={maMucNguon}
          onChange={(event) => {
            gate.huyYeuCauCu();
            setDangTai(false);
            setMucNguoiDungChon(event.target.value);
            setSource(null);
            setLoi(null);
          }}
        >
          <option value="">Chọn một trong 73 mục</option>
          {muc.map((item) => (
            <option key={item.maMucNguon} value={item.maMucNguon}>
              {item.maMucNguon} · {item.tieuDeHan}
            </option>
          ))}
        </select>
        <button type="submit" disabled={dangTai || !maMucNguon}>
          {dangTai ? 'Đang đọc nguồn…' : 'Đọc nguyên văn Hán'}
        </button>
      </form>
      <div aria-live="polite">
        {loi && <p role="alert">{loi}</p>}
        {source && (
          <div className="lk-q11-han-source-result">
            <h5>
              <span lang="zh-Hant">{source.tieuDeHan}</span> · {source.trangHanMoDau}
            </h5>
            {source.nenHan ? (
              <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
                {source.nenHan}
              </p>
            ) : (
              <p>
                <strong>Không có dòng 宜 riêng trong mục Hán này.</strong> Không được suy ra mọi
                ngày đều xấu. Nguyên thư có lời kết chung cần đọc cùng mục.
              </p>
            )}
            <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
              {source.kyHan}
            </p>
            {source.ghiChuCuoiQuyenHan && (
              <div>
                <strong>Lời kết chung ở cuối Quyển 11:</strong>
                <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
                  {source.ghiChuCuoiQuyenHan}
                </p>
              </div>
            )}
            {source.dauHieuNguPhapGoc.length > 0 && (
              <div>
                <strong>Dấu hiệu điều kiện/ngữ pháp trong nguyên văn (chưa có oracle):</strong>
                <ul>
                  {source.dauHieuNguPhapGoc.map((evidence) => (
                    <li key={evidence.phia + '-' + evidence.loai + '-' + evidence.viTri}>
                      {
                        (
                          {
                            TO_HOP_DIEU_KIEN_VOI_NHAU: 'Điều kiện phải cùng hiện',
                            GIOI_HAN_CHI_RIENG_VIEC: 'Chỉ một việc thuộc phạm vi câu',
                            SAU_THO_VUONG: 'Mốc sau Thổ vượng',
                            KHOANG_TIET_KHI: 'Khoảng giữa hai tiết khí',
                            GHI_CHU_CHIEU_Q10: 'Dẫn chiếu Phô chú Quyển 10',
                            KHONG_CO_DONG_NEN_RIENG: 'Không có dòng Nên riêng; đọc lời kết',
                            KHONG_CO_DONG_KI_RIENG: 'Nguồn ghi Kị không',
                          } as const
                        )[evidence.loai]
                      }
                      : <span lang="zh-Hant">{evidence.chuHanNguon}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p>
              Đây chỉ là chữ Hán nguyên bản, không phải các điều kiện đã luận đủ cho một ngày. Phần
              văn bản và cách hiểu từ bản Việt, phép cân cát-hung và ngoại lệ Quyển 10 vẫn phải đối
              chiếu riêng.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
