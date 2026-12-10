/** Chia sẻ qua hộp chia sẻ của điện thoại; nếu không có thì chép vào bộ nhớ tạm. Trả về lời nhắn ngắn nếu cần hiện. */
export async function shareText(title: string, text: string, url?: string): Promise<string> {
  const link = url ?? (typeof window !== 'undefined' ? window.location.origin : '');
  try {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      await navigator.share({ title, text, url: link });
      return '';
    }
    await navigator.clipboard.writeText(`${text}\n${link}`);
    return 'Đã sao chép, bạn dán vào tin nhắn để gửi.';
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') return '';
    return 'Không chia sẻ được, bạn thử lại nhé.';
  }
}
