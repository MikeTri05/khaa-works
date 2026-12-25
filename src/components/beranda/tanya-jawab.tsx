import { tanyaJawab } from "@/data/tanya-jawab";

export default function TanyaJawab() {
  return (
    <section id="tanya" className="scroll-mt-10 px-5 pb-[clamp(72px,9vw,128px)] md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto flex max-w-[1216px] flex-wrap gap-x-20 gap-y-8">
        <h2 className="flex-1 basis-[280px] font-judul text-[clamp(34px,4vw,54px)] font-bold leading-[1.05] tracking-[-0.03em]">
          Yang sering ditanya
        </h2>
        <div className="min-w-0 flex-[2] basis-[min(480px,100%)] border-b border-lembut">
          {tanyaJawab.map((t, i) => (
            <details key={t.tanya} open={i === 0} className="group border-t border-lembut py-1.5">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-2 text-[19px] font-semibold leading-[1.4] [&::-webkit-details-marker]:hidden">
                {t.tanya}
                <span aria-hidden="true" className="text-[28px] font-normal leading-none text-ungu transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mb-[22px] max-w-[600px] text-redup">{t.jawab}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
