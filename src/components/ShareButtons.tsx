"use client";

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const baseUrl = "https://studiomiolla.it";
  const articleUrl = `${baseUrl}/articoli/${slug}`;
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(title);

  const channels = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 mt-12 pt-8 border-t border-border">
      <span className="text-xs uppercase tracking-widest text-muted">
        Condividi
      </span>
      {channels.map((channel) => (
        <a
          key={channel.label}
          href={channel.href}
          target={channel.label !== "Email" ? "_blank" : undefined}
          rel={channel.label !== "Email" ? "noopener noreferrer" : undefined}
          className="underline-hover text-sm text-foreground"
        >
          {channel.label}
        </a>
      ))}
    </div>
  );
}
