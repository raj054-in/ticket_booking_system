import { Link } from "react-router-dom";

const ProfileSummary = ({ user }) => {
  const initials = user.name
    .split(" ")
    .map((namePart) => namePart[0])
    .join("");

  return (
    <aside className="h-fit rounded-xl bg-gray-900 p-6 text-white shadow-sm">
      <div className="flex items-center gap-4 lg:block">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-pink-500 text-xl font-bold">
          {initials}
        </div>
        <div className="lg:mt-5">
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="mt-1 break-all text-sm text-gray-300">{user.email}</p>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-700 pt-5 text-sm">
        <p className="text-gray-400">Member since</p>
        <p className="mt-1 font-medium">{user.memberSince}</p>
      </div>

      <nav className="mt-6 space-y-2" aria-label="Account navigation">
        <Link
          to="/profile"
          className="block rounded-md bg-white/10 px-3 py-2 font-medium text-white transition hover:bg-white/20"
        >
          Profile details
        </Link>
        <Link
          to="/orders"
          className="block rounded-md px-3 py-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
        >
          Order history
        </Link>
      </nav>
    </aside>
  );
};

export default ProfileSummary;
