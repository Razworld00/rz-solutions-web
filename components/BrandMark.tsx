'use client';

import Image from 'next/image';

export function BrandMark() {
  return (
    <span
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center"
    >
      <Image
        src="/images/raznet-R-emblem-standard.png"
        alt="Raznet Solutions"
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
        priority
      />
    </span>
  );
}

export default BrandMark;
