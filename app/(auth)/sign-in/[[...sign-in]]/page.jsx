import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="bg-[#00213d] dark:bg-gray-800 min-h-screen flex justify-center items-center">
      <div className="flex flex-col items-center space-y-6 p-8 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-lg">
        <SignIn />
        <button className="bg-[#256ca6] px-10 py-4 text-white rounded-lg transition duration-300 ease-in-out transform hover:bg-white hover:text-[#008080] hover:scale-100">
          <a href="/">
            <span>Return to Home Page</span>
          </a>
        </button>
      </div>
    </div>
  );
}
