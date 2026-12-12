import Image from "next/image";
import { photos, type Photo } from "@/lib/kitchen";

type Props = {
  name: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
};
export default function KitchenPhoto({
  name,
  sizes,
  priority,
  className = "",
}: Props) {
  return (
    <Image
      src={`/images/${name}.webp`}
      alt={photos[name]}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
