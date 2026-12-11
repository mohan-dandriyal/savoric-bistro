import Image from "next/image";
import Link from "next/link";

export default function Brand({ className, src, alt, linkTo }: { className?: string; src: string; alt: string; linkTo: string }) {
  return (
    <Link href={linkTo} className={`brand ${className ?? ""}`}>
      <Image src={src} alt={alt} width={709} height={355} sizes="150px" loading="eager" />
    </Link>
  );
}
