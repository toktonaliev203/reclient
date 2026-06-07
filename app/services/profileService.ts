import { supabase } from "@/lib/supabase";

export async function getProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

export async function saveProfile(profile: {
  full_name: string;
  company_name: string;
  phone: string;
  business_type: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const existingProfile =
    await getProfile();

  if (existingProfile) {
    const { data, error } =
      await supabase
        .from("profiles")
        .update({
          full_name:
            profile.full_name,
          company_name:
            profile.company_name,
          phone: profile.phone,
          business_type:
            profile.business_type,
        })
        .eq("user_id", user.id)
        .select()
        .single();

    if (error) {
      throw error;
    }

    return data;
  }

  const { data, error } =
    await supabase
      .from("profiles")
      .insert([
        {
          user_id: user.id,
          full_name:
            profile.full_name,
          company_name:
            profile.company_name,
          phone: profile.phone,
          business_type:
            profile.business_type,
        },
      ])
      .select()
      .single();

  if (error) {
    throw error;
  }

  return data;
}