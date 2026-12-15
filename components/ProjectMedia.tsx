import Image from "next/image";
import { mediaUrl } from "@/lib/supabase";
export function Photo({ path, alt, priority = false, className = "", sizes = "(min-width:1024px) 50vw, 100vw", w = 1600, h = 1000 }: { path: string; alt: string; priority?: boolean; className?: string; sizes?: string; w?: number; h?: number }) {
  const src = mediaUrl(path); if (!src) return null;
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className={className} />;
}
