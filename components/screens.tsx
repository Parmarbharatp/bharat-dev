import Image from "next/image";

type Shot = { src: string; alt: string; height?: number };

/** A browser window. With `height` the picture is a long page that can scroll inside the window. */
export function Browser({ shot, sizes, priority }: { shot: Shot & { address: string }; sizes: string; priority?: boolean }) {
  return (
    <figure className="browser">
      <figcaption><i /><i /><i /><span>{shot.address}</span></figcaption>
      <div className={shot.height ? "screen wide-screen" : undefined}>
        <Image src={shot.src} alt={shot.alt} width={shot.height ? 1440 : 1600} height={shot.height ?? 1000} sizes={sizes} priority={priority} data-page={shot.height ? "" : undefined} />
      </div>
    </figure>
  );
}

export function Phone({ shot, sizes = "(max-width: 640px) 32vw, 280px", priority }: { shot: Shot & { height: number }; sizes?: string; priority?: boolean }) {
  return (
    <div className="phone">
      <div className="screen">
        <Image src={shot.src} alt={shot.alt} width={624} height={shot.height} sizes={sizes} priority={priority} data-page="" />
      </div>
    </div>
  );
}
