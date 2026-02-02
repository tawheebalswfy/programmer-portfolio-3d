import { links } from "@/config";

export const navItems = [
  { name: "عنّي", link: "#about" },
  { name: "المشاريع", link: "#projects" },
  { name: "التوصيات", link: "#testimonials" },
  { name: "اتصل بي", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "أولوية تعاوني مع العملاء، وتعزيز التواصل المفتوح",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
{
  id: 2,
  title: "أنا مرن جدًا في التواصل عبر المناطق",
  description: "",
  className: "lg:col-span-2 md:col-span-3 md:row-span-2 relative z-20", // أضفت z-20 و relative
  imgClassName: "absolute z-10", // تأكد أن الصورة في الخلف
  titleClassName: "justify-start relative z-30", // النص في المقدمة
  img: "",
  spareImg: "",
},
  // في قسم gridItems
{
  id: 3,
  title: "مجموعة التقنيات التي أستخدمها",
  description: "أسعى دائمًا للتحسين", // تم التصحيح
  className: "lg:col-span-2 md:col-span-3 md:row-span-2",
  imgClassName: "",
  titleClassName: "justify-center",
  img: "",
  spareImg: "",
},
{
  id: 5,
  title: "أقوم حاليًا ببناء مكتبة للرسوم المتحركة باستخدام جافا سكريبت", // تم التصحيح
  description: "تفاصيل المشروع",
  className: "md:col-span-3 md:row-span-2",
  imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
  titleClassName: "justify-center md:justify-start lg:justify-center",
  img: "/b5.svg",
  spareImg: "/grid.svg",
},
{
  id: 6,
  title: "هل تريد بدء مشروع معًا؟", // تم التصحيح
  description: "",
  className: "lg:col-span-2 md:col-span-3 md:row-span-1",
  imgClassName: "",
  titleClassName: "justify-center md:max-w-full max-w-60 text-center",
  img: "",
  spareImg: "",
},
] as const;

export const projects = [
  {
    id: 1,
    title: "FigPro - أداة تصميم تعاونية",
    des: "أداة تصميم تعاونية مع تعاون في الوقت الفعلي، وتحرير متجهات، وواجهة مستخدم متجاوبة.",
    img: "/p1.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "https://clone-figmaa.netlify.app",
    sourceCode: "https://github.com/sanidhyy/figma-clone",
  },
  {
    id: 2,
    title: "Yoom - تطبيق مؤتمرات الفيديو",
    des: "بسّط تجربة مؤتمرات الفيديو مع Yoom. اتصل بزملائك وأصدقائك بسهولة.",
    img: "/p2.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "https://clone-yoom.netlify.app",
    sourceCode: "https://github.com/sanidhyy/zoom-clone",
  },
  {
    id: 3,
    title: "SaaS للصور الذكية - تطبيق Canva",
    des: "تطبيق حقيقي كخدمة (SaaS) بميزات الذكاء الاصطناعي ونظام مدفوعات وائتمانات باستخدام أحدث التقنيات.",
    img: "/p3.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "https://ai-imaginify.netlify.app",
    sourceCode: "https://github.com/sanidhyy/imaginify",
  },
  {
    id: 4,
    title: "موقع ويب ثلاثي الأبعاد متحرك لآيفون Apple",
    des: "أعدت إنشاء موقع Apple iPhone 15 Pro، مع دمج رسوم GSAP المتحركة وتأثيرات Three.js ثلاثية الأبعاد.",
    img: "/p4.svg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "https://app-iphone.netlify.app",
    sourceCode: "https://github.com/sanidhyy/apple-clone",
  },
] as const;

export const testimonials = [
  {
    quote: `كان العمل مع ${links.ownerName} متعة حقيقية. ظهرت احترافيته وسرعة استجابته وتفانيه في تقديم نتائج استثنائية طوال مشروعنا. حماسة ${links.ownerName} لكل جانب من جوانب التطوير تبرز حقًا. إذا كنت تبحث عن الارتقاء بموقعك وتحسين علامتك التجارية، فإن ${links.ownerName} هو الشريك المثالي.`,
    name: "مايكل جونسون",
    title: "مدير شركة AlphaStream للتكنولوجيا",
  },
  {
    quote: `كان العمل مع ${links.ownerName} متعة حقيقية. ظهرت احترافيته وسرعة استجابته وتفانيه في تقديم نتائج استثنائية طوال مشروعنا. حماسة ${links.ownerName} لكل جانب من جوانب التطوير تبرز حقًا. إذا كنت تبحث عن الارتقاء بموقعك وتحسين علامتك التجارية، فإن ${links.ownerName} هو الشريك المثالي.`,
    name: "مايكل جونسون",
    title: "مدير شركة AlphaStream للتكنولوجيا",
  },
  {
    quote: `كان العمل مع ${links.ownerName} متعة حقيقية. ظهرت احترافيته وسرعة استجابته وتفانه في تقديم نتائج استثنائية طوال مشروعنا. حماسة ${links.ownerName} لكل جانب من جوانب التطوير تبرز حقًا. إذا كنت تبحث عن الارتقاء بموقعك وتحسين علامتك التجارية، فإن ${links.ownerName} هو الشريك المثالي.`,
    name: "مايكل جونسون",
    title: "مدير شركة AlphaStream للتكنولوجيا",
  },
  {
    quote: `كان العمل مع ${links.ownerName} متعة حقيقية. ظهرت احترافيته وسرعة استجابته وتفانيه في تقديم نتائج استثنائية طوال مشروعنا. حماسة ${links.ownerName} لكل جانب من جوانب التطوير تبرز حقًا. إذا كنت تبحث عن الارتقاء بموقعك وتحسين علامتك التجارية، فإن ${links.ownerName} هو الش合作伙伴 المثالي.`,
    name: "مايكل جونسون",
    title: "مدير شركة AlphaStream للتكنولوجيا",
  },
  {
    quote: `كان العمل مع ${links.ownerName} متعة حقيقية. ظهرت احترافيته وسرعة استجابته وتفانيه في تقديم نتائج استثنائية طوال مشروعنا. حماسة ${links.ownerName} لكل جانب من جوانب التطوير تبرز حقًا. إذا كنت تبحث عن الارتقاء بموقعك وتحسين علامتك التجارية، فإن ${links.ownerName} هو الشريك المثالي.`,
    name: "مايكل جونسون",
    title: "مدير شركة AlphaStream للتكنولوجيا",
  },
] as const;

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
] as const;

export const workExperience = [
  {
    id: 1,
    title: "مهندس واجهات أمامية متدرب",
    desc: "ساعدت في تطوير منصة ويب باستخدام React.js، مما عزز التفاعلية.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "مطور تطبيقات جوال - JSM Tech",
    desc: "صممت وطورت تطبيقًا جوالًا لكل من منصتي iOS و Android باستخدام React Native.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "مشروع تطوير تطبيق كمستقل",
    desc: "قادت تطوير تطبيق جوال لعمل، من المفهوم الأولي إلى النشر على متاجر التطبيقات.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "مطور واجهات أمامية رئيسي",
    desc: "طورت وصنت ميزات واجهة المستخدم باستخدام تقنيات الواجهة الأمامية الحديثة.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
] as const;

export const socialMedia = [
  {
    name: "جيت هاب",
    img: "/git.svg",
    link: "https://github.com/sanidhyy",
  },
  {
    name: "تويتر",
    img: "/twit.svg",
    link: "https://twitter.com/TechnicalShubam",
  },
  {
    name: "لينكد إن",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/sanidhyy",
  },
] as const;

export const techStack = {
  stack1: ["React.js", "Next.js", "Typescript"],
  stack2: ["Vue.js", "AWS", "MongoDB"],
} as const;


// أضف هذا القسم في نهاية الملف
export const services = [
  {
    id: 1,
    title: "تطوير مواقع وتطبيقات الويب",
    description: "تصميم وتطوير مواقع ويب وتطبيقات حديثة ومتجاوبة باستخدام أحدث التقنيات.",
    icon: "🌐",
  },
  {
    id: 2,
    title: "برمجة التطبيقات المخصصة",
    description: "تطوير برمجيات مخصصة تلبي احتياجاتك الخاصة للأعمال والشركات.",
    icon: "📱",
  },
  {
    id: 3,
    title: "حلول الذكاء الاصطناعي",
    description: "تصميم وتنفيذ نماذج الذكاء الاصطناعي وتحليل البيانات والتعلم الآلي.",
    icon: "🤖",
  },
  {
    id: 4,
    title: "مشاريع الطلاب والبحوث",
    description: "مساعدة الطلاب في مشاريع التخرج والبحوث العلمية والبرمجية.",
    icon: "🎓",
  },
  {
    id: 5,
    title: "قواعد البيانات والحلول السحابية",
    description: "تصميم قواعد البيانات المتقدمة وتنفيذ الحلول السحابية.",
    icon: "☁️",
  },
  {
    id: 6,
    title: "استشارات وتدريب تقني",
    description: "تقديم استشارات تقنية ودورات تدريبية في مختلف المجالات البرمجية.",
    icon: "💡",
  },
] as const;

