import Image from 'next/image';

export default function Logo() {
  return (
    <div className="flex justify-center">
      <Image
        src="/logo.png"
        alt="Velvet Luxe Logo"
        width={200}
        height={200}
        className="object-contain"
        priority
      />
    </div>
  );
}
