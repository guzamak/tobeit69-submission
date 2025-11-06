import { getServerSession } from 'next-auth';
import { authOptions } from './auth';
import prisma from './db';

const serverAuth = async (req: Request) => {
  const session = await getServerSession(authOptions);
  console.log(session);
  if (!session?.user?.username) {
    throw new Error("ยังไม่มีผู้ใช้");
  }

  const currentUser = await prisma.user.findUnique({
    where: {
        username: session.user.username,
    },
  });

  if (!currentUser) {
    throw new Error('session ไม่ถูกต้อง โปรด signin ใหม่อีกครั้ง');
  }

  return { currentUser };
};

export default serverAuth;