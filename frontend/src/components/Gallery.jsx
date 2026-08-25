import Reveal from './Reveal';

export default function Gallery({ images }) {
  if (!images?.length) return null;

  return (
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
