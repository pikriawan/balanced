import { signInGoogle } from "../../actions/auth";

export default function SignInPage() {
    return (
        <form action={signInGoogle}>
            <button>Masuk dengan Google</button>
        </form>
    );
}
