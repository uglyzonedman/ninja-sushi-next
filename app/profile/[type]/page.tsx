import { ProfilePage } from "@/views/profile/ui/profile-page";

export default async function Page({ params }: PageProps<"/profile/[type]">) {
  const { type } = await params;

  return <ProfilePage type={type} />;
}
