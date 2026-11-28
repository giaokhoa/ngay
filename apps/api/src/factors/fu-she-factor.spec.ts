import { describe, expect, it } from 'vitest';

import { DiaChi } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { MaYeuTo } from './domain/factor-code';
import { TinhYeuToNgayService } from './factors.service';

const service = new TinhYeuToNgayService();

describe('PHUC_XA calendar factor', () => {
  it('chỉ sinh PHUC_XA khi typed calendar flag bật', () => {
    const base = {
      chiThang: DiaChi.NGO,
      canNgay: ThienCan.CANH,
      chiNgay: DiaChi.DAN,
      dangThoVuong: false,
    };
    expect(service.tinh({ ...base, ngayPhucXa: true }).some((x) => x.ma === MaYeuTo.PHUC_XA)).toBe(
      true,
    );
    expect(service.tinh({ ...base, ngayPhucXa: false }).some((x) => x.ma === MaYeuTo.PHUC_XA)).toBe(
      false,
    );
  });
});
