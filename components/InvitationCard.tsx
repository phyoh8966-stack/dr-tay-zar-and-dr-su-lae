"use client";

import { Calendar, Clock, MapPin } from "lucide-react";

export default function InvitationCard() {
  return (
    <section className="flex justify-center items-center py-12 px-4 bg-[#fdfbf7]">
      {/* Vintage Frame Card Box */}
      <div className="relative max-w-lg w-full bg-[#fcfaf6] border-[6px] border-double border-[#2c2c2c] p-6 sm:p-10 text-center text-neutral-800 shadow-2xl rounded-sm">
        {/* Header Title */}
        <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-neutral-900 mb-2 leading-snug">
          ထိမ်းမြားမင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
        </h2>

        {/* Vintage Divider Ornament */}
        <div className="flex justify-center items-center my-3 text-neutral-500">
          <span className="h-[1px] w-12 bg-neutral-400"></span>
          <span className="mx-3 text-sm">❦</span>
          <span className="h-[1px] w-12 bg-neutral-400"></span>
        </div>

        {/* Religious Invocation */}
        <p className="text-xs sm:text-sm font-semibold text-neutral-700 mb-4 tracking-wide">
          အနန္တောအနန္တငါးပါးဦးထိပ်ထားလျက်
        </p>

        {/* Groom & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-4">
          <p className="text-xs sm:text-sm text-neutral-600">
            မန္တလေးမြို့၊ မင်းတဲအီကင်း၊ ကုန်သည်တော်ရပ်နေ
          </p>
          <p className="font-semibold text-neutral-900">
            ဦးချိုတူး + ဒေါ်ချောစု (U Cho တိုက်ပုံအော်ဒါအထူးချုပ်) တို့၏သားကြီး
          </p>
          <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
            Dr. တေဇာအောင် M.B,B.S (MDY)
          </h3>
        </div>

        <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

        {/* Bride & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="text-xs sm:text-sm text-neutral-600">
            မန္တလေးမြို့၊ အကွက် (၅၅၃) ၊ အရှေ့အပ်ချုပ်ဝင်းနေ
          </p>
          <p className="font-semibold text-neutral-900">
            ဦးတင်မြင့်ဦး + ဒေါ်တင်မာဦး တို့၏သမီးကြီး
          </p>
          <h3 className="text-xl sm:text-2xl font-bold py-2 text-neutral-900 tracking-wide">
            Dr. ဆုလဲ့မွန် M.B,B.S (MDY)
          </h3>
        </div>

        {/* Invitation Text */}
        <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
          တို့၏ ထိမ်းမြားမင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်သောလူကြီးမိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
        </p>

        {/* Ornament Line */}
        <div className="flex justify-center items-center my-4 text-neutral-500">
          <span className="h-[1px] w-16 bg-neutral-400"></span>
          <span className="mx-2 text-xs">◆</span>
          <span className="h-[1px] w-16 bg-neutral-400"></span>
        </div>

        {/* Date, Time & Venue */}
        <div className="space-y-2.5 text-neutral-800">
          <p className="text-xs sm:text-sm font-medium text-neutral-600">
            ၁၃၈၈ ခုနှစ်၊ နတ်တော်လပြည့်ကျော် (၈) ရက်
          </p>
          <div className="flex items-center justify-center gap-2">
            <Calendar className="w-5 h-5 text-amber-700 shrink-0" />
            <span className="font-bold tracking-wide text-base sm:text-lg">
              ၁.၁.၂၀၂၇ (သောကြာနေ့)
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="w-5 h-5 text-amber-700 shrink-0" />
            <span className="font-semibold text-sm sm:text-base text-neutral-700">
              နံနက် (၀၉:၀၀) နာရီ မှ (၁၂:၀၀) နာရီ အထိ
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-start justify-center gap-1.5">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-center">
                <p className="font-bold text-sm sm:text-base text-neutral-900 leading-snug">
                  မင်္ဂလာကျင်းပမည့်နေရာ - <span className="inline-block">The Palace by Golden Duck</span>
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  ၃၅ x ၅၂ ထောင့် ၊ မန္တလေးမြို့။
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}