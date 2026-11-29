import { Controller, Get } from '@nestjs/common';

import { DungSuService } from '../activities/activities.service';
import { kiemKeRuleNguonQ11 } from '../evaluation/q11-source-coverage-audit';
import { DANH_MUC_73_DUNG_SU_Q11 } from './hiep-ky-q11-73-sections';
import { MUC_NGUON_PHO_CHU_Q10 } from './hiep-ky-q10-pho-chu';

/**
 * This is CODE IMPLEMENTATION metadata, never a complete-book rule count,
 * raw-knowledge endpoint, date oracle, or selection capability.
 */
export interface DongKiemKeMaNguonCongKhaiQ11 {
  maMucNguon: string;
  tenHan: string;
  so: number;
  coCrosswalk: boolean;
  soRuleTrongCode: number;
  soRuleCoNguonQ11DaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocNguonQ11TrongCode: number;
  trangThai: 'CHUA_CO_CROSSWALK' | 'CO_CROSSWALK_CHUA_DU_73_MUC_ORACLE';
}

export interface KiemKeNguonCongKhaiQ10Q11 {
  quyen: 11;
  phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT';
  soMuc: 73;
  soMucCoCrosswalk: number;
  soMucChuaCrosswalk: number;
  soRuleTongTrongCode: number;
  soRuleQ11GocDaKhoaTrongCode: number;
  soRuleCoPhepDocTrongCode: number;
  soRuleChuaPhepDocTrongCode: number;
  soRuleKhongThuocQ11GocTrongCode: number;
  q10: {
    soKhoanGoc: 31;
    soKhoanDaCoOracleDayDu: number;
    maKhoanBiChanNguon: readonly string[];
  };
  muc: readonly DongKiemKeMaNguonCongKhaiQ11[];
}

@Controller('book/volumes/11')
export class TrangThaiTrienKhaiNguonController {
  constructor(private readonly dungSu: DungSuService) {}

  @Get('code-evidence-audit')
  kiemKe(): KiemKeNguonCongKhaiQ10Q11 {
    const audit = kiemKeRuleNguonQ11(this.dungSu);
    if (audit.soMucGoc !== 73 || audit.theoMuc.length !== 73) {
      throw new Error('Chưa có kiểm kê đúng 73 mục Q11 gốc');
    }
    if (MUC_NGUON_PHO_CHU_Q10.length !== 31) {
      throw new Error('Ma trận 31 khoản Q10 chưa có nguồn tương ứng');
    }
    const muc = DANH_MUC_73_DUNG_SU_Q11.map((source, i): DongKiemKeMaNguonCongKhaiQ11 => {
      const row = audit.theoMuc[i];
      if (!row || row.maMucNguon !== source.maMucNguon || row.tenHan !== source.tenHan) {
        throw new Error('Chỉ mục kiểm kê Q11 không khớp nguồn nguyên thư');
      }
      return {
        maMucNguon: source.maMucNguon,
        tenHan: source.tenHan,
        so: source.so,
        coCrosswalk: row.maVerticalHienTai !== null,
        soRuleTrongCode: row.soRuleTrongCode,
        soRuleCoNguonQ11DaKhoaTrongCode: row.soRuleCoNguonQ11DaKhoa,
        soRuleCoPhepDocTrongCode: row.soRuleCoPhepDocTungDieuKien,
        soRuleChuaPhepDocTrongCode: row.maRuleChuaCoPhepDoc.length,
        soRuleKhongThuocNguonQ11TrongCode: row.maRuleKhongThuocNguonQ11.length,
        trangThai: row.trangThai,
      };
    });
    return {
      quyen: 11,
      phamVi: 'KIEM_KE_CODE_SOURCE_ONLY_KHONG_PHAI_DO_PHU_SACH_HAY_NGAY_TOT',
      soMuc: 73,
      soMucCoCrosswalk: audit.soMucCoCrosswalk,
      soMucChuaCrosswalk: audit.soMucChuaCrosswalk,
      soRuleTongTrongCode: audit.soRuleTongTrongCode,
      soRuleQ11GocDaKhoaTrongCode: audit.soRuleDaKhoaNguonQ11TrongCode,
      soRuleCoPhepDocTrongCode: audit.soRuleDaCoPhepDocDieuKien,
      soRuleChuaPhepDocTrongCode: audit.soRuleChuaCoPhepDocDieuKien,
      soRuleKhongThuocQ11GocTrongCode: audit.soRuleKhongThuocNguonQ11,
      q10: {
        soKhoanGoc: 31,
        soKhoanDaCoOracleDayDu: MUC_NGUON_PHO_CHU_Q10.filter(
          (clause) => clause.trangThai === 'DA_TEST_ORACLE' && clause.maOracleTests?.length,
        ).length,
        maKhoanBiChanNguon: MUC_NGUON_PHO_CHU_Q10.filter(
          (clause) => clause.trangThai === 'BI_CHAN_NGUON',
        ).map((clause) => clause.ma),
      },
      muc,
    };
  }
}
