import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { name, email } = await request.json();

    // Validate input
    if (!name || !email || typeof name !== "string" || typeof email !== "string") {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 });
    }

    // Trim and normalize inputs
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail) {
      return NextResponse.json({ error: "Name and email cannot be empty" }, { status: 400 });
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from('waitlist_emails')
      .insert([
        {
          name: normalizedName,
          email: normalizedEmail
        }
      ])
      .select();

    if (error) {
      // Check if it's a duplicate email error
      if (error.code === '23505' && error.message.includes('email')) {
        return NextResponse.json(
          { error: "This email is already on the waitlist." }, 
          { status: 409 }
        );
      }
      
      // Log other errors for debugging
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." }, 
        { status: 500 }
      );
    }

    // Success response
    return NextResponse.json(
      { 
        message: "You're on the waitlist 🎉",
        data: data[0]
      }, 
      { status: 200 }
    );

  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." }, 
      { status: 500 }
    );
  }
}


