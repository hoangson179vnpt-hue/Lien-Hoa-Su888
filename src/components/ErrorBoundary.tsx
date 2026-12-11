import { Component, type ErrorInfo, type ReactNode } from 'react';

/** Xóa service worker và bộ nhớ đệm cũ rồi nạp lại, để máy lấy bản mới nhất. */
export async function resetAppAndReload() {
  try {
    const regs = await navigator.serviceWorker?.getRegistrations?.();
    await Promise.all((regs ?? []).map((r) => r.unregister()));
  } catch {
    /* bỏ qua */
  }
  try {
    const keys = await caches?.keys?.();
    await Promise.all((keys ?? []).map((k) => caches.delete(k)));
  } catch {
    /* bỏ qua */
  }
  window.location.reload();
}

type State = { failed: boolean };

/** Nếu một phần của app bị lỗi, hiện thông báo và nút tải lại thay vì màn hình trống. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error:', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FBF9F5] px-6 text-center text-[#1C1917]">
        <h1 className="font-serif text-2xl font-semibold text-[#78350F]">Góc An Nhiên</h1>
        <p className="mt-3 max-w-sm text-base">
          Ứng dụng gặp trục trặc nhỏ khi mở. Bấm nút bên dưới để tải lại bản mới nhất.
        </p>
        <button
          type="button"
          onClick={() => void resetAppAndReload()}
          className="mt-6 rounded-full bg-[#78350F] px-6 py-3 text-base font-medium text-white"
        >
          Tải lại ứng dụng
        </button>
      </div>
    );
  }
}
