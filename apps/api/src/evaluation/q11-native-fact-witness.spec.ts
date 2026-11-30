import { describe, expect, it } from 'vitest';

import { DungSuService } from '../activities/activities.service';
import { LoaiCongViec, TacDongDungSu } from '../activities/activity-rule';
import { TinhLichService } from '../calendar/calendar.service';
import { taoThoiDiemGiuaNgayTaiMuiGio } from '../calendar/civil-date-timezone';
import { TinhThoVuongService } from '../calendar/earth-reign.service';
import { TinhTietKhiService } from '../calendar/solar-term.service';
import { DINH_NGHIA_O_PHE } from '../factors/an-tang-factor-definitions';
import { MaYeuTo } from '../factors/domain/factor-code';
import { TinhYeuToNgayService } from '../factors/factors.service';
import { DANH_MUC_73_DUNG_SU_Q11, MucNguonDungSuQ11 } from '../sources/hiep-ky-q11-73-sections';
import { LoaiNguon } from '../sources/source-reference';
import { layChungCuTungRuleNguonQ11 } from './q11-native-fact-witness';

const tietKhi = new TinhTietKhiService();
const lich = new TinhLichService(tietKhi, new TinhThoVuongService(tietKhi));
const factors = new TinhYeuToNgayService();
const dungSu = new DungSuService();
const zone = 'Asia/Ho_Chi_Minh';
const q11 = (n: number) => DANH_MUC_73_DUNG_SU_Q11[n - 1]!;
const dates = () =>
  Array.from({ length: 30 }, (_, i) => '2026-11-' + String(i + 1).padStart(2, '0'));

function ngayThuc(date: string) {
  const instant = taoThoiDiemGiuaNgayTaiMuiGio(date, zone);
  const canChi = lich.tinhCanChiNgay(date);
  const chiThang = lich.tinhChiThangTaiThoiDiem(instant);
  const yeuTo = factors.tinh({
    chiThang,
    canNgay: canChi.can,
    chiNgay: canChi.chi,
    dangThoVuong: false,
  });
  return { canChi, chiThang, yeuTo };
}
const xemMuc = (n: number, date: string) => {
  const day = ngayThuc(date);
  return layChungCuTungRuleNguonQ11(
    q11(n),
    dungSu.layQuyTac(q11(n).maVerticalHienTai!),
    day.yeuTo,
    day.canChi,
  );
};

describe('Q11: chứng cứ Nên/Kị gốc TỪNG rule cho 3 section táng, chưa phải Q10 output', () => {
  it('dùng các section Hán gốc §71/72/73, không nhập làm một việc', () => {
    expect([71, 72, 73].map((n) => q11(n).tenHan)).toEqual(['破土', '安葬', '啓攢']);
    expect([71, 72, 73].map((n) => q11(n).maVerticalHienTai)).toEqual([
      LoaiCongViec.PHA_VO_DAT,
      LoaiCongViec.AN_TANG,
      LoaiCongViec.CAI_TANG_KHAI_TOAN,
    ]);
  });

  it('ngày thật tháng 11/2026: Nên nguyên bản §71=鳴吠/鳴吠對, §72=鳴吠, §73=鳴吠對', () => {
    let observedHowl = false;
    let observedOpposite = false;
    for (const date of dates()) {
      const { yeuTo } = ngayThuc(date);
      const gotHowl = yeuTo.some((x) => x.ma === MaYeuTo.O_PHE);
      const gotOpposite = yeuTo.some((x) => x.ma === MaYeuTo.O_PHE_DOI);
      observedHowl ||= gotHowl;
      observedOpposite ||= gotOpposite;

      const [breakEarth, burial, exhumation] = [71, 72, 73].map((n) => xemMuc(n, date));
      expect(breakEarth!.nenCoChungCu.map((x) => x.maYeuTo).sort()).toEqual(
        [gotHowl ? MaYeuTo.O_PHE : null, gotOpposite ? MaYeuTo.O_PHE_DOI : null]
          .filter((v) => v !== null)
          .sort(),
      );
      expect(burial!.nenCoChungCu.map((x) => x.maYeuTo)).toEqual(gotHowl ? [MaYeuTo.O_PHE] : []);
      expect(exhumation!.nenCoChungCu.map((x) => x.maYeuTo)).toEqual(
        gotOpposite ? [MaYeuTo.O_PHE_DOI] : [],
      );
      for (const r of [breakEarth!, burial!, exhumation!]) {
        expect(r.daKhoaToanBoMucQ11).toBe(false);
        expect(r.tinhTrang).toBe('CHUNG_CU_DUONG_TINH_TUNG_RULE_CHUA_KHOA_PHEP_CAN');
        expect(r).not.toHaveProperty('coNenGoc');
        expect(r).not.toHaveProperty('coKyGoc');
        expect(r).not.toHaveProperty('xepLoai');
        expect(r.soRuleChuaDuPhuongPhap).toBeGreaterThan(0);
        for (const trace of [...r.nenCoChungCu, ...r.kyCoChungCu]) {
          expect(trace.nguonQ11.map((ref) => ref.loaiNguon).sort()).toEqual([
            LoaiNguon.BAN_VIET,
            LoaiNguon.HAN_BAN,
          ]);
          expect(
            trace.nguonQ11.every(
              (ref) => ref.quyen === 11 && ref.daXacMinh && ref.tenGoc === r.tenHan,
            ),
          ).toBe(true);
          expect(trace.nguonYeuTo.every((ref) => ref.daXacMinh)).toBe(true);
          if ([MaYeuTo.O_PHE, MaYeuTo.O_PHE_DOI].some((ma) => ma === trace.maYeuTo)) {
            expect(trace.tacDong).toBe(TacDongDungSu.NEN);
          }
          if (trace.maYeuTo === MaYeuTo.TRONG_NHAT) {
            // Verified Q5 重日 is a Kị of 破土, not part of the 鳴吠 Yi fixture.
            expect(trace.tacDong).toBe(TacDongDungSu.KY);
          }
        }
      }
    }
    expect(observedHowl).toBe(true);
    expect(observedOpposite).toBe(true);
  });

  it('không có matched factor => KHÔNG nói là một ngày không Nên, chỉ không có witness', () => {
    const day = dates().find(
      (date) =>
        !ngayThuc(date).yeuTo.some((x) => [MaYeuTo.O_PHE, MaYeuTo.O_PHE_DOI].includes(x.ma)),
    )!;
    expect(day).toBeDefined();
    const witness = xemMuc(71, day);
    expect(witness.nenCoChungCu).toEqual([]);
    expect(witness.kyCoChungCu).toEqual([]);
    expect(witness.daKhoaToanBoMucQ11).toBe(false);
  });

  it('Q10/Q6 source rule KHÔNG được hóa thành chứng cứ Q11 gốc', () => {
    const date = dates().find((d) => ngayThuc(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE))!;
    const day = ngayThuc(date);
    const rule = dungSu
      .layQuyTac(LoaiCongViec.AN_TANG)
      .find((x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === MaYeuTo.O_PHE)!;
    const fake = {
      ...rule,
      nguon: [...rule.nguon, { ...rule.nguon[0]!, quyen: 10 }],
    };
    // §72 now requires all 24 original-rule witnesses. A forged
    // single-rule Q10 ref is rejected by the WHOLE source contract.
    expect(() => layChungCuTungRuleNguonQ11(q11(72), [fake], day.yeuTo, day.canChi)).toThrow(
      'Mục Q11 đã khóa không còn đúng toàn văn',
    );
  });

  it('factor được trả đúng tên nhưng không khớp ngày Can Chi Q5 => fail closed', () => {
    const date = dates().find((d) => !ngayThuc(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE))!;
    const day = ngayThuc(date);
    const fakeFactor = {
      ma: MaYeuTo.O_PHE,
      loai: DINH_NGHIA_O_PHE.loai,
      tenKhac: [],
      nguon: DINH_NGHIA_O_PHE.nguon,
    };
    expect(() =>
      layChungCuTungRuleNguonQ11(
        q11(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        [...day.yeuTo, fakeFactor],
        day.canChi,
      ),
    ).toThrow('Factor Q5 không khớp bảng Can Chi gốc');
  });

  it('factor nguyên bản thiếu source verified không được tạo positive witness', () => {
    const date = dates().find((d) => ngayThuc(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE))!;
    const day = ngayThuc(date);
    const tampered = day.yeuTo.map((x) =>
      x.ma === MaYeuTo.O_PHE
        ? { ...x, nguon: x.nguon.map((ref) => ({ ...ref, daXacMinh: false })) }
        : x,
    );
    // A falsified unverified Q5 factor cannot silently downgrade
    // §72's complete original text certificate to partial evidence.
    expect(() =>
      layChungCuTungRuleNguonQ11(
        q11(72),
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        tampered,
        day.canChi,
      ),
    ).toThrow('Nguồn Q11 đã khóa toàn mục khác dấu vết');
  });

  it('duplicate Q11 rule / factor cấm tạo hai chứng cứ dương tính cho một identity', () => {
    const date = dates().find((d) => ngayThuc(d).yeuTo.some((x) => x.ma === MaYeuTo.O_PHE))!;
    const day = ngayThuc(date);
    const rule = dungSu
      .layQuyTac(LoaiCongViec.AN_TANG)
      .find((x) => x.dieuKien.loai === 'YEU_TO' && x.dieuKien.ma === MaYeuTo.O_PHE)!;
    expect(() => layChungCuTungRuleNguonQ11(q11(72), [rule, rule], day.yeuTo, day.canChi)).toThrow(
      'Trùng rule Q11',
    );
    const duplicatedFactor = day.yeuTo.find((x) => x.ma === MaYeuTo.O_PHE)!;
    expect(() =>
      layChungCuTungRuleNguonQ11(q11(72), [rule], [...day.yeuTo, duplicatedFactor], day.canChi),
    ).toThrow('Trùng factor Q11');
  });

  it('mục Q11 không có vertical hoặc dùng quy tắc vertical khác: không tạo identity giả', () => {
    const day = ngayThuc('2026-11-29');
    const noVertical: MucNguonDungSuQ11 = q11(12);
    // §12 now certifies its ENTIRE original source TEXT. A batch of
    // foreign An Táng rules must fail closed instead of silently
    // pretending to be a source-only §12 proof with zero traces.
    expect(() =>
      layChungCuTungRuleNguonQ11(
        noVertical,
        dungSu.layQuyTac(LoaiCongViec.AN_TANG),
        day.yeuTo,
        day.canChi,
      ),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
    const noVerticalProof = layChungCuTungRuleNguonQ11(noVertical, [], day.yeuTo, day.canChi);
    expect(noVerticalProof.nenCoChungCu).toEqual([]);
    expect(noVerticalProof.kyCoChungCu).toEqual([]);
    expect(noVerticalProof.chungNhanTronMenhDeNguon).toMatchObject({
      daKhoaVanBanHaiChungBan: true,
      daKhoaToanBoMucQ11TrongNgay: false,
      duocKetLuanNgay: false,
    });
    // Foreign §71 excavation rules must be rejected by complete
    // original §72 安葬 source, not silently treated as absent Yi.
    expect(() =>
      layChungCuTungRuleNguonQ11(
        q11(72),
        dungSu.layQuyTac(LoaiCongViec.PHA_VO_DAT),
        day.yeuTo,
        day.canChi,
      ),
    ).toThrow('Mục Q11 đã khóa không còn đúng toàn văn');
  });
});
