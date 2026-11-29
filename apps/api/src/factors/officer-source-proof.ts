import { DiaChi } from '../calendar/domain/earthly-branch';
import { tinhThapNhiTruc } from '../calendar/twelve-officer';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { YeuToNgay } from './domain/day-factor';
import { DacTaNguonYeuToTheoTrucQ11 } from './q11-officer-verified-registry';

/**
 * Independent source-fact check using the SAME Q4 twelve-officer table as
 * the calendar kernel. Hán Q4 factor identity + Việt/Hán refs must match.
 * The registry and service cannot certify a whole date with month-changing Jie.
 */
export function kiemTraYeuToTheoTrucDaKhoa(
  spec: DacTaNguonYeuToTheoTrucQ11,
  yeuTo: readonly YeuToNgay[],
  chiThang: DiaChi,
  chiNgay: DiaChi,
): { coYeuTo: boolean; nguonYeuTo: readonly ThamChieuNguon[]; daKhoaNguon: boolean } {
  const defs = spec.danhMuc.filter((row) => row.ma === spec.ma);
  if (defs.length !== 1) throw new Error('Nguồn Q4 Trực không duy nhất: ' + spec.ma);
  const definition = defs[0]!;
  const truc = tinhThapNhiTruc(chiThang, chiNgay);
  const coYeuTo = definition.viTri.some(
    (position) =>
      position.truc === truc &&
      (!position.chiThangApDung || position.chiThangApDung.includes(chiThang)),
  );
  const found = yeuTo.filter((factor) => factor.ma === spec.ma);
  if (found.length > 1) throw new Error('Nguồn Q4 Trực trùng factor: ' + spec.ma);
  if (Boolean(found[0]) !== coYeuTo) {
    throw new Error('Nguồn Q4 Trực không khớp bảng Kiến trừ: ' + spec.ma);
  }

  const nguonYeuTo = definition.nguon;
  const daKhoaNguon =
    nguonYeuTo.length >= 2 &&
    nguonYeuTo.every(
      (ref) => ref.daXacMinh && ref.quyen === spec.quyen && ref.tenGoc === spec.tenHan,
    ) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.HAN_BAN) &&
    nguonYeuTo.some((ref) => ref.loaiNguon === LoaiNguon.BAN_VIET) &&
    (found.length === 0 || JSON.stringify(found[0]!.nguon) === JSON.stringify(nguonYeuTo));
  return { coYeuTo, nguonYeuTo, daKhoaNguon };
}
