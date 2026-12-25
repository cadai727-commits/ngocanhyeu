import type { BirthdayWish } from '../types';
import { formatVietnameseDate } from '../lib/photoEffects';

interface WishesSectionProps {
  wishes: BirthdayWish[];
  recipientName: string;
}

export function WishesSection({ wishes, recipientName }: WishesSectionProps) {
  return (
    <section id="loi-chuc" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs text-[#78716C]">
            <span>02. Những lời nhắn gửi</span>
            <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
              ·
            </span>
            <span className="tabular-nums">{wishes.length} lời chúc</span>
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#1C1917] sm:text-4xl">
            Tất cả điều muốn nói cùng {recipientName}
          </h2>
        </div>

        {wishes.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-[#FAF9F7] px-6 py-14 text-center">
            <p className="font-serif text-2xl text-[#1C1917]">
              Chưa có lời chúc nào được hiển thị
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-[#E7E4DE] pt-10 md:grid-cols-2">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className="flex flex-col justify-between border-b border-[#EFECE6] pb-8"
              >
                <p className="font-serif text-2xl leading-relaxed text-[#1C1917]">
                  “{wish.message}”
                </p>

                <p className="mt-5 text-xs text-[#78716C]">
                  <span className="font-medium text-[#1C1917]">{wish.author}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                    ·
                  </span>
                  <span>{wish.label}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C8C3BC]">
                    ·
                  </span>
                  <span>{formatVietnameseDate(wish.date)}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
