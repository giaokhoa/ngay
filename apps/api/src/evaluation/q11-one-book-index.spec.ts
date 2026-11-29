import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { TinhLichService } from '../calendar/calendar.service';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { lapChiMucChungCuNguonQ11, layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const term = new TinhTietKhiService();
const lich = new TinhLichService(term, new TinhThoVuongService(term));
const factors = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const dates = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));

function sourceFacts(date: string) {
  const canChi = lich.tinhCanChiNgay(date);
  const chiThang = lich.tinhChiThangTaiThoiDiem(taoThoiDiemGiuaNgayTaiMuiGio(date, zone));
  const yeuTo = factors.tinh({
    chiThang,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, yeuTo };
}

const oneDate = (date: string) => {
  const { canChi, yeuTo } = sourceFacts(date);
  return lapChiMucChungCuNguonQ11(dungSu, yeuTo, canChi);
};
const find = (result: ReturnType<typeof oneDate>, n: number) =>
  result.theoMuc.find((x) => x.maMucNguon === 'Q11:SECTION_' + String(n).padStart(2, '0'));

describe('D4: một Q11 index 73 sections, hai hướng tra cứu trên witness nguồn dương tính', () => {
  it('duy trì 73 sections Hán theo nguyên thứ tự, 38 crosswalk cũ / 35 chưa có rule', () => {
    const index = oneDate('2026-11-29');
    expect(index.theoMuc).toHaveLength(73);
    expect(index.theoMuc.map((x) => x.maMucNguon)).toEqual(
      DANH_MUC_73_DUNG_SU_Q11.map((x) => x.maMucNguon),
    );
    expect(index.maMucChuaCoNguonRule).toHaveLength(35);
    expect(index.maMucChuaCoNguonRule).toContain('Q11:SECTION_12');
    expect(index.maMucChuaCoNguonRule).toContain('Q11:SECTION_56');
    expect(index.maMucChuaCoNguonRule).toContain('Q11:SECTION_58');
    expect(index.maMucChuaCoNguonRule).not.toContain('Q11:SECTION_71');
    expect(index.maMucChuaCoNguonRule).not.toContain('Q11:SECTION_72');
    expect(index.maMucChuaCoNguonRule).not.toContain('Q11:SECTION_73');
    expect(index.phamVi).toBe('Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION');
    expect(index).not.toHaveProperty('ngayTot');
    expect(index).not.toHaveProperty('xepLoai');
  });

  it('35 section chưa có rule, kể cả Tuyên/Bố, không tự sinh Nên hoặc Kị', () => {
    const index = oneDate('2026-11-29');
    for (const id of index.maMucChuaCoNguonRule) {
      const proof = index.theoMuc.find((x) => x.maMucNguon === id);
      expect(proof).toBeDefined();
      expect(proof?.nenCoChungCu).toEqual([]);
      expect(proof?.kyCoChungCu).toEqual([]);
      expect(proof?.daKhoaToanBoMucQ11).toBe(false);
    }
    expect(find(index, 12)?.nenCoChungCu).toEqual([]);
    expect(find(index, 13)?.nenCoChungCu).toEqual([]);
    expect(find(index, 56)?.nenCoChungCu).toEqual([]);
  });

  it('ngày → hoạt động chỉ nêu source-positive witness, không nêu danh sách ngày tốt', () => {
    const date = dates().find((d) => sourceFacts(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE))!;
    expect(date).toBeDefined();
    const index = oneDate(date);
    expect(index.maMucCoNenChungCu).toContain('Q11:SECTION_71');
    expect(index.maMucCoNenChungCu).toContain('Q11:SECTION_72');
    expect(index.maMucCoNenChungCu).not.toContain('Q11:SECTION_12');
    expect(find(index, 71)?.nenCoChungCu.some((x) => x.maYeuTo === MaYeuTo.O_PHE)).toBe(true);
    expect(find(index, 72)?.nenCoChungCu.some((x) => x.maYeuTo === MaYeuTo.O_PHE)).toBe(true);
    expect(index.theoMuc.every((x) => x.daKhoaToanBoMucQ11 === false)).toBe(true);
    expect(index).not.toHaveProperty('coNen');
  });

  it('hoạt động → ngày: lọc lại CÙNG witness qua nhiều ngày, không chạy evaluator mới', () => {
    const withProof = dates().filter((d) =>
      oneDate(d).maMucCoNenChungCu.includes('Q11:SECTION_72'),
    );
    const withFactor = dates().filter((d) =>
      sourceFacts(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE),
    );
    expect(withProof).toEqual(withFactor);
    expect(withProof.length).toBeGreaterThan(0);
    // A date without this particular rule match is NOT certified unsuitable.
    const emptyDay = dates().find((d) => !withProof.includes(d))!;
    const noWitness = find(oneDate(emptyDay), 72);
    expect(noWitness?.nenCoChungCu).toEqual([]);
    expect(noWitness?.daKhoaToanBoMucQ11).toBe(false);
  });

  it('định danh và chứng cứ cùng nguồn giữa index 73 và phép đọc một mục', () => {
    const date = dates().find((d) => sourceFacts(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE_DOI))!;
    expect(date).toBeDefined();
    const data = sourceFacts(date);
    const index = lapChiMucChungCuNguonQ11(dungSu, data.yeuTo, data.canChi);
    for (const n of [71, 72, 73]) {
      const muc = DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
      const one = layChungCuTungRuleNguonQ11(
        muc,
        dungSu.layQuyTac(muc.maVerticalHienTai!),
        data.yeuTo,
        data.canChi,
      );
      expect(find(index, n)).toEqual(one);
    }
    expect(find(index, 73)?.nenCoChungCu.some((x) => x.maYeuTo === MaYeuTo.O_PHE_DOI)).toBe(true);
  });

  it('truy xuất index không được thay đổi dữ kiện factor gốc', () => {
    const day = sourceFacts('2026-11-29');
    const json = JSON.stringify(day.yeuTo);
    const result = lapChiMucChungCuNguonQ11(dungSu, day.yeuTo, day.canChi);
    expect(JSON.stringify(day.yeuTo)).toBe(json);
    expect(
      result.theoMuc.every(
        (r) => r.tinhTrang === 'CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN',
      ),
    ).toBe(true);
  });
});
