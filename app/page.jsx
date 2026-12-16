import { headers } from "next/headers";
import { auth } from "../lib/auth";

export default async function HomePage() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    async function signOut() {
        "use server";

        const data = await auth.api.signOut({
            headers: await headers()
        });
    }

    return (
        <div>
            <h1>Halo{session?.user?.name && ` ${session.user.name}`}! Selamat datang di balanced!</h1>
            {session && (
                <form action={signOut}>
                    <button>Keluar</button>
                </form>
            )}
        </div>
    );
}
