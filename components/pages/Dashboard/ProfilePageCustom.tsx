import { UserButton } from "@clerk/nextjs";

export default function ProfilePageCustom() {
  return (
    <div className="p-4 lg:p-8 max-w-4xl">
      <div className="bg-linear-to-br from-background via-background to-theme/5 rounded-2xl border border-theme/10 p-8 shadow-lg shadow-theme/5">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-montserrat font-bold text-foreground mb-2">
            Profile
          </h1>
          <p className="text-foreground/60">
            Manage your account and personal information
          </p>
        </div>

        {/* Profile Card */}
        <div className="space-y-8">
          {/* Avatar Section */}
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-theme/20 flex items-center justify-center text-5xl">
              👤
            </div>
            <div>
              <button className="px-4 py-2 bg-theme/10 hover:bg-theme/20 text-theme rounded-lg transition">
                Change Avatar
              </button>
            </div>
          </div>

          {/* Profile Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Full Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
                className="w-full px-4 py-2 rounded-lg bg-background border border-theme/10 text-foreground focus:outline-none focus:border-theme/50 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                defaultValue="john@example.com"
                className="w-full px-4 py-2 rounded-lg bg-background border border-theme/10 text-foreground focus:outline-none focus:border-theme/50 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Phone
              </label>
              <input
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="w-full px-4 py-2 rounded-lg bg-background border border-theme/10 text-foreground focus:outline-none focus:border-theme/50 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Bio
              </label>
              <input
                type="text"
                placeholder="Tell us about yourself"
                className="w-full px-4 py-2 rounded-lg bg-background border border-theme/10 text-foreground placeholder-foreground/50 focus:outline-none focus:border-theme/50 transition"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button className="px-6 py-2 bg-theme text-background rounded-lg hover:bg-theme/90 transition font-semibold">
              Save Changes
            </button>
            <button className="px-6 py-2 bg-theme/10 text-theme rounded-lg hover:bg-theme/20 transition font-semibold">
              Cancel
            </button>
          </div>
        </div>

        {/* Account Section */}
        <div className="mt-12 pt-8 border-t border-theme/10">
          <h3 className="text-xl font-bold text-foreground mb-6">Account</h3>
          <div className="bg-background rounded-xl p-6 border border-theme/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground mb-1">
                  Signed in as
                </p>
                <p className="text-sm text-foreground/60">john@example.com</p>
              </div>
              <UserButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
