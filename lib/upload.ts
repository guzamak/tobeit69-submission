
import {
  S3Client,
  PutObjectCommand,
  PutObjectCommandInput,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import path from "path";

const s3 = new S3Client({
  region: "auto",
  endpoint: process.env.R2_URL,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_ACCESS_ID!,
    secretAccessKey: process.env.CLOUDFLARE_ACCESS_KEY!,
  },
});
const bucketName = process.env.BUCKETNAME;

export const uploadDocument = async (group_name: string, file: File) => {
  const fileName = `${group_name}${path.extname(file.name)}`;
  const uploadParams = {
    Bucket: bucketName,
    Body: new Uint8Array(await file.arrayBuffer()),
    Key: `hackathon-submissions/${fileName}`,
    ContentType: file.type,
  } as const satisfies PutObjectCommandInput;
  await s3.send(new PutObjectCommand(uploadParams));

  return uploadParams.Key;
};

export const getPresignedUrl = async (
  fileName: string,
  expireInSeconds?: number
) => {
  const imageUrl = await getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: bucketName,
      Key: fileName,
    }),
    {
      expiresIn: expireInSeconds ?? 60 * 60,
    }
  );
  return imageUrl;
};