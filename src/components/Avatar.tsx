import Image from "next/image";

type AvatarProps = {
  src: string;
  alt: string;
  size?: number;
};

const Avatar = ({ src, alt, size = 64 }: AvatarProps) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="object-cover object-center rounded-full"
    />
  );
};

export default Avatar;
