import Link from "next/link";
import { FaLocationArrow, FaEnvelope, FaCode, FaGlobe, FaRobot, FaGraduationCap, FaDatabase, FaCloud } from "react-icons/fa6";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";

export const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <div>
        <Spotlight
          className="-left-10 -top-40 h-screen md:-left-32 md:-top-20"
          fill="white"
        />
        <Spotlight
          className="left-full top-10 h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      <div className="absolute left-0 top-0 flex h-screen w-full items-center justify-center bg-white bg-grid-black/[0.2] dark:bg-black-100 dark:bg-grid-white/[0.03]">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black-100" />
      </div>

      <div className="relative z-10 my-20 flex justify-center">
        <div className="flex max-w-[89vw] flex-col items-center justify-center md:max-w-2xl lg:max-w-[60vw]">
          <h2 className="max-w-80 text-center text-xs uppercase tracking-widest text-blue-100">
            حلول برمجية متكاملة • تطوير • ذكاء اصطناعي
          </h2>

          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="نحو مستقبل رقمي استثنائي"
          />

          <p className="mb-4 text-center text-sm md:text-lg md:tracking-wider lg:text-2xl">
            مرحبًا، أنا <span className="text-purple font-bold">توهيب الشرعبي</span>، 
            مطور برمجيات محترف من اليمن.
          </p>
          
          <div className="mb-6 text-center text-sm md:text-base lg:text-lg text-white-200 max-w-2xl">
            <p className="mb-3">أقدم مجموعة متكاملة من الخدمات البرمجية تشمل:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2">
                <FaCode className="text-purple text-sm" />
                <span>تطوير التطبيقات</span>
              </div>
              <div className="flex items-center gap-2">
                <FaGlobe className="text-blue-100 text-sm" />
                <span>تصميم المواقع</span>
              </div>
              <div className="flex items-center gap-2">
                <FaRobot className="text-green-400 text-sm" />
                <span>الذكاء الاصطناعي</span>
              </div>
              <div className="flex items-center gap-2">
                <FaGraduationCap className="text-yellow-400 text-sm" />
                <span>مشاريع الطلاب</span>
              </div>
              <div className="flex items-center gap-2">
                <FaDatabase className="text-pink-400 text-sm" />
                <span>قواعد البيانات</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCloud className="text-cyan-400 text-sm" />
                <span>الحلول السحابية</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <Link href="#contact" className="md:mt-10">
              <MagicButton
                title="تواصل معي الآن"
                icon={<FaLocationArrow />}
                position="right"
                asChild
              />
            </Link>
            
            <Link href="mailto:tawheebalswfy@gmail.com" className="md:mt-10">
              <MagicButton
                title="tawheebalswfy@gmail.com"
                icon={<FaEnvelope />}
                position="right"

                
                className="bg-gradient-to-r from-blue-500 to-purple-600"
                asChild
              />
            </Link>
          </div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="px-3 py-1 bg-purple/20 text-purple rounded-full text-sm">
              تطوير ويب متكامل
            </span>
            <span className="px-3 py-1 bg-blue/20 text-blue-100 rounded-full text-sm">
              برمجة متقدمة
            </span>
            <span className="px-3 py-1 bg-green/20 text-green-400 rounded-full text-sm">
              ذكاء اصطناعي
            </span>
            <span className="px-3 py-1 bg-yellow/20 text-yellow-400 rounded-full text-sm">
              مشاريع طلابية
            </span>
            <span className="px-3 py-1 bg-pink/20 text-pink-400 rounded-full text-sm">
              استشارات تقنية
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};