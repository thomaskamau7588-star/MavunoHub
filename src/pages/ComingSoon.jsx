
import { Link } from "react-router-dom";

function ComingSoon({ title }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#F1F4F3] px-4 py-10">
      <div className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-[#176B70]">
          {title}
        </h1>

        <p className="mt-4 text-gray-600">
          This section is currently under development.
          We're working to bring you more useful farming tools.
        </p>

        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-md bg-[#176B70] px-6 py-3 font-semibold text-white hover:bg-[#12565A]"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default ComingSoon;
