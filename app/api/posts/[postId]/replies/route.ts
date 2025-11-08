import prismaClient from "@/app/lib/db";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export  async function GET(req:NextRequest,{params}:{params:Promise<{postId:string}>}){
try{
    const { postId } = await params; // ✅ cleaner + correct typing
    const id = parseInt(postId);
    if(isNaN(id) ){
        return NextResponse.json({error:"Invalid Post Id"},{status:400});
    }

    const replies=await prismaClient.reply.findMany({
        where:{id},
        orderBy:{replyId:"asc"}
    });
    return NextResponse.json(replies,{status:200});
} catch (error: any) {
  console.error("Detailed error creating reply:", error);
  return NextResponse.json(
    { error: error.message || "Failed to create reply" },
    { status: 500 }
  );
}
}

export async function POST(req:NextRequest,{params}:{params:Promise<{postId:string}>}){
try{
    const p=(await params).postId;
    const postId=parseInt(p);
    const body=await req.json();
    const {replyCont,replyUser}=body;
    if(!replyCont){
        return NextResponse.json(
            {error:"Reply Content is Required"},
            {status:400}
            // 400 because client side sa error
        );
    }
    const postExists=await prismaClient.vyakti.findFirst({
        where:{id:postId}
    });
    if(!postExists){
    return NextResponse.json(
            {error:"Post Does Not exist"},
            {status:404}
            // 404 because DNE
        );
    }
    const newReply=await prismaClient.reply.create({
        data:{
            replyCont,
            replyUser:replyUser ??"Anonymous",
            postId
        }
    })
    return NextResponse.json(newReply,{status:201});
} catch(error){
    console.error("Error creating reply",error);
    return NextResponse.json(
      { error: "Failed to create reply" },
      { status: 500 }
    );
}
}