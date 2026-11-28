'use client';

import Image from 'next/image';

export function BrandMark() {
  return (
    <Image
      src="/images/raznet-R-emblem.png"
      alt="Raznet Solutions"
      width={28}
      height={28}
      className="h-7 w-7 object-contain"
    />
  );
}

export default BrandMark;
