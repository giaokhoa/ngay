import { DiaChi } from '../calendar/domain/earthly-branch';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';
import { YeuToNgay } from './domain/day-factor';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoChiThang } from './factor-definition';

/**
 * One Q4/Q6 source-fact verifier for all monthly-branch factor witnesses.
 * The factor registry has its own pinned Hán oracle; provider and registered
 * table MUST agree. Only matching, source-verified facts can activate Q10.
 */
export function kiemTraYeuToTheoChiThangDaKhoa(
  spec: {
    ma: MaYeuTo;
    ten: string;
    quyen: number;
    tenHan: string;
    danhMuc: readonly DinhNghiaYeuToTheoChiThang[];
  },
  yeuTo: readonly YeuToNgay[],
  chiThang: DiaChi,
  chiNgay: DiaChi,
): { coYeuTo: boolean; nguonYeuTo: readonly ThamChieuNguon[]; daKhoaNguon: boolean } {
  const definitions = spec.danhMuc.filter((row) => row.ma === spec.ma);
  if (definitions.length !== 1) {
    throw new Error('Nguồn ' + spec.ten + ' Q' + spec.quyen + ' không duy nhất');
  }
  const definition = definitions[0]!;
  const found = yeuTo.filter((row) => row.ma === spec.ma);
  if (found.length > 1) throw new Error('Nguồn ' + spec.ten + ' bị khai báo trùng');

  const coYeuTo = definition.chiNgayTheoChiThang[chiThang].includes(chiNgay);
  if ((found.length === 1) !== coYeuTo) {
    throw new Error('Nguồn ' + spec.ten + ' không khớp bảng Q' + spec.quyen + ' đã đối chiếu');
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
