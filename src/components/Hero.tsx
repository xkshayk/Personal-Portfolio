/** Full-bleed photo with the name over it, nothing else. */
const Hero = () => (
  <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden">
    <img
      src="/media/photo-sr71.webp"
      alt="SR-71 Blackbird in a dark museum hangar"
      width={1440}
      height={1080}
      className="hero-img absolute inset-0 w-full h-full object-cover object-[50%_0%]"
    />
    <div className="hero-shade absolute inset-0" aria-hidden />

    <div className="hero-name">
      <h1 className="display text-[clamp(56px,8.4vw,118px)]">
        <span className="light block">Akshay</span>
        <span className="block">Kolwalkar</span>
      </h1>
      <p className="label mt-[26px] font-semibold tracking-[0.26em]">Engineering Portfolio</p>
    </div>

    <a href="#intro" className="cue">
      Scroll
    </a>
  </section>
)

export default Hero
