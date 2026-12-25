import Image from "next/image";
import Link from "next/link";
import { paketUndangan } from "@/data/undangan";
import { rupiah } from "@/lib/format";

const HP = "h-auto rounded-[clamp(14px,1.8vw,24px)]";

export default function KartuUndangan() {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[32px] bg-malam text-gading">
      <div className="px-6 pt-7 sm:px-[clamp(24px,3vw,44px)] sm:pt-[clamp(26px,3vw,44px)]">
        <p className="text-base font-medium text-[#d4af61]">Kami yang buatkan</p>
        <h3 className="mt-1.5 font-klasik text-[clamp(42px,4.2vw,58px)] font-semibold leading-none text-emas-muda">
          Undangan Digital
        </h3>
        <p className="mt-[18px] max-w-[460px] text-pretty text-[#d9cfb8]">
          Setiap tamu disapa dengan namanya, lengkap dengan RSVP, amplop digital, dan peta lokasi. Ada lima template.
        </p>
        <div className="mt-[26px] flex flex-wrap items-center gap-x-6 gap-y-3.5">
          <Link href="/produk/undangan-digital" className="rounded-[14px] bg-emas px-6 py-3 font-semibold text-malam hover:bg-emas-muda">
            Lihat template
          </Link>
          <p className="font-semibold">Mulai {rupiah(paketUndangan[0].harga)}</p>
        </div>
      </div>

      <div className="mt-auto flex max-h-[min(330px,50vw)] items-start justify-center gap-[clamp(12px,1.6vw,22px)] overflow-hidden px-6 pt-10">
        <Image
          src="/produk/undangan/nias.webp"
          alt="Template Nias, hitam dan emas dengan mahkota"
          width={600}
          height={1245}
          sizes="190px"
          className={`${HP} mt-[clamp(18px,3.2vw,44px)] w-[31%] max-w-[186px] shadow-[0_0_0_1px_#5b4a28]`}
        />
        <Image
          src="/produk/undangan/surat.webp"
          alt="Template Surat dan Scrapbook, amplop bersegel"
          width={600}
          height={1248}
          sizes="210px"
          className={`${HP} w-[35%] max-w-[208px]`}
        />
        <Image
          src="/produk/undangan/tionghoa.webp"
          alt="Template Tionghoa, pintu merah dengan aksara kebahagiaan ganda"
          width={600}
          height={1188}
          sizes="190px"
          className={`${HP} mt-[clamp(18px,3.2vw,44px)] w-[31%] max-w-[186px]`}
        />
      </div>
    </article>
  );
}
