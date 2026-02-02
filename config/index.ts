import type { Metadata } from "next";

export const links = {
  sourceCode: "https://github.com/sanidhyy/next-portfolio",
  ownerName: "توهيب الشرعبي",
  ownerEmail: "tawheebalswfy@gmail.com",
  phone: "00966537716904",
  whatsapp: "00966537716904",
  whatsappLink: "https://wa.me/00966537716904",
  location: "اليمن",
  linkedin: "https://www.linkedin.com/in/your-profile",
} as const;

export const siteConfig: Metadata = {
  title: `محفظة أعمال ${links.ownerName}`,
  description: "مطور برمجيات محترف من اليمن متخصص في تطوير التطبيقات، تصميم المواقع، الذكاء الاصطناعي، ومشاريع الطلاب.",
  keywords: [
    "توهيب الشرعبي",
    "مطور برمجيات يمني",
    "واتساب 00966537716904",
    "تطوير مواقع ويب",
    "برمجة تطبيقات",
    "ذكاء اصطناعي",
    "مشاريع طلابية",
  ] as Array<string>,
  authors: {
    name: links.ownerName,
    url: "#",
  },
} as const;