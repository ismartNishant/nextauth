import { ConnectDB } from "@/dbconfig/DBConfig";
import { User } from "@/models/userModel";
import bcryptjs from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import sendEmail from "@/app/helpers/mailer";

ConnectDB();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { userName, email, password } = reqBody;

    // 1️⃣ Check all fields
    if (!userName || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // 2️⃣ Username validation (min 6 characters)
    if (userName.length < 6) {
      return NextResponse.json(
        { error: "Username must be at least 6 characters" },
        { status: 400 }
      );
    }

    // 3️⃣ Email format validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // 4️⃣ Check for existing user by email or username
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { userName }],
    });

    if (existingUser) {
      if (existingUser.email === email.toLowerCase()) {
        return NextResponse.json(
          { error: "Email already exists" },
          { status: 400 }
        );
      } else {
        return NextResponse.json(
          { error: "Username already taken" },
          { status: 400 }
        );
      }
    }

    // 5️⃣ Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    // 6️⃣ Create and save user
    const newUser = new User({
      userName,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // 7️⃣ Send verification email
    await sendEmail({
      email,
      emailtype: "VERIFY",
      userId: savedUser._id.toString(),
    });

    // 8️⃣ Respond with success
    return NextResponse.json(
      {
        message: "User registered successfully. Verification email sent.",
        success: true,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Something went wrong" },
      { status: 500 }
    );
  }
}
