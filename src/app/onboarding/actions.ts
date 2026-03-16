"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function submitOnboarding(formData: FormData) {
    const supabase = await createClient();

    const exam = formData.get("exam") as string;
    if (!exam) {
        return { error: "Please select an exam to continue" };
    }

    const { error } = await supabase.auth.updateUser({
        data: { exam: exam }
    });

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/", "layout");
    redirect("/dashboard");
}
