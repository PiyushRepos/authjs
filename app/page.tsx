import { signIn, auth, signOut, } from "@/auth";
import SignInWithGithub from "@/components/SignInWIthGithub";
import SignInWithGoogle from "@/components/SignInWithGoogle";
import Image from "next/image";

export default async function Home() {
  const session = await auth();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-50">
      <h1 className="font-bold text-2xl">Hello, AuthJs! </h1>
      {session === null ? (
        <div className="flex flex-col items-center space-y-4 mt-8">
          <form
            action={async () => {
              "use server"
              await signIn("github")
            }}
          >
            <SignInWithGithub />
          </form>
          <form
            action={async () => {
              "use server"
              await signIn("google")
            }}
          >
            <SignInWithGoogle />
          </form>
        </div>
      ) : (
        <div>
          <p>Welcome back!</p>
          <div className="my-4">
            <pre className="mt-2 bg-teal-100 p-4 rounded-lg">
              <code className="text-sm text-gray-700 font-medium">
                {JSON.stringify(session, null, 2)}
              </code>
              <br />
              <span className="text-xs text-gray-500 font-medium">
                (This is your session data)
              </span>
              <br />
              <span className="text-xs text-gray-500 font-medium">
                (You can use this data in your application)
              </span>
              <br />
              <span className="text-xs text-gray-500 font-medium">
                (For example, you can display the user's name or email)
              </span>
            </pre>
            <pre className="mt-2 bg-teal-100 p-4 rounded-lg font-medium">
              <code className="text-sm text-gray-700">
                {JSON.stringify(session.expires, null, 2)}
                <br />
                {new Date(session.expires).toString()}
              </code>
              <br />
              <span className="text-xs text-gray-500">
                (This is your session expiration time)
              </span>
            </pre>
          </div>
          <form
            action={async () => {
              "use server"
              await signOut()
            }}
          >
            <button className="underline cursor-pointer" type="submit">Sign out</button>
          </form>
        </div>
      )}
    </div>
  );
}
