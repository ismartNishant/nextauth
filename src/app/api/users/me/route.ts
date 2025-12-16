import { ConnectDB } from "@/dbconfig/DBConfig";
import { User } from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { getDataFromToken } from "@/app/helpers/getDataFromToken";

ConnectDB()

export async function POST(request: NextRequest) {

    try {
        const userId = await getDataFromToken(request); /// here  await  has no effect on the type of this expression.
        const user = await User.findOne({ _id: userId }).select("-password");

        return NextResponse.json({
            mesaaage: "User found",
            data: user
        });

    } catch (error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        } else {
            return NextResponse.json({ error: "An unknown error occurred." }, { status: 400 });
        }
    }
}