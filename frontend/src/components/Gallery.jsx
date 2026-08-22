<<<<<<< HEAD
import Reveal from './Reveal';
=======
import Reveal from "./Reveal";
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08

export default function Gallery({ images }) {
  if (!images?.length) return null;

  return (
<<<<<<< HEAD
    <section id="gallery" className="py-6 md:py-8 bg-background">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-display italic text-foreground">Gallery.</h2>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((img, i) => (
            <Reveal key={img.id} delay={i * 0.06} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
              <div className={`relative overflow-hidden rounded-2xl bg-ink/10 shadow-soft group ${i === 0 ? 'aspect-square' : 'aspect-square'}`}>
                {img.image ? (
                  <img
                    src={img.image}
                    alt={img.caption || 'Gallery photo'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                    Add a photo from the admin
                  </div>
                )}
              </div>
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
