import Image from "components/Image";
import Link from "components/Link";

const Logo = () => {
  return (
    <Link href="/" isInternalPage>
      <Image
        w={{ base: "60px", xs: "76px" }}
        h={{ base: "35px", xs: "44px" }}
        alt="logo white"
        objectFit="contain"
        src="/assets/images/logo/logo-white.png"
      />
    </Link>
  );
};

export default Logo;
