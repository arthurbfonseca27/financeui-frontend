import Image from "next/image";

export default function Logo() {
  return (
    <div className="relative size-8 shrink-0">
      <Image src="/logo.svg" alt="Logo" fill />
    </div>
  );
}
