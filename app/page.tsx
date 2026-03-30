import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background-secondary p-xxl space-y-xxl font-body">
      {/* 🔤 TYPOGRAPHY */}
      <section className="space-y-md">
        <h1 className="text-h1 font-heading font-bold text-text-primary">
          Design System Playground
        </h1>
        <p className="text-text-base text-text-secondary">
          This page tests your full design system including typography, colors,
          spacing, shadows, radius, and animations.
        </p>
      </section>

      {/* 🎨 COLORS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading font-semibold">Color System</h2>
        <div className="flex flex-wrap gap-md">
          <div className="p-md rounded-medium bg-brand-primary text-white">
            Brand
          </div>
          <div className="p-md rounded-medium bg-accent-red text-white">
            Red
          </div>
          <div className="p-md rounded-medium bg-accent-yellow text-black">
            Yellow
          </div>
          <div className="p-md rounded-medium bg-accent-pink text-white">
            Pink
          </div>
          <div className="p-md rounded-medium bg-gray-200 text-black">Gray</div>
        </div>
      </section>

      {/* 🔘 BUTTONS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading font-semibold">Buttons</h2>

        <div className="flex flex-wrap gap-md">
          <Button>Primary</Button>

          <button
            className="
              px-lg py-sm 
              bg-accent-red text-white 
              border-2 border-red-700 
              rounded-large 
              shadow-[0_6px_0_0_#b91c1c]

              hover:-translate-y-[1px]
              active:translate-y-[2px]
              active:shadow-[0_4px_0_0_#b91c1c]

              transition-all duration-150
            "
          >
            Danger
          </button>

          <button
            className="
              px-lg py-sm 
              bg-accent-yellow text-black 
              border-2 border-yellow-700 
              rounded-large 
              shadow-[0_6px_0_0_#a16207]

              hover:-translate-y-[1px]
              active:translate-y-[2px]
              active:shadow-[0_4px_0_0_#a16207]

              transition-all duration-150
            "
          >
            Warning
          </button>
        </div>
      </section>

      {/* 📦 CARDS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading font-semibold">Cards</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {/* Card 1 */}
          <div
            className="
              p-lg bg-white rounded-large shadow-small
              hover:shadow-large hover:-translate-y-[2px]
              transition-all duration-200
            "
          >
            <h3 className="text-h5 font-heading font-semibold mb-sm">
              Simple Card
            </h3>
            <p className="text-text-sm text-text-secondary">
              Clean card with hover lift.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="
              p-lg bg-white rounded-large shadow-medium
              hover:animate-pop
              transition-all
            "
          >
            <h3 className="text-h5 font-heading font-semibold mb-sm">
              Pop Card
            </h3>
            <p className="text-text-sm text-text-secondary">
              Uses scale animation on hover.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="
              p-lg bg-white rounded-large shadow-large
              hover:shadow-xxlarge
              transition-all duration-200
            "
          >
            <h3 className="text-h5 font-heading font-semibold mb-sm">
              Depth Card
            </h3>
            <p className="text-text-sm text-text-secondary">
              Strong depth and shadow system.
            </p>
          </div>
        </div>
      </section>

      {/* 🎬 ANIMATIONS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading font-semibold">Animations</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
          <div className="p-md bg-white rounded-medium shadow-small animate-fade-up">
            Fade Up
          </div>

          <div className="p-md bg-white rounded-medium shadow-small animate-fade-down">
            Fade Down
          </div>

          <button className="p-md bg-white rounded-medium shadow-small active:animate-tap">
            Tap ❤️
          </button>

          <div className="p-md bg-white rounded-medium shadow-small hover:animate-lift">
            Lift
          </div>
        </div>
      </section>

      {/* 🧱 SURFACE TEST */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading font-semibold">Surface System</h2>

        <div className="flex flex-wrap gap-md">
          <div className="p-lg bg-white rounded-small shadow-xxsmall">xs</div>
          <div className="p-lg bg-white rounded-small shadow-xsmall">sm</div>
          <div className="p-lg bg-white rounded-medium shadow-small">md</div>
          <div className="p-lg bg-white rounded-medium shadow-medium">lg</div>
          <div className="p-lg bg-white rounded-large shadow-large">xl</div>
          <div className="p-lg bg-white rounded-large shadow-xxlarge">xxl</div>
        </div>
      </section>
    </div>
  );
}
