import Reveal from "./Reveal";

export default function Gallery({ images }) {
  if (!images?.length) return null;

  return (
    <section id="gallery" className="py-12 sm:py-16" style={{ backgroundColor: "#FFE9AE" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-[620px] mx-auto mb-8 text-center">
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-500">Our Work</span>
            <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.3rem]" style={{ textWrap: "balance" }}>
              Our Recent Work
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-[1080px] mx-auto" style={{ gridAutoRows: "150px" }}>
          {images.map((img) => (
            <Reveal
              key={img.id}
              className={`group relative rounded-[14px] overflow-hidden bg-sky-500 ${img.is_large ? "col-span-2 row-span-2" : ""}`}
            >
              <img
                src={img.image}
                alt={img.caption || ""}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-500/85 via-sky-500/10 to-transparent" />
              {img.caption && (
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-white text-sm font-semibold">{img.caption}</span>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
