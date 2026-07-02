import Image from 'next/image';

type IconType = 'horse' | 'farrier' | 'hoof' | 'general';

interface PlaceholderImageProps {
  alt: string;
  className?: string;
  icon?: IconType;
  src?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}

function PlaceholderIcon({ icon }: { icon: IconType }) {
  if (icon === 'horse') {
    return (
      <svg
        className="h-20 w-20 text-gold/40"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={0.75}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.031.1-1.422.404a.75.75 0 01-.298.298c-.304.391-.501.859-.404 1.422A6 6 0 1121.75 8.25z"
        />
      </svg>
    );
  }

  if (icon === 'farrier') {
    return (
      <svg
        className="h-16 w-16 text-gold/40"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={0.75}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
        />
      </svg>
    );
  }

  return (
    <svg
      className="h-16 w-16 text-gold/40"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={0.75}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
      />
    </svg>
  );
}

function FallbackSurface({
  alt,
  className,
  icon,
  fill,
}: {
  alt: string;
  className: string;
  icon: IconType;
  fill?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-forest via-forest to-leather/80 ${
        fill ? 'absolute inset-0' : ''
      } ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, #C9A84C 1px, transparent 1px), radial-gradient(circle at 75% 75%, #C9A84C 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      <PlaceholderIcon icon={icon} />
    </div>
  );
}

export default function PlaceholderImage({
  alt,
  className = '',
  icon = 'general',
  src,
  width = 800,
  height = 600,
  fill = false,
  priority = false,
  sizes,
}: PlaceholderImageProps) {
  if (src) {
    if (fill) {
      return (
        <div className={`relative overflow-hidden ${className}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes ?? '100vw'}
            className="object-cover"
          />
        </div>
      );
    }

    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <FallbackSurface alt={alt} className={className} icon={icon} fill={fill} />
  );
}
