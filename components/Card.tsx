import Button from "./Button";

type CardProps = {
  heading: string;
  subHeading: string;
  content?: string;
  link?: {
    label: string;
    href: string;
  };
  image: string;
};

const Card = ({ heading, subHeading, content, link, image }: CardProps) => {
  return (
    <div className="flex overflow-hidden flex-col items-stretch shadow-small rounded-xxlarge hover:animate-lift transition">
      {/* Content */}
      <div className="flex p-lg sm:p-xl flex-col justify-between grow basis-0 gap-md border-t border-r border-l border-border-secondary rounded-t-xxlarge">
        <div className="flex flex-col">
          <h4 className="mb-sm font-semibold">{heading}</h4>

          <h3 className="text-4xl/[1.3] tracking-[-0.36px]">{subHeading}</h3>
        </div>

        {content && <p className="m-0">{content}</p>}

        {link && (
          <div>
            <Button
              size="sm"
              fullWidth
              onClick={() => (window.location.href = link.href)}
            >
              {link.label}
            </Button>
          </div>
        )}
      </div>

      {/* Image */}
      <div className="rounded-b-xxlarge overflow-hidden">
        <img src={image} alt={heading} className="w-full h-auto object-cover" />
      </div>
    </div>
  );
};

export default Card;
