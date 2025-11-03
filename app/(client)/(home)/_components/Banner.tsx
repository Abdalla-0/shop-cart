import { Title } from "@/components/application/text";
import Link from "next/link";
import Image from "next/image";
import { banner_1 } from "@/images";

const Banner = () => {
  return (
    <div className="grid sm:grid-cols-2 items-center gap-4 bg-shop_light_pink rounded-lg px-4 md:px-16 py-8">
      <div className="space-y-5">
        <Title>
          Grab Upto 50% off on <br />
          Selected headphone
        </Title>
        <Link
          href={"/shop"}
          className="bg-shop_dark_green/90 text-white/90 px-5 py-2 rounded-md text-sm font-semibold hover:text-white hover:bg-shop_dark_green hoverEffect"
        >
          Buy Now
        </Link>
      </div>
      <div className="flex justify-center sm:justify-end order-first sm:order-0">
        <Image
          src={banner_1}
          alt="banner_1"
          className="w-auto max-h-[400px]"
        />
      </div>
    </div>
  );
};

export default Banner;
