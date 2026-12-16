import { redirect } from "next/navigation";
import { auth } from "../../lib/auth";

export default function SignInPage() {
    async function signIn() {
        "use server";

        const data = await auth.api.signInSocial({
            body: { provider: "google" }
        });

        if (data.redirect) {
            redirect(data.url);
        }
    }

    return (
        <form action={signIn}>
            <button>Masuk dengan Google</button>
        </form>
    );
}
