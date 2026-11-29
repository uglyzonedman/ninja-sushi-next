import { ProfileCard, ProfileMenu } from "@/widgets/profile-menu";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto grid w-full max-w-main gap-4 md:grid-cols-[280px_1fr] md:gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="flex flex-col gap-3 md:sticky md:top-6 md:self-start md:gap-4">
        <ProfileCard />
        <ProfileMenu />
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
};

export default Layout;
