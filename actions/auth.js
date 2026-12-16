"use server";

import { redirect } from "next/navigation";
import { auth } from "../lib/auth";
import { headers } from "next/headers";

export async function signInGoogle() {
    const data = await auth.api.signInSocial({
        body: { provider: "google" }
    });

    if (data.redirect) {
        redirect(data.url);
    }
}

export async function signOut() {
    await auth.api.signOut({
        headers: await headers()
    });
}
