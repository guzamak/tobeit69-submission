import { z } from "zod";
import { hardDiversifiers } from "@/schemas/Diversifier";

const diversifierSchema = z
  .array(z.string())
  .max(3, "เลือกได้สูงสุด 3 ข้อเท่านั้น")
  .refine(
    (arr) =>
      arr.filter((s) => (hardDiversifiers as readonly string[]).includes(s))
        .length <= 1,
    "สามารถเลือกหัวข้อระดับยากได้เพียง 1 ข้อเท่านั้น"
  );

const githubUrlSchema = z
  .string()
  .optional()
  .nullable()
  .refine((val) => !val || /^https?:\/\/(www\.)?github\.com\/.+/.test(val), {
    message: "GitHub URL ไม่ถูกต้อง",
  });

const websiteUrlSchema = z
  .string()
  .optional()
  .nullable()
  .refine(
    (val) =>
      !val || /^https?:\/\/[^\s$.?#].[^\s]*$/.test(val),
    { message: "URL เว็บไซต์ไม่ถูกต้อง" }
  );

const videoUrlSchema = z
  .string()
  .optional()
  .nullable()
  .refine(
    (val) =>
      !val ||
      /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+$/.test(
        val
      ),
    { message: "ลิงก์ YouTube ไม่ถูกต้อง" }
  );

export const submitSchemaNew = z.object({
  file: z
    .instanceof(File, { error: "กรุณาอัปโหลดไฟล์ PDF" })
    .refine((file) => file.type === "application/pdf", {
      message: "ไฟล์ต้องเป็น PDF เท่านั้น",
    }),
  diversifier: diversifierSchema,
  githubUrl: githubUrlSchema,
  websiteUrl: websiteUrlSchema,
  videoUrl: videoUrlSchema,
});



export const submitSchemaUpdate = submitSchemaNew.omit({ file: true });