import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TraBangTuongChuQ33 } from './q33-source-explorer';

afterEach(() => vi.unstubAllGlobals());

describe('D8 Q33 source reader UI mounted under existing original book catalogue', () => {
  it('renders a single source action, no person DOB, no instant good/bad day score', () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    const html = renderToStaticMarkup(<TraBangTuongChuQ33 />);
    expect(html).toContain('Đối chiếu bảng tương chủ Quyển 33');
    expect(html).toContain('Đọc bảng nguyên thư Q33');
    expect(html).toContain('chứng cứ nguyên thư, không phải phép chọn ngày');
    expect(html).toContain('Không yêu cầu ngày sinh');
    expect(html).not.toContain('type="date"');
    expect(html).not.toContain('type="number"');
    expect(html).not.toContain('Nhập năm sinh của bạn');
    expect(html).not.toContain('Tốt nhất');
    expect(html).not.toContain('Ngày tốt');
    expect(html).not.toContain('Nên chọn ngày');
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('does not prefetch 60 pairs on a page render, requires a deliberate click', () => {
    const html = renderToStaticMarkup(<TraBangTuongChuQ33 />);
    expect(html).not.toContain('<option');
    expect(html).not.toContain('WYG_032-38b');
    expect(html).not.toContain('Mậu Ngọ');
    expect(html).not.toContain('甲子忌戊午');
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain('type="button"');
  });
});
