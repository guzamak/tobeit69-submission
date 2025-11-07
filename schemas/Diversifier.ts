export const easyDiversifiers = [
  "Digital Citizens",
  "Community Protector",
  "เป็นไอทีใส่เสื้อกาวน์",
  "The world is danger",
  "Transportation",
  "Who turns off the light ??",
  "Workforce Safety",
  "I Love Global",
  "Emergency Emergency",
  "I love a Food",
  "รักน้ำรักปลารักซากุระ",
  "Wildlife Saving",
  "Sky Saver",
  "I want to be Bank",
  "CoWorking",
  "Figma is Goddd",
  "I am Technology man",
] as const;

export type EasyDiversifier = (typeof easyDiversifiers)[number];


export const mediumDiversifiers = [
  "Behavior Change",
  "อยากจะเป็นหัวแถว",
  // ในเอกสารอันนี้มีสองที่ถามอีกที ถามเเล้วเป็น hard
  // "Intrend Solution",
  "I will be rich",
  "Tone color Lover",
  "PASTEL-ism",
  "Acutely eye-identifiable",
  "Chill guy",
] as const;

export type MediumDiversifier = (typeof mediumDiversifiers)[number];


export const hardDiversifiers = [
  "Intrend Solution",
  "Work hard Sleep less",
] as const;

export type HardDiversifier = (typeof hardDiversifiers)[number];


export const allDiversifiers = [
  ...easyDiversifiers,
  ...mediumDiversifiers,
  ...hardDiversifiers,
] as const;

export type AllDiversifier = (typeof allDiversifiers)[number];

export type DiversifierLevel = "easy" | "medium" | "hard";

export interface DiversifierItem {
  level: DiversifierLevel;
  name: AllDiversifier;
}


export const diversifierDescriptions: Record<AllDiversifier, string> = {

  "Digital Citizens": "เกี่ยวข้องกับผู้คนบนโลกออนไลน์",
  "Community Protector": "เกี่ยวข้องกับผู้คน เช่น เด็ก ผู้ใหญ่ ผู้สูงอายุ",
  "เป็นไอทีใส่เสื้อกาวน์": "เกี่ยวข้องกับสุขภาพทางกายหรือทางใจ",
  "The world is danger": "เกี่ยวข้องกับสิ่งรอบตัว",
  "Transportation": "เกี่ยวข้องกับถนนและคมนาคม",
  "Who turns off the light ??": "เกี่ยวข้องกับช่วงเวลากลางคืน",
  "Workforce Safety": "เกี่ยวข้องกับผู้คนที่ทำอาชีพเสี่ยง เช่น กู้ภัย, คนก่อสร้าง",
  "I Love Global": "เกี่ยวข้องกับสิ่งแวดล้อม",
  "Emergency Emergency": "เกี่ยวข้องกับสิ่งที่เกิดกระทันหัน",
  "I love a Food": "เกี่ยวข้องกับอาหาร",
  "รักน้ำรักปลารักซากุระ": "เกี่ยวข้องกับชีวิตใต้น้ำ",
  "Wildlife Saving": "เกี่ยวข้องกับชีวิตบนบก",
  "Sky Saver": "เกี่ยวข้องกับอากาศและท้องฟ้า",
  "I want to be Bank": "เกี่ยวข้องกับการเงิน",
  "CoWorking": "เกี่ยวข้องกับชีวิตการทำงาน",
  "Figma is Goddd": "ใช้ Figma ในการออกแบบ",
  "I am Technology man": "มีการบอก Techstack ในการทำงาน",


  "Behavior Change": "ความปลอดภัยที่มาจากการปรับเปลี่ยนพฤติกรรม",
  "อยากจะเป็นหัวแถว": "มีไอเดียโปรเจกต์ที่แหวกแนวจากที่มีมาให้",
  "Intrend Solution": "เป็นปัญหาที่เกิดจากข่าวใหญ่ ๆ ขึ้น",
  "I will be rich": "มีแผนธุรกิจต่อยอดในอนาคต",
  "Tone color Lover": "ใช้โทนสีในการออกแบบเพียงโทนสีเดียวเท่านั้น (ไม่นับสีขาวและสีดำ)",
  "PASTEL-ism": "UX/UI, Artstyle เป็นสีพาสเทล",
  "Acutely eye-identifiable": "โปรเจกต์นี้มีความน่ารักมาก ๆ",
  "Chill guy": "ส่ง Project ก่อนกำหนด 2 ชั่วโมง",


  "Work hard Sleep less": "มีการแสดง Demo ให้เห็น",
};
