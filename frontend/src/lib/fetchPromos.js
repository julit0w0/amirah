const BASE_URL = import.meta.env.PUBLIC_API_URL || import.meta.env.PUBLIC_STRAPI_URL || "http://localhost:1337";

const getMediaUrl = (media) => {
  if (!media) return null;

  const url = media.url
    || media.data?.attributes?.url
    || media.attributes?.url
    || media.data?.url
    || null;

  if (!url) return null;
  return url.startsWith("http") ? url : `${BASE_URL}${url}`;
};

export async function getPromos() {
  try {
    const res = await fetch(`${BASE_URL}/api/promos?populate=*`);

    const json = await res.json();

    console.log("STRAPI RESPONSE:", json);

    if (!json || !Array.isArray(json.data)) {
      return [];
    }

    return json.data.map(promo => {
      const desktopUrl = getMediaUrl(promo.attributes?.image_desktop || promo.image_desktop);
      const mobileUrl = getMediaUrl(promo.attributes?.image_mobile || promo.image_mobile);

      return {
        id: promo.id,
        title: promo.attributes?.title || promo.title || "",
        description: promo.attributes?.description || promo.description || "",
        desktop: desktopUrl,
        mobile: mobileUrl
      };
    });

  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}

export function getImageUrls(promo) {
  return {
    desktop: promo.desktop || null,
    mobile: promo.mobile || null
  };
}