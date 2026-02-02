import Image from "next/image";
import Link from "next/link";
import { FaLocationArrow, FaWhatsapp, FaEnvelope } from "react-icons/fa6";

import { MagicButton } from "@/components/ui/magic-button";
import { links } from "@/config";
import { socialMedia } from "@/data";

export const Footer = () => {
  return (
    <footer id="contact" className="mb-[100px] w-full pb-10 md:mb-auto">
      <div className="absolute -bottom-72 left-0 min-h-96 w-full">
        <Image
          src="/footer-grid.svg"
          alt="الشبكة الخلفية"
          className="h-full w-full opacity-50"
          width={1260}
          height={863}
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          مستعد لرفع <span className="text-purple">تواجدك</span> الرقمي إلى
          المستوى التالي؟
        </h1>

        <p className="my-5 text-center text-white-200 md:mt-10">
          تواصل معي اليوم ودعنا نناقش كيف يمكنني مساعدتك في تحقيق أهدافك.
        </p>

        <div className="flex flex-col md:flex-row gap-4 md:gap-6 md:mt-10">
          {/* زر الواتساب */}
          <Link
            href="https://wa.me/00966537716904"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagicButton
              title="تواصل عبر واتساب"
              icon={<FaWhatsapp />}
              position="right"
              className="bg-gradient-to-r from-green-600 to-green-500"
            />
          </Link>

          {/* زر البريد الإلكتروني */}
          <Link
            href={`mailto:${links.ownerEmail}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagicButton
              title="ارسل بريد إلكتروني"
              icon={<FaEnvelope />}
              position="right"
              className="bg-gradient-to-r from-blue-500 to-purple-600"
            />
          </Link>

          {/* زر الاتصال المباشر */}
          <Link
            href="tel:00966537716904"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagicButton
              title="اتصل بي مباشرة"
              icon={<FaLocationArrow />}
              position="right"
              className="bg-gradient-to-r from-purple-600 to-pink-600"
            />
          </Link>
        </div>
      </div>

      <div className="relative z-[999] mt-16 flex flex-col items-center justify-between md:flex-row">
        <p className="text-sm font-light md:text-base md:font-normal text-center md:text-right">
          حقوق النشر &copy; {new Date().getFullYear()}{" "}
          <Link
            href="#"
            className="text-purple hover:underline"
          >
            توهيب الشرعبي
          </Link>{" "}
          |{" "}
          <Link 
            href="tel:00966537716904" 
            className="text-blue-100 hover:underline"
          >
            00966537716904
          </Link>
        </p>

        <div className="flex items-center gap-6 md:gap-3 mt-6 md:mt-0">
          {socialMedia.map((profile) => (
            <Link
              key={profile.name}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="saturate-180 flex size-10 items-center justify-center rounded-lg border border-black-300 bg-black-200 bg-opacity-75 backdrop-blur-lg backdrop-filter hover:scale-110 transition-transform"
              title={profile.name}
            >
              <Image
                src={profile.img}
                alt={`حساب ${profile.name}`}
                width={20}
                height={20}
              />
            </Link>
          ))}
          
          {/* إضافة أيقونة واتساب إضافية */}
          <Link
            href="https://wa.me/00966537716904"
            target="_blank"
            rel="noopener noreferrer"
            className="saturate-180 flex size-10 items-center justify-center rounded-lg border border-black-300 bg-green-600/20 bg-opacity-75 backdrop-blur-lg backdrop-filter hover:scale-110 transition-transform"
            title="واتساب"
          >
            <FaWhatsapp className="text-green-400" size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
};