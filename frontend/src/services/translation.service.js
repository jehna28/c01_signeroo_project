import { translateMsg } from "../api/translation";

export const preloadVideo = (url) => {
  if (!url) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    let settled = false;

    const cleanup = () => {
      video.onloadeddata = null;
      video.oncanplaythrough = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
    };

    const finish = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };

    const fail = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Failed to load video"));
    };

    video.preload = "auto";
    video.onloadeddata = finish;
    video.oncanplaythrough = finish;
    video.onerror = fail;
    video.src = url;
  });
};

export const getTranslation = async (text, emotion = "") => {
  const translatedRes = await translateMsg(text, emotion);

  if (!translatedRes.videoUrl)
    throw new Error("Your message was unable to be translated.");

  await preloadVideo(translatedRes.videoUrl);

  return translatedRes;
};
