"use server";

import axios from "axios";

type State = {
  error?: string;
  success?: boolean;
};

export async function signUpAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const userName = formData.get("userName")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  if (!userName || !email || !password) {
    return { error: "All fields are required" };
  }

  try {
    // Use absolute URL if needed in server environment
    const baseURL = process.env.DOMAIN || "http://localhost:3000";

    await axios.post(`${baseURL}/api/users/signup`, {
      userName,
      email,
      password,
    });

    console.log("Signup success", userName, email);

    return { success: true };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      return {
        error: err.response?.data?.error || "Signup failed. Please try again.",
      };
    }
    }
    return { error: "Signup failed. Please try again." };
  }

