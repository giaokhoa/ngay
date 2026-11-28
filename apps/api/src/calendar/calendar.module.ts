import { Module } from '@nestjs/common';

import { LichCongKhaiController } from './calendar-public.controller';
import { TinhLichService } from './calendar.service';
import { TinhThoVuongService } from './earth-reign.service';
import { TinhTietKhiService } from './solar-term.service';

@Module({
  controllers: [LichCongKhaiController],
  providers: [TinhTietKhiService, TinhThoVuongService, TinhLichService],
  exports: [TinhLichService],
})
export class LichModule {}
