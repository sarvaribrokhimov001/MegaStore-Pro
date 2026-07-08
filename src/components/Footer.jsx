import { GiShoppingCart } from "react-icons/gi";
import { FaInstagram, FaTelegram, FaYoutube, FaFacebook } from "react-icons/fa";

const Footer = () => {
  const company = [
    "About Us", 
    "Careers", 
    "Blog", 
    "News"
  ];

  const customer = [
    "Orders",
    "Payment",
    "Shipping",
    "Returns",
  ];

  const social = [
    { icon: FaInstagram, url: "https://instagram.com" },
    { icon: FaTelegram, url: "https://t.me" },
    { icon: FaYoutube, url: "https://youtube.com" },
    { icon: FaFacebook, url: "https://facebook.com" },
  ];

  return (
    <footer className="bg-neutral-950 text-white mt-20">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-12 py-14 px-6">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <GiShoppingCart className="text-5xl text-red-600" />
            <h2 className="text-5xl font-bold"> MegaStore Pro </h2>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5"> Company </h3>
          {company.map((item) => (
            <p key={item} className="mb-3 font-bold text-gray-400 hover:text-red-500 transition"> {item} </p>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5"> Customer Service </h3>
          {customer.map((item) => (
            <p key={item} className="mb-3 text-gray-400 font-bold hover:text-red-500 transition"> {item} </p>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-bold mb-5"> Contact Us </h3>
          <p className="mb-2 font-bold"> 📞 +998 90 123 45 67 </p>
          <p className="mb-2 font-bold"> 📞 +998 99 765 43 21 </p>
          <p className="mb-2 font-bold"> 📧 support@megastore.uz </p> 
          <p className="font-bold"> 📍 Tashkent, Qibray </p>

          <div className="flex gap-5 mt-6">
            {social.map((item, index) => {
              const Icon = item.icon;

              return (
                <a key={index} href={item.url} target="_blank" rel="noreferrer" className="text-3xl hover:text-red-500 transition"> <Icon /> </a>
              );
            })}
          </div>
        </div>
      </div>

      <p className="border-t border-neutral-700 py-6 text-center text-gray-400 font-bold"> © 2026 MegaStore Pro. All rights reserved. </p>
    </footer>
  );
};
export default Footer;