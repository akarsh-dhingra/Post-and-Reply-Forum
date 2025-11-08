-- CreateTable
CREATE TABLE "Reply" (
    "replyId" SERIAL NOT NULL,
    "replyCont" TEXT NOT NULL,
    "postId" INTEGER NOT NULL,

    CONSTRAINT "Reply_pkey" PRIMARY KEY ("replyId")
);

-- AddForeignKey
ALTER TABLE "Reply" ADD CONSTRAINT "Reply_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Vyakti"("id") ON DELETE CASCADE ON UPDATE CASCADE;
