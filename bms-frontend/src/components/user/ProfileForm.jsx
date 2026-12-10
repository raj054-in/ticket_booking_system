const ProfileForm = ({ user, onChange, onSubmit, isSaved }) => {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm" aria-labelledby="profile-details-heading">
      <div className="border-b border-gray-100 pb-5">
        <h2 id="profile-details-heading" className="text-xl font-semibold text-gray-900">
          Profile details
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Keep your contact details up to date for booking confirmations.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="profile-email" className="text-sm font-medium text-gray-700">
            Email address
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            value={user.email}
            onChange={onChange}
            className="mt-2 w-full rounded-md border border-pink-200 bg-pink-50 px-3 py-2.5 text-gray-900 outline-none ring-pink-100 transition focus:ring-4"
          />
          <p className="mt-1.5 text-xs text-gray-500">Your booking confirmations will be sent here.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-name" className="text-sm font-medium text-gray-700">
              Full name
            </label>
            <input
              id="profile-name"
              name="name"
              value={user.name}
              onChange={onChange}
              className="mt-2 w-full rounded-md border border-gray-200 px-3 py-2.5 text-gray-900 outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
            />
          </div>
          <div>
            <label htmlFor="profile-phone" className="text-sm font-medium text-gray-700">
              Phone number
            </label>
            <input
              id="profile-phone"
              name="phone"
              type="tel"
              value={user.phone}
              onChange={onChange}
              className="mt-2 w-full rounded-md border border-gray-200 px-3 py-2.5 text-gray-900 outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
            />
          </div>
          <div>
            <label htmlFor="profile-city" className="text-sm font-medium text-gray-700">
              City
            </label>
            <input
              id="profile-city"
              name="city"
              value={user.city}
              onChange={onChange}
              className="mt-2 w-full rounded-md border border-gray-200 px-3 py-2.5 text-gray-900 outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
            />
          </div>
          <div>
            <label htmlFor="profile-language" className="text-sm font-medium text-gray-700">
              Preferred language
            </label>
            <select
              id="profile-language"
              name="preferredLanguage"
              value={user.preferredLanguage}
              onChange={onChange}
              className="mt-2 w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-gray-900 outline-none transition focus:border-pink-400 focus:ring-4 focus:ring-pink-100"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Nepali</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 border-t border-gray-100 pt-5 sm:grid-cols-2">
          <div>
            <span className="text-sm font-medium text-gray-700">Date of birth</span>
            <p className="mt-2 text-sm text-gray-600">{user.dateOfBirth}</p>
          </div>
          <div>
            <span className="text-sm font-medium text-gray-700">Gender</span>
            <p className="mt-2 text-sm text-gray-600">{user.gender}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            className="rounded-md bg-pink-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pink-600"
          >
            Save changes
          </button>
          {isSaved && <span className="text-sm font-medium text-green-600">Changes saved</span>}
        </div>
      </form>
    </section>
  );
};

export default ProfileForm;
