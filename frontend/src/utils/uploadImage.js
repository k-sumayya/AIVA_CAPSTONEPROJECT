/**
 * Uploads selected image File(s) to Cloudinary via /api/upload.
 * In Demo Preview mode (without backend), falls back to local object URLs.
 */
export async function uploadImagesToCloud(files) {
  const fileArray = Array.from(files || []);
  if (fileArray.length === 0) return [];

  const isDemoMode = sessionStorage.getItem('aiva_demo_seller') === 'true';
  if (isDemoMode) {
    return fileArray.map((file) => URL.createObjectURL(file));
  }

  const formData = new FormData();
  fileArray.forEach((file) => formData.append('images', file));

  const res = await fetch('/api/upload', {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Image upload failed');
  }

  const data = await res.json();
  return data.urls || (data.url ? [data.url] : []);
}

