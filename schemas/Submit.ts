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

export const submitSchemaNew = z.object({
  file: z
    .instanceof(File, { error: "กรุณาอัปโหลดไฟล์ PDF" })
    .refine((file) => file.type === "application/pdf", {
      message: "ไฟล์ต้องเป็น PDF เท่านั้น",
    }),
  diversifier: diversifierSchema,
  githubUrl: githubUrlSchema,
});

export const submitSchemaUpdate = submitSchemaNew.omit({ file: true });
