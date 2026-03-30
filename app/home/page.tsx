"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";

export default function ButtonTest() {
  return (
    <div className="p-lg space-y-xxl container mx-auto">
      {/*  VARIANTS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Variants</h2>
        <div className="flex flex-wrap gap-md">
          <Button variant="primary">Primary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="secondary">Secondary</Button>
        </div>
      </section>

      {/*  SIZES */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Sizes</h2>
        <div className="flex flex-wrap items-center gap-md">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button fullWidth>FullWidth</Button>
        </div>
      </section>

      {/*  ICONS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Icons</h2>
        <div className="flex flex-wrap gap-md">
          <Button leftIcon={<span>🚀</span>}>Left Icon</Button>
          <Button rightIcon={<span>→</span>}>Right Icon</Button>
          <Button leftIcon={<span>🔥</span>} rightIcon={<span>⚡</span>}>
            Both Icons
          </Button>
        </div>
      </section>

      {/*  LOADING */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Loading State</h2>
        <div className="flex flex-wrap gap-md">
          <Button loading>Loading</Button>
          <Button variant="danger" loading>
            Deleting
          </Button>
        </div>
      </section>

      {/*  DISABLED */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Disabled</h2>
        <div className="flex flex-wrap gap-md">
          <Button disabled>Disabled</Button>
          <Button variant="warning" disabled>
            Disabled Warning
          </Button>
        </div>
      </section>

      {/*  MIXED CASES */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">Mixed Cases</h2>
        <div className="flex flex-wrap gap-md">
          <Button size="lg" variant="primary" leftIcon={<span>💾</span>}>
            Save Changes
          </Button>

          <Button size="md" variant="danger" rightIcon={<span>🗑️</span>}>
            Delete
          </Button>

          <Button size="sm" variant="secondary" leftIcon={<span>👁️</span>}>
            Preview
          </Button>
        </div>
      </section>

      {/*  HTML PROPS */}
      <section className="space-y-md">
        <h2 className="text-h4 font-heading">HTML Props</h2>
        <div className="flex flex-wrap gap-md">
          <Button type="submit">Submit</Button>

          <Button onClick={() => alert("Clicked!")}>Click Handler</Button>

          <Button aria-label="Accessible Button">Accessible</Button>
        </div>
      </section>

      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card
            heading="Test Heading"
            subHeading="Component architecture and state management"
            content="Explore"
            link={{
              label: "Learn More",
              href: "/learn-more",
            }}
            image="https://d1p38huyj6upaa.cloudfront.net/default-7.jpg"
          />
          <Card
            heading="Test Heading"
            subHeading="Component architecture and state management"
            content="Explore"
            link={{
              label: "Learn More",
              href: "/learn-more",
            }}
            image="https://d1p38huyj6upaa.cloudfront.net/default-7.jpg"
          />
          <Card
            heading="Test Heading"
            subHeading="Component architecture and state management"
            content="Explore"
            link={{
              label: "Learn More",
              href: "/learn-more",
            }}
            image="https://d1p38huyj6upaa.cloudfront.net/default-7.jpg"
          />
          <Card
            heading="Test Heading"
            subHeading="Component architecture and state management"
            content="Explore"
            link={{
              label: "Learn More",
              href: "/learn-more",
            }}
            image="https://d1p38huyj6upaa.cloudfront.net/default-7.jpg"
          />
        </div>
      </section>
    </div>
  );
}
