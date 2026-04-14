import Link from "next/link";

/**
 * Call to Action component for the Hush Messaging website.
 * This component will be used to encourage users to take these actions:
 * 1- if user is not logged in, encourage them to sign up or log in.
 * 2- if user is logged in, encourage them to start a new conversation or explore the app.
 * @returns
 */
function HeroCta() {
  return (
    <div className="mt-3 md:mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 px-4">
      <Link
        href={"/dashboard"}
        className="w-full sm:w-auto px-3 py-2 md:px-6 md:py-3 text-xs md:text-base bg-theme text-white rounded-md hover:brightness-120 transition text-center"
      >
        Start Messaging Now!
      </Link>
    </div>
  );
}

export default HeroCta;
