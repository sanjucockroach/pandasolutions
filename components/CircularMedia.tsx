import Image from "next/image";
import type { Accent } from "@/content/services";

type Props = {
  src: string;
  alt: string;
  accent: Accent;
  focalPoint?: string;
  size?: "sm" | "md" | "lg" | "hero";
  priority?: boolean;
};

export function CircularMedia({
  src,
  alt,
  accent,
  focalPoint = "50% 50%",
  size = "lg",
  priority = false,
}: Props) {
  return (
    <figure className={`circular-media circular-media-${size} accent-${accent}`}>
      <span className="orbit orbit-one" aria-hidden="true" />
      <span className="orbit orbit-two" aria-hidden="true" />
      <span className="orbit-node" aria-hidden="true" />
      <span className="media-disc">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={size === "hero" ? "(max-width: 768px) 82vw, 42vw" : "(max-width: 768px) 74vw, 34vw"}
          style={{ objectPosition: focalPoint }}
        />
      </span>
    </figure>
  );
}
