import { PILGRIM_VIDEOS } from '../data/pilgrimage';

const video = PILGRIM_VIDEOS.find((v) => v.id === 'pv-04');

/** Khối nổi bật ngay dưới ảnh trang chủ: một khoảnh khắc tĩnh lặng kèm video. */
export function FeaturedMoment() {
  if (!video) return null;
  return (
    <section aria-labelledby="khoanh-khac-heading" className="pb-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="lotus-card grid grid-cols-1 gap-8 rounded-2xl border border-[#E6DFD3] p-6 lg:grid-cols-12 lg:items-center lg:p-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#A16207]">
              Khoảnh Khắc An Nhiên
            </p>
            <h2
              id="khoanh-khac-heading"
              className="editorial-balance mt-2 font-serif text-3xl font-semibold leading-tight text-[#8B5E0F] sm:text-4xl"
            >
              Đêm Bên Tượng Phật Di Lặc
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              Giữa ánh đèn nhiều màu và tiếng nước reo, nụ cười của Đức Di Lặc vẫn hiền hòa như
              nhắc ta một điều giản dị: chuyện lớn đến mấy, cũng có thể mỉm cười mà đón nhận.
            </p>
            <blockquote className="mt-5 border-l-2 border-[#B45309]/60 pl-4">
              <p className="font-serif text-lg italic leading-relaxed text-[#44403C]">
                “Bụng lớn dung được điều khó dung của thiên hạ; miệng cười, cười những chuyện đáng
                cười ở thế gian.”
              </p>
              <footer className="mt-1 text-xs text-[#78716C]">
                Câu đối dân gian thường thấy bên tượng Phật Di Lặc
              </footer>
            </blockquote>
            <a
              href="#phat-tu-di-chua"
              className="mt-6 inline-flex items-center rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-4 py-2.5 text-sm font-medium text-[#7A1F1F] transition-colors hover:border-[#78350F]/40 hover:bg-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
            >
              Xem thêm những chuyến hành hương
            </a>
          </div>

          <figure className="overflow-hidden rounded-xl border border-[#E6DFD3] bg-black lg:col-span-7">
            <video
              controls
              playsInline
              preload="none"
              poster={video.poster}
              aria-label={video.title}
              className="aspect-video w-full bg-black object-contain"
            >
              <source src={video.src} type="video/mp4" />
            </video>
            <figcaption className="bg-[#FBF9F5] px-5 py-3 text-xs text-[#57534E]">
              {video.title}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
