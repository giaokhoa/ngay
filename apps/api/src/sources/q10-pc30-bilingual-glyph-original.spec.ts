import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { MaYeuTo } from '../factors/domain/factor-code';
import { DIEU_LE_PHO_CHU_Q10, MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';
import { laySaiKhacNguonHan } from './han-source-discrepancies';

describe('Q10 PC30 direct bilingual mismatch: Vietnamese Nguyệt kiến != Hán 月厭', () => {
  it('pins Hán WYG_010-77a original characters and exact source hash', () => {
    const han = readFileSync(resolve(process.cwd(), 'src/sources/source-archive/KR3g0051_010.txt'));
    expect(createHash('sha256').update(han).digest('hex')).toBe(
      '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    );
    const literal = han.toString('utf8').replace(/[¶\s\u3000]/g, '');
    expect(literal).toContain('WYG_010-77a>凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日');
    expect(DIEU_LE_PHO_CHU_Q10[29]?.nguyenVanHan).toBe(
      '凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日',
    );
    expect(DIEU_LE_PHO_CHU_Q10[29]?.nguyenVanHan).not.toContain('月建');
  });

  it('locks independently read Vietnamese page 837/PDF 844, without rewriting it as Nguyệt Yếm', () => {
    // Transcribed by direct visual reading of user PDF Tập I 1-based PDF page 844.
    const vietPrinted =
      'Phàm là ngày Tuế bạc, Trục trận nên làm việc gì cứ nơi theo chỗ kị của Nguyệt kiến mà xóa bỏ, chỗ kị vẫn theo ngày đó.';
    expect(vietPrinted).toContain('kị của Nguyệt kiến mà xóa bỏ');
    expect(vietPrinted).not.toContain('Nguyệt Yếm');
    expect(MaYeuTo.NGUYET_KIEN).not.toBe(MaYeuTo.NGUYET_YEM);
    const source = MUC_NGUON_PHO_CHU_Q10[29]!;
    expect(source).toMatchObject({
      ma: 'Q10:PHO_CHU_30',
      trangThai: 'BI_CHAN_NGUON',
      saiKhacIds: ['Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM'],
    });
    const mismatch = laySaiKhacNguonHan(source.saiKhacIds![0]!)!;
    expect(mismatch.moTa).toContain('trang in 837 / PDF 844');
    expect(mismatch.chinhSachProduction).toContain('không sửa bản Việt thành Yếm');
    expect(source.maOracleTests).toBeUndefined();
  });
});
