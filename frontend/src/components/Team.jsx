import { UserRound } from 'lucide-react';
import Reveal from './Reveal';

export default function Team({ team }) {
  if (!team?.length) return null;

  return (
    <section id="groomers" className="py-6 md:py-8 bg-background">
      <div className="container-px mx-auto max-w-6xl">
        <Reveal className="text-center max-w-2xl mx-auto mb-6">
          <p className="eyebrow">The Hands Behind the Fluff</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display italic text-foreground">Meet the Groomers.</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.1}>
              <div className="group text-center">
                <div className="mx-auto aspect-[3/4] w-full max-w-xs rounded-2xl bg-surface/60 overflow-hidden flex items-center justify-center shadow-soft">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <UserRound className="w-14 h-14 text-primary/40" />
                  )}
                </div>
                <h3 className="mt-5 font-display text-xl text-foreground">{member.name}</h3>
                <p className="text-sm text-primary">{member.credentials}</p>
                {member.specialty && (
                  <p className="mt-1 text-xs text-muted-foreground">Specialty: {member.specialty}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
