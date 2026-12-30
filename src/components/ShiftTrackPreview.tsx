import Image from "next/image";

const screens = [
  { name: "home", alt: "Active shift with elapsed time and live earnings" },
  { name: "shifts", alt: "Monthly hours, earnings and individual shifts" },
];

export default function ShiftTrackPreview() {
  return (
    <div className="relative flex items-center justify-center overflow-hidden border-b border-zinc-800 bg-[radial-gradient(ellipse_at_25%_65%,#043b49,transparent_65%),radial-gradient(ellipse_at_80%_35%,#07322c,transparent_60%)] py-10 md:w-2/5 md:border-r md:border-b-0">
      <div className="flex w-[82%] max-w-80 justify-center gap-[5%]">
        {screens.map(({ name, alt }) => (
          <div
            key={name}
            className="relative aspect-[1/2] w-[44%] overflow-hidden rounded-[16%/8%] border-[3px] border-zinc-950 bg-zinc-950 shadow-2xl ring-1 ring-zinc-500 first:translate-y-2 first:-rotate-6 last:-translate-y-2 last:rotate-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0"
          >
            <Image
              src={`/shifttrack/${name}.png`}
              alt={alt}
              fill
              sizes="(min-width: 768px) 140px, min(36vw, 140px)"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
