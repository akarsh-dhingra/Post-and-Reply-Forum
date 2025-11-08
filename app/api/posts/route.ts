import prismaClient from "@/app/lib/db"
import { error } from "console";
import { NextRequest, NextResponse } from "next/server"

export async function POST(req:NextRequest){
    try{
        const body=await req.json();
        const {username,content}=body;
        const post=await prismaClient.vyakti.create({
                data:{
                name:username,
                content:content
                }
        })
        if(!username||!content){
            return NextResponse.json({error:"Input is invalid"},{status:400});
        }
        return NextResponse.json({
            post
        })
    }
    catch(e){
        console.error("Error occured");
        return NextResponse.json({error:"Error occcured"});
    }
}


export async function GET() {
  try {
    const allPosts = await prismaClient.vyakti.findMany({
      orderBy: { id: "desc" },
      select: {
        id: true,
        name: true,
        content: true,
        upvotes: true, // 🆕 include the upvote count
        _count: {
          select: { replies: true },
        },
      },
    });

    return NextResponse.json(allPosts, { status: 200 });
  } catch (e) {
    console.error("Error occurring in getting posts", e);
    return NextResponse.json({ error: "Failed to fetch Posts" }, { status: 500 });
  }
}
