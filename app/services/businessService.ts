import { getProfile } from "./profileService";

export async function getBusinessType() {
  const profile =
    await getProfile();

  return (
    profile?.business_type ??
    "🏢 Другое"
  );
}