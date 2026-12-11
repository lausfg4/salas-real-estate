import { supabase } from "./supabase";

/**
 * Uploads a property image file to Supabase Storage bucket "property-images"
 * and returns its public URL. Falls back to a local Data URL if not authenticated as admin.
 */
export async function uploadPropertyImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const filePath = `listings/${fileName}`;

  const { error } = await supabase.storage
    .from("property-images")
    .upload(filePath, file, { upsert: true });

  if (!error) {
    const { data } = supabase.storage.from("property-images").getPublicUrl(filePath);
    if (data?.publicUrl) return data.publicUrl;
  }

  // Fallback for local demo mode without admin session
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("No se pudo leer la imagen"));
    reader.readAsDataURL(file);
  });
}
