import Image from 'next/image';

const Logo = () => {
  return (
    <div>
      <Image
        src="/images/Serpalyser.png"
        alt="Serpalyser"
        width={200}
        height={50}
      />
    </div>
  );
};

export default Logo;